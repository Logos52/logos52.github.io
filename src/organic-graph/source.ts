import { isIgnored } from '../lib/ignore-patterns.mjs';
import { deriveTitle } from '../lib/note';
import { slugifyFilePath, slugToUrl } from '../lib/slug';

const DRAFT = /(^|\n)draft:\s*(true|"true"|'true')\s*(\n|$)/i;
const HIDDEN = /(^|\n)hidden:\s*(true|"true"|'true')\s*(\n|$)/i;
const UNLISTED = /(^|\n)unlisted:\s*(true|"true"|'true')\s*(\n|$)/i;
const UNPUBLISHED = /(^|\n)publish:\s*(false|"false"|'false')\s*(\n|$)/i;

export function sourceOf(path: string, text: string) {
  return { path, text };
}

function frontBlock(text: string) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return '';
  return match[1];
}

export function bodyOf(text: string) {
  const match = text.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
  if (!match) return text;
  return text.slice(match[0].length);
}

function hiddenFront(raw: string) {
  if (DRAFT.test(raw) || HIDDEN.test(raw)) return true;
  if (UNLISTED.test(raw) || UNPUBLISHED.test(raw)) return true;
  return false;
}

export function isPublicSource(source: ReturnType<typeof sourceOf>) {
  if (isIgnored(source.path)) return false;
  return !hiddenFront(frontBlock(source.text));
}

function unquote(value: string) {
  if (value.length < 2) return value;
  const open = value[0];
  const close = value[value.length - 1];
  if (open === '"' && close === '"') return value.slice(1, -1);
  if (open === "'" && close === "'") return value.slice(1, -1);
  return value;
}

function titled(raw: string) {
  const line = raw.split('\n').find((row) => row.startsWith('title:'));
  if (!line) return '';
  return unquote(line.slice('title:'.length).trim());
}

function titleOf(source: ReturnType<typeof sourceOf>, id: string) {
  return deriveTitle({ title: titled(frontBlock(source.text)) }, id, bodyOf(source.text));
}

export function nodeOf(source: ReturnType<typeof sourceOf>) {
  const id = slugifyFilePath(source.path);
  return { id, title: titleOf(source, id), url: slugToUrl(id) };
}
