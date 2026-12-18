/* tudo em centavos, para a conta nunca dar erro de arredondamento */
var PROD=[["🍞","Pão",100,600],["🥛","Leite",400,700],["🍌","Banana",300,800],["🍎","Maçã",400,1000],["🧀","Queijo",1500,3000],["🥚","Ovos",800,1800],["🍚","Arroz",1500,3000],["🍅","Tomate",400,900],["🥕","Cenoura",300,700],["🧃","Suco",200,700],["🍪","Biscoito",200,600],["🍫","Chocolate",400,1200],["🧼","Sabonete",200,500],["🍉","Melancia",1000,2000],["🍬","Balas",100,400],["🥔","Batata",400,900],["☕","Café",1500,3000],["🧻","Papel higiênico",800,2000]];
var COR={200:"#3f6fb5",500:"#8b4fa8",1000:"#c0453f",2000:"#b88a1b",5000:"#a8642a",10000:"#2b8595"};
var DIN=[0,[100,200,500,1000],[50,100,200,500,1000,2000],[5,10,25,50,100,200,500,1000,2000,5000]], TOTAL=8;
var RK=makeRanking({key:"mercadinho",fmt:function(r){ return r.s+" pontos"; }}), modo="pagar",nivel=1,i,pontos,seguidas,acertos,erros,alvo,conta,pago,bandeja,tent,aberto;
escolha($("modos"),function(v){ modo=v; }); escolha($("niveis"),function(v){ nivel=+v; });
function rs(c){ return "R$ "+Math.floor(c/100)+","+("0"+c%100).slice(-2); }
function peca(v,quando,rotulo){
  var b=document.createElement("button"); b.className="din "+(v>=200?"nota":"moeda"+(v===50?" prata":""));
  b.textContent=v>=100?String(v/100):v+"¢"; if(v>=200) b.style.background=COR[v]; b.setAttribute("aria-label",rotulo+" "+(v>=200?"nota":"moeda")+" de "+rs(v)); b.addEventListener("click",quando); return b;
}
function soma(){ return bandeja.reduce(function(a,b){ return a+b; },0); }
function comecar(){ i=0;pontos=0;seguidas=0;acertos=0;erros=[]; telas("jogo"); mostra(); }
function mostra(){
  var passo=[0,100,50,5][nivel],n=nivel===1?inteiro(1,2):inteiro(2,3),itens;
  do{ itens=sorteia(PROD).slice(0,n).map(function(p){ return [p[0],p[1],inteiro(Math.ceil(p[2]/passo),Math.floor(p[3]/passo))*passo]; }); conta=itens.reduce(function(a,x){ return a+x[2]; },0); }while(conta>[0,2000,5000,9500][nivel]);
  pago=0; if(modo==="troco"){ pago=sorteia([500,1000,2000,5000,10000].filter(function(v){ return v>conta; }).slice(0,nivel===1?1:2))[0]; alvo=pago-conta; } else alvo=conta;
  bandeja=[];tent=0;aberto=true; var cx=$("compra"); cx.textContent="";
  itens.forEach(function(x){ linha(cx,x[0],x[1],rs(x[2])); });
  if(n>1&&(nivel===1||modo==="troco")) linha(cx,"🧾","Total",rs(conta)).className="total";
  if(pago) linha(cx,"💵","O cliente pagou com",rs(pago));
  $("enun").textContent=modo==="troco"?"Quanto é o troco? Monte com o dinheiro.":n===1||nivel===1?"Pague "+rs(conta)+" certinho.":"Some a compra e pague certinho.";
  var c=$("carteira"); c.textContent=""; DIN[nivel].forEach(function(v){ c.appendChild(peca(v,function(){ if(!aberto||bandeja.length>=24) return; som("clique"); bandeja.push(v); pinta(); },"Colocar")); });
  $("num").textContent=(i+1)+"/"+TOTAL; $("pts").textContent=pontos; $("seg").textContent=seguidas;
  $("carteira").hidden=$("acoes").hidden=false; $("saber").hidden=$("proxima").hidden=true; pinta(); window.scrollTo(0,0);
  narra(itens.map(function(x){ return x[1]+", "+rs(x[2])+"."; }).concat(n>1&&(nivel===1||modo==="troco")?["Total, "+rs(conta)+"."]:[],pago?["O cliente pagou com "+rs(pago)+"."]:[],[$("enun").textContent]).join(" "));
}
function linha(cx,e,n,p){ var d=document.createElement("div"),a=document.createElement("i"),s=document.createElement("span"),b=document.createElement("b"); a.textContent=e;s.textContent=n;b.textContent=p; d.appendChild(a);d.appendChild(s);d.appendChild(b);cx.appendChild(d); return d; }
function pinta(){
  var b=$("bandeja"); b.className=""; b.textContent="";
  if(!bandeja.length){ var v=document.createElement("span"); v.className="vazio"; v.textContent="Toque no dinheiro abaixo. Para tirar, toque nele aqui."; b.appendChild(v); }
  bandeja.forEach(function(x,k){ b.appendChild(peca(x,function(){ if(!aberto) return; bandeja.splice(k,1); som("clique"); pinta(); },"Tirar")); }); $("pronto").disabled=!bandeja.length; $("pronto").style.opacity=bandeja.length?1:.5;
}
/* a menor quantidade de notas e moedas para mostrar a resposta */
function melhor(v){ var r=[]; DIN[nivel].slice().reverse().forEach(function(d){ while(v>=d){ r.push(d); v-=d; } }); return r; }
$("limpar").addEventListener("click",function(){ if(aberto){ bandeja=[]; som("clique"); pinta(); } });
$("pronto").addEventListener("click",function(){
  if(!aberto||!bandeja.length) return; var s=soma(); tent++;
  if(s===alvo){
    aberto=false; acertos++;seguidas++; var g=(tent===1?10:5)*nivel+(seguidas>=3?5:0); pontos+=g; som("certo"); $("bandeja").className="bom";
    saber("Certinho! +"+g+" pontos",modo==="troco"?rs(pago)+" − "+rs(conta)+" = "+rs(alvo)+" de troco.":"A compra deu "+rs(conta)+"."); fecha();
  } else if(tent<2){
    $("bandeja").className="ruim"; som("errado"); saber(s<alvo?"Está faltando dinheiro.":"Passou um pouco.","Você colocou "+rs(s)+(nivel===1?" e precisa de "+rs(alvo):"")+". Tente mais uma vez!");
  } else {
    aberto=false; seguidas=0; som("errado"); erros.push([modo==="troco"?rs(pago)+" − "+rs(conta)+" =":"A compra deu",rs(alvo)]); bandeja=melhor(alvo); pinta();
    saber("A resposta é "+rs(alvo)+".","Veja um jeito de montar esse valor."); fecha();
  }
});
function fecha(){ $("pts").textContent=pontos; $("seg").textContent=seguidas; $("carteira").hidden=$("acoes").hidden=true; segue(i<TOTAL-1?"Próxima compra":"Ver resultado"); }
$("proxima").addEventListener("click",function(){ i++; if(i<TOTAL) mostra(); else final(acertos,TOTAL,pontos,erros,RK); });
ligaBotoes(comecar); RK.init();
