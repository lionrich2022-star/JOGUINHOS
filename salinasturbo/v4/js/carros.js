import * as T from '../lib/three.js';
import D from '../dados/carro.js';
import {geoDe,Malha,suave} from './util.js';
import {brilho,placaT,sombraT} from './texturas.js';
import {lataria} from './visual.js';
const M4=()=>new T.Matrix4(),cache={},P=(x,y,z)=>M4().makeTranslation(x,y,z);
export const CARROS=[
  {id:'cupe',nome:'Ipê',tipo:'Esportivo',preco:0,vel:46,ace:15,con:1,nit:1,cor:'#ffb70f',det:'#15171b',txt:'O carro de quem está começando. Equilibrado em tudo.'},
  {id:'sertao',nome:'Sertão',tipo:'4x4',preco:1500,vel:46.5,ace:19,con:1.15,nit:1.1,cor:'#c23a1c',det:'#23211e',forte:1,txt:'Alto e valente. Perde menos velocidade nas batidas.'},
  {id:'gt',nome:'Serra GT',tipo:'Corrida',preco:5000,vel:50,ace:18,con:1.2,nit:1.15,cor:'#e9edf2',det:'#b01020',txt:'Baixo, largo e com aerofólio. Gruda nas curvas.'},
  {id:'aya',nome:'Aya Turbo',tipo:'Futurista',preco:12000,vel:52.5,ace:21,con:1.2,nit:1.45,cor:'#5b1fa8',det:'#14091f',neon:'#ff3fb4',txt:'Luz de neon e o nitro mais forte de todos.'}];
export const TINTAS=['#ffb70f','#c23a1c','#e9edf2','#1668d8','#14191f','#1d9a57','#ff5f9e','#5b1fa8','#19b5c9','#ff6a13'];
const FORMA={cupe:null,
  sertao:(v)=>{const y=v.y;v.y=.3+y+Math.max(0,y-.52)*.42;v.z*=.95;v.x*=.97},
  gt:v=>{v.x*=1.035;v.y=.02+v.y*.93;v.z*=1.05},aya:v=>{v.z*=1.03;v.y*=.97}};
const RODA={cupe:[.975,.38,1.485,-1.31,1],sertao:[.96,.5,1.41,-1.245,1.3],gt:[1.01,.385,1.56,-1.375,1.02],aya:[.975,.385,1.53,-1.35,1.03]};
function geo(n,g,id){return cache[n+g+id]??=(()=>{const o=geoDe(D[n][g],10000),f=/aro|pneu|disco|pinca/.test(g)?null:FORMA[id];if(f){const p=o.attributes.position,v=new T.Vector3;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);f(v);p.setXYZ(i,v.x,v.y,v.z)}p.needsUpdate=true}o.computeBoundingSphere();return o})()}
function extras(id,sa,sb){return cache['x'+id+sa+sb]??=(()=>{const m=new Malha,B=(w,h,d,x,y,z,c=0x15171a,rx=0)=>m.geo(new T.BoxGeometry(w,h,d),P(x,y,z).multiply(M4().makeRotationX(rx)),c),C=(r,l,x,y,z,rz=1.571,c=0x1a1c20)=>m.geo(new T.CylinderGeometry(r,r,l,10),P(x,y,z).multiply(M4().makeRotationZ(rz)),c);
  if(id=='sertao'){const t=1.76;for(const x of[-.52,.52])m.geo(new T.CylinderGeometry(.03,.03,1.5,8),P(x,t+.06,-.15).multiply(M4().makeRotationX(1.571)),0x1a1c20);for(const z of[-.8,-.4,0,.45])C(.025,1.08,0,t+.06,z);for(const x of[-.36,-.12,.12,.36])m.geo(new T.CylinderGeometry(.09,.09,.08,14),P(x,t+.17,.55).multiply(M4().makeRotationX(1.571)),0xfff3c8);
    if(!sb){C(.045,1.5,0,.98,2.32);C(.045,1.35,0,.7,2.38);for(const x of[-.5,.5])C(.045,.5,x,.75,2.34,0);}}
  if(id=='gt'){if(!sa){for(const x of[-.62,.62])B(.05,.34,.3,x,1.06,-1.9);B(2.02,.05,.44,0,1.25,-1.98,0x0e0f11,-.1);for(const x of[-1.01,1.01])B(.03,.24,.5,x,1.2,-1.98,0xb01020)}if(!sb)B(2.05,.04,.35,0,.13,2.32);for(const x of[-1.07,1.07])B(.06,.05,2.1,x,.17,.05)}
  if(id=='aya'&&!sa){for(const x of[-.55,.55])B(.05,.2,.4,x,.98,-1.9);B(1.6,.04,.32,0,1.09,-1.98)}
  return m.p.length?m.pronta(null).geometry:null})()}
const pad={};
export const REG=[],reflexoAtual=()=>REF;
export const tinta=(x,fis,po=.55)=>lataria(fis?new T.MeshPhysicalMaterial({color:x,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.35}):new T.MeshStandardMaterial({color:x,metalness:.5,roughness:.24,envMapIntensity:1.25}),{poeira:po});
export const comum=()=>pad.v??=(()=>{const s=o=>new T.MeshStandardMaterial(o);return pad.v={preto:s({color:0x101113,roughness:.5,metalness:.2}),interior:s({color:0x17181b,roughness:.9}),aro:s({color:0xa9adb4,metalness:1,roughness:.36}),aroE:s({color:0x24262b,metalness:.9,roughness:.32}),pneu:s({color:0x121214,roughness:.9}),disco:s({color:0x8a8d92,metalness:1,roughness:.4}),pinca:s({color:0xd12a1a,roughness:.5}),espelho:s({color:0xffffff,metalness:1,roughness:.04}),
  farol:s({color:0xffffff,emissive:0xeaf4ff,emissiveIntensity:1.6,roughness:.2}),seta:s({color:0xff8a1a,emissive:0xff6a00,emissiveIntensity:.5}),ext:s({vertexColors:true,roughness:.42,metalness:.35}),
  vidroF:s({color:0x0a0e12,roughness:.06,metalness:.3,envMapIntensity:1.5}),placa:s({map:placaT(),roughness:.5,side:T.DoubleSide}),vidro:new T.MeshPhysicalMaterial({color:0x0b1014,metalness:0,roughness:.04,transparent:true,opacity:.72,envMapIntensity:1.6,specularIntensity:1})}})();
