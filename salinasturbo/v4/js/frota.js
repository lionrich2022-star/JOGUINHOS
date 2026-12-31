// Frota: carros, motos e bicicletas modelados em 3D. Para incluir um veiculo novo, basta por uma linha em FROTA
// e os arquivos dados/v/<id>_alto.js e dados/v/<id>_baixo.js
import * as T from '../lib/three.js';
import {geoDe,Malha} from './util.js';
import {comum,tinta,REG,reflexoAtual} from './carros.js';
import {placaT,sombraT,brilho} from './texturas.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),M4=()=>new T.Matrix4();
// vel em metros por segundo; ace arrancada; con controle; nit nitro. pas: como anda no passeio
export const FROTA=[
 {id:'hatch',cl:'carro',nome:'Pequi',tipo:'Hatch',preco:0,vel:46,ace:16,con:1.2,nit:1,cor:'#c01818',txt:'Compacto e esperto. Fácil de guiar nas ruas do centro.',esc:[[-.5,.24,-1.98],[.5,.24,-1.98]]},
 {id:'sedan',cl:'carro',nome:'Avenida',tipo:'Sedan',preco:800,vel:47.5,ace:16,con:1.1,nit:1.1,cor:'#1546a8',txt:'Confortável e firme. Bom de reta e bom de curva.',esc:[[-.56,.27,-2.35],[.56,.27,-2.35]]},
 {id:'suv',cl:'carro',nome:'Chapada',tipo:'SUV',preco:1600,vel:46.5,ace:17,con:1,nit:1.1,cor:'#17191d',forte:1,txt:'Grande e resistente. Perde menos velocidade nas batidas.',esc:[[-.6,.42,-2.4],[.6,.42,-2.4]]},
 {id:'picape',cl:'carro',nome:'Boiadeira',tipo:'Picape',preco:2200,vel:46,ace:20,con:.98,nit:1.15,cor:'#a7acb2',forte:1,txt:'Força de sobra na arrancada e aguenta pancada.',esc:[[.62,.4,-2.6]]},
 {id:'muscle',cl:'carro',nome:'Trovão',tipo:'Muscle car',preco:4200,vel:50.5,ace:20.5,con:.95,nit:1.3,cor:'#f0700f',txt:'Motor grande e ronco grosso. Pede braço nas curvas.',esc:[[-.66,.27,-2.35],[.66,.27,-2.35]]},
 {id:'super',cl:'carro',nome:'Relâmpago',tipo:'Supercarro',preco:9000,vel:53.5,ace:21,con:1.15,nit:1.35,cor:'#f2b705',txt:'O mais rápido da cidade. Baixo, largo e com aerofólio.',esc:[[-.2,.5,-2.4],[.2,.5,-2.4]]},
 {id:'luxo',cl:'carro',nome:'Diamantina',tipo:'Gran turismo',preco:15000,vel:54,ace:21.5,con:1.18,nit:1.3,cor:'#520414',perola:[.85,.3,.24,.25],vitral:1,txt:'O mais luxuoso da cidade. Pintura perolizada, teto de vidro e bancos de couro claro.',esc:[[-.665,.232,-2.42],[.665,.232,-2.42]]},
 {id:'naked',cl:'moto',nome:'Brasa',tipo:'Moto naked',preco:0,vel:46.5,ace:19,con:1.25,nit:1,cor:'#c4161c',det:'#17191c',cap:'#f0f0ee',txt:'Leve e direta. A moto para o dia a dia e para a corrida.',esc:[[.19,.36,-.62]],pas:{vel:22,ace:8,lat:7.6}},
 {id:'trail',cl:'moto',nome:'Trilheira',tipo:'Big trail',preco:1800,vel:46,ace:18,con:1.3,nit:1.1,cor:'#2b2e33',det:'#e8640c',cap:'#24272c',fai:'#e8640c',forte:1,txt:'Alta e valente. Passa por cima de tudo.',esc:[[.235,.7,-.92]],pas:{vel:21,ace:7.4,lat:7.2,hc:2.3}},
 {id:'custom',cl:'moto',nome:'Estradeira',tipo:'Moto custom',preco:2600,vel:47,ace:16.5,con:1.02,nit:1.2,cor:'#121316',det:'#a8642a',cap:'#101114',fai:'#333333',rou:'#2a2724',txt:'Baixa, comprida e cromada. Feita para a estrada.',esc:[[.19,.28,-1],[.19,.24,-1]],pas:{vel:19,ace:6,lat:6.4,eixo:1.6,hc:2}},
 {id:'esportiva',cl:'moto',nome:'Faísca',tipo:'Moto esportiva',preco:6000,vel:52.5,ace:24,con:1.2,nit:1.3,cor:'#2fb51f',det:'#101214',cap:'#2fb51f',txt:'A arrancada mais forte do jogo. Deita nas curvas.',esc:[[.205,.46,-.76]],pas:{vel:25,ace:9.5,lat:8}},
 {id:'mtb',cl:'bici',nome:'Cerrado',tipo:'Mountain bike',preco:0,vel:12.2,ace:4.6,con:.72,nit:1.1,cor:'#1555b8',det:'#e9edf0',cap:'#e9edf0',rou:'#1a63c4',txt:'Lenta, mas muito ágil. Pneu largo para qualquer piso.',esc:[[0,.3,-.95]],pas:{vel:8.3,ace:2.6}},
 {id:'speed',cl:'bici',nome:'Brisa',tipo:'Bicicleta speed',preco:900,vel:13.4,ace:4.2,con:.66,nit:1.2,cor:'#eceff1',det:'#17191c',cap:'#f2f3f3',rou:'#eceff1',txt:'Leve e fina. A mais rápida das bicicletas.',esc:[[0,.3,-.85]],pas:{vel:10.2,ace:2.8,lat:4.8}}];
