#!/usr/bin/env node
import { writeFileSync } from 'node:fs';
import { launch, openTab, sleep, waitUntil } from './browser.mjs';
import { firstLink, firstReal, headersOf } from './site-pages.mjs';

const argv = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : fallback;
};
const BASE = opt('base', 'https://logos52.github.io').replace(/\/$/, '');
const RUNS = Number(opt('runs', '5'));
const OUT = opt('out', '');
const VIEW = {
  width: 1440,
  height: 900,
  script: `window.__lcp=0;try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true})}catch(e){window.__lcp=-1}`,
};
const PROBE = `(() => {
  const n = performance.getEntriesByType('navigation')[0];
  const r = performance.getEntriesByType('resource');
  const p = performance.getEntriesByType('paint').find((e) => e.name === 'first-contentful-paint');
  const act = n.activationStart || 0;
  const rel = (t) => Math.round(Math.max(0, t - act));
  return {
    prerendered: act > 0, ttfb: rel(n.responseStart), fcp: p ? rel(p.startTime) : null,
    fcpAt: p ? performance.timeOrigin + Math.max(p.startTime, act) : null, lcp: rel(window.__lcp || 0),
    load: rel(n.loadEventEnd), requests: r.length + 1,
    network: r.filter((e) => e.transferSize > 0).length + (n.transferSize > 0 ? 1 : 0),
    kb: +((n.transferSize + r.reduce((a, e) => a + e.transferSize, 0)) / 1024).toFixed(1),
    files: r.map((e) => e.name),
  };
})()`;
const FIND_LINK = (to) => `(() => {
  const a = [...document.querySelectorAll('a[href]')].find((x) => new URL(x.href).pathname === ${JSON.stringify(to)} && x.getClientRects().length);
  if (!a) return null;
  a.scrollIntoView({ block: 'center' });
  const r = a.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
})()`;

async function settled(tab, path) {
  const loaded = `location.pathname === ${JSON.stringify(path)} && document.readyState === 'complete' && performance.getEntriesByType('navigation')[0]?.loadEventEnd > 0`;
  if (!(await waitUntil(tab, loaded))) throw new Error(`${path} did not finish loading`);
  await sleep(500);
  return tab.evaluate(PROBE);
}

async function visit(tab, path) {
  await tab.send('Page.navigate', { url: BASE + path });
  return settled(tab, path);
}

async function hoverAndClick(tab, box) {
  await tab.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.x, y: box.y });
  await sleep(600);
  const at = performance.timeOrigin + performance.now();
  const press = { x: box.x, y: box.y, button: 'left', clickCount: 1 };
  await tab.send('Input.dispatchMouseEvent', { type: 'mousePressed', ...press });
  await tab.send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...press });
  return at;
}

async function click(cdp, [from, to]) {
  const tab = await openTab(cdp, VIEW);
  try {
    await visit(tab, from);
    const box = await tab.evaluate(FIND_LINK(to));
    if (!box) return null;
    await sleep(100);
    const at = await hoverAndClick(tab, box);
    const result = await settled(tab, to);
    return { ...result, clickToPaint: result.fcpAt ? Math.round(result.fcpAt - at) : null };
  } finally {
    await tab.close();
  }
}

async function freshAndRepeat(cdp, page) {
  const tab = await openTab(cdp, VIEW);
  try {
    const fresh = await visit(tab, page);
    return { fresh, repeat: await visit(tab, page) };
  } finally {
    await tab.close();
  }
}

const push = (list, key, value) => {
  list[key] ??= [];
  list[key].push(value);
};

async function runOnce(cdp, plan, raw) {
  for (const page of plan.pages) {
    const { fresh, repeat } = await freshAndRepeat(cdp, page);
    if (page === '/') plan.shared = fresh.files;
    push(raw.fresh, page, fresh);
    push(raw.repeat, page, repeat);
  }
  for (const pair of plan.clicks) {
    const result = await click(cdp, pair);
    if (result) push(raw.click, `${pair[0]} -> ${pair[1]}`, result);
  }
}

const sorted = (xs) => xs.filter((x) => typeof x === 'number').sort((a, b) => a - b);
const median = (xs) => sorted(xs)[Math.floor((sorted(xs).length - 1) / 2)] ?? null;
const p95 = (xs) => sorted(xs)[Math.max(0, Math.ceil(sorted(xs).length * 0.95) - 1)] ?? null;
const METRICS = ['ttfb', 'fcp', 'lcp', 'load', 'requests', 'network', 'kb', 'clickToPaint'];

