import { forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY } from 'd3-force';
import type { Panel } from './panel';

export function simNode(id: string, r: number, group: number) {
  return { id, r, group, x: Number.NaN, y: Number.NaN, vx: 0, vy: 0, tx: 0, ty: 0 };
}

type SimNode = ReturnType<typeof simNode>;

export function simLink(source: string, target: string) {
  return { source, target };
}

type SimLink = ReturnType<typeof simLink>;

function centroids(nodes: SimNode[]) {
  const sums = new Map<number, [number, number, number]>();
  for (const node of nodes) {
    const old = sums.get(node.group) ?? [0, 0, 0];
    sums.set(node.group, [old[0] + node.x, old[1] + node.y, old[2] + 1]);
  }
  return sums;
}

function groupLean(strength: number) {
  let nodes: SimNode[] = [];
  function force(alpha: number) {
    const sums = centroids(nodes);
    for (const node of nodes) {
      const sum = sums.get(node.group);
      if (node.group < 0 || !sum) continue;
      node.vx += (sum[0] / sum[2] - node.x) * strength * alpha;
      node.vy += (sum[1] / sum[2] - node.y) * strength * alpha;
    }
  }
  force.initialize = (list: SimNode[]) => {
    nodes = list;
  };
  return force;
}

function shape(nodes: SimNode[], links: SimLink[], panel: Panel) {
  const lean = panel.width / panel.height;
  forceSimulation(nodes)
    .force('link', forceLink<SimNode, SimLink>(links).id((node) => node.id).distance(30).strength(0.4))
    .force('charge', forceManyBody<SimNode>().strength(-60).distanceMax(320))
    .force('group', groupLean(0.08))
    .force('x', forceX<SimNode>(0).strength(0.05 / lean))
    .force('y', forceY<SimNode>(0).strength(0.05 * lean))
    .force('collide', forceCollide<SimNode>((node) => node.r + 1))
    .stop()
    .tick(420);
}

function bounds(nodes: SimNode[]) {
  const xs = nodes.map((node) => node.x);
  const ys = nodes.map((node) => node.y);
  return { left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) };
}

function inner(panel: Panel) {
  const edge = panel.pad + 6;
  return { left: edge, right: panel.width - edge, top: panel.top + 6, bottom: panel.height - panel.bottom - 6 };
}

function fit(nodes: SimNode[], panel: Panel) {
  const box = bounds(nodes);
  const room = inner(panel);
  const sx = (room.right - room.left) / (box.right - box.left || 1);
  const sy = (room.bottom - room.top) / (box.bottom - box.top || 1);
  const scale = Math.min(sx, sy);
  const mid = [(box.left + box.right) / 2, (box.top + box.bottom) / 2];
  const centre = [(room.left + room.right) / 2, (room.top + room.bottom) / 2];
  for (const node of nodes) {
    node.tx = (centre[0] ?? 0) + (node.x - (mid[0] ?? 0)) * scale;
    node.ty = (centre[1] ?? 0) + (node.y - (mid[1] ?? 0)) * scale;
    Object.assign(node, { x: node.tx, y: node.ty, vx: 0, vy: 0 });
  }
}

function clamp(node: SimNode, panel: Panel) {
  const edge = panel.pad + node.r;
  node.x = Math.min(panel.width - edge, Math.max(edge, node.x));
  node.y = Math.min(panel.height - edge, Math.max(edge, node.y));
}

function settle(nodes: SimNode[], panel: Panel) {
  const sim = forceSimulation(nodes)
    .alpha(0.5)
    .force('x', forceX<SimNode>((node) => node.tx).strength(0.12))
    .force('y', forceY<SimNode>((node) => node.ty).strength(0.12))
    .force('collide', forceCollide<SimNode>((node) => node.r + panel.gap / 2 + 0.6).iterations(4))
    .stop();
  for (let i = 0; i < 240; i += 1) {
    sim.tick();
    for (const node of nodes) clamp(node, panel);
  }
}

export function placeNodes(nodes: SimNode[], links: SimLink[], panel: Panel) {
  if (!nodes.length) return nodes;
  shape(nodes, links, panel);
  fit(nodes, panel);
  settle(nodes, panel);
  return nodes;
}
