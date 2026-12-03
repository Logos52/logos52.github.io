import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://logos52.github.io';
const REFRESH = /<meta\s+http-equiv=["']?refresh["']?\s+content=["']?\d+;\s*url=([^"'>\s]+)/i;
const ANCHOR = /(<a\b[^>]*?\bhref=)(["'])([^"']*)\2/gi;
const SKIP = /^(?:#|mailto:|tel:|javascript:|data:)/i;

const keyOf = (path) => path.replace(/\/+$/, '') || '/';

function pagePath(dir, file) {
  const rel = relative(dir, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  return rel.endsWith('/index.html') ? `/${rel.slice(0, -'index.html'.length)}` : `/${rel}`;
}

const sitePath = (target) => (target.startsWith(SITE) ? target.slice(SITE.length) || '/' : target);

export function finalTarget(redirects, target) {
  let current = sitePath(target);
  for (let hops = 0; hops < 10 && current.startsWith('/'); hops += 1) {
    const next = redirects.get(keyOf(new URL(current, SITE).pathname));
    if (!next) break;
    current = sitePath(next);
  }
  return current;
}

function parse(href, page) {
  if (!href || SKIP.test(href)) return null;
  try {
    const url = new URL(href, SITE + page);
    return url.origin === SITE ? url : null;
  } catch {
    return null;
  }
}

export function resolveLink(href, page, redirects) {
  const url = parse(href, page);
  if (!url || !redirects.has(keyOf(url.pathname))) return null;
  const target = finalTarget(redirects, redirects.get(keyOf(url.pathname)));
  if (!target.startsWith('/')) return target;
  const prefix = /^https?:/i.test(href) ? SITE : '';
  return prefix + target + url.search + url.hash;
}

export function rewriteHtml(html, page, redirects) {
  let count = 0;
  const out = html.replace(ANCHOR, (whole, ...groups) => {
    const [start, quote, href] = groups;
    const target = resolveLink(href, page, redirects);
    if (!target) return whole;
    count += 1;
    return `${start}${quote}${target}${quote}`;
  });
  return { html: out, count };
}

function redirectsIn(dir, files) {
  const redirects = new Map();
  for (const file of files) {
    const found = REFRESH.exec(readFileSync(file, 'utf8'));
    if (found) redirects.set(keyOf(pagePath(dir, file)), found[1]);
  }
  return redirects;
}

function rewriteDist(dir) {
  const files = readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => join(dir, f));
  const redirects = redirectsIn(dir, files);
  let total = 0;
  for (const file of files.filter((f) => !redirects.has(keyOf(pagePath(dir, f))))) {
    const { html, count } = rewriteHtml(readFileSync(file, 'utf8'), pagePath(dir, file), redirects);
    if (count) writeFileSync(file, html);
    total += count;
  }
  return total;
}

export function redirectLinks() {
  return {
    name: 'redirect-links',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const count = rewriteDist(fileURLToPath(dir));
        logger.info(`${count} link(s) to redirect pages now point at their final address`);
      },
    },
  };
}
