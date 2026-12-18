import re,shutil,os,json,asyncio
R='/home/claude/joguinhos/'
J={
'quiz':dict(nome='Quiz do Saber',curto='Quiz',desc='Perguntas de geografia, ciências, história, Bíblia e muito mais.',
 ajuda=('Responder 10 perguntas e fazer o máximo de pontos.',['Escolha o assunto e clique em Começar.','Clique na resposta ou aperte as teclas 1, 2, 3 e 4.'],['Escolha o assunto e toque em Começar.','Toque na resposta certa.','Toque em Ouvir para o aparelho ler a pergunta.'],['As perguntas difíceis valem mais.','Tirar duas e Trocar pergunta servem uma vez por partida.','Sem pressa tira o relógio: bom para crianças menores.'])),
'foguete':dict(nome='Foguete da Tabuada',curto='Foguete',desc='Acerte as contas e leve o foguete até Netuno!',
 ajuda=('Acertar as contas para o foguete não ficar sem combustível.',['Escolha a conta e o nível.','Clique no resultado ou aperte as teclas 1, 2, 3 e 4.'],['Escolha a conta e o nível.','Toque no resultado certo.'],['A cada 5 acertos você chega a um lugar novo.','Acertos seguidos valem mais pontos.','No final aparecem as contas para treinar.'])),
'palavra':dict(nome='Palavra Secreta',curto='Palavra',desc='Descubra a palavra pela dica antes que os balões estourem.',
 ajuda=('Descobrir a palavra antes de os balões do ursinho acabarem.',['Leia a dica e clique nas letras, ou use o teclado.'],['Leia a dica e toque nas letras.'],['Comece pelas vogais: A, E, I, O, U.','O A serve também para Á, Ã e Â, e o C serve para Ç.','Cada palavra descoberta devolve um balão.'])),
}
ICON={
'quiz':'<path d="M120 120h272a44 44 0 0 1 44 44v150a44 44 0 0 1-44 44H262l-78 70v-70h-64a44 44 0 0 1-44-44V164a44 44 0 0 1 44-44z" fill="#fff"/><path d="M204 206q0-46 52-46t52 42q0 30-34 46-18 9-18 28" fill="none" stroke="#7c3aed" stroke-width="30" stroke-linecap="round"/><circle cx="256" cy="322" r="18" fill="#f472b6"/>',
'foguete':'<g fill="#fff"><circle cx="92" cy="110" r="7"/><circle cx="420" cy="90" r="9"/><circle cx="440" cy="300" r="6"/><circle cx="80" cy="330" r="8"/></g><g transform="rotate(28 256 256)"><path d="M226 352q30 120 60 0z" fill="#f97316"/><path d="M238 352q18 66 36 0z" fill="#fde047"/><path d="M206 250q-62 46-48 122l54-38z M306 250q62 46 48 122l-54-38z" fill="#a78bfa"/><path d="M256 66c78 72 74 200 42 290h-84c-32-90-36-218 42-290z" fill="#fff"/><path d="M256 66c34 32 50 62 57 98H199c7-36 23-66 57-98z" fill="#f472b6"/><circle cx="256" cy="226" r="46" fill="#312e81"/></g><path d="M234 208l36 36m0-36l-36 36" stroke="#67e8f9" stroke-width="13" stroke-linecap="round"/>',
'palavra':'<g stroke="#fff" stroke-width="5"><path d="M166 210L256 330M256 190V330M346 210L256 330"/></g><ellipse cx="256" cy="130" rx="54" ry="66" fill="#fbbf24"/><ellipse cx="160" cy="160" rx="54" ry="66" fill="#f472b6"/><ellipse cx="352" cy="160" rx="54" ry="66" fill="#4ade80"/><g font-family="Baloo 2" font-weight="800" font-size="72" fill="#1d1147" text-anchor="middle"><text x="160" y="184">A</text><text x="256" y="154">B</text><text x="352" y="184">C</text></g><g fill="#fff"><rect x="92" y="342" width="96" height="100" rx="18"/><rect x="208" y="342" width="96" height="100" rx="18"/><rect x="324" y="342" width="96" height="100" rx="18"/></g><g fill="#7c3aed"><rect x="112" y="412" width="56" height="10" rx="5"/><rect x="228" y="412" width="56" height="10" rx="5"/><rect x="344" y="412" width="56" height="10" rx="5"/></g>',
}
rd=lambda p:open(p,encoding='utf8').read()
li=lambda a:'<ul>'+''.join(f'<li>{x}</li>' for x in a)+'</ul>'
aj0=rd('ajuda.html'); memsw=rd(R+'memoria/sw.js'); memman=json.loads(rd(R+'memoria/manifest.webmanifest'))
def w(p,s): open(p,'w',encoding='utf8').write(s)
for k,j in J.items():
    d=R+k+'/'; os.makedirs(d+'icons',exist_ok=True)
    shutil.copytree(R+'memoria/fonts',d+'fonts',dirs_exist_ok=True); shutil.copy(R+'memoria/fonts.css',d)
    o,pc,cel,dic=j['ajuda']
    card=f'<h2 id="ajudaTit">Como jogar: {j["nome"]}</h2>\n<p>{o}</p>\n<h3>No computador</h3>{li(pc)}\n<h3>No celular</h3>{li(cel)}\n<h3>Dicas</h3>{li(dic)}\n'
    aj=re.sub(r'<h2 id="ajudaTit">.*?(?=<button id="ajudaFechar")',lambda m:card,aj0,flags=re.S)
    # o ? vai para o topo, para não ficar por cima das respostas
    aj=re.sub(r'#ajudaBtn\{.*?\}\n','',aj); aj=aj.replace('<button id="ajudaBtn" aria-label="Como jogar" title="Como jogar">❓</button>\n','')
    h=rd('casca.html').replace('<button class="icon-btn" id="soundBtn"','<button class="icon-btn" id="ajudaBtn" aria-label="Como jogar" title="Como jogar">❓</button>\n    <button class="icon-btn" id="soundBtn"')
    for a,b in dict(BASECSS=rd('base.css'),CSS=rd(k+'/style.css'),CORPO=rd(k+'/corpo.html'),RANKING=rd('ranking.js'),COMUM=rd('comum.js'),JS=rd(k+'/game.js'),INSTALAR=rd('instalar.html'),AJUDA=aj,NOME=j['nome'],CURTO=j['curto'],DESC=j['desc'],SLUG=k).items(): h=h.replace('@@'+a+'@@',b)
    assert '@@' not in h; w(d+'index.html',h)
    w(d+'sw.js',memsw.replace('joguinho-memoria-','joguinho-'+k+'-').replace("'v28'","'v1'"))
    m=dict(memman,name=j['nome'],short_name=j['curto'],description=j['desc']); w(d+'manifest.webmanifest',json.dumps(m,ensure_ascii=False,indent=2))
    w(d+'icons/icon.svg',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b2d86"/><stop offset="1" stop-color="#0f1026"/></linearGradient></defs><rect width="512" height="512" fill="url(#bg)"/>{ICON[k]}</svg>')
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for k in J:
        for n,t in (('icon-512',512),('icon-192',192),('apple-touch-icon',180)):
            pg=b.new_page(viewport=dict(width=t,height=t))
            pg.goto('file://'+R+k+'/fonts.css'); 
            w('/tmp/ic.html','<link rel=stylesheet href="'+R+k+'/fonts.css"><style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>'+rd(R+k+'/icons/icon.svg'))
            pg.goto('file:///tmp/ic.html'); pg.evaluate('document.fonts.load("800 72px \\"Baloo 2\\"")'); pg.wait_for_timeout(150); pg.screenshot(path=R+k+f'/icons/{n}.png'); pg.close()
    b.close()
# página inicial
p=R+'index.html'; s=rd(p)
if 'href="quiz/"' not in s:
    c=''.join(f'<a class="card" href="{k}/"><img src="{k}/icons/icon-192.png" alt="" width="72" height="72"><span><span class="t">{j["nome"]}</span><br><span class="d">{j["desc"]}</span><span class="lead" id="lead-{k}"></span></span></a>\n' for k,j in J.items())
    s=s.replace('<main class="grid">\n','<main class="grid">\n'+c,1)
    s=s.replace('  lead("cobrinha","cobrinha",false,"");','  lead("quiz","quiz",false," pontos"); lead("foguete","foguete",false," pontos"); lead("palavra","palavra",false," pontos");\n  lead("cobrinha","cobrinha",false,"");',1); w(p,s)
    p=R+'sw.js'; s=rd(p); fs=[l.strip().strip(',').strip('"') for l in s.splitlines() if l.strip().startswith('"./memoria/')]
    assert len(fs)==14,len(fs)
    s=s.replace("'v28'","'v29'").replace('  "./cobrinha/",\n',''.join(f'  "{f.replace("./memoria/","./"+k+"/")}",\n' for k in J for f in fs)+'  "./cobrinha/",\n',1); w(p,s)
    p=R+'LEIA-ME.txt'; s=rd(p)
    s=s.replace('- domino/ .......... Dominó\n','- quiz/ .............. Quiz do Saber (120 perguntas de 8 assuntos)\n- foguete/ ........... Foguete da Tabuada (contas)\n- palavra/ ........... Palavra Secreta (descobrir palavras pela dica)\n- domino/ .......... Dominó\n',1).replace('mostra os 27 jogos','mostra os 30 jogos'); w(p,s)
