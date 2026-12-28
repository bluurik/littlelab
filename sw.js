/* Little Lab service worker v13.
   Clean URLs only (no .html), no local audio (CDN now), no og-image precache.
   HTML: network-first. Static same-origin: cache-first.
   CDN images/audio: runtime cache-first (opaque ok), capped. */
'use strict';

const VERSION = 'v13';
const STATIC_CACHE = 'littlelab-static-' + VERSION;
const PAGES_CACHE = 'littlelab-pages-' + VERSION;
const CDN_CACHE = 'littlelab-cdn-' + VERSION;
const CDN_MAX_ENTRIES = 120;

const APP_DIRS = [
  'solar', 'hewan', 'roket', 'laut', 'alfabet', 'hijaiyah', 'angka', 'bentuk',
  'habitat', 'bulan', 'warna', 'siang-malam', 'tenggelam', 'cuaca',
  'hujan', 'tanam', 'sikat-gigi', 'sampah', 'cetak', 'suara', 'tubuh', 'buah-sayur', 'matematika', 'monster',
];

const PRECACHE_URLS = [
  '/',
  '/panduan', '/ketentuan', '/privasi', '/donasi', '/kerjasama',
  '/hub.css', '/hub-redesign.css', '/hub-filters.css', '/hub.js',
  '/pages.css', '/pages.js', '/theme-init.js', '/timer.js',
  '/manifest.webmanifest', '/icon.svg', '/apple-touch-icon.png',
  '/icon-192.png', '/icon-512.png', '/qris-meiword.png',
  '/habitat/img/hutan.jpg', '/habitat/img/laut.jpg',
  '/habitat/img/padang.jpg', '/habitat/img/kutub.jpg',
  '/habitat/img/beruang-kutub.jpg', '/habitat/img/anjing-laut.jpg',
  '/solar/img/sun.webp', '/solar/img/mercury.jpg', '/solar/img/venus.jpg',
  '/solar/img/earth.jpg', '/solar/img/moon.jpg', '/solar/img/mars.jpg',
  '/solar/img/jupiter.jpg', '/solar/img/saturn.png',
  '/solar/img/neptune.jpg',
  '/habitat/svg/bulan.svg',
  '/habitat/svg/logo-pohon.svg',
  '/habitat/svg/matahari.svg',
  '/habitat/svg/pengeras-suara.svg',
  '/laut/svg/gelombang-permukaan.svg',
  '/laut/svg/kawanan-ikan.svg',
  '/laut/svg/kuda-laut.svg',
  '/laut/svg/penyu-siluet.svg',
  '/laut/svg/ubur-kecil-biru.svg',
  '/laut/svg/ubur-kecil-pink.svg',
  '/laut/svg/ubur-kecil-ungu.svg',
  '/laut/svg/vent-dasar-laut.svg',
  '/sampah/svg/bintang.svg',
  '/sampah/svg/bulan.svg',
  '/sampah/svg/logo-tong.svg',
  '/sampah/svg/matahari.svg',
  '/sampah/svg/tong-anorganik.svg',
  '/sampah/svg/tong-organik.svg',
  '/sikat-gigi/svg/bulan.svg',
  '/sikat-gigi/svg/logo-gigi.svg',
  '/sikat-gigi/svg/matahari.svg',
  '/tenggelam/svg/bak-air.svg',
  '/tenggelam/svg/batu.svg',
  '/tenggelam/svg/bebek-karet.svg',
  '/tenggelam/svg/bola.svg',
  '/tenggelam/svg/daun.svg',
  '/tenggelam/svg/koin.svg',
  '/tenggelam/svg/kunci.svg',
  '/tenggelam/svg/perahu-kertas.svg',
  '/tenggelam/svg/sendok.svg',
];
for (const dir of APP_DIRS) {
  PRECACHE_URLS.push('/' + dir + '/', '/' + dir + '/style.css',
    '/' + dir + '/app.js', '/' + dir + '/icon.svg',
    '/' + dir + '/apple-touch-icon.png');
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(STATIC_CACHE);
    // Resilient: one missing file must never break the whole install.
    const results = await Promise.allSettled(PRECACHE_URLS.map(async (url) => {
      const res = await fetch(url, { cache: 'reload' });
      if (!res || !res.ok) throw new Error('precache ' + url + ' ' + (res && res.status));
      await cache.put(url, res);
    }));
    const failed = results.filter((r) => r.status === 'rejected');
    if (failed.length) console.warn('[sw] precache skipped', failed.length, 'urls');
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  const keep = [STATIC_CACHE, PAGES_CACHE, CDN_CACHE];
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((k) => k.startsWith('littlelab-') && !keep.includes(k))
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function trimCache(name, max) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // CDN assets (animal photos, greeting/hijaiyah/animal/vehicle audio):
  // runtime cache-first. Responses may be opaque (no CORS header yet);
  // opaque is fine for <img>/<audio> playback. Capped to bound quota.
  // Safari media playback uses Range requests and needs 206 responses;
  // a cached full 200 from the SW breaks audio on iOS. Never intercept
  // range requests or audio files: let the browser fetch them directly.
  if (req.headers.has('range') || /\.(m4a|mp3|wav|ogg)$/i.test(url.pathname)) return;
  if (url.origin === 'https://cdn.littlelab.my.id') {
    event.respondWith((async () => {
      const cache = await caches.open(CDN_CACHE);
      const hit = await cache.match(req);
      if (hit) return hit;
      let res;
      try { res = await fetch(req); } catch (e) { return Response.error(); }
      if (res && (res.ok || res.type === 'opaque')) {
        cache.put(req, res.clone()).then(() => trimCache(CDN_CACHE, CDN_MAX_ENTRIES));
      }
      return res;
    })());
    return;
  }
  if (url.origin !== self.location.origin) return;

  // Navigations / HTML: network-first, fall back to cache, then homepage.
  if (req.mode === 'navigate' || req.destination === 'document') {
    event.respondWith((async () => {
      const cache = await caches.open(PAGES_CACHE);
      try {
        const res = await fetch(req);
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      } catch (e) {
        return (await cache.match(req, { ignoreSearch: true })) ||
               (await caches.match(url.pathname)) ||
               (await caches.match('/')) ||
               Response.error();
      }
    })());
    return;
  }

  // Static assets: cache-first, fill cache on miss.
  event.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    const res = await fetch(req);
    if (res && res.ok) {
      const cache = await caches.open(STATIC_CACHE);
      cache.put(req, res.clone());
    }
    return res;
  })());
});
