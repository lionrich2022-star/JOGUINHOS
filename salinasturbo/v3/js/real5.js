// Do semaforo da Joao Pena Sobrinho ate a Praca do Museu: volta do Mercado, pracinha, ponte e ladeira do Sao Geraldo, com as fotos tiradas por Wesley
import * as T from '../lib/three.js';
import {mix,sorteador} from './util.js';
import {faixaPed,predio} from './cidade.js';
import {face,caixa,UVde,SO} from './real.js';
import {cheio,livres,bloqueio,ruaFechada} from './ruas.js';
import * as F3 from './real3.js';
import {V,M4,UP,Qd,jan,frente,muro,telhado,casas,fundo,moitas,banco,base,preso,redonda} from './real3.js';
const L0=10.95,LF=15.1,PI=Math.PI,G=v=>v*PI/180,F={...F3,caixa};
// segue reto a partir de um ponto, mesmo que a rua vire
const reto=(w0,s0)=>{const f=w0.quadro(s0),w=Object.create(w0);w.quadro=s=>Qd(f.pt(0,0,s-s0),f.e.h);return w};
// loja com a foto na frente; aceita um pedaco dela
function lj(w0,B,o){const{k,s,q=1,L=L0,D=11,crop,up}=o,[,,,,W,H,co]=UVde(k),c=crop||[0,0,W,H],cor=o.cor||co,{f}=caixa(w0,B,s,c[2],q,L,D,-1.2,.22+c[3],cor);face(B,k,f.pt(q*L,.22,-c[2]/2*-q),f.F.clone().multiplyScalar(-q),f.R.clone().multiplyScalar(-q),o.F||[],crop);if(up)andares(w0,B,s,c[2],q,L+.02,D,.2+c[3],...up);return f}
// o lado do predio, de frente para quem vem
const lado=(w0,B,k,s,q,L=L0)=>{const w=UVde(k)[4],f=w0.quadro(s);face(B,k,f.pt(q>0?L:-L-w,.22,-.05),f.R.clone(),f.F.clone().negate(),[])};
// andares de cima lisos, com janelas (e sacadas)
function andares(w0,B,s,w,q,L,D,y0,n,cor,sac){const{f}=caixa(w0,B,s,w,q,L,D,y0,y0+n*3,'#'+cor.toString(16).padStart(6,'0'));frente(B,f,q,L-.01,w,y0,y0+n*3,cor);const k=Math.max(1,Math.round(w/3.6)),p=w/k;for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=-w/2+p*(j+.5),y=y0+i*3;if(sac!=null&&j%2==0){jan(B,f,q,L-.02,a,y+.2,1.7,2.1,0x2c3d49);B.reb.geo(new T.BoxGeometry(1.1,.22,p*.96),f.m(q*(L-.5),y+.1,a),sac);B.liso.geo(new T.BoxGeometry(.06,.85,p*.94),f.m(q*(L-1),y+.65,a),0x9fc4c8)}else jan(B,f,q,L-.02,a,y+.9,1.5,1.3,0x3a4c58)}
  for(let i=0;i<n;i++)for(let d=2.5;d<D-1;d+=3.6)B.liso.geo(new T.BoxGeometry(1.2,1.2,.08),f.m(q*(L+d),y0+i*3+1.5,-w/2-.02),0x3a4c58);return f}
const vitrine=(B,f,q,L,w,h=2.7)=>{const k=Math.max(1,Math.round(w/2.6)),p=(w-.4)/k;for(let i=0;i<k;i++){const a=-w/2+.2+p*(i+.5);frente(B,f,q,L-.03,p-.18,.35,h,0x222c34,a,B.liso);for(const y of[.35,h])B.liso.geo(new T.BoxGeometry(.07,.09,p-.12),f.m(q*(L-.05),y,a),0xd2d6d8)}};
// casa lisa com placa em cima da vitrine
function placaLoja(w0,B,k,s,w,q,h,cor,y=3,D=11){const[,,,,W]=UVde(k),{f}=caixa(w0,B,s,w,q,L0,D,-1.2,h,'#'+cor.toString(16).padStart(6,'0'));frente(B,f,q,L0-.01,w,-1.2,h,cor);vitrine(B,f,q,L0,w);face(B,k,f.pt(q*(L0-.14),y,W/2*q),f.F.clone().multiplyScalar(-q),f.R.clone().multiplyScalar(-q),[]);return f}
// foto dobrada, acompanhando a curva da esquina
function dobra(w0,B,k,s0,s1,q,L,y){const[,,,,W,H]=UVde(k),n=Math.ceil((s1-s0)/3);for(let i=0;i<n;i++){const t=i/n,u=(i+1)/n,A=w0.quadro(mix(s0,s1,t)),D=w0.quadro(mix(s0,s1,u)),N=A.R.clone().multiplyScalar(-q),x0=q>0?W*(1-u):W*t,uv=SO(k,x0,0,W/n,H),P=q>0?[D,A]:[A,D];B.foto4.quad(P[0].pt(q*L,y),P[1].pt(q*L,y),P[1].pt(q*L,y+H),P[0].pt(q*L,y+H),N,uv)}}
const anel=(w0,B,s0,s1,q,L,y0,y1,c,m='par')=>{for(let s=s0;s<s1-.05;s+=3){const e=Math.min(s+3,s1),A=w0.quadro(s),D=w0.quadro(e);B[m].quad(A.pt(q*L,y0),D.pt(q*L,y0),D.pt(q*L,y1),A.pt(q*L,y1),A.R.clone().multiplyScalar(-q),[s/9,0,e/9,(y1-y0)/9],c)}};
// chao de rua numa area aberta, so onde nao ha rua do jogo por cima
const chaoEm=(w0,x,z)=>{const g=w0.p1.perto(x,z);return Math.max(w0.p1.em(g.s).y,w0.p1.chao(g.s,g.lat))};
function lote(w0,B,w,m,l0,l1,d0,d1,y=.035,c,g=6.6){const P1=w0.p1,no=(f,l)=>{const p=f.pt(l,0);p.y=chaoEm(w0,p.x,p.z)+y;return p};for(let d=d0;d<d1-.01;d+=3)for(let l=l0;l<l1-.01;l+=3.15){const e=Math.min(d+3,d1),k=Math.min(l+3.15,l1),A=w.quadro(d),D=w.quadro(e),M=w.quadro((d+e)/2).pt((l+k)/2,0);if(P1.perto(M.x,M.z).d<g)continue;B[m].quad(no(A,l),no(D,l),no(D,k),no(A,k),UP,m=='hexR'?[.03+(l+60)/15%.2,d/15,.03+(l+60)/15%.2+.21,e/15]:[l/7,d/7,k/7,e/7],c)}}
// cavaletes acompanhando a beira da curva
const fecha=(w0,B,L,q)=>{for(const[s,w]of L){const f=w0.quadro(s);bloqueio(B,Qd(f.pt(q*11.1,0),f.e.h+q*PI/2),0,w)}};
// placa de direcao no poste, virada para quem vem
export function placaAlta(w0,B,s,k,l,poste,y=5.3){const[,,,,W,H]=UVde(k),f=w0.quadro(s);B.metal.geo(new T.CylinderGeometry(.09,.13,y+H+.2,10),f.m(poste,(y+H+.2)/2,.12),0xffffff);const x0=Math.min(poste,l-W/2),x1=Math.max(poste,l+W/2);B.metal.geo(new T.CylinderGeometry(.06,.06,x1-x0,8).rotateZ(PI/2),f.m((x0+x1)/2,y+H*.7,.12),0xffffff);B.metal.geo(new T.BoxGeometry(W+.06,H+.06,.06),f.m(l,y+H/2,.05),0xffffff);face(B,k,f.pt(l-W/2,y,0),f.R.clone(),f.F.clone().negate(),[])}
function sinal(w0,B,s,q,l=3.4){const f=w0.quadro(s);B.metal.geo(new T.CylinderGeometry(.1,.14,6.2,10),f.m(q*8.4,3.1),0xb9bec1);B.metal.geo(new T.CylinderGeometry(.06,.09,8.4-l,8).rotateZ(PI/2),f.m(q*(8.4+l)/2,6.1),0xb9bec1);for(const[x,y]of[[q*l,5.8],[q*8.4,3]]){B.liso.geo(new T.BoxGeometry(.5,1.35,.34),f.m(x,y),0x141618);for(let i=0;i<3;i++)for(const z of[-1,1])B.liso.geo(new T.SphereGeometry(.15,10,8),f.m(x,y+.42-i*.42,z*.18),[0x5a1512,0x5c4a10,0x2bff6a][i])}}
const oitis=(w0,I,q,s0,s1,p,l,e,r,o=[])=>{for(let s=s0;s<=s1;s+=p){const x=s+(r()-.5)*2;if(o.some(([a,b])=>x>a-2.5&&x<b+2.5))continue;I.oi.push(w0.quadro(x).m(q*(l+r()*.5),.2,0,r()*6,e*(.88+r()*.3)))}};
function sol(B,I,f,l,a,c,R=1.5){B.liso.geo(new T.CylinderGeometry(.03,.03,2.4,6),f.m(l,1.4,a),0xcccccc);B.liso.geo(new T.ConeGeometry(R,.6,8),f.m(l,2.75,a),c);B.liso.geo(new T.BoxGeometry(.9,.8,1.6),f.m(l,.66,a),0xe9e4d8);for(let i=0;i<6;i++)B.liso.geo(new T.IcosahedronGeometry(.12),f.m(l-.2+(i%2)*.4,1.15,a-.5+(i>>1)*.45),[0xe8452c,0xffb52a,0x5fa83a][i%3]);I.obs.push([f.pt(l,0,a),.9])}

// ---------- Joao Pena Sobrinho depois do semaforo (posicoes contadas na avenida) ----------
const FL=[{k:'maxs',s:542.6,q:-1,D:22},{k:'mais',s:558.4,q:-1,crop:[0,0,7.8,5]},{k:'frur',s:616.2,q:-1,D:14},{k:'ameri',s:646.6,q:-1,D:16},{k:'stylo',s:657.8,q:-1,D:12,crop:[0,0,12,7],up:[1,0xd9d6d0]},{k:'ivan',s:677,q:-1},
 {k:'sobrv',s:528,q:1,D:12},{k:'robe',s:567.2,q:1},{k:'botic',s:589.8,q:1,D:16},{k:'kele',s:600,q:1,D:14},{k:'obrag',s:620.2,q:1,D:12},{k:'ortho',s:635.4,q:1},{k:'madei',s:640.6,q:1},{k:'casa8',s:648.8,q:1,D:14},{k:'n69',s:665,q:1,D:14},{k:'unip',s:678.2,q:1,D:18},{k:'arcoi',s:688.4,q:1,D:18,up:[3,0xd99a45]},{k:'estre',s:703.6,q:1,D:18,up:[3,0xd99a45]}];
