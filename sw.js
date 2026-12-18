/* ============================================================
   Little Lab — Service Worker (mode offline untuk PWA)
   Menyimpan aset lokal dan mendukung cleanUrls (Vercel) maupun file statis.
   ============================================================ */
'use strict';

const CACHE_NAME = 'littlelab-v2';

const APP_DIRS = [
  'alfabet',
  'angka',
  'bentuk',
  'bulan',
  'cuaca',
  'habitat',
  'hewan',
  'hijaiyah',
  'hujan',
  'siang-malam',
  'sikat-gigi',
  'solar',
  'tanam',
  'tenggelam',
  'warna',
];

const PRECACHE_URLS = [
  './',
  './index.html',
  './hub.css',
  './hub-redesign.css',
  './hub-filters.css',
  './hub.js',
  './theme-init.js',
  './pages.css',
  './pages.js',
  './panduan.html',
  './ketentuan.html',
  './privasi.html',
  './donasi.html',
  './manifest.webmanifest',
  './icon.svg',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './og-image.png',
  './qris-meiword.png',
  './audio/halo-ayo-main.mp3',
  './audio/hi-lets-play.mp3',
  './habitat/img/anjing-laut.jpg',
  './habitat/img/beruang-kutub.jpg',
  './habitat/img/hutan.jpg',
  './habitat/img/kutub.jpg',
  './habitat/img/laut.jpg',
  './habitat/img/padang.jpg',
  './solar/img/earth.jpg',
  './solar/img/jupiter.jpg',
  './solar/img/mars.jpg',
  './solar/img/mercury.jpg',
  './solar/img/moon.jpg',
  './solar/img/neptune.jpg',
  './solar/img/saturn.png',
  './solar/img/sun.jpg',
  './solar/img/sun.webp',
  './solar/img/uranus.jpg',
  './solar/img/venus.jpg',
];

for (const dir of APP_DIRS) {
  PRECACHE_URLS.push(
    `./${dir}/index.html`,
    `./${dir}/style.css`,
    `./${dir}/app.js`,
    `./${dir}/icon.svg`,
    `./${dir}/apple-touch-icon.png`
  );
}

/* Browser melarang Service Worker mengembalikan Response hasil redirect untuk navigasi. */
async function stripRedirect(res) {
  if (!res || !res.redirected) return res;
  const body = await res.arrayBuffer();
  return new Response(body, {
    status: res.status,
    statusText: res.statusText,
    headers: new Headers(res.headers),
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.all(
        PRECACHE_URLS.map(async (url) => {
          const res = await fetch(url, { cache: 'reload' });
          if (!res || !res.ok) throw new Error('Precache failed: ' + url);
          const clean = await stripRedirect(res.clone());
          await cache.put(url, clean.clone());
          if (res.redirected && res.url) {
            await cache.put(res.url, clean);
          }
        })
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('littlelab-') && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isDocOrCode =
    event.request.mode === 'navigate' ||
    /\.(html|css|js|webmanifest)(\?.*)?$/i.test(url.pathname);

  if (isDocOrCode) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(event.request, { ignoreSearch: true }).then((cached) => {
          const network = fetch(event.request)
            .then(async (res) => {
              if (!res || !res.ok) return res;
              const clean = await stripRedirect(res.clone());
              await cache.put(event.request, clean.clone());
              if (res.redirected && res.url) {
                await cache.put(res.url, clean.clone());
              }
              return clean;
            })
            .catch(() => cached);
          return cached || network;
        })
      )
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(event.request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((res) => {
          if (res && res.ok) cache.put(event.request, res.clone());
          return res;
        });
      })
    )
  );
});
