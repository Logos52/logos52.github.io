import { byText, degreeOf, pairKey, type netOf } from './net';

type Net = ReturnType<typeof netOf>;

export function keepCount(degree: number) {
  return Math.ceil(degree ** 0.7);
}

function sharedCount(net: Net, a: string, b: string) {
  const left = net.nb.get(a);
  let count = 0;
  for (const id of net.nb.get(b) ?? []) {
    if (left?.has(id)) count += 1;
  }
  return count;
}

function ranked(net: Net, id: string) {
  const rows = [...(net.nb.get(id) ?? [])].map((other) => ({
    other,
    shared: sharedCount(net, id, other),
    degree: degreeOf(net, other),
  }));
  rows.sort((a, b) => a.shared - b.shared || a.degree - b.degree || byText(a.other, b.other));
  return rows.map((row) => row.other);
}

export function keptPairs(net: Net) {
  const kept = new Set<string>();
  for (const id of net.ids) {
    const order = ranked(net, id);
    for (const other of order.slice(0, keepCount(order.length))) kept.add(pairKey(id, other));
  }
  return kept;
}
