import type { GraphData } from '../lib/types';

export function byText(a: string, b: string) {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

export function pairKey(a: string, b: string) {
  if (a < b) return `${a}\0${b}`;
  return `${b}\0${a}`;
}

function emptyNet(ids: string[]) {
  const nb = new Map<string, Set<string>>();
  for (const id of ids) nb.set(id, new Set<string>());
  return { ids, nb, titles: new Map<string, string>() };
}

type Net = ReturnType<typeof emptyNet>;

function addEdge(net: Net, a: string, b: string) {
  const left = net.nb.get(a);
  const right = net.nb.get(b);
  if (!left || !right || a === b) return;
  left.add(b);
  right.add(a);
}

export function netOf(graph: GraphData) {
  const nodes = graph.nodes.filter((node) => node.slug.startsWith('wiki/'));
  const net = emptyNet(nodes.map((node) => node.slug).sort(byText));
  for (const node of nodes) net.titles.set(node.slug, node.title);
  for (const edge of graph.edges) addEdge(net, edge.source, edge.target);
  return net;
}

export function degreeOf(net: Net, id: string) {
  return net.nb.get(id)?.size ?? 0;
}

export function edgeList(net: Net) {
  const pairs: [string, string][] = [];
  for (const id of net.ids) {
    for (const other of net.nb.get(id) ?? []) {
      if (id < other) pairs.push([id, other]);
    }
  }
  return pairs.sort((a, b) => byText(a[0], b[0]) || byText(a[1], b[1]));
}

function byDegree(net: Net) {
  return (a: string, b: string) => degreeOf(net, b) - degreeOf(net, a) || byText(net.titles.get(a) ?? a, net.titles.get(b) ?? b);
}

export function topNet(net: Net, limit: number) {
  if (limit <= 0) return net;
  const keep = new Set([...net.ids].sort(byDegree(net)).slice(0, limit));
  const sub = emptyNet(net.ids.filter((id) => keep.has(id)));
  for (const id of sub.ids) sub.titles.set(id, net.titles.get(id) ?? id);
  for (const [a, b] of edgeList(net)) addEdge(sub, a, b);
  return sub;
}
