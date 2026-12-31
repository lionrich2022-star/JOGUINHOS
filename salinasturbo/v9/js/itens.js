import * as T from '../lib/three.js';
import {Malha,sorteador} from './util.js';
import {pegaKit} from './mundo.js';
import {urb} from './cidade.js';
const M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler(0,0,0,'YXZ'),P=new T.Vector3,S=new T.Vector3,LN=[-3.5,-1.2,1.2,3.5];let G;
// faixa livre da corrida: de 2 em 2 metros, ate onde o carro pode ir para cada lado sem encostar em carro parado, moto, poste ou arvore
export class Corredor{constructor(m){const p=m.p,n=this.n=Math.ceil((p.comp+300)/2),A=this.a=new Float32Array(n),B=this.b=new Float32Array(n),g=new Map,K=6,ch=(x,z)=>Math.floor(x/K)*1e4+Math.floor(z/K);
    for(const q of m.ped)for(const o of q.obs||[]){const k=ch(o[0],o[1]);g.has(k)?g.get(k).push(o):g.set(k,[o])}
    const e={},bate=(s,x)=>{p.ec(s,x,e);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const L=g.get(ch(e.x+i*K,e.z+j*K));if(L)for(const o of L){const X=o[0]-e.x,Z=o[1]-e.z,R=o[2]+1;if(X*X+Z*Z<R*R)return true}}return false};
    for(let i=0;i<n;i++){const s=i*2-100;A[i]=-5.95;B[i]=5.95;for(let x=.3;x<5.95;x+=.3)if(bate(s,x)){B[i]=Math.max(x-.3,1.2);break}for(let x=.3;x<5.95;x+=.3)if(bate(s,-x)){A[i]=-Math.max(x-.3,1.2);break}}
    // afunila aos poucos, para o carro escorregar pelo lado em vez de travar
    for(let i=1;i<n;i++){B[i]=Math.min(B[i],B[i-1]+.24);A[i]=Math.max(A[i],A[i-1]-.24)}for(let i=n-2;i>=0;i--){B[i]=Math.min(B[i],B[i+1]+.24);A[i]=Math.max(A[i],A[i+1]-.24)}}
  k(s){return Math.max(0,Math.min(this.n-1,Math.round((s+100)/2)))}
  esq(s){return this.a[this.k(s)]}
  dir(s){return this.b[this.k(s)]}
  poe(s,x,f=.4){return Math.max(this.esq(s)+f,Math.min(this.dir(s)-f,x))}}
