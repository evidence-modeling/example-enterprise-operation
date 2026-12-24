// A deadline includes transfers at that instant. Close only after processing
// all receipts through that instant; later payments settle the linked debt.
export function collections({ request, amount, deadline, book, account }) {
  if (!request || !Number.isSafeInteger(amount) || amount <= 0 || !Number.isSafeInteger(deadline)) {
    throw Error('Invalid collection terms');
  }
  let received = 0;
  let closedAtDeadline = false;
  const settlement = request + '/settlement';
  function state() {
    return {
      request, received, outstanding: amount - received,
      status: closedAtDeadline ? 'breached' : received === amount ? 'fulfilled' : 'open',
      settlement: closedAtDeadline ? settlement : null,
    };
  }
  function receive({ forRequest, receipt, occurred, amount: credit }) {
    if (received === amount) throw Error('Already settled');
    if (closedAtDeadline ? forRequest !== settlement || occurred <= deadline
                         : forRequest !== request || occurred > deadline) {
      throw Error('Wrong request or payment window');
    }
    if (!Number.isSafeInteger(credit) || credit <= 0 || credit > amount - received) {
      throw Error('Invalid credit');
    }
    book.post({ receipt, occurred, account, amount: credit });
    received += credit;
    return state();
  }
  function close(asOf) {
    if (!Number.isSafeInteger(asOf) || asOf < deadline) throw Error('Deadline not reached');
    if (received < amount) closedAtDeadline = true;
    return state();
  }
  return { receive, close, state };
}

export function liquidity(cash, supplier, payroll) {
  const due = supplier + payroll;
  return { cash, due, forecast: cash - due, shortfall: Math.max(due - cash, 0) };
}

export function distribution({ decision, conditionsMet, retained, cash, due, amount }) {
  if (!decision || !conditionsMet) throw Error('Distribution not approved');
  if (!Number.isSafeInteger(amount) || amount <= 0 || amount > retained || amount > cash - due) {
    throw Error('Insufficient distributable funds');
  }
  return { retained: retained - amount, cash: cash - amount };
}