export const naFrota=id=>FROTA.find(v=>v.id==id);
const RODAS={super:'escura',muscle:'escura'},D={},pend={};
const pega=n=>D[n]?D[n]:pend[n]??=import(`../dados/v/${n}.js`).then(m=>D[n]=m.default).catch(()=>{delete pend[n]});
const nomes=(id,alto,rival)=>{const f=naFrota(id);if(!f)return[];return f.cl=='carro'?[id+'_'+(rival&&alto<2?'baixo':'alto'),`r_${id}_`+(alto>1&&!rival?'alto':'baixo')]:[id+'_'+(alto>1&&!rival?'alto':'baixo')]};
export const prepara3D=(lista,nivel,rival)=>Promise.all(lista.flatMap(id=>nomes(id,nivel,rival)).map(pega));
export const pronto3D=(id,nivel,rival)=>nomes(id,nivel,rival).every(n=>D[n]);
const gc={},geo=(n,k,o)=>gc[n+k]??=geoDe(o,10000);
let FM;const mats=()=>FM??=(()=>{const c=comum(),s=o=>new T.MeshStandardMaterial(o);const m={vidro:s({color:0x0a0d11,roughness:.05,metalness:.35,envMapIntensity:1.35}),preto:c.preto,cromo:s({color:0xd6dade,roughness:.13,metalness:1}),detalhe:s({color:0x121417,roughness:.16,metalness:.3}),farol:s({color:0xdfe6ea,emissive:0xcfe0ff,emissiveIntensity:.35,roughness:.12,metalness:.4}),drl:s({color:0xffffff,emissive:0xeaf4ff,emissiveIntensity:1.5}),seta:c.seta,
  pneu:c.pneu,aro:c.aro,escura:c.aroE,disco:c.disco,pinca:c.pinca,cinza:s({color:0x54585e,roughness:.5,metalness:.5}),motor:s({color:0x6d7176,roughness:.42,metalness:.75}),banco:s({color:0x15161a,roughness:.8}),luva:s({color:0x15161a,roughness:.75}),bota:s({color:0x131417,roughness:.65}),calca:s({color:0x24405f,roughness:.88}),bermuda:s({color:0x15171b,roughness:.8}),pele:s({color:0x94603f,roughness:.62}),viseira:s({color:0x07090c,roughness:.05,metalness:.45,envMapIntensity:1.4}),
  champ:s({color:0xe3bd84,roughness:.17,metalness:1}),couro:s({color:0xe2d3ba,roughness:.62}),forro:s({color:0x2a2322,roughness:.8}),vitral:s({color:0x0b0f14,roughness:.04,metalness:.2,envMapIntensity:2.6,transparent:true,opacity:.5,depthWrite:false})};
  REG.push(m.champ,m.vitral,m.vidro,m.cromo,m.detalhe,m.farol,m.motor,m.viseira);return m})();
