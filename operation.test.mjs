import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { openLedger } from './ledger.mjs';
import { collections, liquidity } from './collections.mjs';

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

for (const full of [true, false]) {
  test(full ? '全额收款与到期义务' : '部分回款、临时融资与关联清偿', t => {
    const { book, cash } = delivery(t);
    const due = supplier.payable_fen + wages;
    const claim = collections({ request: 'sale', amount: revenue, deadline, book, account });
    claim.receive({ forRequest: 'sale', receipt: '客户到账', occurred: deadline - 1, amount: full ? revenue : 40 * wan });
    const debt = claim.close(deadline);
    assert.equal(debt.status, full ? 'fulfilled' : 'breached');
    assert.equal(debt.outstanding, full ? 0 : 60 * wan);
    const { opening, closing } = book.statement(account, deadline - 1, deadline + 1);
    assert.equal(opening.amount, 20 * wan);
    assert.deepEqual(liquidity(closing.amount, supplier.payable_fen, wages), {
      cash: (full ? 120 : 60) * wan, due: 80 * wan,
      forecast: (full ? 40 : -20) * wan, shortfall: full ? 0 : 20 * wan,
    });
    if (!full) {
      assert.throws(() => cash('试付全部', deadline, -due), /Insufficient/);
      assert.equal(cash('临时借款', deadline, 20 * wan), due);
    }
    cash('付货款', deadline, -supplier.payable_fen);
    assert.equal(cash('付工资', deadline, -wages), full ? 40 * wan : 0);
    if (!full) {
      const occurred = deadline + 15 * day;
      const credit = { forRequest: debt.settlement, receipt: '补款', occurred, amount: debt.outstanding };
      assert.equal(claim.receive(credit).outstanding, 0);
      assert.throws(() => claim.receive(credit), /Already settled/);
      assert.equal(cash('归还临时本金', occurred, -20 * wan), 40 * wan);
      assert.throws(() => cash('归还临时本金', occurred, -20 * wan), /UNIQUE/);
    }
    assert.equal(revenue - cost, 20 * wan);
    assert.throws(() => cash('原借款到期试付', deadline + 16 * day, -loan.credited_fen), /Insufficient/);
    assert.equal(book.statement(account, deadline + 16 * day, Infinity).closing.amount, 40 * wan);
  });
}
