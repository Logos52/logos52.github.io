/* Logos52 service worker.
   Pages: asked of the network first, so a publish shows at once; the saved copy is used only when the network
   has not answered in WAIT milliseconds, or is off.
   Files under /_astro/, whose names change with their content: served from the device once saved.
   Font files: served from the device once saved, and checked with the network in the background at the same time,
   so a font file that is replaced under the same name shows from the next page on.
   Other scripts and style sheets: network first, saved copy as the fallback, so a saved page can still draw.
   The three site scripts every page needs are re-checked at the same moment as the page itself, not after it,
   so the page does not wait a second round trip for them.
   A page or script that has not changed since it was saved is not saved again.
   Every other picture, audio, video, data and anything on another site is left to the browser exactly as before.
   To switch all of this off, publish this file with ON = false: it then deletes what it saved and removes itself. */
const ON = true;
const V = 'v1';
const FILES = 'logos52-files-' + V;
const PAGES = 'logos52-pages-' + V;
const WAIT = 2000;
const MOST = { [PAGES]: 60, [FILES]: 80 };
const WITH_EVERY_PAGE = ['/site/settings.js', '/site/speed.js', '/site/menu.js'];
const started = new Map();
const kept = new Map();
let slowUntil = 0;

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const stale = keys.filter((k) => k.startsWith('logos52-') && (!ON || (k !== FILES && k !== PAGES)));
    await Promise.all(stale.map((k) => caches.delete(k)));
    const early = self.registration.navigationPreload;
    if (!ON) {
      if (early) await early.disable();
      await self.registration.unregister();
      return;
    }
    if (early) await early.enable();
    await self.clients.claim();
  })());
});

function kind(request, url) {
  if (request.method !== 'GET' || request.headers.has('range')) return 'skip';
  if (url.origin !== self.location.origin) return 'skip';
  if (request.mode === 'navigate') return 'page';
  if (url.pathname.startsWith('/_astro/')) return 'fixed';
  if (/^\/fonts\/[^/]+\.woff2$/.test(url.pathname)) return 'font';
  if (/\.(js|css)$/.test(url.pathname)) return 'file';
  return 'skip';
}

async function trim(cache, most) {
  const keys = await cache.keys();
  const old = keys.slice(0, Math.max(0, keys.length - most));
  old.forEach((k) => kept.delete(k.url));
  await Promise.all(old.map((k) => cache.delete(k)));
}

function keep(event, name, response) {
  const html = (response.headers.get('content-type') || '').includes('text/html');
  const mark = response.headers.get('etag');
  const same = mark && kept.get(event.request.url) === mark;
  if (response.ok && response.type === 'basic' && (name !== PAGES || html) && !same) {
    const copy = response.clone();
    if (kept.size > 300) kept.clear();
    event.waitUntil(caches.open(name)
      .then((cache) => cache.put(event.request, copy).then(() => {
        kept.set(event.request.url, mark);
        return trim(cache, MOST[name]);
      }))
      .catch(() => undefined));
  }
  return response;
}

function startTheRest() {
  for (const path of WITH_EVERY_PAGE) {
    const net = fetch(path);
    net.catch(() => undefined);
    started.set(path, { at: Date.now(), net });
  }
}

function ask(event, path) {
  if (event.request.mode === 'navigate') {
    startTheRest();
    if (!event.preloadResponse) return fetch(event.request);
    return event.preloadResponse.then((early) => early || fetch(event.request));
  }
  const ahead = started.get(path);
  started.delete(path);
  return ahead && Date.now() - ahead.at < 5000 ? ahead.net : fetch(event.request);
}

async function saved(event, name) {
  const cache = await caches.open(name);
  return cache.match(event.request, { ignoreSearch: name === PAGES });
}

async function fixed(event) {
  const hit = await saved(event, FILES);
  return hit || keep(event, FILES, await fetch(event.request));
}

async function font(event) {
  const hit = await saved(event, FILES);
  const net = fetch(event.request).then((response) => keep(event, FILES, response));
  if (!hit) return net;
  event.waitUntil(net.catch(() => undefined));
  return hit;
}

async function networkFirst(event, name, path) {
  const net = ask(event, path).then((response) => keep(event, name, response));
  const later = () => event.waitUntil(net.catch(() => undefined));
  if (name === FILES && Date.now() < slowUntil) {
    const quick = await saved(event, name);
    if (quick) {
      later();
      return quick;
    }
  }
  const timer = new Promise((resolve) => setTimeout(resolve, WAIT, null));
  try {
    const first = await Promise.race([net, timer]);
    if (first) return first;
    slowUntil = Date.now() + 10000;
  } catch (error) {
    slowUntil = Date.now() + 10000;
  }
  const hit = await saved(event, name);
  if (!hit) return net;
  later();
  return hit;
}

self.addEventListener('fetch', (event) => {
  if (!ON) return;
  const url = new URL(event.request.url);
  const what = kind(event.request, url);
  if (what === 'page') event.respondWith(networkFirst(event, PAGES, url.pathname));
  else if (what === 'file') event.respondWith(networkFirst(event, FILES, url.pathname));
  else if (what === 'fixed') event.respondWith(fixed(event));
  else if (what === 'font') event.respondWith(font(event));
});
