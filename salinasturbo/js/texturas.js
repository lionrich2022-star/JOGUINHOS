// Todas as texturas do cenario sao desenhadas aqui, por codigo
import * as T from '../lib/three.js';
import {sorteador} from './util.js';
const r=sorteador(77);
export const tela=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',{willReadFrequently:true})]};
export function tex(c,{rep=true,cor=true,an=8}={}){const t=new T.CanvasTexture(c);if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;if(cor)t.colorSpace=T.SRGBColorSpace;t.anisotropy=an;return t}
function graos(g,w,h,f){const d=g.getImageData(0,0,w,h),a=d.data;for(let i=0;i<a.length;i+=4){const v=(r()-.5)*f;a[i]+=v;a[i+1]+=v;a[i+2]+=v}g.putImageData(d,0,0)}
function manchas(g,w,h,n,cores,rm,al){for(let i=0;i<n;i++){const x=r()*w,y=r()*h,q=rm*(.3+r());for(const dx of[-w,0,w])for(const dy of[-h,0,h]){if(x+dx<-q||x+dx>w+q||y+dy<-q||y+dy>h+q)continue;const k=g.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,q),c=cores[i%cores.length];k.addColorStop(0,`rgba(${c},${al})`);k.addColorStop(1,`rgba(${c},0)`);g.fillStyle=k;g.fillRect(x+dx-q,y+dy-q,2*q,2*q)}}}
export function relevoDe(c,f){const w=c.width,h=c.height,s=c.getContext('2d').getImageData(0,0,w,h).data,[o,g]=tela(w,h),d=g.createImageData(w,h),H=(x,y)=>s[(((y+h)%h)*w+(x+w)%w)*4];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=(H(x-1,y)-H(x+1,y))*f/255,b=(H(x,y-1)-H(x,y+1))*f/255,l=Math.hypot(a,b,1),i=(y*w+x)*4;d.data[i]=(a/l*.5+.5)*255;d.data[i+1]=(-b/l*.5+.5)*255;d.data[i+2]=(1/l*.5+.5)*255;d.data[i+3]=255}
  g.putImageData(d,0,0);return tex(o,{cor:false})}

export function asfalto(){const[c,g]=tela(1024);g.fillStyle='#6b6864';g.fillRect(0,0,1024,1024);
  manchas(g,1024,1024,60,['48,46,46','140,134,124','92,84,76'],150,.16);graos(g,1024,1024,46);
  for(const x of[0,874]){const k=g.createLinearGradient(x,0,x+150,0);k.addColorStop(x?1:0,'rgba(150,104,70,.8)');k.addColorStop(x?0:1,'rgba(150,104,70,0)');g.fillStyle=k;g.fillRect(x,0,150,1024)}
  manchas(g,1024,1024,26,['128,104,82'],120,.2);
  // trilha escura dos pneus
  for(const x of[150,360,664,874]){const k=g.createLinearGradient(x-60,0,x+60,0);k.addColorStop(0,'rgba(20,20,24,0)');k.addColorStop(.5,'rgba(20,20,24,.24)');k.addColorStop(1,'rgba(20,20,24,0)');g.fillStyle=k;g.fillRect(x-60,0,120,1024)}
  g.strokeStyle='rgba(18,18,20,.6)';g.lineWidth=2.4;for(let i=0;i<9;i++){let x=r()*1024,y=r()*800;g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++)g.lineTo(x+=(r()-.5)*46,y+=r()*26);g.stroke()}
  const nor=relevoDe(c,1.6);
  g.fillStyle='rgba(232,226,212,.6)';for(let y=0;y<1024;y+=128){g.fillRect(34,y,11,84);g.fillRect(979,y,11,84)}
  g.fillStyle='rgba(247,190,38,.95)';g.fillRect(497,0,10,1024);g.fillRect(517,0,10,1024);
  g.fillStyle='rgba(238,236,226,.8)';for(const x of[257,755])for(const y of[80,592])g.fillRect(x,y,11,270);
  g.fillStyle='#e8842a';for(const y of[128,640])g.fillRect(505,y,16,14);g.fillStyle='rgba(70,68,66,.35)';for(let i=0;i<260;i++)g.fillRect(494+r()*40,r()*1024,2+r()*7,2+r()*9);g.globalCompositeOperation='destination-over';g.globalCompositeOperation='source-over';manchas(g,1024,1024,50,['70,70,74'],26,.5);
  return{mapa:tex(c,{an:16}),nor}}
