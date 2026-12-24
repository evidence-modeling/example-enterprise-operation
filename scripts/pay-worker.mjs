import { parentPort, workerData } from 'node:worker_threads';
import { openLedger } from '../ledger.mjs';

const { file, amount } = workerData;
const book = openLedger(file);
parentPort.once('message', () => {
  try {
    book.post({ account: '银行', receipt: String(amount), occurred: 1, amount: -amount });
    parentPort.postMessage(amount);
  } catch (error) {
    if (error.message !== 'Insufficient balance') throw error;
    parentPort.postMessage(0);
  } finally {
    book.close();
  }
});
parentPort.postMessage('ready');
