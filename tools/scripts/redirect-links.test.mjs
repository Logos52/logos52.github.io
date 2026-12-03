import assert from 'node:assert/strict';
import { test } from 'node:test';
import { finalTarget, resolveLink, rewriteHtml } from '../../src/redirects/redirect-links.mjs';

const redirects = new Map([
  ['/notes', '/explainers/'],
  ['/old', '/middle/'],
  ['/middle', '/final/'],
  ['/away', 'https://example.com/x'],
]);

test('a link to a redirect page points at its final address', () => {
  const { html, count } = rewriteHtml('<p><a class="x" href="/notes/">Notes</a></p>', '/', redirects);
  assert.equal(html, '<p><a class="x" href="/explainers/">Notes</a></p>');
  assert.equal(count, 1);
});

test('the address keeps its query and fragment, and a chain of redirects is followed', () => {
  assert.equal(resolveLink('/old?a=1#part', '/', redirects), '/final/?a=1#part');
  assert.equal(finalTarget(redirects, '/old/'), '/final/');
});

test('relative and full-site addresses are resolved; a full-site address stays full', () => {
  assert.equal(resolveLink('../../notes', '/journal/entry/', redirects), '/explainers/');
  assert.equal(resolveLink('https://logos52.github.io/notes/', '/', redirects), 'https://logos52.github.io/explainers/');
});

test('other links are left as they are', () => {
  const page = '<a href="/explainers/">a</a><a href="https://example.com/notes/">b</a><a href="#notes">c</a><a href="mailto:x@y">d</a>';
  assert.deepEqual(rewriteHtml(page, '/', redirects), { html: page, count: 0 });
});

test('a redirect to another site is followed to that site', () => {
  assert.equal(resolveLink('/away/', '/', redirects), 'https://example.com/x');
});
