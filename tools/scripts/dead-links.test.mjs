import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, posix, relative } from 'node:path';

const DIST = process.env.DEAD_LINKS_DIST ?? 'dist';

const OTHER_LOGOS52_SITES = ['/tsumugu-wiki/'];

function distHtml(dir = DIST, acc = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, e.name);
    if (e.isDirectory()) distHtml(abs, acc);
    else if (e.name.endsWith('.html')) acc.push(abs);
  }
  return acc;
}

const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&');

const isFile = (p) => existsSync(p) && statSync(p).isFile();

function built(path) {
  let decoded;
  try {
    decoded = decodeURIComponent(path);
  } catch {
    return false;
  }
  const abs = join(DIST, decoded);
  return isFile(abs) || isFile(join(abs, 'index.html')) || isFile(`${abs}.html`);
}

function sitePath(href, pageDir) {
  let h = decode(href);
  if (/^(https?:)?\/\//i.test(h)) {
    if (!/^(https?:)?\/\/logos52\.github\.io(\/|$)/i.test(h)) return null;
    h = h.replace(/^(https?:)?\/\/logos52\.github\.io/i, '') || '/';
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(h) || h.startsWith('#')) return null;
  const path = h.split(/[?#]/)[0];
  if (!path) return null;
  return path.startsWith('/') ? path : posix.join(pageDir, path);
}

test('dist/ exists — build before running the dead-link test', () => {
  assert.ok(existsSync(DIST), 'dist/ not found — run `npm run build` first');
});

test('no unresolved wikilink is published', () => {
  const missing = new Map();
  for (const abs of distHtml()) {
    const page = relative(DIST, abs).split('\\').join('/');
    for (const m of readFileSync(abs, 'utf8').matchAll(/<span class="missing" title="unresolved link: ([^"]*)"/g)) {
      const target = decode(m[1]);
      if (!missing.has(target)) missing.set(target, page);
    }
  }
  const lines = [...missing].map(([target, page]) => `  [[${target}]] on ${page}`);
  assert.equal(lines.length, 0, `${lines.length} unresolved wikilink(s). Retarget or unlink:\n${lines.join('\n')}`);
});

test('every link on this site points at a built page or file', () => {
  const broken = new Map();
  for (const abs of distHtml()) {
    const page = relative(DIST, abs).split('\\').join('/');
    const pageDir = `/${posix.dirname(page)}/`.replace(/^\/\.\//, '/');
    for (const m of readFileSync(abs, 'utf8').matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
      const path = sitePath(m[1], pageDir);
      if (!path || OTHER_LOGOS52_SITES.some((site) => path.startsWith(site)) || built(path)) continue;
      if (!broken.has(path)) broken.set(path, page);
    }
  }
  const lines = [...broken].map(([path, page]) => `  ${path} on ${page}`);
  assert.equal(lines.length, 0, `${lines.length} link(s) to pages that were not built:\n${lines.join('\n')}`);
});
