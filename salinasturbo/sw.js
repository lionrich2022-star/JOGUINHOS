/* Service worker: guarda o jogo no aparelho para funcionar offline.
   O basico e guardado ao instalar; texturas, fotos e veiculos entram conforme sao usados.
   A pasta v7/ nunca muda de conteudo: cada versao nova do jogo ganha outra pasta (v3, v4...) e outro numero em CACHE. */
const PREFIX = 'joguinho-salinasturbo-';
const CACHE = PREFIX + 'v7';
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./v7/js/carros.js",
  "./v7/js/carvel.js",
  "./v7/js/casacor.js",
  "./v7/js/chuva.js",
  "./v7/js/cidade.js",
  "./v7/js/disparada.js",
  "./v7/js/esquinas.js",
  "./v7/js/frota.js",
  "./v7/js/igreja.js",
  "./v7/js/itens.js",
  "./v7/js/jogo.js",
  "./v7/js/largo.js",
  "./v7/js/lojasflo.js",
  "./v7/js/lojasflo2.js",
  "./v7/js/lojasmer.js",
  "./v7/js/mapa.js",
  "./v7/js/mundo.js",
  "./v7/js/oficina.js",
  "./v7/js/passeio.js",
  "./v7/js/pecas.js",
  "./v7/js/pista.js",
  "./v7/js/posto.js",
  "./v7/js/real.js",
  "./v7/js/real2.js",
  "./v7/js/real3.js",
  "./v7/js/real4.js",
  "./v7/js/real5.js",
  "./v7/js/ruas.js",
  "./v7/js/som.js",
  "./v7/js/texturas.js",
  "./v7/js/util.js",
  "./v7/js/veiculos.js",
  "./v7/js/visual.js",
  "./v7/lib/saira-500.woff2",
  "./v7/lib/saira-700.woff2",
  "./v7/lib/saira-800.woff2",
  "./v7/lib/three.js",
  "./v7/dados/arvores.js",
  "./v7/dados/carro.js",
  "./v7/dados/fachadas.js",
  "./v7/dados/fachadas2.js",
  "./v7/dados/fachadas3.js",
  "./v7/dados/fachadas4.js",
  "./v7/dados/mapa.js",
  "./v7/dados/v/hatch_baixo.js",
  "./v7/dados/v/naked_parada.js",
  "./v7/dados/v/picape_baixo.js",
  "./v7/dados/v/r_hatch_baixo.js",
  "./v7/dados/v/sedan_baixo.js",
  "./v7/dados/v/suv_baixo.js",
  "./v7/dados/v/trail_parada.js",
  "./v7/img/canaviais.jpg",
  "./v7/img/centro.jpg",
  "./v7/img/comercio.jpg",
  "./v7/img/final.jpg",
  "./v7/img/florips.jpg",
  "./v7/img/matriz.jpg",
  "./v7/img/mercado.jpg",
  "./v7/img/passarela.jpg",
  "./v7/img/ponta.jpg",
  "./v7/img/saojoao.jpg",
  "./v7/img/serra.jpg"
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
