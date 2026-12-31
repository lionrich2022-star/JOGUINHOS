// Primeira Igreja Batista de Salinas, na rotatoria (Praca JK), a partir das fotos 100016 e 100017
import * as T from '../lib/three.js';
import {tela,tex} from './texturas.js';
import {Malha,sorteador} from './util.js';
import {ROT,larguraFlo as Wo} from './pista.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),M4=()=>new T.Matrix4(),UP=V(0,1,0),ID=M4(),PI=Math.PI,cx=(a,b,c)=>new T.BoxGeometry(a,b,c);
const Qd=(P,h)=>{const c=Math.cos(h),q=Math.sin(h),R=V(c,0,q),F=V(q,0,-c);return{e:{h,i:0,x:P.x,y:P.y,z:P.z},P,R,F,pt:(l,y,a=0)=>V(P.x+R.x*l+F.x*a,P.y+y,P.z+R.z*l+F.z*a),m:(l,y,a=0,ry=0,sx=1,sy=sx,sz=sx)=>{const m=M4().makeRotationY(-h+ry);m.scale(V(sx,sy,sz));return m.setPosition(P.x+R.x*l+F.x*a,P.y+y,P.z+R.z*l+F.z*a)}}};
const BE=0xe0cdb8,SA=0xdac5b1,BR=0xf0efec,CZ=0x929390,GR=0x605e5a,FO=0xf4f1ec;let mA,mV,mF;
// reboco claro, quase liso
function reboco(){const[c,g]=tela(256),r=sorteador(31);g.fillStyle='#f4f2ee';g.fillRect(0,0,256,256);for(let i=0;i<46;i++){const x=r()*256,y=r()*256,q=16+r()*44;for(const dx of[-256,0,256])for(const dy of[-256,0,256]){const k=g.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,q);k.addColorStop(0,i%2?'rgba(120,112,104,.10)':'rgba(255,255,255,.22)');k.addColorStop(1,'rgba(160,150,140,0)');g.fillStyle=k;g.fillRect(x+dx-q,y+dy-q,2*q,2*q)}}return tex(c)}
// letras em relevo (em cima) e emblema redondo (embaixo)
function arte(n){const W=n?2048:1024,[c,g]=tela(W,W*.75),k=W/2048;g.scale(k,k);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';const t=(s,y,h,m)=>{g.font=`700 ${h}px "Open Sans","DejaVu Sans",Arial,sans-serif`;const w=g.measureText(s).width;g.save();g.translate(1024,y);g.scale(m/w,1);g.fillText(s,0,0);g.restore()};
  t('PRIMEIRA IGREJA BATISTA DE SALINAS',76,122,2020);t('CULTOS: 3ª FEIRA E DOMINGO ÀS 19H30',232,82,1350);t('ESCOLA DOMINICAL: DOMINGO ÀS 8H30',340,82,1400);t('SEJA BEM-VINDO!',520,122,1010);
  g.translate(384,1152);const d=(r,f)=>{g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=f;g.fill()};d(376,'#23407c');d(362,'#f3f5f7');d(270,'#2e62ad');d(256,'#cfe0f2');g.strokeStyle='#2e62ad';g.lineWidth=13;for(const r of[.36,.74]){g.beginPath();g.ellipse(0,0,256*r,256,0,0,7);g.stroke()}g.beginPath();g.moveTo(0,-256);g.lineTo(0,256);g.stroke();for(const y of[-130,0,130]){const x=Math.sqrt(256*256-y*y);g.beginPath();g.moveTo(-x,y);g.lineTo(x,y);g.stroke()}
  g.fillStyle='#f6f1df';g.strokeStyle='#8a7436';g.lineWidth=7;for(const s of[-1,1]){g.beginPath();g.moveTo(0,40);g.quadraticCurveTo(s*90,0,s*170,24);g.lineTo(s*170,170);g.quadraticCurveTo(s*90,146,0,186);g.closePath();g.fill();g.stroke()}return tex(c,{rep:false})}
