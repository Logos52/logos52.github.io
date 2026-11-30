function linkColor(scene, link) {
  const hot = scene.hover && (link.source.id === scene.hover || link.target.id === scene.hover);
  if (hot) return 'rgba(26,26,26,0.75)';
  if (scene.hover) return 'rgba(26,26,26,0.06)';
  return 'rgba(26,26,26,0.28)';
}

function paintLinks(ctx, scene) {
  ctx.lineWidth = 1;
  for (const link of scene.links) {
    ctx.beginPath();
    ctx.moveTo(link.source.x ?? 0, link.source.y ?? 0);
    ctx.lineTo(link.target.x ?? 0, link.target.y ?? 0);
    ctx.strokeStyle = linkColor(scene, link);
    ctx.stroke();
  }
}

function paintDot(ctx, node, on) {
  ctx.beginPath();
  ctx.arc(node.x ?? 0, node.y ?? 0, node.r, 0, Math.PI * 2);
  ctx.fillStyle = on ? '#1a1a1a' : 'rgba(26,26,26,0.16)';
  ctx.fill();
}

function paintLabel(ctx, node) {
  const x = (node.x ?? 0) + node.r + 6;
  const y = node.y ?? 0;
  ctx.font = '13px ui-sans-serif, sans-serif';
  const width = ctx.measureText(node.title).width;
  ctx.fillStyle = '#f6f4ef';
  ctx.fillRect(x - 3, y - 11, width + 6, 16);
  ctx.fillStyle = '#1a1a1a';
  ctx.fillText(node.title, x, y + 2);
}

function paintNodes(ctx, scene) {
  for (const node of scene.nodes) paintDot(ctx, node, !scene.hover || scene.near.has(node.id));
  const hovered = scene.nodes.find((node) => node.id === scene.hover);
  if (hovered) paintLabel(ctx, hovered);
}

export function paint(scene) {
  const ctx = scene.canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, scene.canvas.width, scene.canvas.height);
  ctx.save();
  ctx.translate(scene.transform.x, scene.transform.y);
  ctx.scale(scene.transform.k, scene.transform.k);
  paintLinks(ctx, scene);
  paintNodes(ctx, scene);
  ctx.restore();
}
