import type { GraphData } from '../lib/types';
import { GREY, groupIndex, groupsOf } from './groups';
import { dot, placeLabels } from './labels';
import { placeNodes, simLink, simNode } from './layout';
import { degreeOf, edgeList, netOf, pairKey, topNet } from './net';
import type { Panel } from './panel';
import { keptPairs } from './thin';

type Net = ReturnType<typeof netOf>;
type Groups = ReturnType<typeof groupsOf>;

const round = (value: number) => Math.round(value * 10) / 10;

function radiusOf(degree: number, top: number) {
  return round(2.75 + 2.75 * Math.sqrt(degree / Math.max(top, 1)));
}

function simNodes(view: Net, groups: Groups) {
  const byId = groupIndex(groups);
  const top = Math.max(1, ...view.ids.map((id) => degreeOf(view, id)));
  return view.ids.map((id) => simNode(id, radiusOf(degreeOf(view, id), top), byId.get(id)?.index ?? -1));
}

function dotRows(view: Net, groups: Groups, panel: Panel) {
  const byId = groupIndex(groups);
  const placed = placeNodes(simNodes(view, groups), edgeList(view).map(([a, b]) => simLink(a, b)), panel);
  return placed.map((node, i) => ({
    i,
    slug: node.id,
    title: view.titles.get(node.id) ?? node.id,
    x: round(node.x),
    y: round(node.y),
    r: node.r,
    d: degreeOf(view, node.id),
    color: byId.get(node.id)?.color ?? GREY,
  }));
}

type Dots = ReturnType<typeof dotRows>;

function lineRows(view: Net, dots: Dots) {
  const kept = keptPairs(view);
  const at = new Map(dots.map((row) => [row.slug, row]));
  return edgeList(view).flatMap(([a, b]) => {
    const from = at.get(a);
    const to = at.get(b);
    if (!from || !to) return [];
    return [{ a: from.i, b: to.i, d: `M${from.x} ${from.y}L${to.x} ${to.y}`, cut: !kept.has(pairKey(a, b)) }];
  });
}

export function lineOpacity(drawn: number) {
  return Math.round(Math.min(0.24, 3.87 / Math.sqrt(Math.max(drawn, 1))) * 1000) / 1000;
}

function labelRows(groups: Groups, dots: Dots, panel: Panel) {
  if (!panel.labels) return [];
  const all = dots.map((row) => dot(row.x, row.y, row.r));
  const own = (members: string[]) => dots.filter((row) => members.includes(row.slug)).map((row) => dot(row.x, row.y, row.r));
  return placeLabels(groups.map((group): [string, ReturnType<typeof dot>[]] => [group.name, own(group.members)]), all, panel);
}

export function layoutLinked(graph: GraphData, panel: Panel) {
  const net = netOf(graph);
  const groups = groupsOf(net);
  const view = topNet(net, panel.limit);
  const dots = dotRows(view, groups, panel);
  const lines = lineRows(view, dots);
  const lo = lineOpacity(lines.filter((line) => !line.cut).length);
  const labels = labelRows(groups, dots, panel);
  return { width: panel.width, height: panel.height, dots, lines, labels, lo, pages: net.ids.length, groups: groups.length };
}
