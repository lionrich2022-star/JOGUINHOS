// Posto Cecilia (bandeira ALE), na esquina da Florips Crispim com a Rua Ver. Corinto Pereira de Castro, com as fotos tiradas por Wesley
import * as T from '../lib/three.js';
import {tela,tex} from './texturas.js';
import {Malha,sorteador} from './util.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),UP=V(0,1,0),PI=Math.PI,FT='"Saira Condensed",sans-serif';
const AZC=0x62a3c6,AZE=0x2b3767,VERM=0xd42a36,BR=0xf4f4f1,LAR=0xb9592c,CZ=0xa8a49e,PRE=0x17191c;
let mAv,mVi;
// ---- letreiros desenhados numa folha so (metros viram retangulos da folha) ----
const FO={posto:[0,0,1024,150],express:[0,160,512,130],totem:[1536,0,512,1024],amb:[0,300,512,96],placa:[540,160,256,256],loja:[0,410,512,120],banner:[1100,0,200,640],est:[0,680,1024,300]};
const uv=k=>{const[x,y,w,h]=FO[k],e=1.5;return[(x+e)/2048,1-(y+h-e)/1024,(x+w-e)/2048,1-(y+e)/1024]};
function folha(){const[c,g]=tela(2048,1024);g.textAlign='center';g.textBaseline='middle';
  const t=(s,x,y,h,k,m=480,p='800')=>{g.font=`${p} ${h}px ${FT}`;g.fillStyle=k;g.fillText(s,x,y,m)},b=(k,...r)=>{g.fillStyle=k;g.fillRect(...r)};
  b('#b9592c',0,0,1024,150);t('POSTO CECÍLIA',512,80,128,'#fff',980);
  b('#d3202c',0,160,512,130);t('ALE EXPRESS',256,228,96,'#fff',480,'italic 800');
  b('#f4f4f1',0,300,512,96);t('AMBULÂNCIA',256,350,84,'#b3195e',480);
  // proibido estacionar
  g.fillStyle='#fff';g.fillRect(540,160,256,256);g.fillStyle='#c8161d';g.beginPath();g.arc(668,288,126,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(668,288,98,0,7);g.fill();t('E',668,294,160,'#15171a');g.strokeStyle='#c8161d';g.lineWidth=22;for(const s of[-1,1]){g.beginPath();g.moveTo(668-70*s,218);g.lineTo(668+70*s,358);g.stroke()}
  b('#8d1a22',0,410,512,120);t('CONVENIÊNCIA',256,474,84,'#fff');
  // bandeirola
  b('#efeeea',1100,0,200,640);g.save();g.translate(1200,330);g.rotate(-PI/2);t('CONVENIÊNCIA',0,0,96,'#9a8f82',560);g.restore();
  // prateleiras da loja
  b('#211d1a',0,680,1024,300);const r=sorteador(77);for(let y=0;y<4;y++){for(let x=4;x<1000;){if(r()<.12){x+=14+r()*22;continue}const w=12+r()*26,h=16+r()*r()*40;b(['#7d3034','#8d7434','#3a566e','#94908a','#3f5f45','#7f5230','#57535c'][r()*7|0],x,748+y*74-h,w,h);x+=w+2}b('#7b776f',0,748+y*74,1024,7)}
  // totem: so os nomes, sem preco
  g.save();g.translate(1536,0);b('#c3c7ca',0,0,512,1024);b('#d3202c',22,20,468,250);t('ALE',256,104,170,'#fff',430,'italic 800');b('#fff',22,182,468,12);t('POSTO CECÍLIA',256,232,62,'#fff',440);
  b('#5b2a17',22,288,468,170);t('CONVENIÊNCIA',256,376,72,'#ffd27a',440);
  [['GASOLINA','#d3202c','#fff'],['ETANOL','#1f8a45','#fff'],['DIESEL','#f4f4f1','#22327a']].forEach(([n,f,k],i)=>{const y=476+i*157;b(f,22,y,468,145);t(n,256,y+77,100,k,440)});b('#d3202c',22,950,468,54);g.restore();
  return tex(c,{rep:false})}
function mats(){if(mAv)return;const a=folha();mAv=new T.MeshStandardMaterial({map:a,emissiveMap:a,emissive:0xffffff,emissiveIntensity:.12,roughness:.6,side:T.DoubleSide});
  mVi=new T.MeshStandardMaterial({color:0x1d2c38,transparent:true,opacity:.36,depthWrite:false,roughness:.05,metalness:.1,side:T.DoubleSide})}
// ---- letras grossas de verdade, inclinadas (altura 1) ----
const GEO={},LT={A:[1,[[0,0],[.33,1],[.69,1],[1,0],[.68,0],[.62,.22],[.36,.22],[.3,0]],[[.42,.42],[.5,.74],[.565,.42]]],L:[.76,[[0,0],[0,1],[.32,1],[.32,.26],[.74,.26],[.74,0]]],E:[.8,[[0,0],[0,1],[.78,1],[.78,.76],[.32,.76],[.32,.62],[.7,.62],[.7,.39],[.32,.39],[.32,.24],[.78,.24],[.78,0]]]};
const forma=L=>new T.Shape(L.map(([x,y])=>new T.Vector2(x+y*.3,y)));
const letraG=n=>GEO[n]??=(()=>{const[,p,o]=LT[n],s=forma(p);if(o)s.holes.push(new T.Path(o.map(([x,y])=>new T.Vector2(x+y*.3,y))));return new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false})})();
// ---- vao de janela em arco: contorno com largura w, reto ate h e arco de altura r ----
const arco=(w,h,r,n)=>{const p=[[-w/2,0],[w/2,0]];for(let i=0;i<=n;i++){const t=i/n*PI;p.push([Math.cos(t)*w/2,h+Math.sin(t)*r])}return p};
const pol=L=>new T.Shape(L.map(([x,y])=>new T.Vector2(x,y)));
export function postoCecilia(w0,B,I){mats();const f=w0.quadro(509),alto=w0.det>1,leve=w0.det<1,r=sorteador(4985),Av=new Malha,Vi=new Malha,L=B.liso,P=B.par,M=B.metal;
  const y0=f.P.y,gr=a=>w0.quadro(509+a).P.y-y0+.265,inc=(gr(4)-gr(-4))/8;// altura do chao em cada ponto e a inclinacao da ladeira
  // caixa: d = distancia do eixo da avenida (d0 perto, d1 longe), a = ao longo
  const cx=(m,d0,d1,h0,h1,a0,a1,c)=>m.geo(new T.BoxGeometry(d1-d0,h1-h0,a1-a0),f.m(-(d0+d1)/2,(h0+h1)/2,(a0+a1)/2),c);
  const cil=(m,ra,rb,h,d,y,a,c,n=12)=>m.geo(new T.CylinderGeometry(ra,rb,h,n),f.m(-d,y+h/2,a),c);
  // bases viradas para fora: av = de frente para a avenida, ru = de frente para a rua lateral, fu = para o fundo, de = para o lado de baixo
  const N={av:[f.F.clone(),f.R.clone()],ru:[f.R.clone(),f.F.clone().negate()],fu:[f.F.clone().negate(),f.R.clone().negate()],de:[f.R.clone().negate(),f.F.clone()]};
  const ba=(k,d,y,a,sx=1,sy=sx,sz=1)=>{const[U,n]=N[k];return new T.Matrix4().makeBasis(U.clone().multiplyScalar(sx),V(0,sy,0),n.clone().multiplyScalar(sz)).setPosition(f.pt(-d,y,a))};
  const pn=(m,k,d,y,a,w,h,u,c)=>{const[U,n]=N[k],O=f.pt(-d,y,a),p=(x,z)=>V(O.x+U.x*x,O.y+z,O.z+U.z*x);m.quad(p(-w/2,0),p(w/2,0),p(w/2,h),p(-w/2,h),n,u,c)};
  // ======== patio de bloquete, por cima da calcada, com guia rebaixada para as duas ruas ========
  {const S=[-11.9,-10.7,-8,-4,0,4,8,12.05],D=[11.3,12.15,15.2,21.3,27.4,33.2],h=(i,j)=>(i&&j)?.265:.065;for(let i=0;i<S.length-1;i++){const A=w0.quadro(509+S[i]),C=w0.quadro(509+S[i+1]);for(let j=0;j<D.length-1;j++)B.hexR.quad(A.pt(-D[j],h(i,j)),C.pt(-D[j],h(i+1,j)),C.pt(-D[j+1],h(i+1,j+1)),A.pt(-D[j+1],h(i,j+1)),UP,[.05,D[j]/15,.05+(S[i+1]-S[i])/11,D[j+1]/15],0xf0dcd2)}}
  // ilhota da esquina, com meio-fio e a placa de proibido estacionar
  {const a=-9.3,d=13.5,g=gr(a),el=(h,e,m,c)=>m.geo(new T.CylinderGeometry(1,1,h,alto?22:12),f.m(-d,g+h/2-.05,a,0,1.9*e,1,1*e),c);el(.2,1,B.reb,0xd8c9a4);el(.215,.9,B.reb,0x9a7f6c);cil(M,.045,.05,3,d+.4,g,a,0x4a4e52,8);pn(Av,'ru',d+.4,g+2.35,a-.06,.62,.62,uv('placa'));I.obs.push([f.pt(-d-.4,0,a),.3])}
  // ======== cobertura das bombas ========
  const D0=14.4,D1=30,A0=-8,A1=4,Y=4.9,H=1.05,dm=(D0+D1)/2,am=(A0+A1)/2;
  cx(L,D0+.12,D1-.12,Y+.04,Y+.16,A0+.12,A1-.12,0xdfe0df);cx(L,D0+.15,D1-.15,Y+H-.16,Y+H-.08,A0+.15,A1-.15,0x8d8f8e);
  if(!leve)for(let d=D0+2;d<D1;d+=3.9)for(const a of[A0+2.6,am,A1-2.6])cx(L,d-.35,d+.35,Y-.02,Y+.05,a-.35,a+.35,0xfbfbf5);
  // testeira: [face, meio, lado, comprimento]. t = pedacos [ate onde, cor], da esquerda para a direita de quem olha
  const test=(k,W,t,disco,ale)=>{const O=(x,y,z)=>{const lado=k=='av'||k=='fu'?[k=='av'?D0:D1,am+(k=='av'?x:-x)]:[dm+(k=='ru'?-x:x),k=='ru'?A0:A1];return ba(k,lado[0],y,lado[1]).multiply(new T.Matrix4().makeTranslation(0,0,z))};
    let x0=-W/2;for(const[x1,c]of t){L.geo(new T.BoxGeometry(x1-x0,H,.16),O((x0+x1)/2,Y+H/2,-.08),c);if(alto)for(let x=x0+1.25;x<x1-.3;x+=1.25)L.geo(new T.BoxGeometry(.018,H-.02,.01),O(x,Y+H/2,.004),c==VERM?0xb4202b:c==AZC?0x4f8fb3:0x222c56);x0=x1}
    const fil=(a,b)=>L.geo(new T.BoxGeometry(b-a,.15,.03),O((a+b)/2,Y+.27,.012),BR);// filete branco, cortado nas letras
    if(disco==null){fil(-W/2,W/2);return}
    const h=.58,w=(LT.A[0]+LT.L[0]+LT.E[0]+.2)*h,e=ale-.1,s=ale+w+.12;fil(-W/2,e);if(s<W/2)fil(s,W/2);let x=ale;for(const n of'ALE'){L.geo(letraG(n),O(x,Y+.22,.02).scale(V(h,h,1)),0xffffff);x+=(LT[n][0]+.08)*h}
    const n=alto?36:18;L.geo(new T.CylinderGeometry(1,1,1,n).rotateX(PI/2),O(disco,Y+.5,.1).scale(V(.92,.7,.24)),0x1a2458);L.geo(new T.CylinderGeometry(1,1,1,n).rotateX(PI/2),O(disco,Y+.5,.13).scale(V(.85,.635,.24)),0x2b3f92);L.geo(letraG('A'),O(disco-.62,Y+.02,.24).scale(V(.98,.96,.7)),0xffffff)};
  test('ru',D1-D0,[[.9,AZC],[7.8,VERM]],3.05,4.75);test('av',A1-A0,[[1.1,AZE],[6,VERM]],2.35,3.55);test('de',D1-D0,[[-.9,VERM],[7.8,AZE]],-6.4,-4.8);test('fu',A1-A0,[[6,AZC]]);
  // pilares, com extintor e plaquinha
  for(const d of[18.2,26.2])for(const a of[-5.4,1.4]){const g=gr(a);cx(P,d-.24,d+.24,g-.2,Y+.05,a-.27,a+.27,CZ);I.obs.push([f.pt(-d,0,a),.5]);
    if(!leve){cx(L,d-.29,d+.29,g+1.55,g+1.95,a-.31,a+.31,0xf1f1ee);cil(L,.075,.075,.5,d-.1,g+.75,a-.38,0xc3161c,10);cil(L,.03,.05,.1,d-.1,g+1.25,a-.38,PRE,8)}}
  // ilhas das bombas: acompanham a ladeira
  const incl=(d,y,a)=>{const m=f.m(-d,y,a);m.elements[9]=-inc;return m};
  for(const d of[18.2,26.2]){const g=gr(-2);B.reb.geo(new T.BoxGeometry(1.25,.22,9.6),incl(d,g+.06,-2),0xc9c6bd);L.geo(new T.BoxGeometry(1.29,.09,9.64),incl(d,g+.05,-2),0xd9a92a);
    for(const a of[-3.7,-.4]){const y=gr(a)+.16;bomba(d,y,a);I.obs.push([f.pt(-d,0,a),.85])}
    if(!leve){for(const[a,c]of[[-6.3,0x2a62ad],[2.4,0x2a62ad]]){const y=gr(a)+.15;cil(L,.27,.22,.78,d,y,a,c,14);cil(L,.29,.29,.07,d,y+.78,a,0x1f4c8a,14)}
      const y=gr(-2.05)+.16;cx(L,d-.3,d+.3,y,y+.95,-2.5,-1.6,0xe9e9e4);cx(L,d-.32,d+.32,y+.62,y+.8,-2.52,-1.58,0xc8202c);for(const[x,z,c]of[[-.3,1,0xe0862a],[.05,1.05,0xe9e9e4],[.32,1,0x2a62ad]])cil(L,.13,.13,.36,d+x,gr(2)+.15,1+z,c,10)}}
  function bomba(d,y,a){// corpo claro, faixa azul e vermelha, visor escuro e quatro bicos
    cx(L,d-.32,d+.32,y,y+1.02,a-.55,a+.55,0xd5d8da);cx(L,d-.33,d+.33,y+.12,y+.4,a-.56,a+.56,AZE);cx(L,d-.335,d+.335,y+.4,y+.47,a-.565,a+.565,VERM);cx(L,d-.24,d+.24,y+1.02,y+1.72,a-.5,a+.5,0xeceeee);cx(L,d-.27,d+.27,y+1.72,y+2.02,a-.6,a+.6,VERM);
    for(const q of[-1,1]){const D=d+q*.25;cx(L,D-.02,D+.02,y+1.16,y+1.6,a-.36,a+.36,PRE);if(leve)continue;cx(L,D-.025,D+.025,y+1.4,y+1.54,a-.28,a+.28,0x8fa79a);for(const z of[-.42,.42]){const X=d+q*.36;cx(L,X-.05,X+.05,y+.62,y+.95,a+z-.06,a+z+.06,PRE);if(alto){const c=new T.CatmullRomCurve3([f.pt(-X,y+.66,a+z),f.pt(-(d+q*.62),y+.22,a+z*1.15),f.pt(-(d+q*.55),y+.5,a+z*1.5),f.pt(-(d+q*.2),y+1.75,a+z*1.3)]);L.geo(new T.TubeGeometry(c,9,.022,5),new T.Matrix4(),PRE)}}}
    if(!leve)for(const z of[-1,1])pn(L,z>0?'de':'ru',d,y+1.1,a+z*.505,.34,.5,undefined,0x23262b)}
  // ======== predio de dois andares no fundo ========
  const E0=-10.4,E1=10.6,W=E1-E0,em=(E0+E1)/2,FR=34.4,FU=41,B0=.62;// B0 = piso da loja
  const parede=(k,d,a,w,h0,h1,c,m=P)=>pn(m,k,d,h0,a,w,h1-h0,[0,0,w/9,(h1-h0)/9],c);
  cx(P,FR,FU,3.3,7.7,E0,E1,BR);cx(P,35.4,FU,-1.6,3.3,-2.4,E1,0xf0f0ec);cx(P,38,FU,-1.6,3.3,E0,-2.4,0xd8d6cf);cx(P,35.2,FU,-1.6,3.3,E0,E0+.3,BR);cx(P,35.2,38,-1.6,3.3,-2.6,-2.3,BR);
  cx(B.reb,33.1,38.1,-1.7,B0,E0,E1,0xb7b0a6);cx(L,33.07,33.1,B0-.14,B0,E0,E1,0xb5402a);
  // degraus na ponta mais baixa do terreno
  for(let i=0;i<3;i++)cx(B.reb,32.2+i*.3,33.1,-1,B0-.2*(3-i),6.2,8.6,0xc2bcb1);
  // platibanda saliente com as misulas, e o arremate
  cx(P,FR-.55,FR+.1,6.75,8.15,E0-.12,E1,0xfafaf7);cx(P,FR-.55,FU,7.9,8.15,E0-.12,E0+.15,0xfafaf7);cx(P,FU-.2,FU,7.6,8.15,E0,E1,0xfafaf7);cx(B.reb,FR,FU,7.68,7.74,E0+.1,E1,0x9b978f);if(!leve)for(let i=0;i<=7;i++){const a=E0+.5+i*(W-1)/7;cx(P,FR-.42,FR,6.5,6.76,a-.12,a+.12,0xefefeb)}
  // telhado escuro de estrutura metalica, sobre pilaretes
  {const y=9.35,x0=FR-1.5,x1=FU+.4,k=.1,pt=(d,a,h=0)=>f.pt(-d,y+(d-x0)*k*-1+h,a),n=UP;const a0=E0-.5,a1=E1+.9;L.quad(pt(x0,a0,.06),pt(x0,a1,.06),pt(x1,a1,.06),pt(x1,a0,.06),n,undefined,0x4c4e50);L.quad(pt(x0,a0),pt(x0,a1),pt(x1,a1),pt(x1,a0),UP.clone().negate(),undefined,0x24262b);
    const viga=(d0,d1,a,h,e,c)=>{const g=new T.BoxGeometry(d1-d0,h,e),m=f.m(-(d0+d1)/2,y-((d0+d1)/2-x0)*k-h/2,a);m.elements[1]=k;L.geo(g,m,c)};for(let i=0;i<=(leve?4:8);i++)viga(x0,x1,a0+.1+i*(a1-a0-.2)/(leve?4:8),.24,.07,0x1d1f23);for(let d=x0;d<=x1;d+=leve?2.6:1.3)cx(L,d-.04,d+.04,y-(d-x0)*k-.11,y-(d-x0)*k-.01,a0,a1,0x2f3237);cx(L,x0-.04,x0+.02,y-.06,y+.1,a0,a1,0x3b3e43);
    for(let i=0;i<=5;i++){const a=E0+.3+i*(W-.6)/5;for(const d of[FR-.3,FU-.2])cx(L,d-.05,d+.05,8.1,y-(d-x0)*k-.1,a-.05,a+.05,0x26282c)}}
  // janelas em arco, com moldura e pinazios
  const janArco=a=>{const w=1.42,h=.95,q=.56,n=alto?14:8,y=4.75;const g=new T.ShapeGeometry(pol(arco(w,h,q,n))),m=ba('av',FR-.012,y,a);L.geo(g,m,0x1f2226);const s=pol(arco(w+.16,h,q+.08,n).map(([x,z])=>[x,z?z:-.08]));s.holes.push(new T.Path(arco(w,h,q,n).map(([x,z])=>new T.Vector2(x,z))));L.geo(new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false}),m,0xe9e9e6);
    const bar=(x,z,l,t,c=0xd9dad8)=>L.geo(new T.BoxGeometry(.035,l,.035),ba('av',FR-.03,y+z,a+x).multiply(new T.Matrix4().makeRotationZ(t)),c);bar(0,h,w,PI/2);for(const x of leve?[0]:[-.47,-.235,0,.235,.47])bar(x,h/2,h,0);if(!leve)for(const t of[-1,-.5,0,.5,1]){const l=.5+.17*Math.abs(Math.sin(t));bar(-Math.sin(t)*l/2,h+Math.cos(t)*l/2,l,t)}
    cx(P,FR-.12,FR,y-.17,y-.08,a-.85,a+.85,0xe4e3de)};
  for(let i=0;i<5;i++)janArco(-9+i*2.45);
  const janR=(a,y,w,h)=>{pn(L,'av',FR-.012,y,a,w,h,undefined,0x1f2226);for(const[x,z,p,q]of[[0,-.05,w+.12,.07],[0,h-.02,w+.12,.07],[-w/2,h/2-.02,.06,h],[w/2,h/2-.02,.06,h],[0,h/2,.04,h]])cx(L,FR-.06,FR,y+z-(q==h?h/2:0),y+z+(q==h?h/2:q),a+x-p/2,a+x+p/2,0xe4e4e0)};
  for(const a of[3.4,5.7,8,10])janR(a,4.95,a>9?.6:1.05,1.05);
  const arc=(a,y)=>{cx(L,FR-.36,FR,y,y+.55,a-.4,a+.4,0xeceae2);L.geo(new T.CylinderGeometry(.21,.21,.02,14).rotateX(PI/2),ba('av',FR-.37,y+.28,a-.1),0x4a4d50);if(alto)for(let i=0;i<4;i++)cx(L,FR-.372,FR-.36,y+.1+i*.11,y+.14+i*.11,a+.18,a+.35,0xb9b8b2)};
  for(const a of[-2.8,-.4,4.55,6.85])arc(a,4.38);
  // faixa laranja com o nome: marquise saliente
  cx(L,33.5,35.5,3.3,4.3,E0-.1,E1+.1,LAR);cx(L,33.46,33.5,3.42,3.58,E0-.12,E1+.12,BR);cx(L,33.5,35.5,3.42,3.58,E0-.13,E0-.09,BR);cx(L,33.47,35.5,4.3,4.36,E0-.12,E1+.12,0xa9a49c);cx(L,33.55,38,3.24,3.32,E0,E1,0xdadad4);
  pn(Av,'av',33.44,3.62,-4.2,4.3,.62,uv('posto'));cx(L,33.3,33.5,3.18,4.2,8.6,10.75,VERM);pn(Av,'av',33.28,3.42,9.67,2.1,.54,uv('express'));
  if(alto)for(let a=E0+1.7;a<E1;a+=1.7)cx(L,33.492,33.5,3.6,4.28,a-.01,a+.01,0x964420);
  // terreo: loja de conveniencia com vidro e prateleiras
  cx(L,35.3,37.9,3.18,3.24,E0+.3,-2.6,0xe9e8e2);pn(Av,'av',37.97,B0,-6.35,7.4,2.5,uv('est'));if(!leve){cx(L,36.4,37,B0,B0+1.05,-8.8,-5.6,0x7c5a3c);cx(L,36.36,37.04,B0+1.05,B0+1.12,-8.85,-5.55,0xdcd6ca);for(const a of[-4.6,-3.4]){cx(L,36.9,37.6,B0,B0+2,a-.45,a+.45,0xcfd4d6);cx(L,36.88,36.9,B0+.2,B0+1.9,a-.38,a+.38,0x2a5a86)}}
  pn(Vi,'av',35.3,B0+.05,-6.35,7.45,2.5);for(const a of[-10.05,-8.4,-6.9,-5.5,-4.1,-2.65])cx(L,35.24,35.36,B0,3.24,a-.035,a+.035,0xc9ccce);cx(L,35.24,35.36,B0+2.05,B0+2.12,-10.1,-2.6,0xc9ccce);cx(L,35.24,35.36,B0,B0+.09,-10.1,-2.6,0x5a5d60);pn(Av,'av',35.2,B0+2.15,-6.2,1.5,.35,uv('loja'));
  // portas pantograficas escuras, parede azulada com relogio, porta e janela
  const vao=(a,w,h,c)=>{pn(L,'av',35.385,B0,a,w,h,undefined,c);for(const x of[-w/2,w/2])cx(L,35.33,35.4,B0,B0+h+.06,a+x-.05,a+x+.05,0xd7d7d2);cx(L,35.33,35.4,B0+h,B0+h+.08,a-w/2,a+w/2,0xd7d7d2)};
  vao(-.1,4,2.3,0x141417);if(!leve)for(let x=-1.85;x<1.9;x+=alto?.2:.4)cx(L,35.32,35.36,B0,B0+2.28,-.1+x-.025,-.1+x+.025,0x3a2224);cx(L,35.3,35.38,B0+2.4,B0+2.6,-.9,.7,0x7a2027);
  pn(P,'av',35.385,B0,3.65,3,2.65,[0,0,.3,.3],0x9cc9cf);L.geo(new T.CylinderGeometry(.27,.27,.06,alto?22:12).rotateX(PI/2),ba('av',35.35,B0+2.2,2.8),PRE);L.geo(new T.CylinderGeometry(.22,.22,.07,alto?22:12).rotateX(PI/2),ba('av',35.35,B0+2.2,2.8),0xf2f2ee);vao(4.1,1.5,1.9,0x23303a);vao(6.7,1.7,2.35,0x2b3238);pn(L,'av',35.38,B0+.1,6.3,.8,2.1,undefined,0xb9c3c8);vao(9.2,1.3,1.3,0x1d2329);cx(P,35.34,35.42,-1,B0+.75,8.5,9.9,0xf0f0ec);
  for(const a of[5.45,7.9])cx(P,35.2,35.4,B0,3.3,a-.14,a+.14,a<6?0x7d3a33:0xe2e1dc);
  // lado da rua lateral: parede lisa branca com antena e caixa de luz
  if(!leve){cx(P,FR,FU,3.28,3.4,E0-.05,E0,0xdcdcd7);cx(L,36.2,36.9,1.7,2.6,E0-.22,E0,0xb7bbbd);L.geo(new T.CylinderGeometry(.46,.16,.13,alto?18:10).rotateX(1.15),f.m(-35.3,5.2,E0-.5),0xb6babc);cx(M,35.25,35.35,4.6,4.7,E0-.45,E0,0x7d8286)}
  // vasos, bandeirola e cones na frente da loja
  for(const[a,d,e]of[[-9.6,32.2,1],[-7.9,32.5,.8],[-3.2,32.3,1.15],[-2,32.5,.75],[1.9,32.4,.9]]){const g=gr(a);cil(L,.27*e,.19*e,.46*e,d,g,a,0xa8482c,12);cil(L,.3*e,.3*e,.07*e,d,g+.44*e,a,0xb5583a,12);I.ar.push(f.m(-d,g+.44*e,a,r()*6,.75*e));if(!leve)I.cap.push(f.m(-d,g+.4*e,a,r()*6,.55*e))}
  {const a=-5.6,d=31.6,g=gr(a);cil(M,.02,.025,3.1,d,g,a,0x8b9094,6);cil(B.reb,.24,.27,.1,d,g,a,0x4a4d50,10);const n=9,U=uv('banner'),[Ux]=N.ru,p=(t,x)=>f.pt(-d+x,g+.45+t*2.6,a);for(let i=0;i<n;i++){const t=i/n,e=(i+1)/n,w=t=>.12+.62*Math.pow(Math.sin(Math.min(1,.18+t*.86)*PI*.93),.7),vv=t=>U[1]+(U[3]-U[1])*t;Av.quad(p(t,.02),p(t,w(t)),p(e,w(e)),p(e,.02),N.ru[1],[U[0],vv(t),U[2],vv(e)])}}
  const cone=(d,a)=>{const g=gr(a);cx(L,d-.19,d+.19,g,g+.04,a-.19,a+.19,0xd9481a);cil(L,.03,.14,.66,d,g+.03,a,0xf0561c,leve?7:12);cil(L,.068,.1,.18,d,g+.3,a,BR,leve?7:12)};
  for(const[d,a]of[[31.4,-7],[15,-5.4],[29.6,-8.6],[22.4,5.4],[20.6,5.6],[17.4,8.6]])cone(d,a);
  if(!leve)for(const a of[-8.8,-8.2]){const g=gr(a);cx(L,30.6,31,g,g+.75,a-.2,a+.2,0xd2181f);cx(L,30.58,31.02,g+.3,g+.42,a-.21,a+.21,BR)}
  // ======== divisa com o vizinho: parede branca alta, barra cinza, porta e muro baixo ate a calcada ========
  const X=12.05,g1=gr(X);cx(P,24.6,FU,-1.8,6,X-.12,X+.3,BR);cx(P,24.6,34.3,-1.8,g1+2.55,X-.17,X-.1,0xb4b7b8);cx(P,21.4,24.6,-1.8,g1+3.1,X-.35,X+.3,0xaeb2b3);cx(P,15.6,21.4,-1.8,g1+1.75,X-.1,X+.25,0xf4f3ea);cx(B.reb,15.55,21.4,g1+1.75,g1+1.82,X-.14,X+.29,0xc9c6ba);cx(P,33.2,FU,-1.8,3.3,E1,X,0xe9e9e4);
  pn(L,'ru',22.8,g1,X-.36,1.5,2.35,undefined,0x1b1e21);cx(L,22.7,22.9,g1+2.65,g1+2.8,X-.45,X-.35,PRE);
  pn(L,'ru',29.6,g1+1.9,X-.18,1.4,1.5,undefined,0x2a2f34);for(const[d0,d1,h0,h1]of[[28.8,30.4,3.4,3.5],[28.8,30.4,1.8,1.9],[28.8,28.9,1.9,3.4],[30.3,30.4,1.9,3.4],[29.55,29.65,1.9,3.4]])cx(L,d0,d1,g1+h0,g1+h1,X-.23,X-.15,0xe4e4df);cx(L,29,29.9,g1+1.95,g1+2.4,X-.42,X-.16,0xe6e4da);
  if(!leve)for(const d of[26.4,24.2]){cx(L,d-.04,d+.04,g1+2.6,g1+4.1,X-.3,X-.22,0x3a3e42);cx(L,d-.17,d+.17,g1+4.05,g1+4.25,X-.5,X-.25,0x2d3033)}
  // palmeiras pequenas: a grande, com o tronco enterrado
  for(const[d,a]of[[28.9,9.6],[25.6,9.9]]){const g=gr(a);I.pal.push(f.m(-d,g-2.75,a,r()*6,.74));cil(B.reb,.55,.6,.2,d,g-.04,a,0xbdb6a8,14);if(!leve)for(let i=0;i<3;i++)I.cap.push(f.m(-d+Math.cos(i*2.1)*.3,g+.12,a+Math.sin(i*2.1)*.3,i,.5))}
  // totem de precos (so os nomes) e a placa oval vazia por cima
  {const a=9.7,d=14.7,g=gr(a);cx(L,d-.62,d+.62,g-.2,g+3.45,a-.14,a+.14,0xb9bec1);for(const k of['ru','de'])pn(Av,k,d,g+.3,a+(k=='ru'?-.15:.15),1.14,3.08,uv('totem'));cx(B.reb,d-.8,d+.8,g-.2,g+.14,a-.35,a+.35,0xbab5aa);cil(M,.05,.05,1.6,d-.35,g+3.3,a,0x9aa0a4,8);
    const ov=(e,z,c)=>L.geo(new T.CylinderGeometry(1,1,z,alto?28:14).rotateX(PI/2),ba('ru',d,g+4.15,a).scale(V(.98*e,.5*e,1)),c);ov(1,.12,0x9ba1a5);ov(.93,.14,0x2b3f92);for(const k of['ru','de'])L.geo(letraG('A'),ba(k,d,g+3.72,a+(k=='ru'?-.07:.07)).multiply(new T.Matrix4().makeTranslation(-.5,0,0)).scale(V(.78,.78,.25)),0xffffff);I.obs.push([f.pt(-d,0,a),.8])}
  // ======== carros e gente ========
  const v=(k,d,a,ry)=>I[k].push(f.m(-d,gr(a),a,ry,1.05));v('picape',18.6,-7.9,1.57);v('hatch',23.6,-4.6,1.35);v('picape',31.2,6.2,.06);if(!leve)v('hatch',19.4,8.6,.1);
  I.gente2.push(f.m(-24.6,gr(-1.6),-1.6,2.4,1));I.gente3.push(f.m(-16.9,gr(9.8),9.8,.6,1));I.moto.push(f.m(-14.3,gr(8.2),8.2,1.2,1));
  ambulancia(22.4,8.1);
  // van branca e rosa, parada de costas para a esquina
  function ambulancia(d,a){const g=gr(a),C=(m,x,y,z,w,h,c,l)=>L.geo(new T.BoxGeometry(w,h,c),f.m(-d,g,a).multiply(new T.Matrix4().makeTranslation(x,y,z)),l),afina=q=>{const p=q.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>1.2)p.setX(i,p.getX(i)*(1-.13*(y-1.2)))}q.computeVertexNormals();return q},perfil=(L0,c)=>{const e=.06;L.geo(afina(new T.ExtrudeGeometry(pol(L0),{depth:1.86,bevelEnabled:!leve,bevelSize:e,bevelThickness:e,bevelSegments:2}).translate(0,0,-.93).rotateY(PI/2)),f.m(-d,g,a),c)};
    // no molde: x do contorno vira -z, isto e, para a frente de quem desce
    perfil([[-2.5,.42],[2.35,.42],[2.5,.8],[2.42,1.12],[1.75,1.28],[-2.5,1.28]],0xd42a80);perfil([[-2.5,1.3],[1.72,1.3],[1.05,2.2],[.7,2.42],[-2.4,2.42]],0xf3f3f1);
    C(L,0,1.72,2.505,1.5,.72,.03,0xf6f6f3);for(const s of[-1,1]){C(L,s*.36,1.72,2.53,.62,.62,.03,0x9fd6c4);C(L,s*.36,1.72,2.55,.3,.08,.02,0xb3195e);C(L,s*.36,1.72,2.55,.08,.3,.02,0xb3195e);C(L,s*.9,1.0,2.52,.12,.42,.05,0xb01218);C(L,s*.945,1.75,.1,.03,.55,2.4,0x26303a);for(const z of[-1.55,1.5]){L.geo(new T.CylinderGeometry(.35,.35,.24,leve?10:18).rotateZ(PI/2),f.m(-d,g,a).multiply(new T.Matrix4().makeTranslation(s*.86,.35,z)),0x141517);L.geo(new T.CylinderGeometry(.19,.19,.26,12).rotateZ(PI/2),f.m(-d,g,a).multiply(new T.Matrix4().makeTranslation(s*.86,.35,z)),0xb9bdc0)}}
    C(L,0,.5,2.56,1.9,.2,.1,0x26282b);C(L,0,.5,-2.5,1.9,.24,.12,0x26282b);C(L,0,2.52,-.6,1.1,.12,.25,0xc3161c);C(L,0,1.72,-1.42,1.5,.02,.02,0x222222);pn(Av,'ru',d,g+2.12,a-2.56,1.2,.22,uv('amb'));for(const x of[-1.5,0,1.5])I.obs.push([f.pt(-d,0,a+x),1])}
  // o predio e os muros barram o passeio
  for(let a=E0;a<=E1;a+=1.6)I.obs.push([f.pt(-34,0,a),1]);for(let d=16.2;d<34;d+=1.4)I.obs.push([f.pt(-d,0,X),.7]);
  const av=Av.pronta(mAv,false),vi=Vi.pronta(mVi,false);if(av)w0.at.add(av);if(vi){vi.renderOrder=3;vi.receiveShadow=false;w0.at.add(vi)}}
