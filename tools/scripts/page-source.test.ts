import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sourceLinks, sourceOf } from '../../src/lib/page-source.ts';

const REPO = 'https://github.com/Logos52/logos52.github.io';
const NOTE = 'wiki/Working with Agents/Give an agent a task without micromanaging it.md';
const NOTE_PATH = 'wiki/Working%20with%20Agents/Give%20an%20agent%20a%20task%20without%20micromanaging%20it.md';
const NOTE_TITLE = 'Give an agent a task without micromanaging it — Logos52';
const NOTE_ISSUE =
  'title=Give%20an%20agent%20a%20task%20without%20micromanaging%20it%3A%20' +
  '&body=Page%3A%20wiki%2FWorking%20with%20Agents%2FGive%20an%20agent%20a%20task%20without%20micromanaging%20it.md' +
  '%0A%0AWhat%20is%20wrong%3A%0A';

test('a note names its own file in the vault', () => {
  assert.equal(sourceOf('src/content/notes/' + NOTE), NOTE);
  assert.equal(sourceOf('index.md'), 'index.md');
  assert.equal(sourceOf(undefined), '');
});

test('a note links to its file and to its history', () => {
  const links = sourceLinks(NOTE_TITLE, NOTE);
  assert.equal(links.page, REPO + '/blob/main/' + NOTE_PATH);
  assert.equal(links.history, REPO + '/commits/main/' + NOTE_PATH);
});

test('a listing links to its folder', () => {
  const links = sourceLinks('Explainers — Logos52', 'wiki');
  assert.equal(links.page, REPO + '/tree/main/wiki');
  assert.equal(links.history, REPO + '/commits/main/wiki');
});

test('an error report names the file, or the page when there is no file', () => {
  assert.equal(sourceLinks(NOTE_TITLE, NOTE).issue, REPO + '/issues/new?' + NOTE_ISSUE);
  assert.equal(
    sourceLinks('Search — Logos52', '').issue,
    REPO + '/issues/new?title=Search%3A%20&body=Page%3A%20Search%0A%0AWhat%20is%20wrong%3A%0A',
  );
});
