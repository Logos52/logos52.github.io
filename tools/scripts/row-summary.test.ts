import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rowSummary, shortDate } from '../../src/lib/row-summary.ts';

const LONG =
  'Self-talk is silent speech: learned from other people, produced on the same motor paths as spoken words, and trainable like any speech habit. ' +
  'The problem is not that harsh lines exist. The problem is that they run unheard.';

test('a written description wins, the blurb first', () => {
  assert.equal(rowSummary(' Short blurb. ', 'A description.', 'Body.'), 'Short blurb.');
  assert.equal(rowSummary(undefined, 'A description.', 'Body.'), 'A description.');
});

test('with nothing written, the row takes the opening prose and skips headings, quotes and figures', () => {
  const body = '# Title\n\n> Not yet reviewed.\n\n<figure>\n<svg viewBox="0 0 1 1"></svg>\n</figure>\n\nContext engineering is choosing what goes in.\n';
  assert.equal(rowSummary(undefined, undefined, body), 'Context engineering is choosing what goes in.');
});

test('a long opening ends on a whole sentence', () => {
  const summary = rowSummary('', '', LONG);
  assert.equal(summary.endsWith('The problem is not that harsh lines exist.'), true);
  assert.equal(summary.length <= 200, true);
});

test('wikilinks keep their words', () => {
  assert.equal(rowSummary('', '', 'See [[wiki/Dimensions/Retrieval|retrieval]] and [[Mindset]].'), 'See retrieval and Mindset.');
});

test('a date in the listing is day and month, with the year only when it differs', () => {
  assert.equal(shortDate('2026-11-23', '2026'), '23 Nov');
  assert.equal(shortDate('2026-08-03', '2026'), '3 Aug');
  assert.equal(shortDate('2025-12-30', '2026'), '30 Dec 2025');
  assert.equal(shortDate('', '2026'), '');
});

test('an opening with no sentence end in its first 200 characters leaves the row with its title alone', () => {
  assert.equal(rowSummary('', '', `${'word '.repeat(60)}end.`), '');
});
