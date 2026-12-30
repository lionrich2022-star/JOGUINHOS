// Ruas de Salinas que saem do caminho: nome e lugar tirados do Google Maps e das fotos de Wesley.
// Cada rua: [comeco, fim, lado (-1 esquerda, 1 direita), nome, jeito]. A entrada aparece, mas fica fechada por cavaletes.
import * as T from '../lib/three.js';
import {sorteador} from './util.js';
import {tela,tex} from './texturas.js';
import {larguraFlo as Wo,ROT,FIM_FLO} from './pista.js';
export const RUAS={
 flo:[[-76,-67,1,'Rua Professor José Miranda'],[-14,-5,-1,'Rua Oscar Mendes Gandra'],[-14,-5,1,'Rua Oscar Mendes Gandra'],[57,66,-1,'Rua Jovina Cruz'],[118.6,126.2,-1,'Rua Ouro Preto'],[117,126,1,'Rua Ouro Preto'],
  [188,200,-1,'Rua Amantina Pinho'],[188,200,1,'Rua Amantina Pinho'],[488,498,-1,'Rua Ver. Corinto Pereira de Castro'],[488,498,1,'Rua Ver. Corinto Pereira de Castro'],[540,549,-1,'Rua Abdênago Lisboa'],[573,582,-1,'Rua Ailton Brito'],[602,612,1,'Rua Rio Pardo']],
 roda:[[-73,'Rua Belo Horizonte'],[89,'Rua Belo Horizonte']],
 off2:[[-58,-44.4,-1,''],[-43,-31,1,'Avenida Antônio Carlos'],[120.4,133.4,-1,'Avenida João Pena Sobrinho'],[256,270,-1,'Rua Mendo Corrêa']],
 off:[[60,71,-1,'Avenida Maroto Ferreira'],[135.2,147.6,-1,'Rua Hum'],[199.4,210.8,-1,'Rua Saint Clair Brito'],[296.8,307.8,-1,'Rua Prof.ª Clara Aparecida'],[505,516,-1,'Rua Dez']],
 av:[[-12.5,-.5,-1,'Rua Juvenato Costa Filho'],[-12.5,-.5,1,'Rua Juvenato Costa Filho'],[129.8,138.8,-1,'Rua Evany Pinho de Oliveira'],[212,221,-1,'Rua Argemiro Crisóstomo'],[279.4,290.6,-1,'Rua Ver. Boanerges Crispim Costa'],[372,383.6,-1,'Rua Quatro'],
  [455,464,-1,'Travessa Pedra Azul'],[511,520,1,'Rua Um'],[613,624.6,-1,'Rua Sete'],[702.8,711.4,1,'Rua Um'],[740,750,-1,'Rua Belizário Murta'],[740,750,1,'Rua Belizário Murta'],[836,846,-1,'Rua Águas Formosas'],[836,846,1,'Rua Águas Formosas'],
  [903.5,912.8,-1,'Rua Itinga'],[921.2,930,1,'Rua Safira'],[986.6,997,-1,'Rua Alvorada'],[1004,1014,1,'Rua Turquesa'],[1029,1038.6,-1,'Rua Janaúba'],[1029,1038.6,1,'Rua Esmeralda'],[1136,1146.4,-1,'Estrada para Umburana'],[1150.4,1160.6,1,'Rua Diamante'],[1219,1228,1,'Rua Pérola']],
 // da ponte ate a Antonio Carlos (ainda sem fotos), contado do comeco da avenida para tras
 pro:[[-408,-398,-1,'Rua Ouro'],[-408,-398,1,'Rua Ouro'],[-364,-354,-1,'Rua Berilo'],[-364,-354,1,'Rua Berilo'],[-324,-314,-1,'Rua Safira'],[-324,-314,1,'Rua Safira'],[-286,-276,-1,'Rua Pedra Azul'],[-286,-276,1,'Rua Pedra Azul'],[-250,-239,1,'Avenida Antônio Carlos'],
  [-160,-150,-1,'Rua Vila João Araújo'],[-160,-150,1,'Rua Carlos A. Castor Araújo'],[-90,-80,-1,'Rua Miguidônio Inácio Loiola'],[-90,-80,1,'Rua Miguidônio Inácio Loiola']]};