// vidro azul que espelha o ceu, as nuvens e as palmeiras do canteiro
function espelho(){const[c,g]=tela(512,512),r=sorteador(77),k=g.createLinearGradient(0,0,0,512);k.addColorStop(0,'#2f77b4');k.addColorStop(.55,'#5fa3cf');k.addColorStop(.8,'#a9cbdd');k.addColorStop(1,'#8fa6ae');g.fillStyle=k;g.fillRect(0,0,512,512);
  const nu=[[70,96,50],[190,150,34],[330,84,56],[450,170,40],[40,300,44],[170,350,80],[330,330,60],[460,360,70]];for(let i=0;i<240;i++){const[a,b,w]=nu[i%8],t=r()*6.3,u=Math.sqrt(r()),x=a+Math.cos(t)*u*w,y=b+Math.sin(t)*u*w*.34,q=6+r()*16,z=g.createRadialGradient(x,y,0,x,y,q);z.addColorStop(0,'rgba(255,255,255,.34)');z.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=z;g.fillRect(x-q,y-q,2*q,2*q)}
  for(let i=0;i<900;i++){const x=r()*512,h=52+26*Math.sin(x*.035)+15*Math.sin(x*.11),y=512-r()*h;g.fillStyle=['#16211a','#203022','#2e4030'][i%3];g.beginPath();g.ellipse(x,y,2+r()*6,1.5+r()*3.5,r()*3,0,7);g.fill()}
  for(const[x,y]of[[70,408],[215,418],[318,402]]){g.strokeStyle='#26332a';g.lineWidth=4;g.beginPath();g.moveTo(x,512);g.lineTo(x,y);g.stroke();g.lineWidth=1.3;for(let i=0;i<11;i++){const a=-PI/2+(i-5)*.42,L=26+r()*8;for(let t=.15;t<1;t+=.08){const X=x+Math.cos(a)*L*t,Y=y+Math.sin(a)*L*t+22*t*t;for(const q of[-1,1]){g.beginPath();g.moveTo(X,Y);g.lineTo(X+q*3,Y+8*(1.1-t));g.stroke()}}}}
  g.fillStyle='rgba(24,48,54,.75)';g.fillRect(392,0,34,512);g.fillRect(470,0,42,512);g.strokeStyle='rgba(20,50,80,.7)';g.lineWidth=2;for(let x=0;x<=512;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,512);g.stroke()}g.lineWidth=3;for(let y=128;y<512;y+=128){g.beginPath();g.moveTo(0,y);g.lineTo(512,y);g.stroke()}return tex(c,{rep:false})}
