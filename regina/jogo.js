'use strict';
/* Aprendendo com a Regina — versão 2. Tudo roda no aparelho: nada é enviado nem guardado. */

const $ = s => document.querySelector(s);
const painel = $('#painel'), fundo = $('#fundo'), placar = $('#placar'), festa = $('#festa');
const btnSom = $('#btn-som'), btnCasa = $('#btn-casa');

/* ---------- Conteúdo (fácil de aumentar depois) ---------- */

// x e y dizem onde está o rosto da Regina em cada imagem (0 a 1); "sobe" levanta a imagem no celular em pé
const CENARIOS = {
  sala:       { img: 'sala-de-aula',          x: .445, y: .255 },
  jardim:     { img: 'jardim-das-cores',      x: .475, y: .19 },
  biblioteca: { img: 'biblioteca-das-letras', x: .495, y: .26 },
  fazendinha: { img: 'fazendinha',            x: .333, y: .23 },
  mar:        { img: 'fundo-do-mar',          x: .465, y: .32, sobe: .06 },
  espaco:     { img: 'espaco',                x: .43,  y: .255 },
};

// "longe": cores parecidas que não aparecem juntas, para não confundir
const CORES = [
  { id: 'vermelho', fala: 'vermelha', cor: '#e8202a', longe: ['laranja', 'rosa'] },
  { id: 'azul',     fala: 'azul',     cor: '#1769e0', longe: ['roxo'] },
  { id: 'amarelo',  fala: 'amarela',  cor: '#ffd60a', longe: ['laranja'] },
  { id: 'verde',    fala: 'verde',    cor: '#1fa83c', longe: [] },
  { id: 'rosa',     fala: 'rosa',     cor: '#ff7ac0', longe: ['vermelho', 'roxo'] },
  { id: 'roxo',     fala: 'roxa',     cor: '#7b2fc4', longe: ['azul', 'rosa', 'preto'] },
  { id: 'laranja',  fala: 'laranja',  cor: '#ff8a00', longe: ['vermelho', 'amarelo'] },
  { id: 'preto',    fala: 'preta',    cor: '#1c1a22', longe: ['roxo'] },
  { id: 'branco',   fala: 'branca',   cor: '#ffffff', longe: [] },
];

// "som": como a voz deve dizer o nome da letra
const VOGAIS = [
  { id: 'A', som: 'á', palavra: 'Abelha',   img: 'abelha' },
  { id: 'E', som: 'é', palavra: 'Elefante', img: 'elefante' },
  { id: 'I', som: 'í', palavra: 'Ilha',     img: 'ilha' },
  { id: 'O', som: 'ó', palavra: 'Ovo',      img: 'ovo' },
  { id: 'U', som: 'ú', palavra: 'Uva',      img: 'uva' },
];
const CONSOANTES = [
  { id: 'B', som: 'bê',  palavra: 'Bola',      img: 'bola' },
  { id: 'C', som: 'cê',  palavra: 'Casa',      img: 'casa' },
  { id: 'D', som: 'dê',  palavra: 'Dado',      img: 'dado' },
  { id: 'F', som: 'éfe', palavra: 'Flor',      img: 'flor' },
  { id: 'G', som: 'gê',  palavra: 'Gato',      img: 'gato' },
  { id: 'L', som: 'éle', palavra: 'Leão',      img: 'leao' },
  { id: 'M', som: 'ême', palavra: 'Macaco',    img: 'macaco' },
  { id: 'P', som: 'pê',  palavra: 'Pato',      img: 'pato' },
  { id: 'S', som: 'ésse', palavra: 'Sapo',     img: 'sapo' },
  { id: 'T', som: 'tê',  palavra: 'Tartaruga', img: 'tartaruga' },
  { id: 'V', som: 'vê',  palavra: 'Vaca',      img: 'vaca' },
];
const LETRAS = [...VOGAIS, ...CONSOANTES];

