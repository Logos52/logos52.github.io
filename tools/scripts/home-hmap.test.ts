import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import matter from 'gray-matter';
import { requireHomeMap } from '../../src/lib/home-hmap.ts';
import { isIgnored } from '../../src/lib/ignore-patterns.mjs';
import { deriveTitle } from '../../src/lib/note.ts';
import { slugifyFilePath } from '../../src/lib/slug.ts';

function walk(dir: string, out: string[] = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else if (name.endsWith('.md')) out.push(path);
  }
  return out;
}

function wikiNotes() {
  const notes = [];
  for (const file of walk('wiki')) {
    if (isIgnored(file)) continue;
    const raw = readFileSync(file, 'utf8');
    let data: { title?: unknown; draft?: boolean };
    let content: string;
    try {
      ({ data, content } = matter(raw));
    } catch {
      continue;
    }
    if (data.draft === true) continue;
    const slug = slugifyFilePath(file);
    notes.push({ slug, title: deriveTitle(data, slug, content), body: content });
  }
  return notes;
}

test('every home-map title still names one wiki page', () => {
  const map = requireHomeMap(wikiNotes());
  assert.equal(map.missing.length, 0);
  assert.equal(map.nodes.length, 44);
});
