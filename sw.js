// Keeps the whole game on the iPad so it plays with no internet.
const V = 'chess-from-grandpa-23e75f7494', ALL = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(ALL.map(u => new Request(u, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('chess-from-grandpa-') && k !== V).map(k => caches.delete(k)))).then(() => clients.claim())));
// Saved copy first, always. A new version arrives when this file changes.
addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(V).then(async c => (e.request.mode === 'navigate' ? await c.match('./') : await c.match(e.request, { ignoreSearch: true })) || fetch(e.request)));
});
