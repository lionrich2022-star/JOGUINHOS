var PAL={
animais:["🦁","Animais",[["TARTARUGA","Anda devagar e carrega a casa nas costas"],["ELEFANTE","Tem tromba e orelhas enormes"],["COELHO","Tem orelhas compridas e dá pulinhos"],["GOLFINHO","Mamífero muito esperto que vive no mar"],["FORMIGA","Pequenina, trabalha em grupo e leva folhas"],["JACARÉ","Réptil de boca grande que vive nos rios"],["TUCANO","Ave de bico grande e colorido"],["CAMELO","Tem corcovas e vive no deserto"],["PINGUIM","Ave que não voa, mas nada muito bem"],["MACACO","Adora pular de galho em galho"],["CORUJA","Ave que enxerga bem à noite"],["CAVALO","Galopa, e muita gente monta nele"],["CAPIVARA","O maior roedor do mundo"],["TAMANDUÁ","Come formigas com a língua comprida"]]],
comidas:["🍎","Comidas",[["BANANA","Fruta amarela que o macaco adora"],["MELANCIA","Grande, verde por fora e vermelha por dentro"],["ABACAXI","Fruta que tem uma coroa"],["CENOURA","Legume laranja que cresce debaixo da terra"],["PEQUI","Fruto do Cerrado, com espinhos no caroço"],["FEIJÃO","Parceiro do arroz no prato"],["MILHO","Vira pipoca, pamonha e canjica"],["QUEIJO","Feito com leite, é famoso em Minas"],["MORANGO","Fruta vermelha com sementinhas por fora"],["TOMATE","Vermelho, vira molho de macarrão"],["MANDIOCA","Raiz que também se chama aipim ou macaxeira"],["LIMÃO","Fruta bem azeda"],["BATATA","Frita, cozida ou em purê"],["MARACUJÁ","Fruta azedinha do suco que dizem que acalma"]]],
lugares:["🌎","Lugares",[["BRASIL","País onde fica a Amazônia"],["SALINAS","Cidade mineira conhecida pela cachaça"],["PORTUGAL","País de onde veio a nossa língua"],["BAHIA","Estado do acarajé"],["JAPÃO","País do sushi e do judô"],["EGITO","País das pirâmides e dos faraós"],["PARIS","Cidade da Torre Eiffel"],["MANAUS","Capital do Amazonas"],["ARGENTINA","País vizinho, famoso pelo tango"],["ITÁLIA","País da pizza, com formato de bota"],["PANTANAL","Enorme planície alagada do Brasil"],["RECIFE","Capital de Pernambuco"],["FORTALEZA","Capital do Ceará"],["ÁFRICA","Continente onde vivem leões e girafas"]]],
profissoes:["👩‍⚕️","Profissões",[["PROFESSORA","Ensina os alunos na escola"],["BOMBEIRO","Apaga incêndios e salva pessoas"],["PINTOR","Deixa as paredes de cor nova"],["DENTISTA","Cuida dos dentes"],["PADEIRO","Acorda cedo para fazer o pão"],["MÉDICO","Cuida de quem está doente"],["PEDREIRO","Constrói casas e muros"],["AGRICULTOR","Planta e colhe os alimentos"],["COZINHEIRA","Prepara a comida"],["MOTORISTA","Dirige carro, ônibus ou caminhão"],["ELETRICISTA","Instala tomadas e lâmpadas"],["VETERINÁRIA","Médica dos animais"],["ASTRONAUTA","Viaja para o espaço"],["FOTÓGRAFO","Registra momentos com a câmera"]]],
escola:["✏️","Escola e casa",[["CADERNO","Onde escrevemos a lição"],["BORRACHA","Apaga o que o lápis escreveu"],["TESOURA","Serve para cortar papel"],["MOCHILA","Leva o material nas costas"],["LIVRO","Cheio de páginas e histórias"],["GELADEIRA","Deixa a comida fria"],["JANELA","Abrimos para entrar vento e luz"],["RELÓGIO","Mostra as horas"],["TRAVESSEIRO","Onde apoiamos a cabeça para dormir"],["VASSOURA","Varre o chão"],["ESPELHO","Mostra o nosso reflexo"],["RÉGUA","Serve para medir e fazer linhas retas"],["CADEIRA","Usamos para sentar"],["ESCOVA","Limpa os dentes ou penteia o cabelo"]]],
natureza:["🌈","Natureza",[["MONTANHA","Muito alta, dá trabalho para subir"],["CACHOEIRA","Queda de água num rio"],["ESTRELA","Brilha no céu à noite"],["FLORESTA","Lugar com muitas árvores e animais"],["TROVÃO","Barulhão que vem depois do raio"],["CHUVA","Água que cai das nuvens"],["VULCÃO","Montanha que pode soltar lava"],["PLANETA","A Terra é um"],["SEMENTE","Dela nasce uma planta"],["BORBOLETA","Antes de voar, foi lagarta"],["CERRADO","Bioma brasileiro de árvores tortas"],["OCEANO","Imensidão de água salgada"],["GIRASSOL","Flor grande e amarela"],["PRIMAVERA","Estação das flores"]]]
};
var TAM=[0,8,10,12],QT=[0,6,8,10],COR=["#f9a8d4","#93c5fd","#86efac","#fde047","#fdba74","#c4b5fd","#67e8f9","#fca5a5","#bef264","#f0abfc"];
var DIR=[0,[[1,0],[0,1]],[[1,0],[0,1],[1,1],[1,-1]],[[1,0],[0,1],[1,1],[1,-1],[-1,0],[0,-1],[-1,-1],[-1,1]]];
var RK=makeRanking({key:"cacapalavras",fmt:function(r){ return r.s+" pontos"; }}),tema="mistura",nivel=1,N,G,alvo,achou,dicas,tempo=0,jogando=false,ini=null,fimSel=null,toque=null,vaiFim=0,ant=0;
Object.keys(PAL).concat("mistura").forEach(function(k){ var b=document.createElement("button"),e=document.createElement("b"); b.className="op"+(k==="mistura"?" on":""); b.dataset.v=k; e.textContent=k==="mistura"?"🎲":PAL[k][0]; b.appendChild(e); b.appendChild(document.createTextNode(k==="mistura"?"Misturado":PAL[k][1])); $("temas").appendChild(b); });
escolha($("temas"),function(v){ tema=v; }); escolha($("niveis"),function(v){ nivel=+v; });
/* tira os acentos: no caça-palavras o Ã vira A e o Ç vira C */
function limpo(t){ return t.normalize("NFD").replace(/[^A-Z]/g,""); }
function monta(ps){
  for(var t=0;t<300;t++){ var g=[],ok=true,d=DIR[nivel]; for(var y=0;y<N;y++) g.push(new Array(N).fill(""));
    ps.forEach(function(p,n){ if(!ok) return; var op=[];
      d.forEach(function(v){ for(var y=0;y<N;y++) for(var x=0;x<N;x++){ var fx=x+v[0]*(p.l.length-1),fy=y+v[1]*(p.l.length-1); if(fx<0||fy<0||fx>=N||fy>=N) continue; var c=0; for(var i=0;i<p.l.length;i++){ var a=g[y+v[1]*i][x+v[0]*i]; if(a&&a!==p.l[i]){ c=-1; break; } if(a) c++; } if(c>=0&&c<p.l.length) op.push([x,y,v]); } });
      /* sorteia primeiro a direção, para não sair tudo deitado */
      var dv=sorteia(d).filter(function(v){ return op.some(function(o){ return o[2]===v; }); })[0]; if(!dv){ ok=false; return; }
      var o=sorteia(op.filter(function(q){ return q[2]===dv; }))[0]; for(var i=0;i<p.l.length;i++) g[o[1]+dv[1]*i][o[0]+dv[0]*i]=p.l[i]; p.x=o[0];p.y=o[1]; });
    if(!ok) continue; var L="ABCDEFGHJLMNOPRSTVXZ"; return g.map(function(r){ return r.map(function(c){ return c||L[inteiro(0,L.length-1)]; }); }); }
  return null;
}
function comecar(){
  N=TAM[nivel]; var todas=[]; (tema==="mistura"?Object.keys(PAL):[tema]).forEach(function(k){ PAL[k][2].forEach(function(p){ var l=limpo(p[0]); if(l.length>=4&&l.length<=N) todas.push({t:p[0],l:l}); }); });
  do{ alvo=[]; sorteia(todas).forEach(function(p){ if(alvo.length<QT[nivel]&&!alvo.some(function(q){ return q.l.indexOf(p.l)>=0||p.l.indexOf(q.l)>=0; })) alvo.push(p); }); alvo.sort(function(a,b){ return b.l.length-a.l.length; }); G=monta(alvo); }while(!G);
  achou=0;dicas=0;tempo=0;vaiFim=0;toque=ini=fimSel=null; telas("jogo"); var c=$("grade"); c.textContent=""; c.className="n"+N; c.style.gridTemplateColumns="repeat("+N+",1fr)";
  G.forEach(function(r){ r.forEach(function(l){ var e=document.createElement("div"); e.className="lt"; e.textContent=l; c.appendChild(e); }); });
  $("lista").textContent=""; alvo.forEach(function(p){ p.ok=false; var l=document.createElement("li"); l.textContent=p.t; $("lista").appendChild(l); p.li=l; }); jogando=true; painel(); window.scrollTo(0,0); narra("Ache "+alvo.length+" palavras escondidas.");
}
function rel(s){ return Math.floor(s/60)+":"+("0"+Math.floor(s%60)).slice(-2); }
function painel(){ $("num").textContent=achou+"/"+alvo.length; $("pts").textContent=rel(tempo); $("seg").textContent=dicas; }
function cel(x,y){ return $("grade").children[y*N+x]; }
function onde(e){ var a=cel(0,0).getBoundingClientRect(),b=cel(N-1,N-1).getBoundingClientRect(),p=(b.left-a.left)/(N-1),x=Math.round((e.clientX-a.left-a.width/2)/p),y=Math.round((e.clientY-a.top-a.height/2)/p); return [Math.max(0,Math.min(N-1,x)),Math.max(0,Math.min(N-1,y))]; }
/* prende a seleção na linha reta mais próxima */
function reta(a,b){ var dx=b[0]-a[0],dy=b[1]-a[1],n=Math.max(Math.abs(dx),Math.abs(dy)); if(!n) return [a]; var g=Math.round(Math.atan2(dy,dx)/(Math.PI/4))*Math.PI/4,vx=Math.round(Math.cos(g)),vy=Math.round(Math.sin(g)),r=[]; for(var i=0;i<=n;i++){ var x=a[0]+vx*i,y=a[1]+vy*i; if(x<0||y<0||x>=N||y>=N) break; r.push([x,y]); } return r; }
function pintaSel(r){ Array.prototype.forEach.call($("grade").children,function(e){ e.classList.remove("sel"); }); (r||[]).forEach(function(c){ cel(c[0],c[1]).classList.add("sel"); }); }
function confere(r){
  var t=r.map(function(c){ return G[c[1]][c[0]]; }).join(""),v=t.split("").reverse().join(""),p=alvo.filter(function(q){ return !q.ok&&(q.l===t||q.l===v); })[0]; pintaSel();
  if(!p) return false; p.ok=true;achou++; var cor=COR[alvo.indexOf(p)]; r.forEach(function(c){ var e=cel(c[0],c[1]); e.style.background=cor; e.style.color="#14152e"; e.classList.remove("pista"); }); p.li.className="ok"; p.li.style.background=cor; som("certo"); painel(); narra(p.t.toLowerCase(),{espera:300});
  if(achou===alvo.length){ jogando=false; vaiFim=.9; } return true;
}
$("grade").addEventListener("pointerdown",function(e){ if(!jogando) return; e.preventDefault(); ini=onde(e); fimSel=ini; try{ this.setPointerCapture(e.pointerId); }catch(x){} pintaSel([ini]); });
$("grade").addEventListener("pointermove",function(e){ if(!ini||!jogando) return; fimSel=onde(e); pintaSel(reta(ini,fimSel)); });
$("grade").addEventListener("pointerup",function(){
  if(!ini||!jogando) return; var r=reta(ini,fimSel),a=ini; ini=null;
  if(r.length>1){ toque=null; if(!confere(r)) som("errado"); return; }
  /* sem arrastar: o primeiro toque marca o começo e o segundo marca o fim */
  if(!toque||(toque[0]===a[0]&&toque[1]===a[1])){ toque=toque?null:a; som("clique"); pintaSel(toque?[a]:null); return; }
  var dx=Math.abs(a[0]-toque[0]),dy=Math.abs(a[1]-toque[1]); if(!(dx===0||dy===0||dx===dy)||!confere(reta(toque,a))){ som("errado"); pintaSel(); } toque=null;
});
$("grade").addEventListener("pointercancel",function(){ ini=null; pintaSel(); });
$("dica").addEventListener("click",function(){ if(!jogando) return; var p=alvo.filter(function(q){ return !q.ok; })[0]; if(!p) return; dicas++; painel(); som("tique"); var e=cel(p.x,p.y); e.classList.remove("pista"); void e.offsetWidth; e.classList.add("pista"); p.li.style.borderColor="#f59e0b"; });
$("sair").addEventListener("click",function(){ jogando=false; telas("inicio"); });
setInterval(function(){ var h=Date.now(),d=Math.min(.5,(h-ant)/1000); ant=h; if($("jogo").hidden||$("ajudaBox").classList.contains("on")||document.hidden) return;
  if(jogando){ tempo+=d; $("pts").textContent=rel(tempo); } else if(vaiFim>0){ vaiFim-=d; if(vaiFim<=0){ var pontos=Math.max(10,alvo.length*10*nivel+Math.max(0,Math.round([0,120,240,420][nivel]-tempo)/2|0)-dicas*10); final(alvo.length,alvo.length,pontos,[],RK); $("fimTit").textContent="Você achou todas!"; $("fimInfo").textContent=alvo.length+" palavras em "+rel(tempo)+", com "+(dicas===0?"nenhuma dica":dicas===1?"1 dica":dicas+" dicas")+". Fez "+pontos+" pontos."; } } },100);
ligaBotoes(comecar); RK.init();
