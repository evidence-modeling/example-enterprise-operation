import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { accounts, openAccountingBook } from './accounting.mjs';

const cli = fileURLToPath(new URL('./scripts/evidence', import.meta.url));
const cliVersion = new URL('./.evidence-cli-version', import.meta.url);
const enterprise = '远山制造';
const [start, july, end] = ['2026-06-01T00:00:00+08:00', '2026-07-01T00:00:00+08:00', '2026-08-01T00:00:00+08:00'].map(Date.parse);
const periods = [
  { id: '2026-06', from: start, until: july },
  { id: '2026-07', from: july, until: end },
];

export function readAccountingStories() {
  return JSON.parse(execFileSync(cli, ['story', '--format', 'json'], { maxBuffer: 32 * 1024 * 1024 }));
}

function at(document, field = 'confirmed_at') {
  const time = Date.parse(document.fields[field]?.value);
  if (!Number.isSafeInteger(time)) throw Error(`Missing posting time: ${document.id}.${field}`);
  return time;
}

function lines(debit, credit, document, field, cashItem) {
  const source = { documentId: document.id, field };
  const amountFen = document.fields[field]?.value;
  return [[debit, 'debit'], [credit, 'credit']].map(([account, side]) => ({
    account, side, source, amountFen, ...(account === 'bank' && { cashItem }),
  }));
}

function posting(rule, event, entries, { support = [], reference } = {}) {
  const businessRef = reference ? event.fields[reference]?.value : event.id;
  if (typeof businessRef !== 'string' || !businessRef.trim()) {
    throw Error(`Missing business reference: ${event.id}.${reference}`);
  }
  return { rule, businessRef, postedAt: at(event),
    sourceIds: [event.id, ...support.map(document => document.id)], lines: entries };
}

function live(book, through) {
  return book.reports({ from: start, until: through + 1 });
}

// The desktop exercise splits the four-line sale into two reviewed pairs.
// Reconcile it against the original documents; never post it a second time.
function reconcileReviews(documents, journal) {
  const path = new URL('./.evidence/model/domain-stories/domain-story--acceptance-to-receipt.json', import.meta.url);
  const { id, steps } = JSON.parse(readFileSync(path, 'utf8'));
  const [ledger, ...records] = steps;
  const sale = journal.find(v => v.rule === 'sale-accepted');
  const receipt = journal.find(v => v.rule === 'customer-collection');
  const expected = new Map([
    ['sales-revenue', [sale, 0, sale.sourceIds[0]]],
    ['sales-cost', [sale, 2, 'production-task-agreement.batch#finish']],
    ['customer-receipt', [receipt, 0, receipt.sourceIds[0]]],
  ]);
  const reviews = [];
  for (const draft of records.filter(step => step.parentStepRef === ledger.id)) {
    const f = draft.values;
    const match = expected.get(f.posting_kind);
    if (!match) throw Error(`Unexpected or repeated accounting draft: ${draft.id}`);
    expected.delete(f.posting_kind);
    const [voucher, offset, basis] = match;
    const debit = voucher.lines[offset];
    const credit = voucher.lines[offset + 1];
    const [review] = records.filter(step => step.parentStepRef === draft.id);
    if (!review || review.actingRoleRef === draft.actingRoleRef ||
        Date.parse(review.values.reviewed_at) !== Date.parse(review.asOf) ||
        !(voucher.postedAt <= Date.parse(draft.asOf) && Date.parse(draft.asOf) <= Date.parse(review.asOf)) ||
        f.source_ref !== voucher.sourceIds[0] || f.basis_ref !== basis || !voucher.sourceIds.includes(basis) ||
        Date.parse(f.business_at) !== voucher.postedAt || f.bank_reference !== documents[f.source_ref].fields.bank_reference?.value ||
        f.debit_account !== accounts[debit.account] || f.credit_account !== accounts[credit.account] ||
        f.debit_fen !== debit.amountFen || f.credit_fen !== credit.amountFen) {
      throw Error(`Accounting draft does not match reviewed evidence: ${draft.id}`);
    }
    reviews.push({ draft: `${id}#${draft.id}`, review: `${id}#${review.id}`, reviewedAt: review.asOf,
      voucherId: voucher.id, lines: [debit.line, credit.line], source: f.source_ref, basis });
  }
  if (ledger.values.currency !== 'CNY' || expected.size || records.length !== reviews.length * 2) {
    throw Error('Incomplete or duplicate ledger reviews');
  }
  return reviews;
}

