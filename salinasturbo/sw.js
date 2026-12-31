/* Service worker: guarda o jogo no aparelho para funcionar offline.
   O basico e guardado ao instalar; texturas, fotos e veiculos entram conforme sao usados.
   A pasta v5/ nunca muda de conteudo: cada versao nova do jogo ganha outra pasta (v3, v4...) e outro numero em CACHE. */
const PREFIX = 'joguinho-salinasturbo-';
const CACHE = PREFIX + 'v5';
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./v5/js/carros.js",
  "./v5/js/carvel.js",
  "./v5/js/casacor.js",
  "./v5/js/chuva.js",
  "./v5/js/cidade.js",
  "./v5/js/esquinas.js",
  "./v5/js/frota.js",
  "./v5/js/igreja.js",
  "./v5/js/itens.js",
  "./v5/js/jogo.js",
  "./v5/js/largo.js",
  "./v5/js/lojasflo.js",
  "./v5/js/lojasflo2.js",
  "./v5/js/mapa.js",
  "./v5/js/mundo.js",
  "./v5/js/oficina.js",
  "./v5/js/passeio.js",
  "./v5/js/pecas.js",
  "./v5/js/pista.js",
  "./v5/js/posto.js",
  "./v5/js/real.js",
  "./v5/js/real2.js",
  "./v5/js/real3.js",
  "./v5/js/real4.js",
  "./v5/js/real5.js",
  "./v5/js/ruas.js",
  "./v5/js/som.js",
  "./v5/js/texturas.js",
  "./v5/js/util.js",
  "./v5/js/veiculos.js",
  "./v5/js/visual.js",
  "./v5/lib/saira-500.woff2",
  "./v5/lib/saira-700.woff2",
  "./v5/lib/saira-800.woff2",
  "./v5/lib/three.js",
  "./v5/dados/arvores.js",
  "./v5/dados/carro.js",
  "./v5/dados/fachadas.js",
  "./v5/dados/fachadas2.js",
  "./v5/dados/fachadas3.js",
  "./v5/dados/fachadas4.js",
  "./v5/dados/mapa.js",
  "./v5/dados/v/hatch_baixo.js",
  "./v5/dados/v/naked_parada.js",
  "./v5/dados/v/picape_baixo.js",
  "./v5/dados/v/r_hatch_baixo.js",
  "./v5/dados/v/sedan_baixo.js",
  "./v5/dados/v/suv_baixo.js",
  "./v5/dados/v/trail_parada.js",
  "./v5/img/canaviais.jpg",
  "./v5/img/centro.jpg",
  "./v5/img/comercio.jpg",
  "./v5/img/final.jpg",
  "./v5/img/florips.jpg",
  "./v5/img/matriz.jpg",
  "./v5/img/mercado.jpg",
  "./v5/img/passarela.jpg",
  "./v5/img/ponta.jpg",
  "./v5/img/saojoao.jpg",
  "./v5/img/serra.jpg"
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