export function calcada(){const[c,g]=tela(512);g.fillStyle='#8b867c';g.fillRect(0,0,512,512);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=150+r()*46|0;g.fillStyle=`rgb(${v},${v-5},${v-14})`;g.fillRect(x*64+2,y*64+2,60,60)}
  g.fillStyle='rgba(120,92,72,.22)';for(let y=0;y<8;y++)for(let x=0;x<8;x++)if((x+y)%4==0)g.fillRect(x*64+2,y*64+2,60,60);graos(g,512,512,26);manchas(g,512,512,30,['120,84,58','70,62,54'],90,.26);return{mapa:tex(c),nor:relevoDe(c,1.4)}}
export function terreno(){const[c,g]=tela(512);g.fillStyle='#b9b9b0';g.fillRect(0,0,512,512);manchas(g,512,512,70,['255,250,230','110,110,95','160,150,120'],60,.35);
  for(let i=0;i<9000;i++){const x=r()*512,y=r()*512,v=90+r()*165|0;g.strokeStyle=`rgba(${v},${v},${v*.86|0},.5)`;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*7,y-3-r()*8);g.stroke()}graos(g,512,512,30);return{mapa:tex(c),nor:relevoDe(c,2)}}
export function telha(){const[c,g]=tela(512);for(let y=0;y<8;y++)for(let x=0;x<16;x++){const v=.75+r()*.4,X=x*32,Y=y*64,k=g.createLinearGradient(X,0,X+32,0);const q=(a)=>`rgb(${176*v*a|0},${86*v*a|0},${54*v*a|0})`;k.addColorStop(0,q(.42));k.addColorStop(.45,q(1.12));k.addColorStop(1,q(.45));g.fillStyle=k;g.fillRect(X,Y,32,64);g.fillStyle='rgba(30,10,5,.5)';g.fillRect(X,Y+57,32,7)}
  manchas(g,512,512,26,['40,34,26','120,110,80'],70,.3);graos(g,512,512,24);return{mapa:tex(c),nor:relevoDe(c,2.4)}}

