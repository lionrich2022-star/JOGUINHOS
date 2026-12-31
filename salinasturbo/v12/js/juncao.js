// A rua que liga o fundo do Mercado (largo da Joao Pena Sobrinho) a esquina da Ciclo Dias (Sebastiao Moreira de Oliveira)
import * as T from '../lib/three.js';
import {Pista,larguraDir,DIRE,OFF3} from './pista.js';
import {tela,tex} from './texturas.js';
import {sorteador,mix} from './util.js';
import {casas,Qd} from './real3.js';
import {lojasZema} from './zema.js';
import {lojasDescida} from './real2.js';
import {bloqueio} from './ruas.js';
import {obra,vidroEsala} from './mendo.js';
const PI=Math.PI,V=(x,y,z)=>new T.Vector3(x,y,z),UP=V(0,1,0),SS='Arial,Helvetica,sans-serif',FT='"Saira Condensed",sans-serif',CU='"Segoe Script","Brush Script MT",Georgia,serif';
// as duas pistas de referencia: a que vira no Mercado e a que segue direto
const Z=[['florips',2000]];let pC,p3,pP;const pistas=()=>{pP??=new Pista({real:1,flo:0,mer:DIRE,off:1469,off2:1157,semente:205,zonas:Z});pC??=new Pista({real:1,flo:0,mer:DIRE,sg:1090,off:null,av:2148,semente:204,zonas:Z});p3??=new Pista({real:1,flo:0,dir:DIRE,off2:OFF3,off:OFF3+312,semente:205,zonas:Z})};
const quadroDe=(p,s)=>{const e=p.em(s);return Qd(V(e.x,e.y,e.z),e.h)};
// quadro do fim da avenida, igual em todas as rotas
export const marco=w0=>{pistas();return w0.f.dir!=null?quadroDe(pC,DIRE):w0.p1&&Qd((e=>V(e.x,e.y,e.z))(w0.p1.em(w0.f.mer)),w0.p1.em(w0.f.mer).h)};
const altura=(w0,x,z)=>{const g=w0.p1.perto(x,z);return Math.max(w0.p1.em(g.s).y,w0.p1.chao(g.s,g.lat))};
// o mundo contado pela rua nova: s igual ao da rota direta (722 = fim da avenida)
export function porEla(w0,o=0){const M=marco(w0),C=quadroDe(pC,DIRE),w=Object.create(w0);w.quadro=s=>{const e=p3.em(s+o),X=e.x-C.P.x,Y=e.z-C.P.z,l=X*C.R.x+Y*C.R.z,d=X*C.F.x+Y*C.F.z,P=M.pt(l,0,d);P.y=altura(w0,P.x,P.z);return Qd(P,M.e.h+e.h-C.e.h)};return w}
// a rota que vira no Mercado, vista de dentro da rota direta
export function comVolta(w0){pistas();const w=Object.create(w0);w.f={...w0.f,mer:DIRE,sg:1090,off:null,off2:null,av:null,dir:null,deDir:1};w.p=w.p1=pC;w.quadro=s=>{const e=pC.em(s),q=Qd(V(e.x,e.y,e.z),e.h);q.e=e;return q};return w}
const RG={};let K=null;
function mats(){if(K)return K;const[c,g]=tela(1024),q=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)},t=(s,x,y,h,k,m,f=SS,p='700')=>{g.font=`${p} ${h}px ${f}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=k;g.fillText(s,x,y,m)},rg=(n,x,y,w,h)=>RG[n]=[(x+1)/1024,1-(y+h-1)/1024,(x+w-1)/1024,1-(y+1)/1024];
  q(0,0,1024,1024,'#fff');rg('b',1000,1000,20,20);
  rg('cic',0,0,300,380);q(0,0,300,380,'#1f5a35');t('CICLO DIAS',150,40,50,'#e9f1e4',270);q(12,76,276,292,'#dfe9d2');t('MÓVEIS',150,130,76,'#1f7a3a',250,SS,'900');t('12X',150,260,170,'#e0a81f',250,SS,'900');
  rg('cif',310,0,700,110);q(310,0,700,110,'#2f9a3f');t('CICLO DIAS',660,58,84,'#f3f8ec',600,SS,'900');
  rg('oli',310,116,700,130);q(310,116,700,130,'#eef0ee');t('Clínica de Olhos Central',700,164,58,'#1f3f3a',540,SS,'800');t('OFTALMOLOGIA E EXAMES',700,218,30,'#3f8a5a',480);g.strokeStyle='#1f3f3a';g.lineWidth=9;g.beginPath();g.ellipse(368,182,42,24,0,0,7);g.stroke();g.beginPath();g.arc(368,182,13,0,7);g.fill();
  rg('ama',310,252,340,170);q(310,252,340,170,'#3a383c');t('ama',480,322,120,'#d6366f',260,SS,'400');t('STORE',480,396,36,'#d6366f',180,SS,'400');
  rg('imp',656,252,354,170);q(656,252,354,170,'#eceae4');g.fillStyle='#8a6a2f';g.beginPath();[[770,316],[762,272],[796,298],[833,262],[870,298],[904,272],[896,316]].forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));g.fill();t('LOJA',833,340,26,'#4a3a22',90);t('IMPÉRIO',833,384,58,'#4a3a22',300,'Georgia,serif');
  rg('arl',0,430,500,150);q(0,430,500,150,'#a3308a');t('Arleide',220,492,110,'#f3c21f',380,CU,'italic 700');t('MODAS',400,552,40,'#fff',150);
  rg('mix',510,430,500,90);q(510,430,500,90,'#e9ecf2');t('Mix Flavinho',760,478,64,'#24438c',440,CU,'italic 700');
  rg('par',0,590,240,240);q(0,590,240,240,'#eef0f1');g.lineWidth=22;g.strokeStyle='#c3161c';g.beginPath();g.arc(120,710,96,0,7);g.stroke();t('E',120,716,130,'#111',110);
  rg('cur',600,590,256,180);for(let x=0;x<256;x++){const v=176+30*Math.sin(x*.25)+12*Math.sin(x*.8);q(600+x,590,1,180,`rgb(${v|0},${v*.96|0},${v*.84|0})`)}
  return K={mt:new T.MeshStandardMaterial({map:tex(c,{rep:false}),vertexColors:true,roughness:.7,side:T.DoubleSide}),...vidroEsala()}}
// ---- Ciclo Dias: predio verde de esquina, quatro andares (fotos 100396 e 100397). s conta como na Sebastiao Moreira
export function cicloDias(w0,B,I,r,mais=true){const O=obra(w0,B,mats(),RG),{direita,P,bx,dd,pl,pa,casca,sala,vidro,man,arara,jan,clima,porta,X,al,lv}=O;
  {const w=24,cl=0xb9d068,ve=0x3fae35,ve2=0x2f8a2a,H=17.6;direita(208,w,10.95);casca(w,16,H,cl,7.2);pa('par',0,w,3.3,4.1,ve);for(let i=0;i<=6;i++){const x=i*(w-.5)/6;bx('par',x,x+.5,-1,7.3,-.4,.16,ve);if(i<6){const a=x+.5,b=x+(w-.5)/6;sala(a,b,3.35,5,0xa9a59c,0xcfd2c4);vidro(a,b,.3,3.3,2,0xe3e6e4);dd(a,b,4.2,6.9,-.7,-.6,0xb9aa86);pl('cur',a,b,4.3,6.8,-.03);for(const u of[.33,.66])bx('metal',a+(b-a)*u-.02,a+(b-a)*u+.02,4.3,6.8,-.04,.02,0xe9ebe6)}}
    bx('par',0,w,-1,.3,-.4,.1,ve2);bx('par',-.05,w+.6,3.35,4.25,-.1,.75,ve);bx('par',-.05,w+.6,6.8,7.3,-.1,.75,ve);pl('cif',7,17,3.42,4.18,.765);
    // sacadas do meio e a varanda funda da esquerda
    for(let k=0;k<3;k++){const y=7.6+k*3.3;bx('par',11,15.6,y-.25,y,0,1.3,0xa5bd58);bx('liso',11.7,14.9,y,y+2.5,-.05,.03,0x9fb0b0);pl('cur',11.8,14.8,y+.05,y+2.4,.04);for(const x of[11.7,13.3,14.85])bx('liso',x,x+.06,y,y+2.5,.03,.07,0xdfe5e2);for(let x=11.05;x<15.6;x+=al?.24:.6)bx('metal',x,x+.025,y,y+.95,1.24,1.27,0x4a5a3a);for(const h of[.5,.95])bx('metal',11,15.6,y+h,y+h+.04,1.22,1.28,0x4a5a3a);for(const s of[11,15.56])bx('metal',s,s+.04,y+.93,y+.97,0,1.27,0x4a5a3a);
      bx('liso',.6,7.4,y+.1,y+2.7,-.05,.02,0x55632f);bx('par',.3,7.7,y-.3,y+.95,.9,1.05,0xa5bd58);bx('par',.3,7.7,y-.3,y-.1,0,1,0xa5bd58);for(const x of[.3,3.9,7.55])bx('par',x,x+.18,y-.3,y+3,.85,1.03,cl);bx('liso',4.6,5.6,y+.1,y+2.2,.02,.05,0xe3e2d8);jan(18.6,y+.8,.8,1.1,0xdfe5e2);jan(22,y+.8,.8,1.1,0xdfe5e2)}
    bx('par',-.1,w+.1,H-.05,H+.7,-.3,.1,cl);bx('reb',-.12,w+.12,H+.66,H+.8,-.35,.14,0xd9e0b9);if(!lv){B.liso.geo(new T.SphereGeometry(1,16,6,0,PI*2,0,.95).rotateX(-1.1),O.mat(3,8.9,1.6),0xb9a07a);clima(9.4,11)}
    // placa de pe na quina
    bx('liso',w+.1,w+.3,4.4,7.3,.2,2.5,0x1f5a35);for(const[x,s]of[[w+.315,1],[w+.085,-1]]){const a=s>0?2.48:.22,b=s>0?.22:2.48;X.quad(P(x,4.42,a),P(x,4.42,b),P(x,7.28,b),P(x,7.28,a),O.o().xd.clone().multiplyScalar(s),RG.cic,0xffffff)}
    // lado que olha para o Mercado: janelinhas
    {const C=O.o();for(let k=0;k<3;k++)for(const z of[-3.5,-8,-12.5])B.liso.quad(P(w+.03,8.6+k*3.3,z+.4),P(w+.03,8.6+k*3.3,z-.4),P(w+.03,9.9+k*3.3,z-.4),P(w+.03,9.9+k*3.3,z+.4),C.xd,undefined,0x3a4a3a);B.par.quad(P(w+.02,-1,0),P(w+.02,-1,-16),P(w+.02,7.2,-16),P(w+.02,7.2,0),C.xd,[0,0,2,1],ve)}
    if(!lv)for(let i=0;i<6;i++){const a=.8+i*3.92,c=[0x6f4a35,0x4c5568,0x7d2c30,0x8a7a5a][i%4];if(i%2){dd(a,a+2.4,.3,.65,-1.9,-1,c);dd(a,a+2.4,.65,1.15,-2,-1.7,c)}else{for(let k=0;k<2;k++){const x=a+k*1.5;for(const z of[-1.7,-.9]){B.liso.geo(new T.TorusGeometry(.32,.035,5,16),O.mat(x+(z<-1?0:0)+.35,.55,z),0x1c1c1e);B.liso.geo(new T.TorusGeometry(.32,.035,5,16),O.mat(x+1.2,.55,z),0x1c1c1e);dd(x+.4,x+1.15,.78,.83,z-.02,z+.02,[0xc3202a,0x2458b8,0xe0a81f,0x2f9a3f][(i+k)%4])}}}dd(a+2.7,a+3.1,.17,2.1,-3,-2.6,0x8a5a38)}}
  // ---- Clinica de Olhos, AMA, Imperio, Arleide e Mix Flavinho (foto 100395) ----
  if(mais){const be=0xd3c6b8,br=0xeceae6,H=7.4;
    const alto=(xs,H,g)=>{for(const[x,w]of xs)jan(x,5,w,1.35,0xe9ebea,g)};
    {const w=6.2,ve=0x3fae35;direita(232.05,w,10.95);casca(w,12,H,be,4.1);for(const[a,b]of[[0,.4],[3.6,4],[5.8,w]])bx('par',a,b,-1,3.1,-.4,.04,ve);bx('par',0,w,-1,.14,-.4,.04,0x2f8a2a);pa('par',0,w,2.9,4.2,ve);sala(.4,5.8,2.9,4,0xb9b6ae,0xe6ebe6);vidro(.4,3.6,.14,2.85,2);vidro(4,5.8,.14,2.85,1);bx('liso',0,w,3.15,4.35,0,.3,0xeef0ee);pl('oli',.05,w-.05,3.18,4.32,.315);alto([[1.6,1.5],[4.3,1.7]],H);bx('reb',-.05,w+.05,H-.4,H+.15,-.2,.15,0xa5988c)}
    {const w=7.2,es=0x3a383c;direita(238.3,w,10.95);casca(w,12,H,be,4.6);for(const[a,b]of[[0,.35],[4.6,5],[6.9,w]])bx('par',a,b,-1,3.1,-.4,.04,es);bx('par',0,w,-1,.14,-.4,.04,0x2a282c);pa('par',0,w,2.9,4.7,es);sala(.35,4.6,2.9,4,0xb9a58a,0xcfb894);vidro(.35,4.6,.14,2.85,2);bx('liso',5,6.9,.1,2.9,-.3,-.2,0x6a4a3a);bx('liso',.1,w-.1,2.95,5,0,.25,es);pl('ama',1.7,5.6,3,4.95,.265);alto([[2,1.7],[5.6,1.6]],H);bx('reb',-.05,w+.05,H-.4,H+.15,-.2,.15,0xa5988c);if(!lv){man(1.1,-.9,0xeceae4);man(2,-1,0xeceae4);man(3.2,-.9,0xd9c3a4)}}
    {const w=7,c=0xe3ddd0;direita(245.55,w,10.95);casca(w,12,H,be,4.4);for(const[a,b]of[[0,.4],[6.6,w]])bx('par',a,b,-1,3.1,-.4,.04,c);bx('par',0,w,-1,.14,-.4,.04,0x9a968c);pa('par',0,w,2.9,4.5,c);sala(.4,6.6,2.9,4,0xa9a08f,0xcfc3ac);vidro(.4,6.6,.14,2.85,3);bx('liso',.2,w-.2,2.95,5,0,.25,0xeceae4);pl('imp',1.4,5.6,3,4.95,.265);alto([[1.9,1.7],[5,1.6]],H);bx('reb',-.05,w+.05,H-.4,H+.15,-.2,.15,0xa5988c);if(!lv){for(let y=.5;y<2.6;y+=.45){dd(.8,6.2,y-.04,y,-3.9,-3.5,0x8a6238);for(let x=.9,i=0;x<6;x+=.36,i++)dd(x,x+.26,y,y+.14,-3.85,-3.55,[0x2a2422,0xb98a58,0x7a2a26,0xe9e2d4][(i+(y*4|0))%4])}arara(1,3,-1.8)}}
    {const w=7.4,ro=0xa3308a;direita(252.6,w,10.95);casca(w,12,H,br,4.1);for(const[a,b]of[[0,.4],[4.9,5.3],[7,w]])bx('par',a,b,-1,3.1,-.4,.04,br);bx('par',0,w,-1,.14,-.4,.04,0x9a968c);pa('par',0,w,2.9,4.2,br);sala(.4,7,2.9,4,0xb9b0b4,0xecd6e4);vidro(.4,4.9,.14,2.85,2);vidro(5.3,7,.14,2.85,1);bx('liso',.3,6.9,3.05,4.7,0,.25,ro);pl('arl',.35,6.85,3.08,4.66,.265);alto([[2,1.7],[5.4,1.6]],H);bx('par',-.02,w,4.5,4.7,0,1,br);if(!lv){arara(.8,2.6,-1.4);arara(2.9,4.6,-2);man(5.9,-.9,0xd6366f)}}
    {const w=10.9;direita(260.05,w,10.95);casca(w,12,H,br,4);for(const[a,b]of[[0,.4],[3.8,4.4],[7,7.5],[10.5,w]])bx('par',a,b,-1,3.1,-.4,.04,br);bx('par',0,w,-1,.14,-.4,.04,0x9a968c);pa('par',0,w,2.9,4.1,br);sala(.4,10.5,2.9,4,0xb5b1a8,0xdfe0e2);vidro(.4,3.8,.14,2.85,2);vidro(7.5,10.5,.14,2.85,2);porta(4.4,7,2.9,0xb4babd);for(const a of[.4,7.4]){bx('liso',a,a+3.3,2.9,3.6,0,.2,0xe9ecf2);pl('mix',a+.03,a+3.27,2.92,3.58,.215)}alto([[1.7,1.7],[4.8,.9],[8,1.7],[10,.8]],H);bx('par',-.02,w,4.2,4.4,0,1,br);for(let x=.1;x<w;x+=al?.3:.8)bx('metal',x,x+.025,4.4,5.2,.93,.96,0x8d9296);bx('metal',0,w,5.2,5.25,.92,.98,0x8d9296);if(!lv){arara(.8,3.4,-1.5);arara(7.8,10.2,-1.5);man(1.2,-.8,0xc3202a);man(9.8,-.8,0xe9e6de)}}
    for(let i=0;i<6;i++)I.moto.push(w0.quadro(238+i*1.2+(i>2?9:0)).m(8.6,.24,0,1.57+(r()-.5)*.4,1))}
  O.fim()}
// ---- a rua inteira. ponta=1: vista da Sebastiao Moreira; 0: vista do largo do Mercado
export function ruaDoMercado(w0,B,I,r,ponta,nossa=false){const w=porEla(w0),v=porEla(w0,OFF3),al=w0.det>1,CB=0xdcbaa1,Wd=s=>larguraDir(s-DIRE);
  const fx=(m,s,e,l0,l1,y0,y1,uv,c,n=UP)=>{const A=w.quadro(s),D=w.quadro(e);B[m].quad(A.pt(l0(s),y0),A.pt(l1(s),y1),D.pt(l1(e),y1),D.pt(l0(e),y0),n,uv,c)},k=x=>()=>x;
  if(!nossa){for(let s=770;s<OFF3+(ponta?206:236);s+=3){const e=s+3;fx('asf',s,e,s=>-Wd(s)-.2,s=>Wd(s)+.2,.06,.06,[0,s/15,1,e/15])}}
  // calcadas dos dois lados
  for(let s=772;s<806;s+=3)fx('asf',s,s+3,s=>Wd(s),k(12.5),.045,.045,[0,s/15,.8,s/15+.2]);
  for(let s=792;s<OFF3+203;s+=4){const e=s+4;for(const q of[-1,1]){if(q>0&&s>=OFF3+136)continue;const f=w.quadro(s);fx('calc',s,e,...q<0?[k(-10.8),s=>-Wd(s)]:[s=>Wd(s),k(10.8)],.24,.24,[0,s/3,1.2,e/3]);{const A=w.quadro(s),D=w.quadro(e),l0=q*Wd(s),l1=q*Wd(e);B.reb.quad(A.pt(l0,.02),D.pt(l1,.02),D.pt(l1,.24),A.pt(l0,.24),f.R.clone().multiplyScalar(-q),[0,0,.5,.03],0xd9d4c8)}}}
  // paredao do Mercado, do fundo ate o bico
  const placa=(P,Q,H)=>{const d=Q.clone().sub(P),L=Math.hypot(d.x,d.z),h=Math.atan2(d.x,-d.z),f=Qd(P.clone().lerp(Q,.5),h);B.reb.geo(new T.BoxGeometry(.5,1.6,L+.04),f.m(.1,.12),0xa39d96);B.tij.quad(f.pt(.16,.8,L/2),f.pt(.16,.8,-L/2),f.pt(.16,H-.3,-L/2),f.pt(.16,H-.3,L/2),f.R.clone().negate(),[0,0,L/3,1.5],0x8a5a4a);let x=-L/2,i=0;while(x<L/2-.2){const p=Math.min(1.5+r()*1.4,L/2-x);B.par.geo(new T.BoxGeometry(.45,H-1.1,p),f.m(-.04,.95+(H-1.1)/2,x+p/2),[0xe0c0a8,0xdcbaa1,0xe4c6b0][i++%3]);x+=p+.36}B.par.geo(new T.BoxGeometry(.5,.5,L+.05),f.m(0,H-.25),0xd9b9a1);
      B.reb.quad(f.pt(0,H,-L/2),f.pt(5,H,-L/2),f.pt(5,H,L/2),f.pt(0,H,L/2),UP,[0,0,1,1],0xb4b9bc)};
  {const M=marco(w0),no=(l,d)=>{const P=M.pt(l,0,d);P.y=altura(w0,P.x,P.z);return P},Q=[no(-8.8,62.1),no(-19.5,70.5)];for(let s=802;s<=OFF3+137;s+=6.1)Q.push(w.quadro(s).pt(10.9,0));for(let i=0;i<Q.length-1;i++)placa(Q[i],Q[i+1],5.4);
    // bico: fecha com a parede do lado da ponte
    if(ponta){const f=w0.quadro(136),a=Q.at(-1),b=f.pt(-14.4,0);placa(a,b,6)}else{const a=Q.at(-1),f=w.quadro(OFF3+136);placa(a,f.pt(26,0,-3),6)}}
  // lado das lojas: casas ate a Zema, e dai as lojas das fotos
  // o resto do predio ocre da DP Store, encostado na Zema
  {const M=marco(w0),p=M.pt(-30.5,0,45),y=altura(w0,p.x,p.z)-M.P.y,bx=(m,l0,l1,y0,y1,d0,d1,c)=>B[m].geo(new T.BoxGeometry(l1-l0,y1-y0,d1-d0),M.m((l0+l1)/2,y+(y0+y1)/2,(d0+d1)/2),c);bx('par',-36,-26,-1,12,36,51.6,0xdfae5e);bx('reb',-36.1,-25.9,12,12.2,35.9,51.8,0xc9c0a8);bx('par',-36.02,-26,-1,3.4,51.5,51.7,0x43246f);bx('liso',-33.6,-31.4,.2,2.5,51.7,51.74,0x1b1420);bx('liso',-30.4,-27.6,.7,2.4,51.7,51.74,0x2a3340);for(const h of[3.5,6.6,9.4]){bx('par',-35,-27,h,h+.2,51.6,52.8,0xe9e0cf);if(al)for(let l=-34.9;l<-27;l+=.24)bx('liso',l,l+.04,h+.2,h+1.15,52.7,52.76,0xe2d8bb);bx('liso',-35,-27,h+1.15,h+1.22,52.68,52.78,0xe2d8bb);for(const l of[-33.8,-30])bx('liso',l,l+1.5,h+.3,h+2.4,51.6,51.66,0x4a5a66)}}
  casas(w,B,0,2e3,-1,lojasZema(w,B,I,r,799.4)+.1,OFF3+202.5,'casario',sorteador(733));
  // fim da vista, para nao abrir o vazio la no fundo
  if(ponta){const f=w.quadro(770);B.par.geo(new T.BoxGeometry(46,15.6,10),f.m(6,7.4,-22),0xe0a052);for(let i=0;i<8;i++)for(const y of[8.6,11.8])B.liso.geo(new T.BoxGeometry(1.5,1.6,.1),f.m(-13+i*5.2,y,-16.95),0x3f6f9a);B.liso.geo(new T.BoxGeometry(44,1.6,.2),f.m(6,4.6,-16.9),0xc9252c)}
  else if(!nossa){cicloDias(v,B,I,r,false);const f=v.quadro(262);B.par.geo(new T.BoxGeometry(40,9,8),f.m(0,3.4),0xe6d3b0);casas(v,B,0,900,-1,204,236,'casario',sorteador(91))}
  // pastilhas, sobras e gente
  {const f=w.quadro(OFF3+175);for(const[s,l]of[[806,9.5],[838,-9.4],[858,9.6],[OFF3+152,-9.2],[OFF3+186,-9.3]])I['gente'+(1+(r()*4|0))].push(w.quadro(s).m(l,.24,0,r()*6,1))}
  for(let s=812;s<OFF3+132;s+=al?5.6:9)if(r()<.75)I[r()<.7?'hatch':'picape'].push(w.quadro(s).m(8.45,.24,0,PI+(r()-.5)*.05,1.05));for(const s of[OFF3+190])for(let i=0;i<4;i++)I.moto.push(w.quadro(s+i).m(-8.5,.24,0,-1.57+(r()-.5)*.4,1));
  {const f=w.quadro(OFF3+140);B.metal.geo(new T.CylinderGeometry(.05,.06,3,8),f.m(9.4,1.7))}
  // na rota direta, a rua que desce para a pracinha aparece do lado, com as lojas dela
  if(nossa){const u=Object.create(w0);u.quadro=s=>quadroDe(pP,1157+s);for(let s=62;s<205;s+=3){const A=u.quadro(s),D=u.quadro(s+3);B.asf.quad(A.pt(-7.35,.05),A.pt(7.35,.05),D.pt(7.35,.05),D.pt(-7.35,.05),UP,[0,s/15,1,(s+3)/15]);B.calc.quad(A.pt(7.15,.24),A.pt(10.8,.24),D.pt(10.8,.24),D.pt(7.15,.24),UP,[0,s/3,1.2,s/3+1]);B.calc.quad(A.pt(7.15,.03),A.pt(7.15,.24),D.pt(7.15,.24),D.pt(7.15,.03),A.R.clone().negate(),[0,s/3,.08,s/3+1]);if(s>=136){const a=v.quadro(s),d=v.quadro(s+3);B.asf.quad(a.pt(5,.045),A.pt(-6.9,.045),D.pt(-6.9,.045),d.pt(5,.045),UP,[0,s/15,1,(s+3)/15])}}
    for(let s=62;s<136;s+=6)placa(u.quadro(s).pt(-14.4,0),u.quadro(Math.min(s+6,136)).pt(-14.4,0),5.6);for(let s=62;s<136;s+=6){const A=u.quadro(s),D=u.quadro(Math.min(s+6,136));B.calc.quad(A.pt(-14.4,.2),A.pt(-7.15,.2),D.pt(-7.15,.2),D.pt(-14.4,.2),UP,[0,s/3,2.2,s/3+2])}
    lojasDescida(u,B,sorteador(77));{const f=u.quadro(58);B.par.geo(new T.BoxGeometry(44,9,8),f.m(0,3.6,-6),0xe6d3b0)}for(const s of[150,176,192])I['gente'+(1+(r()*4|0))].push(u.quadro(s).m(9.6,.24,0,r()*6,1))}
  // no encontro, o asfalto fecha o vao entre as duas ruas
  if(ponta)for(let s=137;s<205;s+=3){const A=w0.quadro(s),D=w0.quadro(s+3),a=v.quadro(s),d=v.quadro(s+3);B.asf.quad(a.pt(-7.3,.055),A.pt(-6.9,.055),D.pt(-6.9,.055),d.pt(-7.3,.055),UP,[0,s/15,1,(s+3)/15])}
  if(!w0.f.livre){const f=w.quadro(796);bloqueio(B,f,0,12)}
  return v}
// na rota direta: o largo, a volta do Mercado (que aqui fica de lado) e a rua
export function montaDireta(w0,B,I,at,a,b,r,montaMer){const D=w0.f.dir;if(D<a||D>=b)return;const c=comVolta(w0),w=c.visto(D);montaMer(w,B,I,{b:0},-29,130,r);
  for(let s=4;s<150;s+=4){const A=w.quadro(s),E=w.quadro(s+4);B.asf.quad(A.pt(-7.35,.05),A.pt(7.35,.05),E.pt(7.35,.05),E.pt(-7.35,.05),UP,[0,s/15,1,(s+4)/15]);for(const q of s>21?[-1,1]:[1]){B.calc.quad(A.pt(q*7.15,.24),A.pt(q*10.8,.24),E.pt(q*10.8,.24),E.pt(q*7.15,.24),UP,[0,s/3,1.2,s/3+1.3]);B.calc.quad(A.pt(q*7.15,.05),A.pt(q*7.15,.24),E.pt(q*7.15,.24),E.pt(q*7.15,.05),A.R.clone().multiplyScalar(-q),[0,s/3,.08,s/3+1.3])}}
  ruaDoMercado(w0,B,I,r,0,true);at.b=Math.max(at.b,OFF3+202)}
