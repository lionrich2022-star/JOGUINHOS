/* Service worker: guarda o jogo no aparelho para funcionar offline.
   O basico e guardado ao instalar; texturas, fotos e veiculos entram conforme sao usados.
   A pasta v10/ nunca muda de conteudo: cada versao nova do jogo ganha outra pasta (v3, v4...) e outro numero em CACHE. */
const PREFIX = 'joguinho-salinasturbo-';
const CACHE = PREFIX + 'v10';
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./v10/js/carros.js",
  "./v10/js/carvel.js",
  "./v10/js/casacor.js",
  "./v10/js/chuva.js",
  "./v10/js/cidade.js",
  "./v10/js/disparada.js",
  "./v10/js/esquinas.js",
  "./v10/js/frota.js",
  "./v10/js/igreja.js",
  "./v10/js/itens.js",
  "./v10/js/jogo.js",
  "./v10/js/juncao.js",
  "./v10/js/largo.js",
  "./v10/js/lojasflo.js",
  "./v10/js/lojasflo2.js",
  "./v10/js/lojasmer.js",
  "./v10/js/mapa.js",
  "./v10/js/mendo.js",
  "./v10/js/mundo.js",
  "./v10/js/oficina.js",
  "./v10/js/passeio.js",
  "./v10/js/pecas.js",
  "./v10/js/pista.js",
  "./v10/js/posto.js",
  "./v10/js/real.js",
  "./v10/js/real2.js",
  "./v10/js/real3.js",
  "./v10/js/real4.js",
  "./v10/js/real5.js",
  "./v10/js/ruas.js",
  "./v10/js/som.js",
  "./v10/js/texturas.js",
  "./v10/js/unip.js",
  "./v10/js/util.js",
  "./v10/js/veiculos.js",
  "./v10/js/visual.js",
  "./v10/lib/saira-500.woff2",
  "./v10/lib/saira-700.woff2",
  "./v10/lib/saira-800.woff2",
  "./v10/lib/three.js",
  "./v10/dados/arvores.js",
  "./v10/dados/carro.js",
  "./v10/dados/fachadas.js",
  "./v10/dados/fachadas2.js",
  "./v10/dados/fachadas3.js",
  "./v10/dados/fachadas4.js",
  "./v10/dados/mapa.js",
  "./v10/dados/v/hatch_baixo.js",
  "./v10/dados/v/naked_parada.js",
  "./v10/dados/v/picape_baixo.js",
  "./v10/dados/v/r_hatch_baixo.js",
  "./v10/dados/v/sedan_baixo.js",
  "./v10/dados/v/suv_baixo.js",
  "./v10/dados/v/trail_parada.js",
  "./v10/img/canaviais.jpg",
  "./v10/img/centro.jpg",
  "./v10/img/comercio.jpg",
  "./v10/img/final.jpg",
  "./v10/img/florips.jpg",
  "./v10/img/matriz.jpg",
  "./v10/img/mercado.jpg",
  "./v10/img/passarela.jpg",
  "./v10/img/ponta.jpg",
  "./v10/img/saojoao.jpg",
  "./v10/img/serra.jpg"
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