const LOJAS=['PADARIA','MERCADO','FARMÁCIA','SORVETERIA','BISCOITOS','LANCHES','PAPELARIA','REQUEIJÃO'];
export const CORES=['#f0c14b','#e8efe9','#6fb3c9','#e58a6a','#93bf83','#f3ead2','#d9728a','#4f93b8','#f2a93b','#b7d3c2','#ece4d8','#c96f4a','#8fb8de','#f6dc8c','#e6b7a3','#a9c98a'];
const ESQ=['#1f5fa8','#2f7a4d','#8c2f24','#5b3a22','#1c6f7a','#7b4a2b'];
// Atlas 4x4: 0-7 lojas, 8-11 casas, 12-15 sobrados
export function fachadas(){const S=512,[c,g]=tela(S*4),[e,q]=tela(S*4);q.fillStyle='#000';q.fillRect(0,0,S*4,S*4);
  const jan=(x,y,w,h,cor,ac)=>{g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x-9,y-6,w+24,h+20);g.fillStyle='#f4efe3';g.fillRect(x-12,y-12,w+24,h+24);const k=g.createLinearGradient(x,y,x+w,y+h);k.addColorStop(0,'#7d9aa8');k.addColorStop(.45,'#26343d');k.addColorStop(1,'#10181d');g.fillStyle=k;g.fillRect(x,y,w,h);
    g.fillStyle=cor;g.fillRect(x,y,w*.27,h);g.fillRect(x+w*.73,y,w*.27,h);g.fillStyle='rgba(0,0,0,.25)';for(let i=6;i<h;i+=11){g.fillRect(x+4,y+i,w*.27-8,4);g.fillRect(x+w*.73+4,y+i,w*.27-8,4)}
    g.fillStyle='#f4efe3';g.fillRect(x+w/2-3,y,6,h);g.fillRect(x+w*.27,y+h*.45,w*.46,5);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x,y,w,9);g.fillStyle='#d9d2c0';g.fillRect(x-18,y+h+10,w+36,12);
    if(ac){q.fillStyle='#ffb65a';q.fillRect(x+w*.27,y+4,w*.46,h-4);q.fillStyle='#000';q.fillRect(x+w/2-3,y,6,h)}};
  const porta=(x,y,w,h,cor)=>{g.fillStyle='#f4efe3';g.fillRect(x-12,y-14,w+24,h+14);g.fillStyle=cor;g.fillRect(x,y,w,h);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x+w/2-2,y,4,h);for(const a of[.1,.6])for(const b of[.08,.4,.7])g.strokeRect(x+w*a,y+h*b,w*.3,h*.24);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x,y,w,8);g.fillStyle='#e8c35a';g.fillRect(x+w/2+8,y+h*.52,6,12)};
  for(let n=0;n<16;n++){const X=n%4*S,Y=(n>>2)*S,cor=CORES[n],es=ESQ[n%6];g.save();g.translate(X,Y);g.beginPath();g.rect(0,0,S,S);g.clip();q.save();q.translate(X,Y);
    g.fillStyle=cor;g.fillRect(0,0,S,S);manchas(g,S,S,26,['255,255,255','90,70,50'],110,.13);
    const k=g.createLinearGradient(0,0,0,S);k.addColorStop(0,'rgba(60,40,25,.32)');k.addColorStop(.1,'rgba(60,40,25,0)');k.addColorStop(.85,'rgba(60,40,25,0)');k.addColorStop(1,'rgba(70,40,20,.42)');g.fillStyle=k;g.fillRect(0,0,S,S);
    g.fillStyle='#f4efe3';g.fillRect(0,0,S,20);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,20,S,6);g.fillStyle='#f4efe3';g.fillRect(0,0,13,S);g.fillRect(S-13,0,13,S);
    g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;
    if(n<8){ // loja
      g.fillStyle=es;g.fillRect(26,44,S-52,92);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(26,44,S-52,40);g.fillStyle='#fff8e2';g.font='800 66px "Saira Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(LOJAS[n],S/2,94,S-90);
      q.fillStyle='#ffe9b8';q.font=g.font;q.textAlign='center';q.textBaseline='middle';q.fillText(LOJAS[n],S/2,94,S-90);
      for(const[x,w]of[[40,196],[276,196]]){g.fillStyle='#ded6c4';g.fillRect(x-10,176,w+20,S-176);const m=g.createLinearGradient(0,190,0,S);m.addColorStop(0,'#1b1410');m.addColorStop(1,'#4c3826');g.fillStyle=m;g.fillRect(x,188,w,S-188);
        q.fillStyle='#d98a35';q.fillRect(x,188,w,S-200);
        for(let p=0;p<3;p++){g.fillStyle='#8a6238';g.fillRect(x+8,268+p*66,w-16,7);for(let i=0;i<9;i++){const cc=['#d8452e','#f2c230','#3f8f4f','#e9e3d2','#3a78b8'][r()*5|0],hh=20+r()*26;g.fillStyle=cc;g.fillRect(x+13+i*(w-26)/9,268+p*66-hh,(w-26)/9-5,hh)}}
        g.fillStyle='#8d9094';g.fillRect(x,184,w,34);g.fillStyle='rgba(0,0,0,.3)';for(let i=0;i<5;i++)g.fillRect(x,188+i*7,w,2)}
      g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,S-26,S,26);
    }else if(n<12){ // casa
      g.fillStyle=es;g.globalAlpha=.75;g.fillRect(13,S-88,S-26,88);g.globalAlpha=1;g.fillStyle='rgba(255,255,255,.35)';g.fillRect(13,S-92,S-26,5);
      porta(212,168,92,S-168,es);jan(56,186,104,160,es,n%2);jan(354,186,104,160,es,1);
    }else{ // sobrado
      g.fillStyle='#f4efe3';g.fillRect(0,250,S,16);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,266,S,7);
      for(const x of[60,208,356])jan(x,76,96,124,es,x!=208);
      g.strokeStyle='#23262a';g.lineWidth=4;for(const x of[44,192,340]){g.strokeRect(x,196,128,40);for(let i=1;i<9;i++){g.beginPath();g.moveTo(x+i*14.2,196);g.lineTo(x+i*14.2,236);g.stroke()}}
      g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;porta(208,316,96,S-316,es);jan(56,320,100,110,es,1);jan(356,320,100,110,es,0)}
    g.restore();q.restore()}
  return{mapa:tex(c,{rep:false}),luz:tex(e,{rep:false})}}

