import sys,re,shutil,os,json,asyncio
R='/home/claude/joguinhos/'
J={
'quiz':dict(nome='Quiz do Saber',curto='Quiz',desc='Perguntas de geografia, ciências, história, Bíblia e muito mais.',
 ajuda=('Responder 10 perguntas e fazer o máximo de pontos.',['Escolha o assunto e clique em Começar.','Clique na resposta ou aperte as teclas 1, 2, 3 e 4.'],['Escolha o assunto e toque em Começar.','Toque na resposta certa.','Toque em Ouvir para o aparelho ler a pergunta.'],['As perguntas difíceis valem mais.','Tirar duas e Trocar pergunta servem uma vez por partida.','Sem pressa tira o relógio: bom para crianças menores.'])),
'foguete':dict(nome='Foguete da Tabuada',curto='Foguete',desc='Acerte as contas e leve o foguete até Netuno!',
 ajuda=('Acertar as contas para o foguete não ficar sem combustível.',['Escolha a conta e o nível.','Clique no resultado ou aperte as teclas 1, 2, 3 e 4.'],['Escolha a conta e o nível.','Toque no resultado certo.'],['A cada 5 acertos você chega a um lugar novo.','Acertos seguidos valem mais pontos.','No final aparecem as contas para treinar.'])),
'palavra':dict(nome='Palavra Secreta',curto='Palavra',desc='Descubra a palavra pela dica antes que os balões estourem.',
 ajuda=('Descobrir a palavra antes de os balões do ursinho acabarem.',['Leia a dica e clique nas letras, ou use o teclado.'],['Leia a dica e toque nas letras.'],['Comece pelas vogais: A, E, I, O, U.','O A serve também para Á, Ã e Â, e o C serve para Ç.','Cada palavra descoberta devolve um balão.'])),
'duelo':dict(nome='Quiz em Dupla',curto='Dupla',desc='Dois jogadores no mesmo celular: quem acerta primeiro ganha.',leia='dois jogadores, um contra o outro',rank=0,
 ajuda=('Acertar a resposta antes do outro jogador.',['O Jogador 1 usa as teclas 1, 2, 3 e 4.','O Jogador 2 usa as teclas 7, 8, 9 e 0.'],['Ponham o celular na mesa, no meio dos dois.','Cada um toca nas respostas do seu lado.'],['Quem erra espera a próxima pergunta.','São 10 perguntas. Se empatar, tem desempate.'])),
'ingles2':dict(nome='Inglês com a Clarinha 2',curto='Inglês 2',desc='Ouça a palavra em inglês e toque na figura certa.',leia='ouvir em inglês e tocar na figura',
 ajuda=('Descobrir qual figura a Clarinha falou em inglês.',['Ouça a palavra e clique na figura certa.'],['Ouça a palavra e toque na figura certa.','Confira se o volume está ligado.'],['Toque em Ouvir de novo para escutar mais devagar.','Se ficar difícil, toque em Mostrar a palavra.','Repita a palavra em voz alta: ajuda a lembrar.'])),
'cacapalavras':dict(nome='Caça-Palavras',curto='Caça',desc='Ache as palavras escondidas. São 6 temas e 3 tamanhos.',leia='6 temas e 3 tamanhos',
 ajuda=('Achar todas as palavras da lista.',['Arraste o mouse da primeira até a última letra.'],['Passe o dedo da primeira até a última letra.','Ou toque na primeira letra e depois na última.'],['As letras não têm acento: o Ã vira A e o Ç vira C.','No tamanho grande, há palavras de trás para a frente.','Procure primeiro as letras mais raras, como X, Z e J.'])),

'mapa':dict(nome='Mapa do Brasil',curto='Mapa',desc='Conheça os estados, as siglas e as capitais do Brasil.',leia='estados, siglas e capitais',
 ajuda=('Aprender onde fica cada estado, a sigla e a capital.',['Escolha o que quer fazer e clique em Começar.','Clique no estado ou na resposta certa.'],['Escolha o que quer fazer e toque em Começar.','Toque no estado ou na resposta certa.'],['Comece por Explorar o mapa: lá você conhece todos os estados.','Cada cor é uma região do Brasil.','O desenho do mapa é simplificado. Os estados pequenos têm uma bolinha no mar para facilitar o toque.'])),
'mercadinho':dict(nome='Mercadinho',curto='Mercadinho',desc='Pague a compra e dê o troco com dinheiro de brinquedo.',leia='pagar a compra e dar o troco',
 ajuda=('Montar o valor certinho com as notas e moedas.',['Clique no dinheiro para colocar na bandeja.','Clique no dinheiro da bandeja para tirar.','Clique em Pronto! quando o valor estiver certo.'],['Toque no dinheiro para colocar na bandeja.','Toque no dinheiro da bandeja para tirar.','Toque em Pronto! quando o valor estiver certo.'],['Comece pelas notas maiores.','O troco é o que o cliente pagou menos o valor da compra.','Você tem duas chances em cada compra.'])),
'relogio':dict(nome='Que Horas São?',curto='Horas',desc='Aprenda a ler e a montar as horas no relógio de ponteiros.',leia='ler o relógio de ponteiros',
 ajuda=('Ler as horas ou colocar os ponteiros no lugar certo.',['Em Ler as horas, clique na resposta certa.','Em Montar as horas, arraste os ponteiros ou use os botões + e −.'],['Em Ler as horas, toque na resposta certa.','Em Montar as horas, arraste os ponteiros com o dedo ou use os botões + e −.'],['O ponteiro pequeno mostra as horas.','O ponteiro grande mostra os minutos: cada número vale 5.','Na meia hora, o ponteiro pequeno fica no meio de dois números.'])),
'lixo':dict(nome='Separe o Lixo',curto='Lixo',desc='Jogue cada coisa na lixeira certa e ajude a natureza.',leia='reciclagem e cores das lixeiras',
 ajuda=('Colocar cada lixo na lixeira certa antes que ele caia no chão.',['Clique na lixeira certa ou arraste o lixo até ela.'],['Toque na lixeira certa ou arraste o lixo até ela.'],['Azul é papel, vermelho é plástico, verde é vidro e amarelo é metal.','Marrom é orgânico e cinza é o que não dá para reciclar.','Você tem 3 vidas.'])),
}
ICON={
'quiz':'<path d="M120 120h272a44 44 0 0 1 44 44v150a44 44 0 0 1-44 44H262l-78 70v-70h-64a44 44 0 0 1-44-44V164a44 44 0 0 1 44-44z" fill="#fff"/><path d="M204 206q0-46 52-46t52 42q0 30-34 46-18 9-18 28" fill="none" stroke="#7c3aed" stroke-width="30" stroke-linecap="round"/><circle cx="256" cy="322" r="18" fill="#f472b6"/>',
'foguete':'<g fill="#fff"><circle cx="92" cy="110" r="7"/><circle cx="420" cy="90" r="9"/><circle cx="440" cy="300" r="6"/><circle cx="80" cy="330" r="8"/></g><g transform="rotate(28 256 256)"><path d="M226 352q30 120 60 0z" fill="#f97316"/><path d="M238 352q18 66 36 0z" fill="#fde047"/><path d="M206 250q-62 46-48 122l54-38z M306 250q62 46 48 122l-54-38z" fill="#a78bfa"/><path d="M256 66c78 72 74 200 42 290h-84c-32-90-36-218 42-290z" fill="#fff"/><path d="M256 66c34 32 50 62 57 98H199c7-36 23-66 57-98z" fill="#f472b6"/><circle cx="256" cy="226" r="46" fill="#312e81"/></g><path d="M234 208l36 36m0-36l-36 36" stroke="#67e8f9" stroke-width="13" stroke-linecap="round"/>',
'palavra':'<g stroke="#fff" stroke-width="5"><path d="M166 210L256 330M256 190V330M346 210L256 330"/></g><ellipse cx="256" cy="130" rx="54" ry="66" fill="#fbbf24"/><ellipse cx="160" cy="160" rx="54" ry="66" fill="#f472b6"/><ellipse cx="352" cy="160" rx="54" ry="66" fill="#4ade80"/><g font-family="Baloo 2" font-weight="800" font-size="72" fill="#1d1147" text-anchor="middle"><text x="160" y="184">A</text><text x="256" y="154">B</text><text x="352" y="184">C</text></g><g fill="#fff"><rect x="92" y="342" width="96" height="100" rx="18"/><rect x="208" y="342" width="96" height="100" rx="18"/><rect x="324" y="342" width="96" height="100" rx="18"/></g><g fill="#7c3aed"><rect x="112" y="412" width="56" height="10" rx="5"/><rect x="228" y="412" width="56" height="10" rx="5"/><rect x="344" y="412" width="56" height="10" rx="5"/></g>',
'duelo':'<path d="M0 0h512L0 512z" fill="#ec4899" opacity=".85"/><path d="M512 0v512H0z" fill="#3b82f6" opacity=".85"/><g font-family="Baloo 2" font-weight="800" fill="#fff" text-anchor="middle"><text x="140" y="196" font-size="170">?</text><text x="372" y="430" font-size="170">?</text></g><path d="M282 112L196 276h54l-28 124 96-168h-58z" fill="#fde047" stroke="#1d1147" stroke-width="12" stroke-linejoin="round"/>',
'ingles2':'<circle cx="256" cy="256" r="172" fill="#fff"/><g fill="#241309"><circle cx="256" cy="180" r="86"/><circle cx="176" cy="236" r="54"/><circle cx="336" cy="236" r="54"/><circle cx="168" cy="302" r="42"/><circle cx="344" cy="302" r="42"/></g><ellipse cx="256" cy="262" rx="80" ry="86" fill="#d98e4a"/><g fill="#241309"><circle cx="212" cy="196" r="30"/><circle cx="256" cy="186" r="32"/><circle cx="300" cy="196" r="30"/></g><circle cx="226" cy="262" r="13" fill="#241309"/><circle cx="286" cy="262" r="13" fill="#241309"/><path d="M230 302q26 24 52 0" stroke="#8a3b1e" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="296" y="334" width="156" height="104" rx="30" fill="#e23b4e" stroke="#fff" stroke-width="10"/><text x="374" y="411" font-family="Baloo 2" font-weight="800" font-size="72" fill="#fff" text-anchor="middle">ABC</text>',
'cacapalavras':'<rect x="84" y="84" width="344" height="344" rx="40" fill="#fff"/><rect x="104" y="212" width="304" height="88" rx="44" fill="#fde047"/><g font-family="Baloo 2" font-weight="800" font-size="84" fill="#312e81" text-anchor="middle"><text x="156" y="184">R</text><text x="256" y="184">K</text><text x="356" y="184">M</text><text x="156" y="285">S</text><text x="256" y="285">O</text><text x="356" y="285">L</text><text x="156" y="386">B</text><text x="256" y="386">T</text><text x="356" y="386">P</text></g><circle cx="368" cy="366" r="56" fill="#7cc4ff" fill-opacity=".35" stroke="#ec4899" stroke-width="20"/><path d="M408 408l44 44" stroke="#ec4899" stroke-width="28" stroke-linecap="round"/>',
'mapa':open('icone-mapa.txt').read(),
'mercadinho':'<path d="M108 198h296l-26 214a26 26 0 0 1-26 22H160a26 26 0 0 1-26-22z" fill="#f59e0b"/><path d="M178 198v-30a78 78 0 0 1 156 0v30" fill="none" stroke="#fff" stroke-width="22"/><rect x="92" y="186" width="328" height="44" rx="16" fill="#fbbf24"/><circle cx="256" cy="326" r="70" fill="#fff7d6" stroke="#b45309" stroke-width="10"/><text x="256" y="349" font-family="Baloo 2" font-weight="800" font-size="66" fill="#92400e" text-anchor="middle">R$</text>',
'relogio':'<circle cx="256" cy="256" r="168" fill="#fff" stroke="#7c5cff" stroke-width="28"/><g stroke="#312e81" stroke-width="14" stroke-linecap="round"><path d="M256 118v20M256 374v20M118 256h20M374 256h20"/></g><path d="M256 256L332 212" stroke="#ec4899" stroke-width="28" stroke-linecap="round"/><path d="M256 256V148" stroke="#3b82f6" stroke-width="20" stroke-linecap="round"/><circle cx="256" cy="256" r="20" fill="#f59e0b"/>',
'lixo':'<path d="M132 180h248l-22 236a26 26 0 0 1-26 24H180a26 26 0 0 1-26-24z" fill="#22c55e"/><rect x="108" y="138" width="296" height="48" rx="20" fill="#16a34a"/><rect x="206" y="98" width="100" height="50" rx="20" fill="none" stroke="#16a34a" stroke-width="20"/><g fill="none" stroke="#fff" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"><path d="M256 244l68 112H188z"/></g><path d="M256 300c30 4 34 30 0 44-34-14-30-40 0-44z" fill="#fff"/>',
}
rd=lambda p:open(p,encoding='utf8').read()
li=lambda a:'<ul>'+''.join(f'<li>{x}</li>' for x in a)+'</ul>'
aj0=rd('ajuda.html'); memsw=rd(R+'memoria/sw.js'); memman=json.loads(rd(R+'memoria/manifest.webmanifest'))
def w(p,s): open(p,'w',encoding='utf8').write(s)
J={k:J[k] for k in sys.argv[1:]}
for k,j in J.items():
    d=R+k+'/'; os.makedirs(d+'icons',exist_ok=True)
    shutil.copytree(R+'memoria/fonts',d+'fonts',dirs_exist_ok=True); shutil.copy(R+'memoria/fonts.css',d)
    o,pc,cel,dic=j['ajuda']
    dic=dic+['O botão 🗣️ liga e desliga a narração.']; card=f'<h2 id="ajudaTit">Como jogar: {j["nome"]}</h2>\n<p>{o}</p>\n<h3>No computador</h3>{li(pc)}\n<h3>No celular</h3>{li(cel)}\n<h3>Dicas</h3>{li(dic)}\n'
    aj=re.sub(r'<h2 id="ajudaTit">.*?(?=<button id="ajudaFechar")',lambda m:card,aj0,flags=re.S)
    # o ? vai para o topo, para não ficar por cima das respostas
    aj=re.sub(r'#ajudaBtn\{.*?\}\n','',aj); aj=aj.replace('<button id="ajudaBtn" aria-label="Como jogar" title="Como jogar">❓</button>\n','')
    h=rd('casca.html').replace('<button class="icon-btn" id="soundBtn"','<button class="icon-btn" id="ajudaBtn" aria-label="Como jogar" title="Como jogar">❓</button>\n    <button class="icon-btn" id="narraBtn" aria-label="Narração com voz">🗣️</button>\n    <button class="icon-btn" id="soundBtn"')
    for a,b in dict(BASECSS=rd('base.css'),CSS=rd(k+'/style.css')+rd('narra.css'),CORPO=rd(k+'/corpo.html'),RANKING=rd('ranking.js'),COMUM=rd('comum.js')+rd('narra.js')+(rd('comum2.js') if k not in('quiz','foguete','palavra') else ''),JS=rd(k+'/game.js'),INSTALAR=rd('instalar.html'),AJUDA=aj,NOME=j['nome'],CURTO=j['curto'],DESC=j['desc'],SLUG=k).items(): h=h.replace('@@'+a+'@@',b)
    assert '@@' not in h; w(d+'index.html',h)
    w(d+'sw.js',memsw.replace('joguinho-memoria-','joguinho-'+k+'-').replace("'v28'","'v2'"))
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
# página inicial: só entra o que ainda não está lá
novos=[k for k in J if f'href="{k}/"' not in rd(R+'index.html')]
if novos:
    p=R+'index.html'; s=rd(p)
    s=s.replace('<main class="grid">\n','<main class="grid">\n'+''.join(f'<a class="card" href="{k}/"><img src="{k}/icons/icon-192.png" alt="" width="72" height="72"><span><span class="t">{J[k]["nome"]}</span><br><span class="d">{J[k]["desc"]}</span><span class="lead" id="lead-{k}"></span></span></a>\n' for k in novos),1)
    s=s.replace('  lead("quiz",','  '+' '.join(f'lead("{k}","{k}",false," {J[k].get("suf","pontos")}");' for k in novos if J[k].get('rank',1))+'\n  lead("quiz",',1); w(p,s); total=s.count('class="card"')
    p=R+'sw.js'; s=rd(p); fs=[l.strip().strip(',').strip('"') for l in s.splitlines() if l.strip().startswith('"./memoria/')]; assert len(fs)==14
    s=re.sub(r"'v(\d+)'",lambda m:f"'v{int(m[1])+1}'",s,count=1).replace('  "./quiz/",\n',''.join(f'  "{f.replace("./memoria/","./"+k+"/")}",\n' for k in novos for f in fs)+'  "./quiz/",\n',1); w(p,s)
    p=R+'LEIA-ME.txt'; s=rd(p)
    s=s.replace('- quiz/ ..',''.join(f'- {k}/ {"."*(19-len(k))} {J[k]["nome"]} ({J[k]["leia"]})\n' for k in novos)+'- quiz/ ..',1); s=re.sub(r'mostra os \d+ jogos',f'mostra os {total} jogos',s); w(p,s); print('total',total)