export function montaFlo2(w0,B,I,at,a,b,r){
  for(const o of FL)if(o.s>=a&&o.s<b){const w=(o.crop||UVde(o.k).slice(2))[2];lj(w0,B,{...o,L:LF});base(w0,B,o.s,w,o.q,LF,o.D||11);at.b=Math.max(at.b,o.s+w)}
  const ha=(s,fn,f)=>{if(s>=a&&s<b){fn();at.b=Math.max(at.b,f||s+20)}};
  ha(616.21,()=>{const f=w0.quadro(616.2),q=-1;face(B,'frul',f.pt(-LF-12.4,3.2,-.12),f.R.clone(),f.F.clone().negate(),[]);for(const l of[4,9])B.liso.geo(new T.BoxGeometry(3.6,2.5,.1),f.m(-LF-l,1.5,-.05),0x1d262c)});
  // muro comprido com a trelica de metal
  ha(498.8,()=>{muro(w0,B,498.8,527.8,1,LF,3.3,0xcfcdc6);const f0=w0.quadro(500),h=5.4;for(let s=501;s<527;s+=3.2){const f=w0.quadro(s+1.6);for(const y of[4.4,h+1.2])B.metal.geo(new T.BoxGeometry(.12,.12,3.2),f.m(LF+.4,y),0x39424c);B.metal.geo(new T.BoxGeometry(.1,2.2,.1),f.m(LF+.4,5.5,-1.6),0x39424c);for(const z of[-1,1])B.metal.geo(new T.BoxGeometry(.08,2.7,.08),f.m(LF+.4,5.5,z*.8).multiply(M4().makeRotationX(z*.62)),0x39424c)}const g=w0.quadro(514);B.par.geo(new T.BoxGeometry(.3,2.4,27),g.m(LF+2,4.4),0x8f9296)},528);
  ha(556.8,()=>{const f=placaLoja2(w0,B,'mvmo',556.8,10.2,1,LF,4.8,0x74808c);for(let i=0;i<9;i++)I.moto.push(f.m(11.3,.05,i*1.05-4.4,1.57+(r()-.5)*.4,1))},568);
  ha(575.41,()=>{const f=w0.quadro(589.7);B.par.geo(new T.BoxGeometry(14,8.5,.2),f.m(LF+7.2,4.2,0),0x8b929a)},592);
  // Casa & Cor, com o telhado de duas aguas de frente para a rua
  ha(686.2,()=>{const s=686.2,w=11.8,q=-1,{f}=caixa(w0,B,s,w,q,LF,16,-1,5.6,'#e6a21e');frente(B,f,q,LF-.01,w,-1,5.6,0xe6a21e);vitrine(B,f,q,LF,w,2.8);const n=f.R.clone();B.par.quad(f.pt(-LF+.02,5.6,-w/2),f.pt(-LF+.02,5.6,w/2),f.pt(-LF+.02,8.4,.01),f.pt(-LF+.02,8.4,-.01),n,[0,0,1,.4],0xe6a21e);for(const z of[-1,1])B.telha.quad(f.pt(-LF+.5,8.6,0),f.pt(-LF-16,8.6,0),f.pt(-LF-16,5.4,z*(w/2+.5)),f.pt(-LF+.5,5.4,z*(w/2+.5)),V(0,1,0).addScaledVector(f.F,z*.4).normalize(),[0,0,4,2]);B.liso.geo(new T.BoxGeometry(.16,1.5,w-.4),f.m(-LF+.1,3.7),0xc2202a);F3.letreiroRua(B,f,q,LF-.2,0,3.05,9.4,1.25,'Casa & Cor - Suvinil')},699);
  // Prato Cheio, na esquina de baixo da Rua Ailton Brito: embaixo laranja, em cima o predio claro com sacadas viradas para a rua de lado
  ha(707.6,()=>{const s=707.6,w=15.6,q=-1,D=17,{f}=caixa(w0,B,s,w,q,LF,D,-1,17.6,'#cfd0dd'),LA=0xe2742a,z0=-w/2,k=Qd(f.pt(-LF,0,z0),f.e.h+PI/2);// k olha para a rua de lado
    frente(B,f,q,LF-.01,w,-1,3.6,0xc9622a);frente(B,f,q,LF-.005,w,3.6,17.6,0xd5d6e4);vitrine(B,f,q,LF,w,2.9);for(const[y,h,c]of[[3.55,1.15,0xee9a52],[3.5,.12,0xf4c79a]]){B.liso.geo(new T.BoxGeometry(1,h,w+1),f.m(-LF+.45,y+h/2,-.45),c);B.liso.geo(new T.BoxGeometry(D,h,1),f.m(-LF-D/2+.5,y+h/2,z0-.45),c)}
    B.liso.quad(f.pt(-LF,-1,z0-.02),f.pt(-LF-D,-1,z0-.02),f.pt(-LF-D,3.6,z0-.02),f.pt(-LF,3.6,z0-.02),f.F.clone().negate(),undefined,LA);for(let d=1.4;d<D-2;d+=3.7)B.liso.geo(new T.BoxGeometry(2.7,2.7,.06),f.m(-LF-d-1.35,1.55,z0-.04),d<5||d>9?0x4a2c1e:0x2a2320);
    F3.letreiroRua(B,f,q,LF-1,-4.4,3.62,3.6,1,'Prato Cheio');F3.letreiroRua(B,Qd(f.pt(-LF-5,0,z0-.98),f.e.h+PI/2),-1,0,0,3.62,3.8,1,'Prato Cheio');
    for(let i=0;i<4;i++){const y=5.4+i*3;for(const a of[-5.4,-1,3.2,6.2])jan(B,f,q,LF-.02,a,y,1.3,1.35,0xb9b29c);B.par.geo(new T.BoxGeometry(D-2,.22,1.3),f.m(-LF-D/2-.4,y-.75,z0-.62),0xd9dae4);B.liso.geo(new T.BoxGeometry(D-2,.06,.06),f.m(-LF-D/2-.4,y+.35,z0-1.22),0xb99a5a);for(let d=1.6;d<D-.6;d+=w0.det>1?.32:.9)B.liso.geo(new T.BoxGeometry(.05,.95,.05),f.m(-LF-d,y-.15,z0-1.22),0xb99a5a);for(const d of[4,8.6,13])B.liso.geo(new T.BoxGeometry(2.6,2.15,.05),f.m(-LF-d,y+.45,z0-.03),0x39424a);B.par.geo(new T.BoxGeometry(.3,2.9,1.2),f.m(-LF-6.4,y+.7,z0-.6),0xd3d4df)}
    base(w0,B,s,w,q,LF,8);for(let d=s-.3;d<s+w;d+=4){const A=w0.quadro(d),E=w0.quadro(Math.min(d+4,s+w+.4));B.calc.quad(A.pt(-LF,.245),E.pt(-LF,.245),E.pt(-11.6,.245),A.pt(-11.6,.245),UP,[0,d/3,1.1,d/3+1.3]);B.reb.quad(A.pt(-11.6,.02),E.pt(-11.6,.02),E.pt(-11.6,.245),A.pt(-11.6,.245),A.R.clone(),[0,0,.5,.03],0xd9d4c8)}for(let i=0;i<5;i++)I.moto.push(f.m(-10.4,.05,-4+i*1.1,-1.57+(r()-.5)*.3,1))},724);
  // esquina da Disparada: comeca reta e acompanha a curva
  for(let u=Math.ceil(a/11)*11;u<b;u+=11)if(u>500&&u<700)for(const q of[-1,1])if(r()<.5)I['gente'+(1+(r()*4|0))].push(w0.quadro(u+r()*6).m(q*(13.4+r()),.24,0,r()<.5?0:PI,1))}
function placaLoja2(w0,B,k,s,w,q,L,h,cor){const[,,,,W]=UVde(k),{f}=caixa(w0,B,s,w,q,L,12,-1.2,h,'#'+cor.toString(16).padStart(6,'0'));frente(B,f,q,L-.01,w,-1.2,h,cor);vitrine(B,f,q,L,w);face(B,k,f.pt(q*(L-.14),2.95,W/2*q),f.F.clone().multiplyScalar(-q),f.R.clone().multiplyScalar(-q),[]);return f}

// ---------- volta do Mercado (contado do fim da avenida) ----------
const CB=0xdcbcab,TE=0xa5613a;
// parede do Mercado: placas verticais com fresta escura. f olha para fora no lado +R se q=-1
function painel(B,f,l,w,H,c,q){B.liso.quad(f.pt(l-.32*-q,.1,-w/2),f.pt(l-.32*-q,.1,w/2),f.pt(l-.32*-q,H,w/2),f.pt(l-.32*-q,H,-w/2),f.R.clone().multiplyScalar(-q),undefined,0x33211c);const n=Math.max(1,Math.round(w/2)),p=w/n;for(let i=0;i<n;i++)B.par.geo(new T.BoxGeometry(.5,H-.7,p*.8),f.m(l,H/2+.35,-w/2+p*(i+.5)),c);B.par.geo(new T.BoxGeometry(.6,.45,w),f.m(l,H-.1),c);B.par.geo(new T.BoxGeometry(.56,.7,w),f.m(l,.45),0xc2a392)}
function largo(w0,B,I,r){const w=reto(w0,0),det=w0.det>1;
  // o chao do largo e a rua que segue por tras do Mercado
  lote(w0,B,w,'hexR',-12.3,31.7,0,62,.035);
  for(let d=0;d<78;d+=6){const A=w.quadro(d),D=w.quadro(d+6);B.calc.quad(A.pt(-LF,.24),D.pt(-LF,.24),D.pt(-12.2,.24),A.pt(-12.2,.24),UP,[0,d/3,.95,d/3+2]);B.reb.quad(A.pt(-12.2,.03),D.pt(-12.2,.03),D.pt(-12.2,.24),A.pt(-12.2,.24),A.R.clone(),[0,0,.5,.03],0xd9d4c8)}
  lj(w,B,{k:'tdeb',s:1.5,q:-1,L:LF,D:14});lj(w,B,{k:'torra',s:17.7,q:-1,L:LF,D:14});for(const[s,n,c]of[[40,3,0xd9d2c2],[52,2,0xc9d6d4],[64,3,0xe4d3b0]])andares(w,B,s,11.8,-1,LF,12,-.4,n,c);
  fecha(w0,B,[[3.6,6.4],[8.6,6.4],[13.6,6.4],[18.4,6]],-1);
  // ilha com a tenda vermelha e a arvore
  const f=w.quadro(38);for(let d=24;d<50;d+=3)for(let l=-3;l<22;l+=3){const P=w.quadro(d+1.5).pt(l+1.5,0),g=w0.p1.perto(P.x,P.z).d;if(g<10.6||l<-3+(d-24)*.0||l>22-(50-d)*.2||d>49)continue;const A=w.quadro(d),D=w.quadro(d+3);B.hexR.quad(A.pt(l,.2),D.pt(l,.2),D.pt(l+3,.2),A.pt(l+3,.2),UP,[.03,d/15,.23,(d+3)/15])}
  {const t=w.quadro(37.5),l=5;for(const x of[-1.9,1.9])for(const z of[-1.9,1.9])B.liso.geo(new T.BoxGeometry(.1,2.9,.1),t.m(l+x,1.6,z),0xb9bdc0);for(const[x,z,a,b]of[[0,-1.95,3.9,.06],[0,1.95,3.9,.06],[-1.95,0,.06,3.9]])B.liso.geo(new T.BoxGeometry(a,2.2,b),t.m(l+x,1.3,z),0xd4471f);B.liso.geo(new T.BoxGeometry(4,.35,4),t.m(l,2.85),0xc42a1a);B.liso.geo(new T.ConeGeometry(2.86,1.3,4).rotateY(PI/4),t.m(l,3.65),0xc42a1a)}
  I.oi.push(f.m(0,.2,0,1,1.5),f.m(12.5,.2,2,2,1.15));B.liso.geo(new T.BoxGeometry(.06,2.6,.8),w.quadro(27).m(1.6,1.7,0,1),0xd8302a);for(let i=0;i<4;i++)I['gente'+(1+i)].push(f.m(3+i*2.2,.22,-4+r()*2,r()*6,1));
  // paredao do Mercado visto do largo, com o painel marrom na ponta
  const m=Qd(w.quadro(62).pt(52,0),w.quadro(62).e.h-PI/2);// corre para a esquerda de quem chega
  for(let x=-54;x<56;x+=4){const g=Qd(m.pt(0,0,x+2),m.e.h),k=x<-2;painel(B,g,0,4,k&&Math.round(x/4)%3!=1?7.6:7,k?(Math.round(x/4)%3!=1?TE:CB):CB,1)}
  B.par.geo(new T.BoxGeometry(1.1,8.6,3.4),m.m(.4,4.3,-29),0xe3cdb8);B.par.geo(new T.CylinderGeometry(1.7,1.7,1.1,20).rotateZ(PI/2),m.m(.4,8.6,-29),0xe3cdb8);
  // telhado: o Mercado e um triangulo
  {const P=[m.pt(1,7,55),m.pt(1,7,-53)],u=reto(w0,200),X=u.quadro(330).pt(-24,0);X.y=m.P.y+7;const n=9;for(let i=0;i<n;i++){const t=i/n,k=(i+1)/n,A=P[0].clone().lerp(P[1],t),D=P[0].clone().lerp(P[1],k);B.metal.quad(A,D,D.clone().lerp(X,.86),A.clone().lerp(X,.86),UP,[0,0,4,1],0xc9cdce)}}
  // cobertura das motos e estacionamento
  lote(w0,B,w,'asf',31.7,122,4,62,.035);
  for(const[x,W]of[[-14,22],[-40,20]]){const g=Qd(m.pt(-3.4,0,x),m.e.h);B.metal.geo(new T.BoxGeometry(6,.14,W),g.m(0,3.1),0x6f7377);for(let a=-W/2+.5;a<=W/2;a+=(W-1)/4){B.liso.geo(new T.BoxGeometry(.12,3,.12),g.m(-2.6,1.5,a),0x4a3a30);B.liso.geo(new T.BoxGeometry(5.6,.12,.1),g.m(0,2.85,a),0x5b4636)}for(let i=0;i<W-2;i++)if(r()<.8)I.moto.push(g.m(.4,.05,-W/2+1+i,(r()-.5)*.3+1.57,1))}
  for(const l of[12,18.4,29,35.4])for(let x=-50;x<40;x+=2.75){const P=m.pt(-l,0,x),g=w0.p1.perto(P.x,P.z);if(g.d<13.6||g.lat>0||r()<.14)continue;P.y=chaoEm(w0,P.x,P.z);const k=r();I[k<.72?'hatch':k<.93?'picape':'van'].push(Qd(P,m.e.h).m(0,.05,x,PI/2+(l>25?PI:0)+(r()-.5)*.05,1.05))}
  // calcada, arvores e placas na beira do estacionamento
  oitis(w0,I,-1,74,106,8,9.2,1.05,r);{const g=w0.quadro(74);B.metal.geo(new T.CylinderGeometry(.04,.05,2.9,8),g.m(-8.2,1.5));redonda(B,g,-8.2,.4,2.5,0,-1)}
  for(const s of[56,66,81,92])I['gente'+(1+(r()*4|0))].push(w0.quadro(s).m(-9.6,.24,0,r()*6,1))}
