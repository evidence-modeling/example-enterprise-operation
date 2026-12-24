import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { publishedContract, salesFlows } from '../profit-contract.mjs';
import { startProfitService, testToken } from '../profit-service.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const cli = 'scripts/evidence';
const contract = publishedContract();
const forbidden = contract.forbidden.find((flow) => flow.derivation.distinguishingKey === 'profit_fen') ?? contract.forbidden[0];
const refusal = 'rule__equipment-sales.acceptance-after-delivery__customer-rejects-batch';
assert.equal(contract.flows.get(refusal)?.steps.at(-1).assertions['$.failedRuleRef'], 'equipment-sales.acceptance-after-delivery');
const selected = [salesFlows[0], forbidden.id, refusal, salesFlows[1]];
const only = process.argv.slice(2);
assert.ok(only.every((id) => selected.includes(id)), 'argument must be one of the published sales replays');
const checks = [];
for (const id of only.length ? only : selected) {
  const flow = contract.flows.get(id);
  const service = await startProfitService(contract, { flowId: id });
  const primary = Object.fromEntries(flow.steps.map(({ actingRoleRef }) => [actingRoleRef, { token: testToken }]));
  // A leading '?' selects CLI glob matching, where an otherwise literal filter
  // would also select all derived flows whose identifiers contain this flow ID.
  const filter = `?${id.slice(1)}`;
  assert.equal([...contract.flows.keys()].filter((candidate) => candidate.slice(1) === id.slice(1)).length, 1);
  try {
    const report = await new Promise((resolve, reject) => {
      const child = spawn(cli, ['test', '--target', service.target, '--filter', filter, '--concurrency', '1', '--json'], {
        cwd: root,
        env: { ...process.env, EVIDENCE_ACCEPTANCE_AUTH_PROFILES: JSON.stringify({ primary }) },
        stdio: ['ignore', 'pipe', 'inherit'],
      });
      let stdout = '';
      child.stdout.setEncoding('utf8').on('data', (text) => { stdout += text; });
      child.on('error', reject);
      child.on('close', (code) => {
        try { resolve({ code, report: JSON.parse(stdout) }); }
        catch { reject(new Error(`${id}: fixed CLI exited ${code} without a JSON acceptance report`)); }
      });
    });
    const [suite] = report.report.suites;
    if (report.code || !report.report.passed || !suite?.passed) {
      const failed = (suite?.steps ?? []).filter(({ passed, skipped }) => !passed && !skipped)
        .map(({ occurrenceId, status, expectedStatus, assertions, driftIssues, error }) => ({
          occurrenceId, status, expectedStatus, checks: assertions?.filter(({ passed }) => !passed).map(({ path }) => path), driftIssues, error,
        }));
      throw new Error(`${id}: CLI acceptance failed (${report.code}): ${JSON.stringify(failed.length ? failed : suite?.validation)}`);
    }
    assert.equal(suite.selectedFlowCount, 1, `${id}: unexpected flow selection`);
    assert.equal(suite.planDigest, contract.planDigest);
    assert.equal(service.identities.assigned, service.identities.expected, `${id}: not all published prerequisites executed`);
    assert.ok(suite.steps.length > 0 && suite.steps.every(({ passed, skipped }) => passed && !skipped), `${id}: skipped or failed HTTP assertions`);
    checks.push({ id, result: 'passed', executedHttpSteps: suite.steps.length });
  } finally {
    await service.close();
  }
}
console.log(JSON.stringify({
  caseBaseCommit: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(),
  cli: execFileSync(cli, ['--version'], { cwd: root, encoding: 'utf8' }).trim(),
  targetType: 'real loopback HTTP (isolated in-memory case ledger per flow)',
  modelDigest: contract.source.modelDigest,
  planDigest: contract.planDigest,
  openApiDigest: contract.openApiDigest,
  checks,
}, null, 2));
