// Yuanshan's case book. Amounts are integer CNY fen; periods are [from, until).
export const accounts = Object.freeze({
  bank: '银行存款', receivables: '应收账款', materials: '原材料', workInProgress: '在产品',
  finishedGoods: '库存商品', equipment: '固定资产', suppliers: '应付账款', wages: '应付职工薪酬',
  bankLoan: '银行借款', bridgeLoan: '临时借款', dividendPayable: '应付股利',
  capital: '实收资本', retained: '未分配利润', revenue: '主营业务收入', cost: '主营业务成本',
});

const cashItems = {
  collections: ['operating', '销售商品收到的现金'],
  supplierPayments: ['operating', '购买商品支付的现金'],
  payrollPayments: ['operating', '支付给职工的现金'],
  equipmentPayments: ['investing', '购建固定资产支付的现金'],
  contributions: ['financing', '吸收投资收到的现金'],
  borrowings: ['financing', '取得借款收到的现金'],
  principalRepayments: ['financing', '偿还债务支付的现金'],
  dividendPayments: ['financing', '分配股利支付的现金'],
};

const cashGroups = { operating: '经营活动现金净额', investing: '投资活动现金净额', financing: '筹资活动现金净额' };
const assets = ['bank', 'receivables', 'materials', 'workInProgress', 'finishedGoods', 'equipment'];
const liabilities = ['suppliers', 'wages', 'bankLoan', 'bridgeLoan', 'dividendPayable'];
const equity = ['capital', 'retained'];
const earningsWeights = { revenue: -1, cost: -1 };
const retainedWeights = { retained: -1, ...earningsWeights };
const weights = (keys, weight) => Object.fromEntries(keys.map(key => [key, weight]));
const present = value => typeof value === 'string' && value.trim().length > 0;
const iso = value => new Date(value).toISOString();

function add(a, b) {
  const sum = a + b;
  if (!Number.isSafeInteger(sum)) throw Error('Accounting amount exceeds safe integer fen');
  return sum;
}