function esquinaDisparada(w0,B,I,r){const q=1,OR=0xd99a45,s0=-10.4,s1=43;
  dobraLisa(w0,B,s0,s1,q,L0,15.6,OR);dobra(w0,B,'dispb',-10.2,3,q,L0-.05,.22);dobra(w0,B,'dispa',4,42.8,q,L0-.05,.22);
  for(let s=s0+2;s<s1;s+=3.6)for(const y of[7.8,10.6,13.2]){const f=w0.quadro(s);jan(B,f,q,L0-.03,0,y,s<3?1.5:1,1.3,0x43525c)}
  for(let s=s0;s<s1-1;s+=3){const A=w0.quadro(s),D=w0.quadro(s+3);B.metal.quad(A.pt(L0-1.5,3.35),D.pt(L0-1.5,3.35),D.pt(L0-.05,3.95),A.pt(L0-.05,3.95),UP,undefined,0xc9c7c2);B.liso.quad(A.pt(L0-1.5,3.05),D.pt(L0-1.5,3.05),D.pt(L0-1.5,3.36),A.pt(L0-1.5,3.36),A.R.clone().negate(),undefined,0x8f8d89)}
  for(let i=0;i<7;i++)I.moto.push(w0.quadro(30+i*2.4).m(6.2,.05,0,1.57+(r()-.5)*.3,1))}
const dobraLisa=(w0,B,s0,s1,q,L,H,c)=>{anel(w0,B,s0,s1,q,L,-.6,H,c);for(let s=s0;s<s1-.05;s+=3){const e=Math.min(s+3,s1),A=w0.quadro(s),D=w0.quadro(e);B.reb.quad(A.pt(q*L,H),D.pt(q*L,H),D.pt(q*(L+7),H),A.pt(q*(L+7),H),UP,[0,0,.4,.8],0x9b958b);B.reb.geo(new T.BoxGeometry(.3,.3,3),w0.quadro((s+e)/2).m(q*(L+.05),H+.1),0xe6dcc8)}for(const[s,z]of[[s0,-1],[s1,1]]){const f=w0.quadro(s);B.par.quad(f.pt(q*L,-.6),f.pt(q*(L+12),-.6),f.pt(q*(L+12),H),f.pt(q*L,H),f.F.clone().multiplyScalar(z),[0,0,1,1],c)}};
const MR=[{k:'ciak',s:43.1,D:12,up:[3,0xd99a45]},{k:'salin',s:50.4,D:14},{k:'neia',s:75.3},{k:'casab',s:84.6,D:13},{k:'acoug',s:98.8,D:13}],MB=[{k:'atrat',s:209.2,up:[1,0x5b7fa8]},{k:'ciam',s:218.4,D:14},{k:'odon',s:226.6,D:14},{k:'vinho',s:235.8,D:14},{k:'univ',s:255.6},{k:'kpric',s:265.8},{k:'cois',s:288.8,D:13},{k:'missg',s:297},{k:'ultra',s:304.2},{k:'britf',s:323.6,D:16,up:[3,0xeeeeec]}];
function curva2(w0,B,I,r){const w=reto(w0,103),f=w.quadro(130);// Rua Rio Pardo segue em frente
  lote(w0,B,w,'asf',-3,8.2,104,182,.035);lj(w,B,{k:'gourm',s:108,D:12});lj(w,B,{k:'human',s:116.2,D:12});casas(w,B,0,400,1,124.6,176,'casario',sorteador(611));casas(desvio(w,4.6),B,0,400,-1,156,178,'casario',sorteador(612));
  for(let d=104;d<176;d+=6){const A=w.quadro(d),D=w.quadro(d+6);if(w0.p1.perto(A.pt(9.5,0).x,A.pt(9.5,0).z).d>10.6)B.calc.quad(A.pt(8.2,.24),D.pt(8.2,.24),D.pt(L0,.24),A.pt(L0,.24),UP,[0,d/3,.9,d/3+2]);if(d>132)B.calc.quad(A.pt(-6,.24),D.pt(-6,.24),D.pt(-3,.24),A.pt(-3,.24),UP,[0,d/3,1,d/3+2])}
  bloqueio(B,Qd(w.quadro(128).pt(2.6,0),w.quadro(128).e.h),0,11);B.par.geo(new T.BoxGeometry(24,7,8),w.quadro(186).m(2,3),0xe0b89a);
  // casa rosa com grade e telhado colonial
  {const c=w0.quadro(136.8),p=preso(w0,c),q=1;B.par.geo(new T.BoxGeometry(10,3.8,9),c.m(L0+9,1.7),0xe6c4b4);telhado(B,c,q,L0+3.6,10.8,9.6,3.6,1.8);for(const a of[-2.6,.2,2.8])jan(B,c,q,L0+3.98,a,1.2,1.2,1.4,0x5a3a2a);frente(B,c,q,L0,10,-.4,.9,0xd9a996);for(let a=-4.9;a<5;a+=.28)B.liso.geo(new T.BoxGeometry(.05,1.2,.05),c.m(L0,1.5,a),0xe6e6e4);B.liso.geo(new T.BoxGeometry(.07,.07,10),c.m(L0,2.1),0xe6e6e4);for(let i=0;i<9;i++)I.ar.push(c.m(L0+1.2,.1,-4.4+i*1.1,r()*6,.8))}
  const arco=(k,c,o={})=>{const W=(o.crop||[0,0,UVde(k)[4]])[2];return lj(preso(w0,w0.quadro(c)),B,{k,s:-W/2,...o})};
  arco('miama',145,{D:10});arco('alter',152,{D:16});{const p=preso(w0,w0.quadro(158.2));placaLoja(p,B,'emil',-3.1,6.2,1,4.5,0xb0487f,2.95)}arco('tende',163.2);arco('nads',168.8);arco('casam',176.6,{crop:[0,0,8.6,4.6]});
  // ponta do estacionamento: arvore antiga, terra e a carroca
  const g=w0.quadro(139);lote(w0,B,reto(w0,103),'asf',-46,-7,100,134,.035);I.oi.push(g.m(-14.6,.1,0,2,1.9),g.m(-17,0,9,1,1.4));for(const a of[-6,0,6])B.liso.geo(new T.CylinderGeometry(2.6,2.9,.12,14),g.m(-14.5,.1,a),0xa9764f);
  {const h=w0.quadro(150);B.mad.geo(new T.BoxGeometry(1.5,.6,2.6),h.m(-12.8,1),0x4f8fa8);for(const x of[-.85,.85])B.liso.geo(new T.TorusGeometry(.42,.07,6,16).rotateY(PI/2),h.m(-12.8+x,.55),0x2b2320);for(const[a,c]of[[3.2,0x8a5a38],[-4.4,0xd9d0c2]]){B.liso.geo(new T.CapsuleGeometry(.32,1,4,8).rotateX(PI/2),h.m(-12.8,1.25,a),c);B.liso.geo(new T.CapsuleGeometry(.16,.6,3,6).rotateX(.7),h.m(-12.8,1.7,a+.85),c);B.liso.geo(new T.BoxGeometry(.2,.24,.55),h.m(-12.8,1.95,a+1.15),c);for(const x of[-.18,.18])for(const z of[-.5,.5])B.liso.geo(new T.CylinderGeometry(.06,.05,.95,5),h.m(-12.8+x,.55,a+z),c)}I.obs.push([h.pt(-12.8,0),1.3])}
  placaAlta(w0,B,106,'plcen',-3.6,-8.4,5.2)}
function muroMercado(w0,B,I,a,b,r){const S=189,E=310,q=-1;for(let s=S;s<E;s+=4){if(s<a||s>=b)continue;const f=w0.quadro(s+2),k=s>=269&&s<285;painel(B,f,-12.6,4,7,k?0xcf8a5c:CB,-1);const A=w0.quadro(s),D=w0.quadro(s+4);B.calc.quad(A.pt(-12.4,.24),D.pt(-12.4,.24),D.pt(-10.8,.24),A.pt(-10.8,.24),UP,[0,s/3,.5,s/3+1.3]);if(s==273||s==277)B.liso.quad(f.pt(-12.2,.3,-1.6),f.pt(-12.2,.3,1.6),f.pt(-12.2,3.4,1.6),f.pt(-12.2,3.4,-1.6),f.R.clone(),undefined,0x3a2a22)}
  for(const[s,c]of[[262,0xe0612c],[266,0xc3202a],[270,0xc3202a],[280,0xc3202a],[286,0xe0612c]])if(s>=a&&s<b)sol(B,I,w0.quadro(s),-9.4,0,c,1.7);
  for(let s=289;s<311;s+=6.4)if(s>=a&&s<b)I.oi.push(w0.quadro(s).m(-9.4,.2,0,r()*6,1.35))}
// a pracinha: pequena, em triangulo, com o tunel de ripas, as palmeiras e a mureta de grama
function pracinha(w0,B,I,r){const w=reto(w0,318),VE=0xb8705a,fim=s=>Math.max(11.4,.78*(369.8-s)-8.6);
  for(let s=320.2;s<345;s+=2){const A=w.quadro(s),D=w.quadro(s+2),x=fim(s),y=fim(s+2);B.reb.quad(A.pt(-7.4,.25),D.pt(-7.4,.25),D.pt(-y,.25),A.pt(-x,.25),UP,[s/4,0,s/4+.5,x/8],VE);B.reb.quad(A.pt(-x,.02),D.pt(-y,.02),D.pt(-y,.25),A.pt(-x,.25),A.R.clone().negate(),[0,0,.3,.03],0xd9d4c8)}{const f=w.quadro(320.2);B.reb.quad(f.pt(-fim(320.2),.02),f.pt(-7.2,.02),f.pt(-7.2,.25),f.pt(-fim(320.2),.25),f.F.clone().negate(),[0,0,1,.03],0xd9d4c8)}
  // canteiro de grama com mureta que sobe
  {const P=(s,l,y)=>w.quadro(s).pt(-l,y),h=t=>.55+.8*t,N=8;for(let i=0;i<N;i++){const t=i/N,u=(i+1)/N,s0=323+t*13,s1=323+u*13,l0=12,m0=12+7.5*(1-t*.8),m1=12+7.5*(1-u*.8);B.liso.quad(P(s0,l0,h(t)),P(s1,l0,h(u)),P(s1,m1,h(u)),P(s0,m0,h(t)),UP,undefined,0x5f8f36);B.par.quad(P(s0,l0-.2,.2),P(s1,l0-.2,.2),P(s1,l0-.2,h(u)+.12),P(s0,l0-.2,h(t)+.12),w.quadro(s0).R.clone(),undefined,0xb0a7a0);B.par.quad(P(s1,m1+.2,.2),P(s0,m0+.2,.2),P(s0,m0+.2,h(t)+.12),P(s1,m1+.2,h(u)+.12),w.quadro(s0).R.clone().negate(),undefined,0xb0a7a0)}const f=w.quadro(323);B.par.quad(f.pt(-19.7,.2),f.pt(-11.8,.2),f.pt(-11.8,.68),f.pt(-19.7,.68),f.F.clone().negate(),undefined,0xb0a7a0);
    I.pal.push(w.quadro(326).m(-15,.6,0,1,.8),w.quadro(329).m(-14.4,.7,0,3,.62),w.quadro(332).m(-13.6,.9,0,2,.5));for(let i=0;i<34;i++)I.cap.push(w.quadro(323.5+r()*11).m(-12.6-r()*4,.75,0,r()*6,.34));for(const s of[326,329,332])I.obs.push([w.quadro(s).pt(-13.6,0),1.6])}
  // arcos de madeira atras
  for(let i=0;i<15;i++){const f=Qd(w.quadro(322.6+i*.86).pt(-(24.4-i*.62),0),w.quadro(322).e.h+.66);B.liso.geo(new T.TorusGeometry(2.1,.09,5,12,PI),f.m(0,.3),0x6e3f2c);if(i<14)for(let k=0;k<8;k++){const t=.25+k*.377;B.mad.geo(new T.BoxGeometry(.26,.05,1.1),f.m(Math.cos(t)*2.16,.3+Math.sin(t)*2.16,.5).multiply(M4().makeRotationZ(t+1.571)),0xffffff)}}
  banco(B,w.quadro(338),-9.4,0);banco(B,w.quadro(341.5),-9.2,0);sol(B,I,w.quadro(321.8),-21.6,0,0xe8b52a,1.5);I.gente2.push(w.quadro(322.4).m(-20.2,.26,0,1,1));I.gente3.push(w.quadro(337).m(-9.8,.26,0,2,1));
  {const f=w.quadro(343.6);B.liso.geo(new T.BoxGeometry(.3,5.6,.3),f.m(-8.4,2.9),0xb9b4aa);redonda(B,f,-8.4,.3,2.4,0)}
  placaAlta(w0,B,321.4,'plpas',-9.2,-7.9,2.5);placaAlta(w0,B,328,'plhos',-3.4,-8,5.4)}
