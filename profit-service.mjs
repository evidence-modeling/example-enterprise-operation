import { createServer } from 'node:http';
import { once } from 'node:events';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { publishedContract, salesFlows, storyIdentity } from './profit-contract.mjs';
import { caseJournal, journalOperations } from './profit-journal.mjs';

export const testToken = 'yuanshan-loopback-test';
const bankAccount = '/corporate-bank-accounts/yuanshan-main-account';
const equipment = '/purchased-equipments/equipment-2026-06';
const materials = '/purchased-materialses/materials-2026-06';
const batch = '/finished-equipment-sales-batches/finished-equipment-2026-06';
const curies = [{ name: 'ev', href: 'https://evidence.local/rels/{rel}', templated: true }];
const kebab = (name) => name.replace(/[A-Z]/g, (letter, offset) => `${offset ? '-' : ''}${letter.toLowerCase()}`);
const link = (href) => ({ href });

class Problem extends Error {
  constructor(status, code, detail, field) {
    super(detail);
    Object.assign(this, { status, code, field });
  }
}
function requireState(value, code, detail) {
  if (!value) throw new Problem(409, code, detail);
  return value;
}
function requireInput(value, field, detail) {
  if (!value) throw new Problem(422, 'input.invalidValue', detail, field);
}

// Exact case routes. Requests and confirmations are attached to an actual
// agreement; creating one here never creates upstream facts implicitly.
const groups = {
  EquityAgreement: { subject: bankAccount, requests: { ContributionRequest: 'ContributionCredit' } },
  LoanAgreement: { subject: bankAccount, requests: { DrawdownRequest: 'LoanCredit' } },
  EquipmentAgreement: { subject: equipment, requests: { EquipmentPurchaseRequest: 'EquipmentAcceptance', EquipmentPaymentRequest: 'EquipmentPayment' } },
  MaterialsAgreement: { subject: materials, requests: { MaterialsPurchaseRequest: 'MaterialsReceipt', MaterialsPayable: 'MaterialsPayment' } },
  ProductionTaskTerms: { requests: { TaskMaterialRequest: 'TaskMaterialIssue', TaskHoursRequest: 'TaskHoursConfirmation', TaskWageRequest: 'TaskWageAssessment', TaskFinishRequest: 'TaskFinishedReceipt' } },
  PayrollTerms: { requests: { PayrollWagePayable: 'PayrollWagePayment' } },
  EquipmentSalesTerms: { subject: batch, requests: { EquipmentSalesDeliveryRequest: 'EquipmentSalesDelivery', EquipmentSalesAcceptanceRequest: 'EquipmentSalesAcceptance', SalesPaymentRequest: 'SalesPaymentDeadlineReview' } },
};
const requests = new Map(Object.entries(groups).flatMap(([group, { requests }]) =>
  Object.entries(requests).map(([request, result]) => [request, { group, result }])));
const confirmations = new Map([...requests].map(([request, { group, result }]) => [result, { request, group }]));
confirmations.set('SalesPaymentCredit', { request: 'SalesPaymentRequest', group: 'EquipmentSalesTerms' });

function caseOperations(contract) {
  const supported = new Set(['readCorporateBankAccount', 'readPurchasedEquipment', 'readPurchasedMaterials', 'readFinishedEquipmentSalesBatch', ...journalOperations]);
  for (const group of Object.keys(groups)) {
    supported.add(`sign${group}`);
    supported.add(`read${group}`);
  }
  for (const request of requests.keys()) {
    supported.add(`request${request}`);
    supported.add(`read${request}`);
  }
  for (const result of confirmations.keys()) {
    supported.add(`confirm${result}`);
    supported.add(`read${result}`);
  }
  return [...supported].flatMap((name) => {
    const operation = contract.operations.get(name);
    if (!operation) {
      // The selected service supports some agreement writes without a published
      // canonical agreement GET; do not expose any route not in the release.
      if (name.startsWith('read') && Object.hasOwn(groups, name.slice(4))) return [];
      throw new Error(`Missing published operation ${name}`);
    }
    const names = [];
    const pattern = operation.path.split('/').map((part) => {
      if (!part.startsWith('{')) return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      names.push(part.slice(1, -1));
      return '([^/]+)';
    }).join('/');
    return [{ name, ...operation, names, match: new RegExp(`^${pattern}$`) }];
  });
}