const INGLES = [
  { id: 'cat',   pt: 'gato',     img: 'gato' },
  { id: 'dog',   pt: 'cachorro', img: 'cachorro' },
  { id: 'sun',   pt: 'sol',      img: 'sol' },
  { id: 'apple', pt: 'maçã',     img: 'maca' },
  { id: 'fish',  pt: 'peixe',    img: 'peixe' },
  { id: 'bird',  pt: 'pássaro',  img: 'passaro' },
];

const MAR = [
  { id: 'fish',     pt: 'peixe',          img: 'peixe' },
  { id: 'turtle',   pt: 'tartaruga',      img: 'tartaruga' },
  { id: 'octopus',  pt: 'polvo',          img: 'polvo' },
  { id: 'starfish', pt: 'estrela-do-mar', img: 'estrela-do-mar' },
  { id: 'crab',     pt: 'caranguejo',     img: 'caranguejo' },
  { id: 'whale',    pt: 'baleia',         img: 'baleia' },
];

// "fala" conta estrelas, por isso no feminino: uma, duas...
const NUMEROS = [
  { id: 1, fala: 'uma' }, { id: 2, fala: 'duas' }, { id: 3, fala: 'três' }, { id: 4, fala: 'quatro' }, { id: 5, fala: 'cinco' },
];

const ELOGIOS = ['Muito bem!', 'Isso mesmo!', 'Que legal!', 'Parabéns!'];
const TINTAS = ['#d6246e', '#1769e0', '#0b8a4b', '#7b2fc4', '#d9480f'];

/* ---------- Ajudantes ---------- */

const sorteia = l => l[Math.floor(Math.random() * l.length)];
const embaralha = l => {
  const a = [...l];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const desenho = n => `<img src="public/desenhos/${n}.webp" alt="" draggable="false">`;
const ESTRELA = '<path d="M12 1.6l3.2 6.7 7.3 1-5.3 5.1 1.3 7.3L12 18.2l-6.5 3.5 1.3-7.3L1.5 9.3l7.3-1z" stroke-linejoin="round"/>';
const estrela = (classe = '', estilo = '') => `<svg viewBox="0 0 24 24" class="${classe}" style="${estilo}">${ESTRELA}</svg>`;

/* ---------- Voz e sons ---------- */

const temVoz = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
let somLigado = true, vozes = [], audio = null, falaAtual = 0;
const guardadas = new Set(); // evita que o navegador descarte a fala no meio

function carregaVozes() { try { vozes = speechSynthesis.getVoices(); } catch { vozes = []; } }
if (temVoz) {
  carregaVozes();
  speechSynthesis.addEventListener?.('voiceschanged', carregaVozes);
}

function escolheVoz(idioma) {
  const curto = idioma.slice(0, 2), norma = v => v.lang.replace('_', '-').toLowerCase();
  const boas = vozes.filter(v => norma(v).startsWith(curto));
  const nota = v => (norma(v) === idioma.toLowerCase() ? 4 : 0)
    + (/francisca|thalita|maria|luciana|leila|yara|jenny|aria|ana|zira|samantha|female|google/i.test(v.name) ? 2 : 0)
    + (/natural|neural|enhanced|premium/i.test(v.name) ? 1 : 0);
  return boas.sort((a, b) => nota(b) - nota(a))[0];
}

function calaVoz() { falaAtual++; if (temVoz) speechSynthesis.cancel(); }

// Fala uma lista [idioma, texto]. Sempre termina, mesmo sem voz no aparelho.
function fala(partes, maximo = 6000) {
  calaVoz();
  const vez = falaAtual;
  if (!somLigado || !temVoz) return Promise.resolve();
  const lista = [];
  for (const [idioma, texto] of partes) {
    const voz = escolheVoz(idioma);
    if (vozes.length && !voz) continue; // sem voz desse idioma: fica só o texto
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = voz ? voz.lang : idioma;
    if (voz) u.voice = voz;
    u.rate = idioma === 'en-US' ? .75 : .92;
    u.pitch = 1.15;
    lista.push(u);
  }
  if (!lista.length) return Promise.resolve();
  return new Promise(fim => {
    const limite = setTimeout(fim, maximo);
    const pronto = () => { clearTimeout(limite); fim(); };
    lista.forEach((u, i) => {
      guardadas.add(u);
      u.onend = u.onerror = () => {
        guardadas.delete(u);
        if (i === lista.length - 1 || vez !== falaAtual) pronto();
      };
    });
    // pequena pausa: alguns navegadores engolem a fala logo depois do cancel()
    setTimeout(() => {
      if (vez !== falaAtual) return pronto();
      lista.forEach(u => speechSynthesis.speak(u));
    }, 60);
  });
}

function nota(freq, quando, dura, volume = .16, tipo = 'triangle') {
  if (!somLigado) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const t = audio.currentTime + quando, o = audio.createOscillator(), g = audio.createGain();
    o.type = tipo; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(volume, t + .02);
    g.gain.exponentialRampToValueAtTime(.001, t + dura);
    o.connect(g).connect(audio.destination);
    o.start(t); o.stop(t + dura);
  } catch { /* sem áudio, o jogo segue */ }
}
const somCerto = () => [523, 659, 784, 1047].forEach((f, i) => nota(f, i * .09, .35));
const somQuase = () => { nota(392, 0, .22, .09, 'sine'); nota(440, .16, .28, .09, 'sine'); };
const somFinal = () => [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => nota(f, i * .14, .4));

