import assert from 'node:assert/strict';
import { test } from 'node:test';
import { publishedContract } from './profit-contract.mjs';
import { startProfitService, testToken } from './profit-service.mjs';

const contract = publishedContract();
const base = '2026-06-01T09:00:00+08:00';
const acceptanceAt = '2026-06-20T10:00:00+08:00';
const receiptAt = '2026-07-01T09:00:00+08:00';
const deadline = '2026-07-08T10:00:00+08:00';

async function client(t) {
  const server = await startProfitService(contract);
  t.after(() => server.close());
  return async (name, ids = {}, input, { at = base, status = 201, etag } = {}) => {
    const { path, method } = contract.operations.get(name);
    const url = path.replace(/\{([^}]+)\}/g, (_, key) => encodeURIComponent(ids[key]));
    const response = await fetch(server.target + url, {
      method,
      headers: {
        authorization: `Bearer ${testToken}`,
        [contract.clockHeader]: at,
        ...(etag && { 'if-match': etag }),
        ...(method === 'POST' && { 'content-type': 'application/json' }),
      },
      ...(method === 'POST' && { body: JSON.stringify(input ?? {}) }),
    });
    const body = await response.json();
    assert.equal(response.status, status, `${name}: ${JSON.stringify(body)}`);
    assert.equal(response.headers.get('content-type'), status >= 400 ? 'application/problem+json' : 'application/hal+json');
    if (status === 201) assert.equal(response.headers.get('location'), body._links.self.href);
    return { status: response.status, body, etag: response.headers.get('etag') };
  };
}

async function deliver(call, { price = 100000000, materials = 60000000, wages = 20000000 } = {}) {
  const window = { expired_at: deadline };
  for (const [group, request, credit, field, amount, bank] of [
    ['EquityAgreement', 'ContributionRequest', 'ContributionCredit', 'contribution_fen', 30000000, 'TEST-EQUITY'],
    ['LoanAgreement', 'DrawdownRequest', 'LoanCredit', 'principal_fen', 50000000, 'TEST-LOAN'],
  ]) {
    const { body: agreement } = await call(`sign${group}`, {}, { [field]: amount, ...(group === 'LoanAgreement' && { interest_bearing: false }) });
    await call(`request${request}`, { contractId: agreement.id }, window);
    await call(`confirm${credit}`, { contractId: agreement.id }, { credited_fen: amount, credit_reference: bank });
  }
  const { body: equipment } = await call('signEquipmentAgreement', {}, { price_fen: 60000000 });
  const { body: purchase } = await call('requestEquipmentPurchaseRequest', { contractId: equipment.id }, window);
  await call('confirmEquipmentAcceptance', { equipmentPurchaseRequestId: purchase.id }, { acceptance_reference: 'TEST-EQP-ACCEPT', asset_reference: 'TEST-EQP' });
  const { body: equipmentPayment } = await call('requestEquipmentPaymentRequest', { contractId: equipment.id }, window);
  await call('confirmEquipmentPayment', { equipmentPaymentRequestId: equipmentPayment.id }, { paid_fen: 60000000, bank_debit_reference: 'TEST-EQP-DEBIT' });
  const { body: supplier } = await call('signMaterialsAgreement', {}, { price_fen: materials });
  const { body: purchaseMaterials } = await call('requestMaterialsPurchaseRequest', { contractId: supplier.id }, window);
  await call('confirmMaterialsReceipt', { materialsPurchaseRequestId: purchaseMaterials.id }, { received_batches: 1, warehouse_receipt_reference: 'TEST-MATERIALS' }, { at: '2026-06-08T10:00:00+08:00' });
  const { body: payable } = await call('requestMaterialsPayable', { contractId: supplier.id }, {}, { at: '2026-06-08T10:01:00+08:00' });
  const { body: production } = await call('signProductionTaskTerms', {}, { task_number: 'TEST-TASK' }, { at: '2026-06-09T09:00:00+08:00' });
  for (const [kind, result, field, value] of [
    ['Material', 'MaterialIssue', 'issued_batches', 1], ['Hours', 'HoursConfirmation', 'worked_hours', 40],
    ['Wage', 'WageAssessment', 'wage_fen', wages], ['Finish', 'FinishedReceipt', 'finished_batches', 1],
  ]) {
    const at = '2026-06-16T10:00:00+08:00';
    const { body: request } = await call(`requestTask${kind}Request`, { contractId: production.id }, window, { at });
    await call(`confirmTask${result}`, { [`task${kind}RequestId`]: request.id }, { [field]: value }, { at });
  }
  const { body: payroll } = await call('signPayrollTerms', {}, { wage_due_at: deadline });
  await call('requestPayrollWagePayable', { contractId: payroll.id }, {});
  const { body: sale } = await call('signEquipmentSalesTerms', {}, { price_fen: price });
  const ids = { contractId: sale.id };
  await call('requestEquipmentSalesDeliveryRequest', ids, window, { at: acceptanceAt });
  await call('confirmEquipmentSalesDelivery', ids, { delivered_batches: 1 }, { at: acceptanceAt });
  await call('requestEquipmentSalesAcceptanceRequest', ids, window, { at: acceptanceAt });
  return { ids, payable, payroll };
}

