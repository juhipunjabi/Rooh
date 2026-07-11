const CACHE = 'rooh-v2';
const FILES = ['./', './index.html', './manifest.json', './Icon-192.png', './Icon-512.png', './logo-header.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