// cruzamento da ponte: em frente a rua segue com a Simone e a Touchic; a esquerda, a ponte
function cruzamento(w0,B,I,r){const w=reto(w0,336),f=w.quadro(369.8),rota2=w0.f.sg==null,sg=Object.create(w0),h=f.e.h-G(67);sg.quadro=s=>Qd(V(f.P.x+Math.sin(h)*(s+1.8),f.P.y,f.P.z-Math.cos(h)*(s+1.8)),h);
  // rua em frente
  lote(w0,B,w,'asf',-7.15,7.15,350,432,.035);for(let d=352;d<432;d+=4){const A=w.quadro(d),D=w.quadro(d+4);for(const q of[-1,1]){if(q<0&&d<385||q>0&&d>379&&d<390)continue;const M=w.quadro(d+2).pt(q*9,0);if(w0.p1.perto(M.x,M.z).d<10.2)continue;B.calc.quad(A.pt(q*7.15,.24),D.pt(q*7.15,.24),D.pt(q*L0,.24),A.pt(q*L0,.24),UP,[0,d/3,1.2,d/3+1.3]);B.calc.quad(A.pt(q*7.15,.03),D.pt(q*7.15,.03),D.pt(q*7.15,.24),A.pt(q*7.15,.24),A.R.clone().multiplyScalar(-q),[0,d/3,.08,d/3+1.3])}}
  lj(w,B,{k:'felip',s:345.8,D:13});lj(w,B,{k:'neias',s:353.4,D:14});lj(w,B,{k:'cirur',s:363.8,D:14});for(const y of[4.4,8.2])for(let l=2;l<13;l+=2.6)B.liso.geo(new T.BoxGeometry(1.3,1.4,.08),w.quadro(379.85).m(L0+l,y),0x46525a);fundosPonte(w,B);lj(w,B,{k:'senho',s:390.4,up:[2,0xc9b9a0]});casas(w,B,0,900,1,400.6,444,'casario',sorteador(621));
  lj(w,B,{k:'simon',s:398.7,q:-1,D:14});lj(w,B,{k:'touch',s:405.9,q:-1,D:14});caixa(w,B,431,14,-1,L0+2,13,-7,11.2,'#cfccc4');B.par.geo(new T.BoxGeometry(30,9,8),w.quadro(452).m(0,4),0xe6d3b0);for(const[l,e]of[[-5,1.5],[1,1.7],[6,1.4]])I.oi.push(w.quadro(440).m(l,0,0,l,e));
  // Rua Barao do Rio Branco, a direita
  {const g=w.quadro(385.4);ruaFechada(w0,B,I,Qd(g.pt(7.15,0),g.e.h+PI/2),8.6,4,1,623,F,1)}
  // Brito Loja 01, virada para a ponte, e a Pink Bijoux na outra ponta
  // o predio faz bico na esquina, entao e montado em cima do canto de verdade
  {const C=w.quadro(386.4).pt(-L0,0),A=sg.quadro(0),W1=w.quadro(0),a=A.F.clone(),b=W1.F.clone(),H=16.2,P=(i,j,y)=>C.clone().addScaledVector(a,i).addScaledVector(b,j).setY(C.y+y),na=A.R.clone().negate(),nb=W1.R.clone(),c=0xe9e9e6;
    B.par.quad(P(0,0,-1.5),P(15,0,-1.5),P(15,0,H),P(0,0,H),na,[0,0,1.2,1.2],c);B.par.quad(P(0,0,-1.5),P(0,12,-1.5),P(0,12,H),P(0,0,H),nb,[0,0,1,1.2],c);B.par.quad(P(15,0,-1.5),P(15,12,-1.5),P(15,12,H),P(15,0,H),a,[0,0,1,1.2],c);B.par.quad(P(0,12,-1.5),P(15,12,-1.5),P(15,12,H),P(0,12,H),b,[0,0,1.2,1.2],c);B.reb.quad(P(0,0,H),P(15,0,H),P(15,12,H),P(0,12,H),UP,[0,0,2,2],0x9b958b);
    face(B,'br1t',P(15,12,.22).addScaledVector(a,.05),b.clone().negate(),a,[]);face(B,'br1s',P(15,0,.22).addScaledVector(na,.04),a.clone().negate(),na,[]);face(B,'br1f',P(0,0,.22).addScaledVector(nb,.04),b,nb,[])}
  {let RP=23.6,an=37.5;const cabe=()=>{const t=h-G(an),g=Qd(V(f.P.x+Math.sin(t)*RP,f.P.y,f.P.z-Math.cos(t)*RP),t);return RP*Math.sin(G(an))-4.7*Math.cos(G(an))>10.6&&[[-4.7,0],[4.7,0],[-4.7,5],[-4.7,9],[4.7,9]].every(([l,a])=>{const p=g.pt(l,0,a);return w0.p1.perto(p.x,p.z).d>(rota2?11.2:0)})};fora:for(RP=23.6;RP<60;RP+=1)for(an of[37.5,32,27,22,18])if(cabe())break fora;
   const t=h-G(an),pk=Object.create(w0);pk.quadro=d=>Qd(V(f.P.x+Math.sin(t)*d,f.P.y,f.P.z-Math.cos(t)*d),t);lote(w0,B,pk,'asf',-12.6,12.6,3,rota2?9:24,.07,undefined,rota2?6.6:3.5);const g=Qd(V(f.P.x+Math.sin(t)*RP,f.P.y,f.P.z-Math.cos(t)*RP),t),R=0xc02a78;B.par.geo(new T.BoxGeometry(9.4,6.4,9),g.m(0,2.2,4.55),R);face(B,'pinkb',g.pt(-4.5,.22,0),g.R.clone(),g.F.clone().negate(),[]);for(let d=5;d<RP;d+=3)for(let l=-13.5;l<13.5;l+=3){const q=Qd(V(f.P.x+Math.sin(t)*d,f.P.y,f.P.z-Math.cos(t)*d),t);if(l+1.5<-(d-9)*.62-2||w0.p1.perto(q.pt(l+1.5,1.5).x,q.pt(l+1.5,1.5).z).d<9.1)continue;B.calc.quad(q.pt(l,.2,0),q.pt(l,.2,3),q.pt(l+3,.2,3),q.pt(l+3,.2,0),UP,[0,d/3,1,d/3+1])}}
  if(!rota2){barraco(sg,B);
    // Rua Clemente Medrado, que passa atras da pracinha
    const c=Object.create(w0),hc=f.e.h-G(142);c.quadro=s=>Qd(V(f.P.x+Math.sin(hc)*s,f.P.y,f.P.z-Math.cos(hc)*s),hc);lote(w0,B,c,'asf',-6.2,6.2,6,96,.03);fecha(w0,B,[[361,7],[372,6]],-1);for(let d=24;d<96;d+=6){const A=c.quadro(d),D=c.quadro(d+6);B.calc.quad(A.pt(6.2,.24),D.pt(6.2,.24),D.pt(9.4,.24),A.pt(9.4,.24),UP,[0,d/3,1,d/3+2])}
    {const v=desvio(c,-1.5);v.costas=1;casas(v,B,0,400,1,32,96,'cidade',sorteador(624))}{const g=c.quadro(36);face(B,'fash',g.pt(9.1,3,2.5),g.F.clone().negate(),g.R.clone().negate(),[])}B.par.geo(new T.BoxGeometry(26,8,8),c.quadro(104).m(0,3.6),0xd9c7a6);for(let i=0;i<5;i++)I.hatch.push(c.quadro(34+i*6).m(-5,.05,0,PI,1.05))
  }else{// a ponte aparece do outro lado do cavalete
    lote(w0,B,sg,'asf',-7.15,7.15,4,118,.03);for(let s=30;s<118;s+=4)ponteCentro(sg,B,s,s+4,1);for(let s=16;s<30;s+=4)for(const q of[-1,1])B.calc.quad(sg.quadro(s).pt(q*7.15,.24),sg.quadro(s+4).pt(q*7.15,.24),sg.quadro(s+4).pt(q*L0,.24),sg.quadro(s).pt(q*L0,.24),UP,[0,s/3,1.2,s/3+1.3]);casas(sg,B,0,400,1,120,170,'casario',sorteador(625));casas(sg,B,0,400,-1,120,170,'casario',sorteador(626));for(let l=-150;l<150;l+=30)B.agua.quad(sg.quadro(48).pt(l,-3.4),sg.quadro(110).pt(l,-3.4),sg.quadro(110).pt(l+30,-3.4),sg.quadro(48).pt(l+30,-3.4),UP)}
  fecha(w0,B,rota2?[[336,6.6],[340.6,6.6],[345.2,6.6],[349.8,6.6],[354.4,6.6],[359,6.6]]:[[358,6.8],[363.4,6.8],[368.8,6.8],[374.2,6.8],[379.4,6]],1);
  sinal(w0,B,331,1);for(let i=0;i<5;i++)I['gente'+(1+i%4)].push(w.quadro(343+i*2.4).m(9.2+r(),.24,0,r()*6,1))}
// o que se ve da ponte: fundos da Simone, da Mae Rainha e do casarao branco, em cima de pilares na beira do rio
function fundosPonte(w,B){for(const[k,s,D,y]of[['simot',398.7,14,-.4],['maert',405.9,14,1.2],['casar',431,15.05,0]]){const W=UVde(k)[4],f=w.quadro(s),N=f.R.clone().negate();face(B,k,f.pt(-L0-D-.06,y,W),f.F.clone().negate(),N,[]);B.par.geo(new T.BoxGeometry(.3,8,W),f.m(-L0-D+.1,y-3.9,W/2),0x77736c)}for(let s=387;s<446;s+=5)B.reb.geo(new T.BoxGeometry(.5,7,.5),w.quadro(s).m(-L0-15.4,-3.6),0x8d877e)}
// na outra ponta da ponte: parede branca, barraco vermelho do hotel e o outdoor rasgado
function barraco(sg,B){const f=sg.quadro(25),c=(l0,l1,a0,a1,y0,y1,k,m='par')=>B[m].geo(new T.BoxGeometry(l1-l0,y1-y0,a1-a0),f.m(-(l0+l1)/2,(y0+y1)/2,(a0+a1)/2),k);
  c(L0,L0+13,-5.2,5,-6,3.3,0x7d2f2b);c(L0-.06,L0+.2,-5.3,5.05,-1,3.35,0xe6e5e0);B.metal.quad(f.pt(-L0+.5,3.3,5.6),f.pt(-L0-13.5,3.3,5.6),f.pt(-L0-13.5,4.3,-5.6),f.pt(-L0+.5,4.3,-5.6),UP,[0,0,4,3],0xe4e6e7);
  c(L0+2.4,L0+4.4,5,5.08,.7,2.4,0x2f6b4c,'liso');c(L0+2.6,L0+4.2,5.02,5.12,1.8,2.2,0xe8efe9,'liso');c(L0+5.2,L0+7.6,5,5.06,.6,2.2,0x3a2f2c,'liso');B.metal.quad(f.pt(-L0-4.8,2.5,5),f.pt(-L0-8,2.5,5),f.pt(-L0-8,2.05,5.9),f.pt(-L0-4.8,2.05,5.9),V(0,.9,.4),[0,0,1,.4],0xffffff);
  const g=sg.quadro(33);B.liso.geo(new T.BoxGeometry(9,4,.12),g.m(-L0-18,1.6),0x7f949c);const r=sorteador(77);for(let i=0;i<16;i++)B.liso.geo(new T.BoxGeometry(.6+r()*1.8,.4+r()*1.1,.02),g.m(-L0-14-r()*8,.2+r()*2.8,.075,(r()-.5)*.02),[0xa9bcc2,0x5f7a86,0xc3cdd0,0x8ea4ad][i%4]);for(const l of[14.4,18,21.6])for(const z of[-.3])B.mad.geo(new T.BoxGeometry(.2,8,.2),g.m(-L0-l,-1.6,z),0x8a7a68)}
