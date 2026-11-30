import { existsSync, readdirSync, readFileSync, type Dirent } from 'node:fs';
import { join, relative } from 'node:path';
import { byEdge, byId, linksFor } from './links';
import { styledNodes } from './paint';
import { isPublicSource, nodeOf, sourceOf } from './source';

const NOTES_DIR = 'src/content/notes';

export function organicGraph(sources: ReturnType<typeof sourceOf>[]) {
  const kept = sources.filter(isPublicSource);
  const nodes = kept.map(nodeOf).sort(byId);
  const links = linksFor(kept, nodes.map((node) => node.id)).sort(byEdge);
  return { nodes: styledNodes(nodes, links), links };
}

function isNoteFile(entry: Dirent) {
  return entry.isFile() && entry.name.endsWith('.md');
}

function isNoteDir(entry: Dirent) {
  return entry.isDirectory() && !entry.name.startsWith('.');
}

function walkMd(dir: string, base: string): string[] {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files = entries.filter(isNoteFile).map((entry) => relative(base, join(dir, entry.name)).split('\\').join('/'));
  const nested = entries.filter(isNoteDir).flatMap((entry) => walkMd(join(dir, entry.name), base));
  return files.concat(nested);
}

function sourceAt(root: string, path: string) {
  return sourceOf(path, readFileSync(join(root, path), 'utf8'));
}

export function sourcesFromDir(root: string) {
  if (!existsSync(root)) return [];
  return walkMd(root, root).map((path) => sourceAt(root, path));
}

export function readOrganicGraph(root = NOTES_DIR) {
  return organicGraph(sourcesFromDir(root));
}
