import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { Worker } from 'node:worker_threads';
import { once } from 'node:events';
import { openLedger } from './ledger.mjs';

const wan = 1_000_000;

test('inventory is batch-specific; rejected withdrawals cannot alter the next period', t => {
  const book = openLedger(':memory:');
  t.after(book.close);
  const material = { account: '原材料', batch: 'A', quantity: 1, amount: 60 * wan };
  book.post({ ...material, receipt: '入库', occurred: 1 });
  const issue = { ...material, receipt: '领料', occurred: 2, quantity: -1, amount: -material.amount };
  assert.throws(() => book.post({ ...issue, batch: 'B' }), /Insufficient/);
  assert.throws(() => book.post({ ...issue, quantity: -2 }), /Insufficient/);
  assert.deepEqual(book.post(issue), { quantity: 0, amount: 0 });
  assert.throws(() => book.post(issue), /UNIQUE/);
  const raw = book.statement('原材料', 2, 3, 'A');
  assert.deepEqual(raw.opening, book.statement('原材料', 1, 2, 'A').closing);
  assert.deepEqual(raw.lines.map(line => line.receipt), ['领料']);
  const cost = -raw.lines[0].amount + 20 * wan;
  const product = { account: '成品', batch: 'A', amount: cost, quantity: 1 };
  assert.equal(book.post({ ...product, receipt: '完工', occurred: 3 }).amount, 80 * wan);
  const sale = { ...product, receipt: '交付', occurred: 4, amount: -cost, quantity: -1 };
  assert.deepEqual(book.post(sale), { quantity: 0, amount: 0 });
  assert.throws(() => book.post(sale), /UNIQUE/);
  assert.deepEqual(book.statement('成品', 5, 6, 'A').opening, { quantity: 0, amount: 0 });
});

test('a receipt cannot be credited twice or inserted before an existing balance', t => {
  const book = openLedger(':memory:');
  t.after(book.close);
  const receipt = { account: '银行', receipt: '回款1', occurred: 5, amount: 40 * wan };
  book.post(receipt);
  assert.throws(() => book.post(receipt), /UNIQUE/);
  assert.throws(() => book.post({ ...receipt, receipt: '追加', occurred: 4 }), /Out-of-order/);
  assert.equal(book.statement('银行', 6, 7).closing.amount, 40 * wan);
});

test('two connections race to pay 80 and 70 yuan from 100 yuan', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'yuanshan-'));
  const file = join(dir, 'accounts.db');
  const book = openLedger(file);
  const workers = [];
  t.after(async () => {
    await Promise.all(workers.map(w => w.terminate()));
    book.close();
    rmSync(dir, { recursive: true, force: true });
  });
  book.post({ account: '银行', receipt: '存入', occurred: 0, amount: 10000 });
  const url = new URL('./scripts/pay-worker.mjs', import.meta.url);
  for (const amount of [8000, 7000]) workers.push(new Worker(url, { workerData: { file, amount } }));
  await Promise.all(workers.map(w => once(w, 'message')));
  const payments = await Promise.all(workers.map(async w => {
    const done = once(w, 'message');
    w.postMessage('go');
    return (await done)[0];
  }));
  assert.equal(payments.filter(Boolean).length, 1);
  const result = book.statement('银行', 1, 2);
  assert.equal(result.lines.length, 1);
  assert.equal(result.closing.amount, 10000 - Math.max(...payments));
  assert.ok(result.closing.amount >= 0);
});