/* ---------- Cenário: o rosto da Regina fica sempre à vista ---------- */

let cena = CENARIOS.sala;
function ajustaCenario() {
  const L = innerWidth, A = innerHeight;
  const l = fundo.naturalWidth || 1792, a = fundo.naturalHeight || 1344;
  const deitado = L >= A, alvo = deitado ? .25 : .5;
  const sobe = deitado ? 0 : cena.sobe || 0;
  const e = Math.max(L / l, A * (1 + sobe) / a, L * alvo / (cena.x * l), L * (1 - alvo) / ((1 - cena.x) * l));
  const topo = deitado ? Math.min(Math.max(cena.y * a * e - A * .38, 0), a * e - A) : A * sobe;
  fundo.style.width = l * e + 'px';
  fundo.style.height = a * e + 'px';
  fundo.style.transform = `translate(${L * alvo - cena.x * l * e}px,${-topo}px)`;
}
function mudaCenario(nome) {
  cena = CENARIOS[nome];
  const url = `public/cenarios/${cena.img}.webp`;
  if (fundo.getAttribute('src') !== url) fundo.src = url;
  ajustaCenario();
}
fundo.addEventListener('load', ajustaCenario);
addEventListener('resize', ajustaCenario);
addEventListener('scroll', () => scrollTo(0, 0)); // a tela nunca rola

function soltaEstrelas(x, y, quantas) {
  let h = '';
  for (let i = 0; i < quantas; i++) {
    const ang = Math.random() * 6.28, d = 90 + Math.random() * Math.min(innerWidth, innerHeight) * .5;
    h += estrela('', `left:${x}px;top:${y}px;--x:${Math.cos(ang) * d}px;--y:${Math.sin(ang) * d - 40}px;` +
      `--t:${22 + Math.random() * 34}px;--r:${Math.random() * 500 - 250}deg;--d:${1 + Math.random() * .8}s;` +
      `--c:${sorteia(['#ffb800', '#ffd21f', '#ff7ac0', '#4cc9f0', '#ffffff'])}`);
  }
  festa.innerHTML = h;
}

/* ---------- As brincadeiras ---------- */

const pausa = ms => new Promise(f => setTimeout(f, ms));

