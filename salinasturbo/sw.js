/* Service worker: guarda o jogo no aparelho para funcionar offline.
   O basico e guardado ao instalar; texturas, fotos e veiculos entram conforme sao usados.
   A pasta v6/ nunca muda de conteudo: cada versao nova do jogo ganha outra pasta (v3, v4...) e outro numero em CACHE. */
const PREFIX = 'joguinho-salinasturbo-';
const CACHE = PREFIX + 'v6';
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./v6/js/carros.js",
  "./v6/js/carvel.js",
  "./v6/js/casacor.js",
  "./v6/js/chuva.js",
  "./v6/js/cidade.js",
  "./v6/js/disparada.js",
  "./v6/js/esquinas.js",
  "./v6/js/frota.js",
  "./v6/js/igreja.js",
  "./v6/js/itens.js",
  "./v6/js/jogo.js",
  "./v6/js/largo.js",
  "./v6/js/lojasflo.js",
  "./v6/js/lojasflo2.js",
  "./v6/js/mapa.js",
  "./v6/js/mundo.js",
  "./v6/js/oficina.js",
  "./v6/js/passeio.js",
  "./v6/js/pecas.js",
  "./v6/js/pista.js",
  "./v6/js/posto.js",
  "./v6/js/real.js",
  "./v6/js/real2.js",
  "./v6/js/real3.js",
  "./v6/js/real4.js",
  "./v6/js/real5.js",
  "./v6/js/ruas.js",
  "./v6/js/som.js",
  "./v6/js/texturas.js",
  "./v6/js/util.js",
  "./v6/js/veiculos.js",
  "./v6/js/visual.js",
  "./v6/lib/saira-500.woff2",
  "./v6/lib/saira-700.woff2",
  "./v6/lib/saira-800.woff2",
  "./v6/lib/three.js",
  "./v6/dados/arvores.js",
  "./v6/dados/carro.js",
  "./v6/dados/fachadas.js",
  "./v6/dados/fachadas2.js",
  "./v6/dados/fachadas3.js",
  "./v6/dados/fachadas4.js",
  "./v6/dados/mapa.js",
  "./v6/dados/v/hatch_baixo.js",
  "./v6/dados/v/naked_parada.js",
  "./v6/dados/v/picape_baixo.js",
  "./v6/dados/v/r_hatch_baixo.js",
  "./v6/dados/v/sedan_baixo.js",
  "./v6/dados/v/suv_baixo.js",
  "./v6/dados/v/trail_parada.js",
  "./v6/img/canaviais.jpg",
  "./v6/img/centro.jpg",
  "./v6/img/comercio.jpg",
  "./v6/img/final.jpg",
  "./v6/img/florips.jpg",
  "./v6/img/matriz.jpg",
  "./v6/img/mercado.jpg",
  "./v6/img/passarela.jpg",
  "./v6/img/ponta.jpg",
  "./v6/img/saojoao.jpg",
  "./v6/img/serra.jpg"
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
