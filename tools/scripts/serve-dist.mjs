import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.xml': 'application/xml', '.txt': 'text/plain',
  '.wav': 'audio/wav', '.mp3': 'audio/mpeg',
};

function fileFor(root, url) {
  const path = decodeURIComponent(new URL(url, 'http://local').pathname);
  const file = join(root, path);
  if (!file.startsWith(root)) return null;
  if (existsSync(file) && statSync(file).isDirectory()) return join(file, 'index.html');
  if (!existsSync(file) && existsSync(`${file}.html`)) return `${file}.html`;
  return file;
}

function answer(root, req, res) {
  const file = fileFor(root, req.url);
  if (file && existsSync(file)) {
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(readFileSync(file));
    return;
  }
  const notFound = join(root, '404.html');
  res.writeHead(404, { 'content-type': TYPES['.html'] });
  res.end(existsSync(notFound) ? readFileSync(notFound) : '');
}

export function serveDist(root) {
  const server = createServer((req, res) => answer(root, req, res));
  return new Promise((ok) => {
    server.listen(0, '127.0.0.1', () => ok({ server, base: 'http://127.0.0.1:' + server.address().port }));
  });
}
