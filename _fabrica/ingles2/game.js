/* [figura, palavra em inglês, português, jeito aproximado de falar] */
var T={
animais:["🐶","Animais",[["🐶","dog","cachorro","dóg"],["🐱","cat","gato","quét"],["🐦","bird","passarinho","bârd"],["🐟","fish","peixe","fích"],["🐴","horse","cavalo","rórs"],["🐮","cow","vaca","cáu"],["🐷","pig","porco","píg"],["🦆","duck","pato","dâk"],["🦁","lion","leão","láion"],["🐵","monkey","macaco","mânki"],["🐰","rabbit","coelho","rébit"],["🐘","elephant","elefante","élefant"]]],
comidas:["🍎","Comidas",[["🍎","apple","maçã","épou"],["🍌","banana","banana","banéna"],["🍞","bread","pão","bréd"],["🥛","milk","leite","mílk"],["🧀","cheese","queijo","tchíz"],["🥚","egg","ovo","ég"],["🍰","cake","bolo","quêik"],["🍇","grapes","uvas","grêips"],["🥕","carrot","cenoura","quérot"],["🍚","rice","arroz","ráiss"],["🍍","pineapple","abacaxi","páinépou"],["🍓","strawberry","morango","stróbéri"]]],
cores:["🌈","Cores",[["🔴","red","vermelho","réd"],["🔵","blue","azul","blú"],["🟢","green","verde","grín"],["🟡","yellow","amarelo","iélou"],["🟠","orange","laranja","órindj"],["🟣","purple","roxo","pârpou"],["🟤","brown","marrom","bráun"],["⚫","black","preto","blék"],["⚪","white","branco","uáit"]]],
numeros:["🔢","Números",[["1","one","um","uán"],["2","two","dois","tchú"],["3","three","três","frí, com a língua entre os dentes"],["4","four","quatro","fór"],["5","five","cinco","fáiv"],["6","six","seis","síks"],["7","seven","sete","séven"],["8","eight","oito","êit"],["9","nine","nove","náin"],["10","ten","dez","tén"]]],
casa:["🏠","Casa e escola",[["🏠","house","casa","ráus"],["🛏️","bed","cama","béd"],["🪑","chair","cadeira","tchér"],["🚪","door","porta","dór"],["📖","book","livro","búk"],["✏️","pencil","lápis","pénsou"],["🔑","key","chave","quí"],["⏰","clock","relógio","clók"],["🎒","backpack","mochila","békpék"],["☂️","umbrella","guarda-chuva","ambréla"],["✂️","scissors","tesoura","sízors"]]],
natureza:["🌳","Natureza",[["☀️","sun","sol","sân"],["🌙","moon","lua","mún"],["⭐","star","estrela","stár"],["🌳","tree","árvore","trí"],["🌸","flower","flor","fláuer"],["🌧️","rain","chuva","rêin"],["🔥","fire","fogo","fáier"],["🍃","leaf","folha","líf"],["🌈","rainbow","arco-íris","rêinbou"],["❄️","snow","neve","snôu"],["⛰️","mountain","montanha","máuntein"]]],
corpo:["👋","Corpo e roupas",[["👁️","eye","olho","ái"],["👂","ear","orelha","íer"],["👃","nose","nariz","nôuz"],["👄","mouth","boca","máuf, com a língua entre os dentes"],["✋","hand","mão","rénd"],["🦶","foot","pé","fút"],["👕","shirt","camisa","chârt"],["👟","shoe","sapato","chú"],["👗","dress","vestido","drés"],["🧢","cap","boné","quép"],["🧦","socks","meias","sóks"]]],
transportes:["🚗","Transportes",[["🚗","car","carro","cár"],["🚌","bus","ônibus","bâs"],["🚲","bike","bicicleta","báik"],["✈️","plane","avião","plêin"],["🚂","train","trem","trêin"],["⛵","boat","barco","bôut"],["🚚","truck","caminhão","trâk"],["🚁","helicopter","helicóptero","rélicópter"],["🚀","rocket","foguete","rókit"],["🏍️","motorcycle","moto","môutorsáikou"]]]
};
var SS=window.speechSynthesis,RK=makeRanking({key:"ingles2",fmt:function(r){ return r.s+" pontos"; }}),tema="animais",modo="ouvir",fila,i,pontos,seguidas,acertos,erros,at,aberto=false,viu=false,rel=0;
Object.keys(T).concat("mistura").forEach(function(k){ var b=document.createElement("button"),e=document.createElement("b"); b.className="op"+(k==="animais"?" on":""); b.dataset.v=k; e.textContent=k==="mistura"?"🎲":T[k][0]; b.appendChild(e); b.appendChild(document.createTextNode(k==="mistura"?"Misturado":T[k][1])); $("temas").appendChild(b); });
escolha($("temas"),function(v){ tema=v; }); escolha($("modos"),function(v){ modo=v; });
function vozes(){ try{ return SS?SS.getVoices():[]; }catch(e){ return []; } }
if(SS) vozes();
function ingles(){ return melhorVoz(/^en/i); }
/* sem voz em inglês no aparelho, a palavra aparece escrita e o jogo continua */
function semVoz(){ if(viu) return; mostrarPalavra(); $("ouvir").hidden=true; if(!$("aviso")){ var a=document.createElement("div"); a.id="aviso"; a.style.fontSize=".84rem"; a.textContent="Este aparelho está sem voz em inglês. Leia a palavra!"; document.querySelector(".balao").appendChild(a); } }
function diz(t,lento){
  if(!SS||!window.SpeechSynthesisUtterance||(vozes().length&&!ingles())){ semVoz(); return; }
  try{ SS.cancel(); var u=new SpeechSynthesisUtterance(t),v=ingles(),ok=false,q=++rel; u.lang="en-US"; if(v) u.voice=v; u.rate=lento?.65:.85; u.pitch=1.2;
    u.onstart=function(){ ok=true; $("mouth").setAttribute("d","M88 130 q12 18 24 0 q-12 -4 -24 0"); }; u.onend=function(){ boca(false); if(!ok&&q===rel&&aberto) semVoz(); }; u.onerror=function(e){ boca(false); if(!ok&&e.error!=="canceled"&&e.error!=="interrupted"&&q===rel) semVoz(); };
    SS.speak(u); setTimeout(function(){ if(!ok&&q===rel&&aberto) semVoz(); },2500); }catch(e){ semVoz(); }
}
function boca(feliz){ $("mouth").setAttribute("d",feliz?"M84 130 q16 18 32 0":"M88 132 q12 10 24 0"); $("armsUp").style.display=feliz?"":"none"; $("armsDown").style.display=feliz?"none":""; }
function mostrarPalavra(){ viu=true; $("palavra").textContent=at[1]; $("mostrar").hidden=true; }
function comecar(){
  var a=tema==="mistura"?[].concat.apply([],Object.keys(T).map(function(k){ return T[k][2]; })):T[tema][2]; fila=sorteia(a).slice(0,10); while(fila.length<10) fila.push(sorteia(a.filter(function(x){ return fila[fila.length-1]!==x; }))[0]);
  i=0;pontos=0;seguidas=0;acertos=0;erros=[]; telas("jogo"); mostra();
}
function tudo(){ for(var k in T) if(T[k][2].indexOf(at)>=0) return T[k][2]; }
function mostra(){
  pararNarra(); at=fila[i];aberto=true;viu=false; boca(false); $("palavra").textContent="Onde está?"; $("mostrar").hidden=false; $("ouvir").hidden=false; if($("aviso")) $("aviso").remove(); $("saber").hidden=$("proxima").hidden=true;
  $("num").textContent=(i+1)+"/10";$("pts").textContent=pontos;$("seg").textContent=seguidas;
  var f=$("figuras"); f.textContent=""; sorteia([at].concat(sorteia(tudo().filter(function(x){ return x!==at; })).slice(0,3))).forEach(function(x){ var b=document.createElement("button"); b.className="fig"; b.textContent=x[0]; b.dataset.p=x[1]; b.setAttribute("aria-label","Figura: "+x[2]); b.addEventListener("click",function(){ responde(x); }); f.appendChild(b); });
  if(modo==="ler") mostrarPalavra(); window.scrollTo(0,0); diz(at[1]);
}
function responde(x){
  if(!aberto) return; aberto=false; var ok=x===at,ajudou=viu&&modo==="ouvir"; mostrarPalavra(); Array.prototype.forEach.call($("figuras").children,function(b){ b.disabled=true; b.classList.add(b.dataset.p===at[1]?"certa":b.dataset.p===x[1]?"errada":"fora"); });
  if(ok){ acertos++;seguidas++; var g=(modo==="ler"||ajudou?10:15)+Math.min(10,(seguidas-1)*2); pontos+=g; som("certo"); boca(true); saber("Muito bem! +"+g+" pontos","",""); } else { seguidas=0; som("errado"); erros.push([at[0]+" "+at[1]+":",at[2]]); saber("Quase!","Você tocou em "+x[1]+" ("+x[2]+"). ",""); }
  var e=document.createElement("b"); e.textContent=at[1]+" = "+at[2]; $("saber").appendChild(e); $("saber").appendChild(document.createTextNode("Fala assim: "+at[3]+". Repita em voz alta!"));
  $("pts").textContent=pontos;$("seg").textContent=seguidas; if(narraLig&&!semVozPt()) narra([ok?"Muito bem!":"Quase!",{en:at[1]},"quer dizer "+at[2]+".","Repita:",{en:at[1]}],{espera:450}); else if($("aviso")===null) setTimeout(function(){ if(!aberto&&!$("jogo").hidden) diz(at[1],true); },650); segue(i<9?"Próxima palavra":"Ver resultado");
}
$("ouvir").addEventListener("click",function(){ pararNarra(); diz(at[1],true); }); $("mostrar").addEventListener("click",mostrarPalavra);
$("proxima").addEventListener("click",function(){ i++; if(SS) try{ SS.cancel(); }catch(e){} if(i<10) mostra(); else { aberto=false; final(acertos,10,pontos,erros,RK); } });
ligaBotoes(comecar); RK.init();
