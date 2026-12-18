/* ===== Matemática: as perguntas são criadas na hora ===== */
function rnd(a,b){ return a+Math.floor(Math.random()*(b-a+1)); }
function nf(v){ return Number(v).toLocaleString("pt-BR",{maximumFractionDigits:2}); }
function opc(c,lista,un){ un=un||""; var e=[]; lista.concat([c+1,c-1,c+10,c-10,c*2,Math.round(c/2),c+2,c-2]).forEach(function(x){ x=Math.round(x*100)/100; if(x!==c&&e.indexOf(x)<0&&e.length<3&&(c<0||x>=0)) e.push(x); }); return [nf(c)+un].concat(e.map(function(x){ return nf(x)+un; })); }
var GMAT=[
 function(){ var a=rnd(120,899),b=rnd(120,899); return [1,"Quanto é "+a+" + "+b+"?",opc(a+b,[a+b+100,a+b-100,a+b+1]),a+" + "+b+" = "+nf(a+b)+"."]; },
 function(){ var a=rnd(300,999),b=rnd(101,299); return [1,"Quanto é "+a+" − "+b+"?",opc(a-b,[a-b+100,a-b-1,a+b]),a+" − "+b+" = "+(a-b)+"."]; },
 function(){ var a=rnd(6,15),b=rnd(6,15); return [1,"Quanto é "+a+" × "+b+"?",opc(a*b,[a*b+a,a*b-b,a*(b+1)]),a+" × "+b+" = "+a*b+"."]; },
 function(){ var b=rnd(3,12),c=rnd(4,15); return [1,"Quanto é "+b*c+" ÷ "+b+"?",opc(c,[c+1,c-1,b]),b+" × "+c+" = "+b*c+"."]; },
 function(){ var p=[10,20,25,50][rnd(0,3)],v=rnd(2,20)*20; return [1,"Quanto é "+p+"% de "+v+"?",opc(v*p/100,[v*p/10,v-p,p]),p+"% de "+v+" = "+v+" × "+p+" ÷ 100 = "+nf(v*p/100)+"."]; },
 function(){ var a=rnd(2,9),b=rnd(2,9),c=rnd(2,9); return [1,"Quanto é "+a+" + "+b+" × "+c+"?",opc(a+b*c,[(a+b)*c,a*b+c]),"Primeiro a multiplicação: "+b+" × "+c+" = "+b*c+". Depois soma "+a+"."]; },
 function(){ var a=rnd(2,15); return [2,"Quanto é "+a+"²?",opc(a*a,[a*2,a*a+a,(a+1)*(a+1)]),a+"² = "+a+" × "+a+" = "+a*a+"."]; },
 function(){ var a=rnd(4,20); return [2,"Qual é a raiz quadrada de "+a*a+"?",opc(a,[a*2,a+2,a-1]),a+" × "+a+" = "+a*a+"."]; },
 function(){ var d=[2,3,4,5,8][rnd(0,4)],n=rnd(1,d-1),v=d*rnd(3,15); return [2,"Quanto é "+n+"/"+d+" de "+v+"?",opc(v/d*n,[v/n,v/d,v-n]),v+" ÷ "+d+" = "+v/d+", vezes "+n+" = "+v/d*n+"."]; },
 function(){ var x=rnd(2,15),a=rnd(2,9),b=rnd(1,20); return [2,"Qual é o valor de x em "+a+"x + "+b+" = "+(a*x+b)+"?",opc(x,[x+1,x-1,a*x]),a+"x = "+(a*x+b)+" − "+b+" = "+a*x+", então x = "+x+"."]; },
 function(){ var a=rnd(2,12),b=rnd(2,12); return [2,"Quanto é (−"+a+") × (−"+b+")?",opc(a*b,[-a*b,a+b,-(a+b)]),"Menos vezes menos dá mais: "+a*b+"."]; },
 function(){ var a=rnd(5,20),b=rnd(21,40); return [2,"Quanto é −"+b+" + "+a+"?",opc(a-b,[b-a,-(a+b),a+b]),"−"+b+" + "+a+" = "+(a-b)+"."]; },
 function(){ var p=[5,15,30,40,75][rnd(0,4)],v=rnd(2,20)*20; return [2,"Quanto é "+p+"% de "+v+"?",opc(v*p/100,[v*p/10,v-p,v*p/1000]),v+" × "+p+" ÷ 100 = "+nf(v*p/100)+"."]; },
 function(){ var b=rnd(2,5),e=rnd(2,5); return [2,"Quanto é "+b+" elevado a "+e+"?",opc(Math.pow(b,e),[b*e,Math.pow(b,e-1),Math.pow(e,b)]),b+" multiplicado por ele mesmo "+e+" vezes = "+Math.pow(b,e)+"."]; },
 function(){ var v=rnd(4,30)*10,p=[10,15,20,25][rnd(0,3)]; return [3,"Um produto de R$ "+v+" teve aumento de "+p+"%. Qual é o novo preço?",opc(v*(1+p/100),[v+p,v*p/100,v*(1-p/100)],""),"Aumento: "+v+" × "+p+"% = "+nf(v*p/100)+". Novo preço: "+nf(v*(1+p/100))+" reais."]; },
 function(){ var v=rnd(4,30)*10,p=[10,20,25,30,50][rnd(0,4)]; return [3,"Uma camisa de R$ "+v+" está com "+p+"% de desconto. Quanto ela custa?",opc(v*(1-p/100),[v-p,v*p/100,v*(1+p/100)]),"Desconto: "+nf(v*p/100)+" reais. Preço final: "+nf(v*(1-p/100))+" reais."]; },
 function(){ var a=rnd(2,6),b=a*rnd(2,5),c=rnd(2,9); return [3,"Se "+a+" cadernos custam R$ "+a*c+", quanto custam "+b+" cadernos?",opc(b*c,[a*c+b,b*c+c,b*c-c]),"Um caderno custa R$ "+c+". Então "+b+" custam R$ "+b*c+"."]; },
 function(){ var x=rnd(2,12),a=rnd(3,9),b=rnd(1,a-1),c=rnd(1,15),d=a*x-b*x+c; return [3,"Qual é x em "+a+"x − "+b+"x + "+c+" = "+d+"?",opc(x,[x+1,x-1,x*2]),(a-b)+"x = "+(d-c)+", então x = "+x+"."]; },
 function(){ var a=rnd(2,5),b=rnd(1,9),x=rnd(2,10); return [3,"Se f(x) = "+a+"x + "+b+", quanto é f("+x+")?",opc(a*x+b,[a*(x+b),a+x+b,a*x-b]),a+" × "+x+" + "+b+" = "+(a*x+b)+"."]; },
 function(){ var a1=rnd(1,10),r=rnd(2,7),n=rnd(5,12); return [3,"Numa sequência que começa em "+a1+" e soma "+r+" a cada passo, qual é o "+n+"º número?",opc(a1+(n-1)*r,[a1+n*r,a1*n,a1+(n-2)*r]),"É uma PA: "+a1+" + ("+n+" − 1) × "+r+" = "+(a1+(n-1)*r)+"."]; },
 function(){ var c=rnd(2,20)*100,t=rnd(2,10),m=rnd(2,6); return [3,"R$ "+nf(c)+" aplicados a juros simples de "+t+"% ao mês. Quanto rendem em "+m+" meses?",opc(c*t/100*m,[c*t/100,c*t/100*(m+1),c*t*m/10]),"Por mês: "+nf(c*t/100)+". Em "+m+" meses: "+nf(c*t/100*m)+" reais."]; },
 function(){ var e=rnd(2,6); return [3,"Quanto é o logaritmo de "+nf(Math.pow(10,e))+" na base 10?",opc(e,[e+1,e-1,Math.pow(10,e-1)]),"10 elevado a "+e+" = "+nf(Math.pow(10,e))+"."]; },
 function(){ var r=rnd(2,6),k=rnd(2,6); return [3,"As raízes de x² − "+(r+k)+"x + "+r*k+" = 0 somam quanto?",opc(r+k,[r*k,r+k+1,r-k<0?k-r:r-k]),"As raízes são "+r+" e "+k+". Soma: "+(r+k)+"."]; }
];
function gMat(nivel){ var fs=GMAT.filter(function(f,i){ var n=f()[0]; return nivel===3?n>=2:n===nivel||(nivel===2&&n===1); }),out=[],vistos={},t=0;
  while(out.length<60&&t++<400){ var g=sorteia(fs)[0](),o=g[2]; if(vistos[g[1]]||new Set(o).size<4) continue; vistos[g[1]]=1; out.push([g[0],g[1],o[0],o[1],o[2],o[3],g[3]]); } return out; }
