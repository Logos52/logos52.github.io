import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAP_DIR = '.cursor/skills/verify-logos52';
const DIST = process.env.VERIFY_MAP_DIST ?? 'dist';
const SOURCE_ROOTS = ['src', 'public'];
const REPO_ROOTS = ['src/', 'public/', 'tools/', 'scripts/', 'helpers/', 'features/', '.github/', '.cursor/', 'kb-astro/'];
const ROOT_FILES = ['package.json', 'astro.config.ts', 'tsconfig.json'];
const NEGATION = /\b(no|not|never|gone|removed|deleted|without|retired)\b|n't/i;
const FILE_EXT = /\.(astro|ts|mjs|json|html|js|css|sh|yml|webp|svg)$/;

const read = (path) => readFileSync(path, 'utf8');

function mapFiles() {
  const features = readdirSync(join(MAP_DIR, 'features')).map((name) => join(MAP_DIR, 'features', name));
  return [join(MAP_DIR, 'SKILL.md'), ...features].filter((path) => path.endsWith('.md'));
}

function sentences(text) {
  return text.split('\n').flatMap((line) => line.split(/(?<=[.!?:;])\s+/));
}

function references(path) {
  const found = [];
  for (const sentence of sentences(read(path))) {
    if (NEGATION.test(sentence)) continue;
    for (const m of sentence.matchAll(/`([^`\n]+)`/g)) found.push(m[1]);
  }
  return found;
}

const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  .split('\0')
  .filter(Boolean);
const trackedSet = new Set(tracked);
const basenames = new Set(tracked.map((p) => p.split('/').pop()));

function pathExists(ref) {
  const clean = ref.replace(/^\.\//, '');
  const inMap = clean.startsWith('helpers/') || clean.startsWith('features/') ? `${MAP_DIR}/${clean}` : clean;
  if (clean.endsWith('/')) return tracked.some((p) => p.startsWith(inMap));
  return trackedSet.has(inMap);
}

const isBuiltRef = (ref) => ref.startsWith('dist/') || /^\/[\w@.\/-]+\.(js|json|html|css|webp|svg)$/.test(ref);

function builtProblem(ref) {
  if (/[\s*]/.test(ref) || !isBuiltRef(ref) || !existsSync(DIST)) return null;
  const rel = ref.startsWith('dist/') ? ref.slice('dist/'.length) : ref.slice(1);
  return existsSync(join(DIST, rel)) ? null : `${ref} is not in the built site (${DIST}/${rel})`;
}

const isRooted = (ref) => REPO_ROOTS.some((root) => ref.startsWith(root)) || ROOT_FILES.includes(ref);
const isPathRef = (ref) => FILE_EXT.test(ref) || ref.endsWith('/') || ref.endsWith('.md');
const isBareFile = (ref) => !ref.includes('/') && FILE_EXT.test(ref) && !ref.startsWith('[');
const skipped = (ref) => /[\s*]/.test(ref) || ref.startsWith('/') || ref.startsWith('dist/');

function fileProblem(ref) {
  if (skipped(ref)) return null;
  if (isRooted(ref) && isPathRef(ref)) return pathExists(ref) ? null : `file or folder ${ref} does not exist`;
  if (isBareFile(ref)) return basenames.has(ref) ? null : `no file named ${ref} exists`;
  return null;
}

function npmProblem(ref, scripts) {
  const m = /^npm run ([\w:.-]+)/.exec(ref);
  if (!m) return null;
  return scripts.has(m[1]) ? null : `npm script ${m[1]} is not in package.json`;
}

function sourceText() {
  const parts = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const abs = join(dir, entry.name);
      if (entry.isDirectory()) walk(abs);
      else if (/\.(astro|ts|mjs|js|html|json|css|md)$/.test(entry.name) && statSync(abs).size < 2_000_000) parts.push(read(abs));
    }
  };
  for (const root of SOURCE_ROOTS) if (existsSync(root)) walk(root);
  return parts.join('\n');
}

function idProblem(ref, source) {
  const m = /^[a-z0-9]*#([\w-]+)(\.[\w-]+)*$/.exec(ref);
  if (!m) return null;
  const id = m[1];
  const declared = new RegExp(`\\bid\\s*[=:]\\s*["'{]*\\s*["']?${id.replace(/[-]/g, '\\-')}\\b`);
  return declared.test(source) ? null : `id ${id} (${ref}) is not declared in src/ or public/`;
}

function findStale() {
  const scripts = new Set(Object.keys(JSON.parse(read('package.json')).scripts));
  const source = sourceText();
  const stale = [];
  for (const path of mapFiles()) {
    for (const ref of new Set(references(path))) {
      const problem = fileProblem(ref) ?? npmProblem(ref, scripts) ?? idProblem(ref, source) ?? builtProblem(ref);
      if (problem) stale.push({ path, ref, problem });
    }
  }
  return stale;
}

test('dist/ exists — build before running the map test', () => {
  assert.ok(existsSync(DIST), `${DIST}/ not found — run \`npm run build\` first`);
});

test('every file, npm script, id and built file the verify-logos52 map names still exists', () => {
  const stale = findStale();
  const lines = stale.map(({ path, ref, problem }) => `  ${path}: \`${ref}\` — ${problem}`);
  assert.equal(
    lines.length,
    0,
    `${lines.length} stale reference(s) in the verify-logos52 map. Update the map in the same PR as the site change:\n${lines.join('\n')}`,
  );
});
