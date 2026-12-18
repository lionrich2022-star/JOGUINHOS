/* ===== peças comuns ===== */
var EQ=["Azul","Vermelha","Verde","Laranja"],EQC=["#1d4ed8","#be123c","#15803d","#b45309"],LET="ABCD";
var PAC=PAC||window.PAC||{}; PAC.c=PAC.c||"gin-"; PAC.perg=PAC.perg||"gincana-perguntas"; PAC.menu=PAC.menu||["quiz","quem","botao","cabo","corrida"]; PAC.tema=PAC.tema||"biblia"; PAC.gera=PAC.gera||{};
var TEM=PAC.temas||{biblia:["📖","Bíblia"],meus:["✏️","Minhas perguntas"],geral:["🎲","Conhecimentos gerais"],ciencias:["🔬","Ciências"],geografia:["🌎","Geografia"],historia:["🏛️","História"],animais:["🦁","Animais"],esportes:["⚽","Esportes"],portugues:["📚","Português"],artes:["🎨","Artes"]};
function h(t,c,f){ var e=document.createElement(t); if(c) e.className=c; [].concat(f==null?[]:f).forEach(function(x){ e.appendChild(typeof x==="object"?x:document.createTextNode(x)); }); if(t==="button") e.type="button"; return e; }
function bt(c,t,f){ var b=h("button",c,t); b.addEventListener("click",f); return b; }
function poe(el,l){ el.textContent=""; l.forEach(function(x){ if(x) el.appendChild(x); }); }
function jl(k,p){ try{ var v=JSON.parse(lsGet(k)); return v==null?p:v; }catch(e){ return p; } }
function js(k,v){ lsSet(k,JSON.stringify(v)); }
function agora(){ return Date.now(); }
function modo(m){ ["inicio","cel","tv","editor"].forEach(function(x){ $(x).hidden=x!==m; }); document.body.className=m==="cel"?"mcel":m==="tv"?"mtv":""; window.scrollTo(0,0); }
var trava=null; function acesa(){ try{ if(navigator.wakeLock&&!document.hidden) navigator.wakeLock.request("screen").then(function(w){ trava=w; }).catch(function(){}); }catch(e){} }
document.addEventListener("visibilitychange",function(){ if(!document.hidden&&(!$("cel").hidden||!$("tv").hidden)) acesa(); });
function festa(){ if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches) return; var c=["#ec4899","#3b82f6","#fbbf24","#22c55e","#a78bfa"]; for(var i=0;i<70;i++){ var d=h("div","conf-p"); d.style.left=Math.random()*100+"vw"; d.style.background=c[i%5]; d.style.animationDuration=2.2+Math.random()*2.4+"s"; d.style.animationDelay=Math.random()*1.2+"s"; d.addEventListener("animationend",function(){ this.remove(); }); document.body.appendChild(d); } }
function meusQ(){ return jl(PAC.perg,[]); }
function ehVf(q){ return q[4]==null&&(q[2]==="Verdadeiro"||q[2]==="Falso"); }
function opcoes(q){ return ehVf(q)?["Verdadeiro","Falso"]:q[4]==null?[q[2],q[3]].sort():sorteia(q.slice(2,6)); }
function vf(l){ return l.map(function(q){ return q.length===4&&(q[2]==="V"||q[2]==="F")?[q[0],q[1],q[2]==="V"?"Verdadeiro":"Falso",q[2]==="V"?"Falso":"Verdadeiro",null,null,q[3]]:q; }); }
function banco(tema,nivel,meus){ if(tema==="meus") return meus||meusQ(); if(PAC.gera[tema]) return PAC.gera[tema](nivel); var a=[]; (tema==="geral"?(PAC.geral||["ciencias","geografia","historia","animais","esportes","portugues","artes"]):[tema]).forEach(function(k){ a=a.concat(vf(BANCO[k]).filter(function(q){ return q[0]<=nivel; })); }); return a; }
function cronometro(barra,num,ini,ms){ var t=setInterval(pinta,100),u=-1; function pinta(){ if(!barra.isConnected){ clearInterval(t); return; } var r=Math.max(0,ms-Math.max(0,agora()-ini)); barra.style.transform="scaleX("+r/ms+")"; if(num){ var s=Math.ceil(r/1000); num.textContent=s; if(s!==u&&s<=5&&s>0&&agora()>=ini) som("tique"); u=s; } if(!r) clearInterval(t); } pinta(); }
/* ===== celular ===== */
var C={rede:null,id:lsGet("gin-id"),cod:"",nome:"",v:0,E:null,eu:{},ult:null,dentro:false,tent:0};
if(!C.id){ C.id=Math.random().toString(36).slice(2,8)+Math.random().toString(36).slice(2,6); lsSet("gin-id",C.id); }
function cEnvia(o,guarda){ o.id=C.id; if(guarda) C.ult=o; return envia([[PAC.c+C.cod+"-telao","c",o]]); }
function cEntra(){
  C.cod=$("cod").value.replace(/\D/g,""); C.nome=cleanName($("nome").value).slice(0,14); $("erro").textContent="";
  if(C.cod.length!==4){ $("erro").textContent="Digite os 4 números que estão no telão."; $("cpCod").hidden=false; $("cod").focus(); return; } if(!C.nome){ $("erro").textContent="Escreva o seu nome."; $("nome").focus(); return; }
  lsSet(NAME_KEY,C.nome); js(PAC.c+"ultima",{c:C.cod,n:C.nome,t:agora()}); C.v=0; C.E=null; C.dentro=false; C.tent=0; modo("cel"); acesa(); pararNarra(); $("celNome").textContent=C.nome; $("celSala").textContent="Sala "+C.cod; $("celPts").textContent=""; cMsg("⏳","Entrando...","");
  if(C.rede) C.rede.fecha();
  C.rede=Rede([PAC.c+C.cod,PAC.c+C.cod+"-"+C.id],cRecebe,function(on){ $("celRede").hidden=on; if(on){ cEnvia({t:"entra",n:C.nome}); if(C.ult) cEnvia(C.ult); cEspera(); } });
}
function cEspera(){ clearTimeout(C.te); if(C.dentro) return; C.te=setTimeout(function(){ if(C.dentro||!C.rede) return; if(++C.tent<3){ cEnvia({t:"entra",n:C.nome}); cEspera(); } else cSai("Não achei a sala "+C.cod+". Confira o número no telão."); },3500); }
function cSai(m){ if(C.rede) C.rede.fecha(); C.rede=null; C.ult=null; clearTimeout(C.te); modo("inicio"); $("cpCod").hidden=false; $("erro").textContent=m||""; }
function cMsg(e,t,p,c,mais){ $("celCorpo").className=c||""; poe($("celCorpo"),[h("div","msgE",e),h("div","msgT",t),p?h("div","msgP",p):null].concat(mais||[])); }
function cRecebe(canal,ev,E){
  if(ev==="repete"){ if(C.ult) cEnvia(C.ult); if(!C.dentro) cEnvia({t:"entra",n:C.nome}); return; } if(ev!=="e") return;
  if(E.f==="fora"){ cSai("Você saiu da sala."); return; } if(E.f==="tchau"){ cSai("A sala foi encerrada. Obrigado por jogar!"); return; }
  if(E.eu){ C.eu=E.eu; C.dentro=true; C.nome=E.eu.n; } if(!C.dentro||E.v<C.v||(E.v===C.v&&!E.eu)) return;
  var mesma=E.v===C.v&&C.E&&C.E.q===E.q&&C.E.f===E.f; C.v=E.v; C.E=E; C.rec=agora();
  if(E.r&&E.r[C.id]){ var r=E.r[C.id]; C.eu.p=r[2]; C.eu.pos=r[3]; } if(E.lados){ C.eu.lado=E.lados[C.id]; C.eu.k=0; }
  $("celNome").textContent=C.eu.n; $("celPts").textContent=(C.eu.p||0)+" pts"; $("celTopo").style.setProperty("--eq",E.eqs&&C.eu.e!=null?EQC[C.eu.e]:"var(--line)");
  if(mesma&&E.f!=="sala") return; if(C.ult&&C.ult.q!==E.q) C.ult=null; cPinta(E);
}
function cPinta(E){
  var eu=C.eu,r=E.r&&E.r[C.id]; $("celCorpo").className=""; clearTimeout(C.to);
  if(E.f==="sala"){ var g=null; if(E.eqs&&E.lobby){ g=h("div","eqs"); for(var i=0;i<E.eqs;i++) (function(i){ var b=bt("eqb e"+i+(eu.e===i?" on":""),["Equipe "+EQ[i]],function(){ eu.e=i; som("clique"); cEnvia({t:"eq",e:i}); cPinta(E); $("celTopo").style.setProperty("--eq",EQC[i]); }); g.appendChild(b); })(i); }
    cMsg(E.eqs&&!E.lobby?"👀":"🎉",E.lobby?"Você entrou, "+eu.n+"!":"Olhe para o telão!",g?"Toque para escolher a sua equipe:":E.eqs?"Você é da equipe "+EQ[eu.e]+".":"A próxima brincadeira já vai começar.","",g?[g]:[]); return; }
  if(E.f==="perg"){ if(eu.ja===E.q){ cMsg("✅","Resposta enviada!","Agora é torcer. Olhe o telão!"); return; } cMsg("👀","Prepare-se!",E.p); C.to=setTimeout(function(){ cOpcoes(E); },Math.max(0,E.abre)); return; }
  if(E.f==="num"){ if(eu.ja===E.q){ cMsg("✅","Palpite enviado!","Agora é torcer. Olhe o telão!"); return; } cMsg("👀","Prepare-se!",E.p); C.to=setTimeout(function(){ cNum(E); },Math.max(0,E.abre)); return; }
  if(E.f==="res"&&E.num){ if(r&&r[1]>0){ cMsg(r[4]?"🎯":"👏",r[4]?"Na mosca!":"Chegou perto!","+"+r[1]+" pontos. A resposta era "+E.certa+".","ok"); som("certo"); vibra([60,40,60]); } else if(r) { cMsg("😅","Ficou longe","A resposta era "+E.certa+". Você está em "+r[3]+"º lugar.","nao"); som("errado"); } else cMsg("👀","A resposta era:",E.certa); return; }
  if(E.f==="res"){ if(r&&r[0]===1){ cMsg("🎉","Acertou!","+"+r[1]+" pontos. Você está em "+r[3]+"º lugar.","ok"); som("certo"); vibra([60,40,60]); } else if(r&&r[0]===0){ cMsg("😅","Não foi dessa vez",(E.certa?"A resposta era: "+E.certa+". ":"")+"Você está em "+r[3]+"º lugar.","nao"); som("errado"); vibra(200); } else if(E.certa) cMsg("👀","A resposta era:",E.certa); else cMsg("👀","Olhe para o telão!",""); return; }
  if(E.f==="botao"){ if((E.bloq||[]).indexOf(C.id)>=0){ cMsg("🤐","Você já tentou","Agora é a vez dos outros."); return; } if(eu.ja===E.q){ cMsg("⏱️","Você apertou!","Olhe o telão para ver quem foi o primeiro."); return; }
    var ini=C.rec+E.abre,b=bt("",["APERTE!"],function(){ if(b.disabled) return; eu.ja=E.q; vibra(80); som("estouro"); cEnvia({t:"b",q:E.q,ms:agora()-ini},true); cMsg("⏱️","Você apertou!","Olhe o telão para ver quem foi o primeiro."); }); b.id="botaozao"; b.disabled=E.abre>0; if(b.disabled) b.textContent="Espere..."; $("celCorpo").className=""; poe($("celCorpo"),[E.p?h("div","cperg",E.p):null,b,h("div","msgP","Quem apertar primeiro responde!")]); C.to=setTimeout(function(){ b.disabled=false; b.textContent="APERTE!"; vibra(40); },Math.max(0,E.abre)); return; }
  if(E.f==="vez"){ if(E.id===C.id){ cMsg("🎤","É a sua vez!","Responda em voz alta!","ok"); vibra([100,50,100,50,100]); } else cMsg("👂",E.n+" foi mais rápido","Fique atento: se errar, a vez pode ser sua."); return; }
  if(E.f==="puxa"){ if(E.tipo==="corrida"&&eu.lado==null){ cMsg("📣","Torça pelos corredores!","Olhe o telão."); return; } cMsg(E.tipo==="cabo"?"💪":"🏃","Prepare-se!",E.tipo==="cabo"?"Você puxa para o lado "+EQ[eu.lado]+". Cada acerto puxa a corda!":"Cada acerto faz você andar. Seja rápido!"); C.k=eu.k||0; C.fimP=agora()+E.abre+E.ms; C.sac=[]; C.to=setTimeout(function(){ cPuxa(E); },Math.max(0,E.abre)); return; }
  if(E.f==="puxaf"){ if(r&&r[1]>0){ cMsg("🏆",E.tipo==="cabo"?"Seu lado venceu!":"Muito bem!","+"+r[1]+" pontos","ok"); som("vitoria"); vibra([60,40,60]); } else cMsg("👏","Acabou!",E.txt); return; }
  if(E.f==="fim"){ var l=eu.pos||0; cMsg(l===1?"🏆":l===2?"🥈":l===3?"🥉":"👏",l?l+"º lugar":"Fim de jogo!",(eu.p||0)+" pontos. Obrigado por jogar, "+eu.n+"!"); if(l&&l<=3){ festa(); som("vitoria"); } }
}
function vibra(v){ try{ if(navigator.vibrate) navigator.vibrate(v); }catch(e){} }
function marcaOp(l,i){ return l.length===2&&l[0]==="Verdadeiro"?[i?"kF":"kV",i?"✘":"✔"]:["k"+i,LET[i]]; }
function cOps(l,f){ var g=h("div","cops"+(l.length===2?" duas":"")); l.forEach(function(t,i){ var m=marcaOp(l,i),b=bt("cop "+m[0],[h("i","",m[1]),h("span","",t)],function(){ f(i,b,g); }); g.appendChild(b); }); return g; }
function cOpcoes(E){
  if(C.E!==E) return; var ini=C.rec+E.abre,tb=h("div","tbar",[h("i")]); $("celCorpo").className="";
  var g=cOps(E.o,function(i,b,g){ if(C.eu.ja===E.q) return; C.eu.ja=E.q; vibra(30); som("clique"); cEnvia({t:"r",q:E.q,o:i,ms:agora()-ini},true); Array.prototype.forEach.call(g.children,function(x){ x.disabled=true; }); b.classList.add("foi"); tb.replaceWith(h("div","msgP","✅ Enviada! Olhe o telão.")); });
  poe($("celCorpo"),[h("div","cperg",E.p),tb,g]); cronometro(tb.firstChild,null,ini,E.ms); C.to=setTimeout(function(){ if(C.E===E&&C.eu.ja!==E.q) cMsg("⌛","O tempo acabou!","Olhe o telão."); },E.ms-(agora()-ini)+300);
}
function lerNum(t){ t=String(t).replace(/\s/g,""); if(/,/.test(t)) t=t.replace(/\./g,"").replace(",","."); else if(/^-?\d{1,3}(\.\d{3})+$/.test(t)) t=t.replace(/\./g,""); return t===""||!/^-?\d*\.?\d+$/.test(t)?NaN:+t; }
function fmt(v){ return Number(v).toLocaleString("pt-BR",{maximumFractionDigits:2}); }
function cNum(E){
  if(C.E!==E) return; var ini=C.rec+E.abre,tb=h("div","tbar",[h("i")]),inp=h("input","numin"),msg=h("div","msgP",E.un?"Responda em "+E.un+".":"Digite só o número."); inp.inputMode="decimal"; inp.autocomplete="off"; inp.placeholder="?"; inp.setAttribute("aria-label","Seu palpite"); inp.maxLength=12;
  function vai(){ if(C.eu.ja===E.q) return; var v=lerNum(inp.value); if(!isFinite(v)){ msg.textContent="Digite um número, por exemplo 40 ou 2,5."; inp.focus(); return; } C.eu.ja=E.q; vibra(30); som("clique"); inp.blur(); cEnvia({t:"n",q:E.q,v:v,ms:agora()-ini},true); cMsg("✅","Palpite enviado: "+fmt(v)+(E.un?" "+E.un:""),"Agora é torcer. Olhe o telão!"); }
  inp.addEventListener("keydown",function(e){ if(e.key==="Enter") vai(); });
  $("celCorpo").className=""; poe($("celCorpo"),[h("div","cperg",E.p),tb,inp,msg,bt("big-btn","Enviar palpite",vai)]); cronometro(tb.firstChild,null,ini,E.ms); setTimeout(function(){ try{ inp.focus(); }catch(e){} },50);
  C.to=setTimeout(function(){ if(C.E===E&&C.eu.ja!==E.q) cMsg("⌛","O tempo acabou!","Olhe o telão."); },E.ms-(agora()-ini)+300);
}
var pSuja=false,pUlt=0;
function cPuxaEnvia(){ if(!pSuja||!C.E||C.E.f!=="puxa") return; if(agora()-pUlt<C.E.ritmo) return; pSuja=false; pUlt=agora(); cEnvia({t:"p",q:C.E.q,k:C.k},true); }
setInterval(cPuxaEnvia,200);
function cPuxa(E){
  if(C.E!==E) return; if(agora()>C.fimP){ cMsg("⌛","Acabou o tempo!","Olhe o telão."); return; } if(!C.sac.length) C.sac=sorteia(banco(E.tema,E.nivel,E.meus)); var q=C.sac.pop(),o=opcoes(q),fim=false;
  var g=cOps(o,function(i,b,g){ if(fim||C.E!==E) return; fim=true; var ok=o[i]===q[2]; Array.prototype.forEach.call(g.children,function(x,n){ x.disabled=true; if(o[n]===q[2]) x.classList.add("foi"); }); if(ok){ C.k++; C.eu.k=C.k; pSuja=true; cPuxaEnvia(); som("certo"); vibra(30); } else { som("errado"); vibra(160); } pl.textContent=ok?"Isso! +1":"A certa era: "+q[2]; C.to=setTimeout(function(){ cPuxa(E); },ok?450:1900); }),pl=h("div","msgP",C.k+(C.k===1?" acerto":" acertos"));
  $("celCorpo").className=""; poe($("celCorpo"),[pl,h("div","cperg",q[1]),g]);
}
/* ===== telão ===== */
var S=null,R=null,T={rede:null,E:null,em:0,prin:null,to:[]};
function jogs(){ return Object.keys(S.jog).map(function(k){ return S.jog[k]; }); }
function ordem(){ return jogs().sort(function(a,b){ return b.p-a.p||a.s-b.s; }); }
function pos(){ var m={},u=null,c=0; ordem().forEach(function(j,i){ if(j.p!==u){ c=i+1; u=j.p; } m[j.id]=c; }); return m; }
function eqPts(){ var r=[]; for(var i=0;i<S.eqs;i++){ var l=jogs().filter(function(j){ return j.e===i; }); r.push({i:i,n:l.length,p:l.length?Math.round(l.reduce(function(a,j){ return a+j.p; },0)/l.length):0}); } return r.sort(function(a,b){ return b.p-a.p; }); }
function salva(){ S.t=agora(); js(PAC.c+"sala",S); }
function depois(f,ms){ var t=setTimeout(f,ms); T.to.push(t); return t; }
function limpa(){ T.to.forEach(clearTimeout); T.to=[]; clearInterval(T.iv); pararNarra(); }
function copia(){ var E=JSON.parse(JSON.stringify(T.E)),d=agora()-T.em; if(E.abre!=null){ var a=E.abre; E.abre=a-d; } return E; }
function publica(E){ S.v=Math.max(agora(),S.v+1); E.v=S.v; E.eqs=S.eqs; T.E=E; T.em=agora(); salva(); return envia([[PAC.c+S.cod,"e",E]]); }
function pessoal(j){ var E=copia(),p=pos(); E.eu={n:j.n,p:j.p,e:j.e,pos:p[j.id]}; if(R&&R.q===E.q){ if((R.resp&&R.resp[j.id])||(R.ap&&R.ap[j.id]!=null)) E.eu.ja=E.q; if(R.lados&&R.lados[j.id]!=null){ E.eu.lado=R.lados[j.id]; E.eu.k=R.k[j.id]||0; } } if(E.r) E.r=E.r[j.id]?(function(o){ o[j.id]=E.r[j.id]; return o; })({}):null; delete E.lados; return [PAC.c+S.cod+"-"+j.id,"e",E]; }
function menorEq(){ var c=[]; for(var i=0;i<S.eqs;i++) c.push(jogs().filter(function(j){ return j.e===i; }).length); return c.indexOf(Math.min.apply(null,c)); }
function tRecebe(canal,ev,m){
  if(ev!=="c"||!m.id||!S) return; var id=String(m.id).slice(0,12),j=S.jog[id];
  if(m.t==="entra"){
    if(S.fora&&S.fora[id]){ envia([[PAC.c+S.cod+"-"+id,"e",{f:"fora"}]]); return; } var n=cleanName(m.n).slice(0,14)||"Jogador";
    if(!j){ if(jogs().length>=180) return; var base=n,k=2; while(jogs().some(function(x){ return x.n.toLowerCase()===n.toLowerCase(); })) n=base.slice(0,12)+" "+k++; j=S.jog[id]={id:id,n:n,p:0,s:++S.seq,e:S.eqs?menorEq():null,falta:0}; som("certo"); if(R&&R.lados&&R.tipo==="cabo"){ var a=0,b=0; for(var x in R.lados) R.lados[x]?b++:a++; R.lados[id]=S.eqs===2?j.e:a<=b?0:1; } }
    j.falta=0; salva(); envia([pessoal(j)]); if(T.novo) T.novo(); return;
  }
  if(!j) return; if(m.t!=="eq") j.falta=0;
  if(m.t==="eq"&&S.eqs&&T.E.lobby&&m.e>=0&&m.e<S.eqs){ j.e=m.e|0; salva(); if(T.novo) T.novo(); return; }
  if(!R||m.q!==R.q) return; var dec=agora()-R.ini,ms=Math.max(0,Math.min(+m.ms||0,dec)); ms=Math.max(ms,dec-4000,0);
  if(m.t==="r"&&R.f==="perg"&&!R.resp[id]&&m.o>=0&&m.o<4){ R.resp[id]={o:m.o|0,ms:Math.min(ms,R.ms)}; som("clique"); if(R.novo) R.novo(); }
  if(m.t==="n"&&R.f==="num"&&!R.resp[id]&&isFinite(+m.v)){ R.resp[id]={v:+m.v,ms:Math.min(ms,R.ms)}; som("clique"); if(R.novo) R.novo(); }
  if(m.t==="b"&&R.f==="botao"&&R.bloq.indexOf(id)<0&&R.ap[id]==null){ R.ap[id]=ms; if(!R.esp){ R.esp=depois(bVez,700); som("estouro"); } else if(R.novo) R.novo(); }
  if(m.t==="p"&&R.f==="puxa"&&R.lados[id]!=null&&m.k>(R.k[id]||0)&&m.k<=dec/700+3){ R.k[id]=m.k|0; if(R.novo) R.novo(id); }
}
function tAbre(velha){
  S=velha||{cod:String(inteiro(1000,9999)),eqs:0,jog:{},seq:0,v:agora(),fora:{},us:{},cf:jl(PAC.c+"conf",{tema:PAC.tema,nivel:2,qt:10,tp:20})}; modo("tv"); acesa(); pararNarra(); $("tvSala").textContent="Sala "+S.cod; R=null;
  if(T.rede) T.rede.fecha(); T.rede=Rede([PAC.c+S.cod+"-telao"],tRecebe,function(on){ T.on=on; tAviso(on?"":"Sem internet. Tentando de novo..."); if(on) envia([[PAC.c+S.cod,"repete",{}]]); });
  clearInterval(T.rep); T.rep=setInterval(function(){ if(S&&T.E&&T.on) envia([[PAC.c+S.cod,"e",copia()]],5); },20000); if(velha&&jogs().length) tMenu(); else tSala();
}
function tAviso(t){ var a=$("tvAviso"); if(a) a.remove(); if(t){ a=h("div","aviso-tv",t); a.id="tvAviso"; $("tv").insertBefore(a,$("tvCorpo")); a.style.top="auto"; } T.av=t; }
function tela(info,corpo,barra){ $("tvInfo").textContent=info||""; poe($("tvCorpo"),corpo); T.prin=null; T.novo=null; var l=barra.map(function(b){ if(b==="-") return h("span","sep"); var e=bt("tb "+(b[2]||""),b[0],b[1]); if(b[2]==="p"&&!T.prin) T.prin=e; return e; }); l.push(h("span","sep"),tVoz(),bt("tb","⛶",function(){ try{ if(document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }catch(e){} })); l[l.length-1].title="Tela cheia"; poe($("tvBarra"),l); return $("tvCorpo"); }
function tVoz(){ var b=bt("tb",narraLig?"📢 Voz ligada":"🔇 Voz desligada",function(){ $("narraBtn").click(); b.textContent=narraLig?"📢 Voz ligada":"🔇 Voz desligada"; }); return b; }
function seg(l,at,f){ var d=h("div","lin"); l.forEach(function(x){ var b=bt("tb"+(x[0]===at?" on":""),x[1],function(){ Array.prototype.forEach.call(d.children,function(y){ y.classList.toggle("on",y===b); }); som("clique"); f(x[0]); }); d.appendChild(b); }); return d; }
function endereco(){ return location.origin+location.pathname.replace(/index\.html$/,""); }
function qr(){ var q=qrcode(0,"M"); q.addData(endereco()+"?s="+S.cod); q.make(); var d=h("div","qrb"); d.innerHTML=q.createSvgTag({cellSize:4,margin:4,scalable:true}); d.insertBefore(h("div","","Aponte a câmera do celular"),d.firstChild); d.appendChild(h("div","sn",S.cod)); d.appendChild(h("small","","ou abra "+endereco().replace(/^https?:\/\//,"").replace(/\/$/,"")+" e digite o número")); return d; }
function nomes(sel,f){ var d=h("div","nomes"); jogs().sort(function(a,b){ return a.s-b.s; }).forEach(function(j){ var b=bt("nm"+(S.eqs?" e"+j.e:"")+(sel&&sel.indexOf(j.id)>=0?" on":""),j.n,function(){ f(j,b); }); d.appendChild(b); }); return d; }
function tSala(){
  limpa(); R=null; var dir=h("div"),cont=h("div","gr pg l"),lista=h("div"); dir.appendChild(h("div","gr pg",PAC.entre||"Entre na gincana!")); dir.appendChild(cont); dir.appendChild(lista);
  tela("",[(function(){ var d=h("div","lobby"); d.appendChild(qr()); d.appendChild(dir); return d; })()],[["Escolher a brincadeira ▶",tMenu,"p"],"-"]);
  $("tvBarra").insertBefore(seg([[0,"Cada um por si"],[2,"2 equipes"],[3,"3 equipes"],[4,"4 equipes"]],S.eqs,function(n){ S.eqs=n; jogs().sort(function(a,b){ return a.s-b.s; }).forEach(function(j,i){ j.e=n?i%n:null; }); salva(); pub(); novo(); if(n) envia(jogs().map(pessoal)); }),$("tvBarra").firstChild);
  function pub(){ publica({f:"sala",lobby:1}); }
  function novo(){ var n=jogs().length; cont.textContent=n===0?"Ninguém entrou ainda":n===1?"1 pessoa na sala":n+" pessoas na sala"; poe(lista,[nomes(null,function(j,b){ if(b.dataset.c){ S.fora[j.id]=1; delete S.jog[j.id]; salva(); envia([[PAC.c+S.cod+"-"+j.id,"e",{f:"fora"}]]); novo(); return; } b.dataset.c=1; b.textContent="Tirar "+j.n+"?"; setTimeout(function(){ if(b.isConnected){ delete b.dataset.c; b.textContent=j.n; } },3000); })]); }
  pub(); novo(); T.novo=novo;
}
var MODOS={quiz:["🧠","Quiz","Todos respondem juntos. Quem acerta mais rápido ganha mais.",cfQuiz],quem:["🕵️","Quem Sou Eu?",PAC.quemTxt||"As dicas aparecem aos poucos. Descubra o personagem da Bíblia.",cfQuem],vf:["✅","Verdadeiro ou Falso","Uma frase no telão. Certo ou errado? Decida rápido!",cfVf],num:["🎯","Mais Perto Ganha","A resposta é um número. Ganha quem chutar mais perto.",cfNum],botao:["🔴","Aperte o Botão","Quem aperta primeiro responde em voz alta.",cfBotao],cabo:["🪢","Cabo de Guerra","Dois lados. Cada acerto puxa a corda.",cfCabo],corrida:["🏃","Corrida","De 2 a 4 pessoas. Cada acerto faz andar.",cfCorrida]};
var MENU=PAC.menu.map(function(k){ return MODOS[k]; });
function tMenu(){
  limpa(); R=null; publica({f:"sala"}); var m=h("div","menu"); MENU.forEach(function(x){ m.appendChild(bt("mc",[h("b","",x[0]),h("strong","",x[1]),h("span","",x[2])],function(){ som("clique"); if(!jogs().length){ tFalta(1); return; } x[3](); })); });
  var man=bt("tb","📖 Como jogar",function(){ window.open(endereco()+"#manual","_blank"); }); var fim=bt("tb r","🏆 Pódio final",function(){ tPodio(); }); tela("",[h("div","gr pg","Qual vai ser a brincadeira?"),m],[["📱 Entrada (QR Code)",tSala],["📊 Placar",tPlacar],"-"]); $("tvBarra").insertBefore(fim,$("tvBarra").children[2]); $("tvBarra").insertBefore(man,$("tvBarra").children[3]);
}
function tFalta(n){ tAviso(n===1?"Ninguém entrou na sala ainda.":"Precisa de pelo menos "+n+" pessoas."); setTimeout(function(){ if(T.on) tAviso(""); },3000); }
function confTela(tit,sub,partes,vai){ var c=h("div","conf"); c.appendChild(h("div","gr pg",tit)); c.appendChild(h("div","exp",sub)); partes.forEach(function(p){ if(p[0]) c.appendChild(h("h3","",p[0])); c.appendChild(p[1]); }); tela("",[c],[["Começar ▶",function(){ js(PAC.c+"conf",S.cf); vai(); },"p"],["Voltar",tMenu]]); }
function segTema(){ var n=meusQ().length,l=Object.keys(TEM).filter(function(k){ return k!=="meus"||n>=1; }).map(function(k){ return [k,TEM[k][0]+" "+TEM[k][1]+(k==="meus"?" ("+n+")":"")]; }); if((S.cf.tema==="meus"&&!n)||!TEM[S.cf.tema]) S.cf.tema=PAC.tema; return ["Assunto",seg(l,S.cf.tema,function(v){ S.cf.tema=v; })]; }
function segNivel(){ var n=PAC.niveis||["Fáceis","Fáceis e médias","Todas"]; return [PAC.nivelTit||"Perguntas",seg([[1,n[0]],[2,n[1]],[3,n[2]]],S.cf.nivel,function(v){ S.cf.nivel=v; })]; }
function tira(n){ var a=sorteia(banco(S.cf.tema,S.cf.nivel)); a.sort(function(x,y){ return (S.us[x[1]]||0)-(S.us[y[1]]||0); }); return a.slice(0,n); }
/* ---- quiz e quem sou eu ---- */
function cfQuiz(){ confTela("🧠 Quiz","A pergunta aparece aqui e as respostas, no celular.",[segTema(),segNivel(),["Quantas perguntas?",seg([[5,"5"],[10,"10"],[15,"15"],[20,"20"]],S.cf.qt,function(v){ S.cf.qt=v; })],["Tempo para responder",seg([[10,"10 s"],[15,"15 s"],[20,"20 s"],[30,"30 s"]],S.cf.tp,function(v){ S.cf.tp=v; })]],function(){
  R={lista:tira(S.cf.qt).map(function(q){ return {p:q[1],o:opcoes(q),c:q[2],x:q[6]||""}; }),i:0}; pergunta(); }); }
function cfQuem(){ S.cf.qp=S.cf.qp||5; confTela("🕵️ Quem Sou Eu?","São quatro dicas. Quem descobre antes ganha mais pontos, mas só pode responder uma vez!",[["Quantos personagens?",seg([[3,"3"],[5,"5"],[8,"8"],[10,"10"]],S.cf.qp,function(v){ S.cf.qp=v; })]],function(){
  var a=sorteia(PAC.quem||QUEM).sort(function(x,y){ return (S.us[x[0]]||0)-(S.us[y[0]]||0); }).slice(0,S.cf.qp); R={lista:a.map(function(q){ return {p:"Quem sou eu?",d:q[2],o:sorteia([q[0]].concat(sorteia((PAC.quem||QUEM).filter(function(z){ return z[1]===q[1]&&z[0]!==q[0]; })).slice(0,3).map(function(z){ return z[0]; }))),c:q[0],x:""}; }),i:0}; pergunta(); }); }
function cfVf(){ S.cf.tvf=S.cf.tvf||8; S.cf.qvf=S.cf.qvf||10; var tv=PAC.vfTemas||["vfb"]; if(tv.indexOf(S.cf.temaVf)<0) S.cf.temaVf=tv[0];
  confTela("✅ Verdadeiro ou Falso","Aparece uma frase. Cada um decide no celular se ela é verdadeira ou falsa.",[tv.length>1?["Assunto",seg(tv.map(function(k){ return [k,TEM[k]?TEM[k][0]+" "+TEM[k][1]:k]; }),S.cf.temaVf,function(v){ S.cf.temaVf=v; })]:null,segNivel(),["Quantas frases?",seg([[5,"5"],[10,"10"],[15,"15"],[20,"20"]],S.cf.qvf,function(v){ S.cf.qvf=v; })],["Tempo para responder",seg([[5,"5 s"],[8,"8 s"],[12,"12 s"],[20,"20 s"]],S.cf.tvf,function(v){ S.cf.tvf=v; })]].filter(Boolean),function(){
  var a=sorteia(banco(S.cf.temaVf,S.cf.nivel)).filter(ehVf); a.sort(function(x,y){ return (S.us[x[1]]||0)-(S.us[y[1]]||0); }); if(!a.length){ tFalta(1); return; }
  R={lista:a.slice(0,S.cf.qvf).map(function(q){ return {p:q[1],o:["Verdadeiro","Falso"],c:q[2],x:q[6]||"",ms:S.cf.tvf*1000}; }),i:0}; pergunta(); }); }
function numTemas(){ return Object.keys(PAC.nums||{}); }
function cfNum(){ var ks=numTemas(); if(!ks.length) return; if(ks.indexOf(S.cf.temaN)<0) S.cf.temaN=ks[0]; S.cf.qn=S.cf.qn||8; S.cf.tn=S.cf.tn||20;
  confTela("🎯 Mais Perto Ganha","A resposta é um número. Cada um digita o seu palpite no celular. Quem acertar em cheio ganha 1.000 pontos; quem chegar mais perto, também ganha.",[ks.length>1?["Assunto",seg(ks.map(function(k){ return [k,PAC.nums[k][0]+" "+PAC.nums[k][1]]; }),S.cf.temaN,function(v){ S.cf.temaN=v; })]:null,segNivel(),["Quantas perguntas?",seg([[5,"5"],[8,"8"],[10,"10"],[15,"15"]],S.cf.qn,function(v){ S.cf.qn=v; })],["Tempo para responder",seg([[10,"10 s"],[20,"20 s"],[30,"30 s"]],S.cf.tn,function(v){ S.cf.tn=v; })]].filter(Boolean),function(){
  var f=PAC.nums[S.cf.temaN][2],a=typeof f==="function"?f(S.cf.nivel):sorteia(f.filter(function(q){ return q[0]<=S.cf.nivel; })); a.sort(function(x,y){ return (S.us[x[1]]||0)-(S.us[y[1]]||0); }); if(!a.length){ tFalta(1); return; }
  R={lista:a.slice(0,S.cf.qn),i:0}; numRodada(); }); }
function numRodada(){
  limpa(); var it=R.lista[R.i],ult=R.i===R.lista.length-1,un=it[4]||""; S.us[it[1]]=(S.us[it[1]]||0)+1; R.q=agora()%1e9; R.f="num"; R.resp={}; R.ms=S.cf.tn*1000; var abre=Math.min(6000,Math.max(3000,2300+it[1].length*38)); R.ini=agora()+abre;
  publica({f:"num",q:R.q,p:it[1],un:un,abre:abre,ms:R.ms}); var info="Pergunta "+(R.i+1)+" de "+R.lista.length,pg=h("div","gr pg"+(it[1].length>75?" l":""),it[1]),qt=h("span","");
  tela(info,[pg,h("div","exp","🎯 Digite o seu palpite no celular"+(un?" (em "+un+")":""))],[["Encerrar agora",revela],"-"]); narra(it[1]);
  R.novo=function(){ var n=Object.keys(R.resp).length,esp=jogs().filter(function(j){ return j.falta<2; }); qt.textContent="📱 "+n+" de "+jogs().length; if(esp.length&&esp.every(function(j){ return R.resp[j.id]; })) depois(revela,500); };
  var q0=R.q; depois(function(){ if(R.q!==q0) return; var bar=h("div","tbar",[h("i")]),num=h("b"); R.novo(); poe($("tvCorpo"),[pg,h("div","exp","🎯 Digite o seu palpite no celular"+(un?" (em "+un+")":"")),h("div","rel",[num,bar,qt])]); cronometro(bar.firstChild,num,R.ini,R.ms); },abre);
  depois(revela,abre+R.ms+1300);
  function revela(){
    if(R.q!==q0||R.f!=="num") return; R.f="res"; limpa(); var v=it[2],tol=Math.max(Math.abs(v)*.1,1e-9),l=[],ganho={},m={},pr=[700,500,300];
    jogs().forEach(function(j){ var r=R.resp[j.id]; if(!r){ j.falta++; return; } l.push({j:j,v:r.v,d:Math.abs(r.v-v),ms:r.ms}); });
    l.sort(function(a,b){ return a.d-b.d||a.ms-b.ms; }); l.forEach(function(x,i){ var g=x.d<1e-9?1000:i<3?pr[i]:x.d<=tol?100:0; ganho[x.j.id]=g; x.j.p+=g; });
    var ps=pos(); l.forEach(function(x){ m[x.j.id]=[ganho[x.j.id]>0?1:0,ganho[x.j.id],x.j.p,ps[x.j.id],x.d<1e-9?1:0]; }); var cer=fmt(v)+(un?" "+un:"");
    publica({f:"res",num:1,q:R.q,certa:cer,r:m}); som(l.length?"vitoria":"errado");
    var esq=h("div","conf",[h("div","gr pg l",it[1]),h("div","gr certaG",cer)]); if(it[3]) esq.appendChild(h("div","exp",it[3]));
    var top=h("div","painel",[h("h3","","🎯 Mais perto")]); l.slice(0,5).forEach(function(x,i){ top.appendChild(h("div","rk",[h("b","",(i+1)+"º"),h("span","",x.j.n),h("small","",x.d<1e-9?"na mosca!":"+"+ganho[x.j.id]),h("em","",fmt(x.v))])); }); if(!l.length) top.appendChild(h("div","exp","Ninguém deu palpite.")); esq.appendChild(top);
    var dir=h("div","painel",[h("h3","","Placar")]); ranking(dir,6,ganho); tela(info,[h("div","resu",[esq,dir])],[[ult?"Terminar ▶":"Próxima ▶",function(){ if(ult) tPlacar(); else { R.i++; numRodada(); } },"p"],ult?null:["Parar por aqui",tMenu]].filter(Boolean));
    narra(["A resposta é "+cer+".",it[3]||"",l[0]?l[0].j.n+(l[0].d<1e-9?" acertou em cheio!":" chegou mais perto!"):""].filter(Boolean),{espera:900});
  }
}
function pergunta(){
  limpa(); var it=R.lista[R.i],ult=R.i===R.lista.length-1; S.us[it.d?it.c:it.p]=(S.us[it.d?it.c:it.p]||0)+1; R.q=agora()%1e9; R.f="perg"; R.resp={}; R.ms=it.ms||(it.d?32000:S.cf.tp*1000); var abre=it.d?3000:Math.min(6500,Math.max(3000,2300+it.p.length*38)); R.ini=agora()+abre;
  publica({f:"perg",q:R.q,p:it.p,o:it.o,abre:abre,ms:R.ms}); var info=(it.d?"Personagem ":"Pergunta ")+(R.i+1)+" de "+R.lista.length,pg=h("div","gr pg"+(it.p.length>75?" l":""),it.p),baixo=h("div"),qt=h("span","","");
  tela(info,[pg,it.d?null:h("div","exp","Prepare-se..."),baixo],[["Encerrar agora",revela],"-"]); narra(it.p);
  R.novo=function(){ var n=Object.keys(R.resp).length,esp=jogs().filter(function(j){ return j.falta<2; }); qt.textContent="📱 "+n+" de "+jogs().length; if(esp.length&&esp.every(function(j){ return R.resp[j.id]; })) depois(revela,500); };
  var q0=R.q; depois(function(){ if(R.q!==q0) return; var bar=h("div","tbar",[h("i")]),num=h("b"),rel=h("div","rel",[num,bar,qt]),l=[rel]; R.novo();
    if(it.d){ var ds=h("div","dicas"),els=it.d.map(function(t,i){ var e=h("div","dica",(i+1)+"ª dica: "+t); ds.appendChild(e); return e; }); l=[ds,rel]; els.forEach(function(e,i){ depois(function(){ if(R&&R.q===q0&&R.f==="perg"){ e.classList.add("v"); som("clique"); narra(it.d[i]); } },i*8000); }); }
    else { var g=h("div","alts"); it.o.forEach(function(t,i){ var m=marcaOp(it.o,i); g.appendChild(h("div","alt "+m[0],[h("i","",m[1]),h("span","",t)])); }); l.push(g); }
    poe($("tvCorpo"),[pg].concat(l)); cronometro(bar.firstChild,num,R.ini,R.ms); },abre);
  depois(revela,abre+R.ms+1300);
  function revela(){
    if(R.q!==q0||R.f!=="perg") return; R.f="res"; limpa(); var ok=it.o.indexOf(it.c),prim=null,ct=[0,0,0,0],ganho={};
    jogs().forEach(function(j){ var r=R.resp[j.id]; if(!r){ j.falta++; return; } ct[r.o]++; if(r.o===ok){ var f=1-r.ms/R.ms; ganho[j.id]=Math.round((it.d?300+700*f:500+500*f)/10)*10; if(!prim||r.ms<prim.ms) prim={ms:r.ms,j:j}; } else ganho[j.id]=0; });
    if(prim) ganho[prim.j.id]+=100; jogs().forEach(function(j){ j.p+=ganho[j.id]||0; }); var ps=pos(),m={}; for(var k in ganho) m[k]=[ganho[k]>0?1:0,ganho[k],S.jog[k].p,ps[k]]; publica({f:"res",q:R.q,certa:it.c,r:m});
    som(prim?"vitoria":"errado"); var esq=h("div","conf"),n=Object.keys(R.resp).length,ac=ct[ok];
    esq.appendChild(h("div","gr pg l",it.p)); esq.appendChild(h("div","gr certaG",it.d||it.o.length===2?it.c:LET[ok]+" · "+it.c)); if(it.x) esq.appendChild(h("div","exp",it.x)); esq.appendChild(h("div","exp",n?(ac===1?"1 pessoa acertou":ac+" pessoas acertaram")+", de "+n+" que responderam.":"Ninguém respondeu.")); if(prim) esq.appendChild(h("div","gr prim","⚡ Mais rápido: "+prim.j.n+" ("+(prim.ms/1000).toFixed(1).replace(".",",")+" s)"));
    var dir=h("div","painel",[h("h3","","Placar")]); ranking(dir,6,ganho); tela(info,[h("div","resu",[esq,dir])],[[ult?"Terminar ▶":"Próxima ▶",function(){ if(ult) tPlacar(); else { R.i++; pergunta(); } },"p"],ult?null:["Parar por aqui",tMenu]].filter(Boolean)); narra([it.d?"Eu sou "+it.c+"!":"A resposta é: "+it.c+".",it.x,prim?prim.j.n+" foi o mais rápido!":""].filter(Boolean),{espera:900});
  }
}
function ranking(d,n,g){ if(S.eqs) eqPts().forEach(function(e,i){ d.appendChild(h("div","rk e"+e.i,[h("b","",(i+1)+"º"),h("span","","Equipe "+EQ[e.i]),h("em","",String(e.p))])); }); var ps=pos(); ordem().slice(0,S.eqs?Math.max(3,n-S.eqs):n).forEach(function(j){ d.appendChild(h("div","rk",[h("b","",ps[j.id]+"º"),h("span","",j.n),g&&g[j.id]?h("small","","+"+g[j.id]):h("small"),h("em","",String(j.p))])); }); if(S.eqs) d.appendChild(h("div","exp","Equipe: média dos pontos de cada um")); }
function tPlacar(){ limpa(); R=null; publica({f:"sala"}); var a=h("div","painel",[h("h3","","📊 Placar")]); ranking(a,8); a.style.width="min(100%,900px)"; a.style.alignSelf="center"; tela("",[a],[["Outra brincadeira ▶",tMenu,"p"],["🏆 Pódio final",tPodio]]); }
/* ---- aperte o botão ---- */
function cfBotao(){ S.cf.bt=S.cf.bt||"tela"; confTela("🔴 Aperte o Botão","Quem apertar primeiro responde em voz alta. Você diz se acertou.",[["De onde vêm as perguntas?",seg([["tela","Aparecem no telão"],["voz","Eu falo na hora"]],S.cf.bt,function(v){ S.cf.bt=v; })],segTema(),segNivel()],function(){ R={n:0,lista:S.cf.bt==="tela"?tira(60):null}; bNova(); }); }
function bNova(){ limpa(); R.n++; R.it=R.lista?R.lista[(R.n-1)%R.lista.length]:null; if(R.it) S.us[R.it[1]]=(S.us[R.it[1]]||0)+1; R.bloq=[]; R.f="pre"; R.q=0; if(R.it) publica({f:"sala"}); var p=R.it?R.it[1]:"Preste atenção na pergunta!"; tela("Rodada "+R.n,[h("div","gr pg",p),h("div","exp","Espere o botão ficar vermelho no celular.")],[["Valendo! 🔴",bAbre,"p"],R.it?["Trocar pergunta",function(){ R.n--; R.lista.splice((R.n)%R.lista.length,1); if(!R.lista.length) R.lista=tira(60); bNova(); }]:null,["Voltar ao menu",tMenu]].filter(Boolean)); if(R.it) narra(p); }
function bAbre(){ limpa(); R.q=agora()%1e9; R.f="botao"; R.ap={}; R.esp=null; R.ini=agora()+1200; publica({f:"botao",q:R.q,abre:1200,bloq:R.bloq,p:R.it?R.it[1]:""}); tela("Rodada "+R.n,[R.it?h("div","gr pg l",R.it[1]):null,h("div","alarme gr","APERTE!"),h("div","exp","Quem será o mais rápido?")],[["Ninguém sabe",function(){ bFim(null); }],["Voltar ao menu",tMenu]]); som("estouro"); }
function bVez(){
  var fila=Object.keys(R.ap).filter(function(k){ return S.jog[k]&&R.bloq.indexOf(k)<0; }).sort(function(a,b){ return R.ap[a]-R.ap[b]; }); if(!fila.length){ if(jogs().every(function(j){ return R.bloq.indexOf(j.id)>=0; })) bFim(null); else bAbre(); return; }
  var j=S.jog[fila[0]]; R.f="vez"; publica({f:"vez",q:R.q,id:j.id,n:j.n}); som("vitoria"); var mais=fila.slice(1,4).map(function(k,i){ return (i+2)+"º "+S.jog[k].n; }).join("   ·   ");
  tela("Rodada "+R.n,[R.it?h("div","gr pg l",R.it[1]):null,h("div","exp","Responda em voz alta:"),h("div","gr vez","🎤 "+j.n),mais?h("div","exp","Depois: "+mais):null],[["✅ Acertou (+500)",function(){ bFim(j); },"p"],["❌ Errou",function(){ R.bloq.push(j.id); som("errado"); bVez(); },"r"],R.it?["Ver a resposta",function(){ tAviso("Resposta: "+R.it[2]); setTimeout(function(){ if(T.on) tAviso(""); },5000); }]:null].filter(Boolean)); narra(j.n+"!",{espera:700});
}
function bFim(j){ limpa(); R.f="res"; var m={},g={}; if(j){ j.p+=500; g[j.id]=500; } var ps=pos(); if(j) m[j.id]=[1,500,j.p,ps[j.id]]; R.bloq.forEach(function(k){ if(S.jog[k]&&!m[k]) m[k]=[0,0,S.jog[k].p,ps[k]]; }); publica({f:"res",q:R.q,certa:R.it?R.it[2]:"",r:m}); som(j?"vitoria":"errado");
  var d=h("div","painel",[h("h3","","Placar")]); ranking(d,6,g); tela("Rodada "+R.n,[h("div","resu",[h("div","conf",[h("div","gr pg",j?"🎉 "+j.n+" acertou!":"Ninguém acertou")].concat(R.it?[h("div","gr pg l",R.it[1]),h("div","gr certaG",R.it[2]),h("div","exp",R.it[6]||"")]:[])),d])],[["Próxima rodada ▶",bNova,"p"],["Terminar",tPlacar]]); if(R.it) narra("A resposta é: "+R.it[2]+". "+(R.it[6]||""),{espera:900}); }
/* ---- cabo de guerra e corrida: cada celular recebe as próprias perguntas ---- */
function puxaIni(tipo,lados){ limpa(); R={tipo:tipo,lados:lados,k:{},q:agora()%1e9,f:"puxa",ms:tipo==="cabo"?90000:120000}; R.ini=agora()+5000; publica({f:"puxa",tipo:tipo,q:R.q,abre:5000,ms:R.ms,lados:lados,tema:S.cf.tema,nivel:S.cf.nivel,meus:S.cf.tema==="meus"?meusQ():null,ritmo:Math.max(700,jogs().length*35)}); }
function contagem(f){ var n=h("div","gr cont","5"); $("tvCorpo").appendChild(n); n.style.cssText="position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-shadow:0 8px 30px #000;z-index:3"; [4,3,2,1].forEach(function(x,i){ depois(function(){ n.textContent=x; som("tique"); },1000*(i+1)); }); depois(function(){ n.remove(); som("vitoria"); f(); },5000); }
var BON='<svg viewBox="0 0 52 90"><circle cx="20" cy="14" r="11" fill="#f2b98a"/><path d="M9 13a11 11 0 0 1 22 0q-11-7-22 0z" fill="#3b2314"/><path d="M14 26q10-4 16 2l-4 32H8z" fill="C"/><path d="M26 34l20 14M22 38l24 12" stroke="#f2b98a" stroke-width="6" stroke-linecap="round"/><path d="M12 58L6 86M20 58l12 26" stroke="#1f2937" stroke-width="8" stroke-linecap="round"/></svg>';
function cfCabo(){ if(jogs().length<2){ tFalta(2); return; } confTela("🪢 Cabo de Guerra",S.eqs===2?"Equipe Azul contra Equipe Vermelha. Cada acerto no celular puxa a corda!":"Vou dividir todo mundo em dois lados: Azul e Vermelho.",[segTema(),segNivel()],function(){ var l={}; (S.eqs===2?jogs():sorteia(jogs())).forEach(function(j,i){ l[j.id]=S.eqs===2?j.e:i%2; }); var z=0; for(var k in l) z+=l[k]; if(!z||z===jogs().length){ tFalta(2); tAviso("Uma das equipes está vazia."); return; } cabo(l); }); }
function cabo(l){
  puxaIni("cabo",l); var corda=h("div","corda",[h("div","laco")]),a=h("div","puxa a"),b=h("div","puxa b"); a.innerHTML=[1,2,3,4].map(function(){ return BON.replace("C","#1d4ed8"); }).join(""); b.innerHTML=[1,2,3,4].map(function(){ return BON.replace("C","#be123c"); }).join(""); corda.appendChild(a); corda.appendChild(b);
  var cb=h("div","cabo",[corda]),pa=h("b","","0"),pb=h("b","","0"),bar=h("div","tbar",[h("i")]),num=h("b"),ct=[0,0]; for(var k in l) ct[l[k]]++;
  function ld(i,p){ return h("div","lado gr e"+i,[h("span","","Lado "+(i?"Vermelho":"Azul")),h("small","",ct[i]+(ct[i]===1?" pessoa":" pessoas")),p]); }
  tela("🪢 Cabo de Guerra",[h("div","lados",[ld(0,pa),ld(1,pb)]),cb,h("div","rel",[num,bar])],[["Encerrar agora",function(){ fim(); }]]); var q=R.q; contagem(function(){ cronometro(bar.firstChild,num,R.ini,R.ms); });
  function conta(){ var s=[0,0],n=[0,0]; for(var k in R.lados){ n[R.lados[k]]++; s[R.lados[k]]+=R.k[k]||0; } return {s:s,x:Math.max(-1,Math.min(1,(s[1]/Math.max(1,n[1])-s[0]/Math.max(1,n[0]))/5))}; }
  R.novo=function(id){ var c=conta(),g=R.lados[id]?b:a; pa.textContent=c.s[0]; pb.textContent=c.s[1]; corda.style.transform="translateX("+c.x*12+"%)"; g.classList.remove("mexe"); void g.offsetWidth; g.classList.add("mexe"); som("clique"); if(Math.abs(c.x)>=1) fim(); };
  depois(fim,5000+R.ms+900);
  function fim(){ if(!R||R.q!==q||R.f!=="puxa") return; var c=conta(),v=c.x===0?-1:c.x<0?0:1; puxaFim(function(j){ return R.lados[j.id]===v?300:0; },v<0?"Empate!":"O lado "+(v?"Vermelho":"Azul")+" venceu!",v<0?"Ninguém cedeu a corda.":"Cada um do lado vencedor ganhou 300 pontos."); }
}
var BIC=["🐑","🦁","🐪","🐴"];
function cfCorrida(){ if(jogs().length<2){ tFalta(2); return; } var sel=[],lg=h("div"); function pinta(){ poe(lg,[nomes(sel,function(j){ var i=sel.indexOf(j.id); if(i>=0) sel.splice(i,1); else if(sel.length<4) sel.push(j.id); som("clique"); pinta(); })]); lg.firstChild.style.justifyContent="center"; }
  function sorte(){ sel=sorteia(jogs()).slice(0,4).map(function(j){ return j.id; }); pinta(); } sorte(); confTela("🏃 Corrida","O primeiro a acertar 10 perguntas chega!",[["Toque nos nomes para escolher de 2 a 4 corredores",lg],["",bt("tb","🎲 Sortear os corredores",sorte)],segTema(),segNivel()],function(){ if(sel.length<2){ tFalta(2); return; } var l={}; sel.forEach(function(k,i){ l[k]=i; }); corrida(l); }); }
function corrida(l){
  puxaIni("corrida",l); var p=h("div","pista"),cs={},bar=h("div","tbar",[h("i")]),num=h("b"),q=R.q; Object.keys(l).forEach(function(k){ var c=h("div","c",[h("i","",BIC[l[k]]),h("b","",S.jog[k].n)]); c.style.setProperty("--x",0); cs[k]=c; p.appendChild(h("div","raia",[c])); });
  tela("🏃 Corrida",[p,h("div","rel",[num,bar])],[["Encerrar agora",function(){ fim(); }]]); contagem(function(){ cronometro(bar.firstChild,num,R.ini,R.ms); }); R.che={};
  R.novo=function(id){ cs[id].style.setProperty("--x",Math.min(1,R.k[id]/10)); som("clique"); R.che[id]=agora(); if(R.k[id]>=10) depois(fim,700); }; depois(fim,5000+R.ms+900);
  function fim(){ if(!R||R.q!==q||R.f!=="puxa") return; var o=Object.keys(l).filter(function(k){ return S.jog[k]; }).sort(function(a,b){ return Math.min(10,R.k[b]||0)-Math.min(10,R.k[a]||0)||(R.che[a]||9e15)-(R.che[b]||9e15); }),pr=[500,300,200,100]; puxaFim(function(j){ var i=o.indexOf(j.id); return i>=0&&R.k[j.id]?pr[i]:0; },R.k[o[0]]?S.jog[o[0]].n+" venceu!":"Ninguém saiu do lugar!",o.map(function(k,i){ return (i+1)+"º "+S.jog[k].n; }).join("   ·   ")); }
}
function puxaFim(val,tit,sub){ limpa(); R.f="fim"; var g={},m={}; jogs().forEach(function(j){ g[j.id]=val(j); j.p+=g[j.id]; }); var ps=pos(); jogs().forEach(function(j){ if(R.lados[j.id]!=null) m[j.id]=[g[j.id]>0?1:0,g[j.id],j.p,ps[j.id]]; }); publica({f:"puxaf",tipo:R.tipo,q:R.q,txt:tit,r:m}); som("vitoria"); festa(); narra(tit,{espera:900}); var d=h("div","painel",[h("h3","","Placar")]); ranking(d,6,g); var t=R.tipo; tela("",[h("div","resu",[h("div","conf",[h("div","gr vez",tit),h("div","exp",sub)]),d])],[["Outra brincadeira ▶",tMenu,"p"],["De novo",t==="cabo"?cfCabo:cfCorrida]]); }
/* ---- pódio ---- */
function tPodio(){
  limpa(); R=null; var o=ordem(),ps=pos(),m={}; o.forEach(function(j){ m[j.id]=[2,0,j.p,ps[j.id]]; }); publica({f:"fim",r:m}); var d=h("div","podio"),al=[19,15,12],me=["🥇","🥈","🥉"],cor=["#fde047","#d1d5db","#fdba74"]; [1,0,2].forEach(function(i){ var j=o[i]; if(!j) return; var bl=h("div","bl",[me[i],h("small","",j.p+" pontos")]); bl.style.height="calc(var(--u)*"+al[i]+")"; bl.style.background=cor[i]; var g=h("div","deg",[h("div","n",j.n),bl]); g.style.animationDelay=[2.4,1.2,.2][i]+"s"; d.appendChild(g); });
  var e=S.eqs?eqPts()[0]:null; tela("",[h("div","gr pg",e?"🏆 Equipe campeã: "+EQ[e.i]+"!":PAC.campeoes||"🏆 Os campeões da gincana!"),d],[["Voltar ao menu",tMenu],["Zerar os pontos",function(){ if(!conf2(this)) return; jogs().forEach(function(j){ j.p=0; }); salva(); tSala(); envia(jogs().map(pessoal)); }],["Encerrar a sala",function(){ if(!conf2(this)) return; limpa(); envia([[PAC.c+S.cod,"e",{f:"tchau"}]]); T.rede.fecha(); T.rede=null; clearInterval(T.rep); S=null; lsSet(PAC.c+"sala",""); modo("inicio"); casa(); },"r"]]);
  depois(function(){ festa(); som("vitoria"); },3000); if(o[0]) narra(["Em primeiro lugar: "+o[0].n+"!",e?"A equipe campeã é a "+EQ[e.i]+"!":""].filter(Boolean),{espera:3300});
}
function conf2(b){ if(b.dataset.c) return true; b.dataset.c=1; var t=b.textContent; b.textContent="Tem certeza?"; setTimeout(function(){ if(b.isConnected){ delete b.dataset.c; b.textContent=t; } },3000); return false; }
document.addEventListener("keydown",function(e){ if($("tv").hidden||e.repeat||!T.prin||!T.prin.isConnected||document.activeElement&&document.activeElement.tagName==="BUTTON"&&document.activeElement!==document.body&&e.key!=="PageDown"&&e.key!=="ArrowRight") return; if(e.key===" "||e.key==="Enter"||e.key==="PageDown"||e.key==="ArrowRight"){ e.preventDefault(); T.prin.click(); } });
/* ===== minhas perguntas ===== */
function paraTexto(l){ return l.map(function(q){ return [q[1],"*"+q[2],q[3],q[4],q[5]].join("\n"); }).join("\n\n"); }
function deTexto(t){ var ok=[],ruim=0; t.replace(/\r/g,"").split(/\n\s*\n/).forEach(function(b){ var l=b.split("\n").map(function(x){ return x.trim(); }).filter(Boolean); if(!l.length) return; var p=l.shift().slice(0,160),c=l.filter(function(x){ return x[0]==="*"; }).map(function(x){ return x.slice(1).trim(); }),e=l.filter(function(x){ return x[0]!=="*"; }); if(p&&c.length===1&&c[0]&&e.length===3) ok.push([1,p,c[0].slice(0,60),e[0].slice(0,60),e[1].slice(0,60),e[2].slice(0,60),""]); else ruim++; }); return {ok:ok,ruim:ruim}; }
function editor(){
  modo("editor"); pararNarra(); var l=meusQ(),cs=["Pergunta","Resposta certa","Resposta errada","Outra errada","Outra errada"].map(function(t,i){ var a=h(i?"input":"textarea"); a.maxLength=i?60:160; if(!i) a.style.minHeight="76px"; return {el:a,lb:h("label","campo",[t,a])}; }),msg=h("div","erro"),lista=h("div"),tx=h("textarea"),arq=h("input"); arq.type="file"; arq.accept=".txt,text/plain"; arq.hidden=true; lista.style.cssText="display:grid;gap:8px"; tx.placeholder="Quem construiu a arca?\n*Noé\nDavi\nMoisés\nPedro"; tx.setAttribute("aria-label","Colar várias perguntas");
  function guarda(){ js(PAC.perg,l); pinta(); }
  function junta(t){ var r=deTexto(t); l=l.concat(r.ok.filter(function(q){ return !l.some(function(z){ return z[1]===q[1]; }); })); guarda(); msg.textContent=r.ok.length+(r.ok.length===1?" pergunta lida.":" perguntas lidas.")+(r.ruim?" "+r.ruim+" com formato errado: confira se tem uma resposta com * e três sem.":""); return r; }
  function pinta(){ poe(lista,[h("h2","",l.length?l.length+(l.length===1?" pergunta guardada":" perguntas guardadas"):"Nenhuma pergunta guardada ainda")].concat(l.map(function(q,i){ return h("div","pq",[h("div","",[q[1],h("small","","✔ "+q[2])]),(function(){ var b=bt("","🗑️",function(){ l.splice(i,1); guarda(); }); b.setAttribute("aria-label","Apagar: "+q[1]); return b; })()]); }))); }
  arq.addEventListener("change",function(){ var f=arq.files[0]; if(f) f.text().then(junta); arq.value=""; });
  poe($("editor"),[h("div","caixa",[h("h2","","✏️ Nova pergunta")].concat(cs.map(function(c){ return c.lb; }),[bt("big-btn","Guardar pergunta",function(){ var v=cs.map(function(c){ return c.el.value.replace(/\s+/g," ").trim(); }); if(v.some(function(x){ return !x; })){ msg.textContent="Preencha a pergunta e as quatro respostas."; return; } if(new Set(v.slice(1).map(norm)).size!==4){ msg.textContent="As quatro respostas precisam ser diferentes."; return; } l.push([1].concat(v,"")); guarda(); cs.forEach(function(c){ c.el.value=""; }); msg.textContent="Guardada!"; som("certo"); cs[0].el.focus(); }),msg])),
    lista,h("div","caixa",[h("h2","","📋 Várias de uma vez"),h("p","","Escreva a pergunta e as quatro respostas, uma por linha. Coloque * na certa e pule uma linha entre as perguntas."),tx,bt("sec-btn","Ler o texto acima",function(){ if(junta(tx.value).ok.length) tx.value=""; window.scrollTo(0,0); })]),
    h("div","caixa",[h("h2","","💻 Levar para outro computador"),h("p","","As perguntas ficam guardadas só neste aparelho. Baixe o arquivo aqui e abra no computador do telão."),h("div","dupla",[bt("sec-btn","⬇️ Baixar arquivo",function(){ if(!l.length){ msg.textContent="Não há perguntas para baixar."; window.scrollTo(0,0); return; } var a=h("a"); a.href=URL.createObjectURL(new Blob([paraTexto(l)],{type:"text/plain"})); a.download="perguntas da gincana.txt"; a.click(); }),bt("sec-btn","📂 Abrir arquivo",function(){ arq.click(); })]),arq]),bt("big-btn","Voltar",function(){ modo("inicio"); casa(); })]); pinta();
}
/* ===== começo ===== */
function casa(){ var v=jl(PAC.c+"sala",null),b=$("voltarSala"); b.hidden=!(v&&v.cod&&agora()-v.t<432e5); if(!b.hidden) b.textContent="Voltar para a sala "+v.cod; }
$("entrar").addEventListener("click",function(){ som("clique"); cEntra(); }); ["cod","nome"].forEach(function(i){ $(i).addEventListener("keydown",function(e){ if(e.key==="Enter") cEntra(); }); });
$("abrirTv").addEventListener("click",function(){ som("clique"); tAbre(null); }); $("voltarSala").addEventListener("click",function(){ tAbre(jl(PAC.c+"sala",null)); }); $("abrirEd").addEventListener("click",editor);
(function(){ $("nome").value=cleanName(lsGet(NAME_KEY)||""); casa(); if(location.hash==="#manual"){ $("manual").open=true; setTimeout(function(){ $("manual").scrollIntoView(); },100); } var m=/[?&]s=(\d{4})/.exec(location.search); if(m){ $("cod").value=m[1]; $("cpCod").hidden=true; $("cxTv").hidden=true; $("manual").hidden=true; document.querySelector("#cxEntrar h2").textContent="📱 Sala "+m[1]; var u=jl(PAC.c+"ultima",null); if(u&&u.c===m[1]&&agora()-u.t<216e5){ $("nome").value=u.n; cEntra(); } } })();
window.__gin=function(){ return R; };
