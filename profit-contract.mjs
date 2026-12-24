import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const workspace = new URL('.evidence/', import.meta.url);
const load = (file) => {
  const bytes = readFileSync(new URL(file, workspace));
  return {
    document: JSON.parse(bytes),
    digest: `sha256:${createHash('sha256').update(bytes).digest('hex')}`,
  };
};

export const salesFlows = ['equipment-sales.accepted-delivery', 'partial-payment'];
const confirmation = 'confirmEquipmentSalesAcceptance';
const responseMedia = 'application/hal+json';

export function publishedContract() {
  const { document: openApi, digest: openApiDigest } = load('delivery/release/openapi.json');
  const { document: manifest } = load('delivery/implementation/manifest.json');
  const { document: plan, digest: planDigest } = load('acceptance/evidence-acceptance.json');
  assert.equal(manifest.kind, 'ImplementationManifest');
  assert.equal(plan.kind, 'AcceptancePlan');
  assert.equal(plan.source.kind, 'workspace');
  assert.match(plan.source.modelDigest, /^sha256:[a-f0-9]{64}$/);
  assert.match(plan.source.policyDigest, /^sha256:[a-f0-9]{64}$/);
  assert.deepEqual(manifest.source, plan.source, 'manifest and acceptance plan must share their model and policy');
  assert.equal(plan.data.modelId, plan.source.modelId);
  assert.equal(manifest.data.planDigest, planDigest, 'acceptance plan bytes differ from the manifest');
  assert.equal(manifest.data.openApi.file, 'openapi.json');
  assert.equal(manifest.data.openApi.byteDigest, openApiDigest, 'OpenAPI bytes differ from the manifest');
  const operations = new Map();
  for (const [path, item] of Object.entries(openApi.paths)) {
    for (const [method, operation] of Object.entries(item)) {
      if (operation.operationId) operations.set(operation.operationId, { ...operation, method: method.toUpperCase(), path });
    }
  }
  const resolve = (schema) => {
    if (!schema.$ref) return schema;
    const prefix = '#/components/schemas/';
    assert.ok(schema.$ref.startsWith(prefix), `not a local schema reference: ${schema.$ref}`);
    return openApi.components.schemas[schema.$ref.slice(prefix.length)];
  };
  const operation = operations.get(confirmation);
  const input = operation.requestBody.content['application/json'].schema;
  const output = resolve(operation.responses[201].content[responseMedia].schema);
  assert.equal(input.additionalProperties, false);
  assert.ok(input.required.includes('accepted'));
  for (const field of ['revenue_fen', 'cost_fen', 'profit_fen']) {
    assert.ok(!Object.hasOwn(input.properties, field), `${field} must not be writable`);
    assert.ok(output.required.includes(field));
    assert.equal(output.properties[field].type, 'integer');
    assert.equal(output.properties[field].readOnly, true);
  }
  assert.equal(operation.responses[422].content['application/problem+json'].schema.$ref, '#/components/schemas/ProblemDetails');
  const slice = manifest.data.slices.find(({ operations }) => operations.some(({ operationId }) => operationId === confirmation));
  assert.ok(slice, `missing capability for ${confirmation}`);
  const { document: card, digest: cardDigest } = load(`delivery/implementation/${slice.file}`);
  assert.equal(slice.byteDigest, cardDigest);
  assert.equal(card.source.modelId, plan.source.modelId);

  const flows = new Map(plan.data.flows.map((flow) => [flow.id, flow]));
  for (const id of salesFlows) {
    const flow = flows.get(id);
    assert.equal(flow?.origin, 'authored', `missing published story: ${id}`);
    const success = flow.steps.find(({ route, status }) => route.operationId === confirmation && status === 201);
    assert.ok(success?.provenance.storyId, `missing acceptance story reference: ${id}`);
    for (const [field, value] of Object.entries({ revenue_fen: 100000000, cost_fen: 80000000, profit_fen: 20000000 })) {
      assert.equal(success.assertions[`$.${field}`], value, `${id}: ${field} assertion`);
    }
  }
  const forbidden = [...flows.values()].filter((flow) => {
    const step = flow.steps.at(-1);
    return step.route.operationId === confirmation && step.status === 422 &&
      step.assertions['$.code'] === 'input.forbiddenField' &&
      flow.derivation?.sourceFlowId === salesFlows[0];
  });
  assert.ok(forbidden.length, 'sales acceptance forbidden-field flow is missing');
  return { source: plan.source, planDigest, openApiDigest, flows, forbidden, operations, resolve, clockHeader: plan.data.execution.acceptance.clockHeader };
}

// Only inject deterministic IDs and fixture references for story replay. The service
// does not read a step's request body, assertions, status or response example.
export function storyIdentity(flow) {
  const writes = flow.steps.filter((step) => step.route.method === 'POST' && step.generatedId);
  const finishBySale = new Map();
  const writesByOccurrence = new Map(writes.map((step) => [step.occurrenceId, step]));
  const idsByCapture = new Map();
  for (const step of writes) {
    if (step.route.operationId === 'confirmEquipmentSalesDelivery') {
      const finish = step.dependencies.map((ref) => writesByOccurrence.get(ref))
        .find((write) => write?.route.operationId === 'confirmTaskFinishedReceipt');
      assert.ok(finish, 'delivery must cite a published completion record');
      const sale = idsByCapture.get(step.parameters.contractId);
      assert.ok(sale, 'delivery must cite a published sales agreement');
      finishBySale.set(sale, finish.generatedId);
    }
    for (const [capture, path] of Object.entries(step.captures)) {
      if (path === '$.id') idsByCapture.set(capture, step.generatedId);
    }
  }
  let index = 0;
  return {
    finishId: (saleId) => finishBySale.get(saleId),
    next(operationId) {
      const step = writes[index];
      if (step?.route.operationId !== operationId) return undefined;
      index++;
      return step.generatedId;
    },
    get assigned() { return index; },
    get expected() { return writes.length; },
  };
}