export function igreja(){const[c,g]=tela(512,768),[e,q]=tela(512,768);q.fillStyle='#000';q.fillRect(0,0,512,768);g.fillStyle='#f5f1e6';g.fillRect(0,0,512,768);manchas(g,512,768,24,['120,100,70'],130,.12);const az='#2d6ca8';
  g.fillStyle=az;g.fillRect(0,0,20,768);g.fillRect(492,0,20,768);g.fillRect(0,300,512,16);g.fillRect(0,720,512,48);
  const arco=(x,y,w,h,f,l)=>{g.fillStyle=az;g.beginPath();g.arc(x+w/2,y+w/2,w/2+14,Math.PI,0);g.lineTo(x+w+14,y+h);g.lineTo(x-14,y+h);g.fill();g.fillStyle=f;g.beginPath();g.arc(x+w/2,y+w/2,w/2,Math.PI,0);g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.fill();if(l){q.fillStyle='#ffc46b';q.beginPath();q.arc(x+w/2,y+w/2,w/2,Math.PI,0);q.lineTo(x+w,y+h);q.lineTo(x,y+h);q.fill()}};
  arco(186,440,140,328,'#5b3218');g.fillStyle='rgba(0,0,0,.4)';g.fillRect(253,450,6,318);arco(66,470,62,150,'#27414f',1);arco(384,470,62,150,'#27414f',1);arco(90,350-0,1,1,az);
  g.fillStyle=az;g.beginPath();g.arc(256,170,76,0,7);g.fill();g.fillStyle='#243f55';g.beginPath();g.arc(256,170,60,0,7);g.fill();q.fillStyle='#ffd27a';q.beginPath();q.arc(256,170,60,0,7);q.fill();
  g.strokeStyle='#f5f1e6';g.lineWidth=7;for(let i=0;i<6;i++){g.beginPath();g.moveTo(256,170);g.lineTo(256+60*Math.cos(i*1.047),170+60*Math.sin(i*1.047));g.stroke()}
  return{mapa:tex(c,{rep:false}),luz:tex(e,{rep:false})}}

export function cana(){const[c,g]=tela(256,320);for(let i=0;i<13;i++){const x=20+i*17+r()*8,t=100+r()*60;g.strokeStyle=['#8a9440','#a59a4c','#6f8238'][i%3];g.lineWidth=6;g.beginPath();g.moveTo(x,320);g.lineTo(x+(r()-.5)*24,t);g.stroke();
    for(let k=0;k<9;k++){const y=t+r()*150-26,s=r()<.5?-1:1,l=40+r()*62;g.strokeStyle=`hsl(${74+r()*26},${46+r()*18}%,${30+r()*24}%)`;g.lineWidth=5;g.beginPath();g.moveTo(x,y+18);g.quadraticCurveTo(x+s*l*.5,y-46,x+s*l,y+14+r()*34);g.stroke()}}return tex(c,{rep:false})}
