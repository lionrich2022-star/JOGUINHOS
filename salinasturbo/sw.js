/* Service worker: guarda o jogo no aparelho para funcionar offline.
   O basico e guardado ao instalar; texturas, fotos e veiculos entram conforme sao usados.
   A pasta v3/ nunca muda de conteudo: cada versao nova do jogo ganha outra pasta (v3, v4...) e outro numero em CACHE. */
const PREFIX = 'joguinho-salinasturbo-';
const CACHE = PREFIX + 'v3';
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./v3/js/carros.js",
  "./v3/js/cidade.js",
  "./v3/js/frota.js",
  "./v3/js/itens.js",
  "./v3/js/jogo.js",
  "./v3/js/mapa.js",
  "./v3/js/mundo.js",
  "./v3/js/passeio.js",
  "./v3/js/pista.js",
  "./v3/js/real.js",
  "./v3/js/real2.js",
  "./v3/js/real3.js",
  "./v3/js/real4.js",
  "./v3/js/real5.js",
  "./v3/js/ruas.js",
  "./v3/js/som.js",
  "./v3/js/texturas.js",
  "./v3/js/util.js",
  "./v3/js/veiculos.js",
  "./v3/js/visual.js",
  "./v3/lib/saira-500.woff2",
  "./v3/lib/saira-700.woff2",
  "./v3/lib/saira-800.woff2",
  "./v3/lib/three.js",
  "./v3/dados/arvores.js",
  "./v3/dados/carro.js",
  "./v3/dados/fachadas.js",
  "./v3/dados/fachadas2.js",
  "./v3/dados/fachadas3.js",
  "./v3/dados/fachadas4.js",
  "./v3/dados/mapa.js",
  "./v3/dados/v/hatch_baixo.js",
  "./v3/dados/v/naked_parada.js",
  "./v3/dados/v/picape_baixo.js",
  "./v3/dados/v/r_hatch_baixo.js",
  "./v3/dados/v/sedan_baixo.js",
  "./v3/dados/v/suv_baixo.js",
  "./v3/dados/v/trail_parada.js",
  "./v3/img/canaviais.jpg",
  "./v3/img/centro.jpg",
  "./v3/img/comercio.jpg",
  "./v3/img/final.jpg",
  "./v3/img/florips.jpg",
  "./v3/img/matriz.jpg",
  "./v3/img/mercado.jpg",
  "./v3/img/passarela.jpg",
  "./v3/img/saojoao.jpg",
  "./v3/img/serra.jpg"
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

const guarda = (req, res) => {
  if (res && res.ok && res.status === 200) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}); }
  return res;
};
// Procura so no cache deste jogo: o do site pode ter arquivos de versao antiga.
const guardado = (req) => caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true }));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== location.origin) return;
  // A pagina vem da internet, para abrir sempre a versao nova. Sem internet, ou se demorar, usa a guardada.
  if (req.mode === 'navigate') {
    const rede = fetch(req, { cache: 'no-cache' }).then((res) => guarda(req, res));
    const demora = new Promise((ok) => setTimeout(ok, 3000)).then(() => guardado(req)).then((r) => r || rede);
    e.respondWith(Promise.race([rede, demora]).catch(() => guardado(req).then((r) => r || guardado('./index.html')).then((r) => r || Response.error())));
    e.waitUntil(rede.catch(() => {}));
    return;
  }
  e.respondWith(guardado(req).then((hit) => hit || fetch(req).then((res) => guarda(req, res))));
});
