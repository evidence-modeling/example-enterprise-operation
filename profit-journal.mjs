import { accounts, openAccountingBook } from './accounting.mjs';

export const journalOperations = ['readYuanshanCnyLedger', 'createAccountingVoucher', 'readAccountingVoucher', 'createAccountingPosting', 'readAccountingPosting'];
const ledgerPath = '/yuanshan-cny-ledgers/yuanshan-case';
const rules = {
  'sales-revenue': { kind: 'EquipmentSalesAcceptance', amount: 'revenue_fen', debit: 'receivables', credit: 'revenue' },
  'sales-cost': { kind: 'EquipmentSalesAcceptance', amount: 'cost_fen', debit: 'cost', credit: 'finishedGoods' },
  'customer-receipt': { kind: 'SalesPaymentCredit', amount: 'paid_fen', debit: 'bank', credit: 'receivables', cashItem: 'collections' },
};

export function caseJournal({ resources, base, requireState, requireInput, need, Problem }) {
  const book = openAccountingBook({ enterprise: 'yuanshan', bookId: 'yuanshan-case', periods: [
    { id: '2026-06', from: Date.parse('2026-06-01T00:00:00+08:00'), until: Date.parse('2026-07-01T00:00:00+08:00') },
    { id: '2026-07', from: Date.parse('2026-07-01T00:00:00+08:00'), until: Date.parse('2026-08-01T00:00:00+08:00') },
  ] });
  let revision = 0;
  const vouchers = new Map();
  const postedSources = new Set();
  const ledgerTag = () => `"ledger-${revision}"`;
  const voucherTag = (voucher) => `"${voucher.data.id}-${voucher.posting ? 'posted' : 'draft'}"`;
  const result = (status, body, location, etag) => ({ status, body, location, etag });
  function version(given, expected) {
    if (given !== expected) throw new Problem(412, 'request.preconditionFailed', 'Use the current ETag before writing.');
  }
  function voucherView(voucher) {
    const links = base(voucher);
    if (!voucher.posting) links['ev:create-accounting-posting'] = { href: `${voucher.path}/accounting-posting` };
    return { ...voucher.data, _links: links };
  }

  return (operationId, path, params, input, ifMatch) => {
    if (params.ledgerId !== 'yuanshan-case') throw new Problem(404, 'resource.notFound', 'Case ledger not found.');
    if (operationId === 'readYuanshanCnyLedger') {
      const _links = base({ path: ledgerPath });
      _links['ev:create-accounting-voucher'] = { href: `${ledgerPath}/accounting-vouchers` };
      return result(200, { id: 'yuanshan-case', currency: 'CNY', _links }, undefined, ledgerTag());
    }
    if (operationId === 'createAccountingVoucher') {
      version(ifMatch, ledgerTag());
      requireInput(input.debit_fen === input.credit_fen && input.debit_fen > 0, 'credit_fen', 'Debit and credit must have the same positive amount.');
      const rule = Object.hasOwn(rules, input.posting_kind) && rules[input.posting_kind];
      requireInput(rule, 'posting_kind', 'Not an exercised sales posting rule.');
      const source = resources.get(input.source_ref);
      need(source?.kind === rule.kind, 'The original business record must exist and match the posting rule.');
      const basisRef = input.posting_kind === 'sales-cost'
        ? [...resources.values()].find(({ kind, data }) => kind === 'TaskFinishedReceipt' &&
            source.agreement.requests.get('EquipmentSalesDeliveryRequest').result.data.production_receipt_id === data.id)?.path
        : source.path;
      requireInput(input.basis_ref === basisRef, 'basis_ref', 'The amount basis must cite the original business record or the delivered production receipt.');
      requireInput(Date.parse(input.business_at) === Date.parse(source.data.confirmed_at), 'business_at', 'Use the original business time.');
      requireInput(input.debit_account === accounts[rule.debit], 'debit_account', 'Debit account differs from the posting rule.');
      requireInput(input.credit_account === accounts[rule.credit], 'credit_account', 'Credit account differs from the posting rule.');
      requireInput(input.debit_fen === source.data[rule.amount], 'debit_fen', 'The posted amount differs from its source record.');
      if (rule.kind === 'SalesPaymentCredit') requireInput(input.bank_reference === source.data.bank_reference, 'bank_reference', 'Use the receipt bank reference.');
      const id = `voucher-${++revision}`;
      const voucher = { path: `${path}/${id}`, data: { ...input, id }, source, rule };
      vouchers.set(id, voucher);
      return result(201, voucherView(voucher), voucher.path, ledgerTag());
    }
    const voucher = vouchers.get(params.voucherId);
    if (!voucher) throw new Problem(404, 'resource.notFound', 'Accounting voucher not found.');
    if (operationId === 'readAccountingVoucher') return result(200, voucherView(voucher), undefined, voucherTag(voucher));
    if (operationId === 'readAccountingPosting') {
      if (!voucher.posting) throw new Problem(404, 'resource.notFound', 'Posting not found.');
      return result(200, voucher.posting);
    }
    version(ifMatch, voucherTag(voucher));
    const { data, rule, source } = voucher;
    const entryKey = `${data.posting_kind}:${source.path}`;
    requireState(!postedSources.has(entryKey), 'accounting.duplicatePosting', 'This source has already been posted under the same rule.');
    const at = Date.parse(data.business_at);
    requireInput(Date.parse(input.reviewed_at) >= at, 'reviewed_at', 'The review must not predate the business record.');
    const sourceEvidence = { documentId: data.basis_ref, field: rule.amount };
    book.post({ rule: data.posting_kind, businessRef: source.path, postedAt: at, sourceIds: [data.source_ref, data.basis_ref], lines: [
      { account: rule.debit, side: 'debit', amountFen: data.debit_fen, source: sourceEvidence, ...(rule.cashItem && { cashItem: rule.cashItem }) },
      { account: rule.credit, side: 'credit', amountFen: data.credit_fen, source: sourceEvidence },
    ] });
    postedSources.add(entryKey);
    voucher.posting = { id: `posting-${data.id}`, reviewed_at: input.reviewed_at, _links: base({ path }) };
    return result(201, voucher.posting, path, voucherTag(voucher));
  };
}