function readInput(schema, body) {
  if (body === null || Array.isArray(body) || typeof body !== 'object') {
    throw new Problem(422, 'input.invalidValue', 'The request must be a JSON object.');
  }
  for (const [field, value] of Object.entries(body)) {
    const property = schema?.properties?.[field];
    if (!property || property.readOnly) {
      const detail = field === 'profit_fen' ? 'profit_fen is derived from recognized revenue minus the confirmed batch cost.' : `${field} is not a caller input.`;
      throw new Problem(422, 'input.forbiddenField', detail, field);
    }
    const valid = property.type === 'integer' ? Number.isSafeInteger(value) : typeof value === property.type;
    requireInput(valid && !(property.format === 'date-time' && !Number.isFinite(Date.parse(value))) &&
      !(property.type === 'integer' && (value < (property.minimum ?? 0) || value > (property.maximum ?? Number.MAX_SAFE_INTEGER))) &&
      !(property.type === 'string' && value.length < (property.minLength ?? 1)), field, `Invalid ${property.title ?? field}.`);
  }
  for (const field of schema?.required ?? []) {
    if (!Object.hasOwn(body, field)) throw new Problem(422, 'input.missingRequired', `${field} is required.`, field);
  }
  return body;
}

function makeLedger(contract, identities) {
  const { operations, resolve } = contract;
  const resources = new Map();
  const byKind = new Map();
  const postings = new Map();
  let nextId = 0;
  const cash = () => [...postings.values()].reduce((sum, posting) => sum + posting.fen, 0);
  const post = (reference, fen, kind, replayAlias = false) => {
    const original = postings.get(reference);
    if (original) {
      requireState(replayAlias && original.fen === fen && original.kind === kind, 'ledger.duplicateReference', 'The bank reference has already been reconciled.');
      return original.balance;
    }
    const balance = cash() + fen;
    requireState(balance >= 0, 'ledger.insufficientBalance', 'Available cash does not cover the payment; overdrafts are prohibited.');
    postings.set(reference, { fen, balance, kind });
    return balance;
  };
  const latest = (kind) => byKind.get(kind)?.at(-1);
  const need = (record, detail) => requireState(record, 'request.preconditionFailed', detail);
  const add = (kind, path, data, extra) => {
    const record = { kind, path, data, ...extra };
    resources.set(path, record);
    if (!byKind.has(kind)) byKind.set(kind, []);
    byKind.get(kind).push(record);
    return record;
  };
  add('CorporateBankAccount', bankAccount, { id: 'yuanshan-main-account', opening_balance_fen: 0, overdraft_allowed: false });
  add('PurchasedEquipment', equipment, { id: 'equipment-2026-06' });
  add('PurchasedMaterials', materials, { id: 'materials-2026-06' });
  add('FinishedEquipmentSalesBatch', batch, { id: 'finished-equipment-2026-06' });

  const schemaFor = (operation, status) => resolve(operation.responses[status].content['application/hal+json'].schema);
  const base = (record) => ({ self: link(record.path), curies, start: link('/') });
  const requestPath = (agreement, request) => operations.get(`request${request}`).path.replace('{contractId}', agreement.data.id);
  const addAction = (links, agreement, request) => {
    links[`ev:request-${kebab(request)}`] = link(requestPath(agreement, request));
  };
  const creationLinks = (record, created, now) => {
    const links = base(record);
    const { kind, agreement, request } = record;
    if (Object.hasOwn(groups, kind)) {
      const { subject, requests: children } = groups[kind];
      links.collection = link(operations.get(`sign${kind}`).path);
      if (subject) links['ev:subject'] = link(subject);
      for (const child of Object.keys(children)) {
        const target = requestPath(record, child);
        if (operations.get(`request${child}`).path.endsWith('s')) links[`ev:child-${target.split('/').at(-1)}`] = link(target);
      }
      const initial = {
        EquityAgreement: ['ContributionRequest'], LoanAgreement: ['DrawdownRequest'], EquipmentAgreement: ['EquipmentPurchaseRequest'],
        MaterialsAgreement: ['MaterialsPurchaseRequest'], ProductionTaskTerms: created ? ['TaskMaterialRequest', 'TaskFinishRequest'] : ['TaskHoursRequest', 'TaskWageRequest'],
        PayrollTerms: created ? [] : ['PayrollWagePayable'], EquipmentSalesTerms: created ? ['EquipmentSalesAcceptanceRequest', 'SalesPaymentRequest'] : ['EquipmentSalesDeliveryRequest'],
      };
      for (const child of initial[kind]) addAction(links, record, child);
      if (kind === 'EquipmentSalesTerms') {
        links['ev:child-sales-arrears-requests'] = link(`${record.path}/sales-arrears-requests`);
        if (created) links['ev:request-sales-arrears-request'] = link(`${record.path}/sales-arrears-requests`);
      }
    }
    if (agreement) links['ev:contract'] = link(agreement.path);
    if (request) {
      links['ev:request'] = [link(request.path)];
      const next = {
        EquipmentAcceptance: 'EquipmentPaymentRequest', MaterialsReceipt: 'MaterialsPayable',
        TaskWageAssessment: 'TaskFinishRequest', EquipmentSalesDelivery: 'EquipmentSalesAcceptanceRequest',
      }[kind];
      if (next) addAction(links, agreement, next);
      if (kind === 'EquipmentPayment') links['ev:subject'] = link(bankAccount);
    }
    if (requests.has(kind)) {
      const { result } = requests.get(kind);
      const isSales = kind === 'SalesPaymentRequest';
      if (isSales || record.result) links['ev:confirmations'] = link(isSales ? `${agreement.path}/sales-payment-credits` : record.result.path);
      if (record.result || record.credits?.length) links['ev:result'] = link((record.result ?? record.credits.at(-1)).path);
      if (!created && !record.result && (isSales || now <= Date.parse(record.data.expired_at))) {
        const variants = isSales ? ['SalesPaymentCredit', result] : [result];
        for (const action of variants) {
          const target = operations.get(`confirm${action}`).path.replace(/\{[^}]+\}/, (token) => token === '{contractId}' ? agreement.data.id : record.data.id);
          links[`ev:confirm-${kebab(action)}`] = link(target);
        }
      }
    }
    return links;
  };
  const representation = (record, operation, status, now) => {
    const schema = schemaFor(operation, status);
    const result = { ...record.data, _links: creationLinks(record, status === 201, now) };
    if (schema.properties?.requestState) {
      result.requestState = record.result ? 'completed' : now > Date.parse(record.data.expired_at) ? 'expired' : 'open';
    }
    return result;
  };
  const create = (operation, kind, data, extra = {}) => {
    const id = identities?.next(operation.operationId) ?? `case-${++nextId}`;
    const read = operations.get(`read${kind}`);
    const template = read?.path ?? `${operation.path}/{id}`;
    const path = template.replace(/\{([^}]+)\}/g, (_, param) => param === 'contractId' && extra.agreement ? extra.agreement.data.id : id);
    return add(kind, path, { id, ...data }, extra);
  };
  const onAgreement = (kind, id) => {
    const record = resources.get(`${operations.get(`sign${kind}`).path}/${id}`);
    if (!record) throw new Problem(404, 'resource.notFound', 'Agreement not found.');
    return record;
  };

  const journal = caseJournal({ resources, base, requireState, requireInput, need, Problem });
  return function execute(operation, params, path, input, asOf, ifMatch) {
    if (journalOperations.includes(operation.operationId)) return journal(operation.operationId, path, params, input, ifMatch);
    const now = Date.parse(asOf);
    if (operation.method === 'GET') {
      const record = resources.get(path);
      if (!record) throw new Problem(404, 'resource.notFound', 'Record not found.');
      return { status: 200, body: representation(record, operation, 200, now) };
    }
    const kind = operation.operationId.replace(/^(sign|request|confirm)/, '');
    let record;
    if (operation.operationId.startsWith('sign')) {
      record = create(operation, kind, { ...input, signed_at: asOf }, { requests: new Map() });
    } else if (requests.has(kind)) {
      const agreement = onAgreement(requests.get(kind).group, params.contractId);
      const prior = (name) => agreement.requests.get(name)?.result;
      requireState(!agreement.requests.has(kind), 'state.duplicateSingleton', 'A request already exists for this agreement.');
      const data = { ...input, started_at: asOf };
      const setDeadline = (time) => { data.expired_at = new Date(time).toISOString().replace('.000Z', 'Z'); };
      switch (kind) {
        case 'ContributionRequest': data.requested_fen = agreement.data.contribution_fen; break;
        case 'DrawdownRequest': data.requested_fen = agreement.data.principal_fen; break;
        case 'EquipmentPaymentRequest':
          need(prior('EquipmentPurchaseRequest'), 'Equipment acceptance is required before payment.');
          data.payable_fen = agreement.data.price_fen;
          break;
        case 'MaterialsPayable': {
          const receipt = need(prior('MaterialsPurchaseRequest'), 'The warehouse receipt is required before recognizing the payable.');
          const businessDay = Date.parse(`${receipt.data.confirmed_at.slice(0, 10)}T10:00:00+08:00`);
          setDeadline(businessDay + 30 * 86400000);
          data.payable_fen = agreement.data.price_fen;
          break;
        }
        case 'TaskHoursRequest': need(prior('TaskMaterialRequest'), 'Production material issue is required.'); break;
        case 'TaskWageRequest': need(prior('TaskHoursRequest'), 'Approved work hours are required.'); break;
        case 'TaskFinishRequest': need(prior('TaskWageRequest'), 'Wage assessment is required to complete production.'); break;
        case 'PayrollWagePayable':
          data.payable_fen = need(latest('TaskWageAssessment'), 'Approved wages are required.').data.wage_fen;
          setDeadline(Date.parse(agreement.data.wage_due_at));
          break;
        case 'EquipmentSalesDeliveryRequest': need(latest('TaskFinishedReceipt'), 'Completed production is required.'); break;
        case 'EquipmentSalesAcceptanceRequest': need(prior('EquipmentSalesDeliveryRequest'), 'A delivery confirmation is required.'); break;
        case 'SalesPaymentRequest':
          data.receivable_fen = need(prior('EquipmentSalesAcceptanceRequest'), 'Customer acceptance is required before creating a receivable.').data.revenue_fen;
          break;
      }
      record = create(operation, kind, data, { agreement, credits: [] });
      agreement.requests.set(kind, record);
    } else {
      const { group, request: requestKind } = confirmations.get(kind);
      const canonical = path.replace(/\/confirmation$/, '');
      const request = params.contractId ? onAgreement(group, params.contractId).requests.get(requestKind) : resources.get(canonical);
      need(request, 'The prerequisite request does not exist.');
      const { agreement } = request;
      const prior = (name) => agreement.requests.get(name)?.result;
      requireState(!request.result, 'state.duplicateSingleton', 'The request has already been concluded.');
      const cutoff = Date.parse(request.data.expired_at);
      if (kind === 'SalesPaymentDeadlineReview') requireState(now >= cutoff, 'request.beforeDeadline', 'Assess the cumulative amount at or after the deadline.');
      else requireState(now <= cutoff, 'request.windowClosed', 'The request deadline has passed.');
      const data = { ...input, confirmed_at: asOf };
      switch (kind) {
        case 'ContributionCredit':
        case 'LoanCredit':
          requireInput(input.credited_fen === request.data.requested_fen, 'credited_fen', 'The credit must match the agreement.');
          post(input.credit_reference, input.credited_fen, kind, Boolean(identities));
          break;
        case 'EquipmentPayment':
          requireInput(input.paid_fen === request.data.payable_fen, 'paid_fen', 'The payment must match the equipment payable.');
          data.equity_credited_fen = need(latest('ContributionCredit'), 'Equity funding must have landed.').data.credited_fen;
          data.loan_credited_fen = need(latest('LoanCredit'), 'Bank funding must have landed.').data.credited_fen;
          data.cash_after_payment_fen = post(input.bank_debit_reference, -input.paid_fen, kind, Boolean(identities));
          break;
        case 'MaterialsReceipt': requireInput(input.received_batches === 1, 'received_batches', 'This purchase is for one batch.'); break;
        case 'TaskMaterialIssue': {
          const receipt = need(latest('MaterialsReceipt'), 'A warehouse receipt is required before material issue.');
          data.stock_batch_id = resources.get(materials).data.id;
          data.received_batches = receipt.data.received_batches;
          requireInput(input.issued_batches === data.received_batches, 'issued_batches', 'Issue exactly the available batch.');
          data.material_fen = receipt.agreement.data.price_fen;
          data.remaining_material_batches = data.received_batches - input.issued_batches;
          break;
        }
        case 'TaskWageAssessment': need(prior('TaskHoursRequest'), 'Work hours have not been confirmed.'); break;
        case 'TaskFinishedReceipt':
          requireInput(input.finished_batches === 1, 'finished_batches', 'This task produces one batch.');
          data.production_cost_fen = prior('TaskMaterialRequest').data.material_fen + prior('TaskWageRequest').data.wage_fen;
          break;
        case 'EquipmentSalesDelivery': {
          const reference = identities?.finishId(agreement.data.id);
          const receipt = need(reference ? byKind.get('TaskFinishedReceipt')?.find(({ data }) => data.id === reference) : latest('TaskFinishedReceipt'), 'The referenced production batch is missing.');
          requireInput(input.delivered_batches === receipt.data.finished_batches, 'delivered_batches', 'Deliver exactly the available batch.');
          data.production_receipt_id = receipt.data.id;
          data.finished_batches = receipt.data.finished_batches;
          data.remaining_finished_batches = receipt.data.finished_batches - input.delivered_batches;
          break;
        }
        case 'EquipmentSalesAcceptance': {
          if (!input.accepted) {
            const refusal = new Problem(409, 'guard.rejected', 'Rejected delivery cannot recognize revenue.', 'accepted');
            refusal.failedRuleRef = 'equipment-sales.acceptance-after-delivery';
            throw refusal;
          }
          const delivery = need(prior('EquipmentSalesDeliveryRequest'), 'Delivery has not been confirmed.');
          const receipt = need(byKind.get('TaskFinishedReceipt')?.find(({ data }) => data.id === delivery.data.production_receipt_id), 'The finished-batch cost is missing.');
          data.revenue_fen = data.contract_price_fen = agreement.data.price_fen;
          data.cost_fen = data.finished_cost_fen = receipt.data.production_cost_fen;
          data.profit_fen = data.revenue_fen - data.cost_fen;
          break;
        }
        case 'SalesPaymentCredit': {
          const already = request.credits.reduce((sum, credit) => sum + credit.data.paid_fen, 0);
          requireInput(input.paid_fen > 0 && input.paid_fen <= request.data.receivable_fen - already, 'paid_fen', 'Credit must be positive and not exceed the open receivable.');
          post(input.bank_reference, input.paid_fen, kind);
          break;
        }
        case 'SalesPaymentDeadlineReview': {
          data.collected_fen = request.credits.reduce((sum, credit) => sum + credit.data.paid_fen, 0);
          data.receivable_fen = request.data.receivable_fen;
          data.outstanding_fen = data.receivable_fen - data.collected_fen;
          data.underpaid_at_deadline = data.outstanding_fen > 0;
          data.cash_fen = cash();
          data.opening_cash_fen = data.cash_fen - data.collected_fen;
          const due = (payable) => payable && !payable.result && Date.parse(payable.data.expired_at) <= now ? payable.data.payable_fen : 0;
          data.materials_due_fen = due(latest('MaterialsPayable'));
          data.wages_due_fen = due(latest('PayrollWagePayable'));
          data.due_fen = data.materials_due_fen + data.wages_due_fen;
          data.available_after_due_fen = Math.max(0, data.cash_fen - data.due_fen);
          data.funding_gap_fen = Math.max(0, data.due_fen - data.cash_fen);
          data.can_cover_due_without_overdraft = data.funding_gap_fen === 0;
          break;
        }
        case 'MaterialsPayment':
        case 'PayrollWagePayment':
          requireInput(input.paid_fen === request.data.payable_fen, 'paid_fen', 'Payment must match the due payable.');
          post(input.bank_debit_reference ?? input.payment_reference, -input.paid_fen, kind);
          break;
      }
      record = create(operation, kind, data, { agreement, request });
      if (kind === 'SalesPaymentCredit') request.credits.push(record);
      else request.result = record;
    }
    return { status: 201, location: record.path, body: representation(record, operation, 201, now) };
  };
}

