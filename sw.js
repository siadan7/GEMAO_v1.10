/* GEMAO 1.11 · Edición local en un solo archivo.
   Caché del programa (red primero, respaldo offline).
   Solo cachea index.html: CSS, JS (incluido el generador QR) e iconos van dentro del propio HTML.
   No guarda en caché datos del usuario: viven en localStorage/IndexedDB y en las copias del usuario. */
const CACHE = 'gemao-local-singlefile-1.11.5-hoy';
const CORE = ['./index.html'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(CORE.map((url) => cache.add(url).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('gemao-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;

  const isMain = /\/(?:index\.html)?$/.test(url.pathname);
  const isNav = event.request.mode === 'navigate' || isMain;
  if (!isNav) return;

  event.respondWith(
    fetch(event.request).then((response) => {
      if (response && response.ok) {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE).then((cache) => {
          if (isMain) return Promise.all([cache.put(event.request, copy), cache.put('./index.html', response.clone())]);
          return cache.put(event.request, copy);
        }));
      }
      return response;
    }).catch(async () => {
      const cached = await caches.match(event.request, { ignoreSearch: true });
      if (cached) return cached;
      const main = await caches.match('./index.html');
      if (main) return main;
      return Response.error();
    })
  );
});