function geos(){if(G)return G;const k=pegaKit(),b=(c,e,o={})=>new T.MeshStandardMaterial({color:c,emissive:e,...o});
  const moeda=new Malha;moeda.geo(new T.CylinderGeometry(.5,.5,.12,28),new T.Matrix4().makeRotationX(1.571),0xffc21a);moeda.geo(new T.TorusGeometry(.5,.07,6,22),new T.Matrix4(),0xffe27a);moeda.geo(new T.CylinderGeometry(.3,.3,.17,5),new T.Matrix4().makeRotationX(1.571),0xffe98f);
  const nit=new Malha;nit.geo(new T.CylinderGeometry(.3,.3,.9,20),new T.Matrix4(),0x1590ff);nit.geo(new T.SphereGeometry(.3,20,10),new T.Matrix4().makeTranslation(0,.45,0),0x1590ff);nit.geo(new T.CylinderGeometry(.09,.12,.25,12),new T.Matrix4().makeTranslation(0,.8,0),0xe8eef5);nit.geo(new T.CylinderGeometry(.31,.31,.2,20),new T.Matrix4(),0xffffff);
  const ima=new Malha;ima.geo(new T.TorusGeometry(.42,.15,12,24,Math.PI),new T.Matrix4(),0xe8203a);for(const x of[-.42,.42]){ima.geo(new T.CylinderGeometry(.15,.15,.3,12),new T.Matrix4().makeTranslation(x,-.15,0),0xe8203a);ima.geo(new T.CylinderGeometry(.155,.155,.2,12),new T.Matrix4().makeTranslation(x,-.38,0),0xf5f5f5)}
  const feno=new Malha;feno.geo(new T.CylinderGeometry(.85,.85,1.7,28),new T.Matrix4().makeRotationZ(1.571).setPosition(0,.85,0),0xd9ab4a);for(const x of[-.5,0,.5])feno.geo(new T.TorusGeometry(.86,.03,4,20),new T.Matrix4().makeRotationY(1.571).setPosition(x,.85,0),0x9c7428);for(const x of[-.86,.86])for(const r of[.65,.42,.2])feno.geo(new T.TorusGeometry(r,.025,3,16),new T.Matrix4().makeRotationY(1.571).setPosition(x,.85,0),0xa9812f);
  const bar=new Malha;for(let i=0;i<8;i++)for(const y of[.62,1])bar.geo(new T.BoxGeometry(.35,.26,.09),new T.Matrix4().makeTranslation(-1.225+i*.35,y,0),(i+(y>.8?1:0))%2?0xffffff:0xe52a1c);for(const x of[-1.05,1.05]){bar.geo(new T.BoxGeometry(.09,1.2,.09),new T.Matrix4().makeTranslation(x,.6,.02),0x444444);bar.geo(new T.BoxGeometry(.12,.08,.8),new T.Matrix4().makeTranslation(x,.05,0),0x444444)}
  const ra=new Malha,v=(x,y,z)=>new T.Vector3(x,y,z),w=1.9;ra.quad(v(-w,0,3),v(w,0,3),v(w,1.1,-3),v(-w,1.1,-3),v(0,.98,.18),[0,0,1,1]);
  const lad=new Malha;for(const x of[-w,w])lad.quad(v(x,0,3),v(x,0,-3),v(x,1.1,-3),v(x,1.09,-3),v(Math.sign(x),0,0),undefined,0xc8401f);lad.quad(v(-w,0,-3),v(w,0,-3),v(w,1.1,-3),v(-w,1.1,-3),v(0,0,-1),undefined,0xc8401f);
  const met=o=>new T.MeshStandardMaterial({vertexColors:true,metalness:.75,roughness:.25,...o});
  return G={moeda:[moeda.pronta(null).geometry,met({emissive:0x8a5200,emissiveIntensity:.7})],nitro:[nit.pronta(null).geometry,met({metalness:.4,emissive:0x0a4aa8,emissiveIntensity:.9})],ima:[ima.pronta(null).geometry,met({metalness:.3,emissive:0x5a0010,emissiveIntensity:.7})],
    cone:[k.gCone,k.vc],feno:[feno.pronta(null).geometry,k.vc],barra:[bar.pronta(null).geometry,k.vc],rampa:[ra.pronta(null).geometry,k.rampa],lado:[lad.pronta(null).geometry,k.vc],
    anel:[new T.RingGeometry(.8,1,36).rotateX(-1.571),new T.MeshBasicMaterial({color:0xff1e1e,transparent:true,opacity:.85,depthWrite:false})],bom:[new T.RingGeometry(.72,.95,36).rotateX(-1.571),new T.MeshBasicMaterial({color:0x27e07a,transparent:true,opacity:.8,depthWrite:false})]}}
