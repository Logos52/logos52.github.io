import { readFileSync } from 'node:fs';

function text(value: unknown) {
  if (typeof value !== 'string' || !value) return null;
  return value;
}

function num(value: unknown) {
  if (typeof value !== 'number') return null;
  return value;
}

function row(value: unknown) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  return Object.fromEntries(Object.entries(value));
}

function nodeFrom(value: unknown) {
  const rec = row(value);
  if (!rec) return null;
  const title = text(rec.title);
  const x = text(rec.x);
  const y = text(rec.y);
  const r = text(rec.r);
  const fill = text(rec.fill);
  if (!title || !x || !y || !r || !fill) return null;
  return { title, x, y, r, fill };
}

function listNodes(value: unknown) {
  if (!Array.isArray(value)) return null;
  const nodes = [];
  for (const item of value) {
    const node = nodeFrom(item);
    if (!node) return null;
    nodes.push(node);
  }
  return nodes;
}

function edgeFrom(value: unknown) {
  if (!Array.isArray(value)) return null;
  const left = num(value[0]);
  const right = num(value[1]);
  if (left === null || right === null) return null;
  return { left, right };
}

function listEdges(value: unknown) {
  if (!Array.isArray(value)) return null;
  const edges = [];
  for (const item of value) {
    const edge = edgeFrom(item);
    if (!edge) return null;
    edges.push(edge);
  }
  return edges;
}

function mapFrom(value: unknown) {
  const rec = row(value);
  if (!rec) return null;
  const width = num(rec.width);
  const height = num(rec.height);
  const nodes = listNodes(rec.nodes);
  const edges = listEdges(rec.edges);
  if (width === null || height === null || !nodes || !edges) return null;
  return { width, height, nodes, edges };
}

function loadMap() {
  const parsed = JSON.parse(readFileSync('src/data/home-hmap.json', 'utf8'));
  const loaded = mapFrom(parsed);
  if (!loaded) throw new Error('Home map data is not the drawn node set');
  return loaded;
}

export const drawn = loadMap();
