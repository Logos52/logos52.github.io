import assert from 'node:assert/strict';
import { test } from 'node:test';
import { layoutLinked, lineOpacity } from '../../src/linked-graph/linked-graph.ts';
import { wrapName } from '../../src/linked-graph/labels.ts';
import { homePanel, narrowPanel, widePanel } from '../../src/linked-graph/panel.ts';
import { keepCount } from '../../src/linked-graph/thin.ts';

function graphOf(slugs: string[], pairs: [string, string][]) {
  return {
    nodes: slugs.map((slug) => ({ slug, title: slug.split('/').pop() ?? slug, domain: 'gen' as const, type: '' })),
    edges: pairs.map(([source, target]) => ({ source, target })),
  };
}

function clique(prefix: string, size: number) {
  const slugs = Array.from({ length: size }, (_, i) => `${prefix}/P${i}`);
  const pairs: [string, string][] = [];
  slugs.forEach((a, i) => slugs.slice(i + 1).forEach((b) => pairs.push([a, b])));
  return { slugs, pairs };
}

function twoCliques(left: string, right: string) {
  const a = clique(left, 5);
  const b = clique(right, 5);
  return graphOf([...a.slugs, ...b.slugs, 'wiki/Alone/Solo'], [...a.pairs, ...b.pairs, [`${left}/P0`, `${right}/P0`]]);
}

function bigWiki() {
  const slugs: string[] = [];
  const pairs: [string, string][] = [];
  for (let c = 0; c < 8; c += 1) {
    for (let i = 0; i < 45; i += 1) slugs.push(`wiki/Section-${c}/Page-${i}`);
  }
  for (let c = 0; c < 8; c += 1) {
    for (let i = 0; i < 45; i += 1) {
      for (const step of [1, 3, 7]) pairs.push([`wiki/Section-${c}/Page-${i}`, `wiki/Section-${c}/Page-${(i + step) % 45}`]);
      if (i % 9 === 0) pairs.push([`wiki/Section-${c}/Page-${i}`, `wiki/Section-${(c + 1) % 8}/Page-${i + 1}`]);
    }
  }
  return graphOf(slugs, pairs);
}

function overlaps(a: { left: number; right: number; top: number; bottom: number }, b: typeof a) {
  return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
}

function labelBoxes(graph: ReturnType<typeof layoutLinked>) {
  return graph.labels.map((label) => {
    const half = (Math.max(...label.lines.map((line) => line.length)) * 7.2) / 2;
    return { left: label.x - half, right: label.x + half, top: label.y - 10, bottom: label.y + 4 + (label.lines.length - 1) * label.step };
  });
}

function assertClean(graph: ReturnType<typeof layoutLinked>) {
  for (const [i, a] of graph.dots.entries()) {
    assert.ok(a.x - a.r >= 0 && a.x + a.r <= graph.width, `${a.slug} leaves the panel sideways`);
    assert.ok(a.y - a.r >= 0 && a.y + a.r <= graph.height, `${a.slug} leaves the panel vertically`);
    for (const b of graph.dots.slice(i + 1)) {
      assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > a.r + b.r, `${a.slug} touches ${b.slug}`);
    }
  }
  const boxes = labelBoxes(graph);
  boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => assert.ok(!overlaps(a, b), 'two group names overlap')));
}

test('a page with d links keeps the ceiling of d to the power 0.7', () => {
  assert.deepEqual([1, 2, 3, 4, 17].map(keepCount), [1, 2, 3, 3, 8]);
});

test('a line both ends give up is cut, and a line either end keeps is drawn', () => {
  const graph = graphOf(
    ['wiki/S/H1', 'wiki/S/H2', 'wiki/S/X', 'wiki/S/Y', 'wiki/S/a', 'wiki/S/b'],
    [['wiki/S/H1', 'wiki/S/H2'], ['wiki/S/H1', 'wiki/S/X'], ['wiki/S/H1', 'wiki/S/Y'], ['wiki/S/H1', 'wiki/S/a'], ['wiki/S/H2', 'wiki/S/X'], ['wiki/S/H2', 'wiki/S/Y'], ['wiki/S/H2', 'wiki/S/b']],
  );
  const laid = layoutLinked(graph, widePanel());
  const cut = laid.lines.filter((line) => line.cut).map((line) => [laid.dots[line.a]?.title, laid.dots[line.b]?.title]);
  assert.deepEqual(cut, [['H1', 'H2']]);
});

test('linked groups come from the links and take their folder names', () => {
  const laid = layoutLinked(twoCliques('wiki/Alpha', 'wiki/Beta'), widePanel());
  assert.equal(laid.groups, 2);
  const colour = (slug: string) => laid.dots.find((dot) => dot.slug === slug)?.color;
  assert.equal(colour('wiki/Alpha/P3'), 'oklch(0.66 0.13 235)');
  assert.equal(colour('wiki/Beta/P3'), 'oklch(0.66 0.13 150)');
  assert.equal(colour('wiki/Alone/Solo'), '#9a9a9a');
  assert.deepEqual(laid.labels.map((label) => label.lines.join(' ')).sort(), ['Alpha', 'Beta']);
});

test('a second group from a taken folder is named after its subfolder', () => {
  const laid = layoutLinked(twoCliques('wiki/Systems/Logs', 'wiki/Systems/Tools'), widePanel());
  assert.deepEqual(laid.labels.map((label) => label.lines.join(' ')).sort(), ['Systems', 'Tools']);
});

test('the home panel keeps the 44 most linked pages and draws no names', () => {
  const laid = layoutLinked(bigWiki(), homePanel());
  assert.equal(laid.dots.length, 44);
  assert.equal(laid.labels.length, 0);
});

test('long names wrap on the phone panel at the space nearest the middle', () => {
  assert.deepEqual(wrapName('Working with Agents', 16), ['Working', 'with Agents']);
  assert.deepEqual(wrapName('Worldviews & the Political Order', 16), ['Worldviews & the', 'Political Order']);
  assert.deepEqual(wrapName('Story Craft', 16), ['Story Craft']);
});

test('line strength falls as the figure carries more line', () => {
  assert.equal(lineOpacity(301), 0.223);
  assert.ok(lineOpacity(1145) < lineOpacity(301));
  assert.equal(lineOpacity(10), 0.24);
});

test('a 360-page wiki stays inside both panels with no dots touching', () => {
  const graph = bigWiki();
  for (const panel of [widePanel(), narrowPanel()]) assertClean(layoutLinked(graph, panel));
});

test('the same notes give the same drawing', () => {
  const graph = bigWiki();
  assert.deepEqual(layoutLinked(graph, widePanel()), layoutLinked(graph, widePanel()));
});
