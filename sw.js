self.addEventListener('install', e => {
  e.waitUntil(caches.open('moi-celi-v5-5').then(cache => cache.addAll(['./', './index.html', './manifest.json'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(resp => resp || fetch(e.request)));
});