export function openAccountingBook({ enterprise, bookId, periods }) {
  const calendar = new Map();
  let start, end;
  for (const { id, from, until } of periods) {
    if (!present(id) || calendar.has(id) || ![from, until].every(Number.isSafeInteger) ||
        !(from < until) || (end !== undefined && from !== end)) throw Error('Invalid accounting period');
    start ??= from;
    end = until;
    calendar.set(id, { id, from, until, closed: false });
  }
  if (!present(enterprise) || !present(bookId) || !calendar.size) throw Error('Missing book scope');

  const journal = new Map();
  const corrected = new Set();
  function periodFor(at) {
    for (const period of calendar.values()) if (at >= period.from && at < period.until) return period;
    throw Error('Posting time outside accounting periods');
  }

  function voucher({ rule, businessRef, postedAt, sourceIds, lines }, details) {
    const period = periodFor(postedAt);
    if (!Number.isSafeInteger(postedAt)) throw Error('Invalid posting time');
    if (period.closed) throw Error(`Accounting period is closed: ${period.id}`);
    if (!/^[a-z][a-z0-9-]*$/.test(rule) || !present(businessRef)) throw Error('Missing posting rule or business reference');
    const id = `${rule}:${businessRef}`;
    if (journal.has(id)) throw Error(`Duplicate posting for rule and business: ${id}`);
    if (!sourceIds.length || !sourceIds.every(present)) throw Error('Missing source evidence');
    let debits = 0;
    let credits = 0;
    const entries = lines.map(({ account, side, amountFen, cashItem, source }, index) => {
      if (!Object.hasOwn(accounts, account) || !['debit', 'credit'].includes(side) ||
          !Number.isSafeInteger(amountFen) || amountFen <= 0) throw Error('Invalid journal entry');
      if (account === 'bank' ? !Object.hasOwn(cashItems, cashItem) : cashItem !== undefined) {
        throw Error('Cash-flow classification must belong to a bank entry');
      }
      if (!sourceIds.includes(source?.documentId) || !present(source?.field)) throw Error('Missing entry amount source');
      if (side === 'debit') debits = add(debits, amountFen);
      else credits = add(credits, amountFen);
      return Object.freeze({ line: index + 1, account, side, amountFen, ...(cashItem && { cashItem }),
        source: Object.freeze({ documentId: source.documentId, field: source.field }) });
    });
    if (debits === 0 || debits !== credits) throw Error('Unbalanced voucher');
    return Object.freeze({ id, rule, businessRef, postedAt, period: period.id, ...details,
      sourceIds: Object.freeze([...new Set(sourceIds)]), lines: Object.freeze(entries) });
  }

  function post(input) {
    const entry = voucher(input, { kind: 'ordinary' });
    journal.set(entry.id, entry);
    return entry;
  }

  function correct({ voucherId, postedAt, authorization, lines, sourceIds }) {
    const original = journal.get(voucherId);
    const period = periodFor(postedAt);
    const oldPeriod = original && calendar.get(original.period);
    if (original?.kind !== 'ordinary' || !oldPeriod.closed || oldPeriod.until > period.from) {
      throw Error('Cross-period correction requires an original in an earlier closed period');
    }
    if (corrected.has(voucherId)) throw Error('Original voucher already corrected');
    if (!present(authorization?.id) || !present(authorization?.reason)) throw Error('Missing correction authorization');
    const reference = Object.freeze({ id: authorization.id, reason: authorization.reason });
    const reversal = voucher({ rule: 'cross-period-reversal', businessRef: original.id, postedAt,
      sourceIds: original.sourceIds,
      lines: original.lines.map(line => ({ ...line, side: line.side === 'debit' ? 'credit' : 'debit' })),
    }, { kind: 'reversal', originalVoucherId: voucherId, authorization: reference });
    const replacement = voucher({ rule: 'cross-period-replacement', businessRef: original.id, postedAt,
      sourceIds: sourceIds ?? original.sourceIds, lines,
    }, { kind: 'replacement', originalVoucherId: voucherId, reversalVoucherId: reversal.id, authorization: reference });
    journal.set(reversal.id, reversal);
    journal.set(replacement.id, replacement);
    corrected.add(voucherId);
    return { reversal, replacement };
  }

  function reports({ from, until }) {
    if (![from, until].every(Number.isSafeInteger) || from < start || until > end || !(from < until)) {
      throw Error('Invalid report window');
    }
    function item(label, contribution, since = start, before = until) {
      let amountFen = 0;
      const trace = [];
      for (const entry of journal.values()) {
        if (entry.postedAt < since || entry.postedAt >= before) continue;
        for (const line of entry.lines) {
          const weight = contribution(line);
          if (!weight) continue;
          const contributionFen = (line.side === 'debit' ? weight : -weight) * line.amountFen;
          amountFen = add(amountFen, contributionFen);
          trace.push({ voucherId: entry.id, line: line.line, contributionFen });
        }
      }
      return { label, amountFen, trace };
    }
    const position = (key, weight) => item(accounts[key], line => line.account === key && weight);
    const balanceSheet = Object.fromEntries([
      ...assets.map(key => [key, position(key, 1)]),
      ...liabilities.map(key => [key, position(key, -1)]),
      ['capital', position('capital', -1)],
      ['retained', item(accounts.retained, line => retainedWeights[line.account])],
    ]);
    const assetWeights = weights(assets, 1);
    const liabilityWeights = weights(liabilities, -1);
    const equityWeights = { ...weights(equity, -1), ...earningsWeights };
    balanceSheet.assets = item('资产合计', line => assetWeights[line.account]);
    balanceSheet.liabilities = item('负债合计', line => liabilityWeights[line.account]);
    balanceSheet.equity = item('所有者权益合计', line => equityWeights[line.account]);
    balanceSheet.liabilitiesAndEquity = item('负债及所有者权益合计', line => liabilityWeights[line.account] ?? equityWeights[line.account]);

    const profitAndLoss = {
      revenue: item(accounts.revenue, line => line.account === 'revenue' && -1, from),
      cost: item(accounts.cost, line => line.account === 'cost' && 1, from),
      profit: item('净利润', line => earningsWeights[line.account], from),
    };
    const bank = line => line.account === 'bank';
    const cashFlow = Object.fromEntries(Object.entries(cashItems).map(([key, [, label]]) =>
      [key, item(label, line => line.cashItem === key, from)]));
    for (const [key, label] of Object.entries(cashGroups)) {
      cashFlow[key] = item(label, line => cashItems[line.cashItem]?.[0] === key, from);
    }
    cashFlow.net = item('现金净变动', bank, from);
    cashFlow.opening = item('期初现金', bank, start, from);
    cashFlow.closing = item('期末现金', bank);

    const checks = {
      balanceSheet: balanceSheet.assets.amountFen === balanceSheet.liabilitiesAndEquity.amountFen &&
        add(balanceSheet.liabilities.amountFen, balanceSheet.equity.amountFen) === balanceSheet.liabilitiesAndEquity.amountFen,
      profit: add(profitAndLoss.revenue.amountFen, -profitAndLoss.cost.amountFen) === profitAndLoss.profit.amountFen,
      cashActivities: add(add(cashFlow.operating.amountFen, cashFlow.investing.amountFen), cashFlow.financing.amountFen) === cashFlow.net.amountFen,
      cashRollForward: add(cashFlow.opening.amountFen, cashFlow.net.amountFen) === cashFlow.closing.amountFen,
      cashMatchesBalanceSheet: cashFlow.closing.amountFen === balanceSheet.bank.amountFen,
    };
    return { scope: { enterprise, bookId, currency: 'CNY', unit: 'fen', from: iso(from), untilExclusive: iso(until),
      balanceSheetAsOf: iso(until - 1) }, balanceSheet, profitAndLoss, cashFlow, checks };
  }

  function closePeriod(id) {
    const period = calendar.get(id);
    if (!period || period.closed) throw Error('Period is not open');
    for (const earlier of calendar.values()) {
      if (earlier === period) break;
      if (!earlier.closed) throw Error('Close earlier periods first');
    }
    const report = reports(period);
    if (!Object.values(report.checks).every(Boolean)) throw Error('Reports do not reconcile');
    period.closed = true;
    return report;
  }

  return { post, correct, reports, closePeriod, journal: () => [...journal.values()],
    periods: () => [...calendar.values()].map(({ id, from, until, closed }) =>
      ({ id, from: iso(from), untilExclusive: iso(until), closed })) };
}
