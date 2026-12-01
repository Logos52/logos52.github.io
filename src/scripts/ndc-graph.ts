function nearMap(svg: SVGSVGElement) {
  const near = new Map<string, [string, Element][]>();
  for (const path of svg.querySelectorAll('.lk path')) {
    const a = path.getAttribute('data-a') ?? '';
    const b = path.getAttribute('data-b') ?? '';
    near.set(a, [...(near.get(a) ?? []), [b, path]]);
    near.set(b, [...(near.get(b) ?? []), [a, path]]);
  }
  return near;
}

function indexMap(svg: SVGSVGElement) {
  return new Map([...svg.querySelectorAll('a.node')].map((node) => [node.getAttribute('data-i') ?? '', node]));
}

function partsOf(svg: SVGSVGElement) {
  const tip = svg.querySelector('[data-tip]');
  const box = tip?.querySelector('rect');
  const txt = tip?.querySelector('text');
  if (!(tip instanceof SVGGElement) || !(box instanceof SVGRectElement) || !(txt instanceof SVGTextElement)) return undefined;
  return { svg, tip, box, txt, width: svg.viewBox.baseVal.width || 414, near: nearMap(svg), byIndex: indexMap(svg) };
}

type Parts = NonNullable<ReturnType<typeof partsOf>>;

function hide(parts: Parts) {
  parts.tip.setAttribute('visibility', 'hidden');
  parts.svg.classList.remove('is-on');
  for (const lit of parts.svg.querySelectorAll('.on')) lit.classList.remove('on');
}

function placeTip(parts: Parts, node: Element) {
  parts.txt.textContent = node.getAttribute('data-title') ?? '';
  const w = parts.txt.getComputedTextLength() + 10;
  const x = Number(node.getAttribute('data-x'));
  const y = Number(node.getAttribute('data-y'));
  const tx = Math.min(parts.width - w - 4, Math.max(4, x - w / 2));
  const ty = y < 44 ? y + 12 : y - 32;
  parts.box.setAttribute('width', String(w));
  parts.txt.setAttribute('x', '5');
  parts.tip.setAttribute('transform', `translate(${tx} ${ty})`);
  parts.tip.setAttribute('visibility', 'visible');
}

function show(parts: Parts, node: Element) {
  hide(parts);
  placeTip(parts, node);
  parts.svg.classList.add('is-on');
  node.classList.add('on');
  for (const [other, path] of parts.near.get(node.getAttribute('data-i') ?? '') ?? []) {
    parts.byIndex.get(other)?.classList.add('on');
    path.classList.add('on');
  }
}

function leave(parts: Parts, node: Element) {
  const active = document.activeElement;
  if (active === node) return;
  hide(parts);
  if (active instanceof Element && active.classList.contains('node') && parts.svg.contains(active)) show(parts, active);
}

function wire(parts: Parts, node: Element) {
  node.addEventListener('mouseenter', () => show(parts, node));
  node.addEventListener('focus', () => show(parts, node));
  node.addEventListener('mouseleave', () => leave(parts, node));
  node.addEventListener('blur', () => hide(parts));
  node.addEventListener('click', (event) => {
    if (node.getAttribute('href') === '#') event.preventDefault();
  });
}

export function bindTips() {
  for (const svg of document.querySelectorAll('svg.diagram')) {
    const parts = svg instanceof SVGSVGElement ? partsOf(svg) : undefined;
    if (!parts) continue;
    for (const node of svg.querySelectorAll('a.node')) wire(parts, node);
  }
}