const amounts = ({ revenue_fen, cost_fen, profit_fen }) => ({ revenue_fen, cost_fen, profit_fen });
const errorView = ({ status, body }) => ({ status, rule: body.code, ...(body.errors && { errors: body.errors }) });

// Only project observed, public scenario values. Never include raw headers,
// credentials, generated business IDs, local paths, or an unfiltered body.
function evidence(t, assertion, observation) {
  t.diagnostic(JSON.stringify({ assertion, ...observation }));
}

test('acceptance derives profit, rejects a 50-million-fen override and leaves the same request usable', async (t) => {
  const call = await client(t);
  const { ids } = await deliver(call);
  const rejected = await call('confirmEquipmentSalesAcceptance', ids, { accepted: true, profit_fen: 50000000 }, { at: acceptanceAt, status: 422 });
  assert.equal(rejected.body.code, 'input.forbiddenField');
  assert.equal(rejected.body.errors[0].pointer, '/profit_fen');
  assert.equal(rejected.body.errors[0].code, 'input.forbiddenField');
  assert.match(rejected.body.errors[0].detail, /recognized revenue minus the confirmed batch cost/);
  evidence(t, 'callers-cannot-set-profit', { attempted_fen: 50000000, ...errorView(rejected) });
  const accepted = await call('confirmEquipmentSalesAcceptance', ids, { accepted: true }, { at: acceptanceAt });
  assert.deepEqual(amounts(accepted.body), { revenue_fen: 100000000, cost_fen: 80000000, profit_fen: 20000000 });
  evidence(t, 'case-profit', { status: accepted.status, ...amounts(accepted.body) });
  const read = await call('readEquipmentSalesAcceptance', { equipmentSalesAcceptanceId: accepted.body.id }, undefined, { at: acceptanceAt, status: 200 });
  assert.deepEqual(amounts(read.body), amounts(accepted.body));
});

test('customer refusal does not create a receivable and the same delivery can still be accepted', async (t) => {
  const call = await client(t);
  const { ids } = await deliver(call);
  const rejected = await call('confirmEquipmentSalesAcceptance', ids, { accepted: false }, { at: acceptanceAt, status: 409 });
  assert.equal(rejected.body.code, 'guard.rejected');
  assert.equal(rejected.body.failedRuleRef, 'equipment-sales.acceptance-after-delivery');
  assert.equal(rejected.body.errors[0].pointer, '/accepted');
  evidence(t, 'customer-refuses-delivery', errorView(rejected));

  const missing = await call('requestSalesPaymentRequest', ids, { expired_at: deadline }, { at: acceptanceAt, status: 409 });
  assert.equal(missing.body.code, 'request.preconditionFailed');
  evidence(t, 'missing-customer-acceptance', errorView(missing));

  const accepted = await call('confirmEquipmentSalesAcceptance', ids, { accepted: true }, { at: acceptanceAt });
  assert.deepEqual(amounts(accepted.body), { revenue_fen: 100000000, cost_fen: 80000000, profit_fen: 20000000 });
  const receivable = await call('requestSalesPaymentRequest', ids, { expired_at: deadline }, { at: acceptanceAt });
  assert.equal(receivable.body.receivable_fen, accepted.body.revenue_fen);
  evidence(t, 'receivable-after-qualified-acceptance', { status: receivable.status, receivable_fen: receivable.body.receivable_fen });
});

test('changed upstream cost changes profit without rewriting the fixed contractual price', async (t) => {
  const call = await client(t);
  const { ids } = await deliver(call, { materials: 63000000, wages: 22000000 });
  const accepted = await call('confirmEquipmentSalesAcceptance', ids, { accepted: true }, { at: acceptanceAt });
  assert.deepEqual(amounts(accepted.body), { revenue_fen: 100000000, cost_fen: 85000000, profit_fen: 15000000 });
  evidence(t, 'changed-source-cost', { status: accepted.status, ...amounts(accepted.body) });
});

