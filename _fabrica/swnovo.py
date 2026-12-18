VELHO="""  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {"""
NOVO="""  // A página do jogo vem da internet, para abrir sempre a versão nova. Sem internet, ou se demorar, usa a guardada.
  if (req.mode === 'navigate') {
    const rede = fetch(req, { cache: 'no-cache' }).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    });
    const guardada = () => caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true })).then((r) => r || caches.match(req, { ignoreSearch: true }));
    const demora = new Promise((ok) => setTimeout(ok, 3000)).then(guardada).then((r) => r || rede);
    e.respondWith(Promise.race([rede, demora]).catch(() => guardada().then((r) => r || caches.match('./index.html'))));
    e.waitUntil(rede.catch(() => {}));
    return;
  }
"""+VELHO
