#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { launch, openTab, sleep, waitUntil } from './browser.mjs';
import { differingPixels } from './png-diff.mjs';
import { serveDist } from './serve-dist.mjs';
import { isRedirect } from './site-pages.mjs';

const argv = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : fallback;
};
const BEFORE = opt('before', '');
const AFTER = opt('after', '');
const OUT = opt('out', '');
const DEFAULT_PAGES = ['/', '/journal/', '/explainers/', '/projects/', '/about/', '/wiki/Bibliography/', '/projects/tsumugu-story/'];
const scheme = (value) => [{ name: 'prefers-color-scheme', value }, { name: 'prefers-reduced-motion', value: 'reduce' }];
const VARIANTS = [
  { name: 'desktop-light', width: 1440, height: 900, media: scheme('light') },
  { name: 'desktop-dark', width: 1440, height: 900, media: scheme('dark') },
  { name: 'phone-light', width: 390, height: 844, media: scheme('light') },
  { name: 'phone-dark', width: 390, height: 844, media: scheme('dark') },
];
const SETTLE = `(async () => {
  for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); }
  scrollTo(0, 0);
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })));
  await Promise.all([...document.images].map((i) => i.decode().catch(() => 0)));
  for (const a of document.getAnimations()) { try { a.pause(); a.currentTime = 0; } catch (e) { a.cancel(); } }
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
})()`;
const write = (line = '') => process.stdout.write(`${line}\n`);
const sha = (buf) => createHash('sha256').update(buf).digest('hex');

function htmlFiles(dir) {
  return readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => join(dir, f));
}

function pathOf(dir, file) {
  const rel = relative(dir, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  return rel.endsWith('/index.html') ? `/${rel.slice(0, -'index.html'.length)}` : `/${rel}`;
}

function changed(file) {
  const html = readFileSync(file);
  if (isRedirect(html.toString('utf8'))) return false;
  const other = join(BEFORE, relative(AFTER, file));
  return !existsSync(other) || !html.equals(readFileSync(other));
}

function pageList() {
  const given = opt('pages', '') ? opt('pages', '').split(',') : DEFAULT_PAGES;
  const extra = argv.includes('--changed') ? htmlFiles(AFTER).filter(changed).map((f) => pathOf(AFTER, f)) : [];
  return [...new Set([...given, ...extra])];
}

async function capture(cdp, url, variant) {
  const tab = await openTab(cdp, variant);
  try {
    await tab.send('Page.navigate', { url });
    await waitUntil(tab, `document.readyState === 'complete'`);
    await tab.evaluate(SETTLE);
    await sleep(300);
    const { cssContentSize } = await tab.send('Page.getLayoutMetrics');
    const clip = { x: 0, y: 0, width: variant.width, height: Math.min(Math.ceil(cssContentSize.height), 20000), scale: 1 };
    const { data } = await tab.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip });
    return Buffer.from(data, 'base64');
  } finally {
    await tab.close();
  }
}

async function comparePair(ctx, page, variant) {
  const seen = { before: new Map(), after: new Map() };
  for (let round = 0; round < 3; round += 1) {
    const a = await capture(ctx.cdp, ctx.before + page, variant);
    const b = await capture(ctx.cdp, ctx.after + page, variant);
    seen.before.set(sha(a), a);
    seen.after.set(sha(b), b);
    if ([...seen.before.keys()].some((key) => seen.after.has(key))) return { same: true };
  }
  const [a] = seen.before.values();
  const [b] = seen.after.values();
  return { same: false, unstable: seen.before.size > 1, a, b };
}

function keep(page, variant, pair) {
  if (!OUT) return;
  mkdirSync(OUT, { recursive: true });
  const name = `${page.replace(/[^a-z0-9]+/gi, '_') || 'home'}-${variant.name}`;
  writeFileSync(join(OUT, `${name}-before.png`), pair.a);
  writeFileSync(join(OUT, `${name}-after.png`), pair.b);
}

async function checkPage(ctx, page) {
  const row = [];
  let failed = 0;
  for (const variant of VARIANTS) {
    const pair = await comparePair(ctx, page, variant);
    if (pair.same) {
      row.push(`${variant.name} same`);
      continue;
    }
    failed += 1;
    const d = differingPixels(pair.a, pair.b);
    const label = pair.unstable ? 'DIFFERENT, page unstable' : 'DIFFERENT';
    row.push(`${variant.name} ${label} (${d.count === null ? `size ${d.size}` : `${d.count} px of ${d.size}`})`);
    keep(page, variant, pair);
  }
  write(`${page}  ${row.join(' | ')}`);
  return failed;
}

async function main() {
  if (!BEFORE || !AFTER) {
    process.stderr.write('usage: pixel-check.mjs --before <dist> --after <dist> [--pages /,/about/] [--changed] [--out dir]\n');
    return 2;
  }
  const pages = pageList();
  const servers = [await serveDist(BEFORE), await serveDist(AFTER)];
  const { cdp, stop } = await launch(['--force-color-profile=srgb', '--font-render-hinting=none']);
  let failed = 0;
  try {
    write(`${pages.length} page(s) × ${VARIANTS.length} variants`);
    const ctx = { cdp, before: servers[0].base, after: servers[1].base };
    for (const page of pages) failed += await checkPage(ctx, page);
  } finally {
    cdp.close();
    stop();
    servers.forEach(({ server }) => server.close());
  }
  write(failed ? `\n${failed} capture(s) differ` : '\nno pixel differences');
  return failed ? 1 : 0;
}

process.exit(await main());
