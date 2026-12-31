/* Service worker: guarda o jogo no aparelho para funcionar offline.
   O basico e guardado ao instalar; texturas, fotos e veiculos entram conforme sao usados.
   A pasta v9/ nunca muda de conteudo: cada versao nova do jogo ganha outra pasta (v3, v4...) e outro numero em CACHE. */
const PREFIX = 'joguinho-salinasturbo-';
const CACHE = PREFIX + 'v9';
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./v9/js/carros.js",
  "./v9/js/carvel.js",
  "./v9/js/casacor.js",
  "./v9/js/chuva.js",
  "./v9/js/cidade.js",
  "./v9/js/disparada.js",
  "./v9/js/esquinas.js",
  "./v9/js/frota.js",
  "./v9/js/igreja.js",
  "./v9/js/itens.js",
  "./v9/js/jogo.js",
  "./v9/js/largo.js",
  "./v9/js/lojasflo.js",
  "./v9/js/lojasflo2.js",
  "./v9/js/lojasmer.js",
  "./v9/js/mapa.js",
  "./v9/js/mendo.js",
  "./v9/js/mundo.js",
  "./v9/js/oficina.js",
  "./v9/js/passeio.js",
  "./v9/js/pecas.js",
  "./v9/js/pista.js",
  "./v9/js/posto.js",
  "./v9/js/real.js",
  "./v9/js/real2.js",
  "./v9/js/real3.js",
  "./v9/js/real4.js",
  "./v9/js/real5.js",
  "./v9/js/ruas.js",
  "./v9/js/som.js",
  "./v9/js/texturas.js",
  "./v9/js/unip.js",
  "./v9/js/util.js",
  "./v9/js/veiculos.js",
  "./v9/js/visual.js",
  "./v9/lib/saira-500.woff2",
  "./v9/lib/saira-700.woff2",
  "./v9/lib/saira-800.woff2",
  "./v9/lib/three.js",
  "./v9/dados/arvores.js",
  "./v9/dados/carro.js",
  "./v9/dados/fachadas.js",
  "./v9/dados/fachadas2.js",
  "./v9/dados/fachadas3.js",
  "./v9/dados/fachadas4.js",
  "./v9/dados/mapa.js",
  "./v9/dados/v/hatch_baixo.js",
  "./v9/dados/v/naked_parada.js",
  "./v9/dados/v/picape_baixo.js",
  "./v9/dados/v/r_hatch_baixo.js",
  "./v9/dados/v/sedan_baixo.js",
  "./v9/dados/v/suv_baixo.js",
  "./v9/dados/v/trail_parada.js",
  "./v9/img/canaviais.jpg",
  "./v9/img/centro.jpg",
  "./v9/img/comercio.jpg",
  "./v9/img/final.jpg",
  "./v9/img/florips.jpg",
  "./v9/img/matriz.jpg",
  "./v9/img/mercado.jpg",
  "./v9/img/passarela.jpg",
  "./v9/img/ponta.jpg",
  "./v9/img/saojoao.jpg",
  "./v9/img/serra.jpg"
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
