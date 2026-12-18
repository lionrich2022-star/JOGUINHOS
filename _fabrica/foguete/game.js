var LUGARES=[["🌍 Saindo da Terra","#4aa3ee","#bfe3ff"],["☁️ Acima das nuvens","#1f5fb4","#7cc1f5"],["🌌 Espaço","#0b1038","#27337c"],["🌙 Passando pela Lua","#090b26","#23264f"],["🔴 Chegando a Marte","#1c0a1e","#5a2030"],["🟠 Júpiter","#1a1020","#5b3a2a"],["🪐 Saturno","#14102a","#4b3b6e"],["🔵 Urano","#07182c","#1b5a72"],["🌀 Netuno","#060d33","#1c3aa0"],["✨ Fora do Sistema Solar","#05040f","#2d1250"]];
var POR_LUGAR=5, NOMENIV=["","fácil","médio","difícil"];
var RK=makeRanking({key:"foguete",fmt:function(r){ return r.s+" pontos"; }});
var tipo="x", nivel=1, pontos,acertos,seguidas,comb,erros,conta,aberto=false,jogando=false,ultima="",espera=0;
escolha($("contas"),function(v){ tipo=v; }); escolha($("niveis"),function(v){ nivel=+v; });
function cria(){
  var t=tipo==="*"?"+-x/"[inteiro(0,3)]:tipo,a,b,r,s,max=[0,10,50,200][nivel],tab=[0,[1,5],[2,10],[3,12]][nivel];
  if(t==="+"){ a=inteiro(1,max); b=inteiro(1,max); r=a+b; s="+"; }
  if(t==="-"){ a=inteiro(2,max); b=inteiro(1,a); r=a-b; s="−"; }
  if(t==="x"){ a=inteiro(tab[0],tab[1]); b=inteiro(1,nivel===3?12:10); r=a*b; s="×"; }
  if(t==="/"){ b=inteiro(tab[0],tab[1]); r=inteiro(1,nivel===3?12:10); a=b*r; s="÷"; }
  return {txt:a+" "+s+" "+b,r:r,a:a,b:b,t:t};
}
function alternativas(c){
  var viz=c.t==="x"?[c.r+c.a,c.r-c.a,c.r+c.b,c.r-c.b,c.r+1,c.r-1,c.r+10]:[c.r+1,c.r-1,c.r+2,c.r-2,c.r+10,c.r-10,c.r+3];
  var o=[c.r]; sorteia(viz).forEach(function(v){ if(o.length<4&&v>=0&&o.indexOf(v)<0) o.push(v); });
  for(var k=4;o.length<4;k++) if(o.indexOf(c.r+k)<0) o.push(c.r+k);
  return sorteia(o);
}
function nova(){
  var n=0; do{ conta=cria(); }while(conta.txt===ultima&&++n<20); ultima=conta.txt;
  $("conta").textContent=conta.txt+" = ?"; var cx=$("opcoes"); cx.textContent="";
  alternativas(conta).forEach(function(v){ var b=document.createElement("button"); b.className="num"; b.textContent=v; b.addEventListener("click",function(){ responde(v,b); }); cx.appendChild(b); });
  aberto=true; narra(conta.txt+" = ?");
}
function comecar(){ pontos=0;acertos=0;seguidas=0;comb=100;erros=[];jogando=true;altura=0;alvo=0;part=[];balanco=0; telas("jogo"); ajusta(); painel(); $("aviso").textContent=""; nova(); }
function fase(){ return Math.min(LUGARES.length-1,Math.floor(acertos/POR_LUGAR)); }
function painel(){ $("pts").textContent=pontos; $("ac").textContent=acertos; $("seg").textContent=seguidas; $("lugar").textContent=LUGARES[fase()][0]; }
function responde(v,b){
  if(!aberto||!jogando) return; aberto=false; var antes=fase();
  Array.prototype.forEach.call($("opcoes").children,function(o){ if(+o.textContent===conta.r) o.classList.add("certa"); });
  $("conta").textContent=conta.txt+" = "+conta.r;
  if(v===conta.r){
    acertos++; seguidas++; pontos+=10*nivel+Math.min(10,seguidas-1); comb=Math.min(100,comb+[0,20,18,16][nivel]); alvo=acertos; turbo=1; som("certo");
    if(fase()!==antes){ som("vitoria"); avisa(LUGARES[fase()][0]+"!",1600); } else avisa(seguidas>=3?seguidas+" seguidas!":"Isso!",600);
    espera=.45;
  } else {
    b.classList.add("errada"); seguidas=0; comb=Math.max(0,comb-12); balanco=1; som("errado"); avisa("A resposta é "+conta.r,1700); narra("A resposta é "+conta.r+".",{espera:250}); espera=1.7;
    if(!erros.some(function(e){ return e.txt===conta.txt; })) erros.push(conta);
  }
  painel();
}
var tAviso; function avisa(t,ms){ $("aviso").textContent=t; clearTimeout(tAviso); tAviso=setTimeout(function(){ $("aviso").textContent=""; },ms); }
function acabou(){
  jogando=false; aberto=false; som("errado"); telas("fim"); var r=RK.submit(pontos,0);
  $("fimTit").textContent="Você chegou até: "+LUGARES[fase()][0].replace(/^\S+\s/,"");
  $("fimInfo").textContent=acertos+(acertos===1?" conta certa":" contas certas")+" e "+pontos+" pontos no nível "+NOMENIV[nivel]+"."; $("fimRank").textContent=RK.line(r); narraFim();
  $("revisar").hidden=!erros.length; $("revLista").textContent=""; erros.slice(0,10).forEach(function(e){ var l=document.createElement("li"),s=document.createElement("strong"); l.textContent=e.txt+" = "; s.textContent=e.r; l.appendChild(s); $("revLista").appendChild(l); });
}
$("comecar").addEventListener("click",comecar); $("denovo").addEventListener("click",comecar); $("outro").addEventListener("click",function(){ telas("inicio"); });
document.addEventListener("keydown",function(e){ if(!jogando||$("ajudaBox").classList.contains("on")) return; var n="1234".indexOf(e.key); if(n>=0&&$("opcoes").children[n]) $("opcoes").children[n].click(); });
/* ---- cena ---- */
var cv=$("cv"),g=cv.getContext("2d"),W=0,H=0,altura=0,alvo=0,turbo=0,balanco=0,part=[],ult=0,calmo=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
var estrelas=[]; for(var z=0;z<90;z++) estrelas.push([Math.random(),Math.random(),.5+Math.random()*1.6]);
var nuvens=[]; for(z=0;z<7;z++) nuvens.push([Math.random(),Math.random(),.6+Math.random()*.8]);
function ajusta(){ var r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1); if(!r.width) return; W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0); }
window.addEventListener("resize",ajusta);
function rgb(h){ return [1,3,5].map(function(k){ return parseInt(h.substr(k,2),16); }); }
function mistura(a,b,t){ a=rgb(a);b=rgb(b); return "rgb("+a.map(function(v,k){ return Math.round(v+(b[k]-v)*t); }).join(",")+")"; }
function bola(x,y,r,c1,c2){ var q=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); q.addColorStop(0,c1);q.addColorStop(1,c2); g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill(); }
/* cada planeta cruza a tela enquanto o foguete está na fase dele */
function planeta(f,p){
  var y=-H*.45+p*H*1.5,x=W*.78,r=Math.min(W,H)*.2;
  if(f===3){ bola(x,y,r,"#f5f5f7","#9a9aa8"); g.fillStyle="rgba(90,90,110,.35)"; [[-.3,-.2,.18],[.25,.1,.24],[-.1,.45,.13],[.35,-.4,.1]].forEach(function(c){ g.beginPath();g.arc(x+c[0]*r,y+c[1]*r,c[2]*r,0,7);g.fill(); }); }
  if(f===4) bola(x,y,r,"#ff9a6b","#a33b22");
  if(f===5){ r*=1.35; bola(x,y,r,"#ffe2b8","#b0703c"); g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip(); ["rgba(150,80,40,.45)","rgba(255,240,210,.4)","rgba(140,70,40,.4)"].forEach(function(c,k){ g.fillStyle=c;g.fillRect(x-r,y-r*.55+k*r*.42,r*2,r*.2); }); g.fillStyle="#c4512d";g.beginPath();g.ellipse(x+r*.35,y+r*.5,r*.2,r*.11,0,0,7);g.fill();g.restore(); }
  if(f===6){ g.strokeStyle="rgba(240,215,160,.85)";g.lineWidth=r*.16; g.beginPath();g.ellipse(x,y,r*1.65,r*.42,-.3,Math.PI,Math.PI*2);g.stroke(); bola(x,y,r,"#fff0c4","#c79a52"); g.beginPath();g.ellipse(x,y,r*1.65,r*.42,-.3,0,Math.PI);g.stroke(); }
  if(f===7) bola(x,y,r,"#d7fbff","#55b4c4");
  if(f===8) bola(x,y,r,"#8fb4ff","#1f3fb8");
}
function desenha(t){
  var f=Math.min(LUGARES.length-1,altura/POR_LUGAR),a=Math.floor(f),p=f-a,m=Math.max(0,(p-.75)*4),n=Math.min(LUGARES.length-1,a+1),q=g.createLinearGradient(0,0,0,H);
  q.addColorStop(0,mistura(LUGARES[a][1],LUGARES[n][1],m)); q.addColorStop(1,mistura(LUGARES[a][2],LUGARES[n][2],m)); g.fillStyle=q; g.fillRect(0,0,W,H);
  var rola=altura*.22+(calmo?0:t*.02), noite=Math.max(0,Math.min(1,(altura-POR_LUGAR*1.3)/4));
  if(noite>0){ g.fillStyle="#fff"; estrelas.forEach(function(s){ g.globalAlpha=noite*(.45+s[2]*.3); g.beginPath();g.arc(s[0]*W,((s[1]+rola*s[2]*.5)%1)*H,s[2],0,7);g.fill(); }); g.globalAlpha=1; }
  var nub=1-Math.max(0,Math.min(1,(altura-POR_LUGAR*1.5)/3));
  if(nub>0){ g.fillStyle="#fff"; nuvens.forEach(function(c){ var x=c[0]*W,y=((c[1]+rola)%1.3-.15)*H,s=22*c[2]; g.globalAlpha=.8*nub; g.beginPath();g.arc(x,y,s,0,7);g.arc(x+s,y+4,s*.8,0,7);g.arc(x-s,y+5,s*.7,0,7);g.arc(x+s*.3,y-s*.5,s*.8,0,7);g.fill(); }); g.globalAlpha=1; }
  var chao=H*.2-altura*H*.12; if(chao>0){ g.fillStyle="#3f9d4e";g.beginPath();g.ellipse(W/2,H+10,W*.85,chao+10,0,0,7);g.fill(); }
  if(a>=3) planeta(a,p);
  var rx=W/2+(calmo?0:Math.sin(t*1.7)*5)+(balanco>0?Math.sin(t*45)*9*balanco:0), ry=H*.52-turbo*H*.1, e=Math.min(1.15,H/230);
  part.forEach(function(k){ g.globalAlpha=k[4]; g.fillStyle=k[5]; g.beginPath();g.arc(k[0],k[1],k[6]*k[4],0,7);g.fill(); }); g.globalAlpha=1;
  g.save();g.translate(rx,ry);g.scale(e,e);g.rotate(balanco>0?Math.sin(t*30)*.12*balanco:0);
  var ch=26+turbo*26+(calmo?0:Math.sin(t*40)*4);
  g.fillStyle="#f97316";g.beginPath();g.moveTo(-11,42);g.quadraticCurveTo(0,42+ch*1.7,11,42);g.fill(); g.fillStyle="#fde047";g.beginPath();g.moveTo(-6,42);g.quadraticCurveTo(0,42+ch,6,42);g.fill();
  g.fillStyle="#7c3aed";g.beginPath();g.moveTo(-17,14);g.quadraticCurveTo(-36,30,-31,50);g.lineTo(-13,38);g.fill();g.beginPath();g.moveTo(17,14);g.quadraticCurveTo(36,30,31,50);g.lineTo(13,38);g.fill();
  q=g.createLinearGradient(-20,0,20,0);q.addColorStop(0,"#fff");q.addColorStop(.6,"#eef0ff");q.addColorStop(1,"#b9bede");g.fillStyle=q;g.beginPath();g.moveTo(0,-56);g.bezierCurveTo(26,-32,24,18,14,42);g.lineTo(-14,42);g.bezierCurveTo(-24,18,-26,-32,0,-56);g.fill();
  g.fillStyle="#f472b6";g.beginPath();g.moveTo(0,-56);g.bezierCurveTo(13,-44,17,-33,18.5,-25);g.lineTo(-18.5,-25);g.bezierCurveTo(-17,-33,-13,-44,0,-56);g.fill();
  g.fillStyle="#312e81";g.beginPath();g.arc(0,-6,12,0,7);g.fill();g.fillStyle="#67e8f9";g.beginPath();g.arc(0,-6,9,0,7);g.fill();g.fillStyle="rgba(255,255,255,.8)";g.beginPath();g.arc(-3,-9,3,0,7);g.fill();
  g.restore();
  if(!calmo&&jogando&&part.length<90) part.push([rx+(Math.random()-.5)*12,ry+48*e,(Math.random()-.5)*26,90+Math.random()*70+turbo*120,1,Math.random()<.5?"#fb923c":"#fde68a",5+Math.random()*5]);
}
function quadro(ms){
  var t=ms/1000,dt=Math.min(.05,t-ult);ult=t;
  if(jogando){
    var parado=$("ajudaBox").classList.contains("on")||document.hidden;
    if(!parado){
      if(espera>0){ espera-=dt; if(espera<=0){ if(comb<=0) acabou(); else nova(); } }
      else if(aberto){ comb-=dt*([0,3.2,4.2,5][nivel]+Math.min(3,acertos*.05)); if(comb<=0){ comb=0; aberto=false; if(!erros.some(function(x){ return x.txt===conta.txt; })) erros.push(conta); avisa("O combustível acabou!",1500); espera=1.5; $("conta").textContent=conta.txt+" = "+conta.r; } }
    }
    altura+=(alvo-altura)*Math.min(1,dt*2.6); turbo=Math.max(0,turbo-dt*1.3); balanco=Math.max(0,balanco-dt*1.6);
    part=part.filter(function(k){ k[0]+=k[2]*dt;k[1]+=k[3]*dt;k[4]-=dt*1.7; return k[4]>0; });
    $("combI").style.transform="scaleX("+comb/100+")"; $("comb").classList.toggle("pouco",comb<28); if(W) desenha(t);
  }
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro); RK.init();
