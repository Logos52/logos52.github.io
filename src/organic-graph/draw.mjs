function attr(el, name, fallback) {
  if (!el) return fallback;
  const value = el.getAttribute(name);
  if (value == null || value === '') return fallback;
  return value;
}

function num(el, name, fallback) {
  const value = Number(attr(el, name, ''));
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function fontOf(text) {
  const fallback = '450 11px "Monaspace Neon", ui-monospace, monospace';
  if (!text) return fallback;
  const style = getComputedStyle(text);
  if (!style.fontFamily.includes('Monaspace')) return fallback;
  return `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
}

function sampleOf(svg) {
  return {
    link: svg?.querySelector('g[stroke]'),
    wash: svg?.querySelector('rect'),
    dot: svg?.querySelector('pattern circle'),
  };
}

function tipOf(svg) {
  return {
    rect: svg?.querySelector('[data-tip] rect'),
    text: svg?.querySelector('[data-tip] text'),
  };
}

function dimOf(el) {
  if (!el) return 0.15;
  const value = Number(getComputedStyle(el).opacity);
  if (!value) return 0.15;
  return value;
}

function lookOf(parts) {
  return {
    bg: parts.bg,
    wash: attr(parts.sample.wash, 'fill', 'rgba(26,26,26,0.035)'),
    dot: attr(parts.sample.dot, 'fill', '#cfcfcf'),
    dotR: num(parts.sample.dot, 'r', 0.9),
    link: attr(parts.sample.link, 'stroke', '#1a1a1a'),
    linkOpacity: num(parts.sample.link, 'stroke-opacity', 0.22),
    linkWidth: num(parts.sample.link, 'stroke-width', 0.7),
    tip: attr(parts.tip.rect, 'fill', '#1a1a1a'),
    tipText: attr(parts.tip.text, 'fill', '#f9f9f9'),
    font: fontOf(parts.tip.text),
    dim: parts.dim,
  };
}

export function readLook() {
  const svg = document.querySelector('#flat-sample svg');
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  return lookOf({
    sample: sampleOf(svg),
    tip: tipOf(svg),
    bg: bg || '#f6f6f5',
    dim: dimOf(document.querySelector('#flat-dim')),
  });
}

function hexAlpha(hex, alpha) {
  const n = String(hex).replace('#', '');
  if (n.length !== 6) return hex;
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function linkPaint(scene, link) {
  const hot = !scene.hover || link.source.id === scene.hover || link.target.id === scene.hover;
  const alpha = hot ? scene.look.linkOpacity : scene.look.linkOpacity * scene.look.dim;
  return hexAlpha(scene.look.link, alpha);
}

function paintDots(ctx, scene) {
  ctx.fillStyle = scene.look.dot;
  const r = scene.look.dotR;
  for (let y = 8; y < scene.canvas.height; y += 16) {
    for (let x = 8; x < scene.canvas.width; x += 16) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function paintPaper(ctx, scene) {
  const { width, height } = scene.canvas;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = scene.look.bg;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = scene.look.wash;
  ctx.fillRect(0, 0, width, height);
  paintDots(ctx, scene);
}

function paintLinks(ctx, scene) {
  ctx.lineWidth = scene.look.linkWidth;
  ctx.lineCap = 'round';
  for (const link of scene.links) {
    ctx.beginPath();
    ctx.moveTo(link.source.x ?? 0, link.source.y ?? 0);
    ctx.lineTo(link.target.x ?? 0, link.target.y ?? 0);
    ctx.strokeStyle = linkPaint(scene, link);
    ctx.stroke();
  }
}

function nodeAlpha(scene, node) {
  if (!scene.hover || scene.near.has(node.id)) return 1;
  return scene.look.dim;
}

function paintDot(ctx, node, alpha) {
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(node.x ?? 0, node.y ?? 0, node.r || 2.4, 0, Math.PI * 2);
  ctx.fillStyle = node.color || '#9a9a9a';
  ctx.fill();
  ctx.globalAlpha = 1;
}

function tipPath(ctx, box) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(box.x, box.y, box.width, 16, 2);
  else ctx.rect(box.x, box.y, box.width, 16);
}

function paintTip(ctx, scene, node) {
  ctx.font = scene.look.font;
  const width = ctx.measureText(node.title).width + 12;
  const x = (node.x ?? 0) + (node.r || 2.4) + 6;
  const y = (node.y ?? 0) - 20;
  tipPath(ctx, { x, y, width });
  ctx.fillStyle = scene.look.tip;
  ctx.fill();
  ctx.fillStyle = scene.look.tipText;
  ctx.fillText(node.title, x + 6, y + 11.5);
}

function paintNodes(ctx, scene) {
  for (const node of scene.nodes) paintDot(ctx, node, nodeAlpha(scene, node));
  const hovered = scene.nodes.find((node) => node.id === scene.hover);
  if (hovered) paintTip(ctx, scene, hovered);
}

export function paint(scene) {
  const ctx = scene.canvas.getContext('2d');
  if (!ctx) return;
  paintPaper(ctx, scene);
  ctx.save();
  ctx.translate(scene.transform.x, scene.transform.y);
  ctx.scale(scene.transform.k, scene.transform.k);
  paintLinks(ctx, scene);
  paintNodes(ctx, scene);
  ctx.restore();
}