// Comercios que o Google Maps mostra onde ainda nao ha foto: [comeco, largura, lado, nome, tipo, andares]. A foto de Wesley sempre vale mais.
const COM={
 flo:[[-64,11,1,'Hortifruti Fernandes','verde'],[-46,12,-1,'Churrascaria e Pizzaria Avenida','fogo'],[-3,11,-1,'Vandão Bar e Churrascaria','fogo'],[14,92,1,'Escola Estadual Prof. Elídio Duque','escola'],[470,16.5,-1,'Carvel Veículos','azul'],
  [499,19,-1,'Posto Cecília','posto'],[519,20,-1,'Eletropam','amarelo'],[499,16,1,'Casa Dois Irmãos','laranja'],[515.5,16,1,'Auto Giro Centro Automotivo','preto'],[532,20,1,'Lojas Ramos','vermelho',2],[549.6,11,-1,'Drogaria Minas-Brasil','farma'],[561,11.4,-1,'ConstruMais','laranja'],[583,8,-1,'Betel Papelaria','azul']],
 pro:[[-396,11,-1,'Cassão Team Salinas','preto'],[-396,13,1,'Serralheria e Vidraçaria Beira Rio','azul'],[-299,11,1,'Bar e Espetinho Paquinha','fogo'],[-263,12,1,'Selaria e Sapataria Ivino','marrom'],[-234,11,-1,'Tom de Ouro','amarelo'],[-220,14,-1,'Sacolão Industrial','verde'],[-202,12,-1,'Bazar do Povo','rosa',2],[-236,22,1,'Pré-Escolar Municipal','escola'],[-208,11,1,'Nivea Lanches','vermelho'],
  [-147,10,-1,'Salibike','verde'],[-114,20,-1,'Padaria Salimel','marrom'],[-79,10,-1,'Jequitisal Bar','fogo'],[-66,11,-1,'Drogaria Luiza','farma'],[-79,12,1,'Miranda Motos','preto']],
 av:[[-50,21,-1,'Supermercado Good Price','verde'],[200,11,-1,'Padaria Souza','marrom'],[486,24,1,'Salmach Distribuidora de Bebidas','azul'],[541,10,-1,"Toka's Bar",'fogo'],[812,11,1,'Juarez Mecânico de Tratores','preto'],[823.4,12,1,'Smart Lithium Resources','azul'],[1016,12,-1,'Bar Tôa-Tôa','fogo'],[1039.4,12,-1,'Bar e Mercearia Silva','amarelo']]};