// Brincadeira de palavra em inglês: serve para a fazendinha e para o fundo do mar
const palavras = (cenario, lista) => ({
  cenario,
  rodadas: () => embaralha(lista),
  opcoes: p => [p, ...embaralha(lista.filter(o => o !== p)).slice(0, 2)],
  balao: p => `${desenho(p.img)}<span>Toque no desenho:<big>${p.id}</big></span>`,
  pede: p => [['pt-BR', 'Toque no desenho:'], ['en-US', p.id]],
  botao: p => ({ classe: 'carta', estilo: '', html: desenho(p.img), nome: p.pt }),
  acerto: (p, elogio) => [['pt-BR', elogio], ['en-US', p.id], ['pt-BR', p.pt]],
  premio: p => `${desenho(p.img)}<em>${p.id}</em><small>${p.pt}</small>`,
});

// Acende as estrelas uma de cada vez. "emVoz": a Regina conta junto.
let contagem = 0;
async function contaEstrelas(emVoz) {
  const minha = ++contagem, vale = () => minha === contagem;
  const estrelas = [...painel.querySelectorAll('.ceu > span')];
  estrelas.forEach(e => e.classList.remove('acesa', 'pisca'));
  for (const [i, e] of estrelas.entries()) {
    if (!vale()) return false;
    void e.offsetWidth;
    e.classList.add(emVoz ? 'acesa' : 'pisca');
    if (!emVoz) nota(523 + i * 60, 0, .25, .07, 'sine');
    await Promise.all([pausa(emVoz ? 750 : 650), emVoz && fala([['pt-BR', NUMEROS[i].fala]], 2500)]);
  }
  return vale();
}

const JOGOS = {
  cores: {
    cenario: 'jardim',
    rodadas: () => embaralha([...CORES.slice(0, 7), sorteia(CORES.slice(7))]),
    opcoes: c => {
      const lista = [c];
      for (const o of embaralha(CORES))
        if (lista.length < 3 && lista.every(x => x !== o && !x.longe.includes(o.id) && !o.longe.includes(x.id))) lista.push(o);
      return lista;
    },
    balao: c => `Toque na cor ${c.fala}!`,
    pede: c => [['pt-BR', `Toque na cor ${c.fala}!`]],
    botao: c => ({ classe: 'bolha' + (c.id === 'branco' ? ' branca' : ''), estilo: `--c:${c.cor}`, html: '', nome: c.id }),
    acerto: (c, elogio) => [['pt-BR', `${elogio} Cor ${c.fala}!`]],
  },
  abc: {
    cenario: 'biblioteca',
    rodadas: () => [...embaralha(VOGAIS), ...embaralha(CONSOANTES).slice(0, 3)],
    opcoes: l => [l, ...embaralha(LETRAS.filter(o => o !== l)).slice(0, 2)],
    balao: l => `Toque na letra ${l.id}!`,
    pede: l => [['pt-BR', `Toque na letra ${l.som}!`]],
    botao: (l, i) => ({ classe: 'carta', estilo: `--c:${TINTAS[(i + rodada) % TINTAS.length]}`, html: `<span>${l.id}</span>`, nome: 'letra ' + l.id }),
    acerto: (l, elogio) => [['pt-BR', `${elogio} ${l.som}, de ${l.palavra}!`]],
    premio: l => `${desenho(l.img)}<em>${l.id}</em> de <em>${l.palavra[0]}</em>${l.palavra.slice(1)}`,
  },
  ingles: palavras('fazendinha', INGLES),
  mar: palavras('mar', MAR),
  espaco: {
    cenario: 'espaco',
    rodadas: () => { // começa com poucas estrelas e nunca repete o mesmo número em seguida
      const l = [...embaralha(NUMEROS.slice(0, 3)), ...embaralha(NUMEROS.slice(3))];
      while (l.length < 8) l.push(sorteia(NUMEROS.filter(n => !l.slice(-2).includes(n))));
      return l;
    },
    opcoes: n => [n, ...embaralha(NUMEROS.filter(o => o !== n)).slice(0, 2)].sort((a, b) => a.id - b.id),
    emOrdem: true,
    balao: () => 'Quantas estrelas você vê?',
    pede: () => [['pt-BR', 'Quantas estrelas você vê?']],
    meio: n => `<div class="ceu" role="img" aria-label="Estrelas para contar">${`<span>${desenho('estrela')}<b></b></span>`.repeat(n.id)}</div>`,
    botao: (n, i) => ({ classe: 'carta numero', estilo: `--c:${TINTAS[(i + rodada) % TINTAS.length]}`, html: `<span>${n.id}</span>`, nome: String(n.id) }),
    async quase(balao) {
      balao.textContent = 'Quase! Vamos contar de novo';
      const vez = ++contagem;
      await Promise.all([pausa(700), fala([['pt-BR', 'Quase! Vamos contar de novo.']])]);
      if (vez === contagem) contaEstrelas(false);
    },
    async festeja(n, balao) {
      await pausa(900);
      if (!await contaEstrelas(true)) return;
      const frase = `${n.fala} ${n.id > 1 ? 'estrelas' : 'estrela'}!`;
      balao.textContent = frase[0].toUpperCase() + frase.slice(1);
      await Promise.all([pausa(1500), fala([['pt-BR', frase]])]);
    },
    acerto: (n, elogio) => [['pt-BR', elogio]],
  },
};

