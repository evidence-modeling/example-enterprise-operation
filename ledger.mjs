import { DatabaseSync } from 'node:sqlite';

// One database per enterprise. Amounts are integer fen. Postings are immutable;
// the evidence reference identifies one economic event, not a delivery attempt.
export function openLedger(filename) {
  const db = new DatabaseSync(filename);
  db.exec(`
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS postings (
      receipt TEXT PRIMARY KEY NOT NULL CHECK(length(receipt) > 0),
      occurred INTEGER NOT NULL,
      account TEXT NOT NULL CHECK(length(account) > 0),
      batch TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      amount INTEGER NOT NULL,
      CHECK(quantity = 0 OR length(batch) > 0)
    ) STRICT;
    CREATE INDEX IF NOT EXISTS account_history ON postings(account, batch, occurred);
  `);
  const sum = db.prepare(`SELECT coalesce(sum(amount),0) AS amount, coalesce(sum(quantity),0) AS quantity
    FROM postings WHERE account = ? AND batch = ? AND occurred < ?`);
  const last = db.prepare('SELECT max(occurred) AS at FROM postings WHERE account = ? AND batch = ?');
  const insert = db.prepare('INSERT INTO postings VALUES (?, ?, ?, ?, ?, ?)');
  const entries = db.prepare(`SELECT receipt, occurred, quantity, amount FROM postings
    WHERE account = ? AND batch = ? AND occurred >= ? AND occurred < ? ORDER BY occurred, rowid`);
  function post({ receipt, occurred, account, batch = '', quantity = 0, amount }) {
    if (![occurred, quantity, amount].every(Number.isSafeInteger)) throw Error('Invalid time, units or fen');
    db.exec('BEGIN IMMEDIATE');
    try {
      const latest = last.get(account, batch).at;
      if (latest !== null && occurred < latest) throw Error('Out-of-order posting');
      insert.run(receipt, occurred, account, batch, quantity, amount);
      const balance = sum.get(account, batch, Infinity);
      if (balance.quantity < 0 || balance.amount < 0) throw Error('Insufficient balance');
      db.exec('COMMIT');
      return { ...balance };
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }
  function statement(account, from, until, batch = '') {
    if (!(from < until)) throw Error('Invalid period');
    let opening, rows;
    db.exec('BEGIN');
    try {
      opening = { ...sum.get(account, batch, from) };
      rows = entries.all(account, batch, from, until);
    } finally {
      db.exec('ROLLBACK');
    }
    let closing = opening;
    const lines = rows.map(entry => {
      const before = closing;
      closing = { quantity: before.quantity + entry.quantity, amount: before.amount + entry.amount };
      return { ...entry, before, after: closing };
    });
    return { account, batch, from, until, opening, lines, closing };
  }
  return { post, statement, close: () => db.close() };
}