// so o letreiro, em predios ja montados: [meio, lado, distancia, altura, largura, nome, cores]
const LET=[[57,-1,23.9,2.75,12,'Hospital Municipal','branco'],[1048,1,10.85,4.9,9,'Irmãos Souza','branco'],[1129,1,10.85,2.6,10,'Borracharia e Alinhamento','amarelo']];
const COR={verde:['#1f7a3a','#fff'],fogo:['#7a1f14','#ffd05a'],escola:['#f1efe6','#1d4c96'],azul:['#1c4fa0','#fff'],posto:['#c8202c','#fff'],amarelo:['#f3b61f','#1c1d20'],laranja:['#e4671b','#fff'],preto:['#1b1d21','#ffc91f'],vermelho:['#c3202a','#fff'],farma:['#fff','#c3161c'],marrom:['#5b3219','#ffdf9c'],rosa:['#b3276b','#fff'],branco:['#eef1f3','#1f3e78']};
const comDe=f=>f._com??=[...(f.flo!=null?COM.flo.map(c=>[c[0]+f.flo,...c.slice(1)]):[]),...(f.pro?COM.pro.map(c=>[c[0]+f.av,...c.slice(1)]):[]),...(f.av!=null?COM.av.map(c=>[c[0]+f.av,...c.slice(1)]):[])];
// o que ja esta ocupado por rua ou comercio, na contagem de cada avenida
export const cheio=(f,O=0)=>[...ruasDe(f).map(r=>[r.a-O,r.b-O,r.q]),...comDe(f).map(c=>[c[0]-O,c[0]+c[1]-O,c[2]])];
export const ocupado=(f,s0,s1,q)=>!!f.real&&cheio(f).some(([a,b,k])=>k==q&&s1>a&&s0<b);
const SEMFIM=new WeakMap();
export function ruasDe(f){let R=SEMFIM.get(f);if(R)return R;R=[];const ad=(O,L)=>{if(O!=null)for(const[a,b,q,n]of L)R.push({a:a+O,b:b+O,q,n})};if(f.real){ad(f.flo,RUAS.flo);ad(f.off2,RUAS.off2);ad(f.off===null?null:f.off||0,RUAS.off);ad(f.av,RUAS.av);if(f.pro)ad(f.av,RUAS.pro)}R.sort((x,y)=>x.a-y.a);SEMFIM.set(f,R);return R}
export const naRua=(f,s,q,g=0)=>ruasDe(f).find(r=>r.q==q&&s>r.a-g&&s<r.b+g);
// divide um trecho em pedacos: [comeco, fim, e boca de rua]
export function partes(f,s,e,q,O=0){const o=[];let x=s;for(const r of ruasDe(f)){const a=r.a-O,b=r.b-O;if(r.q!=q||b<=x||a>=e)continue;if(a>x+.01)o.push([x,a,0]);const k=Math.min(b,e);o.push([Math.max(a,x),k,1]);x=k}if(e>x+.01)o.push([x,e,0]);return o}
export const livres=(L,q,s0,s1)=>{let o=[[s0,s1]];for(const[a,b,k]of L)if(k==q)o=o.flatMap(([x,y])=>b<=x||a>=y?[[x,y]]:[[x,a-.1],[b+.1,y]].filter(([m,n])=>n-m>3.4));return o};
export const lugar=(m,s)=>{const f=m.f;if(f.flo!=null&&Math.abs(s-f.flo-ROT)<20)return'';const n=[...new Set(ruasDe(f).filter(r=>r.n&&s>r.a-5&&s<r.b+3).map(r=>r.n))];return n.length?'Esquina com a '+n.join(' e a '):''};
// ---- placas azuis com o nome de cada rua ----
const NOMES=[...new Set(Object.entries(RUAS).flatMap(([k,L])=>L.map(r=>r[k=='roda'?1:3])).filter(Boolean))],LIN=Math.ceil(NOMES.length/2);
export function placasRua(k){if(k.let4)return;const[c,g]=tela(1024,LIN*72);NOMES.forEach((n,i)=>{const x=(i%2)*512,y=(i>>1)*72;g.fillStyle='#0f3f8c';g.fillRect(x,y,512,72);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(x+5,y+5,502,62);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='700 44px "Saira Condensed",sans-serif';g.fillText(n,x+256,y+38,480)});k.let4=new T.MeshStandardMaterial({map:tex(c,{rep:false}),roughness:.5,emissive:0xffffff,emissiveIntensity:.12});k.let4.emissiveMap=k.let4.map}
const LOJ=[...COM.flo,...COM.pro,...COM.av].map(c=>[c[3],c[4]]).concat(LET.map(l=>[l[5],l[6]])),LL=Math.ceil(LOJ.length/2);
export function letreiros(k){if(k.let5)return;const[c,g]=tela(1024,LL*80);LOJ.forEach(([n,t],i)=>{const x=(i%2)*512,y=(i>>1)*80,[b,l]=COR[t];g.fillStyle=b;g.fillRect(x,y,512,80);g.fillStyle=l;g.globalAlpha=.85;g.fillRect(x,y+72,512,3);g.globalAlpha=1;g.textAlign='center';g.textBaseline='middle';g.font='800 56px "Saira Condensed",sans-serif';g.fillText(n.toUpperCase(),x+256,y+39,476)});k.let5=new T.MeshStandardMaterial({map:tex(c,{rep:false}),roughness:.55,emissive:0xffffff,emissiveIntensity:.1});k.let5.emissiveMap=k.let5.map}
const letra=(B,f,q,l,a,y,w,h,n)=>{const i=LOJ.findIndex(x=>x[0]==n),e=.0012,uv=[(i%2)/2+e,1-((i>>1)+1)/LL+e,(i%2+1)/2-e,1-(i>>1)/LL-e],P=(x,z)=>f.pt(q*l,y+z,a-q*x);B.let5.quad(P(-w/2,0),P(w/2,0),P(w/2,h),P(-w/2,h),f.R.clone().multiplyScalar(-q),uv)};
const PAR=[0xe9e2d2,0xd9d5cc,0xe8cfa4,0xcfdcd8,0xe3c3b0,0xf0eee8,0xbfc9d2];
function comercio(w0,B,I,s,w,q,n,t,an,L,sem,F){const r=sorteador(sem),{frente,jan,telhado,caixa,muro,rua}=F,f=w0.quadro(s+w/2),cor=PAR[r()*PAR.length|0],hx='#'+cor.toString(16).padStart(6,'0'),[cb]=COR[t],cn=parseInt(cb.slice(1).replace(/^(.)(.)(.)$/,'$1$1$2$2$3$3'),16);
  if(t=='escola'){muro(w0,B,s,s+w,q,L,2.5,0xe6e2d6);muro(w0,B,s,s+w,q,L-.03,.7,0x2c5c9c);letra(B,f,q,L-.06,0,1.15,Math.min(w-4,13),1.15,n);const k=Math.max(1,Math.round(w/34)),p=w/k;for(let i=0;i<k;i++){const c=s+p*(i+.5),g=w0.quadro(c),W=p-5;caixa(w0,B,c-W/2,W,q,L+9,9,-1.6,3.7,'#efe6d0');frente(B,g,q,L+8.97,W,-1.6,3.7,0xefe6d0);for(let a=-W/2+2;a<W/2-1;a+=3.1)jan(B,g,q,L+8.94,a,1.3,1.7,1.2,0x4c6b80);telhado(B,g,q,L+8.4,10,W,3.7,1.9)}for(let i=0;i<w/13;i++)I.oi.push(w0.quadro(s+5+i*13).m(q*(L+4.4),0,0,r()*6,.95+r()*.35));return}
  if(t=='posto'){rua(w0,B,s,s+w,q,L-3.6,19,'asf');caixa(w0,B,s+1,w-2,q,L+11,8,0,4.6,'#e8e9ea');frente(B,f,q,L+10.97,w-2,0,4.6,0xe8e9ea);for(const a of[-5,0,5])jan(B,f,q,L+10.94,a,.5,3.2,2.4,0x22303a);B.liso.geo(new T.BoxGeometry(9,.8,w-3),f.m(q*(L+4.6),5.5),0xc8202c);B.reb.geo(new T.BoxGeometry(8.8,.1,w-3.2),f.m(q*(L+4.6),5.07),0xeceded);letra(B,f,q,L+.05,0,5.15,7.6,.72,n);for(const a of[-w/2+4,w/2-4])for(const l of[2.6,7])B.reb.geo(new T.BoxGeometry(.36,5.1,.36),f.m(q*(L+l),2.6,a),0xe4e6e8);for(const a of[-3.4,3.4]){B.liso.geo(new T.BoxGeometry(.6,1.8,1),f.m(q*(L+4.7),1,a),0xeceae6);B.liso.geo(new T.BoxGeometry(.64,.5,.8),f.m(q*(L+4.7),1.45,a),0x20242a);I.obs.push([f.pt(q*(L+4.7),0,a),.8])}I.hatch.push(f.m(q*(L+7.2),.1,-3.2,0,1.05));return}
  const h=an>1?7.6:4.3+r()*.6;caixa(w0,B,s,w,q,L,12,-1.4,h,hx);frente(B,f,q,L-.01,w,-1.4,h,cor);frente(B,f,q,L-.03,w,2.95,4.15,t=='farma'?0xc3161c:cn,0,B.liso);letra(B,f,q,L-.06,0,3.05,Math.min(w-1.2,11.5),1,n);B.liso.geo(new T.BoxGeometry(1.1,.14,w-.3),f.m(q*(L-.5),2.86),t=='farma'?0xf2f2f2:cn);
  const k=Math.max(2,Math.round(w/3.4)),p=w/k,pt=r()*k|0;for(let i=0;i<k;i++){const a=-w/2+p*(i+.5),x=r();if(i==pt||x<.62){frente(B,f,q,L-.04,p-.5,i==pt?.2:.75,2.75,0x1d272f,a,B.liso);frente(B,f,q,L-.05,.07,.2,2.75,0xd5d8da,a,B.liso)}else{frente(B,f,q,L-.04,p-.5,.2,2.75,0xb4babd,a,B.liso);for(let y=.45;y<2.7;y+=.3)frente(B,f,q,L-.05,p-.5,y,y+.04,0x8f969a,a,B.liso)}}
  if(an>1)for(let i=0;i<k;i++)jan(B,f,q,L-.03,-w/2+p*(i+.5),4.9,1.6,1.4,0x31434f);B.reb.geo(new T.BoxGeometry(.4,.3,w),f.m(q*(L+.1),h+.05),0xb9b4aa);if(r()<.5)telhado(B,f,q,L+1,11,w,h-.2,1.3)}
