import { readAccountingStories, replayAccounting } from './accounting-case.mjs';

const { accounts, journal, documents, reports } = replayAccounting(readAccountingStories());
const report = reports.atCollectionDeadline;
const { scope } = report;
const date = new Intl.DateTimeFormat('zh-CN', { timeZone: 'Asia/Shanghai', dateStyle: 'medium', timeStyle: 'medium', hour12: false });
const amount = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 6 });
const money = fen => amount.format(fen / 1_000_000);
const text = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const vouchers = new Map(journal.filter(v => v.postedAt < Date.parse(scope.untilExclusive)).map((v, i) => [v.id, { ...v, no: i + 1 }]));
const sources = new Map();
for (const v of vouchers.values()) {
  for (const id of v.sourceIds) {
    if (!sources.has(id)) sources.set(id, { ...documents[id], no: sources.size + 1, entries: [] });
    sources.get(id).entries.push(v);
  }
}
const link = (id, label) => `<a href="#${id}">${text(label)}</a>`;
const sourceLink = id => link(`s${sources.get(id).no}`, documents[id].title);
const entryLink = v => link(`v${v.no}`, `记 ${v.no}`);
function table(caption, headers, rows) {
  return `<table><caption>${text(caption)}</caption><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
}
function statement(title, items) {
  return table(title, ['项目', '万元', '凭证行 · 计入额'], Object.values(items).map(item => {
    const links = item.trace.map(({ voucherId, line, contributionFen }) => {
      const { no } = vouchers.get(voucherId);
      return link(`v${no}-${line}`, `记 ${no} / ${line} · ${money(contributionFen)}`);
    });
    return `<tr><th scope="row">${text(item.label)}</th><td>${money(item.amountFen)}</td><td>${links.join(' ') || '—'}</td></tr>`;
  }));
}
function voucher(v) {
  const rows = v.lines.map(l => `<tr id="v${v.no}-${l.line}"><th scope="row">${l.line} · ${accounts[l.account]}</th><td>${l.side === 'debit' ? '借' : '贷'} ${money(l.amountFen)}</td><td>${sourceLink(l.source.documentId)}</td></tr>`);
  return `<article id="v${v.no}">${table(`记 ${v.no} · ${date.format(v.postedAt)}`, ['行 · 科目', '方向 / 万元', '金额来源'], rows)}<p>原单及依据：${v.sourceIds.map(sourceLink).join(' · ')}</p></article>`;
}
function source(s) {
  return `<article id="s${s.no}"><h3>${text(s.title)}</h3><code>${text(s.id)}</code><p>作为原单或依据：${s.entries.map(entryLink).join(' · ')}</p><dl>${Object.entries(s.fields).map(([key, field]) => `<dt>${text(key)}</dt><dd>${text(JSON.stringify(field.value))}</dd>`).join('')}</dl></article>`;
}
console.log(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>远山制造 · 到期日查账</title><style>
body{margin:2rem auto;padding:0 1rem;max-width:52rem;font:1rem/1.6 system-ui;color:#192f3c;background:#f8faf9;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
h1,h2,h3,p{margin:.6rem 0}h2{margin-top:2rem}a{color:#065b70;text-underline-offset:.2em;display:inline-block;padding:.16rem .22rem}a:hover,:target{background:#ffefae}a:focus-visible{outline:3px solid #1568a2}article,section{scroll-margin-top:1rem}article{background:white;padding:.9rem;margin:1rem 0;border:1px solid #cedbd9;border-radius:.45rem}
table{width:100%;border-spacing:0;table-layout:fixed}caption{text-align:left;font-size:1.18rem;font-weight:650;padding:.6rem 0}td,th{text-align:left;border-bottom:1px solid #d9e3e2;padding:.45rem .2rem}thead th{position:sticky;top:0;background:#deeeeb}tr{scroll-margin-top:5rem}th:first-child{width:32%}th:nth-child(2),td:nth-child(2){text-align:right;width:24%;padding-right:.65rem}tbody th{font-weight:500}dl{display:grid;grid-template-columns:2fr 3fr;gap:.4rem}dd{margin:0}code,dt{color:#47616b}
</style><main id="top"><header><strong>${text(scope.enterprise)} / ${text(scope.bookId)} · 人民币万元</strong><h1>部分回款 · 到期日查账</h1>
<p>${date.format(Date.parse(scope.from))} 至 ${date.format(Date.parse(scope.balanceSheetAsOf))}（北京时间，含截止时点）</p>
<p>案例账簿计算，非 Evidence 自动出表。点击原单查分录，或从报表沿凭证行查回原单。原单保留原值，金额单位为分。</p>
<nav aria-label="查账入口">${sourceLink('equipment-sales.accepted-delivery#accept')} · ${sourceLink('partial-payment#credit')} · ${link('journal', '记账凭证')} · ${link('sources', '全部原单')}</nav></header>
<h2>三张报表</h2>${statement('资产负债表', report.balanceSheet)}${statement('利润表', report.profitAndLoss)}${statement('现金流量表', report.cashFlow)}
<section id="journal"><h2>记账凭证</h2>${[...vouchers.values()].map(voucher).join('')}</section>
<section id="sources"><h2>原单与依据</h2>${[...sources.values()].map(source).join('')}</section>${link('top', '回到报表')}</main></html>`);
