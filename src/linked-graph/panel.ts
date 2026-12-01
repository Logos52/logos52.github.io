function panel(width: number, height: number, gap: number) {
  return { width, height, gap, pad: 12, top: 34, bottom: 30, wrap: 48, labels: true, limit: 0 };
}

export type Panel = ReturnType<typeof panel>;

export function widePanel() {
  return panel(960, 389, 3);
}

export function narrowPanel() {
  return { ...panel(326, 540, 1.6), pad: 8, top: 30, bottom: 34, wrap: 16 };
}

export function homePanel() {
  return { ...panel(414, 124, 1.2), pad: 8, top: 8, bottom: 8, labels: false, limit: 44 };
}