const uvN=n=>{const i=NOMES.indexOf(n),e=.0015;return[(i%2)/2+e,1-((i>>1)+1)/LIN+e,(i%2+1)/2-e,1-(i>>1)/LIN-e]};
const V=(x,y,z)=>new T.Vector3(x,y,z),UP=V(0,1,0);
export function placaRua(B,f,l,a,n,y=2.75){B.metal.geo(new T.CylinderGeometry(.045,.055,y+.75,8),f.m(l,(y+.75)/2,a));if(!n)return;const w=1.55;for(const z of[-1,1]){const R=f.R.clone().multiplyScalar(z),O=f.pt(l,y,a-.07*z),P=(x,h)=>V(O.x+R.x*x,O.y+h,O.z+R.z*x);B.let4.quad(P(-w,0),P(w,0),P(w,.5),P(-w,.5),f.F.clone().multiplyScalar(-z),uvN(n))}}
// cavaletes listrados de vermelho e branco, com a placa de entrada proibida. g: quadro que olha para dentro da rua
export function bloqueio(B,g,d,w){const n=Math.max(2,Math.round(w/3)),p=w/n,c=p-.35;for(let i=0;i<n;i++){const l=-w/2+p*(i+.5);for(const x of[-c/2+.18,c/2-.18])for(const z of[-.24,.24])B.reb.geo(new T.BoxGeometry(.09,1.12,.09),g.m(l+x,.6,d+z),0x3b3d40);for(const[y,h]of[[.98,.36],[.5,.26]]){B.reb.geo(new T.BoxGeometry(c,h,.1),g.m(l,y,d),0xf2f1ec);
      for(const z of[-1,1])for(let x=-c/2+.05;x<c/2-.42;x+=.62){const s=.2,P=(u,v)=>g.pt(l+u,y+v,d+z*.056);B.liso.quad(P(x,-h/2),P(x+.3,-h/2),P(x+.3+s,h/2),P(x+s,h/2),g.F.clone().multiplyScalar(z),undefined,0xc81f22)}}}
  B.metal.geo(new T.CylinderGeometry(.045,.05,2.5,8),g.m(0,1.3,d+.1));B.liso.geo(new T.CylinderGeometry(.46,.46,.05,26).rotateX(Math.PI/2),g.m(0,2.3,d),0xf4f3ef);B.liso.geo(new T.CylinderGeometry(.42,.42,.06,26).rotateX(Math.PI/2),g.m(0,2.3,d),0xc3161c);B.liso.geo(new T.BoxGeometry(.56,.14,.08),g.m(0,2.3,d),0xf7f6f2)}