// margens do rio: mato fechado, pedra e a fila de casas de tijolo do lado do Mercado
function margens(w0,B,I,r){const alto=w0.det>1,n=alto?330:110;for(let i=0;i<n;i++){const q=i%2?1:-1,s=(q<0?70:44)+r()*(q<0?54:78),l=q*(12+r()*r()*92),f=w0.quadro(s),y=w0.p.relevo(s,l);if(y<-5.4&&r()<.6)continue;I.ar.push(f.m(l,Math.max(y,-4.6)-.1,0,r()*6,(alto?2.4:3.4)+r()*1.8))}
  for(let i=0;i<(alto?26:10);i++){const s=76+r()*44,q=r()<.6?-1:1,l=q*(18+r()*70);I.oi.push(w0.quadro(s).m(l,-5.2,0,r()*6,.95+r()*.5))}for(let i=0;i<(alto?60:20);i++){const s=31+r()*12,l=-(24+r()*70);I.ar.push(w0.quadro(s).m(l,-4.5,0,r()*6,1.2+r()*1.4))}
  for(let i=0;i<(alto?46:18);i++)I[i%3?'ar':'oi'].push(w0.quadro(30+r()*56).m(-(112+r()*60),i%3?-4.4:-5,0,r()*6,i%3?3+r()*2:1.2+r()*.7));
  // laje de pedra que aparece dentro da agua
  for(const[s,l,a,b]of[[46,-15,9,4.6],[43,-22,6,3]])B.reb.geo(new T.CylinderGeometry(1,1.15,1.2,11).scale(a,1,b),w0.quadro(s).m(l,-4.95),0xc99a72);
  for(const q of[-1,1])for(const s of[42,76,110]){const f=w0.quadro(s);B.metal.geo(new T.CylinderGeometry(.08,.1,7.2,8),f.m(q*8.9,3.8),0x8a8d8f);B.liso.geo(new T.BoxGeometry(.7,.09,.45),f.m(q*8.4,7.2),0x3a3f45)}
  // fundos das casas, de tijolo sem reboco, numa linha inclinada como na rua de tras
  const o=w0.quadro(27),c=Qd(o.pt(-20,0),o.e.h-G(75));let d=8,k=0;while(d<150){const W=7.5+r()*5,H=(k<5?8.6:5.4)+r()*(k<5?2.4:5.2),f=Qd(c.pt(0,0,d+W/2),c.e.h),tj=k%5!=2,cor=tj?0xffffff:[0xd9d3c6,0xbfcfcc,0xe2d2a8][k%3];B[tj?'tij':'par'].geo(new T.BoxGeometry(5,H+1.5,W-.06),f.m(0,H/2-.75),cor);B.reb.geo(new T.BoxGeometry(5.05,5.6,W),f.m(.02,-4),k%2?0xb9b4ac:0x8d877e);for(const y of[0,3,6])if(y<H-1.6){B.reb.geo(new T.BoxGeometry(.2,.3,W),f.m(2.5,y-.1),0x8d877e);for(let a=-W/2+1.5;a<W/2-1;a+=2.7)if(r()<.85){B.liso.geo(new T.BoxGeometry(.1,1.1,1.3),f.m(2.5,y+1.6,a),0x2c343a);B.liso.geo(new T.BoxGeometry(.14,.1,1.5),f.m(2.5,y+1.02,a),0xcfcac0)}}
    for(const a of[-W/2+.2,0,W/2-.2])if(tj)B.reb.geo(new T.BoxGeometry(.24,H+1.2,.3),f.m(2.46,H/2-.7,a),0x9a948a);if(k%3==1)B.liso.geo(new T.CylinderGeometry(.7,.6,1,12),f.m(0,H+.6,1),0x2a66b8);else if(k%3==0)B.telha.quad(f.pt(2.9,H,-W/2),f.pt(2.9,H,W/2),f.pt(-2.6,H+1.2,W/2),f.pt(-2.6,H+1.2,-W/2),V(0,1,0).addScaledVector(f.R,.2).normalize(),[0,0,W/3,1.4]);d+=W+(r()<.2?3:.1);k++}
  // do lado do Sao Geraldo, o predio cinza comprido
  {const f=w0.quadro(132);B.par.geo(new T.BoxGeometry(16,15,11),f.m(-34,1.5,5),0x9ba0a2);B.tij.geo(new T.BoxGeometry(16,2,5),f.m(-34,9.8,7.8),0xffffff)}}
const desvio=(w0,d)=>{const w=Object.create(w0);w.quadro=s=>{const f=w0.quadro(s);return Qd(f.pt(d,0),f.e.h)};return w};
export function montaMer(w0,B,I,at,a,b,r){if(b<-20||a>470)return;const ha=(s,fn,f)=>{if(s>=a&&s<b){fn(w0,B,I,r);at.b=Math.max(at.b,f||s+20)}};
  ha(-10.4,esquinaDisparada,48);ha(0,largo,96);ha(104,curva2,182);ha(320,pracinha,352);ha(344,cruzamento,436);
  for(const o of[...MR,...MB])if(o.s>=a&&o.s<b){lj(w0,B,o);at.b=Math.max(at.b,o.s+UVde(o.k)[4])}
  // Seu Pedal: loja de bicicletas embaixo do predio verde-oliva
  ha(189.81,()=>{andares(w0,B,189.8,13.6,1,L0,14,4.5,4,0x8f9070);for(let i=0;i<7;i++)I.bici.push(w0.quadro(191+i*1.5).m(10.1+(i%2)*.25,.24,0,1.35+(i%3)*.12,1))},205);
  ha(60.6,()=>muro(w0,B,60.6,64.8,1,L0,4,0xb0a898),66);ha(65,()=>placaLoja(w0,B,'mundo',65,10.2,1,6.3,0x2a5f9a,3),76);
  ha(203.6,()=>casas(w0,B,0,900,1,203.6,209,'casario',sorteador(631)),210);
  ha(280.2,()=>{muro(w0,B,280.2,288.6,1,L0,2.6,0x8f8d88);const f=w0.quadro(284.4);for(const y of[3,6])B.reb.geo(new T.BoxGeometry(11,.3,8.4),f.m(L0+6.4,y),0x9a948a);B.tij.geo(new T.BoxGeometry(.3,5.8,8.2),f.m(L0+6,3),0xffffff);frente(B,f,1,L0-.04,3.4,.1,2.5,0x6f8f4a,1.4,B.liso)},289);
  ha(323.61,()=>{const f=w0.quadro(323.6);B.par.quad(f.pt(L0,0,-.03),f.pt(L0+16,0,-.03),f.pt(L0+16,14.8,-.03),f.pt(L0,14.8,-.03),f.F.clone().negate(),[0,0,1.6,1.5],0xeeeeec);B.liso.quad(f.pt(L0,3.7,-.05),f.pt(L0+16,3.7,-.05),f.pt(L0+16,5.7,-.05),f.pt(L0,5.7,-.05),f.F.clone().negate(),undefined,0x2540a8);for(const y of[7,10,13])for(const l of[3,8,13])B.liso.geo(new T.BoxGeometry(2.4,1.3,.08),f.m(L0+l,y,-.06),0x3a4c58);for(const l of[4,11])B.liso.geo(new T.BoxGeometry(5.4,2.7,.08),f.m(L0+l,1.7,-.06),0x222c34)},326);
  // lado esquerdo antes da pracinha: rua curta, fechada
  ha(312,()=>{const f=w0.quadro(315.6);lote(w0,B,preso2(w0,f),'asf',-44,-7.2,-4.4,4.4,.035);bloqueio(B,Qd(f.pt(-11.2,0),f.e.h-PI/2),0,8.4)},322);
  for(let s=Math.ceil(a/6)*6;s<b;s+=6)if(s>188&&s<350&&(s<306||s>315)){const f=w0.quadro(s),n=w0.quadro(s+2.6);B.liso.quad(f.pt(-.07,.062),n.pt(-.07,.062),n.pt(.07,.062),f.pt(.07,.062),UP,undefined,0xb8923a)}
  muroMercado(w0,B,I,a,b,r);for(const[s,l]of[[192.5,0],[310.4,1]])if(s>=a&&s<b)faixaPed(w0,B,s,l);
  vida(w0,B,I,a,b,r,47,344,[[108,150]],s=>s>165,cheio(w0.f,w0.f.mer));fundo(w0,B,I,a,b,r,40,5,(s,q)=>q<0||s<185)}
const preso2=(w0,f)=>{const w=Object.create(w0);w.quadro=s=>Qd(f.pt(0,0,s),f.e.h);return w};
// carros parados, motos e gente nas calcadas
function vida(w0,B,I,a,b,r,s0,s1,pula,esq,X){for(let s=Math.ceil(a/6)*6;s<b;s+=6){if(s<s0||s>s1||pula.some(([x,y])=>s>x&&s<y))continue;for(const q of[-1,1]){if(q<0&&!esq(s))continue;if(X.some(([x,y,k])=>k==q&&s>x-5&&s<y+3))continue;const f=w0.quadro(s);if(r()<.5){const t=r();if(t<.4)for(let i=0;i<4;i++)I.moto.push(f.m(q*(8.5+r()*.2),.24,i*.95-1.5,1.571*q+(r()-.5)*.4,1));else I[t<.78?'hatch':t<.93?'picape':'van'].push(f.m(q*8.45,.24,0,(q>0?PI:0)+(r()-.5)*.05,1.05))}if(r()<.42)I['gente'+(1+(r()*4|0))].push(w0.quadro(s+r()*5).m(q*(9.7+r()*.5),.24,0,r()<.5?0:PI,1));if(r()<.05)I.bici.push(w0.quadro(s+3).m(q*10,.24,.4,1.35,1))}}}

// ---------- ponte do Rio Salinas: calcada dos dois lados e guarda-corpo amarelo com tela ----------
export function ponteCentro(w0,B,s,e){const AM=0xd6a02c;for(const q of[-1,1]){const A=w0.quadro(s),D=w0.quadro(e),n=A.R.clone().multiplyScalar(-q),f=w0.quadro((s+e)/2),w=e-s;B.calc.quad(A.pt(q*7.15,.24),D.pt(q*7.15,.24),D.pt(q*9.3,.24),A.pt(q*9.3,.24),UP,[0,s/3,.72,e/3]);B.reb.quad(A.pt(q*7.15,.03),D.pt(q*7.15,.03),D.pt(q*7.15,.24),A.pt(q*7.15,.24),n,[0,0,.5,.03],0xd9d4c8);B.reb.quad(A.pt(q*9.3,-1.5),D.pt(q*9.3,-1.5),D.pt(q*9.3,.3),A.pt(q*9.3,.3),n.clone().negate(),[0,0,.5,.3],0xa9a49a);B.reb.quad(A.pt(q*9.3,-1.5),D.pt(q*9.3,-1.5),D.pt(0,-1.5),A.pt(0,-1.5),V(0,-1,0),[0,0,1,.5],0x77736c);
    for(const y of[.38,1.42])B.liso.geo(new T.BoxGeometry(.1,.1,w+.02),f.m(q*9.15,y),AM);for(const a of[-w/2,0])B.liso.geo(new T.BoxGeometry(.12,1.2,.12),f.m(q*9.15,.86,a),AM);if(w0.det>1)for(let a=-w/2+.2;a<w/2;a+=.2)B.liso.geo(new T.BoxGeometry(.018,1,.018),f.m(q*9.15,.9,a),0x8f8a78);for(let y=.55;y<1.4;y+=w0.det>1?.17:.28)B.liso.geo(new T.BoxGeometry(.02,.02,w),f.m(q*9.15,y),0x8f8a78)}
  if(Math.round(s/4)%6==0){const f=w0.quadro(s);for(const l of[-6,0,6])B.reb.geo(new T.CylinderGeometry(.55,.6,7,12),f.m(l,-4.6),0x9a948a);B.reb.geo(new T.BoxGeometry(17,.9,1.4),f.m(0,-1.7),0x9a948a)}}

