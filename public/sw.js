/* Logos52 service worker: switched off on 2026-12-04, because measured side by side it made a repeat visit
   within seconds slower than the browser cache alone. Nothing registers it any more. A reader whose browser still
   holds an earlier version gets this one at the next page view: it deletes what the earlier version saved and
   removes itself. */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('logos52-')).map((k) => caches.delete(k)));
    await self.registration.unregister();
  })());
});