// uma rua inteira: chao, calcadas, casas dos dois lados, fundo e bloqueio. g nasce na boca e olha para dentro; d0 = onde fica o bloqueio
export function ruaFechada(w0,B,I,g,w,d0,k,semente,F,chao=1){const r=sorteador(semente),alto=w0.det>1,fim=alto?66:36,m=k?'asf':'hexR',cw=.95;
  if(chao)for(let d=-4;d<fim+8;d+=6){const e=d+6;B[m].quad(g.pt(-w/2,.078,d),g.pt(-w/2,.078,e),g.pt(w/2,.078,e),g.pt(w/2,.078,d),UP,k?[d/7,0,e/7,w/7]:[.03,d/15,.45,e/15])}
  for(const q of[-1,1])for(let d=d0+.8;d<fim;d+=8){const e=Math.min(d+8,fim),x0=q*(w/2-cw),x1=q*w/2;B.calc.quad(g.pt(x0,.22,d),g.pt(x0,.22,e),g.pt(x1,.22,e),g.pt(x1,.22,d),UP,[0,d/3,.35,e/3]);B.calc.quad(g.pt(x0,.05,d),g.pt(x0,.05,e),g.pt(x0,.22,e),g.pt(x0,.22,d),g.R.clone().multiplyScalar(-q),[0,d/3,.06,e/3])}
  bloqueio(B,g,d0,w-.3);const y=Object.create(w0);y.quadro=d=>F.Qd(g.pt(0,0,d),g.e.h);for(const q of[-1,1])F.casas(y,B,-1e3,1e3,q,d0+13,fim,r()<.35?'cidade':'bairro',r,w/2+.05-10.9);
  if(alto)for(let i=0;i<3;i++){const d=24+i*13+r()*6;if(r()<.6)I.hatch.push(g.m((r()<.5?-1:1)*(w/2-2),.08,d,r()<.5?0:Math.PI,1.05))}
  for(let i=0;i<3;i++)I.oi.push(g.m((i-1)*w*.42,0,fim+3+r()*4,r()*6,1.15+r()*.4));B.par.geo(new T.BoxGeometry(w+9,6.6,8),g.m(0,1.6,fim+13),[0xe6d3b0,0xe0b89a,0xf0ece2][r()*3|0]);B.telha.geo(new T.ConeGeometry((w+9)*.62,2,4),g.m(0,5.9,fim+13,.785),0xffffff)}