// ---------- Avenida Antonio Carlos: ladeira do Sao Geraldo ate a Praca do Museu (contado do cruzamento da ponte) ----------
const E=(L,q)=>L.split(' ').map(t=>{const[k,s,D,n,c,x]=t.split(',');return{k,s:+s,q,D:+D||11,...n?{up:[+n,parseInt(c,16),x?parseInt(x,16):undefined]}:{}}});
const SG=[...E('dmod,127 andre,132.2 maced,138.4 mundi,154.4,9 consf,174.6,15 ladoe,192.2 preta,215.4 cpiz,223.6 merca,231.8,14 alcan,245.4,13 begea,260.6,12 lauzi,293.6,13,2,b9b4ac nort,310.8 conse,320 atemp,326.2 mcxer,341 casco,348.2 cazul,364.4 listr,372.6 agrec,381.8,14 bravo,390.5,14 lara,511.6 c323,527.4 ampla,558.2,14 marce,570.4,14 copi,580.6 ntec,587.8,14 tuqu,618.2,13 casap,672.4 barbe,682.6 fixc,687.8 vescu,720.8 salb,758.2 lcinz,767.4 agrov,774.6,12 vinh2,788.8 bazar2,798 b651,828,14 stua,887.2,13 salib,898.4 bater,922.4,13,1,d8c0a4 salim,936.6,14 palac,986 sabor,1010,14,1,ded9d0 bompr,1024.2,16,2,7cc04a bomp2,1037.3,8,2,d9d2c4,7cc04a',-1),
 ...E('dental,127,12 recor,142.2,12 dsal,153.8,8 dbraf,174.6,13 jmpar,183.8,12,1,c9ccc8 am,193 constl,205.2 casav,214.4 reny,220.6 rosap,228.8 predg,236 ponto,275.8 colon,302 energ,313.2,1 cruz,330,14 saraa,341.2 nenco,358 britm,366.2,14 super,381.4,18 cbran,416.6 toca,575.2 alhan,711.8 mnstu,790.2 agrop,800.4,13,2,8c9298,b9bec2 gota,808.6 c680,814.8 gauch,872.6 miraf,960.6,12,3,dccbb6,7d3a38 aband,1000.2,14 moise,1022.4,12',1)];
// arco de janela ou porta: P(x,y,d) da o ponto na parede
function arco(B,P,N,x,w,y0,y1,vid,mol,gr=1){const R=w/2,yc=y1-R,forma=(e,d,c)=>{const r=R+e;B.liso.quad(P(x-r,y0-(e?.06:0),d),P(x+r,y0-(e?.06:0),d),P(x+r,yc,d),P(x-r,yc,d),N,undefined,c);for(let i=0;i<8;i++){const a=PI*i/8,b=PI*(i+1)/8;B.liso.quad(P(x,yc,d),P(x+Math.cos(a)*r,yc+Math.sin(a)*r,d),P(x+Math.cos(b)*r,yc+Math.sin(b)*r,d),P(x,yc,d),N,undefined,c)}};forma(.12,.03,mol);forma(0,.05,vid);if(gr){for(const u of[-.5,0,.5])B.liso.quad(P(x+u*R-.03,y0,.07),P(x+u*R+.03,y0,.07),P(x+u*R+.03,yc+R*.6,.07),P(x+u*R-.03,yc+R*.6,.07),N,undefined,0xe9e6dc);for(const y of[mix(y0,yc,.5),yc])B.liso.quad(P(x-R,y-.03,.07),P(x+R,y-.03,.07),P(x+R,y+.03,.07),P(x-R,y+.03,.07),N,undefined,0xe9e6dc)}}
// Igreja do Sao Geraldo: fachada comprida virada para a avenida, com o bloco maior na esquina da rua de bloquete
function igrejaSG(w0,B){const f=w0.quadro(449),F=38,BE=0xdcc0a0,BR=0xeae3d6,RO=0xa99f82,TJ=0xffffff,X=s=>s-449,cxa=(s0,s1,l0,l1,y0,y1,c,m='par')=>B[m].geo(new T.BoxGeometry(l1-l0,y1-y0,s1-s0),f.m(-(l0+l1)/2,(y0+y1)/2,X((s0+s1)/2)),c);
  const frt=(s,y,d)=>f.pt(-F+d,y,X(s)),NF=f.R.clone(),lad=(l,y,d)=>f.pt(-l,y,X(469)+d),NL=f.F.clone();
  cxa(430,455,F,F+20,-.6,4.7,BE);cxa(455,469,F,F+24,-.6,6.3,BE);cxa(429.95,469.05,F-.05,F+1,-.6,1.05,RO);cxa(455,469.06,F,F+24,-.6,1.05,RO);
  // beiral de telha da parte baixa e a obra de tijolo por tras
  B.telha.quad(f.pt(-F+.35,4.62,X(430)),f.pt(-F+.35,4.62,X(455)),f.pt(-F-5,6.1,X(455)),f.pt(-F-5,6.1,X(430)),V(0,1,0).addScaledVector(NF,.3).normalize(),[0,0,7,1.6]);
  cxa(436,455,F+7,F+21,4.7,7.6,TJ,'tij');B.reb.quad(f.pt(-F-7,7.6,X(444)),f.pt(-F-7,7.6,X(452)),f.pt(-F-7,10.4,X(448.02)),f.pt(-F-7,10.4,X(447.98)),NF,[0,0,1,.4],0x9a948a);for(const s of[437,441,455])cxa(s-.25,s+.25,F+6.8,F+7.3,4.7,8.5,0x9a948a,'reb');
  // pilastras
  for(const s of[430.3,434.6,439,443.6,448.4,452,455.4,461.8,468.7])cxa(s-.32,s+.32,F-.14,F+.1,-.4,s>455?6.3:4.75,BR);for(const l of[F+.3,F+8,F+16,F+23.6])cxa(468.9,469.14,l-.32,l+.32,-.4,6.3,BR);
  // balaustrada de bolas e pinaculos
  const bal=(p0,p1,y)=>{const d=p1.clone().sub(p0),n=d.length(),g=Qd(p0.clone().lerp(p1,.5),Math.atan2(d.x,-d.z));for(const[q,h]of[[y,.16],[y+.62,.14]])B.par.geo(new T.BoxGeometry(.3,h,n),g.m(0,q-g.P.y+f.P.y+h/2),BR);const k=Math.max(1,Math.round(n/.72));for(let i=0;i<k;i++){const a=-n/2+(i+.5)*n/k;if(w0.det>1)B.liso.geo(new T.TorusGeometry(.2,.055,6,12).rotateY(PI/2),g.m(0,y-g.P.y+f.P.y+.4,a),BR);B.par.geo(new T.BoxGeometry(.14,.5,.13),g.m(0,y-g.P.y+f.P.y+.38,a+n/k/2),BR)}};
  bal(frt(455,0,-.15),frt(469,0,-.15),6.3);bal(lad(F,0,-.15),lad(F+24,0,-.15),6.3);bal(frt(430,0,-.15),frt(438.6,0,-.15),4.7);
  const pina=(s,l,y,e=1)=>{B.par.geo(new T.BoxGeometry(.62*e,1.05*e,.62*e),f.m(-l,y+.5*e,X(s)),BR);B.liso.geo(new T.ConeGeometry(.52*e,.85*e,4).rotateY(PI/4),f.m(-l,y+1.42*e,X(s)),0xa59a84);B.liso.geo(new T.SphereGeometry(.1*e,8,6),f.m(-l,y+1.9*e,X(s)),0xa59a84)};
  for(const s of[455.4,461.8,468.7])pina(s,F+.1,6.3);for(const l of[F+8,F+16,F+23.6])pina(468.7,l,6.3);pina(430.4,F+.1,4.7);pina(434.6,F+.1,4.7);
  // torrinha do sino com a cruz
  cxa(440,442.6,F-.1,F+2.5,4.6,8,BR);for(const x of[-.55,.55])arco(B,(a,y,d)=>f.pt(-F+.1+d,y,X(441.3)+a),NF,x,.5,5.8,7.2,0x2f3438,0xd8cfbc,0);for(const l of[F+.7,F+1.7])arco(B,(a,y,d)=>f.pt(-l+a,y,X(442.6)+d),NL,0,.5,5.8,7.2,0x2f3438,0xd8cfbc,0);
  B.liso.geo(new T.ConeGeometry(2.05,2.1,4).rotateY(PI/4),f.m(-F-1.2,9.05,X(441.3)),0xb3a68c);B.liso.geo(new T.BoxGeometry(.18,1.9,.18),f.m(-F-1.2,10.9,X(441.3)),0x46586a);B.liso.geo(new T.BoxGeometry(.18,.18,1.15),f.m(-F-1.2,11.2,X(441.3)),0x46586a);
  // portas, janelas e escada
  const P=(a,y,d)=>frt(a,y,d),VI=0x55606a;
  for(const s of[437,446]){B.liso.quad(P(s-1.1,.5,.04),P(s+1.1,.5,.04),P(s+1.1,3.4,.04),P(s-1.1,3.4,.04),NF,undefined,0x2f2b28);for(let i=0;i<3;i++)B.reb.geo(new T.BoxGeometry(.5*(3-i),.2,3.4),f.m(-F+.25*(3-i),.3+i*.2,X(s)),0x8d8b86)}
  for(const s of[432.4,441.2,450.2,453.6])B.liso.quad(P(s-.45,1.6,.04),P(s+.45,1.6,.04),P(s+.45,2.9,.04),P(s-.45,2.9,.04),NF,undefined,0x4a5258);
  B.liso.quad(P(447.6,1.5,.5),P(450.8,1.5,.5),P(450.8,3.8,.5),P(447.6,3.8,.5),NF,undefined,0xe6e8ea);
  arco(B,P,NF,457.3,1.1,1.8,3.6,VI,BR);arco(B,P,NF,459.8,1.1,1.8,3.7,VI,BR);arco(B,P,NF,464.2,1.35,.5,3.9,VI,BR);arco(B,P,NF,467,.9,1.8,3.7,VI,BR);
  for(const[l,y0,y1,w]of[[F+3.5,1.8,3.7,.9],[F+11.5,1.8,3.7,.9],[F+13.6,.4,3.4,1.1],[F+19.5,1.8,3.7,.9],[F+11.5,4.3,5.7,.8],[F+19.5,4.3,5.7,.8]])arco(B,(a,y,d)=>lad(l+a,y,d),NL,0,w,y0,y1,VI,BR,y0<4);
  cxa(455.5,469.02,F+24,F+34,-.6,8.6,TJ,'tij')}
function painelNatal(w0,B,s,l,ry){const f=w0.quadro(s),g=Qd(f.pt(l,0),f.e.h-ry);B.liso.geo(new T.BoxGeometry(3.1,4.3,.12),g.m(0,3.9),0x26262b);for(const x of[-1.35,1.35])B.liso.geo(new T.BoxGeometry(.12,2.2,.12),g.m(x,.9),x<0?0x5a3a2a:0x9aa0a4);
  for(const z of[-1,1]){const k=Qd(g.pt(0,0,.09*z),g.e.h+(z>0?-PI/2:PI/2));F3.letreiroRua(B,k,-1,0,0,2.05,2.7,.85,'Feliz Natal');B.liso.geo(new T.OctahedronGeometry(.42).scale(.35,1.5,1),g.m(0,4.6,.08*z,PI/2),0xf2c14e);B.liso.geo(new T.OctahedronGeometry(.42).scale(.35,.55,1.7),g.m(0,4.6,.08*z,PI/2),0xf2c14e)}}
