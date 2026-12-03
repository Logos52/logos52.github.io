import { inflateSync } from 'node:zlib';

function chunks(buf) {
  const header = { width: 0, height: 0, type: 0 };
  const idat = [];
  for (let pos = 8; pos < buf.length; ) {
    const len = buf.readUInt32BE(pos);
    const kind = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (kind === 'IHDR') Object.assign(header, { width: data.readUInt32BE(0), height: data.readUInt32BE(4), type: data[9] });
    if (kind === 'IDAT') idat.push(data);
    pos += 12 + len;
  }
  return { ...header, raw: inflateSync(Buffer.concat(idat)) };
}

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  return pb <= pc ? b : c;
}

function predictor(filter, [a, b, c]) {
  if (filter === 1) return a;
  if (filter === 2) return b;
  if (filter === 3) return (a + b) >> 1;
  if (filter === 4) return paeth(a, b, c);
  return 0;
}

function unfilterRow(img, out, y) {
  const { bpp, stride, raw } = img;
  const filter = raw[y * (stride + 1)];
  const start = y * (stride + 1) + 1;
  for (let x = 0; x < stride; x += 1) {
    const a = x >= bpp ? out[y * stride + x - bpp] : 0;
    const b = y > 0 ? out[(y - 1) * stride + x] : 0;
    const c = x >= bpp && y > 0 ? out[(y - 1) * stride + x - bpp] : 0;
    out[y * stride + x] = (raw[start + x] + predictor(filter, [a, b, c])) & 255;
  }
}

export function decodePng(buf) {
  const parsed = chunks(buf);
  const bpp = parsed.type === 6 ? 4 : 3;
  const img = { ...parsed, bpp, stride: parsed.width * bpp };
  const data = Buffer.alloc(img.height * img.stride);
  for (let y = 0; y < img.height; y += 1) unfilterRow(img, data, y);
  return { width: img.width, height: img.height, bpp, data };
}

const samePixel = (pa, pb, i) =>
  pa.data[i * pa.bpp] === pb.data[i * pb.bpp] &&
  pa.data[i * pa.bpp + 1] === pb.data[i * pb.bpp + 1] &&
  pa.data[i * pa.bpp + 2] === pb.data[i * pb.bpp + 2];

export function differingPixels(a, b) {
  const pa = decodePng(a);
  const pb = decodePng(b);
  const size = `${pa.width}x${pa.height}`;
  if (pa.width !== pb.width || pa.height !== pb.height) return { size: `${size} vs ${pb.width}x${pb.height}`, count: null };
  let count = 0;
  for (let i = 0; i < pa.width * pa.height; i += 1) if (!samePixel(pa, pb, i)) count += 1;
  return { size, count };
}
