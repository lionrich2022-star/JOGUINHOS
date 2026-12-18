  /* peças repetidas dos jogos de 10 rodadas */
  function botoes(cx,lista,certa,quando){
    cx.textContent=""; lista.forEach(function(r,n){ var b=document.createElement("button"); b.className="resp"; b.dataset.r=r; b.textContent=r; b.addEventListener("click",function(){ quando(r); }); cx.appendChild(b); });
  }
  function marcaResp(cx,certa,r){ Array.prototype.forEach.call(cx.children,function(b){ b.disabled=true; b.classList.add(b.dataset.r===String(certa)?"certa":b.dataset.r===String(r)?"errada":"fora"); }); }
  function saber(t,d,fala){ var s=$("saber"),b=document.createElement("b"); b.textContent=t; s.textContent=""; s.appendChild(b); s.appendChild(document.createTextNode(d||"")); s.hidden=false; if(fala!=="") narra(fala||[t,d||""],{espera:450}); }
  function segue(txt){ var p=$("proxima"); p.textContent=txt; p.hidden=false; p.focus({preventScroll:true}); p.scrollIntoView({block:"end",behavior:"smooth"}); }
  function final(ac,total,pontos,erros,RK){
    telas("fim"); var r=RK.submit(pontos,0),q=total?ac/total:0;
    $("fimEmoji").textContent=q===1?"🏆":q>=.7?"🌟":q>=.4?"👏":"💪";
    $("fimTit").textContent=q===1?"Perfeito! Acertou tudo!":q>=.7?"Você mandou muito bem!":q>=.4?"Boa! Dá para subir mais!":"Continue tentando, você aprende rápido!";
    $("fimInfo").textContent="Acertou "+ac+" de "+total+" e fez "+pontos+" pontos."; $("fimRank").textContent=RK.line(r);
    $("revisar").hidden=!erros.length; $("revLista").textContent="";
    erros.slice(0,10).forEach(function(e){ var l=document.createElement("li"),s=document.createElement("strong"); l.textContent=e[0]+" "; s.textContent=e[1]; l.appendChild(s); $("revLista").appendChild(l); });
    if(q>=.4) som("vitoria"); narraFim();
  }
  function ligaBotoes(comecar){ $("comecar").addEventListener("click",comecar); $("denovo").addEventListener("click",comecar); $("outro").addEventListener("click",function(){ telas("inicio"); }); }
