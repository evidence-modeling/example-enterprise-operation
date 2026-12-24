import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openAccountingBook } from './accounting.mjs';
import { readAccountingStories, replayAccounting } from './accounting-case.mjs';

const wan = 1_000_000;
const stories = readAccountingStories();
const actual = replayAccounting(stories);
const { documents, journal, reports, correctionDrill } = actual;
const acceptance = 'equipment-sales.accepted-delivery#accept';
const partialReceipt = 'partial-payment#credit';
const amounts = (group, ...keys) => keys.map(key => group[key].amountFen / wan);
const balance = report => amounts(report.balanceSheet, 'bank', 'receivables', 'equipment', 'assets', 'liabilities', 'equity');
const profit = report => amounts(report.profitAndLoss, 'revenue', 'cost', 'profit');
const cash = report => amounts(report.cashFlow, 'opening', 'operating', 'investing', 'financing', 'closing');
const entry = rule => journal.find(voucher => voucher.rule === rule);
const movements = voucher => voucher.lines.map(line => [line.account, line.side, line.amountFen / wan]);

function emptyBook() {
  return openAccountingBook({ enterprise: '远山制造', bookId: 'test-case', periods: actual.periods.map(period => ({
    id: period.id, from: Date.parse(period.from), until: Date.parse(period.untilExclusive),
  })) });
}

function replaceField(flow, stepId, name, value) {
  return stories.map(story => {
    if (story.flowId !== flow) return story;
    const variant = structuredClone(story);
    const card = variant.scenes.find(scene => scene.origin === 'local' && scene.stepId === stepId).documentCard;
    const field = [...card.submittedFields, ...card.systemFields].find(field => field.name === name);
    field.rawValue = value;
    return variant;
  });
}

test('收款凭证不重复确认收入；客户合格验收一次确认收入与成本的四行分录', () => {
  const sale = entry('sale-accepted');
  const receipt = entry('customer-collection');
  assert.deepEqual(movements(sale), [
    ['receivables', 'debit', 100], ['revenue', 'credit', 100],
    ['cost', 'debit', 80], ['finishedGoods', 'credit', 80],
  ]);
  assert.deepEqual(sale.lines.map(line => [line.source.documentId, line.source.field]), [
    [acceptance, 'revenue_fen'], [acceptance, 'revenue_fen'], [acceptance, 'cost_fen'], [acceptance, 'cost_fen'],
  ]);
  assert.deepEqual(movements(receipt), [['bank', 'debit', 40], ['receivables', 'credit', 40]]);
  assert.deepEqual(receipt.lines[0].source, { documentId: partialReceipt, field: 'paid_fen' });
  assert.equal(receipt.businessRef, documents[partialReceipt].fields.bank_reference.value);
  assert.deepEqual(actual.reviews.map(r => [r.voucherId, r.lines, r.source, r.basis]), [
    [sale.id, [1, 2], acceptance, acceptance],
    [sale.id, [3, 4], acceptance, 'production-task-agreement.batch#finish'],
    [receipt.id, [1, 2], partialReceipt, partialReceipt],
  ]);
  assert.throws(() => replayAccounting(replaceField('equipment-sales.accepted-delivery', 'accept', 'accepted', false)),
    /requires a qualified customer acceptance/);
});

