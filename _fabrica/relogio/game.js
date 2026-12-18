var HORAS=["","uma","duas","três","quatro","cinco","seis","sete","oito","nove","dez","onze","doze"],MIN={5:"cinco",10:"dez",15:"quinze",20:"vinte",25:"vinte e cinco",30:"meia",35:"trinta e cinco",40:"quarenta",45:"quarenta e cinco",50:"cinquenta",55:"cinquenta e cinco"};
var RK=makeRanking({key:"relogio",fmt:function(r){ return r.s+" pontos"; }}),modo="ler",nivel=1,i,pontos,seguidas,acertos,erros,alvo,ant="",H=12,M=0,aberto=false,passo=30;
escolha($("modos"),function(v){ modo=v; }); escolha($("niveis"),function(v){ nivel=+v; });
function dig(h,m){ return h+":"+("0"+m).slice(-2); }
function fala(h,m){
  var t=HORAS[h]+(m===0?(h===1?" hora":" horas")+" em ponto":" e "+MIN[m]);
  if(m>30){ var p=h%12+1; t+=", ou "+MIN[60-m]+" para "+(p===1?"a uma":"as "+HORAS[p]); } return t;
}
var NS="http://www.w3.org/2000/svg",ph,pm;
function el(n,a,c){ var e=document.createElementNS(NS,n); for(var k in a) e.setAttribute(k,a[k]); if(c) e.setAttribute("class",c); $("relogio").appendChild(e); return e; }
(function(){
  el("circle",{cx:100,cy:100,r:94,"stroke-width":7},"mostra");
  for(var k=0;k<60;k++){ var a=k*6*Math.PI/180,g=k%5===0; el("line",{x1:100+Math.sin(a)*(g?80:84),y1:100-Math.cos(a)*(g?80:84),x2:100+Math.sin(a)*88,y2:100-Math.cos(a)*88,"stroke-width":g?2.6:1},"tr"); }
  for(k=1;k<=12;k++){ a=k*30*Math.PI/180; el("text",{x:100+Math.sin(a)*67,y:100-Math.cos(a)*67+6},"nr").textContent=k; }
  ph=el("line",{x1:100,y1:100,x2:100,y2:66,"stroke-width":8.5},"ph"); pm=el("line",{x1:100,y1:100,x2:100,y2:44,"stroke-width":5},"pm"); el("circle",{cx:100,cy:100,r:6.5,fill:"#f59e0b"});
})();
function ponteiros(){ ph.setAttribute("transform","rotate("+((H%12)*30+M/2)+" 100 100)"); pm.setAttribute("transform","rotate("+M*6+" 100 100)"); $("relogio").setAttribute("aria-label",modo==="montar"||!aberto?"Relógio marcando "+dig(H,M):"Relógio: ponteiro pequeno perto do "+H+", ponteiro grande no "+(M/5||12)); }
function comecar(){ i=0;pontos=0;seguidas=0;acertos=0;erros=[]; telas("jogo"); mostra(); }
function sorteiaHora(){ return [inteiro(1,12),inteiro(0,60/passo-1)*passo]; }
function mostra(){
  passo=[0,30,15,5][nivel]; do{ alvo=sorteiaHora(); if(i===0&&nivel===1) alvo[1]=0; }while(dig(alvo[0],alvo[1])===ant||(modo==="montar"&&alvo[0]===12&&alvo[1]===0)); ant=dig(alvo[0],alvo[1]); aberto=true;
  $("num").textContent=(i+1)+"/10"; $("pts").textContent=pontos; $("seg").textContent=seguidas; $("saber").hidden=$("proxima").hidden=true; $("opcoes").textContent=""; $("mexe").hidden=$("pronto").hidden=modo==="ler"; window.scrollTo(0,0);
  if(modo==="ler"){
    H=alvo[0];M=alvo[1]; $("enun").textContent="Que horas são?"; narra("Que horas são?"); var o=[ant],c=[[M/5||12,(H%12)*5],[H%12+1,M],[H===1?12:H-1,M],[H,(M+passo)%60],[H%12+1,(M+passo)%60],[H%12+1,(M+60-passo)%60]];
    /* a primeira opção errada troca os ponteiros: é o engano mais comum */
    [c[0]].concat(sorteia(c.slice(1))).forEach(function(x){ var t=dig(x[0],x[1]); if(o.length<4&&o.indexOf(t)<0) o.push(t); });
    botoes($("opcoes"),sorteia(o),ant,function(r){ responde(r===ant,r); });
  } else { H=12;M=0; $("enun").textContent="Coloque os ponteiros em "+ant; narra("Mostre no relógio: "+fala(alvo[0],alvo[1])+"."); }
  ponteiros();
}
function responde(certo,r){
  if(!aberto) return; aberto=false; var f=fala(alvo[0],alvo[1]),g=0; f=f.charAt(0).toUpperCase()+f.slice(1)+".";
  if(modo==="ler") marcaResp($("opcoes"),ant,r); else { H=alvo[0];M=alvo[1]; } ponteiros();
  if(certo){ acertos++;seguidas++; g=10*nivel+(seguidas>=3?5:0); pontos+=g; som("certo"); saber("Acertou! +"+g+" pontos",f); }
  else { seguidas=0; som("errado"); erros.push([ant+":",f]); saber(modo==="ler"?"Quase! O certo é "+ant+".":"Quase! O certo é assim.",f,["Quase! O certo é: "+f]); }
  $("pts").textContent=pontos; $("seg").textContent=seguidas; $("mexe").hidden=$("pronto").hidden=true; segue(i<9?"Próxima pergunta":"Ver resultado");
}
$("pronto").addEventListener("click",function(){ responde(H===alvo[0]&&M===alvo[1],dig(H,M)); });
Array.prototype.forEach.call(document.querySelectorAll("#mexe button"),function(b){ b.addEventListener("click",function(){ if(!aberto) return; if(b.dataset.h) H=(H-1+ +b.dataset.h+12)%12+1; else M=(M+ +b.dataset.m*passo+60)%60; som("tique"); ponteiros(); }); });
/* arrastar: pega o ponteiro que estiver mais perto do dedo */
var pega=null; function ang(e){ var r=$("relogio").getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2; return (Math.atan2(x,-y)*180/Math.PI+360)%360; }
function dif(a,b){ var d=Math.abs(a-b)%360; return d>180?360-d:d; }
$("relogio").addEventListener("pointerdown",function(e){ if(modo!=="montar"||!aberto) return; e.preventDefault(); var a=ang(e),r=this.getBoundingClientRect(),d=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)/(r.width/2),dh=dif(a,(H%12)*30+M/2),dm=dif(a,M*6); pega=Math.abs(dh-dm)<12?(d<.42?"h":"m"):dh<dm?"h":"m"; try{ this.setPointerCapture(e.pointerId); }catch(x){} move(e); });
function move(e){ if(!pega||!aberto) return; var a=ang(e); if(pega==="m") M=Math.round(a/(passo*6))*passo%60; else H=(Math.round((a-M/2+360)/30)%12)||12; ponteiros(); }
$("relogio").addEventListener("pointermove",move); ["pointerup","pointercancel"].forEach(function(t){ $("relogio").addEventListener(t,function(){ if(pega) som("tique"); pega=null; }); });
$("proxima").addEventListener("click",function(){ i++; if(i<10) mostra(); else final(acertos,10,pontos,erros,RK); });
ligaBotoes(comecar); RK.init();
