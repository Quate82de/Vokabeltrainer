// Legt die ganze App auf dem Gerät ab, damit sie ohne Internet startet.
// Version und Dateiliste setzt bauen.py ein.
const CACHE = 'vokabelpferd-pages-e0800df41169';
const DATEIEN = ["./", "app.js", "icon-180.png", "icon-512.png", "manifest.webmanifest", "medien.js"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('vokabelpferd-pages-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const suche = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CACHE).then(c => c.match(suche, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
