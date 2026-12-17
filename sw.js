// Ağ öncelikli; bağlantı yoksa son kopyadan çalışır. İspanya kısmı kendi sw'sini kullanır (ispanya/sw.js).
const CACHE = 'pristina-v2';
const SHELL = ['./', 'app.js', 'app.css', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png', 'data/content.json'];

async function refresh() {
  const cache = await caches.open(CACHE);
  await cache.addAll(SHELL);
}

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(refresh());
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(e.request);
      if (res.ok) {
        await cache.put(e.request, res.clone());
      }
      return res;
    } catch (err) {
      const hit = await cache.match(e.request, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