function pracaIgreja(w0,B,I,r){const q4=(m,s0,s1,l0,l1,y,c,uv)=>{const A=w0.quadro(s0),D=w0.quadro(s1);B[m].quad(A.pt(-l0,y),D.pt(-l0,y),D.pt(-l1,y),A.pt(-l1,y),UP,uv||[s0/7,l0/7,s1/7,l1/7],c)};
  for(let s=416;s<470;s+=3)for(let l=10.8;l<38;l+=3.4)q4('hexR',s,Math.min(s+3,470),l,l+3.4,.24,0xe0c8b4,[.03+(l%14)/15*.4,s/15,.03+(l%14)/15*.4+.2,s/15+.2]);
  // brita com capim e o piso de cimento
  for(let s=451;s<465;s+=2){const t=(s-451)/14,k=Math.sin(PI*(t*.86+.07));q4('asf',s,s+2,20-7*k,20+6*k,.262)}for(let s=459;s<469;s+=2)q4('reb',s,s+2,31-(s-459)*.7,37.6,.258,0xb9b6ae);moitas(w0,I,451,465,-25,-13,w0.det>1?26:10,r,.16);
  // canteiros com mureta, cerca viva e arvores altas
  for(const[s0,s1,l0,l1]of[[419,431,12,21],[433.5,447,12,22],[419,431,24,33]]){const f=w0.quadro((s0+s1)/2),l=-(l0+l1)/2;B.reb.geo(new T.BoxGeometry(l1-l0,.6,s1-s0),f.m(l,.4),0xd9cdbb);B.liso.geo(new T.BoxGeometry(l1-l0-.5,.1,s1-s0-.5),f.m(l,.72),0x7a5a3c);for(let i=0;i<(w0.det>1?56:24);i++){const e=r()<.5;I.ar.push(f.m(l+(e?(r()<.5?-1:1)*(l1-l0-1.2)/2:(r()-.5)*(l1-l0-1.2)),.6,e?(r()-.5)*(s1-s0-1):(r()<.5?-1:1)*(s1-s0-1.2)/2,r()*6,.62+r()*.25))}for(let i=0;i<3;i++)I.oi.push(f.m(l+(r()-.5)*4,.6,(i-1)*4,r()*6,1.7+r()*.7));I.obs.push([f.pt(l,0,-3),3.4],[f.pt(l,0,3),3.4])}
  I.pal.push(w0.quadro(432).m(-23,.3,0,1,1.3));I.oi.push(w0.quadro(434).m(-27,.2,0,1,1.8));
  igrejaSG(w0,B);painelNatal(w0,B,421,-12.8,.35);painelNatal(w0,B,467,-13.6,-.25);
  // tendas azuis na frente da igreja
  for(const[s,l]of[[446.5,27.5],[449.5,32.6],[456.5,31],[461.6,33.6]]){const f=w0.quadro(s);for(const x of[-2.2,2.2])for(const z of[-2.2,2.2])B.liso.geo(new T.BoxGeometry(.08,2.7,.08),f.m(-l+x,1.55,z),0x8d9296);B.liso.geo(new T.BoxGeometry(4.5,.36,4.5),f.m(-l,2.9),0x223a6e);B.liso.geo(new T.ConeGeometry(3.25,1.25,4).rotateY(PI/4),f.m(-l,3.7),0x26447e)}
  I.oi.push(w0.quadro(464.6).m(-30.2,.2,0,1,1.15));for(const[l,e]of[[33.6,1.75],[47,1.45],[58,1.5]]){I.pal.push(w0.quadro(469.2).m(-l,.1,0,l,e));B.liso.geo(new T.CylinderGeometry(.3,.34,1.3,10),w0.quadro(469.2).m(-l,.8),0xdedad2)}
  for(const[s,n]of[[434.6,3],[440,3],[449,4]])for(let i=0;i<n;i++)I.ar.push(w0.quadro(s+i*.9).m(-36.7,.2,0,r()*6,.8));
  // ponto de onibus e o cartaz da festa
  {const f=w0.quadro(453);B.metal.geo(new T.CylinderGeometry(.04,.05,3,8),f.m(-8.4,1.7),0x4a4f55);B.liso.geo(new T.BoxGeometry(.75,.95,.05),f.m(-8.4,2.9),0x23508c);B.liso.geo(new T.BoxGeometry(.6,.42,.07),f.m(-8.4,3.02),0xeef1f4);B.liso.geo(new T.BoxGeometry(.44,.2,.09),f.m(-8.4,3.04),0x22262a);const g=w0.quadro(449.6);B.liso.geo(new T.BoxGeometry(.06,1.9,1.5),g.m(-11,2.2,0,-1.1),0xe3d29a);for(const z of[-.7,.7])B.liso.geo(new T.BoxGeometry(.08,1.6,.08),g.m(-11+z*.89,.8,-z*.45),0xb7a27c)}
  // rua de bloquete ao lado da igreja, com o tapume da obra
  for(let l=7.15;l<74;l+=3.6)q4('hexR',470,478,l,l+3.6,.045,undefined,[.03,l/15,.03+8/15,l/15+.24]);for(const s of[470,478])for(let l=9;l<72;l+=6){const f=w0.quadro(s);B.calc.quad(f.pt(-l,.24,s==470?-1.4:0),f.pt(-l-6,.24,s==470?-1.4:0),f.pt(-l-6,.24,s==470?0:1.4),f.pt(-l,.24,s==470?0:1.4),UP,[0,l/3,.5,l/3+2]);B.reb.quad(f.pt(-l,0),f.pt(-l-6,0),f.pt(-l-6,.24),f.pt(-l,.24),f.F.clone().multiplyScalar(s==470?1:-1),[0,0,1,.03],0xcfc4b2)}
  {const c=w0.quadro(474),g=Qd(c.pt(-7.15,0),c.e.h-PI/2);bloqueio(B,g,4.2,7.7);const f=w0.quadro(479.4);for(let l=15;l<34;l+=.42)B.metal.geo(new T.BoxGeometry(.24,2.7,.1),f.m(-l,1.5),0xd9dcde);B.metal.geo(new T.BoxGeometry(19,2.7,.05),f.m(-24.5,1.5,.05),0xb9bdc0);B.tij.geo(new T.BoxGeometry(16,3.4,.25),f.m(-24.5,3.2,1.6),0xffffff);for(const l of[17,24,31])B.reb.geo(new T.BoxGeometry(.4,6.6,.4),f.m(-l,3,1.6),0x9a948a);
    const y=Object.create(w0);y.quadro=d=>Qd(g.pt(0,0,d),g.e.h);casas(y,B,-1e3,1e3,1,29,68,'casario',sorteador(701),4.05-10.9+.05);I.hatch.push(g.m(-2.9,.06,29,PI,1.05),g.m(-2.9,.06,35,PI,1.05),g.m(2.9,.06,40,0,1.05));I.oi.push(g.m(2,0,79,1,1.7));B.par.geo(new T.BoxGeometry(24,5,8),g.m(0,1.4,86),0xf0ece2)}
  for(const[s,l]of[[432.5,23],[447.8,24.5],[432.5,29]])banco(B,w0.quadro(s),-l,0);for(let i=0;i<9;i++)I['gente'+(1+i%4)].push(w0.quadro(418+r()*50).m(-(23+r()*13),.24,0,r()*6,1))}
