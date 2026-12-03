#!/usr/bin/env node
// Speed benchmark for the published site. It times fresh visits, repeat visits and clicks between pages in headless
// Brave, and records the cache headers of the shared files. It changes nothing on the site.
//
//   node tools/scripts/speed-bench.mjs [--base https://logos52.github.io] [--runs 5] [--out file.json]
//
// fresh   a new browser context per page: empty cache, new connection, as for a reader arriving from outside
// repeat  the same page again in that context: the browser cache is warm
// click   a new context opens the start page, the pointer rests on a link for 600 ms, then clicks it;
//         time is from the click to the first paint the reader can see (prerendered pages count from activation)
// Times are in ms; KB is bytes transferred, headers included.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const argv = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : fallback;
};
const BASE = opt('base', 'https://logos52.github.io').replace(/\/$/, '');
const RUNS = Number(opt('runs', '5'));
const OUT = opt('out', '');
const BRAVE = process.env.BRAVE_PATH || '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser';
const WIDTH = 1440;
const HEIGHT = 900;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- browser ----------

async function connect(url) {
  const ws = new WebSocket(url);
  await new Promise((ok, fail) => {
    ws.onopen = ok;
    ws.onerror = () => fail(new Error(`no DevTools connection at ${url}`));
  });
  let next = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id === undefined) return;
    const p = pending.get(m.id);
    pending.delete(m.id);
    if (p) m.error ? p.fail(new Error(`${p.method}: ${m.error.message}`)) : p.ok(m.result);
  };
  const send = (method, params = {}, sessionId) =>
    new Promise((ok, fail) => {
      const id = ++next;
      pending.set(id, { ok, fail, method });
      ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
  return { send, close: () => ws.close() };
}

const profile = mkdtempSync(join(tmpdir(), 'speed-bench-'));
let brave;
function cleanup() {
  try { brave?.kill('SIGKILL'); } catch {}
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}
process.on('SIGINT', () => { cleanup(); process.exit(130); });

async function startBrave() {
  brave = spawn(BRAVE, [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run',
    '--no-default-browser-check', '--disable-extensions', `--window-size=${WIDTH},${HEIGHT}`, 'about:blank',
  ], { stdio: 'ignore' });
  for (let i = 0; i < 150; i++) {
    try {
      const [port, path] = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n');
      if (port && path) return connect(`ws://127.0.0.1:${port}${path}`);
    } catch {}
    await sleep(100);
  }
  throw new Error('Brave did not open its DevTools port');
}

// Largest paint is only reported to an observer, so one is set up before any page script runs.
const OBSERVE = `window.__lcp=0;try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true})}catch(e){}`;

const PROBE = `(() => {
  const n = performance.getEntriesByType('navigation')[0];
  const r = performance.getEntriesByType('resource');
  const p = performance.getEntriesByType('paint').find((e) => e.name === 'first-contentful-paint');
  const act = n.activationStart || 0;
  const rel = (t) => Math.round(Math.max(0, t - act));
  return {
    prerendered: act > 0,
    ttfb: rel(n.responseStart),
    fcp: p ? rel(p.startTime) : null,
    fcpAt: p ? performance.timeOrigin + Math.max(p.startTime, act) : null,
    lcp: rel(window.__lcp || 0),
    load: rel(n.loadEventEnd),
    requests: r.length + 1,
    network: r.filter((e) => e.transferSize > 0).length + (n.transferSize > 0 ? 1 : 0),
    kb: +((n.transferSize + r.reduce((a, e) => a + e.transferSize, 0)) / 1024).toFixed(1),
    files: r.map((e) => e.name),
  };
})()`;

async function openTab(cdp) {
  const { browserContextId } = await cdp.send('Target.createBrowserContext');
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const s = (method, params) => cdp.send(method, params, sessionId);
  await s('Page.enable');
  await s('Runtime.enable');
  await s('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });
  await s('Page.addScriptToEvaluateOnNewDocument', { source: OBSERVE });
  const evaluate = async (expression) =>
    (await s('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;
  const close = async () => {
    await cdp.send('Target.closeTarget', { targetId }).catch(() => {});
    await cdp.send('Target.disposeBrowserContext', { browserContextId }).catch(() => {});
  };
  return { s, evaluate, close };
}

/** Waits until the tab shows `path`, has loaded, and has had time to report its largest paint. */
async function settled(tab, path) {
  for (let i = 0; i < 300; i++) {
    const ok = await tab.evaluate(
      `location.pathname === ${JSON.stringify(path)} && document.readyState === 'complete' && performance.getEntriesByType('navigation')[0]?.loadEventEnd > 0`,
    ).catch(() => false);
    if (ok) { await sleep(500); return tab.evaluate(PROBE); }
    await sleep(50);
  }
  throw new Error(`${path} did not finish loading`);
}

async function visit(tab, path) {
  await tab.s('Page.navigate', { url: BASE + path });
  return settled(tab, path);
}

async function click(cdp, from, to) {
  const tab = await openTab(cdp);
  try {
    await visit(tab, from);
    const box = await tab.evaluate(`(() => {
      const a = [...document.querySelectorAll('a[href]')].find((a) => new URL(a.href).pathname === ${JSON.stringify(to)} && a.getClientRects().length);
      if (!a) return null;
      a.scrollIntoView({ block: 'center' });
      const r = a.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    if (!box) return null;
    await sleep(100);
    await tab.s('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.x, y: box.y });
    await sleep(600);
    const at = performance.timeOrigin + performance.now();
    await tab.s('Input.dispatchMouseEvent', { type: 'mousePressed', x: box.x, y: box.y, button: 'left', clickCount: 1 });
    await tab.s('Input.dispatchMouseEvent', { type: 'mouseReleased', x: box.x, y: box.y, button: 'left', clickCount: 1 });
    const r = await settled(tab, to);
    return { ...r, clickToPaint: r.fcpAt ? Math.round(r.fcpAt - at) : null };
  } finally {
    await tab.close();
  }
}

// ---------- pages ----------

async function text(url) {
  const res = await fetch(url);
  return res.ok ? res.text() : '';
}
const isRedirect = (html) => /http-equiv=["']?refresh/i.test(html);

/** The first page of a section in the sitemap that is a real page, not a redirect. */
async function firstReal(section) {
  const map = await text(`${BASE}/sitemap-0.xml`);
  const urls = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => new URL(u).pathname.startsWith(section));
  for (const u of urls.slice(0, 40)) {
    const path = new URL(u).pathname;
    if (path === section) continue;
    if (!isRedirect(await text(u))) return path;
  }
  return null;
}

/** The first link on `from` whose address starts with `prefix` and is a real page. */
async function firstLink(from, prefix) {
  const html = await text(BASE + from);
  for (const m of html.matchAll(/href="([^"#?]+)"/g)) {
    const path = new URL(m[1], BASE + from).pathname;
    if (path.startsWith(prefix) && path !== prefix && !isRedirect(await text(BASE + path))) return path;
  }
  return null;
}

// ---------- headers ----------

async function headers(urls) {
  const out = {};
  for (const u of urls) {
    const res = await fetch(u, { method: 'HEAD' });
    out[u.replace(BASE, '')] = {
      status: res.status,
      etag: res.headers.get('etag'),
      lastModified: res.headers.get('last-modified'),
      cacheControl: res.headers.get('cache-control'),
      contentEncoding: res.headers.get('content-encoding'),
    };
  }
  return out;
}

// ---------- run ----------

const median = (xs) => {
  const v = xs.filter((x) => typeof x === 'number').sort((a, b) => a - b);
  return v.length ? v[Math.floor((v.length - 1) / 2)] : null;
};
const p95 = (xs) => {
  const v = xs.filter((x) => typeof x === 'number').sort((a, b) => a - b);
  return v.length ? v[Math.min(v.length - 1, Math.ceil(v.length * 0.95) - 1)] : null;
};

try {
  const wiki = await firstReal('/wiki/');
  const entry = await firstLink('/journal/', '/journal/');
  const pages = ['/', '/journal/', '/explainers/', '/projects/', '/about/', wiki, entry].filter(Boolean);
  const clicks = [['/', '/journal/'], ['/', '/explainers/'], ['/', '/projects/'], ['/journal/', entry]].filter(([, to]) => to);

  const cdp = await startBrave();
  const version = (await cdp.send('Browser.getVersion')).product;
  const raw = { fresh: {}, repeat: {}, click: {} };
  let shared = [];
  for (let run = 1; run <= RUNS; run++) {
    process.stderr.write(`run ${run}/${RUNS}\n`);
    for (const page of pages) {
      const tab = await openTab(cdp);
      try {
        const f = await visit(tab, page);
        if (page === '/') shared = f.files;
        (raw.fresh[page] ??= []).push(f);
        (raw.repeat[page] ??= []).push(await visit(tab, page));
      } finally {
        await tab.close();
      }
    }
    for (const [from, to] of clicks) {
      const r = await click(cdp, from, to);
      if (r) (raw.click[`${from} -> ${to}`] ??= []).push(r);
    }
  }
  cdp.close();

  const metrics = ['ttfb', 'fcp', 'lcp', 'load', 'requests', 'network', 'kb', 'clickToPaint'];
  const summary = {};
  for (const [scenario, byPage] of Object.entries(raw)) {
    for (const [page, rs] of Object.entries(byPage)) {
      const row = {};
      for (const m of metrics) {
        if (rs[0]?.[m] === undefined) continue;
        row[m] = median(rs.map((r) => r[m]));
        if (['fcp', 'lcp', 'clickToPaint'].includes(m)) row[`${m}P95`] = p95(rs.map((r) => r[m]));
      }
      row.prerendered = rs.filter((r) => r.prerendered).length;
      (summary[scenario] ??= {})[page] = row;
    }
  }
  const hdr = await headers([BASE + '/', ...shared.filter((u) => u.startsWith(BASE))]);
  for (const r of Object.values(raw).flatMap((byPage) => Object.values(byPage).flat())) { delete r.files; delete r.fcpAt; }

  const result = { date: new Date().toISOString(), base: BASE, runs: RUNS, browser: version, viewport: `${WIDTH}x${HEIGHT}`, pages, clicks, summary, headers: hdr, raw };
  if (OUT) writeFileSync(OUT, JSON.stringify(result, null, 2) + '\n');

  const pad = (v, n) => String(v ?? '-').padStart(n);
  console.log(`${BASE}  ${RUNS} run(s)  ${version}  median, p95 in brackets  times in ms\n`);
  console.log(`${'scenario'.padEnd(8)} ${'page'.padEnd(52)} ${pad('ttfb', 5)} ${pad('fcp', 11)} ${pad('lcp', 11)} ${pad('load', 6)} ${pad('req', 4)} ${pad('net', 4)} ${pad('KB', 7)}`);
  for (const scenario of ['fresh', 'repeat']) {
    for (const [page, r] of Object.entries(summary[scenario] ?? {})) {
      console.log(`${scenario.padEnd(8)} ${page.slice(0, 52).padEnd(52)} ${pad(r.ttfb, 5)} ${pad(`${r.fcp} (${r.fcpP95})`, 11)} ${pad(`${r.lcp} (${r.lcpP95})`, 11)} ${pad(r.load, 6)} ${pad(r.requests, 4)} ${pad(r.network, 4)} ${pad(r.kb, 7)}`);
    }
  }
  console.log(`\n${'click'.padEnd(61)} ${pad('to paint', 12)} ${pad('ttfb', 5)} ${pad('net', 4)} ${pad('KB', 7)} prerendered`);
  for (const [pair, r] of Object.entries(summary.click ?? {})) {
    console.log(`${pair.slice(0, 61).padEnd(61)} ${pad(`${r.clickToPaint} (${r.clickToPaintP95})`, 12)} ${pad(r.ttfb, 5)} ${pad(r.network, 4)} ${pad(r.kb, 7)} ${r.prerendered}/${RUNS}`);
  }
  const tags = new Set(Object.values(hdr).map((h) => `${h.cacheControl} | ${h.lastModified}`));
  console.log(`\nshared files: ${Object.keys(hdr).length}; cache-control and last-modified values: ${[...tags].join('; ')}`);
  if (OUT) console.log(`wrote ${OUT}`);
} finally {
  cleanup();
}
