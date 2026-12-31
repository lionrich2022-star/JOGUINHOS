// A Disparada (esquina em frente ao Mercado) e Cia Kids, com as fotos de Wesley (100051 a 100053 e 100410)
import * as T from '../lib/three.js';
import {tela,tex} from './texturas.js';
import {Malha} from './util.js';
const PI=Math.PI,FT='"Saira Condensed",sans-serif',SS='Arial,Helvetica,sans-serif',UP=new T.Vector3(0,1,0),RG={};let K=null;
function mats(){if(K)return K;const[c,g]=tela(1024),q=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)},t=(s,x,y,h,k,m,f=SS,p=700,b)=>{g.font=`${p} ${h}px ${f}`;g.textAlign='center';g.textBaseline='middle';if(b){g.strokeStyle=b;g.lineWidth=h*.12;g.lineJoin='round';g.strokeText(s,x,y,m)}g.fillStyle=k;g.fillText(s,x,y,m)},rg=(n,x,y,w,h)=>RG[n]=[(x+1)/1024,1-(y+h-1)/1024,(x+w-1)/1024,1-(y+1)/1024];
  q(0,0,1024,1024,'#fff');rg('b',990,990,30,30);
  rg('disp',0,0,1024,230);q(0,0,1024,230,'#eda23c');for(let i=0;i<4;i++)q(262+i*15,34+i*4,8,92-i*4,'#c4204a');t('A',214,82,118,'#c4204a',90,SS,900,'#5a1428');t('DISPARADA',610,82,118,'#c4204a',560,SS,900,'#5a1428');t('MÓVEIS & ELETRODOMÉSTICOS',520,184,62,'#1c1a1a',800);
  rg('faixa',0,236,1024,96);q(0,236,1024,96,'#c9252c');q(0,300,1024,32,'#a9566a');t('MÓVEIS E ELETRODOMÉSTICOS',512,272,44,'#f6e9e2',640,SS,700);
  rg('vid',0,338,1024,60);q(0,338,1024,60,'#e2541f');for(const x of[180,512,844])t('A DISPARADA',x,370,38,'#fbeedd',260,SS,700);
  rg('kids',0,404,1024,300);q(0,404,1024,300,'#f7e53a');[...'Cia Kids'].forEach((l,i)=>t(l,170+i*98,560,210,['#e2352f','#2b7fd0','#3aa648','#fff','#8a3fae','#ef7d1c','#1f9fc0','#e0408c'][i],110,FT,900));
  rg('cort',0,710,512,200);for(let x=0;x<512;x++){const v=205+30*Math.sin(x*.21)+14*Math.sin(x*.57);q(x,710,1,200,`rgb(${v},${v+2},${v+4})`)}
  const mt=new T.MeshStandardMaterial({map:tex(c,{rep:false}),vertexColors:true,roughness:.7,side:T.DoubleSide});
  return K={mt,den:new T.MeshBasicMaterial({vertexColors:true}),vd:new T.MeshStandardMaterial({color:0x8fa6ae,transparent:true,opacity:.26,roughness:.06,metalness:.1,depthWrite:false})}}
