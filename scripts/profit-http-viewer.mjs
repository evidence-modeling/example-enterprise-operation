import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { publishedContract, salesFlows } from '../profit-contract.mjs';
import { startProfitService, testToken } from '../profit-service.mjs';

const contract = publishedContract();
const flowId = salesFlows[0];
const { steps } = contract.flows.get(flowId);
const acceptanceIndex = steps.findIndex(
  ({ route }) => route.operationId === 'confirmEquipmentSalesAcceptance',
);
assert(acceptanceIndex > 0);
const acceptance = steps[acceptanceIndex];
assert.deepEqual(acceptance.inputs, { accepted: true });
const generatedField = contract.forbidden.find(
  ({ derivation }) => derivation.distinguishingKey === 'revenue_fen',
)?.derivation.distinguishingKey;
assert.equal(generatedField, 'revenue_fen');

const caseCommit = execFileSync('git', ['rev-parse', 'HEAD'], {
  cwd: new URL('../', import.meta.url),
  encoding: 'utf8',
}).trim();
assert.match(caseCommit, /^[a-f0-9]{40}$/);
const port = Number(process.argv[2] ?? 4179);
assert(
  Number.isInteger(port) && port > 0 && port < 65536,
  'Pass a valid local viewer port (default 4179).',
);
const host = `127.0.0.1:${port}`;
const origin = `http://${host}`;
const accounting = execFileSync(process.execPath, ['accounting-report.mjs'], {
  cwd: new URL('../', import.meta.url),
});

async function observe() {
  const service = await startProfitService(contract, { flowId });
  const observations = new Map();
  const signal = AbortSignal.timeout(7000);
  let calls = 0;
  function address({ navigation, route }) {
    const upstream = observations.get(navigation.fromStepRef);
    let href;
    switch (navigation.kind) {
      case 'entry':
        href = navigation.path;
        break;
      case 'follow-location':
        href = upstream?.location;
        break;
      case 'follow-hal':
        href = upstream?.body._links?.[navigation.rel]?.href;
        break;
    }
    assert(
      href,
      `${route.operationId}: published navigation did not resolve from the live response`,
    );
    const url = new URL(href, upstream?.url ?? service.target);
    assert.equal(
      url.origin,
      service.target,
      'Published replay must stay on the case service',
    );
    return url;
  }

  async function call(step, input, expectedStatus) {
    const url = address(step);
    const { operationId, method } = step.route;
    const response = await fetch(url, {
      method,
      headers: {
        authorization: `Bearer ${testToken}`,
        [contract.clockHeader]: step.asOf,
        ...(method === 'POST' && { 'content-type': 'application/json' }),
      },
      ...(method === 'POST' && { body: JSON.stringify(input) }),
      redirect: 'error',
      signal,
    });
    calls++;
    const body = await response.json();
    assert.equal(
      response.status,
      expectedStatus,
      `${operationId}: unexpected HTTP status`,
    );
    assert.equal(
      response.headers.get('content-type'),
      expectedStatus >= 400
        ? 'application/problem+json'
        : 'application/hal+json',
      `${operationId}: unexpected media type`,
    );
    const location = response.headers.get('location');
    if (expectedStatus === 201) {
      assert(location, `${operationId}: missing Location`);
      assert.equal(location, body._links?.self?.href);
    }
    return { url, location, body, status: response.status };
  }

  try {
    for (let index = 0; index < acceptanceIndex; index++) {
      const step = steps[index];
      const observed = await call(step, step.inputs, step.status);
      observations.set(step.occurrenceId, observed);
    }
    const prerequisites = calls;
    const request = { ...acceptance.inputs, profit_fen: 50000000 };
    const rejected = await call(acceptance, request, 422);
    assert.equal(rejected.body.status, rejected.status);
    assert.equal(rejected.body.code, 'input.forbiddenField');
    const [field] = rejected.body.errors;
    assert.equal(field.code, rejected.body.code);
    assert.equal(field.pointer, '/profit_fen');

    // Retry that very request without the override, proving the first attempt
    // neither consumed the pending acceptance nor set its derived amounts.
    const accepted = await call(
      acceptance,
      acceptance.inputs,
      acceptance.status,
    );
    const amounts = Object.fromEntries(
      ['revenue_fen', 'cost_fen', 'profit_fen'].map((name) => {
        const amount = accepted.body[name];
        assert(Number.isSafeInteger(amount));
        assert.equal(amount, acceptance.assertions[`$.${name}`]);
        return [name, amount];
      }),
    );
    assert.equal(amounts.revenue_fen - amounts.cost_fen, amounts.profit_fen);
    assert.equal(
      service.identities.assigned,
      service.identities.expected,
      'Not all published sales writes executed',
    );
    return {
      calls,
      prerequisites,
      request,
      rejection: {
        status: rejected.status,
        code: rejected.body.code,
        pointer: field.pointer,
      },
      confirmation: { status: accepted.status, ...amounts },
    };
  } finally {
    await service.close();
  }
}

