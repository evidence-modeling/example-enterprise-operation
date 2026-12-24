import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { openLedger } from './ledger.mjs';
import { collections, distribution, liquidity } from './collections.mjs';

const wan = 1_000_000;
const day = 86_400_000;
const cli = fileURLToPath(new URL('./scripts/evidence', import.meta.url));
const stories = JSON.parse(execFileSync(cli, ['story', '--format', 'json'], { maxBuffer: 32 * 1024 * 1024 }));
function card(flow, step) {
  const story = stories.find(s => s.flowId === flow);
  assert.ok(story, flow);
  const scene = story.scenes.find(s => s.stepId === step);
  assert.equal(scene?.acceptanceStatus, 'compiled', flow + '/' + step);
  const { submittedFields, systemFields } = scene.documentCard;
  return Object.fromEntries([...submittedFields, ...systemFields].map(f => [f.name, f.rawValue]));
}

const capital = card('equity-funding.receipt', 'credit');
const loan = card('bank-borrowing.receipt', 'credit');
const equipment = card('equipment-procurement.cash-purchase', 'pay');
const stock = card('materials-procurement.credit-purchase', 'receive');
const supplier = card('materials-procurement.credit-purchase', 'payable');
const production = 'production-task-agreement.batch';
const issue = card(production, 'issue');
const finished = card(production, 'finish');
const payroll = card('payroll-agreement.accrue', 'payable');
const wages = payroll.payable_fen;
const cost = finished.production_cost_fen;
const sale = 'equipment-sales.accepted-delivery';
const delivered = card(sale, 'deliver');
const accepted = card(sale, 'accept');
const revenue = accepted.revenue_fen;
const deadline = Date.parse(supplier.expired_at);
const account = '银行';

function delivery(t) {
  const book = openLedger(':memory:');
  t.after(book.close);
  function cash(receipt, occurred, amount) {
    return book.post({ account, receipt, occurred, amount }).amount;
  }
  assert.equal(cash(capital.credit_reference, Date.parse(capital.confirmed_at), capital.credited_fen), 30 * wan);
  assert.equal(cash(loan.credit_reference, Date.parse(loan.confirmed_at), loan.credited_fen), 80 * wan);
  const afterPayment = cash(equipment.bank_debit_reference, Date.parse(equipment.confirmed_at), -equipment.paid_fen);
  assert.equal(afterPayment, 20 * wan);
  assert.equal(equipment.cash_after_payment_fen, afterPayment);
  const received = Date.parse(stock.confirmed_at);
  assert.equal(deadline, received + 30 * day);
  const batch = issue.stock_batch_id;
  assert.equal(Date.parse(payroll.expired_at), deadline);
  assert.equal(wages, card(production, 'assess').wage_fen);
  assert.equal(wages, 20 * wan);
  const materials = book.post({ account: '原材料', batch, receipt: stock.warehouse_receipt_reference,
    occurred: received, quantity: stock.received_batches, amount: supplier.payable_fen });
  assert.deepEqual(materials, { amount: 60 * wan, quantity: 1 });
  const afterIssue = book.post({ account: '原材料', batch, receipt: production + '#issue',
    occurred: Date.parse(issue.confirmed_at), quantity: -issue.issued_batches, amount: -issue.material_fen });
  assert.deepEqual(afterIssue, { amount: 0, quantity: 0 });
  assert.equal(issue.remaining_material_batches, afterIssue.quantity);
  assert.equal(cost, issue.material_fen + wages);
  const product = book.post({ account: '成品', batch, receipt: production + '#finish',
    occurred: Date.parse(finished.confirmed_at), quantity: finished.finished_batches, amount: cost });
  assert.deepEqual(product, { amount: 80 * wan, quantity: 1 });
  const shipped = book.post({ account: '成品', batch, receipt: sale + '#deliver',
    occurred: Date.parse(delivered.confirmed_at), quantity: -delivered.delivered_batches, amount: -cost });
  assert.deepEqual(shipped, { amount: 0, quantity: 0 });
  assert.equal(delivered.remaining_finished_batches, shipped.quantity);
  assert.equal(book.statement(account, received, deadline).closing.amount, 20 * wan);
  return { book, cash };
}

