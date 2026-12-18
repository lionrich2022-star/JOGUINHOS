  /* ---- narração com a voz do aparelho: de graça e sem arquivos de áudio ---- */
  var SSN=window.speechSynthesis,temFala=!!(SSN&&window.SpeechSynthesisUtterance),narraLig=lsGet("joguinhos-narra")!=="off",filaN=0,falaAtual=null,narrAtiva=false,narrFim=null,narrMuda=false;
  function vozesN(){ try{ return temFala?SSN.getVoices():[]; }catch(e){ return []; } }
  /* as vozes "Natural" do Edge são as mais bonitas, mas precisam de internet */
  function melhorVoz(re,so){ var v=vozesN().filter(function(x){ return re.test(x.lang)&&(!so||x.localService); }); if(navigator.onLine===false&&v.some(function(x){ return x.localService; })) v=v.filter(function(x){ return x.localService; });
    function nota(x){ return (/natural/i.test(x.name)?8:0)+(/francisca|\bana\b/i.test(x.name)?2:0)+(/google/i.test(x.name)?3:0)+(/BR|US/i.test(x.lang)?20:0); } return v.sort(function(a,b){ return nota(b)-nota(a); })[0]||null; }
  function reais(i,c){ i=+i;c=+c; var r=i?i+(i===1?" real":" reais"):"",t=c?c+(c===1?" centavo":" centavos"):""; return r&&t?r+" e "+t:r||t||"zero reais"; }
  function paraFala(t){
    return String(t).replace(/\+\s?\d+ pontos?/g,"").replace(/R\$\s?(\d+),(\d\d)/g,function(m,i,c){ return reais(i,c); }).replace(/_+/g," espaço ").replace(/(\d) ?[×x] ?(?=\d)/g,"$1 vezes ").replace(/(\d) ?÷ ?(?=\d)/g,"$1 dividido por ").replace(/(\d) ?− ?(?=\d)/g,"$1 menos ").replace(/(\d) ?\+ ?(?=\d)/g,"$1 mais ").replace(/ − /g," menos ").replace(/ = \?/g,"?").replace(/ = /g," é igual a ")
      .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2190-\u21FF\u2300-\u27BF\u2B00-\u2BFF\uFE0F\u200D\u20E3]/g,"").replace(/\s+/g," ").trim();
  }
  function semVozPt(){ var v=vozesN(); return !temFala||(v.length>0&&!melhorVoz(/^pt/i)); }
  function fimNarra(){ narrAtiva=false; falaAtual=null; var f=narrFim; narrFim=null; if(f) f(); }
  function pararNarra(){ filaN++; if(temFala&&(SSN.speaking||SSN.pending)) SSN.cancel(); fimNarra(); }
  /* partes: texto, ou lista de textos e {en:"palavra em inglês"}. opc.forca fala mesmo com a narração desligada */
  function narra(partes,opc){
    opc=opc||{}; if(!temFala) return; if(opc.forca) narrMuda=false; if(narrMuda) return; var ocupada=SSN.speaking||SSN.pending; pararNarra(); if((!narraLig&&!opc.forca)||semVozPt()) return;
    var eu=filaN,ps=[].concat(partes).map(function(p){ return p.en?p:{pt:paraFala(p)}; }).filter(function(p){ return p.en?!!melhorVoz(/^en/i):!!p.pt; }),k=0; if(!ps.length) return;
    narrAtiva=true; narrFim=opc.fim||null;
    function vozesPara(re){ var l=[melhorVoz(re),melhorVoz(re,true)]; l=l.filter(function(v,n){ return v&&l.indexOf(v)===n; }); l.push(null); return l; }
    function prox(t){
      if(eu!==filaN) return; if(k>=ps.length){ fimNarra(); return; } t=t||0;
      var p=ps[k],cand=vozesPara(p.en?/^en/i:/^pt/i),u=new SpeechSynthesisUtterance(p.en||p.pt),v=cand[t],comecou=false,acabou=false; falaAtual=u;
      u.lang=p.en?"en-US":"pt-BR"; if(v) u.voice=v; u.rate=p.en?.75:1; if(p.en) u.pitch=1.15;
      function segueN(){ if(acabou||eu!==filaN) return; acabou=true; k++; prox(); }
      /* a voz não saiu: tenta outra voz do aparelho e, se nenhuma falar, avisa */
      function falhou(){ if(acabou||eu!==filaN) return; acabou=true; if(SSN.speaking||SSN.pending) SSN.cancel(); if(t+1<cand.length){ setTimeout(function(){ prox(t+1); },60); return; } narrMuda=true; fimNarra(); recadoVoz(/Claude\//.test(navigator.userAgent)?"O navegador do Claude não toca voz. Abra no Chrome ou no Edge.":"A voz não saiu neste navegador. Tente o Chrome ou o Edge."); }
      u.onstart=function(){ comecou=true; }; u.onend=function(){ if(comecou) segueN(); else falhou(); };
      u.onerror=function(){ if(comecou) segueN(); else falhou(); };
      SSN.speak(u);
      setTimeout(function(){ if(!comecou) falhou(); },4000); setTimeout(segueN,6000+u.text.length*140);
    }
    var espera=opc.espera||(ocupada?80:0); if(espera) setTimeout(function(){ prox(); },espera); else prox();
  }
  if(temFala) vozesN();
  function recadoVoz(t){ var r=$("recadoVoz"); if(!r){ r=document.createElement("div"); r.id="recadoVoz"; r.setAttribute("role","status"); document.body.appendChild(r); } r.textContent=t; r.hidden=false; clearTimeout(r.t); r.t=setTimeout(function(){ r.hidden=true; },6000); }
  function pintaNarra(){ var b=$("narraBtn"); b.classList.toggle("desl",!narraLig); b.setAttribute("aria-pressed",narraLig); if($("vozD")) $("vozD").classList.toggle("desl",!narraLig); b.title=narraLig?"Narração ligada":"Narração desligada"; }
  (function(){
    var b=$("narraBtn"); pintaNarra();
    b.addEventListener("click",function(){ narraLig=!narraLig; lsSet("joguinhos-narra",narraLig?"on":"off"); pintaNarra(); if(!narraLig){ pararNarra(); recadoVoz("Narração desligada"); } else if(semVozPt()) recadoVoz("Este aparelho não tem voz em português."); else { recadoVoz("Narração ligada"); narra("Narração ligada!",{forca:true}); } if($("cartaoEdge")) $("cartaoEdge").hidden=!narraLig; });
    /* botão para ouvir as instruções, para quem ainda não sabe ler */
    var lead=document.querySelector("#inicio .lead"),o=document.createElement("button"); o.type="button"; o.className="ouvir-jogo"; o.id="ouvirJogo"; function texto(f){ o.textContent=f?"⏹️ Parar":"📢 Ouvir como se joga"; } texto(false);
    if(temFala) lead.insertAdjacentElement("afterend",o);
    o.addEventListener("click",function(){
      if(narrAtiva){ pararNarra(); return; } if(semVozPt()){ recadoVoz("Este aparelho não tem voz em português."); return; }
      var cel=window.matchMedia&&matchMedia("(pointer:coarse)").matches,ps=[lead.textContent]; Array.prototype.forEach.call(document.querySelectorAll("#ajudaCard h3"),function(h){ if(h.textContent===(cel?"No computador":"No celular")) return; if(h.textContent==="Dicas") ps.push("Dicas."); Array.prototype.forEach.call(h.nextElementSibling.children,function(l){ ps.push(l.textContent); }); });
      texto(true); narra(ps,{forca:true,fim:function(){ texto(false); }});
    });
    /* no computador, o Microsoft Edge tem vozes mais naturais: sugere uma vez */
    var ua=navigator.userAgent,comp=!/Android|iPhone|iPad|iPod|Mobile/i.test(ua)&&!(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
    if(comp&&!/Edg\//.test(ua)&&temFala&&lsGet("joguinhos-edge")!=="visto"){
      var c=document.createElement("aside"); c.id="cartaoEdge"; c.setAttribute("aria-label","Dica de voz"); c.hidden=!narraLig;
      var t=document.createElement("b"),p=document.createElement("p"),d=document.createElement("div"),f=document.createElement("button"); t.textContent="📢 Quer uma voz mais bonita?"; p.textContent="No computador, a narração fica mais natural no navegador Microsoft Edge."; f.type="button"; f.textContent="Agora não"; f.id="edgeFechar";
      f.addEventListener("click",function(){ lsSet("joguinhos-edge","visto"); c.remove(); });
      if(/Windows/.test(ua)&&/^http/.test(location.protocol)){ var a=document.createElement("a"); a.id="edgeAbrir"; a.href="microsoft-edge:"+location.href; a.textContent="Abrir no Edge"; a.addEventListener("click",pararNarra); d.appendChild(a); }
      d.appendChild(f); c.appendChild(t); c.appendChild(p); c.appendChild(d); $("inicio").appendChild(c); o.insertAdjacentElement(temFala?"afterend":"beforebegin",c);
    }
    document.addEventListener("click",function(e){ if(e.target.id==="ajudaBtn"||e.target.id==="outro"||e.target.id==="sair") pararNarra(); },true);
    window.addEventListener("pagehide",pararNarra); document.addEventListener("visibilitychange",function(){ if(document.hidden) pararNarra(); });
  })();
  /* lê o resultado final quando a musiquinha acaba */
  function narraFim(){ pararNarra(); var eu=filaN; setTimeout(function(){ if(eu===filaN&&!$("fim").hidden) narra([$("fimTit").textContent,$("fimInfo").textContent.replace(/ × /," a ")]); },900); }