function correctionDrill(delivery, receipts, on) {
  const book = openAccountingBook({ enterprise, bookId: 'yuanshan-correction-drill', periods });
  let original, correctLines;
  for (const input of delivery) {
    if (input.rule === 'equipment-paid') {
      correctLines = input.lines;
      original = book.post({ ...input, lines: input.lines.map(line =>
        line.account === 'equipment' ? { ...line, account: 'materials' } : line) });
    } else {
      book.post(input);
    }
  }
  const juneClose = book.closePeriod('2026-06');
  for (const receipt of receipts) book.post(receipt);
  book.correct({ voucherId: original.id, postedAt: on, lines: correctLines,
    authorization: { id: 'DRILL-EQUIPMENT-CLASSIFICATION', reason: '案例演练：已结账的设备现付误记为原材料，次月冲销并依据同一银行扣款与设备验收单更正。' } });
  const juneAfterCorrection = book.reports(periods[0]);
  const julyAfterCorrection = book.reports({ from: july, until: on + 1 });
  return { basis: '案例核算演练；仅复用公开源单据，不是原业务中实际发生的更正。', periods: book.periods(), journal: book.journal(),
    reports: { juneClose, juneAfterCorrection, julyAfterCorrection } };
}

export function replayAccounting(stories, { paymentFlow = 'partial-payment', distributionFlow = 'debt-and-dividend' } = {}) {
  const byFlow = new Map(stories.map(story => [story.flowId, story]));
  const documents = {};
  function doc(flow, step) {
    const id = `${flow}#${step}`;
    const scene = byFlow.get(flow)?.scenes.find(scene => scene.origin === 'local' && scene.stepId === step);
    const card = scene?.documentCard;
    if (scene?.acceptanceStatus !== 'compiled' || !card || scene.stepRef !== id) throw Error(`Missing compiled source document: ${id}`);
    const fields = {};
    for (const [origin, entries] of [['submitted', card.submittedFields], ['system', card.systemFields]]) {
      for (const { name, rawValue } of entries) fields[name] = { origin, value: rawValue };
    }
    return documents[id] = { id, flowId: flow, stepId: step, stepHash: scene.stepHash, title: card.title, fields };
  }
  function values(document, field, computed) {
    const projected = document.fields[field]?.value;
    if (projected !== computed) throw Error(`${document.id}.${field}: projection ${projected}, book ${computed}`);
  }

  const capital = doc('equity-funding.receipt', 'credit');
  const loan = doc('bank-borrowing.receipt', 'credit');
  const equipment = doc('equipment-procurement.cash-purchase', 'pay');
  const equipmentAccepted = doc('equipment-procurement.cash-purchase', 'accept');
  const materials = doc('materials-procurement.credit-purchase', 'receive');
  const supplier = doc('materials-procurement.credit-purchase', 'payable');
  const production = 'production-task-agreement.batch';
  const materialIssue = doc(production, 'issue');
  const hours = doc(production, 'hours');
  const wages = doc(production, 'assess');
  const payroll = doc('payroll-agreement.accrue', 'payable');
  const finished = doc(production, 'finish');
  const delivered = doc('equipment-sales.accepted-delivery', 'deliver');
  const accepted = doc('equipment-sales.accepted-delivery', 'accept');
  if (accepted.fields.accepted?.value !== true) throw Error('Sales posting requires a qualified customer acceptance');
  values(supplier, 'payable_fen', materialIssue.fields.material_fen.value);
  values(payroll, 'payable_fen', wages.fields.wage_fen.value);
  values(finished, 'production_cost_fen', materialIssue.fields.material_fen.value + wages.fields.wage_fen.value);
  values(accepted, 'cost_fen', finished.fields.production_cost_fen.value);
  const delivery = [
    posting('capital-received', capital, lines('bank', 'capital', capital, 'credited_fen', 'contributions'), { reference: 'credit_reference' }),
    posting('bank-loan-received', loan, lines('bank', 'bankLoan', loan, 'credited_fen', 'borrowings'), { reference: 'credit_reference' }),
    posting('equipment-paid', equipment, lines('equipment', 'bank', equipment, 'paid_fen', 'equipmentPayments'),
      { reference: 'bank_debit_reference', support: [equipmentAccepted] }),
    posting('materials-purchased-on-credit', materials, lines('materials', 'suppliers', supplier, 'payable_fen'),
      { reference: 'warehouse_receipt_reference', support: [supplier] }),
    posting('materials-issued', materialIssue, lines('workInProgress', 'materials', materialIssue, 'material_fen'), { support: [materials] }),
    posting('direct-wages-accrued', wages, lines('workInProgress', 'wages', wages, 'wage_fen'), { support: [hours, payroll] }),
    posting('finished-goods-received', finished, lines('finishedGoods', 'workInProgress', finished, 'production_cost_fen'),
      { support: [materialIssue, wages] }),
    posting('sale-accepted', accepted, [...lines('receivables', 'revenue', accepted, 'revenue_fen'),
      ...lines('cost', 'finishedGoods', accepted, 'cost_fen')], { support: [delivered, finished] }),
  ];
  const book = openAccountingBook({ enterprise, bookId: 'yuanshan-case', periods });
  for (const input of delivery) book.post(input);
  const juneClose = book.closePeriod('2026-06');
  values(accepted, 'profit_fen', juneClose.profitAndLoss.profit.amountFen);

  const steps = { 'partial-payment': ['credit'], 'full-payment': ['credit'],
    'split-payment': ['credit-one', 'credit-two'], 'no-payment': [] };
  if (!Object.hasOwn(steps, paymentFlow)) throw Error(`Unknown collection branch: ${paymentFlow}`);
  const fork = byFlow.get(paymentFlow)?.forkedFrom;
  const request = fork ? doc(fork.storyId, fork.stepId) : doc(paymentFlow, 'request');
  const review = doc(paymentFlow, 'review');
  const deadline = at(request, 'expired_at');
  if (paymentFlow === 'no-payment' && byFlow.get(paymentFlow).scenes.some(scene =>
    scene.origin === 'local' && scene.documentCard?.submittedFields.some(field => field.name === 'bank_reference'))) {
    throw Error('Zero-receipt case must not provide a bank receipt');
  }
  const receipts = steps[paymentFlow].map(step => {
    const receipt = doc(paymentFlow, step);
    const occurred = at(receipt);
    if (occurred < at(request, 'started_at') || occurred > deadline) throw Error(`Receipt outside collection window: ${receipt.id}`);
    return posting('customer-collection', receipt, lines('bank', 'receivables', receipt, 'paid_fen', 'collections'),
      { reference: 'bank_reference', support: [request, accepted] });
  });
  for (const receipt of receipts) book.post(receipt);
  const atCollectionDeadline = live(book, deadline);
  values(review, 'cash_fen', atCollectionDeadline.balanceSheet.bank.amountFen);
  values(review, 'outstanding_fen', atCollectionDeadline.balanceSheet.receivables.amountFen);
  values(review, 'collected_fen', atCollectionDeadline.cashFlow.collections.amountFen);
  const reports = { juneClose, atCollectionDeadline };

  if (paymentFlow === 'partial-payment') {
    const signed = doc('financial-accounting.handoff', 'review');
    const { profitAndLoss, cashFlow, balanceSheet } = atCollectionDeadline;
    for (const [field, item] of Object.entries({ revenue_fen: profitAndLoss.revenue, cost_fen: profitAndLoss.cost,
      profit_fen: profitAndLoss.profit, collected_fen: cashFlow.collections, outstanding_fen: balanceSheet.receivables })) {
      if (signed.fields[field]?.origin !== 'system') throw Error(`Missing system calculation: ${signed.id}.${field}`);
      values(signed, field, item.amountFen);
    }
    const draw = doc('bridge-financing.draw', 'credit');
    const drawRequest = doc('bridge-financing.draw', 'draw');
    const suppliersPaid = doc('bridge-financing.materials', 'pay');
    const wagesPaid = doc('bridge-financing.payroll', 'pay');
    const arrearsRequest = doc('bridge-financing.arrears', 'request');
    const arrears = doc('bridge-financing.arrears', 'credit');
    const repayRequest = doc('bridge-financing', 'repay-request');
    const repaid = doc('bridge-financing', 'repay');
    values(arrearsRequest, 'due_fen', atCollectionDeadline.balanceSheet.receivables.amountFen);
    values(arrears, 'paid_fen', arrearsRequest.fields.due_fen.value);
    values(repaid, 'paid_fen', draw.fields.credited_fen.value);
    const remedy = [
      [draw, 'cash_fen', posting('bridge-loan-received', draw, lines('bank', 'bridgeLoan', draw, 'credited_fen', 'borrowings'),
        { reference: 'bank_reference', support: [drawRequest, review] })],
      [suppliersPaid, 'bridge_cash_fen', posting('supplier-payment', suppliersPaid, lines('suppliers', 'bank', suppliersPaid, 'paid_fen', 'supplierPayments'),
        { reference: 'bank_debit_reference', support: [supplier, draw] })],
      [wagesPaid, 'bridge_cash_fen', posting('payroll-payment', wagesPaid, lines('wages', 'bank', wagesPaid, 'paid_fen', 'payrollPayments'),
        { reference: 'payment_reference', support: [payroll, suppliersPaid] })],
      [arrears, 'cash_fen', posting('customer-collection', arrears, lines('bank', 'receivables', arrears, 'paid_fen', 'collections'),
        { reference: 'bank_reference', support: [arrearsRequest, review, accepted] })],
      [repaid, 'cash_fen', posting('bridge-loan-repaid', repaid, lines('bridgeLoan', 'bank', repaid, 'paid_fen', 'principalRepayments'),
        { reference: 'bank_reference', support: [repayRequest, draw, arrears] })],
    ];
    for (const [document, cashField, input] of remedy) {
      book.post(input);
      values(document, cashField, live(book, input.postedAt).balanceSheet.bank.amountFen);
    }
    const afterRemedy = reports.afterRemedy = live(book, at(repaid));

    const reviewDistribution = doc(distributionFlow, 'review');
    const decision = doc(distributionFlow, 'decision');
    const position = afterRemedy.balanceSheet;
    values(reviewDistribution, 'opening_cash_fen', position.bank.amountFen);
    values(reviewDistribution, 'unpaid_principal_fen', position.bankLoan.amountFen);
    values(reviewDistribution, 'distributable_profit_fen', position.retained.amountFen);
    const approved = decision.fields.approved_fen.value;
    const debtDue = at(decision, 'loan_due_at') <= at(decision) ? position.bankLoan.amountFen : 0;
    const available = Math.max(0, position.bank.amountFen - debtDue);
    values(decision, 'due_principal_fen', debtDue);
    values(decision, 'available_cash_fen', available);
    values(decision, 'debt_gap_fen', Math.max(0, debtDue - position.bank.amountFen));
    if (!Number.isSafeInteger(approved) || approved < 0 || approved > Math.min(available, position.retained.amountFen)) {
      throw Error('Unfunded distribution decision');
    }
    if (approved > 0) {
      const payRequest = doc(distributionFlow, 'request-payment');
      const dividend = doc(distributionFlow, 'pay');
      values(payRequest, 'payable_fen', approved);
      values(dividend, 'paid_fen', approved);
      book.post(posting('dividend-declared', decision, lines('retained', 'dividendPayable', decision, 'approved_fen'),
        { reference: 'resolution_reference', support: [reviewDistribution, repaid, accepted, loan] }));
      reports.afterDividendDeclaration = live(book, at(decision));
      book.post(posting('dividend-paid', dividend, lines('dividendPayable', 'bank', dividend, 'paid_fen', 'dividendPayments'),
        { reference: 'bank_reference', support: [decision, payRequest] }));
      reports.afterDistribution = live(book, at(dividend));
      values(dividend, 'cash_after_payment_fen', reports.afterDistribution.balanceSheet.bank.amountFen);
      values(dividend, 'retained_profit_fen', reports.afterDistribution.balanceSheet.retained.amountFen);
    } else {
      if (byFlow.get(distributionFlow).scenes.some(scene => scene.origin === 'local' && scene.stepId === 'pay')) {
        throw Error('Payment without a funded distribution decision');
      }
      reports.afterDistribution = live(book, at(decision));
    }
  }
  reports.julyClose = book.closePeriod('2026-07');
  const journal = book.journal();
  return { paymentFlow, accounts, periods: book.periods(), documents, journal, reports,
    ...(paymentFlow === 'partial-payment' && { distributionFlow, reviews: reconcileReviews(documents, journal),
      correctionDrill: correctionDrill(delivery, receipts, deadline) }) };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const output = replayAccounting(readAccountingStories());
  console.log(JSON.stringify({ evidence: {
    cli: `evidence/${readFileSync(cliVersion, 'utf8').trim()}`,
    source: 'scripts/evidence story --format json',
    periodTimezone: 'Asia/Shanghai',
    scope: '固定 CLI 投影提供原始业务单据与派生值。案例账簿计算分录、结账及三表，并核对桌面制单和复核记录；不是 Evidence 自动出表或对外服务输出。',
    trace: '报表项目.trace → journal 的 voucherId/line → 精确金额来源 line.source 与支持单据 sourceIds → documents 的 flowId、stepId 和原始字段。',
  }, ...output }, null, 2));
}
