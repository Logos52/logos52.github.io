import { drawn } from './home-hmap-data';
import { basename, slugifyFilePath, slugToUrl } from './slug';
import { parseWikilink } from './wikilinks';

const WIKILINK = /\[\[([^\]\n]+)\]\]/g;

function noteOf(slug: string, title: string, body: string) {
  return { slug, title, body };
}

function pushTitle(byTitle: Map<string, ReturnType<typeof noteOf>[]>, note: ReturnType<typeof noteOf>) {
  const list = byTitle.get(note.title) ?? [];
  list.push(note);
  byTitle.set(note.title, list);
}

function titlesOf(notes: ReturnType<typeof noteOf>[]) {
  const byTitle = new Map<string, ReturnType<typeof noteOf>[]>();
  for (const note of notes) pushTitle(byTitle, note);
  return byTitle;
}

function placePage(node: (typeof drawn.nodes)[number], page: ReturnType<typeof noteOf>) {
  return {
    title: node.title,
    x: node.x,
    y: node.y,
    r: node.r,
    fill: node.fill,
    slug: page.slug,
    href: slugToUrl(page.slug),
  };
}

function hold(byTitle: ReturnType<typeof titlesOf>, missing: string[], node: (typeof drawn.nodes)[number]) {
  const hits = byTitle.get(node.title) ?? [];
  const page = hits.length === 1 ? hits[0] : null;
  if (!page) {
    missing.push(node.title);
    return null;
  }
  return placePage(node, page);
}

function placedNodes(notes: ReturnType<typeof noteOf>[]) {
  const byTitle = titlesOf(notes);
  const missing: string[] = [];
  const placed = drawn.nodes.map((node) => hold(byTitle, missing, node));
  return { missing, placed };
}

function pushBase(byBase: Map<string, string[]>, slug: string) {
  const key = basename(slug);
  const list = byBase.get(key) ?? [];
  list.push(slug);
  byBase.set(key, list);
}

function slugIndex(notes: ReturnType<typeof noteOf>[]) {
  const slugs = new Set(notes.map((note) => note.slug));
  const byBase = new Map<string, string[]>();
  for (const slug of slugs) pushBase(byBase, slug);
  return { slugs, byBase };
}

function straight(target: string) {
  return target.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
}

function shortest(cands: string[]) {
  const ordered = [...cands].sort((a, b) => a.length - b.length);
  return ordered[0] ?? null;
}

function suffixHits(slugs: Set<string>, wanted: string) {
  return [...slugs].filter((slug) => slug === wanted || slug.endsWith(`/${wanted}`));
}

function resolveAgainst(slugs: Set<string>, byBase: Map<string, string[]>, target: string) {
  const wanted = slugifyFilePath(straight(target));
  if (!wanted) return null;
  if (slugs.has(wanted)) return wanted;
  const suffix = shortest(suffixHits(slugs, wanted));
  if (suffix) return suffix;
  return shortest(byBase.get(basename(wanted)) ?? []);
}

function pairKey(left: string, right: string) {
  return [left, right].sort().join('\0');
}

function linkJob(linked: Set<string>, index: ReturnType<typeof slugIndex>, slug: string) {
  return { linked, index, slug };
}

function remember(job: ReturnType<typeof linkJob>, raw: string) {
  const { path } = parseWikilink(raw);
  if (!path) return;
  const target = resolveAgainst(job.index.slugs, job.index.byBase, path);
  if (!target || target === job.slug || !job.index.slugs.has(target)) return;
  job.linked.add(pairKey(job.slug, target));
}

function addBody(linked: Set<string>, index: ReturnType<typeof slugIndex>, note: ReturnType<typeof noteOf>) {
  const job = linkJob(linked, index, note.slug);
  for (const match of note.body.matchAll(WIKILINK)) remember(job, match[1]);
}

function linkedPairs(notes: ReturnType<typeof noteOf>[]) {
  const index = slugIndex(notes);
  const linked = new Set<string>();
  for (const note of notes) addBody(linked, index, note);
  return linked;
}

function edgeName(left: number, right: number) {
  const titleA = drawn.nodes[left] ? drawn.nodes[left].title : String(left);
  const titleB = drawn.nodes[right] ? drawn.nodes[right].title : String(right);
  return `${titleA} — ${titleB}`;
}

function pathOf(a: NonNullable<ReturnType<typeof placePage>>, b: NonNullable<ReturnType<typeof placePage>>) {
  return { d: `M${a.x} ${a.y}L${b.x} ${b.y}` };
}

function ends(placed: ReturnType<typeof placedNodes>['placed'], left: number, right: number) {
  return { a: placed[left], b: placed[right] };
}

function edgeOf(linked: Set<string>, pair: ReturnType<typeof ends>) {
  if (!pair.a || !pair.b || !linked.has(pairKey(pair.a.slug, pair.b.slug))) return null;
  return pathOf(pair.a, pair.b);
}

function keptEdges(notes: ReturnType<typeof noteOf>[], placed: ReturnType<typeof placedNodes>['placed']) {
  const linked = linkedPairs(notes);
  const dropped = [];
  const edges = [];
  for (const edge of drawn.edges) {
    const path = edgeOf(linked, ends(placed, edge.left, edge.right));
    if (path) edges.push(path);
    else dropped.push(edgeName(edge.left, edge.right));
  }
  return { edges, dropped };
}

function drawnNodes(placed: ReturnType<typeof placedNodes>['placed']) {
  return placed.flatMap((node) => (node ? [node] : []));
}

function homeMap(notes: ReturnType<typeof noteOf>[]) {
  const clean = notes.map((note) => noteOf(note.slug, note.title, note.body));
  const placed = placedNodes(clean);
  const kept = keptEdges(clean, placed.placed);
  return {
    width: drawn.width,
    height: drawn.height,
    nodes: drawnNodes(placed.placed),
    edges: kept.edges,
    missing: placed.missing,
    dropped: kept.dropped,
  };
}

export function requireHomeMap(notes: ReturnType<typeof noteOf>[]) {
  const result = homeMap(notes);
  if (result.missing.length) {
    throw new Error(`Home map node has no single wiki page: ${result.missing.join('; ')}`);
  }
  return result;
}