const curva=(P,n)=>new T.CatmullRomCurve3(P.map(([x,d])=>V(x,0,d)),false,'centripetal').getPoints(n).map(p=>[p.x,p.z]);
export function igrejaBatista(w0,B,I){const n2=w0.det>1,n1=w0.det>0,c=w0.quadro(ROT),A=c.pt(27,0,-36.5),D=c.pt(16.8,0,-43.6),yg=w0.quadro(ROT-39).P.y+.24;
  // h: meio da fachada, R para a rotatoria, F para a direita de quem olha. Aqui tudo e [x para a direita, d para dentro]
  const M=A.clone().add(D).multiplyScalar(.5);M.y=yg;const h=Qd(M,Math.atan2(D.x-A.x,A.z-D.z)),P=(x,y,d)=>h.pt(-d,y,x),de=(a,l)=>{const p=c.pt(l,0,a).sub(M);return[p.dot(h.F),-p.dot(h.R)]},chao=(x,d)=>w0.quadro(ROT+P(x,0,d).sub(c.P).dot(c.F)).P.y+.24-yg;
  const Q=Qd(P(6.95,0,5.3),c.e.h+PI),lado=(t,o=0)=>{const p=Q.pt(o,0,t).sub(M);return[p.dot(h.F),-p.dot(h.R)]};// Q: parede lateral, corre para tras junto da avenida
  // parede que acompanha uma linha (esquerda -> direita de quem olha de fora)
  const fita=(m,L,y0,y1,cor,o={})=>{const g=new T.BufferGeometry(),p=[],n=[],u=[],ix=[],k=o.dentro?-1:1,N=L.length;let s=0;const nor=(i,j)=>{const x=L[j][0]-L[i][0],d=L[j][1]-L[i][1],q=Math.hypot(x,d)||1;return[d/q*k,-x/q*k]};
    for(let i=0;i<N;i++){if(i)s+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);const[nx,nd]=nor(Math.max(0,i-1),Math.min(N-1,i+1)),W=h.F.clone().multiplyScalar(nx).addScaledVector(h.R,-nd);for(const y of[y0,y1]){const v=P(L[i][0]+nx*(o.f||0),y,L[i][1]+nd*(o.f||0));p.push(v.x,v.y,v.z);n.push(W.x,W.y,W.z);u.push(s/20,.02+(y+1)/27)}if(i){const a=2*i-2,b=2*i;o.dentro?ix.push(a,b+1,b,a,a+1,b+1):ix.push(a,b,b+1,a,b+1,a+1)}}
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);m.geo(g,ID,cor)};
  const reta=(m,L,y0,y1,cor,o)=>{for(let i=1;i<L.length;i++)fita(m,[L[i-1],L[i]],y0,y1,cor,o)};
  const tampa=(m,L,y,cor,s=1)=>{const v=L.map(([x,d])=>new T.Vector2(x,-d)),g=new T.BufferGeometry(),ix=T.ShapeUtils.triangulateShape(v,[]),p=[],u=[],n=[];for(const[x,d]of L){const q=P(x,y,d);p.push(q.x,q.y,q.z);n.push(0,s,0);u.push(x/9,d/9)}
    const f=[];for(const[i,j,k]of ix){const t=(v[j].x-v[i].x)*(v[k].y-v[i].y)-(v[j].y-v[i].y)*(v[k].x-v[i].x);t*s<0?f.push(i,j,k):f.push(i,k,j)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(f);m.geo(g,ID,cor)};
  const laje=(m,L,y0,y1,cor,baixo=cor)=>{reta(m,[...L,L[0]],y0,y1,cor);tampa(m,L,y1,cor);tampa(baixo==FO?forro:m,L,y0,baixo,-1)};// L em volta, da esquerda para a direita
  const cil=(m,r0,r1,y0,y1,x,d,cor,n=n2?20:n1?14:9)=>m.geo(new T.CylinderGeometry(r1,r0,y1-y0,n),h.m(-d,(y0+y1)/2,x),cor);
  // reboco e forros da frente: na foto o chao devolve luz por baixo das lajes
  mF??=new T.MeshStandardMaterial({map:reboco(),vertexColors:true,roughness:.92,emissive:0xb8afa4,emissiveIntensity:.17});mF.emissiveIntensity=w0.c?.noite?.03:.17;const forro=new Malha;
  // ---- corpo: parede da frente em curva, lateral branca e bloco bege ate o fundo ----
  const E0=[-6.2,8.3],CP=curva([[-6.2,9.2],[-6.12,8.2],[-5.65,7.1],[-4.6,6],[-1.97,4.65],[1,3.55],[3,3.15],[4.7,3.4],[6,4.25],[6.95,5.3]],n2?44:n1?28:16),em=(x0,x1)=>{const z=x=>{for(let i=1;i<CP.length;i++)if(CP[i][0]>=x&&CP[i-1][0]<x){const t=(x-CP[i-1][0])/(CP[i][0]-CP[i-1][0]);return[x,CP[i-1][1]+t*(CP[i][1]-CP[i-1][1])]}return CP.at(-1)};return[z(x0),...CP.filter(p=>p[0]>x0+.02&&p[0]<x1-.02),z(x1)]};
  const T1=5.6,T2=15.4,larg=12.2,e0=CP[0],F1=lado(T1),F2=lado(T2),G1=lado(T1,-larg),G2=lado(T2,-larg);
  fita(forro,CP,-1,11,BE);reta(B.par,[lado(0),F1],-1,12.7,BR);reta(B.par,[G1,e0],-1,12.7,BE);reta(B.par,[F1,F2,G2,G1],-1,12,BE);tampa(B.reb,[...CP.filter((_,i)=>i%4==0),CP.at(-1),F1,G1],12.6,0x9b958b);tampa(B.reb,[F1,F2,G2,G1],12,0x9b958b);reta(B.par,[F1,G1],11.9,12.7,BR,{dentro:1});reta(B.par,[G1,F1],11.9,12.7,BR,{dentro:1});
  {const f=(t0,t1,Y,e,cor,R=0)=>{const s=new T.Shape();s.moveTo(t0,-1);s.lineTo(t1,-1);if(R){s.lineTo(t1,Y-R);s.absarc(t1-R,Y-R,R,0,PI/2)}else s.lineTo(t1,Y);s.lineTo(t0,Y);s.closePath();B.liso.geo(new T.ExtrudeGeometry(s,{depth:e,bevelEnabled:false,curveSegments:n2?10:5}),M4().makeBasis(Q.F,UP,Q.R).setPosition(Q.pt(-.2,0,0)),cor)};f(T1,16.9,12.35,.5,BE,1.5);f(9.9,10.8,12.2,.62,BR);f(-.02,.3,12.7,.28,BR);f(2.66,2.92,9.75,.28,BR);f(5.22,5.6,12.7,.3,BR)}
  // dois panos de vidro espelhado
  {const m=mV??=new T.MeshStandardMaterial({map:espelho(),roughness:.14,metalness:.55,envMapIntensity:1.1});const g=new Malha,q=(t0,t1,u0,u1)=>g.quad(Q.pt(.05,4.4,t0),Q.pt(.05,4.4,t1),Q.pt(.05,9.75,t1),Q.pt(.05,9.75,t0),Q.R,[u0,0,u1,1]);q(.32,2.66,0,.5);q(2.92,5.24,.5,1);const o=g.pronta(m,false);w0.at.add(o);for(const y of[4.4,9.75])B.liso.geo(cx(.1,.09,4.9),Q.m(.06,y,2.78),BR)}
  // trecho cinza embaixo, porta larga, janelas azuis
  fita(forro,em(-2.6,6.95),2.6,6.7,CZ,{f:.02});{const p=(m,x0,x1,y0,y1,cor,f)=>fita(m,em(x0,x1),y0,y1,cor,{f});p(forro,-2.6,.55,3.2,6.65,GR,.05);p(forro,-2.15,.5,3.2,6.5,0x2b2527,.09);if(n1)for(let y=3.9;y<6.5;y+=.62)p(B.liso,-2.15,.5,y,y+.03,0x15131a,.1);
    for(const[a,b]of[[-3.55,-2.6],[.34,1.34]]){p(B.liso,a-.05,b+.05,7.05,9.08,0x4b4f52,.03);p(B.liso,a,b,7.1,9.02,0x4c7f80,.05);if(n1)p(B.liso,b-.2,b-.17,7.7,8.6,0xd9dde0,.08)}p(forro,-2.35,-2.1,6.8,10.95,0xd2c2a8,.05)}
  // emblema na parede
  const art=new Malha;mA??=new T.MeshStandardMaterial({map:arte(n1),vertexColors:true,alphaTest:.45,roughness:.55,metalness:.15,side:T.DoubleSide});
  {const l=em(2.35,3.05),a=P(l[0][0],5.25,l[0][1]),b=P(l.at(-1)[0],5.25,l.at(-1)[1]),r=.46,K=Qd(a.clone().add(b).multiplyScalar(.5),Math.atan2(b.x-a.x,a.z-b.z));B.liso.geo(new T.CylinderGeometry(r,r,.1,n2?28:16).rotateZ(PI/2),K.m(.07,0),0xe9edf0);art.quad(K.pt(.13,-r,-r),K.pt(.13,-r,r),K.pt(.13,r,r),K.pt(.13,r,-r),K.R,[0,0,.375,.5])}
  // ---- marquise de zinco ondulado ----
  {const Z=[[-5.6,0],[4.35,0],[6.98,5.35],lado(.6,.02),[-5.9,8.6]],y0=10.9,y1=12.9,passo=n2?.2:n1?.3:.6,onda=(a,b)=>{const q=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(2,Math.round(q/passo)*2),nx=(b[1]-a[1])/q,nd=-(b[0]-a[0])/q;return Array.from({length:n+1},(_,i)=>{const t=i/n,e=i%2?.035:0;return[a[0]+(b[0]-a[0])*t+nx*e,a[1]+(b[1]-a[1])*t+nd*e]})};
    for(const[a,b]of[[Z[4],Z[0]],[Z[0],Z[1]],[Z[1],Z[2]]]){fita(B.liso,onda(a,b),y0,y1,0xe4e7ea);fita(B.liso,[a,b],y1-.05,y1+.05,0xb9bec2,{f:.05});fita(B.liso,[a,b],y0-.04,y0+.05,0xd2d5d7,{f:.05})}tampa(forro,Z,y0-.02,FO,-1);tampa(B.metal,Z,y1,0xc9cfd2);reta(B.liso,[Z[2],Z[3],Z[4]],12.6,y1,0xe4e7ea);
    // laje fina do meio, com refletores na borda
    const L=[[-5.95,-.05],[4.45,-.05],[7.05,5.6],[5,6.5],[-6.35,8.9]];laje(forro,L,6.6,6.85,0xe8e3d0,FO);for(const x of[-2.35,2.55]){B.liso.geo(cx(.12,.2,.3),h.m(.12,6.86,x),0x2b2c2e);B.liso.geo(cx(.02,.14,.24),h.m(.19,6.86,x),0xbfc6ca)}
    if(n2)for(const y of[6.59,10.87])for(const[x,d]of[[-3.6,2.2],[-.4,1.6],[-.4,2.9],[2.9,1.5]])forro.geo(cx(.26,.02,.26),h.m(-d,y,x),0xf8f7f2)}
  cil(B.liso,.2,.2,-.6,10.92,-4.95,.75,0xf3f2ef);cil(B.liso,.2,.2,3.2,10.92,1.95,.75,0xf3f2ef);
  // ---- sacada em curva ----
  const S=curva([[-2.62,4.9],[-2.68,2.6],[-2.66,1.2],[-2.4,.35],[-1.8,-.2],[-.9,-.5],[.2,-.52],[2,-.2],[4,.55],[6,1.95],[8.05,4],[9.2,6],[9.9,8],[10.15,9.95]],n2?52:n1?32:18),SI=S.map((p,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1]);return[p[0]-(b[1]-a[1])/q*.16,p[1]+(b[0]-a[0])/q*.16]}),y0=2.72,y1=4.35;
  fita(forro,S,y0,y1,SA);fita(forro,SI,3.2,y1,SA,{dentro:1});for(let i=1;i<S.length;i++){const q=([x,d])=>P(x,y1,d);B.liso.quad(q(S[i-1]),q(S[i]),q(SI[i]),q(SI[i-1]),UP,undefined,0xddd0bd)}tampa(forro,[...S,[6,8]],y0,0xe0d3c4,-1);tampa(B.par,[...S,[6,8]],3.2,0xb5afa6);
  // pilar grosso com capitel que abre na sacada
  {const x=4.1,d=1.75;cil(B.liso,.27,.27,-.6,2.2,x,d,0xf1f0ed);const p=[];for(let i=0;i<=7;i++){const t=i/7;p.push(new T.Vector2(.27+1.05*(1-Math.sqrt(1-t*t*.98)),2.05+.68*t))}forro.geo(new T.LatheGeometry(p,n2?28:n1?18:10),h.m(-d,0,x),0xe0d3c4)}
  // ---- muro cinza com as letras ----
  laje(forro,[[-3.05,1.2],[3.85,1.2],[3.85,4],[-3.05,6]],-1,2.75,CZ);laje(forro,[[-3.05,1.18],[-2.5,1.18],[-2.5,5.5],[-3.05,5.8]],-1,4.05,CZ);
  {const w=3.75,x0=-2.6,yb=1.3,q=(o,cor)=>art.quad(P(x0,yb,1.2-o),P(x0+w,yb,1.2-o),P(x0+w,yb+w*640/2048,1.2-o),P(x0,yb+w*640/2048,1.2-o),h.R,[0,1-640/1536,1,1],cor);for(const[o,k]of n2?[[.012,0x4a2a1c],[.024,0x5b3323],[.036,0x6d3e2a],[.05,0xb96f49]]:n1?[[.018,0x5b3323],[.045,0xb96f49]]:[[.03,0xb96f49]])q(o,k);const o=art.pronta(mA,false);w0.at.add(o)}
  // trilho com seis refletores pretos
  B.liso.geo(cx(.04,.04,1.75),h.m(-.35,2.66,-1.2),0x151517);for(let i=0;i<6;i++){const x=-1.98+i*.31;B.liso.geo(cx(.03,.09,.03),h.m(-.35,2.61,x),0x151517);B.liso.geo(new T.CylinderGeometry(.045,.055,.15,n1?8:5).rotateZ(-.7),h.m(-.38,2.52,x),0x151517)}
  // ---- grades de ripas: sob a sacada, na lateral que sobe a avenida e no portao ----
  const ripas=(k,a0,a1,y0,y1,cor,ps=.155,al=.1)=>{for(let y=y0+al/2;y<y1;y+=n1?ps:ps*2)B.liso.geo(cx(.035,n1?al:al*2,a1-a0),k.m(0,y,(a0+a1)/2),cor)},GG=0x8d8983,PO=0x6d6a68;
  {const a=[4.35,3.05],b=de(-47.7,17.3),A=P(a[0],0,a[1]),D=P(b[0],0,b[1]),W=A.distanceTo(D),k=Qd(A,Math.atan2(D.x-A.x,A.z-D.z)),g=chao(...b)-.1;B.par.geo(cx(.2,1.2,W),k.m(0,g-.35,W/2),0x6f6e72);ripas(k,0,W,g+.32,2.68,GG);for(const x of[.03,W/2,W-.05])B.liso.geo(cx(.09,2.7,.09),k.m(-.03,1.3,x),PO);if(n2)for(let i=0;i<9;i++)B.par.geo(cx(1.5,.16,.3),k.m(-1.4,2.1-i*.2,W*.35+i*.28),0xc9c3ba);// escada atras da grade
    const q=Qd(D,c.e.h+PI);for(let t=0,i=0;t<18.6;t+=2.33,i++){const g=chao(...(p=>[p.dot(h.F),-p.dot(h.R)])(q.pt(0,0,t+1.16).sub(M)));B.par.geo(cx(.22,1.3,2.33),q.m(0,g-.32,t+1.16),0x6f6e72);ripas(q,t+.1,t+2.23,g+.36,g+2.15,GG);B.liso.geo(cx(.16,2.9,.2),q.m(0,g+.9,t),PO)}
    // chao de cimento entre a grade e a parede
    for(let t=0;t<18;t+=3){const p=o=>q.pt(-o,0,t),z=o=>q.pt(-o,0,t+3),y=u=>chao(...(p=>[p.dot(h.F),-p.dot(h.R)])(u.clone().sub(M)))+yg-.02,v=[p(2.3),p(0),z(0),z(2.3)];for(const u of v)u.y=y(u);B.reb.quad(...v,UP,[0,0,.4,.5],0xb3aea6)}}
  {const W=3.55,k=Qd(P(-6.65,0,1.5),h.e.h),g=chao(-5,1.5);ripas(k,0,W,g+.1,3,0x9c978d,.13,.085);for(const x of[0,.06+W/2,W])B.liso.geo(cx(.07,3.05,.08),k.m(-.04,g+1.5,x),0x85817a);B.liso.geo(cx(.09,.09,W),k.m(0,3.03,W/2),0x85817a);B.par.geo(cx(.3,4,.3),k.m(-.05,1.2,-.2),0xcfcac0);
    const n=n2?15:n1?10:6;for(let i=0;i<n;i++)B.metal.geo(new T.TorusGeometry(.27,.012,3,n2?12:8).rotateY(i%2?.5:-.3),k.m(0,3.34,.15+(W-.3)*i/(n-1)),0x8d9092);B.metal.geo(cx(.015,.015,W),k.m(0,3.34,W/2),0x8d9092)}
  // ---- patio de pedra, calcada ate a grade, carros e o poste da esquina ----
  for(let s=262.5;s<297;s+=2.5){const X=w0.quadro(s),Y=w0.quadro(s+2.5),r=s>277,l0=u=>Wo(u)+(s>279?1.1:2.5),l1=r?31:17.4;B.pedraF.quad(X.pt(l0(s),.29),Y.pt(l0(s+2.5),.29),Y.pt(l1,.29),X.pt(l1,.29),UP,[s/3,l0(s)/3,(s+2.5)/3,l1/3])}
  const car=(k,x,d,ry)=>I[k].push(h.m(-d,chao(x,d)+.01,x,ry,1.05));car('picape',-4.1,-4.3,-PI/2-.22);car('hatch',-1.3,-3.9,-PI/2-.16);car('hatch',1.05,-3.8,-PI/2-.04);car('picape',4.2,-2.6,-PI/2-.02);I.moto.push(h.m(1.3,chao(2.6,-1.3),2.6,-PI/2-.5,1));
  {const x=5.5,d=-5.2,g=chao(x,d),k=Qd(P(x,g,d),c.e.h+PI);B.reb.geo(new T.CylinderGeometry(.13,.21,9.8,n1?12:8),k.m(0,4.8),0xbdb8ae);B.metal.geo(new T.CylinderGeometry(.045,.05,4.6,6),k.m(1.45,7.7).multiply(M4().makeRotationZ(-.72)),0xb9bdc0);B.liso.geo(cx(.7,.14,.3),k.m(3.05,9.45),0x4b4e52);I.obs.push([k.pt(0,0),.3])}
  w0.at.add(forro.pronta(mF));
  for(const[x,d,r]of[[-4.95,.75,.3],[4.1,1.75,.4],[-2.3,1.9,.9],[-.6,1.9,.9],[1.1,1.9,.9],[2.8,1.9,.9],[-6.2,2.2,.8],[6.2,3.6,.8]])I.obs.push([P(x,0,d),r])}
