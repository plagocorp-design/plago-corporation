const CACHE_NAME = 'plago-v3';
const urlsToCache = [
  '/favicon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Nunca interceptar navegaciones: el HTML SIEMPRE viene del servidor fresco
  // (Firebase sirve index.html con no-cache). Esto garantiza que F5 y
  // Ctrl+Shift+R muestren siempre la última versión desplegada.
  if (event.request.mode === 'navigate') return;

  // Solo same-origin
  if (url.origin !== self.location.origin) return;

  // Nunca cachear el propio service worker
  if (url.pathname === '/sw.js') return;

  // Solo cachear assets con hash (inmutables): JS, CSS, imágenes, fuentes
  if (!/\.(js|css|png|jpg|jpeg|gif|svg|webp|ico|woff2?)$/.test(url.pathname)) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, clone).catch(() => {});
          });
        }
        return response;
      });
    }).catch(() => caches.match(event.request))
  );
});