export function montaRuas(w0,B,I,at,a,b,F){const f=w0.f;
  for(const r of ruasDe(f)){if(r.a<a||r.a>=b)continue;at.b=Math.max(at.b,r.b);const s=(r.a+r.b)/2,c=w0.quadro(s),u=f.flo!=null?s-f.flo:1e9,flo=u<FIM_FLO+30,W=u<FIM_FLO?Wo(u):7.15,w=r.b-r.a,velha=!flo&&f.off2!=null&&s<f.off2+300,asf=flo||velha||/^Av/.test(r.n);
    const g=F.Qd(c.pt(r.q*W,0),c.e.h+r.q*Math.PI/2);ruaFechada(w0,B,I,g,w,u<FIM_FLO?3.3:4.2,asf,Math.round(r.a*7+r.q+9999),F,velha?0:1);
    placaRua(B,w0.quadro(r.a+.35),r.q*(W+(u<FIM_FLO?2.2:3)),0,r.n)}
  comDe(f).forEach(([s,w,q,n,t,an],i)=>{if(s<a||s>=b)return;at.b=Math.max(at.b,s+w);const u=f.flo!=null?s+w/2-f.flo:1e9;comercio(w0,B,I,s,w,q,n,t,an,u<FIM_FLO?Wo(u)+2.9:10.95,700+i*13+Math.round(w),F)});
  if(f.av!=null)for(const[c,q,l,y,w,n]of LET)if(c+f.av>=a&&c+f.av<b)letra(B,w0.quadro(c+f.av),q,l,0,y,w,w*.115,n);
  // rotatoria
  if(f.flo!=null&&f.flo+ROT>=a&&f.flo+ROT<b){const c=w0.quadro(f.flo+ROT);for(const[fi,n]of RUAS.roda){const t=c.e.h+fi*Math.PI/180,D=V(Math.sin(t),0,-Math.cos(t)),O=c.P.clone().addScaledVector(D,33.4),g=F.Qd(O,t);ruaFechada(w0,B,I,g,9.4,1.6,1,Math.round(fi)+800,F);placaRua(B,F.Qd(g.pt(-4.4,0,.9),c.e.h),0,0,n);at.b=Math.max(at.b,f.flo+ROT+60)}}}
