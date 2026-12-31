/* Service worker: guarda o jogo no aparelho para funcionar offline.
   O basico e guardado ao instalar; texturas, fotos e veiculos entram conforme sao usados.
   A pasta v11/ nunca muda de conteudo: cada versao nova do jogo ganha outra pasta (v3, v4...) e outro numero em CACHE. */
const PREFIX = 'joguinho-salinasturbo-';
const CACHE = PREFIX + 'v11';
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./v11/js/boticario.js",
  "./v11/js/carros.js",
  "./v11/js/carvel.js",
  "./v11/js/casacor.js",
  "./v11/js/chuva.js",
  "./v11/js/cidade.js",
  "./v11/js/disparada.js",
  "./v11/js/esquinas.js",
  "./v11/js/frota.js",
  "./v11/js/igreja.js",
  "./v11/js/itens.js",
  "./v11/js/jogo.js",
  "./v11/js/juncao.js",
  "./v11/js/largo.js",
  "./v11/js/lojasflo.js",
  "./v11/js/lojasflo2.js",
  "./v11/js/lojasmer.js",
  "./v11/js/mapa.js",
  "./v11/js/mendo.js",
  "./v11/js/mundo.js",
  "./v11/js/oficina.js",
  "./v11/js/passeio.js",
  "./v11/js/pecas.js",
  "./v11/js/pista.js",
  "./v11/js/posto.js",
  "./v11/js/real.js",
  "./v11/js/real2.js",
  "./v11/js/real3.js",
  "./v11/js/real4.js",
  "./v11/js/real5.js",
  "./v11/js/ruas.js",
  "./v11/js/som.js",
  "./v11/js/texturas.js",
  "./v11/js/unip.js",
  "./v11/js/util.js",
  "./v11/js/veiculos.js",
  "./v11/js/visual.js",
  "./v11/lib/saira-500.woff2",
  "./v11/lib/saira-700.woff2",
  "./v11/lib/saira-800.woff2",
  "./v11/lib/three.js",
  "./v11/dados/arvores.js",
  "./v11/dados/carro.js",
  "./v11/dados/fachadas.js",
  "./v11/dados/fachadas2.js",
  "./v11/dados/fachadas3.js",
  "./v11/dados/fachadas4.js",
  "./v11/dados/mapa.js",
  "./v11/dados/v/hatch_baixo.js",
  "./v11/dados/v/naked_parada.js",
  "./v11/dados/v/picape_baixo.js",
  "./v11/dados/v/r_hatch_baixo.js",
  "./v11/dados/v/sedan_baixo.js",
  "./v11/dados/v/suv_baixo.js",
  "./v11/dados/v/trail_parada.js",
  "./v11/img/canaviais.jpg",
  "./v11/img/centro.jpg",
  "./v11/img/comercio.jpg",
  "./v11/img/final.jpg",
  "./v11/img/florips.jpg",
  "./v11/img/matriz.jpg",
  "./v11/img/mercado.jpg",
  "./v11/img/passarela.jpg",
  "./v11/img/ponta.jpg",
  "./v11/img/saojoao.jpg",
  "./v11/img/serra.jpg"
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
