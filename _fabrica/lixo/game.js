var LX={papel:["Papel","#1d62d1","📄"],plastico:["Plástico","#d42b2b","🧴"],vidro:["Vidro","#15803d","🍾"],metal:["Metal","#facc15","🥫"],organico:["Orgânico","#7a4a26","🍌"],rejeito:["Não reciclável","#5b6270","🚫"]};
var IT=[["📰","Jornal","papel"],["📦","Caixa de papelão","papel"],["📓","Caderno usado","papel"],["✉️","Envelope","papel"],["📖","Revista velha","papel"],["🛍️","Sacola de papel","papel"],["🗺️","Mapa de papel","papel"],
["🧴","Frasco de xampu","plastico"],["🥤","Copo de plástico","plastico"],["🪣","Balde quebrado","plastico"],["🪀","Ioiô de plástico","plastico"],["💧","Garrafa de água de plástico","plastico"],
["🍾","Garrafa de vidro","vidro"],["🫙","Pote de geleia","vidro"],["🍷","Garrafa de suco de uva","vidro"],
["🥫","Lata de ervilha","metal"],["🔩","Parafuso velho","metal"],["🔑","Chave velha","metal"],["🥄","Colher de metal","metal"],["🍳","Frigideira velha","metal"],
["🍌","Casca de banana","organico","Vira adubo para as plantas!"],["🍎","Resto de maçã","organico","Vira adubo para as plantas!"],["🥚","Casca de ovo","organico","Vira adubo para as plantas!"],["🍂","Folhas secas","organico","Viram adubo para as plantas!"],["🍖","Resto de comida","organico","O lixo orgânico é o que vem dos alimentos e das plantas."],["🍊","Casca de laranja","organico","Vira adubo para as plantas!"],["🥬","Resto de salada","organico","Vira adubo para as plantas!"],
["🧻","Papel higiênico usado","rejeito","Papel sujo não dá para reciclar."],["🧽","Esponja de cozinha","rejeito","A esponja comum vai no lixo que não é reciclado."],["👶","Fralda usada","rejeito","Fralda usada não é reciclada."],["🩹","Curativo usado","rejeito","Curativo usado não é reciclado."],["🍽️","Prato de porcelana quebrado","rejeito","Porcelana não é vidro! Peça para um adulto embrulhar os cacos."],["🍬","Chiclete mascado","rejeito","Chiclete não vira adubo nem é reciclado."]];
var DICA={papel:"Papel limpo e seco vai na lixeira azul.",plastico:"Plástico vai na lixeira vermelha.",vidro:"Vidro vai na lixeira verde.",metal:"Metal vai na lixeira amarela.",organico:"Orgânico vai na lixeira marrom.",rejeito:"O que não é reciclado vai na lixeira cinza."};
var TOTAL=20,RK=makeRanking({key:"lixo",fmt:function(r){ return r.s+" pontos"; }}),nivel=1,fila,i,pontos,vidas,seguidas,acertos,erros,atual,aberto=false,y=0,dx=0,dy=0,arr=null,espera=0,ult=0;
escolha($("niveis"),function(v){ nivel=+v; });
function comecar(){
  var ks=Object.keys(LX).slice(0,nivel===1?4:6),b=$("lixeiras"); b.textContent=""; b.className=nivel===1?"quatro":"";
  ks.forEach(function(k){ var e=document.createElement("button"),f=document.createElement("b"); e.className="lx"; e.dataset.k=k; e.style.background=LX[k][1]; if(k==="metal") e.style.color="#2a2000"; f.textContent=LX[k][2]; e.appendChild(f); e.appendChild(document.createTextNode(LX[k][0])); e.addEventListener("click",function(){ joga(k); }); b.appendChild(e); });
  fila=[]; var a=IT.filter(function(x){ return ks.indexOf(x[2])>=0; }); while(fila.length<TOTAL) fila=fila.concat(sorteia(a)); i=0;pontos=0;vidas=3;seguidas=0;acertos=0;erros=[]; telas("jogo"); mostra();
}
function painel(){ $("num").textContent=(i+1)+"/"+TOTAL; $("pts").textContent=pontos; $("seg").textContent="❤️".repeat(vidas)||"0"; }
function mostra(){ atual=fila[i]; y=0;dx=dy=0;arr=null; $("figura").textContent=atual[0]; $("rotulo").textContent=atual[1]; $("item").style.opacity=1; $("saber").hidden=$("proxima").hidden=true; Array.prototype.forEach.call($("lixeiras").children,function(b){ b.classList.remove("bom","ruim","sobre"); }); painel(); pos(); aberto=true; narra(atual[1]); }
function pos(){ var m=$("ceu").clientHeight-$("item").offsetHeight; $("item").style.transform="translate("+dx+"px,"+(y*m+dy)+"px)"; }
function joga(k){
  if(!aberto) return; aberto=false; arr=null; var ok=k===atual[2];
  Array.prototype.forEach.call($("lixeiras").children,function(b){ b.classList.remove("sobre"); if(b.dataset.k===atual[2]) b.classList.add("bom"); else if(b.dataset.k===k) b.classList.add("ruim"); });
  if(ok){ acertos++;seguidas++; pontos+=10*nivel+Math.min(10,seguidas-1); som("certo"); $("item").style.opacity=0; painel(); espera=.55; }
  else { seguidas=0;vidas--; som("errado"); dx=dy=0; pos(); if(!erros.some(function(e){ return e[0]===atual[1]+":"; })) erros.push([atual[1]+":",LX[atual[2]][0]]); painel(); saber((k?"Ops! ":"Caiu no chão! ")+atual[1]+" é "+(atual[2]==="rejeito"?"lixo não reciclável":LX[atual[2]][0].toLowerCase())+".",DICA[atual[2]]+(atual[3]?" "+atual[3]:"")); segue(vidas&&i<TOTAL-1?"Continuar":"Ver resultado"); }
}
function avanca(){ i++; if(i>=TOTAL||vidas<=0) final(acertos,i,pontos,erros,RK); else mostra(); }
$("proxima").addEventListener("click",avanca);
requestAnimationFrame(function q(ms){ var dt=Math.min(.05,ms/1000-ult); ult=ms/1000;
  if(!$("jogo").hidden&&!$("ajudaBox").classList.contains("on")){ if(espera>0){ espera-=dt; if(espera<=0) avanca(); } else if(aberto&&!arr){ y+=dt/([0,14,10,6][nivel]*Math.max(.55,1-i*.02)); if(y>=1){ y=1; pos(); joga(null); } else pos(); } }
  requestAnimationFrame(q); });
/* arrastar até a lixeira */
function alvoDe(e){ var f=null; Array.prototype.forEach.call($("lixeiras").children,function(b){ var r=b.getBoundingClientRect(),s=e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top-14&&e.clientY<r.bottom; b.classList.toggle("sobre",s); if(s) f=b.dataset.k; }); return f; }
$("item").addEventListener("pointerdown",function(e){ if(!aberto) return; arr=[e.clientX,e.clientY]; $("ceu").style.overflow="visible"; $("item").style.zIndex=5; try{ this.setPointerCapture(e.pointerId); }catch(x){} });
$("item").addEventListener("pointermove",function(e){ if(!arr||!aberto) return; dx=e.clientX-arr[0];dy=e.clientY-arr[1]; pos(); alvoDe(e); });
["pointerup","pointercancel"].forEach(function(t){ $("item").addEventListener(t,function(e){ $("ceu").style.overflow=""; if(!arr||!aberto){ arr=null; return; } var k=t==="pointerup"?alvoDe(e):null; arr=null; if(k) joga(k); else { dx=dy=0; pos(); } }); });
ligaBotoes(comecar); RK.init();
