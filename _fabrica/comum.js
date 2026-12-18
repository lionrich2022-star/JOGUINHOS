  function $(id){ return document.getElementById(id); }
  function norm(t){ return String(t).toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); }
  function sorteia(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function inteiro(a,b){ return a+Math.floor(Math.random()*(b-a+1)); }
  function telas(nome){ ["inicio","jogo","fim"].forEach(function(t){ $(t).hidden = t!==nome; }); window.scrollTo(0,0); }
  function escolha(caixa,quando){
    var bs=caixa.querySelectorAll("button");
    Array.prototype.forEach.call(bs,function(b){
      b.setAttribute("aria-pressed",b.classList.contains("on"));
      b.addEventListener("click",function(){
        Array.prototype.forEach.call(bs,function(o){ o.classList.toggle("on",o===b); o.setAttribute("aria-pressed",o===b); });
        som("clique"); quando(b.dataset.v);
      });
    });
  }
  /* tema claro/escuro */
  (function(){
    var t=lsGet(SLUG+"-theme")||lsGet("hub-theme"); if(t==="light"||t==="dark") document.documentElement.setAttribute("data-theme",t);
    function sinc(){ $("themeBtn").textContent = document.documentElement.getAttribute("data-theme")==="dark" ? "☀️" : "🌙"; }
    sinc();
    $("themeBtn").addEventListener("click",function(){
      var n=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";
      document.documentElement.setAttribute("data-theme",n); lsSet(SLUG+"-theme",n); sinc();
    });
  })();
  /* sons gerados no navegador */
  var somLigado = lsGet(SLUG+"-som")!=="off", ctxA=null;
  function nota(f,ini,dur,tipo,vol,ate){
    var o=ctxA.createOscillator(),g=ctxA.createGain(),t=ctxA.currentTime+ini;
    o.type=tipo||"sine"; o.frequency.setValueAtTime(f,t); if(ate) o.frequency.exponentialRampToValueAtTime(ate,t+dur);
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol||.15,t+.015); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g); g.connect(ctxA.destination); o.start(t); o.stop(t+dur+.02);
  }
  function som(q){
    if(!somLigado) return;
    try{
      if(!ctxA){ var C=window.AudioContext||window.webkitAudioContext; if(!C) return; ctxA=new C(); }
      if(ctxA.state==="suspended") ctxA.resume();
      if(q==="clique") nota(520,0,.07,"triangle",.08);
      if(q==="certo"){ nota(660,0,.12,"triangle",.16); nota(880,.1,.2,"triangle",.16); }
      if(q==="errado") nota(240,0,.28,"triangle",.14,130);
      if(q==="estouro"){ nota(900,0,.07,"square",.07,180); nota(220,.05,.2,"triangle",.1,120); }
      if(q==="tique") nota(1000,0,.04,"sine",.06);
      if(q==="vitoria") [523,659,784,1047].forEach(function(f,i){ nota(f,i*.12,.25,"triangle",.15); });
    }catch(e){}
  }
  $("soundBtn").textContent = somLigado?"🔊":"🔇";
  $("soundBtn").addEventListener("click",function(){ somLigado=!somLigado; lsSet(SLUG+"-som",somLigado?"on":"off"); $("soundBtn").textContent=somLigado?"🔊":"🔇"; som("clique"); });
