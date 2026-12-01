import type { Panel } from './panel';

const CHAR = 7.2;
const LINE = 14;
const SHIFTS = [0, -24, 24, -48, 48, -72, 72];

export function dot(x: number, y: number, r: number) {
  return { x, y, r };
}

type Dot = ReturnType<typeof dot>;

function rect(left: number, top: number, width: number) {
  return { left, top, width, height: LINE };
}

type Rect = ReturnType<typeof rect>;

export function wrapName(name: string, limit: number) {
  if (name.length <= limit) return [name];
  const mid = name.length / 2;
  const spaces = [...name.matchAll(/ /g)].map((match) => match.index ?? 0);
  const cut = spaces.sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid))[0];
  if (cut === undefined) return [name];
  return [name.slice(0, cut), name.slice(cut + 1)];
}

function boxOf(lines: string[], panel: Panel) {
  const width = Math.max(...lines.map((line) => line.length)) * CHAR + 4;
  const box = rect(0, 0, Math.min(width, panel.width - 8));
  box.height = lines.length * LINE;
  return box;
}

function spots(dots: Dot[], box: Rect) {
  const xs = dots.map((item) => item.x);
  const ys = dots.map((item) => item.y);
  const left = Math.min(...xs);
  const right = Math.max(...xs);
  const cx = xs.reduce((sum, x) => sum + x, 0) / xs.length - box.width / 2;
  const cy = ys.reduce((sum, y) => sum + y, 0) / ys.length - box.height / 2;
  const above = Math.min(...ys) - 8 - box.height;
  const below = Math.max(...ys) + 9;
  return SHIFTS.flatMap((shift) => [
    [cx + shift, above],
    [cx + shift, below],
    [right + 10, cy + shift],
    [left - 10 - box.width, cy + shift],
  ]);
}

function inside(box: Rect, panel: Panel) {
  if (box.left < 4 || box.top < 4) return false;
  return box.left + box.width <= panel.width - 4 && box.top + box.height <= panel.height - 4;
}

function hitsDot(box: Rect, item: Dot) {
  const nx = Math.max(box.left, Math.min(item.x, box.left + box.width));
  const ny = Math.max(box.top, Math.min(item.y, box.top + box.height));
  return Math.hypot(item.x - nx, item.y - ny) < item.r + 2;
}

function hitsBox(a: Rect, b: Rect) {
  if (a.left + a.width + 4 < b.left || b.left + b.width + 4 < a.left) return false;
  return !(a.top + a.height + 3 < b.top || b.top + b.height + 3 < a.top);
}

function slide(box: Rect, panel: Panel) {
  box.left = Math.min(panel.width - 4 - box.width, Math.max(4, box.left));
  return box;
}

function fits(box: Rect, taken: Rect[], all: Dot[]) {
  return !taken.some((other) => hitsBox(box, other)) && !all.some((item) => hitsDot(box, item));
}

function gapTo(box: Rect, item: Dot) {
  const nx = Math.max(box.left, Math.min(item.x, box.left + box.width));
  const ny = Math.max(box.top, Math.min(item.y, box.top + box.height));
  return Math.hypot(item.x - nx, item.y - ny);
}

function nearestIsOwn(box: Rect, own: Dot[], all: Dot[]) {
  const mine = Math.min(...own.map((item) => gapTo(box, item)));
  const any = Math.min(...all.map((item) => gapTo(box, item)));
  return mine <= any + 0.5;
}

function chooseBox(own: Dot[], taken: Rect[], scene: [Dot[], Panel, string[]]) {
  const [all, panel, lines] = scene;
  const base = boxOf(lines, panel);
  for (const [left, top] of spots(own, base)) {
    const box = slide({ ...base, left: left ?? 0, top: top ?? 0 }, panel);
    if (inside(box, panel) && fits(box, taken, all) && nearestIsOwn(box, own, all)) return box;
  }
  return undefined;
}

function labelOf(lines: string[], box: Rect) {
  const round = (value: number) => Math.round(value * 10) / 10;
  return { lines, x: round(box.left + box.width / 2), y: round(box.top + 10.5), step: LINE };
}

export function placeLabels(groups: [string, Dot[]][], all: Dot[], panel: Panel) {
  const taken: Rect[] = [];
  const placed: ReturnType<typeof labelOf>[] = [];
  for (const [name, own] of groups) {
    const lines = wrapName(name, panel.wrap);
    const box = own.length ? chooseBox(own, taken, [all, panel, lines]) : undefined;
    if (!box) continue;
    taken.push(box);
    placed.push(labelOf(lines, box));
  }
  return placed;
}
