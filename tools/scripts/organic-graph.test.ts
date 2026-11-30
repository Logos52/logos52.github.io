import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { includeInSitemap } from '../../src/organic-graph/integration.ts';
import { organicGraphEnabled } from '../../src/organic-graph/flag.ts';
import { organicGraph, sourcesFromDir } from '../../src/organic-graph/graph.ts';

const PUBLIC = `---
title: Public
---

See [[Draft Page|Draft alias]] and [[Hidden Page]] and [[Clinic transcript name]].
`;

const DRAFT = `---
title: Draft Page
draft: true
---

Secret draft body.
`;

const HIDDEN = `---
title: Hidden Page
hidden: true
---

Secret hidden body.
`;

const PRIVATE = `---
title: Clinic transcript name
---

Private ICS corpus line.
`;

test('the organic graph flag is off unless ORGANIC_GRAPH is 1 or true', () => {
  assert.equal(organicGraphEnabled({}), false);
  assert.equal(organicGraphEnabled({ ORGANIC_GRAPH: '0' }), false);
  assert.equal(organicGraphEnabled({ ORGANIC_GRAPH: 'false' }), false);
  assert.equal(organicGraphEnabled({ ORGANIC_GRAPH: '1' }), true);
  assert.equal(organicGraphEnabled({ ORGANIC_GRAPH: 'true' }), true);
});

const MIXED = [
  { path: 'wiki/Public.md', text: PUBLIC },
  { path: 'wiki/Draft Page.md', text: DRAFT },
  { path: 'wiki/Hidden Page.md', text: HIDDEN },
  { path: 'wiki/Unlisted.md', text: '---\ntitle: Unlisted Page\nunlisted: true\n---\n\nUnlisted body.\n' },
  { path: 'wiki/Off.md', text: '---\ntitle: Publish Off\npublish: false\n---\n\nOff body.\n' },
  { path: 'private/ICS/Secret.md', text: PRIVATE },
  { path: 'raw/private/ICS/Clinic.md', text: '---\ntitle: Live Clinic\n---\n\nTranscript line.\n' },
];

const SECRETS = [
  'Draft Page',
  'Draft alias',
  'Hidden Page',
  'Unlisted Page',
  'Publish Off',
  'Clinic transcript name',
  'Live Clinic',
  'Secret draft',
  'Private ICS',
  'Transcript line',
];

test('draft, hidden, and private pages are not nodes and their text is not a label', () => {
  const graph = organicGraph(MIXED);
  const blob = JSON.stringify(graph);
  assert.deepEqual(graph.nodes.map((node) => node.id), ['wiki/Public']);
  assert.equal(graph.links.length, 0);
  for (const secret of SECRETS) assert.equal(blob.includes(secret), false, secret);
});

test('a temp fixture note raises the node count by one and removal restores it', () => {
  const root = mkdtempSync(join(tmpdir(), 'organic-graph-'));
  const wiki = join(root, 'wiki');
  mkdirSync(wiki);
  writeFileSync(join(wiki, 'Alpha.md'), '---\ntitle: Alpha\n---\n\nHello.\n');
  const before = organicGraph(sourcesFromDir(root)).nodes.length;
  const fixture = join(wiki, 'Temp Fixture.md');
  try {
    writeFileSync(fixture, '---\ntitle: Temp Fixture\n---\n\nSee [[Alpha]].\n');
    const during = organicGraph(sourcesFromDir(root));
    assert.equal(during.nodes.length, before + 1);
    assert.equal(during.nodes.some((node) => node.title === 'Temp Fixture'), true);
    assert.equal(during.links.length, 1);
    rmSync(fixture);
    const after = organicGraph(sourcesFromDir(root));
    assert.equal(after.nodes.length, before);
    assert.equal(after.nodes.some((node) => node.title === 'Temp Fixture'), false);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('an internal markdown link is an edge and an external link is not', () => {
  const graph = organicGraph([
    { path: 'wiki/A.md', text: '---\ntitle: A\n---\n\nSee [B](/wiki/B/) and [web](https://example.com).\n' },
    { path: 'wiki/B.md', text: '---\ntitle: B\n---\n\nBack to [A](./A.md).\n' },
  ]);
  assert.equal(graph.nodes.length, 2);
  assert.deepEqual(graph.links, [
    { source: 'wiki/A', target: 'wiki/B' },
    { source: 'wiki/B', target: 'wiki/A' },
  ]);
});

test('the sitemap keeps ordinary pages and drops the organic graph', () => {
  assert.equal(includeInSitemap('https://logos52.github.io/explainers/'), true);
  assert.equal(includeInSitemap('https://logos52.github.io/wiki/Foo/'), true);
  assert.equal(includeInSitemap('https://logos52.github.io/'), true);
  assert.equal(includeInSitemap('https://logos52.github.io/organic-graph/'), false);
  assert.equal(includeInSitemap('https://logos52.github.io/organic-graph'), false);
  assert.equal(includeInSitemap('https://logos52.github.io/organic-graph.json'), false);
});
