import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openLedger } from './ledger.mjs';
import { collections, distribution, liquidity } from './collections.mjs';

const wan = 1_000_000;
const deadline = Date.parse('2026-07-08T10:00:00+08:00');
const account = '银行';
function scenario(t) {
  const book = openLedger(':memory:');
  t.after(book.close);
  const claim = collections({ request: 'sale', amount: 100 * wan, deadline, book, account });
  const pay = (receipt, amount, offset, forRequest = 'sale') => claim.receive({
    forRequest, receipt, occurred: deadline + offset, amount: amount * wan,
  });
  return { book, claim, pay };
}

for (const offset of [-1, 0]) {
  test('40 + 60 clears the invoice at deadline offset ' + offset, t => {
    const { claim, pay } = scenario(t);
    assert.equal(pay('first', 40, -2).status, 'open');
    assert.throws(() => claim.close(deadline - 1), /not reached/);
    assert.throws(() => pay('first', 40, -1), /UNIQUE/);
    assert.equal(pay('second', 60, offset).status, 'fulfilled');
    assert.equal(claim.close(deadline).outstanding, 0);
  });
}

test('no payment at deadline: later payment can settle debt, never erase breach', t => {
  const { claim, pay } = scenario(t);
  assert.throws(() => pay('late', 100, 1), /window/);
  const closed = claim.close(deadline);
  assert.equal(closed.status, 'breached');
  assert.equal(closed.outstanding, 100 * wan);
  assert.throws(() => pay('late', 100, 1), /window/);
  assert.throws(() => pay('backdated', 100, 0, closed.settlement), /window/);
  const paid = pay('late', 100, 1, closed.settlement);
  assert.equal(paid.status, 'breached');
  assert.equal(paid.outstanding, 0);
  assert.throws(() => pay('again', 100, 2, closed.settlement), /Already settled/);
});

test('distribution needs a resolution, eligibility, retained earnings and available cash', () => {
  const terms = { decision: true, conditionsMet: true, retained: 20 * wan, cash: 40 * wan, due: 0, amount: 5 * wan };
  assert.throws(() => distribution({ ...terms, decision: false }), /not approved/);
  assert.throws(() => distribution({ ...terms, conditionsMet: false }), /not approved/);
  assert.throws(() => distribution({ ...terms, amount: 21 * wan }), /Insufficient/);
  const maturity = liquidity(terms.cash, 50 * wan, 0);
  assert.equal(maturity.shortfall, 10 * wan);
  assert.throws(() => distribution({ ...terms, due: maturity.due }), /Insufficient/);
  assert.deepEqual(distribution(terms), { cash: 35 * wan, retained: 15 * wan });
});
