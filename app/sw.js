/* Rutivo · service worker: caché de teselas y del shell para uso sin conexión. */

const SHELL = 'tl-shell-1.9.60';
// Teselas con nombre estable entre versiones (1.9.53): antes la caché se
// llamaba por versión y cada actualización borraba todas las teselas, así
// que la primera apertura tras actualizar volvía a esperar a la red.
const TILES = 'tl-tiles-v1';
const MAX_TILES = 4000;

const SHELL_FILES = [
  './',
  './index.html',
  './vendor.js',
  './app.js',
  './parse-worker.js',
  './styles.css',
  './manifest.webmanifest',
  './icon.svg',
  './fonts/inter.woff2',
  './maplibre-gl-worker.mjs',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL).then((cache) => cache.addAll(SHELL_FILES).catch(() => null)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n !== SHELL && n !== TILES).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

async function trimCache(name, max) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  if (keys.length > max) {
    await Promise.all(keys.slice(0, keys.length - max).map((k) => cache.delete(k)));
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(TILES);
  const hit = await cache.match(request);
  if (hit) return hit;
  try {
    const res = await fetch(request);
    if (res && (res.ok || res.type === 'opaque')) {
      cache.put(request, res.clone()).then(() => trimCache(TILES, MAX_TILES)).catch(() => {});
    }
    return res;
  } catch (err) {
    return hit || Response.error();
  }
}

/**
 * Shell: stale-while-revalidate (1.9.53). Se pinta al instante desde la
 * caché del dispositivo y la red actualiza en segundo plano para la
 * siguiente apertura; los bundles llevan versión en la URL, así que una
 * actualización entra en cuanto el index nuevo los pide.
 */
async function staleWhileRevalidate(request, event) {
  const cache = await caches.open(SHELL);
  const hit = await cache.match(request, { ignoreSearch: true });
  const refresh = fetch(request).then((res) => {
    if (res && res.ok) cache.put(request, res.clone()).catch(() => {});
    return res;
  }).catch(() => null);
  if (hit) {
    if (event) event.waitUntil(refresh);
    return hit;
  }
  const res = await refresh;
  return res || Response.error();
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.hostname.endsWith('openfreemap.org') || url.hostname.endsWith('openstreetmap.org')) {
    event.respondWith(cacheFirst(req));
    return;
  }
  // El proxy local nunca se cachea: los datos en vivo deben ser frescos.
  if (url.origin === self.location.origin && url.pathname.startsWith('/proxy')) return;
  if (url.origin === self.location.origin && req.mode !== 'no-cors') {
    event.respondWith(staleWhileRevalidate(req, event));
  }
});