const HOU=(w0,B,s,w,q,c)=>{const f=w0.quadro(s+w/2);frente(B,f,q,L0,w,-.4,1,c);B.par.geo(new T.BoxGeometry(9,3.7,w-1),f.m(q*(L0+7),1.7),c);telhado(B,f,q,L0+2,10,w-.6,3.5,1.7);for(let a=-w/2+2;a<w/2-1;a+=2.8)jan(B,f,q,L0+2.48,a,1.1,1.2,1.3,0x3f4a52);for(let a=-w/2+.2;a<w/2;a+=.3)B.liso.geo(new T.BoxGeometry(.05,1.1,.05),f.m(q*L0,1.5,a),0xe6e6e4)};
const GS=[
 [137.8,(w0,B)=>{const f=w0.quadro(145),q=-1,L=L0+2.4;caixa(w0,B,138,14,q,L,9,4,9.4,'#e9c68a');face(B,'fazen',f.pt(-L+.02,4.7,-7),f.F.clone(),f.R.clone(),[]);telhado(B,f,q,L-.4,10,14,9.3,1.5)},152],
 [147.6,(w0,B)=>{const f=andares(w0,B,147.6,6.6,-1,L0,14,-.6,3,0xe3ddcf);vitrine(B,f,-1,L0-.03,6.2);face(B,'shelt',f.pt(-L0+.1,3.1,-2.5),f.F.clone(),f.R.clone(),[])},155],
 [174.61,(w0,B)=>{lado(w0,B,'conss',174.6,-1);lado(w0,B,'dbras',174.6,1)},176],[293.61,(w0,B)=>{lado(w0,B,'lauzs',293.6,-1)},295],
 [416.01,pracaIgreja,480],
 [480,(w0,B,I)=>{for(let s=478.4;s<500;s+=3.6){const A=w0.quadro(s),D=w0.quadro(Math.min(s+3.6,500));B.reb.quad(A.pt(-10.8,.2),D.pt(-10.8,.2),D.pt(-25,.2),A.pt(-25,.2),UP,[s/6,0,s/6+.6,2],0xa9a49a)}lj(w0,B,{k:'chave',s:487,q:-1,L:24,D:12});muro(w0,B,498.2,500.2,-1,20,2.6,0xb0aaa0);const f=w0.quadro(494);I.picape.push(f.m(-14.6,.2,0,.2,1.1));I.hatch.push(f.m(-15,.2,-7,.4,1.05))},502],
 [500.4,(w0,B)=>{const s=500.4,w=11,q=-1,f=w0.quadro(s+w/2);caixa(w0,B,s,w,q,L0+2.4,10,-.4,3.4,'#b5674a');B.tij.quad(f.pt(-L0-2.36,.2,-5.5),f.pt(-L0-2.36,.2,5.5),f.pt(-L0-2.36,5.4,5.5),f.pt(-L0-2.36,5.4,-5.5),f.R.clone(),[0,0,5,3]);for(const y of[3.3,5.4])B.reb.geo(new T.BoxGeometry(1.4,.3,11),f.m(-L0-1.8,y),0x9a948a);for(let a=-5.4;a<5.5;a+=.36)B.metal.geo(new T.BoxGeometry(.1,2.2,.2),f.m(-L0,1.2,a),0xffffff);B.metal.geo(new T.BoxGeometry(.05,2.2,11),f.m(-L0-.05,1.2),0xffffff)},512],
 [519.8,(w0,B)=>HOU(w0,B,519.8,7.4,-1,0xe6d2ae),528],[543.6,(w0,B)=>{muro(w0,B,543.6,549.8,-1,L0,2.4,0xffffff,'tij');andares(w0,B,550,8,-1,L0,12,-.4,2,0x8b8d90)},559],
 [596,(w0,B)=>{const f=andares(w0,B,596,14,-1,L0,16,-.4,5,0xdfd3c0,0xe9e2d4);vitrine(B,f,-1,L0-.05,13.6)},611],[610.2,(w0,B)=>{const f=andares(w0,B,610.2,7.8,-1,L0,12,-.4,2,0xd9c7a6);vitrine(B,f,-1,L0-.05,7.4)},619],
 [627.4,(w0,B)=>muro(w0,B,627.4,637,-1,L0,2.8,0xe0cfb4),638],
 [637.2,(w0,B)=>{const s=637.2,w=11.6,f=w0.quadro(s+w/2);caixa(w0,B,s,w,-1,L0,9,-.4,3.7,'#ecdcae');frente(B,f,-1,L0-.01,w,-.4,3.7,0xecdcae);telhado(B,f,-1,L0-.5,10,w,3.6,1.7);for(let i=0;i<5;i++){const a=-w/2+1.4+i*2.2,p=i==2;jan(B,f,-1,L0-.02,a,p?.2:1,1.1,p?2.6:1.7,0x2f7f96)}},649],
 [649.2,(w0,B)=>{const s=649.2,w=12.6,f=andares(w0,B,s,w,-1,L0,16,-.4,5,0xd9c4ac);for(let y=2.7;y<15;y+=3){B.par.geo(new T.CylinderGeometry(3,3,.5,20,1,false,0,PI).rotateY(0),f.m(-L0,y+.1,3.4),0xcbb394);B.liso.geo(new T.CylinderGeometry(2.95,2.95,.8,20,1,true,0,PI),f.m(-L0,y+.7,3.4),0xa9c6c8)}vitrine(B,f,-1,L0-.05,w-.4)},662],
 [662.2,(w0,B)=>HOU(w0,B,662.2,10,-1,0xe0c79c),673],
 [712,(w0,B)=>{muro(w0,B,712,720.6,-1,L0,2.6,0xffffff,'tij')},721],
 [744.4,(w0,B)=>{for(let s=744.4;s<752;s+=.4)B.metal.geo(new T.BoxGeometry(.1,2.4,.24),w0.quadro(s).m(-L0,1.3),0xb9bcbe);const f=w0.quadro(748.4);B.metal.geo(new T.BoxGeometry(.05,2.4,7.8),f.m(-L0-.06,1.3),0xc9cccd);HOU(w0,B,752.2,5.8,-1,0xe2cfa8)},759],
 [806.2,(w0,B)=>muro(w0,B,806.2,814.8,-1,L0,3,0xc9b99c),816],
 [905.6,(w0,B)=>{muro(w0,B,905.6,911,-1,L0,2.7,0x8c949b);const s=911.2,w=11,f=w0.quadro(s+w/2);caixa(w0,B,s,w,-1,L0,9,-.4,3.7,'#dcc8a0');frente(B,f,-1,L0-.01,w,-.4,3.7,0xdcc8a0);telhado(B,f,-1,L0-.5,10,w,3.6,1.7);for(let i=0;i<4;i++)jan(B,f,-1,L0-.02,-w/2+1.5+i*2.6,i==1?.2:1,1.1,i==1?2.6:1.6,0x4a3528)},923],
 [960.4,(w0,B,I,r)=>{for(let s=960.4;s<976;s+=5.2){const f=w0.quadro(s+2.6);B.tij.geo(new T.BoxGeometry(.25,3,5.2),f.m(-26,1.4),0xffffff)}moitas(w0,I,961,975.6,-25,-11,90,r,.8);const g=w0.quadro(968);B.liso.quad(g.pt(-10.8,.2,-7.6),g.pt(-10.8,.2,7.6),g.pt(-26,.2,7.6),g.pt(-26,.2,-7.6),UP,undefined,0x8a8a4c)},977],
 [998.6,(w0,B)=>{const f=andares(w0,B,998.6,11.2,-1,L0,13,-.4,2,0xe3d6bd);vitrine(B,f,-1,L0-.05,10.8)},1011],
 // lado direito
 [199.4,(w0,B)=>{muro(w0,B,199.4,205,1,L0,3.4,0xffffff,'tij')},206],
 [321.4,(w0,B,I)=>{muro(w0,B,321.4,329.8,1,L0,2.6,0xd6cbb6);I.oi.push(w0.quadro(325).m(13.4,.2,0,1,1.5))},331],
 [348.6,(w0,B)=>{const f=andares(w0,B,348.6,9.2,1,L0,12,-.4,2,0xc9cdd0);vitrine(B,f,1,L0-.05,8.8)},359],
 [401.6,(w0,B)=>muro(w0,B,401.6,405.6,1,L0,2.6,0xd9d6cf),406.5],
 [426.8,(w0,B)=>{const s=426.8,f=w0.quadro(s+5);caixa(w0,B,s,10,1,L0,11,-.4,4.6,'#a8252a');frente(B,f,1,L0-.01,10,-.4,4.6,0xa8252a);vitrine(B,f,1,L0,10);muro(w0,B,437,470,1,L0,2.8,0xb0a084);HOU(w0,B,450,12,1,0xe2cfa8)},471],
 [478.6,(w0,B)=>{const s=478.6,w=17,f=w0.quadro(s+w/2);caixa(w0,B,s,w,1,L0,18,-.4,7.6,'#f1f1ef');frente(B,f,1,L0-.01,w,-.4,7.6,0xf3f3f1);frente(B,f,1,L0-.03,w-3,3.6,4.8,0x3f5f66,1,B.liso);face(B,'cpast',f.pt(L0-.06,5.5,5.4),f.F.clone().negate(),f.R.clone().negate(),[]);frente(B,f,1,L0-.03,2.4,.2,2.7,0x4f6f78,-6.6,B.liso);const g=w0.quadro(500);caixa(w0,B,496,8,1,L0,10,-.4,3.6,'#bfe0de');frente(B,g,1,L0-.01,8,-.4,3.6,0xbfe0de);for(const a of[-2.4,.2,2.8])frente(B,g,1,L0-.04,2,.3,2.9,0x5fa3a0,a,B.liso);telhado(B,g,1,L0-.3,10.6,8,3.5,1.5)},505],
 [516.6,(w0,B)=>{const s=516.6,f=w0.quadro(s+6);caixa(w0,B,s,12,1,L0+2.6,12,-.4,5.4,'#d9d8cd');frente(B,f,1,L0+2.58,12,-.4,5.4,0xd9d8cd);frente(B,f,1,L0+2.5,1.6,-.4,5.8,0xb09a86,-5.2);muro(w0,B,s,s+12,1,L0,2.6,0xe6e2d8);frente(B,f,1,L0-.05,3.2,.1,2.5,0x4a5056,1,B.liso)},530],
 [556,(w0,B)=>{const s=556,f=w0.quadro(s+5);caixa(w0,B,s,10,1,L0,10,-.4,4,'#35c24a');frente(B,f,1,L0-.01,10,-.4,4,0x35c24a);frente(B,f,1,L0-.04,5.4,.2,2.8,0x1b2420,-1.4,B.liso);frente(B,f,1,L0-.04,1.2,.2,2.6,0x1f8a34,3.4,B.liso)},567],
 [584.6,(w0,B)=>{placaLoja(w0,B,'otire',584.6,8.6,1,5.2,0xeeece6,3.1);andares(w0,B,584.6,8.6,1,L0,11,5.2,1,0xc9a58c,0x5b3a34)},594],
 [636,(w0,B)=>{const f=andares(w0,B,636,10,1,L0,13,-.4,2,0x9aa0a4);frente(B,f,1,L0-.05,9,.1,2.9,0x2f5a52,0,B.liso);B.par.geo(new T.BoxGeometry(2,.4,11),f.m(L0-.4,6.2),0xe6e6e2)},647],
 [664,(w0,B)=>{const f=w0.quadro(671);caixa(w0,B,664,14,1,L0,12,-.4,7.6,'#a86a4c');B.tij.quad(f.pt(L0-.02,3.4,7),f.pt(L0-.02,3.4,-7),f.pt(L0-.02,7.6,-7),f.pt(L0-.02,7.6,7),f.R.clone().negate(),[0,0,6,2.4]);frente(B,f,1,L0-.01,14,-.4,3.4,0x8d949b);vitrine(B,f,1,L0-.03,13);},686],
 [704.4,(w0,B,I)=>{muro(w0,B,704.4,711.6,1,L0,3,0xe9e4da);I.ro.push(w0.quadro(700).m(9.6,.2,0,1,.7))},713],
 // escola do muro branco, com o portao listrado
 [752,(w0,B,I,r)=>{muro(w0,B,752,790,1,L0,3.4,0xeeeae6);const f=w0.quadro(772),n=f.R.clone().negate();B.par.quad(f.pt(L0-.06,.2,3.4),f.pt(L0-.06,.2,-3.4),f.pt(L0-.06,3.6,-3.4),f.pt(L0-.06,3.6,3.4),n,undefined,0xf1eef0);B.par.quad(f.pt(L0-.06,3.6,3.4),f.pt(L0-.06,3.6,-3.4),f.pt(L0-.06,5.2,-.02),f.pt(L0-.06,5.2,.02),n,undefined,0xf1eef0);B.liso.geo(new T.BoxGeometry(1.2,.35,3.6),f.m(L0-.5,3),0xe07a3c);for(const z of[-1.5,1.5])B.liso.geo(new T.BoxGeometry(.7,2.8,.4),f.m(L0-.3,1.5,z),0xe07a3c);for(let i=0;i<12;i++)B.liso.geo(new T.BoxGeometry(.06,2.6,.18),f.m(L0-.1,1.5,-1.2+i*.22),[0xd8433a,0xf0c23a,0x3f8fc4,0x4faa5a,0xf4f2ee][i%5]);B.par.geo(new T.BoxGeometry(12,5,30),f.m(L0+13,2.4,2),0xdfb48c);telhado(B,Qd(f.pt(0,0,2),f.e.h),1,L0+7,12.6,30,4.9,1.8)},792],
 [829.6,(w0,B)=>{const f=w0.quadro(834);HOU(w0,B,829.6,9,1,0x8fd07a)},839],[883.8,(w0,B)=>{const f=w0.quadro(889);caixa(w0,B,883.8,10,1,L0,13,-.4,5.8,'#b58a60');frente(B,f,1,L0-.01,10,-.4,5.8,0xb58a60);frente(B,f,1,L0-.04,5,.1,3.6,0x26241f,-1,B.liso)},895],
 [960.61,(w0,B)=>lado(w0,B,'miras',960.6,1),962],[970,(w0,B,I)=>{muro(w0,B,970,976,1,L0,2.8,0xe0d6c4);HOU(w0,B,976.2,8,1,0x9ad84a);const f=andares(w0,B,984.4,9.8,1,L0,12,-.4,2,0xe0a052);vitrine(B,f,1,L0-.05,9.4)},995],
 [1046,(w0,B,I)=>{I.oi.push(w0.quadro(1066).m(14.6,.1,0,1,2.5));const f=w0.quadro(1043.6),k='lourd';face(B,k,f.pt(8.6,.6,0),f.R.clone(),f.F.clone().negate(),[]);B.liso.geo(new T.BoxGeometry(1.5,1.4,.05),f.m(9.35,1.3,.05),0xdedcd6);for(const x of[8.7,10])B.liso.geo(new T.BoxGeometry(.05,.7,.4),f.m(x,.4,.04),0x222)},1048]];
// o que ja tem dono em cada lado, para completar o resto com casas
const FEITO=[[137.8,154.2,-1],[416,500,-1],[500.4,511.5,-1],[519.8,527.2,-1],[543.6,558,-1],[596,618,-1],[627.4,672.2,-1],[712,720.6,-1],[744.4,758,-1],[806.2,814.8,-1],[905.6,922.2,-1],[960.4,976,-1],[998.6,1009.9,-1],[199.4,205,1],[321.4,329.8,1],[348.6,357.8,1],[401.6,405.8,1],[416.6,504.2,1],[516.6,528.8,1],[556,566,1],[584.6,593.3,1],[636,646,1],[664,684,1],[697,711.6,1],[752,790,1],[829.6,838.8,1],[883.8,893.8,1],[970,994.3,1]];
export function montaSG(w0,B,I,at,a,b,r){const fim=w0.f.av==null?1e9:1046.5;if(a<=28&&b>28){margens(w0,B,I,sorteador(907));at.b=Math.max(at.b,150)}if(b<100||a>=fim)return;
  for(const o of SG)if(o.s>=a&&o.s<b){const w=UVde(o.k)[4];lj(w0,B,o);at.b=Math.max(at.b,o.s+w);if(o.s>250&&o.s<420)base(w0,B,o.s,w,o.q,L0,Math.min(o.D,11))}
  for(const[s,fn,e]of GS)if(s>=a&&s<b){fn(w0,B,I,r);at.b=Math.max(at.b,e||s+15)}
  const X=[...cheio(w0.f,w0.f.sg),...FEITO,...SG.map(o=>[o.s,o.s+UVde(o.k)[4],o.q])];for(const q of[-1,1])livres(X,q,126.4,Math.min(1046,w0.p1.fim-w0.f.sg-10)).forEach(([x,y])=>casas(w0,B,a,b,q,x,y,'casario',sorteador(Math.round(x*3)+q)));
  // arvores
  const R=X.filter(x=>x[2]>0&&cheio(w0.f,w0.f.sg).some(c=>c[0]==x[0]&&c[1]==x[1])&&x[1]-x[0]<13);if(a<720&&b>420){const o=[[405,418],[506,518]];oitis(w0,I,1,Math.max(a,424),Math.min(b,560),8.6,9.1,1.5,r,o);oitis(w0,I,1,Math.max(a,561),Math.min(b,632),10.5,9.2,1.15,r)}if(a<800&&b>756)oitis(w0,I,1,Math.max(a,756),Math.min(b,788),9.5,9.1,1.6,r,[[768,776]]);for(const[s,e]of[[838,1.25],[844,1],[900,1.3],[978,.9]])if(s>=a&&s<b)I.oi.push(w0.quadro(s).m(9.3,.2,0,s,e));
  for(const[s,k,l,p]of[[132,'plpol',4.4,8.4],[474,'plmus',4.6,8.5],[704,'plgin',4.6,8.5],[1002,'plbah',4.6,8.5]])if(s>=a&&s<b)placaAlta(w0,B,s,k,l,p,5.4);for(const s of[157,453,1041])if(s>=a&&s<b)sinal(w0,B,s,1);if(446>=a&&446<b)sinal(w0,B,446,-1);
  for(const[s,l]of[[177,0],[449.5,2],[764,0],[1043,2]])if(s>=a&&s<b)faixaPed(w0,B,s,l);for(const s of[379,985])if(s>=a&&s<b)redonda(B,w0.quadro(s),8.6,0,2.5,0,1);
  // tachoes laranja na faixa do meio
  for(let s=Math.max(Math.ceil(a/7)*7,129);s<Math.min(b,1040);s+=7){if([177,449.5,764].some(x=>Math.abs(s-x)<4.5))continue;const f=w0.quadro(s);B.liso.geo(new T.BoxGeometry(.28,.07,.16),f.m(0,.09),0xe58a22)}
  // uma faixa de bloquete logo na saida da ponte
  if(a<=127&&b>127)for(let s=127;s<134;s+=3.5){const A=w0.quadro(s),D=w0.quadro(s+3.5);for(const l of[-7,0])B.hexR.quad(A.pt(l,.064),D.pt(l,.064),D.pt(l+7,.064),A.pt(l+7,.064),UP,[.03,s/15,.47,(s+3.5)/15])}
  vida(w0,B,I,a,b,r,128,1036,[],s=>s<416||s>478,cheio(w0.f,w0.f.sg).filter(c=>c[1]-c[0]<12.5));fundo(w0,B,I,a,b,r,34,8,(s,q)=>s<60||q<0&&s>405&&s<480)}
