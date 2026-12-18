# monta os 6 jogos ao vivo a partir do motor da gincana
import json,os,subprocess
F='/home/claude/fab/'; rd=lambda p:open(F+p,encoding='utf8').read()
def w(p,s): os.makedirs(os.path.dirname(F+p),exist_ok=True); open(F+p,'w',encoding='utf8').write(s)
B=json.load(open(F+'pacotes/brinc.json',encoding='utf8'))
B['quem_esc']=B['quem'].replace('um personagem da Bíblia dá quatro dicas','um personagem da história, da ciência ou das artes dá quatro dicas')
QR=open('/tmp/qr/q.js',encoding='utf8').read()
BASE=rd('gincana/style.css'); CORPO=rd('pacotes/corpo-base.html')
J={
'gincana':dict(marca='🎉 Gincana',lead='Gincana ao vivo: o telão mostra o jogo, e cada pessoa responde pelo próprio celular.',menu=['quiz','quem','vf','num','botao','cabo','corrida'],
  js=['perguntas.js','gincana/biblia.js','pacotes/igreja.js','pacotes/mat.js'],pac='{c:"gin-",perg:"gincana-perguntas",tema:"biblia",menu:%s,vfTemas:["vfb"],nums:{nb:["🔢","Números da Bíblia",NUMB]}}'),
'turma':dict(marca='🎓 Desafio da Turma',lead='Desafio ao vivo para a sala de aula: o telão mostra as perguntas e cada aluno responde pelo celular.',menu=['quiz','quem','vf','num','botao','cabo','corrida'],quem='quem_esc',
  js=['pacotes/escola.js','pacotes/mat.js'],pac='''{c:"tur-",perg:"turma-perguntas",tema:"geral",menu:%s,entre:"Entre no desafio!",campeoes:"🏆 Os campeões da turma!",
  temas:{geral:["🎲","Tudo misturado"],meus:["✏️","Minhas perguntas"],port:["📝","Português"],mat:["➗","Matemática"],hist:["🏛️","História"],geo:["🌎","Geografia"],cien:["🧬","Biologia"],fisq:["⚗️","Física e Química"],ing:["🇬🇧","Inglês"],lit:["📚","Literatura"]},
  geral:["port","hist","geo","cien","fisq","ing","lit"],gera:{mat:gMat},quem:QUEM_ESC,quemTxt:"Personagens da história, da ciência e das artes. As dicas aparecem aos poucos.",vfTemas:["vfe"],
  nums:{esc:["🧠","Conhecimentos gerais",NUME],mat:["➗","Cálculo de cabeça",gMatNum]},niveis:["Fáceis","Fáceis e médias","Todas"]}''',pre='var BANCO=ESC; BANCO.vfe=VFE;'),
'matematica':dict(marca='➗ Matemática Relâmpago',lead='Matemática ao vivo: as contas aparecem no telão e cada um responde pelo celular. As perguntas são criadas na hora e nunca acabam.',menu=['quiz','num','botao','cabo','corrida'],
  js=['pacotes/mat.js'],pac='''{c:"mat-",perg:"matematica-perguntas",tema:"mat",menu:%s,entre:"Entre no desafio!",campeoes:"🏆 Os campeões da matemática!",temas:{mat:["➗","Matemática"],meus:["✏️","Minhas perguntas"]},gera:{mat:gMat},
  nums:{mat:["🧠","Cálculo de cabeça",gMatNum]},nivelTit:"Nível",niveis:["6º e 7º ano","8º e 9º ano","Ensino médio"]}''',pre='var BANCO={};'),
'relampago':dict(marca='⚡ Bíblia Relâmpago',lead='Verdadeiro ou Falso bíblico ao vivo: a frase aparece no telão e cada um decide rapidinho pelo celular.',menu=['vf','quiz','botao','cabo','corrida'],
  js=['perguntas.js','gincana/biblia.js','pacotes/igreja.js'],pac='''{c:"rel-",perg:"relampago-perguntas",tema:"vfb",menu:%s,entre:"Entre no relâmpago!",campeoes:"🏆 Os campeões do relâmpago!",temas:{vfb:["✅","Verdadeiro ou Falso"],biblia:["📖","Perguntas da Bíblia"],meus:["✏️","Minhas perguntas"]},vfTemas:["vfb"]}'''),
'livros':dict(marca='📚 Livros da Bíblia',lead='Quem conhece os 66 livros da Bíblia? A pergunta aparece no telão e cada um responde pelo celular.',menu=['quiz','vf','num','botao','cabo','corrida'],
  js=['pacotes/igreja.js'],pac='''{c:"liv-",perg:"livros-perguntas",tema:"livros",menu:%s,entre:"Entre no desafio!",campeoes:"🏆 Os campeões dos livros!",temas:{livros:["📚","Livros da Bíblia"],meus:["✏️","Minhas perguntas"]},gera:{livros:gLivros},vfTemas:["livros"],
  nums:{liv:["📚","Livros da Bíblia",gLivrosNum]},niveis:["Livros mais conhecidos","Médio","Todos os 66 livros"],nivelTit:"Dificuldade"}''',pre=''),
'numeros':dict(marca='🔢 Números da Bíblia',lead='Quantos anos viveu Matusalém? Cada um dá o seu palpite pelo celular, e ganha quem chegar mais perto.',menu=['num','quiz','botao','cabo','corrida'],
  js=['pacotes/igreja.js','pacotes/mat.js'],pac='''{c:"num-",perg:"numeros-perguntas",tema:"nb",menu:%s,entre:"Entre no desafio!",campeoes:"🏆 Os campeões dos números!",temas:{nb:["🔢","Números da Bíblia"],meus:["✏️","Minhas perguntas"]},
  gera:{nb:function(n){ return sorteia(NUMB.filter(function(q){ return q[0]<=n; })).map(function(q){ var o=opc(q[2],[q[2]*2,Math.round(q[2]*1.5),Math.round(q[2]/3)+1]," "+(q[4]||"")); return [q[0],q[1],o[0].trim(),o[1].trim(),o[2].trim(),o[3].trim(),q[3]]; }); }},
  nums:{nb:["🔢","Números da Bíblia",NUMB]}}''',pre='')}
for k,j in J.items():
    menu=j['menu']; brinc=''.join(B['quem_esc' if m=='quem' and j.get('quem') else m] for m in menu)
    w(k+'/corpo.html',CORPO.replace('@@LEAD@@',j['lead']).replace('@@MARCA@@',j['marca']).replace('@@BRINC@@',brinc))
    if k!='gincana': w(k+'/style.css',BASE)
    js=''.join(rd(x)+'\n' for x in j['js'])+QR+'\n'+rd('gincana/rede.js')+'\n'+j.get('pre','')+'\nvar PAC='+(j['pac']%json.dumps(menu))+';\n'+rd('gincana/jogo.js')
    w(k+'/game.js',js); r=subprocess.run(['node','--check',F+k+'/game.js'],capture_output=True,text=True); print(k,len(js),r.stderr[:300])
