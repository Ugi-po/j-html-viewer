/* 내 HTML 뷰어 v1.1.1 — offline shell service worker (zero external requests) */
const VERSION = 'jhv-shell-v1.1.1';
const SHELL = ['./', './index.html', './manifest.json', './icon-180.png', './icon-512.png'].map(
  (p) => new URL(p, self.registration.scope).href
);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      // cache: 'reload' — a new version must not pick a stale HTTP-cached shell
      .then((cache) => cache.addAll(SHELL.map((u) => new Request(u, {cache: 'reload'}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }
  // Never touch blob:/data: or external origins (app makes zero external requests).
  if (url.origin !== self.location.origin) return;
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // App shell navigation: network-first (fresh when online), cached shell when offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, {cache: 'no-store'})
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((cache) => cache.put(SHELL[1], copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(SHELL[1], {ignoreSearch: true}).then(
            (hit) =>
              hit ||
              caches.match(SHELL[0], {ignoreSearch: true}).then((root) => root || Response.error())
          )
        )
    );
    return;
  }

  // Static shell assets: cache-first, fill cache from network on miss.
  event.respondWith(
    caches.match(req, {ignoreSearch: true}).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