test('收入与成本只在合格验收确认，利润来源为系统派生字段', () => {
  const main = stories.find(s => s.flowId === 'capital-to-delivery');
  const sales = main.scenes.filter(s => s.storyId === sale);
  assert.equal(main.prefixProgress.compiledCount, main.prefixProgress.totalCount);
  assert.equal(sales.at(-1).stepId, 'accept');
  const results = ['revenue_fen', 'cost_fen', 'profit_fen'];
  for (const { stepId, documentCard } of sales) {
    assert.ok(!documentCard.submittedFields.some(f => results.includes(f.name)), stepId);
    const computed = documentCard.systemFields.filter(f => results.includes(f.name));
    if (stepId !== 'accept') assert.deepEqual(computed, []);
    else {
      assert.deepEqual(computed.map(f => f.name).sort(), [...results].sort());
      assert.ok(computed.every(f => f.origin === 'derived'));
    }
  }
  assert.equal(accepted.accepted, true);
  assert.equal(revenue, 100 * wan);
  assert.equal(accepted.cost_fen, cost);
  assert.equal(accepted.profit_fen, revenue - cost);
});

test('偿债与分配分别核对原贷款、可用余额、利润与股东决议', () => {
  const dividend = 'debt-and-dividend';
  const repayment = card('bridge-financing', 'repay');
  const maturity = card(dividend + '.debt-due', 'decision');
  const retained = card(dividend + '.no-resolution', 'decision');
  const approved = card(dividend, 'decision');
  for (const decision of [maturity, retained, approved]) {
    assert.equal(decision.opening_cash_fen, repayment.cash_fen);
    assert.equal(decision.unpaid_principal_fen, loan.credited_fen);
    assert.equal(decision.distributable_profit_fen, accepted.profit_fen);
  }
  assert.equal(maturity.debt_gap_fen, 10 * wan);
  assert.equal(maturity.available_cash_fen, 0);
  assert.equal(maturity.approved_fen, 0);
  assert.equal(retained.available_cash_fen, 40 * wan);
  assert.equal(retained.resolution_reference, undefined);
  assert.equal(retained.approved_fen, 0);
  const paid = card(dividend, 'pay');
  assert.equal(paid.paid_fen, approved.approved_fen);
  const after = distribution({ decision: approved.resolution_reference,
    conditionsMet: approved.due_principal_fen === 0, retained: accepted.profit_fen,
    cash: repayment.cash_fen, due: approved.due_principal_fen, amount: paid.paid_fen });
  assert.equal(after.cash, paid.cash_after_payment_fen);
  assert.equal(after.retained, paid.retained_profit_fen);
  assert.deepEqual(after, { cash: 35 * wan, retained: 15 * wan });
});