function summaryRow(results) {
  const row = { prerendered: results.filter((r) => r.prerendered).length };
  for (const m of METRICS.filter((k) => results[0][k] !== undefined)) {
    row[m] = median(results.map((r) => r[m]));
    if (['fcp', 'lcp', 'clickToPaint'].includes(m)) row[`${m}P95`] = p95(results.map((r) => r[m]));
  }
  return row;
}

function summarise(raw) {
  const summary = {};
  for (const [scenario, byPage] of Object.entries(raw)) {
    summary[scenario] = Object.fromEntries(Object.entries(byPage).map(([page, rs]) => [page, summaryRow(rs)]));
  }
  return summary;
}

const pad = (value, width) => String(value ?? '-').padStart(width);
const both = (r, m) => `${r[m]} (${r[`${m}P95`]})`;
const write = (line = '') => process.stdout.write(`${line}\n`);

function printViews(summary) {
  write(`${'scenario'.padEnd(8)} ${'page'.padEnd(52)} ${pad('ttfb', 5)} ${pad('fcp', 11)} ${pad('lcp', 11)} ${pad('load', 6)} ${pad('req', 4)} ${pad('net', 4)} ${pad('KB', 7)}`);
  for (const scenario of ['fresh', 'repeat']) {
    for (const [page, r] of Object.entries(summary[scenario])) {
      write(`${scenario.padEnd(8)} ${page.slice(0, 52).padEnd(52)} ${pad(r.ttfb, 5)} ${pad(both(r, 'fcp'), 11)} ${pad(both(r, 'lcp'), 11)} ${pad(r.load, 6)} ${pad(r.requests, 4)} ${pad(r.network, 4)} ${pad(r.kb, 7)}`);
    }
  }
}

function printClicks(summary) {
  write(`\n${'click'.padEnd(61)} ${pad('to paint', 12)} ${pad('ttfb', 5)} ${pad('net', 4)} ${pad('KB', 7)} prerendered`);
  for (const [pair, r] of Object.entries(summary.click)) {
    write(`${pair.slice(0, 61).padEnd(61)} ${pad(both(r, 'clickToPaint'), 12)} ${pad(r.ttfb, 5)} ${pad(r.network, 4)} ${pad(r.kb, 7)} ${r.prerendered}/${RUNS}`);
  }
}

async function planOf() {
  const wiki = await firstReal(BASE, '/wiki/');
  const entry = await firstLink(BASE, '/journal/', '/journal/');
  const pages = ['/', '/journal/', '/explainers/', '/projects/', '/about/', wiki, entry].filter(Boolean);
  const clicks = [['/', '/journal/'], ['/', '/explainers/'], ['/', '/projects/'], ['/journal/', entry]].filter(([, to]) => to);
  return { pages, clicks, shared: [] };
}

async function main() {
  const plan = await planOf();
  const { cdp, stop } = await launch([`--window-size=${VIEW.width},${VIEW.height}`]);
  const raw = { fresh: {}, repeat: {}, click: {} };
  try {
    for (let run = 1; run <= RUNS; run += 1) {
      process.stderr.write(`run ${run}/${RUNS}\n`);
      await runOnce(cdp, plan, raw);
    }
  } finally {
    cdp.close();
    stop();
  }
  const headers = await headersOf(BASE, [`${BASE}/`, ...plan.shared.filter((u) => u.startsWith(BASE))]);
  const all = Object.values(raw).flatMap((byPage) => Object.values(byPage).flat());
  all.forEach((r) => Object.assign(r, { files: undefined, fcpAt: undefined }));
  const summary = summarise(raw);
  const result = { date: new Date().toISOString(), base: BASE, runs: RUNS, viewport: `${VIEW.width}x${VIEW.height}`, ...plan, shared: undefined, summary, headers, raw };
  if (OUT) writeFileSync(OUT, `${JSON.stringify(result, null, 2)}\n`);
  write(`${BASE}  ${RUNS} run(s)  median, p95 in brackets, times in ms\n`);
  printViews(summary);
  printClicks(summary);
  const stamps = new Set(Object.values(headers).map((h) => `${h.cacheControl} | ${h.lastModified}`));
  write(`\nshared files: ${Object.keys(headers).length}; cache-control and last-modified: ${[...stamps].join('; ')}`);
  if (OUT) write(`wrote ${OUT}`);
}

await main();