export async function startProfitService(contract, { flowId, port = 0 } = {}) {
  const identities = flowId && storyIdentity(contract.flows.get(flowId));
  const execute = makeLedger(contract, identities);
  const routes = caseOperations(contract);
  const server = createServer(async (request, response) => {
    const path = new URL(request.url, 'http://127.0.0.1').pathname;
    function send(status, body, location, etag) {
      const content = JSON.stringify(body);
      const readHeaders = status === 200 ? {
        'cache-control': 'private, no-cache',
        etag: `"${createHash('sha256').update(content).digest('hex')}"`,
        vary: 'Accept, Authorization',
      } : {};
      response.writeHead(status, {
        'content-type': status < 400 ? 'application/hal+json' : 'application/problem+json',
        ...(location ? { location } : {}),
        ...readHeaders,
        ...(etag && { etag }),
      });
      response.end(content);
    }
    try {
      const route = routes.find(({ method, match }) => request.method === method && match.test(path));
      if (!route) throw new Problem(404, 'resource.notFound', 'Outside the reference service boundary.');
      if (request.headers.authorization !== `Bearer ${testToken}`) throw new Problem(401, 'auth.unauthenticated', 'A local test credential is required.');
      const asOf = request.headers[contract.clockHeader];
      if (typeof asOf !== 'string' || !Number.isFinite(Date.parse(asOf))) throw new Problem(400, 'input.invalidClock', 'Supply a valid case business time.');
      const params = Object.fromEntries(route.match.exec(path).slice(1).map((value, index) => [route.names[index], decodeURIComponent(value)]));
      let data;
      if (route.method === 'POST') {
        if (!request.headers['content-type']?.startsWith('application/json')) throw new Problem(400, 'input.invalidMediaType', 'Use application/json.');
        let text = '';
        for await (const chunk of request) {
          text += chunk;
          if (text.length > 8192) throw new Problem(400, 'input.bodyTooLarge', 'This case accepts at most 8192 characters.');
        }
        try { data = JSON.parse(text); } catch { throw new Problem(400, 'input.invalidJson', 'Invalid JSON.'); }
        data = readInput(contract.resolve(route.requestBody?.content['application/json'].schema ?? {}), data);
      }
      const result = execute(route, params, path, data, asOf, request.headers['if-match']);
      send(result.status, result.body, result.location, result.etag);
    } catch (error) {
      if (!(error instanceof Problem)) console.error(error);
      const { status, code, field } = error instanceof Problem ? error : { status: 500, code: 'server.internal' };
      send(status, {
        type: `https://evidence.local/problems/${code}`, title: code, status,
        detail: status === 500 ? 'Reference service failed.' : error.message, instance: path, code,
        ...(error instanceof Problem && error.failedRuleRef ? { failedRuleRef: error.failedRuleRef } : {}),
        ...(field === undefined ? {} : { errors: [{ pointer: `/${field.replaceAll('~', '~0').replaceAll('/', '~1')}`, code, detail: error.message }] }),
      });
    }
  });
  server.listen(port, '127.0.0.1');
  await once(server, 'listening');
  return {
    target: `http://127.0.0.1:${server.address().port}`,
    identities,
    async close() { const closed = once(server, 'close'); server.close(); await closed; },
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [flowId = salesFlows[0], rawPort = '0'] = process.argv.slice(2);
  const contract = publishedContract();
  if (!salesFlows.includes(flowId) && !contract.forbidden.some(({ id }) => id === flowId)) throw new Error(`Unsupported replay flow: ${flowId}`);
  const service = await startProfitService(contract, { flowId, port: Number(rawPort) });
  console.log(service.target);
}