test('到期零回款：没有银行回单，欠款和支付义务仍然存在', () => {
  const unpaid = stories.find(s => s.flowId === 'no-payment');
  assert.deepEqual(unpaid.scenes.map(s => s.stepId), ['request', 'review']);
  const review = card('no-payment', 'review');
  assert.equal(Date.parse(review.confirmed_at), deadline);
  assert.equal(review.collected_fen, 0);
  assert.equal(review.outstanding_fen, revenue);
  assert.equal(review.underpaid_at_deadline, true);
  assert.equal(review.cash_fen, equipment.cash_after_payment_fen);
  assert.equal(review.due_fen, supplier.payable_fen + wages);
  assert.equal(review.funding_gap_fen, 60 * wan);
});
for (const flow of ['full-payment', 'split-payment', 'partial-payment']) {
  test(flow, t => {
    const { book, cash } = delivery(t);
    const full = flow !== 'partial-payment';
    const due = supplier.payable_fen + wages;
    const story = stories.find(s => s.flowId === flow);
    if (!full) {
      assert.equal(story.forkedFrom.storyId, 'full-payment');
      assert.equal(story.forkedFrom.stepId, 'request');
      assert.deepEqual(story.scenes.map(s => s.stepRef), ['partial-payment#credit', 'partial-payment#review']);
    }
    const request = card(story.forkedFrom?.storyId ?? flow, 'request');
    const review = card(flow, 'review');
    assert.equal(request.receivable_fen, revenue);
    assert.equal(Date.parse(request.expired_at), deadline);
    assert.equal(Date.parse(review.confirmed_at), deadline);
    const claim = collections({ request: 'sale', amount: revenue, deadline, book, account });
    const steps = flow === 'split-payment' ? ['credit-one', 'credit-two'] : ['credit'];
    for (const step of steps) {
      const c = card(flow, step);
      const posted = claim.receive({ forRequest: 'sale', receipt: c.bank_reference,
        occurred: Date.parse(c.confirmed_at), amount: c.paid_fen });
      if (step === 'credit-one') assert.equal(posted.status, 'open');
    }
    const debt = claim.close(deadline);
    assert.equal(debt.status, full ? 'fulfilled' : 'breached');
    assert.equal(debt.outstanding, full ? 0 : 60 * wan);
    assert.equal(review.underpaid_at_deadline, !full);
    assert.equal(review.outstanding_fen, debt.outstanding);
    assert.equal(review.collected_fen, debt.received);
    const { opening, closing } = book.statement(account, Date.parse(request.started_at), deadline + 1);
    assert.equal(opening.amount, 20 * wan);
    const actual = liquidity(closing.amount, supplier.payable_fen, wages);
    assert.equal(review.cash_fen, actual.cash);
    assert.equal(review.due_fen, actual.due);
    assert.equal(review.funding_gap_fen, actual.shortfall);
    assert.equal(review.can_cover_due_without_overdraft, full);
    assert.deepEqual(actual, {
      cash: (full ? 120 : 60) * wan, due: 80 * wan,
      forecast: (full ? 40 : -20) * wan, shortfall: full ? 0 : 20 * wan,
    });
    if (full) {
      assert.equal(cash('全额到账后的到期支付', deadline, -due), 40 * wan);
    } else {
      assert.throws(() => cash('试付全部', deadline, -due), /Insufficient/);
      const draw = card('bridge-financing.draw', 'credit');
      const material = card('bridge-financing.materials', 'pay');
      const salary = card('bridge-financing.payroll', 'pay');
      const late = card('bridge-financing.arrears', 'credit');
      const repayment = card('bridge-financing', 'repay');
      assert.equal(draw.credited_fen, actual.shortfall);
      assert.equal(cash(draw.bank_reference, Date.parse(draw.confirmed_at), draw.credited_fen), draw.cash_fen);
      assert.equal(draw.cash_fen, due);
      assert.equal(material.paid_fen, supplier.payable_fen);
      assert.equal(salary.paid_fen, wages);
      assert.equal(cash(material.bank_debit_reference, Date.parse(material.confirmed_at), -material.paid_fen), material.bridge_cash_fen);
      assert.equal(cash(salary.payment_reference, Date.parse(salary.confirmed_at), -salary.paid_fen), salary.bridge_cash_fen);
      assert.equal(salary.bridge_cash_fen, 0);
      const occurred = Date.parse(late.confirmed_at);
      assert.equal(occurred, deadline + 15 * day);
      assert.equal(late.paid_fen, debt.outstanding);
      const credit = { forRequest: debt.settlement, receipt: late.bank_reference, occurred, amount: late.paid_fen };
      const settled = claim.receive(credit);
      assert.equal(settled.outstanding, 0);
      assert.equal(settled.status, 'breached');
      assert.throws(() => claim.receive(credit), /Already settled/);
      assert.equal(repayment.paid_fen, draw.credited_fen);
      const repay = () => cash(repayment.bank_reference, Date.parse(repayment.confirmed_at), -repayment.paid_fen);
      assert.equal(repay(), repayment.cash_fen);
      assert.equal(repayment.cash_fen, 40 * wan);
      assert.throws(repay, /UNIQUE/);
    }
    assert.equal(revenue - cost, 20 * wan);
    assert.throws(() => cash('原借款到期试付', deadline + 16 * day, -loan.credited_fen), /Insufficient/);
    assert.equal(book.statement(account, deadline + 16 * day, Infinity).closing.amount, 40 * wan);
  });
}
