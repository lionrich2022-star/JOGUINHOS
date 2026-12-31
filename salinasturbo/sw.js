/* Service worker: guarda o jogo no aparelho para funcionar offline.
   O basico e guardado ao instalar; texturas, fotos e veiculos entram conforme sao usados.
   A pasta v4/ nunca muda de conteudo: cada versao nova do jogo ganha outra pasta (v3, v4...) e outro numero em CACHE. */
const PREFIX = 'joguinho-salinasturbo-';
const CACHE = PREFIX + 'v4';
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./v4/js/carros.js",
  "./v4/js/carvel.js",
  "./v4/js/casacor.js",
  "./v4/js/chuva.js",
  "./v4/js/cidade.js",
  "./v4/js/esquinas.js",
  "./v4/js/frota.js",
  "./v4/js/igreja.js",
  "./v4/js/itens.js",
  "./v4/js/jogo.js",
  "./v4/js/lojasflo.js",
  "./v4/js/lojasflo2.js",
  "./v4/js/mapa.js",
  "./v4/js/mundo.js",
  "./v4/js/oficina.js",
  "./v4/js/passeio.js",
  "./v4/js/pecas.js",
  "./v4/js/pista.js",
  "./v4/js/posto.js",
  "./v4/js/real.js",
  "./v4/js/real2.js",
  "./v4/js/real3.js",
  "./v4/js/real4.js",
  "./v4/js/real5.js",
  "./v4/js/ruas.js",
  "./v4/js/som.js",
  "./v4/js/texturas.js",
  "./v4/js/util.js",
  "./v4/js/veiculos.js",
  "./v4/js/visual.js",
  "./v4/lib/saira-500.woff2",
  "./v4/lib/saira-700.woff2",
  "./v4/lib/saira-800.woff2",
  "./v4/lib/three.js",
  "./v4/dados/arvores.js",
  "./v4/dados/carro.js",
  "./v4/dados/fachadas.js",
  "./v4/dados/fachadas2.js",
  "./v4/dados/fachadas3.js",
  "./v4/dados/fachadas4.js",
  "./v4/dados/mapa.js",
  "./v4/dados/v/hatch_baixo.js",
  "./v4/dados/v/naked_parada.js",
  "./v4/dados/v/picape_baixo.js",
  "./v4/dados/v/r_hatch_baixo.js",
  "./v4/dados/v/sedan_baixo.js",
  "./v4/dados/v/suv_baixo.js",
  "./v4/dados/v/trail_parada.js",
  "./v4/img/canaviais.jpg",
  "./v4/img/centro.jpg",
  "./v4/img/comercio.jpg",
  "./v4/img/final.jpg",
  "./v4/img/florips.jpg",
  "./v4/img/matriz.jpg",
  "./v4/img/mercado.jpg",
  "./v4/img/passarela.jpg",
  "./v4/img/ponta.jpg",
  "./v4/img/saojoao.jpg",
  "./v4/img/serra.jpg"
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