let somb;const sombra=(w,l)=>{somb??=new T.MeshBasicMaterial({map:sombraT(),transparent:true,opacity:.88,depthWrite:false});const m=new T.Mesh(gc['s'+w+l]??=new T.PlaneGeometry(w,l).rotateX(-1.571),somb);m.position.y=.03;m.renderOrder=1;return m};
const base=(w,l)=>{const raiz=new T.Group,vira=new T.Group,corpo=new T.Group;vira.rotation.y=Math.PI;raiz.add(vira);vira.add(corpo);const so=sombra(w,l);raiz.add(so);return{raiz,vira,corpo,so}};
const poe=(n,o,mt,g,sem=/vidro|viseira|disco/)=>{for(const k in o){if(k=='info'||!mt[k])continue;const m=new T.Mesh(geo(n,k,o[k]),mt[k]);m.userData.k=k;m.castShadow=!sem.test(k);g.add(m)}};
const placaM=()=>FM.pl??=new T.MeshStandardMaterial({map:placaT(),roughness:.5,side:T.DoubleSide});
export function fazVeiculo(id,cor,{nivel=2,rival=0,det}={}){const f=naFrota(id);return(f.cl=='carro'?carro:duas)(f,cor||f.cor,nomes(id,nivel,rival),nivel>0&&!rival,det)}
function carro(f,cor,[nc,nr],fisico,det){const d=D[nc],r=D[nr],I=d.info,M=mats(),b=base(2.15*(I.x+.12)*1.16,I.L*1.17),pint=tinta(cor,fisico,f.perola?.12:.55),lant=new T.MeshStandardMaterial({color:0xa80812,emissive:0xff1020,emissiveIntensity:1.1,roughness:.2});
  if(f.perola&&pint.userData.u){pint.userData.u.pe.value.set(...f.perola);pint.userData.u.dano.value=.02;pint.userData.fab=1}
  poe(nc,d,{...M,...f.vitral&&d.couro?{vidro:M.vitral}:0,pintura:pint,lanterna:lant},b.corpo);const pl=new T.Mesh(gc.pl??=new T.PlaneGeometry(.5,.16).rotateY(Math.PI),placaM());pl.userData.k='placa';pl.position.set(I.pl[0],I.pl[1],I.pl[2]-.035);b.corpo.add(pl);
  const mr={...M,aro:M[RODAS[f.id]||'aro'],pinca:f.id=='luxo'?M.champ:/super|muscle|hatch|sedan/.test(f.id)?M.pinca:M.cinza},rodas=[];for(const x of[1,-1])for(const z of[I.zF,I.zR]){const e=new T.Group,g=new T.Group;e.position.set(x*I.x,I.r,z);e.scale.setScalar(I.r);if(x<0)e.rotation.y=Math.PI;for(const k in r){const m=new T.Mesh(geo(nr,k,r[k]),mr[k]);m.userData.k=k;m.castShadow=k=='pneu';(k=='pinca'?e:g).add(m)}e.add(g);b.vira.add(e);rodas.push({e,g,x,fr:z>0})}
  if(reflexoAtual())pint.envMap=reflexoAtual();let gi=0;return{...b,cl:'carro',rodas,pint,lant,larg:1.12,bit:I.x,zR:I.zR,esc:f.esc,dano(x){pint.userData.u.dano.value=x},
    move(v,dt,est,inc,arf){gi+=v*dt/I.r;for(const w of rodas){w.g.rotation.x=w.x*gi;w.e.rotation.y=(w.x<0?Math.PI:0)-(w.fr?est*.38:0)}b.corpo.rotation.z=inc;b.corpo.rotation.x=arf},freio(x){lant.emissiveIntensity=x?4.5:1.1},fim(){pint.dispose();lant.dispose()}}}