export function esquinaDisparada(w0,B,I,r,{L0,anel}){
  const OR=0xe0a052,s0=-10.4,s1=43,s2=50.35,H=15.6,al=w0.det>1,lv=w0.det<1,m=mats(),X=new Malha,N=new Malha,V=new Malha,geoB=new T.BoxGeometry(1,1,1);
  // quadro de cada pedaco: x ao longo da fachada, y para cima, z para a rua
  const curva=(s)=>{const f=w0.quadro(s);return{n:f.R.clone().negate(),pt:(x,y,z)=>f.pt(L0-z,y,x),m:(x,y,z,ry=0)=>f.m(L0-z,y,x,ry),d:(w,h,d)=>[d,h,w]}},lado=()=>{const f=w0.quadro(s0);return{n:f.F.clone().negate(),pt:(x,y,z)=>f.pt(L0+x,y,-z),m:(x,y,z,ry=0)=>f.m(L0+x,y,-z,ry),d:(w,h,d)=>[w,h,d]}};
  const S=new T.Matrix4,cx=(M,o,a,b,y0,y1,z0,z1,c)=>M.geo(geoB,o.m((a+b)/2,(y0+y1)/2,(z0+z1)/2).multiply(S.makeScale(...o.d(b-a,y1-y0,z1-z0))),c),pl=(k,o,a,b,y0,y1,z,c=0xffffff,M=X)=>M.quad(o.pt(b,y0,z),o.pt(a,y0,z),o.pt(a,y1,z),o.pt(b,y1,z),o.n,RG[k]||[0,0,1,1],c),
    pv=(k,o,a,b,y0,y1,z,inv,c)=>inv?X.quad(o.pt(a,y0,z),o.pt(b,y0,z),o.pt(b,y1,z),o.pt(a,y1,z),o.n,RG[k],c):pl(k,o,a,b,y0,y1,z,c);
  // cadeiras empilhadas, sofa, geladeira, tv e colchao dentro da vitrine
  const den=(o,a,b,i)=>{const w=b-a,x=a+.25,cc=(...z)=>cx(N,o,...z);cc(a,b,.1,.16,-5,-.1,0x8d8a84);cc(a,b,.16,3.5,-5.05,-5,0x5d564e);cc(a,b,3.44,3.5,-5,-.1,0x6d6963);cc(x+.4,x+w-.9,3.36,3.44,-2.6,-2.3,0xf3f4ee);if(lv)return;
    const t=i%4;if(t==0)for(let k=0;k<3;k++){const u=x+k*.85;for(let j=0;j<6;j++)cc(u,u+.5,.55+j*.11,.6+j*.11,-1.3,-.8,j%2?0xe9ebea:0xcfd3d3);cc(u,u+.5,.7,1.75,-1.36,-1.3,0xdfe2e2);for(const v of[0,.46])cc(u+v,u+v+.04,.16,.6,-.85,-.8,0xd9dcdc)}
    if(t==1){const c=[0x6f4a35,0x4c5568,0x7d2c30][i%3];cc(x,x+2.3,.3,.62,-1.8,-.9,c);cc(x,x+2.3,.62,1.12,-1.85,-1.6,c);for(const u of[0,2.08])cc(x+u,x+u+.22,.3,.82,-1.8,-.9,c);cc(x+.4,x+1.9,1.5,2.4,-4.95,-4.9,0x15181c);cc(x+.44,x+1.86,1.54,2.36,-4.9,-4.89,0x31506e)}
    if(t==2)for(let k=0;k<3;k++){const u=x+k*.9,c=[0xe6e8e8,0xa3a9ad,0xe1e4e4][k];cc(u,u+.72,.18,2.05,-1.9,-1.2,c);cc(u,u+.72,1.42,1.44,-1.2,-1.195,0x7c8185);cc(u+.06,u+.09,.8,1.3,-1.2,-1.15,0x6b7073);cc(u+.06,u+.09,1.5,1.85,-1.2,-1.15,0x6b7073)}
    if(t==3){for(let k=0;k<4;k++)cc(x+k*.12,x+1.9,.3+k*.27,.55+k*.27,-2.2,-1,[0xe9e4da,0x9fb6cf,0xe9e4da,0xcfa9a0][k]);cc(x+2.1,x+2.7,.16,1.5,-1.6,-1.1,0x6e4b2e);cc(x+2.14,x+2.66,.9,1.42,-1.1,-1.09,0x4b3220)}};
  const vao=(o,a,b,i,kids)=>{const cr=kids?0xf4f4f2:OR;cx(B.par,o,a-.02,a+.34,-.6,3.62,-.4,.04,cr);cx(B.par,o,a,b+.02,-.6,.12,-.4,.03,kids?0xd8d8d4:0xc98c42);den(o,a,b,i);
    pl('b',o,a+.34,b,.12,3.5,-.12,0xffffff,V);for(const x of[a+.34,(a+.34+b)/2,b-.03])cx(B.metal,o,x-.025,x+.025,.12,3.5,-.15,-.07,0x3a3d40);cx(B.metal,o,a+.34,b,2.62,2.68,-.15,-.07,0x3a3d40);if(!kids)pl('vid',o,a+.36,b-.03,1.32,1.56,-.1);
    // toldo cinza
    const c=kids?0xb9bcbd:0x55575b;if(!kids){const A=o.pt(b+.03,3.02,1.75),D=o.pt(a-.03,3.02,1.75),E=o.pt(a-.03,3.98,.03),G=o.pt(b+.03,3.98,.03);B.liso.quad(A,D,E,G,o.n.clone().add(UP).normalize(),undefined,c);B.liso.quad(D,A,G,E,o.n.clone().add(UP).negate().normalize(),undefined,0x37393c);cx(B.liso,o,a-.03,b+.03,2.8,3.04,1.72,1.76,0x3f4145);if(i%2==0){cx(B.metal,o,a+.1,a+.14,2.98,3.02,0,1.72,0x8a8d90)}}
    cx(B.par,o,a,b+.02,3.5,4.05,-.4,.02,cr)};
  const janC=(o,a,b)=>{pl('cort',o,a,b,5.45,7.75,.03);cx(B.metal,o,a-.06,b+.06,5.36,5.45,-.05,.09,0x9fb0bd);cx(B.metal,o,a-.06,b+.06,7.75,7.84,-.05,.09,0x9fb0bd);const n=Math.max(2,Math.round((b-a)/.95));for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;cx(B.metal,o,x-.025,x+.025,5.45,7.75,0,.08,0x9fb0bd)}cx(B.metal,o,a,b,7.05,7.09,0,.07,0x9fb0bd)},
    janA=(o,x,y,w,h)=>{cx(B.liso,o,x-w/2,x+w/2,y,y+h,-.05,.025,0x4c7da8);cx(B.liso,o,x-w/2+.05,x-.03,y+h*.45,y+h-.05,-.05,.03,0x86abc9);for(const[a,b,c,d]of[[-w/2-.05,w/2+.05,-.05,0],[-w/2-.05,w/2+.05,h,h+.05],[-w/2-.05,-w/2,0,h],[w/2,w/2+.05,0,h],[-.025,.025,0,h]])cx(B.liso,o,x+a,x+b,y+c,y+d,-.05,.06,0xdfe5e8);cx(B.reb,o,x-w/2-.12,x+w/2+.12,y-.14,y-.05,-.05,.12,0xd9cbb2)};
  // corpo laranja acima da vitrine
  anel(w0,B,s0,s2,1,L0,4,H,OR);
  for(let s=s0;s<s2-.05;s+=3){const e=Math.min(s+3,s2),A=w0.quadro(s),D=w0.quadro(e);B.reb.quad(A.pt(L0,H),D.pt(L0,H),D.pt(L0+8,H),A.pt(L0+8,H),UP,[0,0,.4,.8],0x9b958b);B.reb.geo(new T.BoxGeometry(.3,.26,3.1),w0.quadro((s+e)/2).m(L0+.05,H+.1),0xe6dcc8)}
  {const o=lado(),W=11;B.par.quad(o.pt(0,4,0),o.pt(W,4,0),o.pt(W,H,0),o.pt(0,H,0),o.n,[0,0,1.2,1.2],OR);B.par.quad(o.pt(8.8,-.6,0),o.pt(W,-.6,0),o.pt(W,4,0),o.pt(8.8,4,0),o.n,[0,0,.3,.5],OR);const f=w0.quadro(s2);B.par.quad(f.pt(L0,-.6),f.pt(L0+12,-.6),f.pt(L0+12,H),f.pt(L0,H),f.F,[0,0,1,1],0xb5a48f);
    for(let i=0;i<3;i++)vao(o,.1+i*2.9,3+i*2.9,i);cx(B.reb,o,-.6,9.4,-.5,.13,0,1.7,0x9b968e);janC(o,.7,8.6);for(const[x,y]of[[2,8.7],[5,8.7],[8,8.7],[2,11.9],[5,11.9],[8,11.9]])janA(o,x,y,1.3,1.6);
    // letreiro virado para quem desce a avenida (texto da esquerda para a direita)
    cx(B.liso,o,.5,8.3,3.98,5.3,0,.2,0xd98f30);pv('disp',o,.5,8.3,4,5.28,.215,true)}
  const n=15,W=(s1-s0)/n;for(let i=0;i<n;i++){const o=curva(s0+(i+.5)*W),a=-W/2,b=W/2;vao(o,a,b,i+1);pl('faixa',o,a-.03,b+.03,4.02,4.78,.1);cx(B.liso,o,a-.02,b+.02,4,4.8,0,.09,0xa9566a);
    if(i%5!=4)janC(o,a+(i%5==0?.5:.02),b-(i%5==3?.5:.02));for(const y of[8.7,11.9])i%3==2?janA(o,0,y+.7,.62,.7):janA(o,0,y,1.45,1.75)}
  for(const[i,w]of[[2,8],[9,8]]){const o=curva(s0+(i+.5)*W);cx(B.liso,o,-w/2,w/2,3.98,5.4,-.1,.42,0xd98f30);pl('disp',o,-w/2,w/2,4,5.38,.435)}
  for(let i=0;i<2;i++){const w=(s2-s1)/2,o=curva(s1+(i+.5)*w);vao(o,-w/2,w/2,1,true);if(!lv)for(let k=0;k<7;k++)cx(N,o,-1.4+k*.4,-1.1+k*.4,1.1,1.85,-1.3,-1.15,[0xd9517a,0x3f8fd0,0xe9c53a,0x58b06a,0xe8e6e0,0x8f5fb8,0xe87a35][(k+i*3)%7]);for(const y of[8.7,11.9])janA(o,0,y,1.45,1.75)}
  {const o=curva((s1+s2)/2);cx(B.liso,o,-3.4,3.4,4,6,-.1,.3,0xd9c62c);pl('kids',o,-3.4,3.4,4.02,5.98,.315)}
  for(let i=0;i<7;i++)I.moto.push(w0.quadro(30+i*2.4).m(6.2,.05,0,1.57+(r()-.5)*.3,1));for(const[s,q]of[[2,'gente2'],[17,'gente4']])I[q].push(w0.quadro(s).m(10,.24,0,1.5,1));
  for(const[M,k,z]of[[X,m.mt,true],[N,m.den,false],[V,m.vd,false]]){const h=M.p.length&&M.pronta(k,z);if(h){if(M==V){h.renderOrder=3;h.receiveShadow=false}w0.at.add(h)}}}