let jogo = null, lista = [], rodada = 0, travado = false, partida = 0, repete = null;

function desenhaPlacar() {
  placar.innerHTML = lista.map((_, i) => estrela(i < rodada ? 'cheia' : '')).join('');
  placar.setAttribute('aria-label', `${rodada} de ${lista.length} estrelinhas`);
}

function inicio() {
  partida++; contagem++; calaVoz(); jogo = null; repete = null; lista = [];
  mudaCenario('sala');
  btnCasa.hidden = true; placar.innerHTML = ''; placar.hidden = true;
  painel.className = 'inicio';
  painel.innerHTML = `<h1>Aprendendo <b>com a Regina</b></h1>
    <nav class="menu cinco">
      <button class="grande" data-jogo="cores" style="--c:#d6246e;--s:#9c1550">${desenho('paleta')}Cores</button>
      <button class="grande" data-jogo="abc" style="--c:#1769e0;--s:#0f489c">${desenho('abelha')}ABC</button>
      <button class="grande" data-jogo="ingles" style="--c:#138a3e;--s:#0b5f2a">${desenho('gato')}Inglês</button>
      <button class="grande" data-jogo="mar" style="--c:#0b7d93;--s:#075564">${desenho('polvo')}Fundo do Mar</button>
      <button class="grande" data-jogo="espaco" style="--c:#6a2fc0;--s:#481c8a">${desenho('foguete')}Espaço</button>
    </nav>`;
  painel.querySelectorAll('[data-jogo]').forEach(b => b.onclick = () => comeca(b.dataset.jogo));
}

function comeca(nome) {
  partida++; contagem++; jogo = JOGOS[nome]; jogo.nome = nome;
  lista = jogo.rodadas(); rodada = 0;
  mudaCenario(jogo.cenario);
  btnCasa.hidden = false; placar.hidden = false;
  painel.className = '';
  mostraRodada();
}

function mostraRodada() {
  travado = false; contagem++;
  const certo = lista[rodada], sorteadas = jogo.opcoes(certo), opcoes = jogo.emOrdem ? sorteadas : embaralha(sorteadas);
  desenhaPlacar();
  painel.innerHTML = '<button class="balao" aria-live="polite"></button>' + (jogo.meio ? jogo.meio(certo) : '') + '<div class="opcoes"></div>';
  painel.classList.toggle('contar', !!jogo.meio);
  const balao = painel.firstChild, area = painel.lastChild;
  balao.innerHTML = jogo.balao(certo);
  opcoes.forEach((o, i) => {
    const d = jogo.botao(o, i), b = document.createElement('button');
    b.className = 'opcao ' + d.classe;
    b.style.cssText = d.estilo;
    b.innerHTML = d.html;
    b.setAttribute('aria-label', d.nome);
    if (o === certo) b.dataset.certo = '';
    b.onclick = () => o === certo ? acertou(b, balao, area, certo) : errou(balao, area);
    area.append(b);
  });
  repete = () => { if (!travado) { contagem++; balao.innerHTML = jogo.balao(certo); fala(jogo.pede(certo)); } };
  balao.onclick = repete;
  fala(jogo.pede(certo));
}