test('partial credits preserve income, reject duplicate reconciliation and do not fund a larger payment', async (t) => {
  const call = await client(t);
  const { ids, payable, payroll } = await deliver(call);
  const accepted = await call('confirmEquipmentSalesAcceptance', ids, { accepted: true }, { at: acceptanceAt });
  const { body: request } = await call('requestSalesPaymentRequest', ids, { expired_at: deadline }, { at: acceptanceAt });
  const credit = { paid_fen: 40000000, bank_reference: 'TEST-PARTIAL-001' };
  await call('confirmSalesPaymentCredit', ids, credit, { at: receiptAt });
  const duplicate = await call('confirmSalesPaymentCredit', ids, credit, { at: receiptAt, status: 409 });
  assert.equal(duplicate.body.code, 'ledger.duplicateReference');
  evidence(t, 'duplicate-reconciliation', errorView(duplicate));
  const open = await call('readSalesPaymentRequest', { salesPaymentRequestId: request.id }, undefined, { at: receiptAt, status: 200 });
  assert.equal(open.body.requestState, 'open');
  const review = await call('confirmSalesPaymentDeadlineReview', ids, {}, { at: deadline });
  const observed = Object.fromEntries(['collected_fen', 'outstanding_fen', 'cash_fen', 'due_fen', 'available_after_due_fen', 'funding_gap_fen', 'underpaid_at_deadline', 'can_cover_due_without_overdraft'].map((key) => [key, review.body[key]]));
  assert.deepEqual(observed, { collected_fen: 40000000, outstanding_fen: 60000000, cash_fen: 60000000, due_fen: 80000000,
    available_after_due_fen: 0, funding_gap_fen: 20000000, underpaid_at_deadline: true, can_cover_due_without_overdraft: false });
  evidence(t, 'partial-payment-at-deadline', { status: review.status, ...observed });
  const original = await call('readEquipmentSalesAcceptance', { equipmentSalesAcceptanceId: accepted.body.id }, undefined, { at: deadline, status: 200 });
  assert.equal(original.body.profit_fen, 20000000);
  await call('confirmMaterialsPayment', { materialsPayableId: payable.id }, { paid_fen: 60000000, bank_debit_reference: 'TEST-SUPPLIER-DEBIT' }, { at: deadline });
  const blocked = await call('confirmPayrollWagePayment', { contractId: payroll.id }, { paid_fen: 20000000, payment_reference: 'TEST-WAGE-DEBIT' }, { at: deadline, status: 409 });
  assert.equal(blocked.body.code, 'ledger.insufficientBalance');
  evidence(t, 'payment-cannot-overdraw', errorView(blocked));
});

test('journal rejects unequal debit and credit and refuses to post the same acceptance twice', async (t) => {
  const call = await client(t);
  const { ids } = await deliver(call);
  const { body: accepted } = await call('confirmEquipmentSalesAcceptance', ids, { accepted: true }, { at: acceptanceAt });
  const ledger = { ledgerId: 'yuanshan-case' };
  const source = accepted._links.self.href;
  const voucher = { posting_kind: 'sales-revenue', source_ref: source, basis_ref: source, business_at: acceptanceAt,
    debit_account: '应收账款', credit_account: '主营业务收入', debit_fen: 100000000, credit_fen: 100000000 };
  const { etag } = await call('readYuanshanCnyLedger', ledger, undefined, { at: acceptanceAt, status: 200 });
  const unbalanced = await call('createAccountingVoucher', ledger, { ...voucher, credit_fen: voucher.credit_fen - 1 }, { at: acceptanceAt, etag, status: 422 });
  assert.equal(unbalanced.body.errors[0].pointer, '/credit_fen');
  evidence(t, 'unbalanced-journal-voucher', errorView(unbalanced));
  const first = await call('createAccountingVoucher', ledger, voucher, { at: acceptanceAt, etag });
  const second = await call('createAccountingVoucher', ledger, voucher, { at: acceptanceAt, etag: first.etag });
  const reviewed_at = '2026-06-20T10:02:00+08:00';
  async function post(voucherId, status) {
    const scope = { ...ledger, voucherId };
    const { etag } = await call('readAccountingVoucher', scope, undefined, { at: reviewed_at, status: 200 });
    return call('createAccountingPosting', scope, { reviewed_at }, { at: reviewed_at, etag, status });
  }
  await post(first.body.id, 201);
  const duplicate = await post(second.body.id, 409);
  assert.equal(duplicate.body.code, 'accounting.duplicatePosting');
  await call('readAccountingPosting', { ...ledger, voucherId: first.body.id }, undefined, { at: reviewed_at, status: 200 });
  await call('readAccountingPosting', { ...ledger, voucherId: second.body.id }, undefined, { at: reviewed_at, status: 404 });
  evidence(t, 'duplicate-journal-posting', errorView(duplicate));
});