/* Mais Perto Ganha: cálculo de cabeça, sem tempo para fazer a conta no papel */
function gMatNum(nivel){ var out=[];
  for(var i=0;i<20;i++){ var t=rnd(0,nivel===1?2:4),a,b;
    if(t===0){ a=rnd(21,99); b=rnd(21,99); out.push([nivel,"Chute rápido: quanto é "+a+" × "+b+"?",a*b,a+" × "+b+" = "+nf(a*b)+"."]); }
    if(t===1){ a=rnd(101,999); b=rnd(101,999); c=rnd(101,999); out.push([nivel,"Quanto é "+a+" + "+b+" + "+c+"?",a+b+c,"A soma dá "+nf(a+b+c)+"."]); }
    if(t===2){ a=rnd(2,20)*50; b=[12,15,18,35,45][rnd(0,4)]; out.push([nivel,"Quanto é "+b+"% de "+a+"?",a*b/100,nf(a)+" × "+b+" ÷ 100 = "+nf(a*b/100)+"."]); }
    if(t===3){ a=rnd(11,35); out.push([nivel,"Quanto é "+a+"²?",a*a,a+" × "+a+" = "+nf(a*a)+"."]); }
    if(t===4){ a=rnd(2,3); b=rnd(6,12); out.push([nivel,"Quanto é "+a+" elevado a "+b+"?",Math.pow(a,b),"Dá "+nf(Math.pow(a,b))+"."]); } }
  return out; }
var c;