let REF=null;
// liga nos carros a foto do que esta em volta
export function reflete(t,carros,f=1){REF=t;for(const m of carros)for(const q of[m.pint,m.deta])if(q)q.envMapIntensity=1.35*f;const c=comum();for(const n of['aro','aroE','espelho','vidro','vidroF','preto','disco','ext'])if(c[n].envMap!==t){c[n].envMap=t;c[n].needsUpdate=true}for(const m of REG)if(m.envMap!==t){m.envMap=t;m.needsUpdate=true}for(const m of carros)for(const q of[m.pint,m.deta])if(q&&q.envMap!==t){q.envMap=t;q.needsUpdate=true}}
let somb;
export function fazCarro(id,cor,det,{alto=true,neon,asa=0,choque=0}={}){const c=comum(),n=alto?'alto':'baixo',raiz=new T.Group,corpo=new T.Group,vira=new T.Group;vira.rotation.y=Math.PI;raiz.add(vira);vira.add(corpo);
  const tinta=x=>alto?new T.MeshPhysicalMaterial({color:x,metalness:.62,roughness:.33,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.5}):new T.MeshStandardMaterial({color:x,metalness:.55,roughness:.2,envMapIntensity:1.25});
  const pint=lataria(tinta(cor)),deta=lataria(tinta(det)),lant=new T.MeshStandardMaterial({color:0xb00812,emissive:0xff1020,emissiveIntensity:1.4,roughness:.25});
  const mt={...c,pintura:pint,detalhe:deta,lanterna:lant};
  for(const g in D[n]){if(/aro|pneu|disco|pinca/.test(g))continue;const m=new T.Mesh(geo(n,g,id),mt[g]);m.userData.k=g;m.castShadow=!/vidro|interior/.test(g);if(g=='vidro')m.renderOrder=3;corpo.add(m)}
  if(!alto)corpo.children.forEach(m=>{if(m.material==c.vidro){m.material=c.vidroF;m.renderOrder=0}});const pl=new T.Mesh(cache.pl??=new T.PlaneGeometry(.5,.16).rotateY(Math.PI),c.placa),z={sertao:-1.86,gt:-2.05,aya:-2.01,cupe:-1.955}[id];pl.userData.k='placa';pl.position.set(0,id=='sertao'?.72:.43,z);corpo.add(pl);for(const x of[-.62,.62]){const q=new T.Mesh(cache.esc??=new T.CylinderGeometry(.065,.065,.22,16,1,true).rotateX(1.571),c.aro);q.position.set(x,id=='sertao'?.5:.24,z+.03);corpo.add(q)}
  const ex=extras(id,asa?1:0,choque?1:0);if(ex){const m=new T.Mesh(ex,c.ext);m.castShadow=true;corpo.add(m)}
  const R=RODA[id],rodas=[];for(const x of[1,-1])for(const z of[R[2],R[3]]){const e=new T.Group,g=new T.Group;e.position.set(x*R[0],R[1],z);e.scale.setScalar(R[4]);if(x<0)e.rotation.y=Math.PI;for(const q of['aro','pneu','disco','pinca'])if(D[n][q]){const m=new T.Mesh(geo(n,q,''),q=='aro'&&(id=='sertao'||id=='gt')?c.aroE:mt[q]);m.userData.k=q;m.castShadow=q=='pneu';(q=='pinca'?e:g).add(m)}e.add(g);const w={e,g,x,frente:z>0};rodas.push(w);vira.add(e)}
  somb??=new T.MeshBasicMaterial({map:sombraT(),transparent:true,opacity:.9,depthWrite:false});
  const so=new T.Mesh(cache.ps??=new T.PlaneGeometry(2.9,5.3).rotateX(-1.571),somb);so.position.y=.075;so.renderOrder=1;raiz.add(so);
  let ne;if(neon){ne=new T.Mesh(cache.pn??=new T.PlaneGeometry(3.5,6.6).rotateX(-1.571),new T.MeshBasicMaterial({map:brilho(),color:new T.Color(neon).multiplyScalar(2.4),transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false}));ne.position.y=.036;ne.scale.set(1.25,1,1.1);ne.renderOrder=2;raiz.add(ne)}
  if(REF){pint.envMap=deta.envMap=REF}
  let gi=0;return{esc:[-.62,.62].map(x=>[x,id=='sertao'?.5:.24,z-.08]),raiz,dano(x){pint.userData.u.dano.value=deta.userData.u.dano.value=x},corpo,vira,rodas,pint,deta,lant,so,ne,
    move(v,dt,est,inc,arf){gi+=v*dt/(.38*R[4]);for(const w of rodas){w.g.rotation.x=w.x*gi;w.e.rotation.y=(w.x<0?Math.PI:0)-(w.frente?est*.38:0)}corpo.rotation.z=inc;corpo.rotation.x=arf},
    freio(b){lant.emissiveIntensity=b?5:1.4},
    fim(){pint.dispose();deta.dispose();lant.dispose()}}}