const DN=V(0,-1,0),_q=new T.Quaternion;
function duas(f,cor,[n],fisico,det){const d=D[n],I=d.info,M=mats(),bi=f.cl=='bici',b=base(bi?.95:1.1,bi?2.2:2.6),pint=tinta(cor,fisico,.25),s=o=>new T.MeshStandardMaterial(o),lant=s({color:0xa80812,emissive:0xff1020,emissiveIntensity:1.3,roughness:.25});
  const pr=[pint,lant,s({color:f.det,roughness:.3,metalness:.25}),new T.MeshPhysicalMaterial({color:f.cap,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),s({color:f.fai||cor,roughness:.7}),s({color:f.rou||0x2b2f36,roughness:bi?.72:.6})];
  const mt={...M,aro:f.id=='custom'?M.cromo:f.id=='mtb'||f.id=='speed'||f.id=='trail'?M.preto:M.escura,pintura:pint,lanterna:lant,detalhe:pr[2],capacete:pr[3],faixa:bi?s({color:f.det,roughness:.72}):pr[4],roupa:pr[5],calca:bi?M.bermuda:M.calca};if(bi)pr.push(mt.faixa);if(f.id=='mtb'){mt.faixa.color.set(0x15171b)}
  poe(n+'c',d.corpo,mt,b.corpo);poe(n+'g',d.gente,mt,b.corpo);const di=V(...I.di),fr=new T.Group,fi=new T.Group;fr.position.copy(di);fi.position.copy(di).negate();fr.add(fi);b.corpo.add(fr);poe(n+'f',d.frente,mt,fi);
  const rf=new T.Group,rt=new T.Group;rf.position.set(0,I.R[0],I.zF);rt.position.set(0,I.R[1],I.zR);poe(n+'rf',d.rodaF,mt,rf);poe(n+'rt',d.rodaT,mt,rt);fi.add(rf);b.corpo.add(rt);
  if(I.pl){const pl=new T.Mesh(gc.plm??=new T.PlaneGeometry(.175,.056).rotateY(Math.PI),placaM());pl.position.set(I.pl[0],I.pl[1]+.004,I.pl[2]-.006);pl.rotation.x=I.pl[3];b.corpo.add(pl)}
  let pe=null,piv=null;if(bi){piv=new T.Group;piv.position.set(0,I.mc[1],I.mc[0]);poe(n+'p',d.pedal,mt,piv);b.corpo.add(piv);pe=[1,-1].map(x=>{const g=['coxa','canela','sapato'].map(k=>{const e=new T.Group;poe(n+k,d[k],mt,e);b.corpo.add(e);return e});return{x,g}})}
  if(reflexoAtual())pint.envMap=pr[3].envMap=reflexoAtual();
  let gi=0,pd=0;const eu={...b,cl:f.cl,pint,deta:pr[3],lant,larg:bi?.36:.45,bit:0,zR:I.zR,esc:f.esc,lk:1,dano(){},freio(x){lant.emissiveIntensity=x?4.5:1.3},fim(){pr.forEach(m=>m.dispose())},
    move(v,dt,est,inc,arf){gi+=v*dt;rf.rotation.x=gi/I.R[0];rt.rotation.x=gi/I.R[1];fr.rotation.y=-est*(bi?.42:.3)/(1+Math.abs(v)*.05);b.corpo.rotation.z=inc*eu.lk;b.corpo.rotation.x=(arf||0)*.6;
      if(pe){pd+=v>.2?Math.min(v*dt/I.R[1]*.42,dt*12):0;piv.rotation.x=pd;for(const p of pe){const a=pd+(p.x>0?Math.PI:0),z=I.mc[0]+Math.sin(a)*.17,y=I.mc[1]+Math.cos(a)*.17,q=V(p.x*I.H[0],I.H[1],I.H[2]),t=V(p.x*.125,y+.095,z-.04),L=.43,u=t.clone().sub(q),l=Math.min(u.length(),2*L-.004);u.normalize();const h=Math.sqrt(L*L-l*l/4),nn=V(p.x*.08,.2,1);nn.addScaledVector(u,-nn.dot(u)).normalize();const j=q.clone().addScaledVector(u,l/2).addScaledVector(nn,h),[c,k,s]=p.g;
        c.position.copy(q);c.quaternion.copy(_q.setFromUnitVectors(DN,j.clone().sub(q).normalize()));k.position.copy(j);k.quaternion.copy(_q.setFromUnitVectors(DN,t.clone().sub(j).normalize()));s.position.set(t.x,t.y-.078,t.z);s.rotation.x=.08+Math.sin(a)*.2}}}};eu.move(0,0,0,0,0);return eu}
// ---------- estacionados: os mesmos modelos, leves e em uma peca so ----------
const COR={vidro:0x0a1624,preto:0x121315,cromo:0xb9bec4,farol:0xdfe9f0,lanterna:0xa80e18,detalhe:0x16181b,seta:0xc8640f,drl:0xf2f4f6,pneu:0x131416,aro:0x8d9196,disco:0x777b80,motor:0x6d7176,banco:0x17181b};
export const carregaParados=()=>Promise.all(['hatch_baixo','sedan_baixo','suv_baixo','picape_baixo','naked_parada','trail_parada'].map(pega));
export function parado(id){const mo=id=='naked'||id=='trail',d=D[id+(mo?'_parada':'_baixo')];if(!d)return null;const o=new Malha,I=d.info;for(const k in d)if(COR[k]!=null)o.geo(geoDe(d[k],10000),M4(),mo&&k=='detalhe'?0x24262a:COR[k]);
  if(I){const R=g=>g.rotateZ(1.5708),r=I.r;for(const s of[1,-1])for(const z of[I.zF,I.zR]){const x=s*(I.x+.02);o.geo(R(new T.CylinderGeometry(r,r,.23,22)),M4().makeTranslation(x-s*.05,r,z),0x131416);o.geo(R(new T.CylinderGeometry(r*.7,r*.7,.02,20)),M4().makeTranslation(x+s*.058,r,z),0x2c2f33);o.geo(new T.TorusGeometry(r*.69,.014,4,20).rotateY(1.5708),M4().makeTranslation(x+s*.068,r,z),0xb4b8bd);for(let i=0;i<10;i++){const a=i*.6283+(i%2?.2:-.2)*.6;o.geo(new T.BoxGeometry(.022,r*.62,.032),M4().makeRotationX(a).setPosition(x+s*.066,r+Math.cos(a)*r*.36,z+Math.sin(a)*r*.36),0xb4b8bd)}o.geo(R(new T.CylinderGeometry(r*.14,r*.14,.04,10)),M4().makeTranslation(x+s*.066,r,z),0xc4c8cc)}o.geo(new T.BoxGeometry(.42,.13,.02),M4().makeTranslation(I.pl[0],I.pl[1],I.pl[2]-.03),0xf0f0f0)}
  return[geoDe(d.pintura,10000),o.pronta(null).geometry]}