function errou(balao, area) {
  if (travado) return;
  somQuase();
  if (jogo.quase) return jogo.quase(balao);
  balao.textContent = 'Quase! Tenta de novo';
  fala([['pt-BR', 'Quase! Tenta de novo.']]);
  const certa = area.querySelector('[data-certo]');
  certa.classList.remove('dica'); void certa.offsetWidth; certa.classList.add('dica');
}

async function acertou(botao, balao, area, certo) {
  if (travado) return;
  travado = true; contagem++;
  const minha = partida, elogio = rodada === 0 ? ELOGIOS[0] : sorteia(ELOGIOS);
  const r = botao.getBoundingClientRect();
  soltaEstrelas(r.left + r.width / 2, r.top + r.height / 2, 26);
  somCerto();
  rodada++; desenhaPlacar();
  balao.textContent = elogio;
  for (const b of area.children) b.classList.add(b === botao ? 'certa' : 'some');
  if (jogo.premio) setTimeout(() => {
    if (minha !== partida) return;
    const p = document.createElement('div');
    p.className = 'premio'; p.innerHTML = jogo.premio(certo);
    area.replaceWith(p);
  }, 550);
  const espera = new Promise(f => setTimeout(f, jogo.premio ? 3000 : 2000));
  await new Promise(f => setTimeout(f, 380)); // deixa o som alegre tocar antes da voz
  if (minha !== partida) return;
  await Promise.all([jogo.festeja ? 0 : espera, fala(jogo.acerto(certo, elogio))]);
  if (minha !== partida) return;
  if (jogo.festeja) await jogo.festeja(certo, balao);
  if (minha !== partida) return;
  rodada < lista.length ? mostraRodada() : parabens();
}

function parabens() {
  const n = lista.length;
  placar.hidden = true;
  painel.className = '';
  painel.innerHTML = `<section class="fim"><h2>Parabéns!</h2>
      <div class="ganhas">${lista.map((_, i) => estrela('', `animation-delay:${i * .12}s`)).join('')}</div>
      <p>Você ganhou ${n} estrelinhas!</p></section>
    <div class="menu">
      <button class="grande" id="denovo" style="--c:#138a3e;--s:#0b5f2a">Jogar de novo</button>
      <button class="grande" id="voltar" style="--c:#1769e0;--s:#0f489c">Voltar</button>
    </div>`;
  $('#denovo').onclick = () => comeca(jogo.nome);
  $('#voltar').onclick = inicio;
  soltaEstrelas(innerWidth / 2, innerHeight * .45, 45);
  somFinal();
  const texto = [['pt-BR', `Parabéns! Você ganhou ${n} estrelinhas!`]];
  repete = () => fala(texto);
  const minha = partida;
  setTimeout(() => { if (minha === partida) fala(texto); }, 1100);
}

/* ---------- Botões fixos ---------- */

function mostraSom() {
  btnSom.classList.toggle('mudo', !somLigado);
  btnSom.setAttribute('aria-label', somLigado ? 'Desligar o som' : 'Ligar o som');
}
btnSom.onclick = () => {
  somLigado = !somLigado;
  mostraSom();
  if (!somLigado) return calaVoz();
  repete ? repete() : fala([['pt-BR', 'Oi! Eu sou a Regina. Vamos aprender brincando?']]);
};
btnCasa.onclick = inicio;
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('visibilitychange', () => { if (document.hidden) calaVoz(); });
addEventListener('pagehide', calaVoz);

mostraSom();
inicio();

// Adianta as imagens para não piscar na primeira rodada
addEventListener('load', () => {
  [...Object.values(CENARIOS).map(c => `cenarios/${c.img}`), ...[...LETRAS, ...INGLES, ...MAR, { img: 'estrela' }].map(o => `desenhos/${o.img}`)]
    .forEach(n => { new Image().src = `public/${n}.webp`; });
});