test('部分回款及两个月结账：三表按截至日和期间勾稽', () => {
  const { atCollectionDeadline, juneClose, julyClose } = reports;
  assert.deepEqual(balance(atCollectionDeadline), [60, 60, 60, 180, 130, 50]);
  assert.deepEqual(profit(atCollectionDeadline), [100, 80, 20]);
  assert.deepEqual(cash(atCollectionDeadline), [0, 40, -60, 80, 60]);
  assert.throws(() => replayAccounting(replaceField('financial-accounting.handoff', 'review', 'profit_fen', 50 * wan)),
    /financial-accounting.handoff#review.profit_fen: projection 50000000, book 20000000/);
  assert.deepEqual(amounts(atCollectionDeadline.balanceSheet, 'materials', 'workInProgress', 'finishedGoods', 'suppliers', 'wages', 'bankLoan'), [0, 0, 0, 60, 20, 50]);
  assert.deepEqual(balance(juneClose), [20, 100, 60, 180, 130, 50]);
  assert.deepEqual(profit(juneClose), [100, 80, 20]);
  assert.deepEqual(cash(juneClose), [0, 0, -60, 80, 20]);
  assert.deepEqual(profit(julyClose), [0, 0, 0]);
  assert.deepEqual(cash(julyClose), [20, 20, 0, -5, 35]);
  assert.equal(julyClose.scope.from, juneClose.scope.untilExclusive);
  assert.equal(juneClose.cashFlow.closing.amountFen, julyClose.cashFlow.opening.amountFen);
});

test('赊购、领料、核薪及完工不产生现金流；借款、实付、分红分类独立', () => {
  const { atCollectionDeadline, afterRemedy, afterDividendDeclaration, afterDistribution } = reports;
  assert.deepEqual(movements(entry('materials-purchased-on-credit')), [['materials', 'debit', 60], ['suppliers', 'credit', 60]]);
  assert.deepEqual(movements(entry('materials-issued')), [['workInProgress', 'debit', 60], ['materials', 'credit', 60]]);
  assert.deepEqual(movements(entry('direct-wages-accrued')), [['workInProgress', 'debit', 20], ['wages', 'credit', 20]]);
  assert.deepEqual(movements(entry('finished-goods-received')), [['finishedGoods', 'debit', 80], ['workInProgress', 'credit', 80]]);
  assert.deepEqual(movements(entry('bridge-loan-repaid')), [['bridgeLoan', 'debit', 20], ['bank', 'credit', 20]]);
  assert.deepEqual(movements(entry('dividend-declared')), [['retained', 'debit', 5], ['dividendPayable', 'credit', 5]]);
  assert.deepEqual(movements(entry('dividend-paid')), [['dividendPayable', 'debit', 5], ['bank', 'credit', 5]]);
  assert.deepEqual(amounts(atCollectionDeadline.cashFlow, 'supplierPayments', 'payrollPayments', 'principalRepayments', 'dividendPayments'), [0, 0, 0, 0]);
  assert.deepEqual(balance(afterRemedy), [40, 0, 60, 100, 50, 50]);
  assert.deepEqual(amounts(afterRemedy.balanceSheet, 'suppliers', 'wages', 'bridgeLoan', 'bankLoan'), [0, 0, 0, 50]);
  assert.deepEqual(amounts(afterRemedy.cashFlow, 'collections', 'supplierPayments', 'payrollPayments', 'borrowings', 'principalRepayments'), [100, -60, -20, 70, -20]);
  assert.deepEqual(amounts(afterDividendDeclaration.balanceSheet, 'bank', 'retained', 'dividendPayable'), [40, 15, 5]);
  assert.deepEqual(amounts(afterDistribution.balanceSheet, 'bank', 'retained', 'dividendPayable', 'bankLoan'), [35, 15, 0, 50]);
  assert.deepEqual(cash(afterDistribution), [0, 20, -60, 75, 35]);
  for (const report of [atCollectionDeadline, afterRemedy, afterDividendDeclaration, afterDistribution]) {
    assert.deepEqual(profit(report), [100, 80, 20]);
  }
});

test('全部报表项目及跨期凭证可逐行回溯固定公开投影，逐张借贷平衡', () => {
  for (const replay of [actual, correctionDrill]) {
    const byId = new Map(replay.journal.map(voucher => [voucher.id, voucher]));
    for (const voucher of byId.values()) {
      const debits = voucher.lines.filter(line => line.side === 'debit').reduce((total, line) => total + line.amountFen, 0);
      const credits = voucher.lines.filter(line => line.side === 'credit').reduce((total, line) => total + line.amountFen, 0);
      assert.equal(debits, credits, voucher.id);
      for (const documentId of voucher.sourceIds) {
        const source = documents[documentId];
        const scene = stories.find(story => story.flowId === source.flowId).scenes.find(scene => scene.stepRef === documentId);
        assert.equal(source.stepHash, scene.stepHash, documentId);
      }
    }
    for (const report of Object.values(replay.reports)) {
      assert.ok(Object.values(report.checks).every(Boolean));
      for (const group of [report.balanceSheet, report.profitAndLoss, report.cashFlow]) {
        for (const item of Object.values(group)) {
          assert.equal(item.trace.reduce((total, trace) => {
            const voucher = byId.get(trace.voucherId);
            const line = voucher.lines[trace.line - 1];
            const source = documents[line.source.documentId];
            assert.ok(voucher.sourceIds.includes(source.id), item.label);
            assert.equal(line.amountFen, source.fields[line.source.field].value, item.label);
            assert.equal(Math.abs(trace.contributionFen), line.amountFen, item.label);
            return total + trace.contributionFen;
          }, 0), item.amountFen, item.label);
        }
      }
    }
  }
  assert.deepEqual(reports.atCollectionDeadline.profitAndLoss.profit.trace.map(trace => [trace.voucherId, trace.line]),
    [[entry('sale-accepted').id, 2], [entry('sale-accepted').id, 3]]);
  assert.deepEqual(reports.atCollectionDeadline.cashFlow.operating.trace.map(trace => trace.voucherId), [entry('customer-collection').id]);
});

test('凭证拒绝不平、同一业务与规则重复记账及已结期间新增普通分录', () => {
  const book = emptyBook();
  const input = entry('sale-accepted');
  const bad = { ...input, lines: input.lines.slice(0, 3) };
  assert.throws(() => book.post(bad), /Unbalanced voucher/);
  assert.throws(() => book.closePeriod('2026-07'), /Close earlier periods first/);
  book.post(input);
  assert.throws(() => book.post({ ...input, sourceIds: [...input.sourceIds].reverse() }), /Duplicate posting/);
  const june = book.closePeriod('2026-06');
  assert.throws(() => book.post(entry('capital-received')), /Accounting period is closed/);
  const { from, untilExclusive } = june.scope;
  assert.deepEqual(book.reports({ from: Date.parse(from), until: Date.parse(untilExclusive) }), june);
  assert.deepEqual(book.journal().map(voucher => voucher.id), [input.id]);
});

test('次月冲销和更正都保留互链；不能改单、改已结期间或只入账一半', () => {
  const { juneClose, juneAfterCorrection, julyAfterCorrection } = correctionDrill.reports;
  const [original, reversal, replacement] = correctionDrill.journal.filter(voucher =>
    voucher.rule === 'equipment-paid' || voucher.originalVoucherId);
  assert.deepEqual(movements(original), [['materials', 'debit', 60], ['bank', 'credit', 60]]);
  assert.deepEqual(movements(reversal), [['materials', 'credit', 60], ['bank', 'debit', 60]]);
  assert.deepEqual(movements(replacement), [['equipment', 'debit', 60], ['bank', 'credit', 60]]);
  assert.equal(reversal.originalVoucherId, original.id);
  assert.equal(replacement.originalVoucherId, original.id);
  assert.equal(replacement.reversalVoucherId, reversal.id);
  assert.deepEqual(reversal.authorization, replacement.authorization);
  assert.deepEqual(juneAfterCorrection, juneClose);
  assert.deepEqual(amounts(juneAfterCorrection.balanceSheet, 'materials', 'equipment', 'bank'), [60, 0, 20]);
  assert.deepEqual(amounts(julyAfterCorrection.balanceSheet, 'materials', 'equipment', 'bank'), [0, 60, 60]);
  assert.deepEqual(cash(julyAfterCorrection), [20, 40, 0, 0, 60]);
  assert.deepEqual(julyAfterCorrection.cashFlow.equipmentPayments.trace.map(trace => trace.voucherId), [reversal.id, replacement.id]);

  const book = emptyBook();
  book.post(original);
  const input = { voucherId: original.id, postedAt: reversal.postedAt, authorization: reversal.authorization, lines: replacement.lines };
  assert.throws(() => book.correct(input), /earlier closed period/);
  book.closePeriod('2026-06');
  assert.throws(() => book.correct({ ...input, postedAt: original.postedAt }), /earlier closed period/);
  assert.throws(() => book.correct({ ...input, lines: replacement.lines.slice(0, 1) }), /Unbalanced voucher/);
  assert.deepEqual(book.journal().map(voucher => voucher.id), [original.id]);
  const pair = book.correct(input);
  assert.throws(() => book.correct(input), /already corrected/);
  assert.deepEqual(book.journal().map(voucher => voucher.id), [original.id, pair.reversal.id, pair.replacement.id]);
});

test('分笔合计按真实流水去重，恰逢截止仍入账，迟到和零回款不补造凭证', () => {
  for (const paymentFlow of ['full-payment', 'split-payment']) {
    const replay = replayAccounting(stories, { paymentFlow });
    assert.deepEqual(balance(replay.reports.atCollectionDeadline), [120, 0, 60, 180, 130, 50]);
    assert.deepEqual(replay.reports.atCollectionDeadline.cashFlow.collections.trace.map(trace => trace.contributionFen / wan),
      paymentFlow === 'full-payment' ? [100] : [40, 60]);
  }
  const zero = replayAccounting(stories, { paymentFlow: 'no-payment' });
  assert.deepEqual(balance(zero.reports.atCollectionDeadline), [20, 100, 60, 180, 130, 50]);
  assert.deepEqual(zero.reports.atCollectionDeadline.cashFlow.collections.trace, []);
  assert.ok(!zero.journal.some(voucher => voucher.rule === 'customer-collection'));

  const split = stories.find(story => story.flowId === 'split-payment');
  const first = split.scenes.find(scene => scene.stepId === 'credit-one').documentCard.submittedFields.find(field => field.name === 'bank_reference');
  assert.throws(() => replayAccounting(replaceField('split-payment', 'credit-two', 'bank_reference', first.rawValue),
    { paymentFlow: 'split-payment' }), /Duplicate posting/);
  const deadline = Date.parse(documents['partial-payment#request'].fields.expired_at.value);
  assert.throws(() => replayAccounting(replaceField('partial-payment', 'credit', 'confirmed_at', new Date(deadline + 1).toISOString())),
    /Receipt outside collection window/);
});

test('原贷到期或无分配决议的真实分支不确认股利也不虚记清偿', () => {
  for (const distributionFlow of ['debt-and-dividend.debt-due', 'debt-and-dividend.no-resolution']) {
    const replay = replayAccounting(stories, { distributionFlow });
    const report = replay.reports.afterDistribution;
    assert.deepEqual(amounts(report.balanceSheet, 'bank', 'bankLoan', 'dividendPayable', 'retained'), [40, 50, 0, 20]);
    assert.deepEqual(report.cashFlow.dividendPayments.trace, []);
    assert.deepEqual(profit(report), [100, 80, 20]);
    assert.ok(!replay.journal.some(voucher => voucher.rule === 'dividend-declared' || voucher.rule === 'dividend-paid'));
  }
});