export function capim(){const[c,g]=tela(128);for(let i=0;i<46;i++){const x=64+(r()-.5)*70;g.strokeStyle=`hsl(${56+r()*40},${36+r()*22}%,${32+r()*26}%)`;g.lineWidth=2.4;g.beginPath();g.moveTo(x,128);g.quadraticCurveTo(x+(r()-.5)*20,80,x+(r()-.5)*70,20+r()*66);g.stroke()}return tex(c,{rep:false})}
export function palma(){const[c,g]=tela(128,512);g.strokeStyle='#8a8a45';g.lineWidth=7;g.beginPath();g.moveTo(64,512);g.lineTo(64,14);g.stroke();for(let y=20;y<492;y+=6)for(const s of[-1,1]){const l=58*Math.sin(Math.min(1,(y+30)/300)*1.57);g.strokeStyle=`hsl(${84+r()*20},${40+r()*16}%,${25+r()*20}%)`;g.lineWidth=4.6;g.beginPath();g.moveTo(64,y+8);g.lineTo(64+s*l,y-16+r()*10);g.stroke()}return tex(c,{rep:false})}
export function brilho(){const[c,g]=tela(128),k=g.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,'rgba(255,255,255,1)');k.addColorStop(.35,'rgba(255,255,255,.42)');k.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=k;g.fillRect(0,0,128,128);return tex(c,{rep:false})}
export function xadrez(){const[c,g]=tela(256,64);for(let y=0;y<4;y++)for(let x=0;x<16;x++){g.fillStyle=(x+y)%2?'#111':'#f6f6f6';g.fillRect(x*16,y*16,16,16)}return tex(c)}
export function rampa(){const[c,g]=tela(256);g.fillStyle='#2a2d33';g.fillRect(0,0,256,256);g.fillStyle='#ffc91f';for(let i=0;i<4;i++){g.beginPath();const y=250-i*64;g.moveTo(40,y);g.lineTo(128,y-46);g.lineTo(216,y);g.lineTo(216,y-22);g.lineTo(128,y-68);g.lineTo(40,y-22);g.fill()}return tex(c,{rep:false})}
export function placa(tipo){const[c,g]=tela(1024,512);const f=(x,s,p,y,cor,m=940)=>{g.font=`${p} ${s}px "Saira Condensed",sans-serif`;g.fillStyle=cor;g.fillText(x,512,y,m)};g.textAlign='center';g.textBaseline='middle';
  if(tipo=='kryon'){const k=g.createLinearGradient(0,0,1024,512);k.addColorStop(0,'#071a33');k.addColorStop(1,'#0c4a86');g.fillStyle=k;g.fillRect(0,0,1024,512);g.strokeStyle='#29b6ff';g.lineWidth=10;g.strokeRect(24,24,976,464);f('KRYON',250,800,205,'#fff');f('Sistemas para o seu negócio',62,500,350,'#a9e2ff');f('kryonsystems.com.br',56,700,430,'#ffc91f')}
  if(tipo=='aya'){const k=g.createLinearGradient(0,0,1024,512);k.addColorStop(0,'#3b0f5c');k.addColorStop(1,'#c2356f');g.fillStyle=k;g.fillRect(0,0,1024,512);g.lineWidth=7;for(let j=0;j<4;j++){g.strokeStyle=`rgba(255,${190-j*30},240,${.75-j*.16})`;g.beginPath();for(let x=0;x<=1024;x+=8)g.lineTo(x,386+Math.sin(x*.016+j*.7)*(40-j*8)*Math.sin(x/1024*3.14));g.stroke()}f('AYA',270,800,190,'#fff');f('A assistente de IA da Kryon',60,700,462,'#ffe1f0')}
  if(tipo=='guia'){g.fillStyle='#ffc91f';g.fillRect(0,0,1024,512);g.fillStyle='#c8401f';g.fillRect(0,360,1024,152);f('GUIA SALINAS',190,800,190,'#3a1409');f('Tudo da cidade em um só lugar',66,700,436,'#fff')}
  if(tipo=='bemvindo'){g.fillStyle='#0f5a3c';g.fillRect(0,0,1024,512);g.strokeStyle='#fff';g.lineWidth=12;g.strokeRect(22,22,980,468);f('BEM-VINDO A',110,700,140,'#fff');f('SALINAS',240,800,310,'#ffd53d');f('Minas Gerais',70,500,446,'#fff')}
  return tex(c,{rep:false})}
export function faixa(txt,cor,ct='#fff'){const[c,g]=tela(1024,128);g.fillStyle=cor;g.fillRect(0,0,1024,128);g.fillStyle=ct;g.font='800 104px "Saira Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,512,70);return tex(c,{rep:false})}
export function placaT(){const[c,g]=tela(256,80);g.fillStyle='#f4f4f4';g.fillRect(0,0,256,80);g.fillStyle='#1746a2';g.fillRect(0,0,256,18);g.fillStyle='#111';g.font='800 58px "Saira Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('KRYON',128,51);return tex(c,{rep:false})}
export function sombraT(){const[c,g]=tela(128,256);for(let i=0;i<26;i++){g.fillStyle='rgba(0,0,0,.075)';g.beginPath();g.roundRect(2+i*1.15,2+i*1.25,124-i*2.3,252-i*2.5,34);g.fill()}return tex(c,{rep:false})}
