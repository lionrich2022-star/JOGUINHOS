var PAL={
animais:["🦁","Animais",[["TARTARUGA","Anda devagar e carrega a casa nas costas"],["ELEFANTE","Tem tromba e orelhas enormes"],["COELHO","Tem orelhas compridas e dá pulinhos"],["GOLFINHO","Mamífero muito esperto que vive no mar"],["FORMIGA","Pequenina, trabalha em grupo e leva folhas"],["JACARÉ","Réptil de boca grande que vive nos rios"],["TUCANO","Ave de bico grande e colorido"],["CAMELO","Tem corcovas e vive no deserto"],["PINGUIM","Ave que não voa, mas nada muito bem"],["MACACO","Adora pular de galho em galho"],["CORUJA","Ave que enxerga bem à noite"],["CAVALO","Galopa, e muita gente monta nele"],["CAPIVARA","O maior roedor do mundo"],["TAMANDUÁ","Come formigas com a língua comprida"]]],
comidas:["🍎","Comidas",[["BANANA","Fruta amarela que o macaco adora"],["MELANCIA","Grande, verde por fora e vermelha por dentro"],["ABACAXI","Fruta que tem uma coroa"],["CENOURA","Legume laranja que cresce debaixo da terra"],["PEQUI","Fruto do Cerrado, com espinhos no caroço"],["FEIJÃO","Parceiro do arroz no prato"],["MILHO","Vira pipoca, pamonha e canjica"],["QUEIJO","Feito com leite, é famoso em Minas"],["MORANGO","Fruta vermelha com sementinhas por fora"],["TOMATE","Vermelho, vira molho de macarrão"],["MANDIOCA","Raiz que também se chama aipim ou macaxeira"],["LIMÃO","Fruta bem azeda"],["BATATA","Frita, cozida ou em purê"],["MARACUJÁ","Fruta azedinha do suco que dizem que acalma"]]],
lugares:["🌎","Lugares",[["BRASIL","País onde fica a Amazônia"],["SALINAS","Cidade mineira conhecida pela cachaça"],["PORTUGAL","País de onde veio a nossa língua"],["BAHIA","Estado do acarajé"],["JAPÃO","País do sushi e do judô"],["EGITO","País das pirâmides e dos faraós"],["PARIS","Cidade da Torre Eiffel"],["MANAUS","Capital do Amazonas"],["ARGENTINA","País vizinho, famoso pelo tango"],["ITÁLIA","País da pizza, com formato de bota"],["PANTANAL","Enorme planície alagada do Brasil"],["RECIFE","Capital de Pernambuco"],["FORTALEZA","Capital do Ceará"],["ÁFRICA","Continente onde vivem leões e girafas"]]],
profissoes:["👩‍⚕️","Profissões",[["PROFESSORA","Ensina os alunos na escola"],["BOMBEIRO","Apaga incêndios e salva pessoas"],["PINTOR","Deixa as paredes de cor nova"],["DENTISTA","Cuida dos dentes"],["PADEIRO","Acorda cedo para fazer o pão"],["MÉDICO","Cuida de quem está doente"],["PEDREIRO","Constrói casas e muros"],["AGRICULTOR","Planta e colhe os alimentos"],["COZINHEIRA","Prepara a comida"],["MOTORISTA","Dirige carro, ônibus ou caminhão"],["ELETRICISTA","Instala tomadas e lâmpadas"],["VETERINÁRIA","Médica dos animais"],["ASTRONAUTA","Viaja para o espaço"],["FOTÓGRAFO","Registra momentos com a câmera"]]],
escola:["✏️","Escola e casa",[["CADERNO","Onde escrevemos a lição"],["BORRACHA","Apaga o que o lápis escreveu"],["TESOURA","Serve para cortar papel"],["MOCHILA","Leva o material nas costas"],["LIVRO","Cheio de páginas e histórias"],["GELADEIRA","Deixa a comida fria"],["JANELA","Abrimos para entrar vento e luz"],["RELÓGIO","Mostra as horas"],["TRAVESSEIRO","Onde apoiamos a cabeça para dormir"],["VASSOURA","Varre o chão"],["ESPELHO","Mostra o nosso reflexo"],["RÉGUA","Serve para medir e fazer linhas retas"],["CADEIRA","Usamos para sentar"],["ESCOVA","Limpa os dentes ou penteia o cabelo"]]],
natureza:["🌈","Natureza",[["MONTANHA","Muito alta, dá trabalho para subir"],["CACHOEIRA","Queda de água num rio"],["ESTRELA","Brilha no céu à noite"],["FLORESTA","Lugar com muitas árvores e animais"],["TROVÃO","Barulhão que vem depois do raio"],["CHUVA","Água que cai das nuvens"],["VULCÃO","Montanha que pode soltar lava"],["PLANETA","A Terra é um"],["SEMENTE","Dela nasce uma planta"],["BORBOLETA","Antes de voar, foi lagarta"],["CERRADO","Bioma brasileiro de árvores tortas"],["OCEANO","Imensidão de água salgada"],["GIRASSOL","Flor grande e amarela"],["PRIMAVERA","Estação das flores"]]]
};
var MAX=6, RK=makeRanking({key:"palavra",fmt:function(r){ return r.s+" pontos"; }});
var tema="tudo",fila=[],palavra="",baloes=MAX,pontos=0,qtd=0,usadas={},aberto=false;
[["tudo","🎲","Misturado"]].concat(Object.keys(PAL).map(function(k){ return [k,PAL[k][0],PAL[k][1]]; })).forEach(function(t){ var b=document.createElement("button"); b.className="op"+(t[0]==="tudo"?" on":""); b.dataset.v=t[0]; b.innerHTML="<b>"+t[1]+"</b>"+t[2]; if(t[0]==="tudo") b.style.gridColumn="1/-1"; $("temas").appendChild(b); });
escolha($("temas"),function(v){ tema=v; });
"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(function(l){ var b=document.createElement("button"); b.className="tecla"; b.id="t"+l; b.textContent=l; b.addEventListener("click",function(){ tenta(l); }); $("teclado").appendChild(b); });
function enche(){ var a=[]; Object.keys(PAL).forEach(function(k){ if(tema==="tudo"||tema===k) PAL[k][2].forEach(function(p){ a.push([p[0],p[1],PAL[k][1]]); }); }); fila=sorteia(a); }
function comecar(){ baloes=MAX;pontos=0;qtd=0;palavra="";enche(); $("grupo").classList.remove("caiu"); $("boca").setAttribute("d","M199 142 Q203 146 207 142"); telas("jogo"); nova(); }
function nova(){
  if(!fila.length) enche(); var p=fila.pop(); if(p[0]===palavra&&fila.length) p=fila.pop(); palavra=p[0]; usadas={}; aberto=true;
  $("dica").innerHTML=""; var b=document.createElement("b"); b.textContent=p[2]+": "; $("dica").appendChild(b); $("dica").appendChild(document.createTextNode(p[1]+"."));
  Array.prototype.forEach.call($("teclado").children,function(t){ t.className="tecla"; t.disabled=false; });
  $("teclado").hidden=false; $("recado").hidden=true; $("proxima").hidden=true; pinta(); window.scrollTo(0,0); narra(p[2]+". "+p[1]+".");
}
function pinta(fim){
  var cx=$("letras"),fala=[]; cx.textContent=""; cx.className=palavra.length>9?"comprida":"";
  palavra.split("").forEach(function(l){ var d=document.createElement("span"),tem=usadas[norm(l)]; d.className="letra"+(tem?" ok":fim?" faltou":""); d.textContent=tem||fim?l:""; cx.appendChild(d); fala.push(tem||fim?l:"vazio"); });
  cx.setAttribute("aria-label","Palavra de "+palavra.length+" letras: "+fala.join(", "));
  $("qtd").textContent=qtd; $("pts").textContent=pontos; $("bal").textContent=baloes;
  for(var k=0;k<MAX;k++) $("b"+k).classList.toggle("foi",k>=baloes);
}
function tenta(l){
  if(!aberto||usadas[l]) return; usadas[l]=1; var t=$("t"+l); t.disabled=true;
  if(norm(palavra).indexOf(l)>=0){
    t.classList.add("certa");
    if(norm(palavra).split("").every(function(x){ return usadas[x]; })){
      aberto=false; qtd++; var g=palavra.length*5+baloes*5, extra=baloes<MAX; pontos+=g; if(extra) baloes++; pinta(); som("vitoria");
      recado("Muito bem! +"+g+" pontos",extra?"O ursinho ganhou um balão de volta.":"Nenhum balão perdido!","Próxima palavra");
    } else { som("certo"); pinta(); }
  } else {
    t.classList.add("errada"); baloes--; som("estouro");
    if(baloes<=0){ aberto=false; pinta(true); $("grupo").classList.add("caiu"); $("boca").setAttribute("d","M199 145 Q203 141 207 145"); recado("A palavra era "+palavra,"Os balões acabaram, mas o ursinho caiu na almofada!","Ver resultado"); }
    else pinta();
  }
}
function recado(a,b,c){ narra(baloes>0?["Muito bem!","A palavra é "+palavra.toLowerCase()+"."]:["A palavra era "+palavra.toLowerCase()+".",b],{espera:500}); var r=$("recado"),t=document.createElement("b"); t.textContent=a; r.textContent=""; r.appendChild(t); r.appendChild(document.createTextNode(b)); r.hidden=false; $("teclado").hidden=true; $("proxima").hidden=false; $("proxima").textContent=c; $("proxima").focus({preventScroll:true}); }
$("proxima").addEventListener("click",function(){ if(baloes>0) nova(); else { telas("fim"); var r=RK.submit(pontos,0); $("fimTit").textContent=qtd?"Você descobriu "+qtd+(qtd===1?" palavra!":" palavras!"):"Foi quase! Tente outra vez."; $("fimInfo").textContent="Fez "+pontos+" pontos."; $("fimRank").textContent=RK.line(r); narraFim(); } });
$("comecar").addEventListener("click",comecar); $("denovo").addEventListener("click",comecar); $("outro").addEventListener("click",function(){ telas("inicio"); });
document.addEventListener("keydown",function(e){ if($("jogo").hidden||!aberto||e.ctrlKey||e.altKey||e.metaKey||$("ajudaBox").classList.contains("on")) return; var l=norm(e.key); if(/^[A-Z]$/.test(l)) tenta(l); });
RK.init();
