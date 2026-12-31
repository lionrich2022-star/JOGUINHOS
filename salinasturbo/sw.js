/* Service worker: guarda o jogo no aparelho para funcionar offline.
   O basico e guardado ao instalar; texturas, fotos e veiculos entram conforme sao usados.
   A pasta v12/ nunca muda de conteudo: cada versao nova do jogo ganha outra pasta (v3, v4...) e outro numero em CACHE. */
const PREFIX = 'joguinho-salinasturbo-';
const CACHE = PREFIX + 'v12';
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./v12/js/boticario.js",
  "./v12/js/carros.js",
  "./v12/js/carvel.js",
  "./v12/js/casacor.js",
  "./v12/js/chuva.js",
  "./v12/js/cidade.js",
  "./v12/js/disparada.js",
  "./v12/js/esquinas.js",
  "./v12/js/frota.js",
  "./v12/js/igreja.js",
  "./v12/js/itens.js",
  "./v12/js/jogo.js",
  "./v12/js/juncao.js",
  "./v12/js/largo.js",
  "./v12/js/lojasflo.js",
  "./v12/js/lojasflo2.js",
  "./v12/js/lojasmer.js",
  "./v12/js/mapa.js",
  "./v12/js/mendo.js",
  "./v12/js/mundo.js",
  "./v12/js/oficina.js",
  "./v12/js/passeio.js",
  "./v12/js/pecas.js",
  "./v12/js/pista.js",
  "./v12/js/posto.js",
  "./v12/js/real.js",
  "./v12/js/real2.js",
  "./v12/js/real3.js",
  "./v12/js/real4.js",
  "./v12/js/real5.js",
  "./v12/js/ruas.js",
  "./v12/js/som.js",
  "./v12/js/texturas.js",
  "./v12/js/unip.js",
  "./v12/js/util.js",
  "./v12/js/veiculos.js",
  "./v12/js/visual.js",
  "./v12/js/zema.js",
  "./v12/lib/saira-500.woff2",
  "./v12/lib/saira-700.woff2",
  "./v12/lib/saira-800.woff2",
  "./v12/lib/three.js",
  "./v12/dados/arvores.js",
  "./v12/dados/carro.js",
  "./v12/dados/fachadas.js",
  "./v12/dados/fachadas2.js",
  "./v12/dados/fachadas3.js",
  "./v12/dados/fachadas4.js",
  "./v12/dados/mapa.js",
  "./v12/dados/v/hatch_baixo.js",
  "./v12/dados/v/naked_parada.js",
  "./v12/dados/v/picape_baixo.js",
  "./v12/dados/v/r_hatch_baixo.js",
  "./v12/dados/v/sedan_baixo.js",
  "./v12/dados/v/suv_baixo.js",
  "./v12/dados/v/trail_parada.js",
  "./v12/img/canaviais.jpg",
  "./v12/img/centro.jpg",
  "./v12/img/comercio.jpg",
  "./v12/img/final.jpg",
  "./v12/img/florips.jpg",
  "./v12/img/matriz.jpg",
  "./v12/img/mercado.jpg",
  "./v12/img/passarela.jpg",
  "./v12/img/ponta.jpg",
  "./v12/img/saojoao.jpg",
  "./v12/img/serra.jpg"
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
