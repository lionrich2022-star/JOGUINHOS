/* Service worker: guarda tudo no aparelho para funcionar offline. */
const PREFIX = 'joguinho-matematica-';
const CACHE = PREFIX + 'v29';
const FILES = [
  "./",
  "./index.html",
  "./fonts.css",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/icon.svg",
  "./fonts/baloo-2-latin-600-normal.woff2",
  "./fonts/baloo-2-latin-700-normal.woff2",
  "./fonts/baloo-2-latin-800-normal.woff2",
  "./fonts/nunito-latin-600-normal.woff2",
  "./fonts/nunito-latin-700-normal.woff2",
  "./fonts/nunito-latin-800-normal.woff2"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Responde na hora com o que está guardado e atualiza o cache em segundo plano.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== location.origin) return;
  // A página do jogo vem da internet, para abrir sempre a versão nova. Sem internet, ou se demorar, usa a guardada.
  if (req.mode === 'navigate') {
    const rede = fetch(req, { cache: 'no-cache' }).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    });
    const guardada = () => caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true })).then((r) => r || caches.match(req, { ignoreSearch: true }));
    const demora = new Promise((ok) => setTimeout(ok, 3000)).then(guardada).then((r) => r || rede);
    e.respondWith(Promise.race([rede, demora]).catch(() => guardada().then((r) => r || caches.match('./index.html'))));
    e.waitUntil(rede.catch(() => {}));
    return;
  }
  // A página do jogo vem da internet, para abrir sempre a versão nova. Sem internet, ou se demorar, usa a guardada.
  if (req.mode === 'navigate') {
    const rede = fetch(req, { cache: 'no-cache' }).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    });
    const guardada = () => caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true })).then((r) => r || caches.match(req, { ignoreSearch: true }));
    const demora = new Promise((ok) => setTimeout(ok, 3000)).then(guardada).then((r) => r || rede);
    e.respondWith(Promise.race([rede, demora]).catch(() => guardada().then((r) => r || caches.match('./index.html'))));
    e.waitUntil(rede.catch(() => {}));
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      const net = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => hit || caches.match('./index.html'));
      e.waitUntil(net.catch(() => {}));
      return hit || net;
    })
  );
});
