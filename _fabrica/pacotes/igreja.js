/* ===== conteúdo de igreja: Verdadeiro ou Falso, números e livros da Bíblia ===== */
var BANCO=BANCO||{};
/* Verdadeiro ou Falso: [nível, frase, "V" ou "F", explicação] */
BANCO.vfb=[
[1,"Noé construiu uma arca antes do dilúvio.","V","Deus mandou Noé construir a arca, em Gênesis 6."],
[1,"Davi venceu o gigante Golias com uma espada.","F","Davi usou uma funda e uma pedra."],
[1,"Jesus nasceu em Belém.","V","Mateus 2 conta que Jesus nasceu em Belém da Judeia."],
[1,"Jonas foi engolido por um leão.","F","Jonas foi engolido por um grande peixe."],
[1,"Moisés recebeu os Dez Mandamentos.","V","Ele recebeu as tábuas no monte Sinai."],
[1,"Adão e Eva viviam no jardim do Éden.","V","Está em Gênesis 2."],
[1,"Jesus escolheu 10 apóstolos.","F","Jesus escolheu 12 apóstolos."],
[1,"Daniel foi jogado na cova dos leões.","V","E Deus fechou a boca dos leões."],
[1,"A Bíblia começa com o livro de Gênesis.","V","Gênesis quer dizer origem, começo."],
[1,"Pedro era carpinteiro antes de seguir Jesus.","F","Pedro era pescador."],
[1,"Jesus ressuscitou no terceiro dia.","V","O túmulo foi encontrado vazio no primeiro dia da semana."],
[1,"Maria era a mãe de João Batista.","F","A mãe de João Batista era Isabel."],
[1,"Jesus transformou água em vinho num casamento.","V","Foi em Caná da Galileia, o primeiro milagre."],
[1,"No dilúvio, choveu por 7 dias e 7 noites.","F","Choveu 40 dias e 40 noites."],
[1,"Sansão tinha uma força muito grande.","V","A força dele vinha de Deus."],
[1,"Abraão foi o primeiro rei de Israel.","F","O primeiro rei foi Saul."],
[1,"O último livro da Bíblia é Apocalipse.","V","Apocalipse fecha o Novo Testamento."],
[1,"Jesus andou sobre as águas.","V","Está em Mateus 14."],
[1,"Caim e Abel eram filhos de Noé.","F","Caim e Abel eram filhos de Adão e Eva."],
[1,"José foi vendido pelos próprios irmãos.","V","Ele foi levado para o Egito."],
[2,"A Bíblia tem 66 livros.","V","São 39 no Antigo Testamento e 27 no Novo."],
[2,"O Novo Testamento tem 39 livros.","F","O Novo Testamento tem 27 livros. O Antigo é que tem 39."],
[2,"Saulo e Paulo são a mesma pessoa.","V","Saulo era o nome dele antes de se converter."],
[2,"Lázaro era irmão de Marta e Maria.","V","Eles moravam em Betânia."],
[2,"Josué levou o povo pelo mar Vermelho.","F","Quem abriu o mar Vermelho foi Moisés. Josué atravessou o rio Jordão."],
[2,"Jesus foi batizado no rio Jordão.","V","Quem o batizou foi João Batista."],
[2,"Zaqueu subiu numa árvore para ver Jesus.","V","Ele era baixinho, em Lucas 19."],
[2,"Os muros de Jericó caíram no primeiro dia de marcha.","F","Os muros caíram no sétimo dia."],
[2,"Salomão pediu riquezas a Deus.","F","Salomão pediu sabedoria, e Deus também lhe deu riquezas."],
[2,"Rute era moabita.","V","Ela era de Moabe e foi fiel à sogra, Noemi."],
[2,"O povo de Israel comeu maná no deserto.","V","O maná caía do céu todas as manhãs."],
[2,"Judas Iscariotes traiu Jesus por 30 moedas de prata.","V","Está em Mateus 26."],
[2,"Elias subiu ao céu num carro de fogo.","V","Foi num redemoinho, em 2 Reis 2."],
[2,"Paulo escreveu o livro de Apocalipse.","F","O Apocalipse foi escrito por João."],
[2,"Gideão venceu os midianitas com 300 homens.","V","Deus foi diminuindo o exército até sobrarem 300."],
[2,"Ester foi rainha do Egito.","F","Ester foi rainha da Pérsia."],
[2,"O bom samaritano ajudou o homem ferido na estrada.","V","É uma parábola contada em Lucas 10."],
[2,"Tomé duvidou da ressurreição de Jesus.","V","Ele quis ver as marcas dos cravos."],
[3,"Matusalém é o homem que mais viveu na Bíblia.","V","Ele viveu 969 anos."],
[3,"O livro de Salmos tem 100 capítulos.","F","Salmos tem 150 capítulos."],
[3,"Lucas era médico.","V","Paulo o chama de médico amado, em Colossenses 4."],
[3,"Estêvão foi o primeiro mártir cristão.","V","Ele foi apedrejado, em Atos 7."],
[3,"Débora foi juíza de Israel.","V","Está em Juízes 4."],
[3,"O muro de Jerusalém, no tempo de Neemias, ficou pronto em 52 dias.","V","Está em Neemias 6:15."],
[3,"Matias substituiu Pedro entre os apóstolos.","F","Matias substituiu Judas Iscariotes."],
[3,"João estava na ilha de Patmos quando recebeu o Apocalipse.","V","Está em Apocalipse 1:9."],
[3,"Jacó trabalhou 14 anos para casar com Raquel.","V","Foram 7 anos e mais 7."],
[3,"Absalão era filho de Salomão.","F","Absalão era filho de Davi."],
[3,"O livro de Ester não cita o nome de Deus.","V","É uma curiosidade bem conhecida do livro."],
[3,"Moisés entrou na Terra Prometida.","F","Moisés viu a terra do alto do monte Nebo, mas não entrou."],
[3,"Eliseu recebeu a capa de Elias.","V","Está em 2 Reis 2."],
[3,"Jesus contou a parábola do filho pródigo.","V","Está em Lucas 15."]
];
/* Mais Perto Ganha: [nível, pergunta, valor, explicação, unidade] */
var NUMB=[
[1,"Quantos livros tem a Bíblia?",66,"São 39 no Antigo Testamento e 27 no Novo."],
[1,"Quantos apóstolos Jesus escolheu?",12,"Os doze apóstolos."],
[1,"Por quantos dias choveu no dilúvio?",40,"Foram 40 dias e 40 noites.","dias"],
[1,"Quantos mandamentos Deus deu a Moisés?",10,"Os Dez Mandamentos, em Êxodo 20."],
[1,"Quantos dias Jonas ficou dentro do grande peixe?",3,"Foram três dias e três noites.","dias"],
[1,"Quantos pães o menino tinha quando Jesus alimentou a multidão?",5,"Eram 5 pães e 2 peixes."],
[1,"Quantos dias Jesus jejuou no deserto?",40,"Está em Mateus 4.","dias"],
[1,"Quantas vezes Pedro negou Jesus?",3,"Antes de o galo cantar."],
[1,"Quantas pragas caíram sobre o Egito?",10,"Estão em Êxodo 7 a 12."],
[1,"Quantas tribos tinha Israel?",12,"Uma para cada filho de Jacó."],
[2,"Quantos anos viveu Matusalém?",969,"É o homem que mais viveu na Bíblia.","anos"],
[2,"Quantos anos tinha Abraão quando Isaque nasceu?",100,"Está em Gênesis 21.","anos"],
[2,"Quantos anos tinha Sara quando Isaque nasceu?",90,"Por isso ela riu da promessa.","anos"],
[2,"Quantos livros tem o Antigo Testamento?",39,"De Gênesis a Malaquias."],
[2,"Quantos livros tem o Novo Testamento?",27,"De Mateus a Apocalipse."],
[2,"Quantos capítulos tem o livro de Salmos?",150,"É o livro com mais capítulos."],
[2,"Quantos anos o povo andou pelo deserto?",40,"Até chegar à Terra Prometida.","anos"],
[2,"Com quantos homens Gideão venceu os midianitas?",300,"Está em Juízes 7.","homens"],
[2,"Quantas moedas de prata Judas recebeu?",30,"Está em Mateus 26.","moedas"],
[2,"Quantos dias Lázaro ficou no túmulo antes de Jesus chegar?",4,"Está em João 11.","dias"],
[2,"Quantos cestos sobraram quando Jesus alimentou os cinco mil?",12,"Doze cestos cheios.","cestos"],
[2,"Quantos homens foram alimentados com 5 pães e 2 peixes?",5000,"Sem contar mulheres e crianças.","homens"],
[2,"Quantas ovelhas tinha o pastor da parábola da ovelha perdida?",100,"Ele deixou 99 para buscar uma.","ovelhas"],
[3,"Quantos anos viveu Adão?",930,"Está em Gênesis 5:5.","anos"],
[3,"Quantos anos tinha Noé quando começou o dilúvio?",600,"Está em Gênesis 7:6.","anos"],
[3,"Quantos versículos tem o Salmo 119?",176,"É o maior capítulo da Bíblia.","versículos"],
[3,"Quantas pessoas se converteram no dia de Pentecostes?",3000,"Está em Atos 2:41.","pessoas"],
[3,"Em quantos dias o muro de Jerusalém foi reconstruído no tempo de Neemias?",52,"Está em Neemias 6:15.","dias"],
[3,"Quantos capítulos tem o livro de Gênesis?",50,"Termina com a morte de José."],
[3,"Quantos capítulos tem o livro de Apocalipse?",22,"É o último livro da Bíblia."],
[3,"Quantos anos Davi reinou?",40,"Sete anos em Hebrom e 33 em Jerusalém.","anos"],
[3,"Quantos anos Jacó trabalhou para casar com Raquel?",14,"Foram 7 anos e mais 7.","anos"],
[3,"Quantos provérbios Salomão falou, segundo 1 Reis 4?",3000,"E os cânticos dele foram 1.005.","provérbios"],
[3,"Quantos anos a mais de vida Deus deu ao rei Ezequias?",15,"Está em 2 Reis 20.","anos"],
[3,"Quantos côvados de comprimento tinha a arca de Noé?",300,"Está em Gênesis 6:15.","côvados"],
[3,"Jesus disse para perdoar setenta vezes sete. Quanto dá essa conta?",490,"Mas a ideia é perdoar sempre!","vezes"]
];
/* ===== Livros da Bíblia: as perguntas são criadas a partir da lista ===== */
var LIVROS=[["Gênesis","Pentateuco"],["Êxodo","Pentateuco"],["Levítico","Pentateuco"],["Números","Pentateuco"],["Deuteronômio","Pentateuco"],
["Josué","Históricos"],["Juízes","Históricos"],["Rute","Históricos"],["1 Samuel","Históricos"],["2 Samuel","Históricos"],["1 Reis","Históricos"],["2 Reis","Históricos"],["1 Crônicas","Históricos"],["2 Crônicas","Históricos"],["Esdras","Históricos"],["Neemias","Históricos"],["Ester","Históricos"],
["Jó","Poéticos"],["Salmos","Poéticos"],["Provérbios","Poéticos"],["Eclesiastes","Poéticos"],["Cantares","Poéticos"],
["Isaías","Profetas maiores"],["Jeremias","Profetas maiores"],["Lamentações","Profetas maiores"],["Ezequiel","Profetas maiores"],["Daniel","Profetas maiores"],
["Oseias","Profetas menores"],["Joel","Profetas menores"],["Amós","Profetas menores"],["Obadias","Profetas menores"],["Jonas","Profetas menores"],["Miqueias","Profetas menores"],["Naum","Profetas menores"],["Habacuque","Profetas menores"],["Sofonias","Profetas menores"],["Ageu","Profetas menores"],["Zacarias","Profetas menores"],["Malaquias","Profetas menores"],
["Mateus","Evangelhos"],["Marcos","Evangelhos"],["Lucas","Evangelhos"],["João","Evangelhos"],["Atos","Histórico do Novo Testamento"],
["Romanos","Cartas de Paulo"],["1 Coríntios","Cartas de Paulo"],["2 Coríntios","Cartas de Paulo"],["Gálatas","Cartas de Paulo"],["Efésios","Cartas de Paulo"],["Filipenses","Cartas de Paulo"],["Colossenses","Cartas de Paulo"],["1 Tessalonicenses","Cartas de Paulo"],["2 Tessalonicenses","Cartas de Paulo"],["1 Timóteo","Cartas de Paulo"],["2 Timóteo","Cartas de Paulo"],["Tito","Cartas de Paulo"],["Filemom","Cartas de Paulo"],
["Hebreus","Cartas gerais"],["Tiago","Cartas gerais"],["1 Pedro","Cartas gerais"],["2 Pedro","Cartas gerais"],["1 João","Cartas gerais"],["2 João","Cartas gerais"],["3 João","Cartas gerais"],["Judas","Cartas gerais"],["Apocalipse","Profecia do Novo Testamento"]];
var FAMOSOS=["Gênesis","Êxodo","Josué","Juízes","Rute","1 Samuel","1 Reis","Ester","Jó","Salmos","Provérbios","Eclesiastes","Isaías","Jeremias","Daniel","Jonas","Malaquias","Mateus","Marcos","Lucas","João","Atos","Romanos","1 Coríntios","Gálatas","Efésios","Filipenses","Hebreus","Tiago","1 Pedro","Apocalipse"];
var GRUPO={"Pentateuco":"do Pentateuco (os cinco primeiros livros)","Evangelhos":"um dos Evangelhos","Cartas de Paulo":"uma carta de Paulo","Profetas menores":"um dos profetas menores","Profetas maiores":"um dos profetas maiores","Poéticos":"um dos livros poéticos","Históricos":"um dos livros históricos do Antigo Testamento"};
function livroN(i){ return LIVROS[i][0]; }
function testamento(i){ return i<39?"Antigo Testamento":"Novo Testamento"; }
function gLivros(nivel){
  var out=[],tent=0,ix=LIVROS.map(function(x,i){ return i; }),pool=nivel===1?ix.filter(function(i){ return FAMOSOS.indexOf(LIVROS[i][0])>=0; }):ix;
  function outros(n,ok,lista){ return sorteia((lista||ix).filter(function(i){ return ok(i); })).slice(0,n).map(livroN); }
  while(out.length<70&&tent++<600){
    var i=sorteia(pool)[0],tipo=sorteia(nivel===1?["test","grupo","grupo","primeiro","vf"]:nivel===2?["test","grupo","depois","antes","primeiro","vf"]:["depois","antes","grupo","primeiro","vf","test"])[0],q=null;
    if(tipo==="test") q=[nivel,livroN(i)+" está em qual parte da Bíblia?",testamento(i),testamento(i)==="Antigo Testamento"?"Novo Testamento":"Antigo Testamento",null,null,livroN(i)+" é o "+(i<39?i+1:i-38)+"º livro do "+testamento(i)+"."];
    if(tipo==="depois"&&i<65){ var e=outros(3,function(j){ return j!==i+1&&Math.abs(j-i)<=4; }); if(e.length===3) q=[nivel,"Qual livro vem logo depois de "+livroN(i)+"?",livroN(i+1)].concat(e,[livroN(i)+", depois "+livroN(i+1)+"."]); }
    if(tipo==="antes"&&i>0){ var e2=outros(3,function(j){ return j!==i-1&&j!==i&&Math.abs(j-i)<=4; }); if(e2.length===3) q=[nivel,"Qual livro vem logo antes de "+livroN(i)+"?",livroN(i-1)].concat(e2,[livroN(i-1)+", depois "+livroN(i)+"."]); }
    if(tipo==="grupo"){ var g=sorteia(Object.keys(GRUPO).filter(function(k){ return nivel>1||["Pentateuco","Evangelhos","Cartas de Paulo","Poéticos"].indexOf(k)>=0; }))[0],dentro=ix.filter(function(j){ return LIVROS[j][1]===g&&(nivel>1||FAMOSOS.indexOf(LIVROS[j][0])>=0); }),c=sorteia(dentro)[0]; if(c!=null){ var e3=outros(3,function(j){ return LIVROS[j][1]!==g; },pool); q=[nivel,"Qual destes livros é "+GRUPO[g]+"?",livroN(c)].concat(e3,[livroN(c)+" faz parte do grupo: "+g+"."]); } }
    if(tipo==="primeiro"){ var qs=sorteia(pool).slice(0,4).sort(function(a,b){ return a-b; }); q=[nivel,"Qual destes livros aparece primeiro na Bíblia?",livroN(qs[0]),livroN(qs[1]),livroN(qs[2]),livroN(qs[3]),"A ordem é: "+qs.map(livroN).join(", ")+"."]; }
    if(tipo==="vf"){ var errado=Math.random()<.5,gg=LIVROS[i][1],ff=sorteia(Object.keys(GRUPO).filter(function(k){ return k!==gg; }))[0]; if(GRUPO[gg]||errado){ var gr=errado?ff:gg; q=[nivel,livroN(i)+" é "+GRUPO[gr]+".",errado?"Falso":"Verdadeiro",errado?"Verdadeiro":"Falso",null,null,livroN(i)+" faz parte do grupo: "+gg+"."]; } }
    if(q&&!out.some(function(z){ return z[1]===q[1]; })) out.push(q);
  }
  return out;
}
function gLivrosNum(nivel){ var out=[[1,"Quantos livros tem a Bíblia?",66,"São 39 no Antigo e 27 no Novo Testamento."],[1,"Quantos são os Evangelhos?",4,"Mateus, Marcos, Lucas e João."],[2,"Quantas cartas Paulo escreveu na Bíblia?",13,"De Romanos a Filemom."],[2,"Quantos livros tem o Pentateuco?",5,"De Gênesis a Deuteronômio."],[2,"Quantos são os profetas menores?",12,"De Oseias a Malaquias."]];
  sorteia(LIVROS.map(function(x,i){ return i; }).filter(function(i){ return i>0&&(nivel>1||FAMOSOS.indexOf(LIVROS[i][0])>=0); })).slice(0,25).forEach(function(i){ out.push([nivel,"Em que posição está o livro de "+livroN(i)+", contando desde Gênesis?",i+1,livroN(i)+" é o "+(i+1)+"º livro da Bíblia."]); });
  return sorteia(out.filter(function(q){ return q[0]<=nivel; }));
}
