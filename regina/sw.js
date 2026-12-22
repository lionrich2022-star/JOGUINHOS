/* Service worker: guarda tudo no aparelho para funcionar offline. */
const PREFIX = 'joguinho-regina-';
const CACHE = PREFIX + 'v2';
const FILES = [
  "./",
  "./estilo.css",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./index.html",
  "./jogo.js",
  "./manifest.webmanifest",
  "./public/cenarios/biblioteca-das-letras.webp",
  "./public/cenarios/espaco.webp",
  "./public/cenarios/fazendinha.webp",
  "./public/cenarios/fundo-do-mar.webp",
  "./public/cenarios/jardim-das-cores.webp",
  "./public/cenarios/sala-de-aula.webp",
  "./public/desenhos/abelha.webp",
  "./public/desenhos/baleia.webp",
  "./public/desenhos/bola.webp",
  "./public/desenhos/cachorro.webp",
  "./public/desenhos/caranguejo.webp",
  "./public/desenhos/casa.webp",
  "./public/desenhos/dado.webp",
  "./public/desenhos/elefante.webp",
  "./public/desenhos/estrela-do-mar.webp",
  "./public/desenhos/estrela.webp",
  "./public/desenhos/flor.webp",
  "./public/desenhos/foguete.webp",
  "./public/desenhos/gato.webp",
  "./public/desenhos/ilha.webp",
  "./public/desenhos/leao.webp",
  "./public/desenhos/maca.webp",
  "./public/desenhos/macaco.webp",
  "./public/desenhos/ovo.webp",
  "./public/desenhos/paleta.webp",
  "./public/desenhos/passaro.webp",
  "./public/desenhos/pato.webp",
  "./public/desenhos/peixe.webp",
  "./public/desenhos/polvo.webp",
  "./public/desenhos/sapo.webp",
  "./public/desenhos/sol.webp",
  "./public/desenhos/tartaruga.webp",
  "./public/desenhos/uva.webp",
  "./public/desenhos/vaca.webp",
  "./public/fontes/baloo2.woff2"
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
