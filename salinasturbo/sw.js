/* Service worker: guarda o jogo no aparelho para funcionar offline.
   O basico e guardado ao instalar; texturas, fotos e veiculos entram conforme sao usados.
   A pasta v8/ nunca muda de conteudo: cada versao nova do jogo ganha outra pasta (v3, v4...) e outro numero em CACHE. */
const PREFIX = 'joguinho-salinasturbo-';
const CACHE = PREFIX + 'v8';
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./v8/js/carros.js",
  "./v8/js/carvel.js",
  "./v8/js/casacor.js",
  "./v8/js/chuva.js",
  "./v8/js/cidade.js",
  "./v8/js/disparada.js",
  "./v8/js/esquinas.js",
  "./v8/js/frota.js",
  "./v8/js/igreja.js",
  "./v8/js/itens.js",
  "./v8/js/jogo.js",
  "./v8/js/largo.js",
  "./v8/js/lojasflo.js",
  "./v8/js/lojasflo2.js",
  "./v8/js/lojasmer.js",
  "./v8/js/mapa.js",
  "./v8/js/mendo.js",
  "./v8/js/mundo.js",
  "./v8/js/oficina.js",
  "./v8/js/passeio.js",
  "./v8/js/pecas.js",
  "./v8/js/pista.js",
  "./v8/js/posto.js",
  "./v8/js/real.js",
  "./v8/js/real2.js",
  "./v8/js/real3.js",
  "./v8/js/real4.js",
  "./v8/js/real5.js",
  "./v8/js/ruas.js",
  "./v8/js/som.js",
  "./v8/js/texturas.js",
  "./v8/js/util.js",
  "./v8/js/veiculos.js",
  "./v8/js/visual.js",
  "./v8/lib/saira-500.woff2",
  "./v8/lib/saira-700.woff2",
  "./v8/lib/saira-800.woff2",
  "./v8/lib/three.js",
  "./v8/dados/arvores.js",
  "./v8/dados/carro.js",
  "./v8/dados/fachadas.js",
  "./v8/dados/fachadas2.js",
  "./v8/dados/fachadas3.js",
  "./v8/dados/fachadas4.js",
  "./v8/dados/mapa.js",
  "./v8/dados/v/hatch_baixo.js",
  "./v8/dados/v/naked_parada.js",
  "./v8/dados/v/picape_baixo.js",
  "./v8/dados/v/r_hatch_baixo.js",
  "./v8/dados/v/sedan_baixo.js",
  "./v8/dados/v/suv_baixo.js",
  "./v8/dados/v/trail_parada.js",
  "./v8/img/canaviais.jpg",
  "./v8/img/centro.jpg",
  "./v8/img/comercio.jpg",
  "./v8/img/final.jpg",
  "./v8/img/florips.jpg",
  "./v8/img/matriz.jpg",
  "./v8/img/mercado.jpg",
  "./v8/img/passarela.jpg",
  "./v8/img/ponta.jpg",
  "./v8/img/saojoao.jpg",
  "./v8/img/serra.jpg"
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
