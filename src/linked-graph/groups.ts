import { louvain } from './louvain';
import { byText, degreeOf, edgeList, type netOf } from './net';

const HUES = [235, 150, 345, 85, 290, 30, 192, 117, 57, 262, 317, 7];
export const GREY = '#9a9a9a';

type Net = ReturnType<typeof netOf>;

function folderOf(slug: string, depth = 1) {
  const parts = slug.split('/');
  if (parts.length <= depth + 1) return '';
  return (parts[depth] ?? '').replace(/--and--/g, ' & ').replace(/-/g, ' ');
}

function hueColor(index: number) {
  return `oklch(0.66 0.13 ${HUES[index % HUES.length] ?? HUES[0]})`;
}

function communities(net: Net) {
  const linked = net.ids.filter((id) => degreeOf(net, id) > 0);
  const index = new Map(linked.map((id, i) => [id, i]));
  const pairs = edgeList(net).map(([a, b]): [number, number] => [index.get(a) ?? 0, index.get(b) ?? 0]);
  const member = louvain(linked.length, pairs);
  const lists = new Map<number, string[]>();
  linked.forEach((id, i) => {
    const com = member[i] ?? 0;
    lists.set(com, [...(lists.get(com) ?? []), id]);
  });
  return [...lists.values()];
}

function folders(net: Net, members: string[], depth: number) {
  const weights = new Map<string, number>();
  for (const id of members) {
    const folder = folderOf(id, depth);
    if (folder) weights.set(folder, (weights.get(folder) ?? 0) + degreeOf(net, id));
  }
  return [...weights.entries()].sort((a, b) => b[1] - a[1] || byText(a[0], b[0])).map(([name]) => name);
}

function nameOf(net: Net, members: string[], used: Set<string>) {
  const ranked = [1, 2, 3].flatMap((depth) => folders(net, members, depth));
  const name = ranked.find((folder) => !used.has(folder)) ?? ranked[0] ?? 'Other';
  used.add(name);
  return name;
}

function bySize(a: string[], b: string[]) {
  return b.length - a.length || byText(a[0] ?? '', b[0] ?? '');
}

export function groupsOf(net: Net) {
  const used = new Set<string>();
  const named = communities(net)
    .sort(bySize)
    .map((members, index) => ({ index, name: nameOf(net, members, used), members }));
  const order = named.map((group) => group.name).sort(byText);
  return named.map((group) => ({ ...group, color: hueColor(order.indexOf(group.name)) }));
}

export function groupIndex(groups: ReturnType<typeof groupsOf>) {
  const byId = new Map<string, ReturnType<typeof groupsOf>[number]>();
  for (const group of groups) {
    for (const id of group.members) byId.set(id, group);
  }
  return byId;
}