const RAIO={cone:.75,feno:1.2,barra:1.55};
export class Itens{constructor(cena,p,f,co){const g=geos(),r=sorteador(f.semente+31),L=this.l=[];this.p=p;this.cena=cena;const add=(t,s,x,y=0)=>L.push({t,s,x:co?co.poe(s,x,t=='cone'?.1:.4):x,y,vivo:true});
    let s=f.vazio?1e9:95,nn=0,nr=0,ni=0;while(s<p.comp-70){const zn=p.zona(s),ur=urb(zn)||zn=='ponte',q=r(),l=r()*4|0;
        if(s>nn){nn=s+300;add('nitro',s,[-1.2,0,1.2,0][l]);s+=16;continue}
        if(!ur&&s>nr&&s<p.comp-160&&Math.abs(p.val(p.k,s+20))<.004){nr=s+430;add('rampa',s,LN[1+(r()*2|0)]);const x=L.at(-1).x;for(let i=0;i<6;i++)add('moeda',s+7+i*5.5,x,1.5+Math.sin((i+.6)/6.4*3.14)*2);s+=62;continue}
        if(s>ni&&s>400){ni=s+720;add('ima',s,0);for(let i=0;i<14;i++)add('moeda',s+22+i*4,Math.sin(i*.75)*2.6);s+=92;continue}
        if(q<.42){const m=(l+1)%4;for(let i=0;i<6;i++)add('moeda',s+i*4.2,r()<0?0:LN[l]+(q<.2?(LN[m]-LN[l])*i/5:0));s+=38}
        else{const ti=ur?(r()<.6?'cone':'barra'):r()<.5?'feno':'cone',qt=Math.min(1+(r()*(1+f.dif*.4)|0),2),a=r()*4|0;for(let i=0;i<qt;i++){const x=LN[(a+i)%4];if(ti=='cone')for(const d of[-1,0,1])add('cone',s+Math.abs(d)*.8,x+d*.85);else add(ti,s,x)}
          // as moedas ficam no vao mais folgado, longe do obstaculo
          const ob=L.slice(-(ti=='cone'?qt*3:qt)),vao=LN.concat(-2.4,0,2.4).map(x=>co?co.poe(s,x):x).map(x=>[Math.min(...ob.map(o=>Math.abs(o.x-x))),x]).sort((m,n)=>n[0]-m[0])[0][1];for(const d of[-4,0,4])add('moeda',s+d,vao);s+=44-f.dif*3}s+=6+r()*12}
    this.m={};for(const t of['moeda','nitro','ima','cone','feno','barra','rampa']){const a=L.filter(o=>o.t==t);if(!a.length)continue;const m=this.mk(g[t],a.length,t!='moeda');a.forEach((o,i)=>{o.i=i;o.m=m});this.m[t]=m;if(t=='rampa')this.m.lado=this.mk(g.lado,a.length)}
    this.ob=L.filter(o=>RAIO[o.t]).sort((a,b)=>a.s-b.s);const bo=L.filter(o=>o.t=='nitro'||o.t=='ima');this.m.anel=this.mk(g.anel,this.ob.length,false);this.m.bom=this.mk(g.bom,bo.length,false);
    for(const o of L)this.poe(o,0);this.ob.forEach((o,i)=>{const e=p.ec(o.s,o.x),k=o.t=='cone'?.65:RAIO[o.t]*1.05;this.mat(this.m.anel,i,e,.085,0,k,-e.i);o.an=i});bo.forEach((o,i)=>{const e=p.ec(o.s,o.x);this.mat(this.m.bom,i,e,.085,0,1.1)});for(const k in this.m)this.m[k].instanceMatrix.needsUpdate=true}
  mk([g,m],n,s=true){const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;o.castShadow=s;o.receiveShadow=s;if(!s&&g.type=='RingGeometry')o.renderOrder=1;this.cena.add(o);return o}
  mat(m,i,e,y,ry,k,rx=0,rz=0,dy=0){E.set(rx||e.i,-e.h+ry,rz);Q.setFromEuler(E);M.compose(P.set(e.x,e.y+y+dy,e.z),Q,S.setScalar(k));m.setMatrixAt(i,M)}
  poe(o,t){const e=this.p.ec(o.s,o.x);if(!o.vivo&&!o.voo){this.mat(o.m,o.i,e,-50,0,.001);return}
    if(o.voo){const v=o.voo;this.mat(o.m,o.i,e,.05,v.r,1,v.r*1.3,v.r*.7,v.y);return}
    if(o.t=='rampa'){this.mat(o.m,o.i,e,.06,0,1);this.mat(this.m.lado,o.i,e,.06,0,1);return}
    const g=o.t=='moeda'?t*3+o.s*.2:o.t=='nitro'||o.t=='ima'?t*2:0;this.mat(o.m,o.i,e,(o.t=='moeda'?.95:o.t=='nitro'?1.05:o.t=='ima'?1.2:.05)+o.y+(g&&o.t!='moeda'?Math.sin(t*3)*.12:0),g,1)}
  // devolve os eventos do carro do jogador
  passo(dt,t,j,ev){for(const o of this.l){const d=o.s-j.s;if(d<-14||d>300)continue;
      if(o.voo){const v=o.voo;v.t+=dt;v.vy-=22*dt;v.y+=v.vy*dt;o.s+=v.vs*dt;o.x+=v.vx*dt;v.r+=dt*9;if(v.y<0&&v.t>.3){v.y=0;v.vy*=-.35}if(v.t>2.2){o.voo=null;o.vivo=false}this.poe(o,t);o.m.instanceMatrix.needsUpdate=true;continue}
      if(!o.vivo)continue;const mv=o.t=='moeda'||o.t=='nitro'||o.t=='ima';
      if(o.t=='moeda'&&j.ima>0&&d<16&&d>-3){o.x+=(j.x-o.x)*Math.min(1,dt*9);o.y+=(j.y-o.y)*Math.min(1,dt*9);if(d>0)o.s-=dt*8}
      const dx=Math.abs(o.x-j.x);
      if(mv){if(Math.abs(d)<2.6&&dx<1.75&&Math.abs(o.y-j.y)<1.9){o.vivo=false;ev(o.t,o)}}
      else if(o.t=='rampa'){if(Math.abs(d)<3.2&&dx<2.3&&j.y<1.4)ev('rampa',o,d)}
      else if(Math.abs(d)<2.7&&dx<RAIO[o.t]+.75&&j.y<1){o.voo={t:0,y:.2,vy:7+Math.random()*3,vs:j.v*.75,vx:(o.x-j.x)*4+(Math.random()-.5)*4,r:0};this.mat(this.m.anel,o.an,this.p.ec(o.s),-50,0,.001);this.m.anel.instanceMatrix.needsUpdate=true;ev('bate',o)}
      if(mv)this.poe(o,t)}
    for(const k of['moeda','nitro','ima'])if(this.m[k])this.m[k].instanceMatrix.needsUpdate=true}
  fim(){for(const k in this.m){this.cena.remove(this.m[k]);this.m[k].dispose()}}}
