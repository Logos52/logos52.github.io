export const isRedirect = (html) => /http-equiv=["']?refresh/i.test(html);

async function text(url) {
  const res = await fetch(url);
  return res.ok ? res.text() : '';
}

export async function firstReal(base, section) {
  const map = await text(`${base}/sitemap-0.xml`);
  const paths = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => new URL(m[1]).pathname)
    .filter((path) => path.startsWith(section) && path !== section);
  for (const path of paths.slice(0, 40)) {
    if (!isRedirect(await text(base + path))) return path;
  }
  return null;
}

export async function firstLink(base, from, prefix) {
  const html = await text(base + from);
  const paths = [...html.matchAll(/href="([^"#?]+)"/g)]
    .map((m) => new URL(m[1], base + from).pathname)
    .filter((path) => path.startsWith(prefix) && path !== prefix);
  for (const path of paths) {
    if (!isRedirect(await text(base + path))) return path;
  }
  return null;
}

export async function headersOf(base, urls) {
  const out = {};
  for (const url of urls) {
    const res = await fetch(url, { method: 'HEAD' });
    out[url.replace(base, '')] = {
      status: res.status,
      etag: res.headers.get('etag'),
      lastModified: res.headers.get('last-modified'),
      cacheControl: res.headers.get('cache-control'),
      contentEncoding: res.headers.get('content-encoding'),
    };
  }
  return out;
}
