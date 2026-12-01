function weighted(a: number, b: number, w: number): [number, number, number] {
  return [a, b, w];
}

function addWeight(rows: Map<number, number>[], pair: [number, number, number]) {
  const [a, b, w] = pair;
  rows[a]?.set(b, (rows[a]?.get(b) ?? 0) + w);
  if (a !== b) rows[b]?.set(a, (rows[b]?.get(a) ?? 0) + w);
}

function adjacency(size: number, pairs: [number, number, number][]) {
  const rows = Array.from({ length: size }, () => new Map<number, number>());
  for (const pair of pairs) addWeight(rows, pair);
  return rows;
}

function strength(row: Map<number, number>, self: number) {
  let total = 0;
  for (const [j, w] of row) total += j === self ? 2 * w : w;
  return total;
}

function stateOf(rows: Map<number, number>[]) {
  const k = rows.map((row, i) => strength(row, i));
  const m2 = k.reduce((sum, value) => sum + value, 0) || 1;
  return { rows, k, m2, com: k.map((_, i) => i), tot: [...k] };
}

type State = ReturnType<typeof stateOf>;

function linksByCom(state: State, i: number) {
  const links = new Map<number, number>();
  for (const [j, w] of state.rows[i] ?? []) {
    if (j === i) continue;
    const c = state.com[j] ?? j;
    links.set(c, (links.get(c) ?? 0) + w);
  }
  return links;
}

function bestCom(state: State, i: number, links: Map<number, number>) {
  const ki = state.k[i] ?? 0;
  const gain = (c: number) => (links.get(c) ?? 0) - ((state.tot[c] ?? 0) * ki) / state.m2;
  let best = state.com[i] ?? i;
  let top = gain(best);
  for (const c of [...links.keys()].sort((a, b) => a - b)) {
    const value = gain(c);
    if (value <= top + 1e-12) continue;
    best = c;
    top = value;
  }
  return best;
}

function moveNode(state: State, i: number) {
  const own = state.com[i] ?? i;
  const links = linksByCom(state, i);
  const ki = state.k[i] ?? 0;
  state.tot[own] = (state.tot[own] ?? 0) - ki;
  const best = bestCom(state, i, links);
  state.tot[best] = (state.tot[best] ?? 0) + ki;
  state.com[i] = best;
  return best !== own;
}

function sweep(state: State) {
  let moved = false;
  for (let i = 0; i < state.com.length; i += 1) {
    if (moveNode(state, i)) moved = true;
  }
  return moved;
}

function localMoves(rows: Map<number, number>[]) {
  const state = stateOf(rows);
  let any = false;
  while (sweep(state)) any = true;
  return { com: state.com, any };
}

function renumber(com: number[]) {
  const order = [...new Set(com)].sort((a, b) => a - b);
  const ids = new Map(order.map((c, i) => [c, i]));
  return com.map((c) => ids.get(c) ?? 0);
}

function addPair(pairs: Map<string, [number, number, number]>, pair: [number, number, number]) {
  const a = Math.min(pair[0], pair[1]);
  const b = Math.max(pair[0], pair[1]);
  const key = `${a} ${b}`;
  const old = pairs.get(key);
  pairs.set(key, weighted(a, b, (old?.[2] ?? 0) + pair[2]));
}

function aggregate(rows: Map<number, number>[], com: number[]) {
  const pairs = new Map<string, [number, number, number]>();
  rows.forEach((row, i) => {
    for (const [j, w] of row) {
      if (j >= i) addPair(pairs, weighted(com[i] ?? 0, com[j] ?? 0, w));
    }
  });
  return adjacency(new Set(com).size, [...pairs.values()]);
}

function level(rows: Map<number, number>[], member: number[]): number[] {
  const pass = localMoves(rows);
  const com = renumber(pass.com);
  const next = member.map((x) => com[x] ?? 0);
  if (!pass.any) return next;
  return level(aggregate(rows, com), next);
}

export function louvain(size: number, pairs: [number, number][]) {
  const rows = adjacency(size, pairs.map(([a, b]) => weighted(a, b, 1)));
  return level(rows, rows.map((_, i) => i));
}