function escape(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function page(content) {
  return `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="evidence-case-commit" content="${caseCommit}">
<meta name="evidence-plan-digest" content="${escape(contract.planDigest)}">
<meta name="evidence-openapi-digest" content="${escape(contract.openApiDigest)}">
<meta name="evidence-model-digest" content="${escape(contract.source.modelDigest)}">
<title>远山制造 · 本机参考服务实测</title><link rel="stylesheet" href="/viewer.css"></head>
<body><main>
<header><p>远山制造 / 销售验收</p><h1>本机参考服务实测</h1>
<p>真实回环 HTTP · 隔离测试账本 · 脱敏显示</p></header>
<p>Bruno 自动派生用例覆盖 <code>${generatedField}</code>。这里独立测试 <code>profit_fen</code>。</p>
${content}
</main></body></html>`;
}

function block(value) {
  return `<pre><code>${escape(JSON.stringify(value, null, 2))}</code></pre>`;
}

function result({ calls, prerequisites, request, rejection, confirmation }) {
  return page(`<section aria-label="本次执行">
<h2>禁止覆盖利润</h2>
<p><code>${escape(acceptance.route.method)} ${escape(acceptance.route.path)}</code></p>
<dl><div><dt>HTTP 请求数</dt><dd>${calls}</dd></div><div><dt>已执行的发布前置步骤</dt><dd>${prerequisites}</dd></div></dl>
<div class="exchange">
<section aria-label="提交请求"><h3>提交请求</h3>${block(request)}</section>
<section aria-label="拒绝响应"><h3>拒绝响应 · HTTP ${rejection.status}</h3>${block(rejection)}</section>
<section aria-label="原请求对照"><h3>去掉覆盖字段 · HTTP ${confirmation.status}</h3>${block(confirmation)}</section>
</div></section><p><a href="/">返回独立测试</a></p>`);
}

const styles = `:root{color-scheme:light;font-family:system-ui,sans-serif;color:#1d2632;background:#eef3f7}
body{margin:0}main{max-width:72rem;margin:auto;padding:clamp(1rem,5vw,4rem)}
header{border-bottom:2px solid #8ba6b9;padding-bottom:0.8rem}header p{color:#445f75}h1{font-size:2.4rem;margin:.3rem 0}
h2,h3{margin:0}h3{font-size:1rem}p{line-height:1.6}button{font:inherit;padding:.6rem 1rem;cursor:pointer}
code{overflow-wrap:anywhere}dl{display:flex;flex-wrap:wrap;gap:1.25rem}dl div{display:flex;gap:.5rem}dd{margin:0;font-weight:700}
.exchange{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:.75rem}
.exchange section{background:#fff;border:1px solid #afc1cd;border-radius:.5rem;padding:1rem}
pre{font-size:1rem;white-space:pre-wrap;margin:.6rem 0 0}`;

function send(response, status, body, type = 'text/html') {
  const html = type === 'text/html';
  const styles = body === accounting ? "'unsafe-inline'" : "'self'";
  response.writeHead(status, {
    'content-type': `${type}; charset=utf-8`,
    'cache-control': 'no-store',
    'content-security-policy': `default-src 'none'; style-src ${styles}; form-action 'self'; frame-ancestors 'none'; base-uri 'none'`,
    ...(html && {
      'x-evidence-case-commit': caseCommit,
      'x-evidence-plan-digest': contract.planDigest,
    }),
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'same-origin',
  });
  response.end(body);
}

const viewer = createServer(async (request, response) => {
  if (request.headers.host !== host)
    return send(response, 403, 'Loopback host required.', 'text/plain');
  if (request.method === 'GET' && request.url === '/viewer.css')
    return send(response, 200, styles, 'text/css');
  if (request.method === 'GET' && request.url === '/accounting')
    return send(response, 200, accounting);
  if (request.method === 'GET' && request.url === '/') {
    return send(
      response,
      200,
      page(`<p>先执行已发布的销售验收前置步骤，再提交覆盖字段并核对真实响应。</p>
<form method="post" action="/run"><button type="submit">运行利润覆盖测试</button></form>`),
    );
  }
  if (request.method !== 'POST' || request.url !== '/run')
    return send(response, 404, 'Not found.', 'text/plain');
  if (request.headers.origin !== origin)
    return send(response, 403, 'Same-origin POST required.', 'text/plain');
  try {
    send(response, 200, result(await observe()));
  } catch (error) {
    console.error(error.message);
    send(
      response,
      500,
      page(
        '<h2>实测未完成</h2><p>未取得所需的案例响应，请查看本机启动终端。</p><p><a href="/">返回独立测试</a></p>',
      ),
    );
  }
});
viewer.listen(port, '127.0.0.1');
await once(viewer, 'listening');
console.log(`EVIDENCE_DEMO_HTTP_URL=${origin}/`);
console.log(`EVIDENCE_DEMO_ACCOUNTING_URL=${origin}/accounting`);
