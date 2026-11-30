import { forceCenter, forceCollide, forceLink, forceManyBody, forceSimulation } from 'd3-force';
import { select } from 'd3-selection';
import { zoom, zoomIdentity } from 'd3-zoom';
import { paint } from './draw.mjs';

function textOf(status, value) {
  if (status) status.textContent = value;
}

function box(canvas) {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(1, Math.floor(rect.width || window.innerWidth));
  const height = Math.max(1, Math.floor(rect.height || window.innerHeight - 48));
  canvas.width = width;
  canvas.height = height;
  return { width, height };
}

function degreeOf(links) {
  const degree = new Map();
  for (const link of links) {
    degree.set(link.source, (degree.get(link.source) ?? 0) + 1);
    degree.set(link.target, (degree.get(link.target) ?? 0) + 1);
  }
  return degree;
}

function nodesOf(data, size) {
  const degree = degreeOf(data.links);
  const step = (Math.PI * 2) / Math.max(data.nodes.length, 1);
  const ring = Math.min(size.width, size.height) * 0.33;
  return data.nodes.map((node, index) => ({
    id: node.id,
    title: node.title,
    url: node.url,
    r: Math.min(8, 2.4 + Math.sqrt(degree.get(node.id) ?? 0)),
    x: size.width / 2 + Math.cos(index * step) * ring,
    y: size.height / 2 + Math.sin(index * step) * ring,
  }));
}

function linksOf(nodes, raw) {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const links = [];
  for (const link of raw) {
    const source = byId.get(link.source);
    const target = byId.get(link.target);
    if (source && target) links.push({ source, target });
  }
  return links;
}

function simulate(nodes, links, size) {
  const charge = forceManyBody().strength(-80);
  const center = forceCenter(size.width / 2, size.height / 2).strength(0.05);
  const link = forceLink(links).distance(42);
  const collide = forceCollide().radius((node) => node.r + 3);
  return forceSimulation(nodes).force('charge', charge).force('center', center).force('link', link).force('collide', collide);
}

function pointOf(scene, event) {
  const rect = scene.canvas.getBoundingClientRect();
  const sx = ((event.clientX - rect.left) * scene.canvas.width) / Math.max(rect.width, 1);
  const sy = ((event.clientY - rect.top) * scene.canvas.height) / Math.max(rect.height, 1);
  return { x: (sx - scene.transform.x) / scene.transform.k, y: (sy - scene.transform.y) / scene.transform.k };
}

function hitOf(scene, event) {
  const point = pointOf(scene, event);
  let found;
  let best = 18;
  for (const node of scene.nodes) {
    const dist = Math.hypot((node.x ?? 0) - point.x, (node.y ?? 0) - point.y);
    if (dist <= node.r + 6 && dist < best) {
      best = dist;
      found = node;
    }
  }
  return found;
}

function nearOf(links, id) {
  const near = new Set();
  if (!id) return near;
  near.add(id);
  for (const link of links) {
    if (link.source.id === id) near.add(link.target.id);
    if (link.target.id === id) near.add(link.source.id);
  }
  return near;
}

function bindZoom(scene, redraw) {
  const behaviour = zoom().scaleExtent([0.25, 5]).on('zoom', (event) => {
    scene.transform = event.transform;
    redraw();
  });
  select(scene.canvas).call(behaviour);
}

function hover(scene, event, redraw) {
  const hit = hitOf(scene, event);
  const id = hit ? hit.id : '';
  if (id === scene.hover) return;
  scene.hover = id;
  scene.near = nearOf(scene.links, id);
  scene.canvas.style.cursor = id ? 'pointer' : 'grab';
  redraw();
}

function clearHover(scene, redraw) {
  if (!scene.hover) return;
  scene.hover = '';
  scene.near = new Set();
  scene.canvas.style.cursor = 'grab';
  redraw();
}

function openHit(scene, event) {
  const hit = hitOf(scene, event);
  if (hit) window.location.assign(hit.url);
}

function bindPointer(scene, redraw) {
  scene.canvas.addEventListener('mousemove', (event) => hover(scene, event, redraw));
  scene.canvas.addEventListener('mouseleave', () => clearHover(scene, redraw));
  scene.canvas.addEventListener('click', (event) => openHit(scene, event));
}

function watchSize(scene, sim, redraw) {
  const observer = new ResizeObserver(() => {
    const size = box(scene.canvas);
    sim.force('center', forceCenter(size.width / 2, size.height / 2).strength(0.05));
    redraw();
  });
  observer.observe(scene.canvas);
}

function sceneOf(canvas, nodes, links) {
  return { canvas, nodes, links, transform: zoomIdentity, hover: '', near: new Set() };
}

function start(canvas, data) {
  const size = box(canvas);
  const nodes = nodesOf(data, size);
  const links = linksOf(nodes, data.links);
  const sim = simulate(nodes, links, size);
  const scene = sceneOf(canvas, nodes, links);
  const redraw = () => paint(scene);
  sim.on('tick', redraw);
  bindZoom(scene, redraw);
  bindPointer(scene, redraw);
  watchSize(scene, sim, redraw);
  redraw();
}

function graphFrom(value) {
  const nodes = Array.isArray(value?.nodes) ? value.nodes : [];
  const links = Array.isArray(value?.links) ? value.links : [];
  return { nodes, links };
}

export function mountOrganicGraph(canvas) {
  const status = document.querySelector('#organic-graph-count');
  fetch('/organic-graph.json')
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
    .then((value) => {
      const data = graphFrom(value);
      textOf(status, `${data.nodes.length} notes, ${data.links.length} links`);
      start(canvas, data);
    })
    .catch(() => textOf(status, 'Graph data unavailable.'));
}
