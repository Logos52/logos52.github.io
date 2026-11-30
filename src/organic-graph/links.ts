import { posix } from 'node:path';
import { basename, slugifyFilePath } from '../lib/slug';
import { parseWikilink } from '../lib/wikilinks';
import { bodyOf, nodeOf, sourceOf } from './source';

const WIKILINK = /\[\[([^\]\n]+)\]\]/g;
const MD_LINK = /(?<!!)\[(?:[^\]]*)\]\(([^)\s]+)[^)]*\)/g;

function pushBase(byBase: Map<string, string[]>, slug: string) {
  const found = byBase.get(basename(slug)) ?? [];
  found.push(slug);
  byBase.set(basename(slug), found);
}

function indexSlugs(slugs: string[]) {
  const byBase = new Map<string, string[]>();
  for (const slug of slugs) pushBase(byBase, slug);
  return { slugs: new Set(slugs), byBase };
}

function shortest(cands: string[]) {
  if (!cands.length) return '';
  return [...cands].sort((a, b) => a.length - b.length || a.localeCompare(b))[0];
}

function straighten(value: string) {
  return value.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
}

function exactOrIndex(index: ReturnType<typeof indexSlugs>, wanted: string) {
  if (index.slugs.has(wanted)) return wanted;
  const indexed = `${wanted}/index`;
  if (index.slugs.has(indexed)) return indexed;
  return '';
}

function resolveSlug(index: ReturnType<typeof indexSlugs>, target: string) {
  const wanted = slugifyFilePath(straighten(target));
  if (!wanted) return '';
  const direct = exactOrIndex(index, wanted);
  if (direct) return direct;
  const suffix = shortest([...index.slugs].filter((slug) => slug.endsWith(`/${wanted}`)));
  if (suffix) return suffix;
  return shortest(index.byBase.get(basename(wanted)) ?? []);
}

function wikilinkPaths(body: string) {
  return [...body.matchAll(WIKILINK)].map((match) => parseWikilink(match[1]).path).filter((path) => path.length > 0);
}

function relativeMd(fromPath: string, url: string) {
  return posix.normalize(posix.join(posix.dirname(fromPath), url));
}

function localTarget(fromPath: string, raw: string) {
  const url = raw.split('#')[0].split('?')[0].trim();
  if (!url || url.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(url)) return '';
  if (url.startsWith('/')) return url.replace(/^\/+|\/+$/g, '');
  return relativeMd(fromPath, url);
}

function markdownPaths(fromPath: string, body: string) {
  return [...body.matchAll(MD_LINK)].map((match) => localTarget(fromPath, match[1])).filter((path) => path.length > 0);
}

function targetsOf(source: ReturnType<typeof sourceOf>, index: ReturnType<typeof indexSlugs>) {
  const body = bodyOf(source.text);
  const raw = wikilinkPaths(body).concat(markdownPaths(source.path, body));
  return raw.map((target) => resolveSlug(index, target)).filter((id) => index.slugs.has(id));
}

function edgeOf(source: string, target: string) {
  return { source, target };
}

function edgeBook() {
  return { links: [edgeOf('', '')].slice(0, 0), seen: new Set<string>() };
}

function addEdge(book: ReturnType<typeof edgeBook>, source: string, target: string) {
  if (!target || target === source) return;
  const key = `${source}\0${target}`;
  if (book.seen.has(key)) return;
  book.seen.add(key);
  book.links.push({ source, target });
}

function addEdges(book: ReturnType<typeof edgeBook>, index: ReturnType<typeof indexSlugs>, source: ReturnType<typeof sourceOf>) {
  const id = slugifyFilePath(source.path);
  for (const target of targetsOf(source, index)) addEdge(book, id, target);
}

export function linksFor(sources: ReturnType<typeof sourceOf>[], ids: string[]) {
  const index = indexSlugs(ids);
  const book = edgeBook();
  for (const source of sources) addEdges(book, index, source);
  return book.links;
}

export function byId(a: ReturnType<typeof nodeOf>, b: ReturnType<typeof nodeOf>) {
  return a.id.localeCompare(b.id);
}

export function byEdge(a: ReturnType<typeof edgeOf>, b: ReturnType<typeof edgeOf>) {
  return a.source.localeCompare(b.source) || a.target.localeCompare(b.target);
}
