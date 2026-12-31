// Fundo do Mercado Municipal: paredao com frestas, portao, mini shopping, canteiros, barraca e caminhao, com as fotos de Wesley (100408 a 100419)
import * as T from '../lib/three.js';
import {tela,tex} from './texturas.js';
import {Malha,mix} from './util.js';
const FT='"Saira Condensed",sans-serif',SS='Arial,Helvetica,sans-serif',PI=Math.PI,RG={};let M=null;
function mats(){if(M)return M;const[c,g]=tela(1024),q=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)},t=(s,x,y,h,k,m,f=FT,p=800,al='center')=>{g.font=`${p} ${h}px ${f}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=k;g.fillText(s,x,y,m)};
  const rg=(n,x,y,w,h)=>RG[n]=[(x+1)/1024,1-(y+h-1)/1024,(x+w-1)/1024,1-(y+1)/1024];
  q(0,0,1024,1024,'#fff');rg('b',4,980,30,30);
  // placa de direcao
  rg('dir',0,0,640,440);q(0,0,640,440,'#f2f4f2');q(8,8,624,136,'#1f4fa8');q(8,150,624,282,'#0f7a55');t('Rodoviária',300,78,84,'#fff',380,SS,700);t('Centro',330,206,78,'#fff',300,SS,700);t('Montes Claros',270,302,74,'#fff',430,SS,700);t('Taiobeiras',300,384,74,'#fff',380,SS,700);
  const seta=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#fff';g.beginPath();[[-34,-9],[8,-9],[8,-28],[40,0],[8,28],[8,9],[-34,9]].forEach(([u,v],i)=>g[i?'lineTo':'moveTo'](u,v));g.fill();g.restore()};seta(568,78,0);seta(80,206,2.3);seta(568,342,0);
  // barraca, caixa eletronico e bilhetes
  rg('aqui',0,450,512,110);q(0,450,512,110,'#24408f');t('AQUI TEM',256,508,92,'#f4f6fb',400,SS,700);
  rg('b24',660,0,96,760);q(660,0,96,760,'#c8342c');g.save();g.translate(708,380);g.rotate(-PI/2);t('Banco24Horas',0,4,82,'#fff',640,SS,700);g.restore();
  rg('fai',0,570,512,150);q(0,570,512,150,'#f3c81f');q(0,570,512,14,'#c5202a');t('PRÊMIOS TODA SEMANA',256,628,62,'#c5202a',480);t('BILHETES AQUI',256,686,46,'#1d2f7a',400);
  rg('foto',0,730,512,230);q(0,730,512,230,'#1c2a5e');for(let i=0;i<12;i++){q(14+(i%6)*82,744+(i/6|0)*106,72,92,['#d9d2c0','#e8b23a','#c5402f','#3f8f5a'][i*7%4]);q(20+(i%6)*82,760+(i/6|0)*106,60,10,'#2a2a30');q(20+(i%6)*82,784+(i/6|0)*106,44,8,'#5a5a62')}
  rg('esta',780,0,160,200);q(780,0,160,200,'#f4f4f0');g.strokeStyle='#c3161c';g.lineWidth=16;g.beginPath();g.arc(860,82,60,0,7);g.stroke();t('E',860,86,92,'#111',90,SS,700);t('ÁREA DE CARGA',860,176,24,'#222',150);
  return M=new T.MeshStandardMaterial({map:tex(c,{rep:false}),vertexColors:true,roughness:.72,side:T.DoubleSide})}
export function fundoMercado(w0,w,B,I,r,{lote,Qd,chaoEm}){
  let oy=0;const al=w0.det>1,lv=w0.det<1,f0=w.quadro(0),f={P:f0.P,R:f0.R,F:f0.F,e:f0.e,pt:(l,y,d)=>f0.pt(l,y+oy,d),m:(l,y,d,a,e)=>f0.m(l,y+oy,d,a,e)},X=new Malha,P=(l,y,d)=>f.pt(l,y,d),R=f.R.clone(),F=f.F.clone(),mR=R.clone().negate(),mF=F.clone().negate(),UP=new T.Vector3(0,1,0);
  // caixa em metros: l para a direita, d para a frente
  const b=(m,l0,l1,y0,y1,d0,d1,c)=>B[m].geo(new T.BoxGeometry(l1-l0,y1-y0,d1-d0),f.m((l0+l1)/2,(y0+y1)/2,(d0+d1)/2),c),cy=(m,r0,r1,h,l,y,d,c,n=10)=>B[m].geo(new T.CylinderGeometry(r0,r1,h,n),f.m(l,y,d),c);
  const tubo=(p,q,e,c,m='liso')=>{const A=P(...p),D=P(...q),v=D.clone().sub(A),L=v.length(),Q=new T.Quaternion().setFromUnitVectors(UP,v.multiplyScalar(1/L));B[m].geo(new T.CylinderGeometry(e,e,L,6),new T.Matrix4().compose(A.add(D).multiplyScalar(.5),Q,new T.Vector3(1,1,1)),c)};
  // o largo sobe de leve: cada peca assenta na altura do piso onde esta
  const alt=(l,d)=>{const p=f0.pt(l,0,d);return chaoEm(w0,p.x,p.z)-p.y+.035},Z=(l,d)=>{oy=alt(l,d)},PA=(l,y,d)=>f0.pt(l,y+alt(l,d),d);
  const livre=(l,d,g)=>{const p=P(l,0,d);return w0.p1.perto(p.x,p.z).d>g};
  // placa do atlas de frente para quem vem (n=-1) ou para quem sai (n=1)
  const pl=(k,l0,l1,y0,y1,d,n=-1,c=0xffffff)=>n<0?X.quad(P(l0,y0,d),P(l1,y0,d),P(l1,y1,d),P(l0,y1,d),mF,RG[k],c):X.quad(P(l1,y0,d),P(l0,y0,d),P(l0,y1,d),P(l1,y1,d),F,RG[k],c),lat=(k,l,y0,y1,d0,d1,n,c=0xffffff)=>n<0?X.quad(P(l,y0,d1),P(l,y0,d0),P(l,y1,d0),P(l,y1,d1),mR,RG[k],c):X.quad(P(l,y0,d0),P(l,y0,d1),P(l,y1,d1),P(l,y1,d0),R,RG[k],c);
  mats();
  // ---- paredao: placas bege com frestas de tijolo vazado ----
  const BG=[0xe0c0a8,0xdcbaa1,0xe4c6b0,0xd8b69d],D0=62,H=5.35;
  const paredao=(l0,l1)=>{b('reb',l0,l1,-1,.92,D0-.05,D0+.4,0xa39d96);b('tij',l0,l1,.9,H-.5,D0+.3,D0+.5,0x8a5a4a);b('par',l0,l1,H-.55,H-.04,D0+.02,D0+.5,0xd9b9a1);b('liso',l0,l1,H-.05,H+.04,D0-.02,D0+.6,0xc9cdd0);
    let l=l0,i=0;while(l<l1-.2){const s=Math.min(1.25+r()*1.75,l1-l),y=1.02+(r()<.3?r()*.16:0);b('par',l,l+s,y,H-.1,D0-.12,D0+.32,BG[i++%4]);l+=s;const e=.3+r()*.12;if(l<l1-.5){if(r()<.4)b('liso',l,l+e,3.4,4.6,D0+.22,D0+.29,0x2a333a);b('liso',l,l+e,1.0,1.14,D0+.05,D0+.3,0x3a2a26)}l+=e}};
  Z(14,60);paredao(-46,35.6);Z(94,60);paredao(88.2,107);
  // ---- portao do Mercado ----
  Z(41,60);{const MA=0xb6835c,a=35.6,z=46.4;b('par',a,a+1.7,-.3,H+.05,D0-.35,D0+.6,MA);b('par',z-1.7,z,-.3,H+.05,D0-.35,D0+.6,MA);b('par',a,z,4.35,H+.05,D0-.35,D0+.6,MA);b('liso',a,z,H+.05,H+.14,D0-.4,D0+.7,0xd9d6cf);
    for(let l=a+1.8;l<z-1.7;l+=al?.2:.4)b('liso',l,l+.045,3.25,4.35,D0,D0+.05,0xc4775f);b('liso',a+1.7,z-1.7,3.2,3.32,D0-.03,D0+.08,0xb5654e);
    // la dentro: corredor escuro com as bancas
    b('reb',a+1.7,z-1.7,-.2,.24,D0-.3,D0+14,0x8f8a83);b('liso',a+1.6,z-1.6,.2,4.4,D0+13.8,D0+14,0x211f1e);b('liso',a+1.5,a+1.7,.2,4.4,D0+.6,D0+14,0x2b2725);b('liso',z-1.7,z-1.5,.2,4.4,D0+.6,D0+14,0x2b2725);b('liso',a+1.6,z-1.6,4.35,4.45,D0+.6,D0+14,0x1b1a1a);
    if(!lv)for(const[l,q]of[[a+2.3,1],[z-3.4,-1]])for(let i=0;i<4;i++){const d=D0+2+i*2.7;b('mad',l,l+1.1,.24,1,d,d+1.9,0x8a6238);for(let k=0;k<6;k++)B.liso.geo(new T.SphereGeometry(.17,7,5),f.m(l+.2+(k%3)*.34,1.1,d+.4+(k/3|0)*.9),[0xe0452c,0xf0a020,0x5a9a35,0xe8cf3a][(i+k)%4])}
    for(let i=0;i<9;i++)b('liso',z-1.75-.02,z-1.72+.03,.25,3.1,D0-.4-i*.24,D0-.35-i*.24,0x9a4630);b('liso',z-1.78,z-1.68,2.9,3.05,D0-2.5,D0-.3,0x9a4630);b('liso',z-1.78,z-1.68,.4,.52,D0-2.5,D0-.3,0x9a4630);I.gente2.push(f.m(39,.24,D0+.8,2,1))}
  // ---- telhado em arco e caixa d'agua ----
  Z(14,60);
  {const n=al?14:8,l0=9,l1=60,c=D0+13,ra=12.6,ha=4.9,y0=H-.2,q=i=>{const a=PI*i/n;return[c-Math.cos(a)*ra,y0+Math.sin(a)*ha,a]};for(let i=0;i<n;i++){const[d,y,a]=q(i),[e,z,g]=q(i+1),t=(a+g)/2,N=F.clone().multiplyScalar(-Math.cos(t)*ha).addScaledVector(UP,Math.sin(t)*ra).normalize();
      for(let l=l0;l<l1-.1;l+=(l1-l0)/(al?17:6)){const e2=l+(l1-l0)/(al?17:6);B.liso.quad(P(l+.03,y,d),P(e2-.03,y,d),P(e2-.03,z,e),P(l+.03,z,e),N,undefined,(l/3|0)%2?0x9ba4aa:0xa5aeb4)}for(const[l,s]of[[l0,-1],[l1,1]]){const V=[P(l,y0,d),P(l,y0,e),P(l,z,e),P(l,y,d)];if(s>0)B.liso.quad(...V,R,undefined,0x8d969c);else B.liso.quad(V[1],V[0],V[3],V[2],mR,undefined,0x8d969c)}}
    cy('reb',1.5,1.5,2,44,y0+ha+.6,c+2,0xd6d2ca,20);cy('liso',1.62,1.62,.16,44,y0+ha+1.66,c+2,0xc9c5bd,20);tubo([42.6,y0+ha-.4,c],[42.6,y0+ha+3.6,c],.03,0x8b9196)}
  // ---- mini shopping, pregado no Mercado ----
  Z(68,44);const S0=48.6,S1=88.2,FR=45,HS=6.3,TE=[0xb8865f,0xb2805a,0xbd8c66],BS=0xd3c3b1;b('par',S0+.3,S1-.3,-1,HS-.35,FR+.35,D0+12,BS);b('reb',S0+.2,S1-.2,HS-.4,HS-.3,FR+.3,D0+12,0x9c958b);
  // cada trecho: numero = placa marrom; 'b' = recuo bege; 'a' = portal de topo redondo
  const face=(seq,a0,put)=>{let a=a0,i=0;for(const s of seq){const[t,n]=typeof s=='number'?['m',s]:s;put(t,a,a+n,i++);a+=n}return a};
  const larg=seq=>seq.reduce((s,q)=>s+(typeof q=='number'?q:q[1]),0),esc=(seq,W)=>{const k=W/larg(seq);return seq.map(q=>typeof q=='number'?q*k:[q[0],q[1]*k])};
  const frente=(t,a,z,i,x)=>{const g=(m,p,q,y0,y1,u,v,c)=>x==null?b(m,p,q,y0,y1,FR+u,FR+v,c):b(m,x<0?S0+u:S1-v,x<0?S0+v:S1-u,y0,y1,p,q,c);
    if(t=='m'){g('par',a+.06,z-.06,-.8,HS,-.02,.38,TE[i%3]);g('liso',a+.06,z-.06,HS,HS+.07,-.05,.42,0xe2ddd3);g('liso',a-.06,a+.06,0,HS-.1,.24,.36,0x2a1c17)}
    if(t=='b'){g('par',a,z,-.8,HS-.3,.3,.37,BS);g('liso',a,z,HS-.32,HS-.24,.24,.42,0xe2ddd3);const n=z-a>4?2:1;for(let k=0;k<n;k++){const c=mix(a,z,(k+.5)/n);g('liso',c-.75,c+.75,2.05,2.55,.24,.31,0x33383b);g('liso',c-.04,c+.04,2.05,2.55,.2,.31,0xcfd2d3)}}
    if(t=='a'){g('par',a,z,-.8,HS+.4,-.3,.4,0xd9cab9);const c=(a+z)/2,R0=(z-a)/2,cg=new T.CylinderGeometry(R0,R0,.7,al?28:14,1,false,0,PI);cg.rotateX(PI/2).rotateZ(PI/2);// meia lua em pe
      const[l,d,ry]=x==null?[c,FR+.05,0]:[x<0?S0+.05:S1-.05,c,PI/2];B.par.geo(new T.CylinderGeometry(R0,R0,.7,al?30:16).rotateX(PI/2),f.m(l,HS+.4-R0*.62,d,ry),0xd9cab9);g('liso',c-1.05,c+1.05,0,3.1,-.34,-.29,0x1d1a19);for(let k=0;k<7;k++)g('liso',c-1+k*.32,c-.96+k*.32,.1,3,-.4,-.35,0xb9b4ac)}};
  face(esc([2.6,1.3,2.4,['b',3.4],2.2,1.4,['a',3.4],1.2,2,1.1,2.4,['b',5],2.9,1.4,2.9,2.3],S1-S0),S0,(t,a,z,i)=>frente(t,a,z,i));
  face(esc([2.4,1.2,['b',3.2],2.2,1.2,['a',3.2],1.6,2],D0-FR),FR,(t,a,z,i)=>frente(t,a,z,i,-1));face(esc([1.9,1.3,1.6,['b',5],2.2,1.4,['a',3.4]],D0-FR),FR,(t,a,z,i)=>frente(t,a,z,i,1));
  b('liso',S1-1.1,S1-.05,.25,3.75,FR-.32,FR-.06,0xb52a24);pl('b24',S1-1.05,S1-.1,.35,3.7,FR-.335);lat('b24',S1-.03,.35,3.7,FR-.3,FR-.07,1);
  // cobertura das motos no lado
  Z(S1+3,52);{const l0=S1+.4,l1=S1+6.6;B.metal.geo(new T.BoxGeometry(l1-l0,.1,D0-FR-1),f.m((l0+l1)/2,3.75,(FR+D0)/2,0),0x7d848a);b('liso',l1-.05,l1+.05,3.45,3.85,FR+.5,D0-.5,0x5a6065);for(let d=FR+1;d<D0;d+=(D0-FR-2)/4){b('liso',l0+.9,l0+1.2,0,3.4,d-.15,d+.15,0x4a3128);tubo([l0+1,2.1,d],[l1-1.8,3.5,d],.05,0x4a3128);for(const y of[3.35,3.68])tubo([l0,y,d],[l1,y,d],.035,0x5b4638);if(al)for(let k=0;k<8;k++)tubo([l0+k*.77,k%2?3.68:3.35,d],[l0+(k+1)*.77,k%2?3.35:3.68,d],.022,0x5b4638)}
    for(let d=FR+1.4;d<D0-1;d+=1.02)if(r()<.85)I.moto.push(f.m(l0+2.9,.06,d,(r()-.5)*.3+1.57,1))}
  // ---- calcadas: junto ao paredao e a do shopping ----
  for(let l=-12;l<35.5;l+=2.8){Z(l+1.4,61);b('reb',l,Math.min(l+2.8,35.6),-.3,.2,60.4,D0,0xbab3a8)}for(let d=46;d<59;d+=2){Z(S0-3,d+1);b('reb',S0-6,S0,-.3,.19,d,d+2,0xb3aca1)}
  for(let l=S0-6;l<S1+.1;l+=3)for(let d=33;d<FR+1;d+=2)if(livre(l+1.5,d+1,12.4)&&livre(l+3,d,11.9)&&livre(l,d,11.9)){const c=(l+d)%2?0xb8b0a4:0xb1aa9f;B.reb.quad(PA(l,.21,d),PA(l+3,.21,d),PA(l+3,.21,d+2),PA(l,.21,d+2),UP,[l/6,d/6,l/6+.5,d/6+.33],c)}
  // ---- canteiros: contorno em [l,d], guia caiada em volta ----
  const ilha=(V,m,h=.24)=>{const n=V.length,cx=V.reduce((s,v)=>s+v[0],0)/n,cz=V.reduce((s,v)=>s+v[1],0)/n;for(let i=0;i<n;i++){const[a,c]=V[i],[e,g]=V[(i+1)%n],L=Math.hypot(e-a,g-c),dx=(e-a)/L,dz=(g-c)/L,ry=0;
      const A=PA(a,h,c),D=PA(e,h,g),C=PA(cx,h,cz),md=A.clone().add(D).multiplyScalar(.5);B[m].tri?B[m].tri(A,D,C,UP):B[m].quad(C,A,md,D,UP,undefined);
      const k=Math.ceil(L/1.1);for(let j=0;j<k;j++){const t0=j/k,t1=(j+1)/k-.012,o=.17,p=(t,s,y)=>PA(a+dx*L*t+dz*s,y,c+dz*L*t-dx*s),cc=(j*7+i*3)%5?0xe6e3da:0xc3bdb1,N=R.clone().multiplyScalar(dz).addScaledVector(F,-dx);
        for(const[u,v,y0,y1]of[[1,1,-.05,h+.05]]){B.reb.quad(p(t0,o,y0),p(t1,o,y0),p(t1,o,y1),p(t0,o,y1),N,[0,0,.2,.05],cc);B.reb.quad(p(t1,-o,y0),p(t0,-o,y0),p(t0,-o,y1),p(t1,-o,y1),N.clone().negate(),[0,0,.2,.05],cc);B.reb.quad(p(t0,o,y1),p(t1,o,y1),p(t1,-o,y1),p(t0,-o,y1),UP,[0,0,.2,.05],cc)}}}};
  const arv=(l,d,e,g=.24)=>{Z(l,d);I.oi.push(f.m(l,g,d,r()*6,e));cy('reb',.15*e+.03,.19*e+.03,1.05,l,g+.5,d,0xece9e1,10);b('reb',l-.6,l+.6,g,g+.1,d-.6,d+.6,0xd8d3c8)};
  const C1=[[-4,38.6],[4.6,38.2],[11,42.6],[17,48.4],[16.6,50.6],[14,51],[4,46]],C2=[[-5.2,22.4],[1,25.6],[7.6,30.4],[14,33],[21,34.4],[20,36.2],[-5,35.6]].map(([l,d])=>{while(!livre(l,d,11.4)&&d<36)d+=.3;return[l,d]});
  ilha(C1,'pedraF');ilha(C2,'hexR');arv(1.6,41.4,.95);arv(9,45,.8);
  // placa de direcao na ponta do canteiro
  Z(15,49);{const l=15.2,d=49.4;cy('metal',.09,.11,4.7,l,2.5,d,0xa9aeb2);tubo([l,4.8,d],[l-.5,5.5,d],.075,0xa9aeb2,'metal');tubo([l-.5,5.5,d],[l-1.6,5.75,d],.07,0xa9aeb2,'metal');b('metal',l-4.5,l-1.5,4.45,6.5,d-.03,d+.03,0x8f9599);pl('dir',l-4.5,l-1.5,4.45,6.5,d+.05,1);b('mad',l-.2,l+.5,.24,.7,d-.9,d-.4,0xb98a58);b('liso',l-.9,l-.4,.24,.66,d-.7,d-.2,0x2a4a7c)}
  // ---- barraca AQUI TEM, com mesas e cadeiras de plastico ----
  const barraca=(l,d,t,y,[c1,c2],ab=.45)=>{const p=[[1,0],[.62,.36],[.3,.78],[.06,1.3]],Q=(i,s,k)=>P(l+s*t*p[i][0],y+p[i][1]*t*.66,d+k*t*p[i][0]);for(const s of[-1,1])for(const k of[-1,1])b('liso',l+s*t-.04,l+s*t+.04,0,y,d+k*t-.04,d+k*t+.04,0xb9bdc0);
    for(let i=0;i<3;i++){X.quad(Q(i,-1,-1),Q(i,1,-1),Q(i+1,1,-1),Q(i+1,-1,-1),mF.clone().multiplyScalar(.75).add(UP).normalize(),RG.b,c1);X.quad(Q(i,1,1),Q(i,-1,1),Q(i+1,-1,1),Q(i+1,1,1),F.clone().multiplyScalar(.75).add(UP).normalize(),RG.b,c1);X.quad(Q(i,1,-1),Q(i,1,1),Q(i+1,1,1),Q(i+1,1,-1),R.clone().multiplyScalar(.75).add(UP).normalize(),RG.b,c2);X.quad(Q(i,-1,1),Q(i,-1,-1),Q(i+1,-1,-1),Q(i+1,-1,1),mR.clone().multiplyScalar(.75).add(UP).normalize(),RG.b,c2)}
    pl('b',l-t,l+t,y-ab,y,d-t,-1,c1);pl('b',l-t,l+t,y-ab,y,d+t,1,c1);lat('b',l-t,y-ab,y,d-t,d+t,-1,c2);lat('b',l+t,y-ab,y,d-t,d+t,1,c2)};
  Z(4,32.7);{const l=4,d=32.7,t=1.75,y=2.55;barraca(l,d,t,y,[0x24408f,0xb5271c],.6);pl('aqui',l-t,l+t,y-.6,y+.02,d-t-.03);pl('aqui',l-t,l+t,y-.6,y+.02,d+t+.03,1);lat('b',l+t,.3,y-.5,d-t,d+t,1,0xe0702a);b('liso',l-t+.2,l+t-.3,.24,1.15,d-t+.15,d-t+.6,0x1f3272);pl('foto',l-t+.2,l+t-.3,.3,1.14,d-t+.13);pl('fai',l-t+.1,l+t-.2,1.34,1.92,d-t+.02);b('liso',l-t+.1,l+t-.2,1.34,1.92,d-t+.03,d-t+.06,0xe9e6da);pl('foto',l-t+.2,l+t-.2,1,2,d+t-.1);pl('foto',l-t+.2,l+t-.2,.3,1.9,d+t-.02,1);I.gente1.push(f.m(l,.24,d+.5,PI,1))}
  arv(7.6,33.6,1.15,.22);
  const BR=0xf1f2f0,mesa=(l,d)=>{if(!livre(l,d,12.4))return;Z(l,d);b('liso',l-.4,l+.4,.92,.96,d-.4,d+.4,BR);for(const s of[-1,1])for(const k of[-1,1])b('liso',l+s*.33-.03,l+s*.33+.03,.24,.92,d+k*.33-.03,d+k*.33+.03,BR);
    for(let i=0;i<4;i++){if(r()<.15)continue;const a=i*PI/2+(r()-.5)*.5,q=Qd(P(l+Math.sin(a)*.82,0,d-Math.cos(a)*.82),f.e.h+a),bx=(x,y0,y1,z,sx,sz)=>B.liso.geo(new T.BoxGeometry(sx,y1-y0,sz),q.m(x,(y0+y1)/2,z),BR);bx(0,.64,.68,0,.44,.44);for(const s of[-.2,.2]){bx(s,.24,.88,.2,.035,.035);bx(s,.24,.64,-.2,.035,.035);bx(s,.86,.9,0,.05,.44);bx(s,.88,1.06,-.2,.035,.035)}bx(0,1,1.06,.2,.44,.03);for(let k=0;k<(al?5:2);k++)bx(al?-.16+k*.08:-.1+k*.2,.68,1.02,.2,.035,.02)}};
  if(!lv)for(const[l,d]of[[-2.6,28.4],[-.2,30.6],[-3,32.4],[.4,34],[11.2,34.4]])mesa(l,d);
  // ---- barracas de feira: pretas no paredao e so a armacao no shopping ----
  for(const[l,d,c]of[[-1.6,59,0x2b2d33],[1.9,59.2,0x54242a]]){Z(l,d);barraca(l,d,1.45,2.3,[c,c],.3);b('mad',l-1.2,l+1.2,.22,.95,d-1.1,d-.4,0x9a7a52);if(!lv)for(let i=0;i<10;i++)b('liso',l-1.1+i*.22,l-.94+i*.22,1,1.12+r()*.22,d-1,d-.5,[0xd9d9d6,0xc2475a,0x3b5b8c,0xe0b23c,0x222428][r()*5|0])}
  if(!lv)for(const[l,d]of[[S1-6.4,41.6],[S1-10.6,41.8],[S0+9,42]])if(livre(l,d-1.6,12.6)){Z(l,d);const t=1.5,k=0x5a3022;for(const s of[-1,1])for(const q of[-1,1]){tubo([l+s*t,.2,d+q*t],[l+s*t,2.25,d+q*t],.025,k);tubo([l+s*t,2.25,d+q*t],[l,2.75,d],.02,k)}for(const s of[-1,1]){tubo([l-t,2.25,d+s*t],[l+t,2.25,d+s*t],.02,k);tubo([l+s*t,2.25,d-t],[l+s*t,2.25,d+t],.02,k)}}
  // orelhao, banco, sacos e caixas no pe do poste
  Z(S0+4,42.5);{const l=S0+3.4,d=41.4;cy('liso',.05,.05,1.5,l,.95,d,0x8d9296);B.liso.geo(new T.SphereGeometry(.55,16,10,0,PI*2,0,PI*.72),f.m(l,1.9,d),0x1f8f7e);b('liso',l-.14,l+.14,1.35,1.75,d-.1,d+.1,0x2a3b6c);b('mad',S0+5.4,S0+7.4,.55,.62,43.6,44,0x7a4a2c);b('mad',S0+5.6,S0+5.7,.2,.55,43.65,43.95,0x5a3420);b('mad',S0+7.1,S0+7.2,.2,.55,43.65,43.95,0x5a3420)}
  {const l=S0+16,d=38.6;if(livre(l,d,12.2)){Z(l,d);cy('reb',.14,.2,9.4,l,4.7,d,0xb9b4a9,12);I.obs.push([P(l,0,d),.35]);tubo([l,7.4,d],[l-.9,9.2,d-1.6],.05,0x9aa0a5);b('mad',l-1.2,l+1.2,9,9.14,d-.07,d+.07,0x6b5240);for(let i=0;i<7;i++)B.liso.geo(new T.IcosahedronGeometry(.28+r()*.14,1),f.m(l+.7+(i%3)*.45,.42,d+.2+(i/3|0)*.4),[0x17181a,0x17181a,0xe2b93a,0x2b5fae][i%4]);for(let i=0;i<4;i++)b('mad',l+2+i*.5,l+2.45+i*.5,.21,.5+r()*.3,d+.2,d+.7,0xb98a58)}}
  // ---- arvores grandes entre o portao e o shopping ----
  for(const[l,d,e]of[[43.4,55.4,1.55],[45.6,49.6,1.7],[44.6,43.6,1.2]])if(livre(l,d,12.6)){Z(l,d);I.oi.push(f.m(l,.1,d,r()*6,e))}Z(41,47);for(let i=0;i<4;i++)I.moto.push(f.m(41.4,.06,45.6+i*1.2,1.4+r()*.4,1));I.gente3.push(f.m(46.6,.2,47.4,-1.2,1));Z(S1-1.6,42.4);I.gente4.push(f.m(S1-1.6,.21,42.4,3,1));
  // ---- caminhao bau parado no paredao ----
  Z(26,58);{const d0=57.1,d1=59.3,l=22;b('liso',l,l+5.3,1.05,3.5,d0,d1,0xe9ebea);b('liso',l-.03,l+5.33,1.0,1.1,d0-.03,d1+.03,0xa9adb0);b('liso',l+1.7,l+2.6,1.2,3.1,d0-.03,d0,0xdadddc);for(const y of[1.12,3.4])b('liso',l,l+5.3,y,y+.05,d0-.02,d0,0xb9bdbf);b('liso',l,l+8,.72,.98,d0+.7,d1-.7,0x1d1f22);
    const c=0x7d1a22;b('liso',l+5.55,l+7,.8,2.35,d0+.12,d1-.12,c);b('liso',l+5.75,l+6.85,1.62,2.24,d0+.09,d1-.09,0x1b252c);b('liso',l+6.95,l+7.03,1.6,2.25,d0+.25,d1-.25,0x1b252c);b('liso',l+7,l+8.35,.8,1.6,d0+.2,d1-.2,c);b('metal',l+8.35,l+8.45,.75,1.35,d0+.3,d1-.3,0xc4c8cb);b('liso',l+8.3,l+8.5,.55,.78,d0+.1,d1-.1,0x26282b);for(const d of[d0+.35,d1-.55])b('liso',l+8.44,l+8.48,1,1.28,d,d+.3,0xf3efdc);
    for(const x of[l+1.2,l+2.1,l+7.3])for(const d of[d0+.16,d1-.16]){B.liso.geo(new T.CylinderGeometry(.46,.46,.28,18).rotateX(PI/2),f.m(x,.49,d),0x17181a);B.metal.geo(new T.CylinderGeometry(.22,.22,.3,12).rotateX(PI/2),f.m(x,.49,d),0xb9bdc0)}I.obs.push([P(l+4,0,58.2),3.5])}
  Z(11,58);I.picape.push(Object.assign(f.m(14.6,.06,58,-PI/2,1.08),{tinta:0xf0f1f0}));I.hatch.push(f.m(8.6,.06,58.2,-PI/2,1.05));
  // placa de carga na calcada do paredao
  cy('liso',.03,.03,2.4,19.6,1.3,60.6,0x8d9296,8);pl('esta',19.2,20,2.1,3.1,60.55);
  oy=0;const mh=X.p.length&&X.pronta(M,true);if(mh)w0.at.add(mh)}
