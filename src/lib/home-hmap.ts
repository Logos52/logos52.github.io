import drawn from '../data/home-hmap.json' with { type: 'json' };
import { basename, slugifyFilePath, slugToUrl } from './slug';
import { parseWikilink } from './wikilinks';

type Note = { slug: string; title: string; body: string };
type Drawn = { title: string; x: string; y: string; r: string; fill: string };
type DrawnMap = { width: number; height: number; nodes: Drawn[]; edges: [number, number][] };

const map = drawn as DrawnMap;

const WIKILINK = /\[\[([^\]\n]+)\]\]/g;

function resolveAgainst(slugs: Set<string>, byBase: Map<string, string[]>, target: string) {
  const straight = target.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
  const wanted = slugifyFilePath(straight);
  if (!wanted) return null;
  if (slugs.has(wanted)) return wanted;
  const suffix = [...slugs].filter((slug) => slug === wanted || slug.endsWith(`/${wanted}`));
  if (suffix.length) return suffix.sort((a, b) => a.length - b.length)[0];
  const cands = byBase.get(basename(wanted));
  if (cands?.length) return [...cands].sort((a, b) => a.length - b.length)[0];
  return null;
}

function linkedPairs(notes: Note[]) {
  const slugs = new Set(notes.map((note) => note.slug));
  const byBase = new Map<string, string[]>();
  for (const slug of slugs) {
    const key = basename(slug);
    byBase.set(key, [...(byBase.get(key) ?? []), slug]);
  }
  const linked = new Set<string>();
  for (const note of notes) {
    for (const match of note.body.matchAll(WIKILINK)) {
      const { path } = parseWikilink(match[1]);
      if (!path) continue;
      const target = resolveAgainst(slugs, byBase, path);
      if (!target || target === note.slug || !slugs.has(target)) continue;
      linked.add([note.slug, target].sort().join('\0'));
    }
  }
  return linked;
}

export function homeMap(notes: Note[]) {
  const byTitle = new Map<string, Note[]>();
  for (const note of notes) {
    const list = byTitle.get(note.title) ?? [];
    list.push(note);
    byTitle.set(note.title, list);
  }
  const missing: string[] = [];
  const placed = map.nodes.map((node) => {
    const hits = byTitle.get(node.title) ?? [];
    if (hits.length !== 1) {
      missing.push(node.title);
      return null;
    }
    const page = hits[0];
    return { ...node, slug: page.slug, href: slugToUrl(page.slug) };
  });
  const linked = linkedPairs(notes);
  const dropped: string[] = [];
  const edges: { d: string }[] = [];
  for (const [left, right] of map.edges) {
    const a = placed[left];
    const b = placed[right];
    const titleA = map.nodes[left]?.title ?? String(left);
    const titleB = map.nodes[right]?.title ?? String(right);
    if (!a || !b || !linked.has([a.slug, b.slug].sort().join('\0'))) {
      dropped.push(`${titleA} — ${titleB}`);
      continue;
    }
    edges.push({ d: `M${a.x} ${a.y}L${b.x} ${b.y}` });
  }
  const nodes = placed.flatMap((node) => (node ? [node] : []));
  return { width: map.width, height: map.height, nodes, edges, missing, dropped };
}

export function requireHomeMap(notes: Note[]) {
  const map = homeMap(notes);
  if (map.missing.length) {
    throw new Error(`Home map node has no single wiki page: ${map.missing.join('; ')}`);
  }
  return map;
}
