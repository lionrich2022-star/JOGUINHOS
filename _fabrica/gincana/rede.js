/* ===== ligação entre os celulares e o telão (Supabase Realtime, só mensagens: nada fica guardado) ===== */
var SERV=window.GIN_SERV||{ws:"wss://qhjttvnhilpvnnwoljsu.supabase.co/realtime/v1/websocket",http:"https://qhjttvnhilpvnnwoljsu.supabase.co/realtime/v1/api/broadcast",k:"sb_publishable_gn6dYAsJb4X2UIOSbuRPPg_DyFMxVSS"};
function Rede(canais,aoMsg,aoEstado){
  var ws=null,viva=true,ref=0,bate=null,tenta=0,prontos={},vistos=0,espera=null;
  function manda(o){ if(ws&&ws.readyState===1) ws.send(JSON.stringify(o)); }
  function liga(){
    if(!viva) return; clearTimeout(espera); prontos={}; var w; try{ w=new WebSocket(SERV.ws+"?apikey="+SERV.k+"&vsn=1.0.0"); }catch(e){ depois(); return; } ws=w;
    var limite=setTimeout(function(){ if(ws===w&&!tudo()) w.close(); },9000);
    w.onopen=function(){ vistos=Date.now(); canais.forEach(function(c){ var r=String(++ref); manda({topic:"realtime:"+c,event:"phx_join",payload:{config:{broadcast:{ack:false,self:true},presence:{enabled:false},postgres_changes:[],private:false}},ref:r,join_ref:r}); });
      clearInterval(bate); bate=setInterval(function(){ if(Date.now()-vistos>45000){ w.close(); return; } manda({topic:"phoenix",event:"heartbeat",payload:{},ref:String(++ref)}); },15000); };
    w.onmessage=function(m){ vistos=Date.now(); var d; try{ d=JSON.parse(m.data); }catch(e){ return; } var c=String(d.topic||"").replace(/^realtime:/,"");
      if(d.event==="phx_reply"&&canais.indexOf(c)>=0&&d.payload){ if(d.payload.status==="ok"){ var antes=tudo(); prontos[c]=1; if(!antes&&tudo()){ clearTimeout(limite); tenta=0; aoEstado(true); } } else w.close(); }
      else if(d.event==="broadcast"&&d.payload) aoMsg(c,d.payload.event,d.payload.payload||{});
      else if((d.event==="phx_close"||d.event==="phx_error")&&canais.indexOf(c)>=0) w.close(); };
    w.onclose=function(){ clearTimeout(limite); if(ws!==w) return; clearInterval(bate); ws=null; aoEstado(false); depois(); };
  }
  function tudo(){ return canais.every(function(c){ return prontos[c]; }); }
  function depois(){ if(viva) espera=setTimeout(liga,Math.min(5000,400*Math.pow(1.7,tenta++))+Math.random()*300); }
  function acorda(){ if(!viva||document.hidden) return; if(!ws){ tenta=0; liga(); } else if(Date.now()-vistos>20000) ws.close(); }
  window.addEventListener("online",acorda); document.addEventListener("visibilitychange",acorda); liga();
  return {fecha:function(){ viva=false; clearInterval(bate); clearTimeout(espera); if(ws) ws.close(); },on:tudo};
}
/* envia uma ou mais mensagens; se a internet falhar, tenta de novo */
function envia(lista,n){
  n=n||0; return fetch(SERV.http,{method:"POST",headers:{apikey:SERV.k,"Content-Type":"application/json"},body:JSON.stringify({messages:lista.map(function(m){ return {topic:m[0],event:m[1],payload:m[2],private:false}; })})})
    .then(function(r){ if(!r.ok) throw new Error("rede "+r.status); return true; }).catch(function(e){ if(n>=5) return false; return new Promise(function(ok){ setTimeout(ok,300*Math.pow(1.8,n)+Math.random()*200); }).then(function(){ return envia(lista,n+1); }); });
}
