// Monta o cenario de uma fase: ceu, luz, terreno, rua, casas, igreja, canaviais e serra
import * as T from '../lib/three.js';
import A from '../dados/arvores.js';
import * as X from './texturas.js';
import {Malha,geoDe,sorteador,lim,mix,suave,ruido} from './util.js';
import {Pista,INI,PASSO,MEIA,FIM_FLO,ROT,larguraDir} from './pista.js';
import {montaDireta} from './juncao.js';
import {urb,kitCidade,predio,ponte,rio,jardim,texMatriz,matriz,pracaCentral,feira,mercado,faixaPed,pracinha,patio,torreMercado,TINTA_BUS,TINTA_ROUPA,TINTA_VE,TINTA_MO} from './cidade.js';
import {montaMer,montaSG,ponteCentro} from './real5.js';
import {montaReal,beira,rioLongo,muretaPonte,FIM_RUA,FIM_PAS,RUA0} from './real.js';
import {montaMercado} from './real2.js';
import {montaFlorips} from './real3.js';
import {montaRuas,partes,naRua,ocupado} from './ruas.js';
import * as FERR from './real3.js';
import {caixa} from './real.js';
const FE={...FERR,caixa};
import {montaAvenida,pisoAv,AV0,AV1} from './real4.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),M4=()=>new T.Matrix4(),UP=V(0,1,0);

export const CLIMAS={
  meiodia:{sol:[.2,.86,.46],corSol:0xfff4e2,fSol:3.4,topo:0x1b63c6,hor:0xc3dcec,brilho:0xfffaf0,nuvem:.5,nevoa:[190,980],hemi:.95,env:.7,exp:.93,mt:0x7f9db0},
  dia:{sol:[.62,.72,.42],corSol:0xfff0d8,fSol:3.5,topo:0x1f69c9,hor:0xc3dcec,brilho:0xfffaf0,nuvem:.62,nevoa:[160,900],hemi:.55,env:.62,exp:.92,mt:0x7f9db0},
  tarde:{sol:[-.55,.36,-.62],corSol:0xffd19a,fSol:3.6,topo:0x3f78b8,hor:0xf3d3a2,brilho:0xffdf9e,nuvem:.6,nevoa:[130,820],hemi:.6,env:.75,exp:.95,mt:0xb99f8b,ar:.6},
  porsol:{sol:[-.3,.15,-.9],corSol:0xffb685,fSol:3.3,topo:0x3b4a8f,hor:0xf7a878,brilho:0xffc070,nuvem:.7,nevoa:[110,760],hemi:.75,env:.95,exp:1,mt:0x8c5a62,molha:.12,ar:.5},
  noite:{sol:[.45,.6,.35],corSol:0x8fb0ff,fSol:.75,topo:0x050a1f,hor:0x1d2a52,brilho:0x9fb8ff,nuvem:.35,nevoa:[90,620],hemi:1.3,env:1.25,exp:1.12,mt:0x141d3b,noite:1,molha:.45},
  aurora:{sol:[.34,.2,-.85],corSol:0xffb3a0,fSol:2.9,topo:0x35508f,hor:0xf7b0a6,brilho:0xffd9b0,nuvem:.65,nevoa:[110,760],hemi:.7,env:.9,exp:1,mt:0x7d6a8c,molha:.35,ar:.42}};

let K=null; // materiais e geometrias, feitos uma vez so
function kit(){if(K)return K;const mat=(o)=>new T.MeshStandardMaterial(o);
  const as=X.asfalto(),ca=X.calcada(),te=X.terreno(),tl=X.telha(),fa=X.fachadas(),ig=texMatriz(),tx=u=>{const t=new T.TextureLoader().load(u);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
  const folha=(map,cor,o={})=>{const m=mat({map,color:cor,alphaTest:.42,side:T.DoubleSide,roughness:.8,envMapIntensity:.6,...o});
    m.onBeforeCompile=s=>{s.uniforms.uT=vento;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat fa=instanceMatrix[3].x*.21+instanceMatrix[3].z*.17;transformed.x+=sin(uT*1.7+fa+position.y*.4)*.018*position.y;transformed.z+=cos(uT*1.3+fa)*.012*position.y;\n#endif');
      // luz atravessando a folha
      s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.09;')};return m};
  const vento={value:0},fT=tx(A.texFolha),fI=tx(A.texIpe),casca=tx(A.texCasca);
  const cruz=(w,h,n=2)=>{const m=new Malha;for(let i=0;i<n;i++){const a=i/n*Math.PI,x=Math.cos(a)*w/2,z=Math.sin(a)*w/2;m.quad(V(-x,0,-z),V(x,0,z),V(x,h,z),V(-x,h,-z),UP)}const o=m.pronta(null).geometry;o.deleteAttribute('color');return o};
  const palmeira=(()=>{const t=new Malha,f=new Malha;let p=V(0,0,0);const H=7.4;for(let i=0;i<7;i++){const q=V(Math.sin(i/7*1.2)*.5,(i+1)*H/7,0),g=new T.CylinderGeometry(.165-.009*(i+1),.165-.009*i+(i?0:.05),H/7+.03,10);t.geo(g,M4().makeTranslation((p.x+q.x)/2,(p.y+q.y)/2,0),[0x8f8d86,0x99978f,0xa19f97,0x9b998f,0x96958a,0x8d9180,0x74895a][i]);p=q}
    for(let i=0;i<15;i++){const a=i/15*6.283*2+.3*i,lev=i<7?.95:.35,c=Math.cos(a),s=Math.sin(a);let r0=0,y0=p.y,an=lev;for(let k=0;k<4;k++){const r1=r0+Math.cos(an)*.92,y1=y0+Math.sin(an)*.92,w=.62;const P=(r,y,l)=>V(p.x+c*r-s*l,y-Math.abs(l)*.25,s*r+c*l);
        f.quad(P(r0,y0,-w),P(r0,y0,w),P(r1,y1,w),P(r1,y1,-w),V(-c*Math.sin(an)*.4,1,-s*Math.sin(an)*.4).normalize(),[0,k/4,1,(k+1)/4]);r0=r1;y0=y1;an-=.52}}
    const a=t.pronta(null).geometry,b=f.pronta(null).geometry;return[a,b]})();
  const pedra=new T.IcosahedronGeometry(1,2);{const p=pedra.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=.72+.5*ruido(x*2.2+5,y*2.2+z*1.7+9);p.setXYZ(i,x*q,y*q*.75,z*q)}pedra.computeVertexNormals()}
  const cone=new Malha;cone.geo(new T.ConeGeometry(.26,.85,16),M4().makeTranslation(0,.47,0),0xff5a14);cone.geo(new T.CylinderGeometry(.155,.2,.17,16),M4().makeTranslation(0,.5,0),0xffffff);cone.geo(new T.BoxGeometry(.62,.07,.62),M4().makeTranslation(0,.035,0),0xe04a10);
  const poste=new Malha;poste.geo(new T.CylinderGeometry(.13,.21,8.6,12),M4().makeTranslation(0,4.3,0),0xb3aea4);poste.geo(new T.BoxGeometry(2.1,.12,.12),M4().makeTranslation(0,8,0),0x6a4a30);poste.geo(new T.BoxGeometry(1.5,.12,.12),M4().makeTranslation(0,7.2,0),0x6a4a30);
  for(const x of[-.95,-.35,.35,.95])poste.geo(new T.CylinderGeometry(.045,.06,.2,8),M4().makeTranslation(x,8.15,0),0x3c4a52);
  poste.geo(new T.CylinderGeometry(.04,.04,2.4,6),M4().makeRotationZ(1.35).setPosition(-1.2,6.7,0),0x777777);poste.geo(new T.BoxGeometry(.7,.13,.3),M4().makeTranslation(-2.4,6.93,0),0x555b60);
  const vc=mat({vertexColors:true,roughness:.85}),kc=kitCidade(mat);
  K={...kc,pano:mat({roughness:.95}),vento,vc,rua:mat({map:as.mapa,normalMap:as.nor,normalScale:new T.Vector2(.5,.5),roughness:.82}),calcada:mat({map:ca.mapa,normalMap:ca.nor,roughness:.9}),chao:mat({map:te.mapa,normalMap:te.nor,vertexColors:true,roughness:1,envMapIntensity:.5}),
    telha:mat({map:tl.mapa,normalMap:tl.nor,roughness:.85}),fach:mat({map:fa.mapa,emissiveMap:fa.luz,emissive:0xffffff,emissiveIntensity:0,roughness:.8}),igr:mat({map:ig.mapa,emissiveMap:ig.luz,emissive:0xffffff,emissiveIntensity:0,roughness:.8}),
    folha:folha(fT,0xa9b878),folhaC:folha(fT,0xc2b06c),folhaO:folha(fT,0xd2dc8a,{emissive:0x26300c,emissiveIntensity:.5}),ipe:folha(fI,0xffe860,{emissive:0x4a3a00,emissiveIntensity:.35}),rosa:folha(fT,0xffffff),casca:mat({map:casca,roughness:1}),
    cana:folha(X.cana(),0xc9cfb0),capim:folha(X.capim(),0xb3aa84),palma:folha(X.palma(),0xffffff),pedra:mat({color:0x8d7a68,roughness:.95,normalMap:te.nor}),
    metal:mat({color:0xb9bec4,metalness:.85,roughness:.38}),xadrez:mat({map:X.xadrez(),roughness:.7}),rampa:mat({map:X.rampa(),emissiveMap:X.rampa(),emissive:0xffffff,emissiveIntensity:.35,roughness:.5}),
    luz:new T.MeshBasicMaterial({map:X.brilho(),color:0xffa850,transparent:true,opacity:.36,blending:T.AdditiveBlending,depthWrite:false,fog:false}),lamp:new T.MeshBasicMaterial({color:new T.Color(6,3.9,1.9),fog:false}),
    placa:t=>K['pl_'+t]??=(()=>{const m=X.placa(t);return mat({map:m,emissiveMap:m,emissive:0xffffff,emissiveIntensity:.12,roughness:.5})})(),
    gC1T:geoDe(A.copa1.tronco,1000),gC1F:geoDe(A.copa1.folha,1000),gOiT:geoDe(A.oiti.tronco,1000),gOiF:geoDe(A.oiti.folha,1000),gCeT:geoDe(A.cerrado.tronco,1000),gCeF:geoDe(A.cerrado.folha,1000),gCana:cruz(2.5,3.1,3),gCapim:cruz(.95,.62),gPalT:palmeira[0],gPalF:palmeira[1],pedraG:pedra,gCone:cone.pronta(null).geometry,gPoste:poste.pronta(null).geometry};
  // copas: normais apontando para fora deixam a luz macia
  for(const[g,h]of[[K.gOiF,3.6],[K.gC1F,5.8],[K.gCeF,3.4]]){const p=g.attributes.position,n=g.attributes.normal,v=V(0,0,0);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.y-=h;v.normalize();v.y=v.y*.8+.35;v.normalize();n.setXYZ(i,v.x,v.y,v.z)}}
  return K}
export const pegaKit=kit;

export function ceu(c){const u={topo:{value:new T.Color(c.topo)},hor:{value:new T.Color(c.hor)},bri:{value:new T.Color(c.brilho)},sol:{value:V(...c.sol).normalize()},nu:{value:c.nuvem},noite:{value:c.noite?1:0},t:{value:0}};
  const m=new T.Mesh(new T.SphereGeometry(1800,40,24),new T.ShaderMaterial({uniforms:u,side:T.BackSide,depthWrite:false,fog:false,
    vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 d;uniform vec3 topo,hor,bri,sol;uniform float nu,noite,t;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+17.;a*=.5;}return s;}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.),sd=max(dot(v,sol),0.);vec3 c=mix(hor,topo,pow(y,.52));
      c+=bri*(pow(sd,6.)*.22+pow(sd,60.)*.5)*(1.-noite*.75);c+=bri*smoothstep(noite>.5?.9993:.9991,.9997,sd)*(noite>.5?2.2:14.);
      if(v.y>.0){vec2 p=v.xz/(v.y+.16)*1.25+t*.004;float q=fb(p),e=fb(p+sol.xz*.16),a=smoothstep(1.-nu,1.-nu+.3,q)*smoothstep(.0,.16,v.y);
        vec3 lz=mix(hor*.72,bri*1.12,clamp(.5+(q-e)*3.2,0.,1.));if(noite>.5)lz=hor*.8;c=mix(c,lz,a*.88);
        if(noite>.5){vec2 g=v.xz/(v.y+.4)*110.;float s=h(floor(g));vec2 f=fract(g)-.5;c+=(1.-a)*step(.982,s)*smoothstep(.22,.0,length(f))*(.5+.9*h(floor(g)+3.));}}
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));m.renderOrder=-10;m.frustumCulled=false;m.u=u;return m}

function serras(c){const g=new T.Group;for(let k=0;k<2;k++){const R=1500-k*350,n=160,p=[],ix=[];for(let i=0;i<=n;i++){const a=i/n*6.2832,w=i%n,h=(k?52:120)*(.35+ruido(w*.09+k*40,3)+.45*ruido(w*.33+k*9,8));p.push(Math.cos(a)*R,-60,Math.sin(a)*R,Math.cos(a)*R,h,Math.sin(a)*R);if(i<n){const q=i*2;ix.push(q,q+1,q+2,q+1,q+3,q+2)}}
  const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(p,3));o.setIndex(ix);const cor=new T.Color(c.mt).lerp(new T.Color(c.hor),k?.22:.5);const m=new T.Mesh(o,new T.MeshBasicMaterial({color:cor,side:T.DoubleSide,fog:false}));m.frustumCulled=false;m.renderOrder=-9+k;m.material.depthWrite=false;g.add(m)}return g}

const PED=100;
export class Mundo{
  constructor(cena,render,f,detalhe){const k=kit();this.g=new T.Group;cena.add(this.g);this.f=f;const c=this.c=CLIMAS[f.clima],p=this.p=this.p1=new Pista(f),r=sorteador(f.semente+9);this.cena=cena;this.det=detalhe;this.O=f.off===null?-1e6:f.off||0;this.RI=f.ini??RUA0;this.RF=FIM_PAS+this.O;
    this.ceu=ceu(c);this.g.add(this.ceu);this.serra=serras(c);this.g.add(this.serra);
    // reflexos: fotografa o ceu
    const pm=new T.PMREMGenerator(render),ce=new T.Scene,cc=ceu(c);cc.scale.setScalar(.02);{const r2=sorteador(3),hz=new T.Color(c.hor);for(let i=0;i<26;i++){const h=.5+r2()*1.5,w=1.2+r2()*1.6,b=new T.Mesh(new T.BoxGeometry(2,h,w),new T.MeshBasicMaterial({color:hz.clone().multiplyScalar(c.noite?.12:.22+r2()*.4)}));b.position.set((i%2?1:-1)*(6.5+r2()),h/2-1.5,-15+(i>>1)*2.4);ce.add(b)}}const ch=new T.Mesh(new T.CircleGeometry(30,24),new T.MeshBasicMaterial({color:c.noite?0x0a0b10:new T.Color(c.hor).multiplyScalar(.28)}));ch.rotation.x=-1.571;ch.position.y=-1.5;ce.add(cc,ch);
    if(c.noite)for(let i=0;i<10;i++){const l=new T.Mesh(new T.PlaneGeometry(2.2,1.1),new T.MeshBasicMaterial({color:new T.Color(5,3,1.3),side:T.DoubleSide}));l.position.set(i%2?7:-7,4.5,-18+i*4);l.lookAt(0,0,0);ce.add(l)}
    this.rt=pm.fromScene(ce,.02,.1,100);pm.dispose();ce.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});cena.environment=this.rt.texture;cena.environmentIntensity=c.env;cena.fog=new T.Fog(new T.Color(c.hor).lerp(new T.Color(c.topo),.06),...c.nevoa);
    this.solDir=V(...c.sol).normalize();const sol=this.sol=new T.DirectionalLight(c.corSol,c.fSol);sol.castShadow=true;sol.shadow.mapSize.setScalar(detalhe>1?2048:1024);const q=sol.shadow.camera;q.left=q.bottom=-62;q.right=q.top=62;q.near=1;q.far=340;sol.shadow.bias=-.00006;sol.shadow.normalBias=.045;this.g.add(sol,sol.target);
    this.g.add(new T.HemisphereLight(new T.Color(c.hor),c.noite?0x2a1f18:0x8a6a48,c.hemi));
    k.fac2.emissiveIntensity=k.fach.emissiveIntensity=k.igr.emissiveIntensity=c.noite?1.15:f.clima=='porsol'||f.clima=='aurora'?.35:0;for(const t of['kryon','aya','guia','bemvindo'])k.placa(t).emissiveIntensity=c.noite?.75:.14;
    k.dir.emissiveIntensity=c.noite?.6:.15;
    this.ped=[];for(let a=INI;a<p.fim-10;a+=PED)this.pedaco(a,Math.min(a+PED,p.fim-4),r);
    if(!f.livre){this.portal(0,'SALINAS TURBO','#c8401f');this.portal(p.comp,'CHEGADA','#101418',true)}
    this.terreno();this.atualiza(0,0)}
  // trechos feitos com fotos: neles o cenario inventado nao aparece
  feito(s,g=0){const f=this.f;return f.real&&(f.dir!=null&&s<this.RI+5+g||f.mer!=null&&s<(f.sg!=null?f.av??1e9:this.RI+5)+g||s>=this.RI-g&&s<this.RF+g||f.flo!=null&&s<f.flo+FIM_FLO+g||f.av!=null&&s>=f.av+AV0-g&&s<f.av+AV1+500+g)}
  // altura do chao em qualquer lugar; null se cair em cima (ou perto demais) de outro trecho da rua
  solo(P,min){if(this.f.mer==null&&this.f.dir==null)return;const p=this.p1,g=p.perto(P.x,P.z);return g.d<min?null:p.chao(g.s,g.lat)}
  // o mesmo mundo, com a distancia contada a partir de O
  visto(O){if(!O)return this;const eu=this,w=Object.create(this),p=Object.create(this.p);w.quadro=s=>eu.quadro(s+O);p.relevo=(s,l)=>eu.p.relevo(s+O,l);w.p=p;return w}
  meio(s){const z=this.p.zonas.find(o=>s<o.b);return(z.a+z.b)/2}
  quadro(s){const e=this.p.em(s),c=Math.cos(e.h),q=Math.sin(e.h),P=V(e.x,e.y,e.z),R=V(c,0,q),F=V(q,0,-c);return{e,P,R,F,pt:(l,y,a=0)=>V(P.x+R.x*l+F.x*a,P.y+y,P.z+R.z*l+F.z*a),m:(l,y,a=0,ry=0,sx=1,sy=sx,sz=sx)=>{const m=M4().makeRotationY(-e.h+ry);m.scale(V(sx,sy,sz));return m.setPosition(P.x+R.x*l+F.x*a,P.y+y,P.z+R.z*l+F.z*a)}}}
  terreno(){if(this.f.mer!=null||this.f.dir!=null)return this.terrenoPerto();const p=this.p,co=[0,3.5,6.5,8.5,10.5,13,17,22,28,36,46,58,75,98,130,175,240,330,450],xs=[...co.slice(1).reverse().map(v=>-v),...co],z0=p.z[0],z1=p.z[p.n-1],dz=4,nl=Math.floor((z0-z1)/dz),C=xs.length,cor=new T.Color,bs=48;
    const verde=new T.Color(this.f.clima=='tarde'?0x7d7f3c:0x64753a),seco=new T.Color(0xa8925a),terra=new T.Color(0x9c5634),lote=new T.Color(0x8f8a66);
    for(let b=0;b<nl;b+=bs){const pos=[],uv=[],cl=[],ix=[],nn=Math.min(bs,nl-b);for(let i=0;i<=nn;i++){const z=z0-(b+i)*dz,s0=p.porZ(z),e0=p.em(s0);for(let j=0;j<C;j++){const x=e0.x+xs[j];let s=s0,lat=xs[j]*Math.cos(e0.h);
        if(Math.abs(xs[j])<100){for(let q=0;q<7;q++){const e=p.em(s);s+=((x-e.x)*Math.sin(e.h)-(z-e.z)*Math.cos(e.h))*.8}const e=p.em(s);lat=(x-e.x)*Math.cos(e.h)+(z-e.z)*Math.sin(e.h)}
        const y=p.chao(s,lat),zn=p.zona(s),a=Math.abs(lat);pos.push(x,y,z);uv.push(x/5,z/5);const v=ruido(x*.035,z*.035);cor.copy(verde).lerp(seco,lim(v*1.5-.25+(zn=='serra'?.15:0),0,1));cor.lerp(terra,urb(zn)?.4:zn=='ponte'?0:suave(15,7.5,a)*.9);if(zn=='cana'&&a>11&&a<44)cor.lerp(terra,.75);if(urb(zn)&&a<34)cor.lerp(lote,.4);if(this.f.real&&s>this.RI-90&&s<705+this.O){if(lat>20)cor.copy(verde).lerp(seco,v*.3).multiplyScalar(.95);else if(lat<-60)cor.copy(verde).lerp(seco,v*.6)}if(zn=='serra')cor.lerp(terra,suave(.55,.85,ruido(x*.05+9,z*.05))*.7);cl.push(cor.r,cor.g,cor.b)}}
      for(let i=0;i<nn;i++)for(let j=0;j<C-1;j++){const q=i*C+j;ix.push(q,q+1,q+C,q+1,q+C+1,q+C)}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(cl,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,K.chao);m.receiveShadow=true;this.g.add(m)}}
  // chao calculado pelo trecho de rua mais perto, porque a rua da a volta no Mercado
  terrenoPerto(){const p=this.p,T0=64,verde=new T.Color(0x64753a),seco=new T.Color(0xa8925a),terra=new T.Color(0x9c5634),lote=new T.Color(0x8f8a66),cor=new T.Color;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let j=0;j<p.n;j++){x0=Math.min(x0,p.x[j]);x1=Math.max(x1,p.x[j]);z0=Math.min(z0,p.z[j]);z1=Math.max(z1,p.z[j])}
    const G=460,i0=Math.floor((x0-G)/T0),i1=Math.ceil((x1+G)/T0),j0=Math.floor((z0-G)/T0),j1=Math.ceil((z1+G)/T0),fino=new Set;for(let i=i0;i<i1;i++)for(let j=j0;j<j1;j++)if(p.perto((i+.5)*T0,(j+.5)*T0).d<118)fino.add(i+','+j);
    const bl=new Map,rioC=this.f.off!=null;for(let i=i0;i<i1;i++)for(let j=j0;j<j1;j++){const fi=fino.has(i+','+j),n=fi?(this.det>1?16:13):2,c=T0/n,ch=Math.floor(i/6)+','+Math.floor(j/6);let q=bl.get(ch);if(!q)bl.set(ch,q={pos:[],uv:[],cl:[],ix:[]});const b0=q.pos.length/3;
      const poe=(x,z,dy=0)=>{const g=p.perto(x,z),s=g.s,lat=g.lat,y=p.chao(s,lat)+dy,a=Math.abs(lat),v=ruido(x*.035,z*.035),zn=p.zona(s);q.pos.push(x,y,z);q.uv.push(x/5,z/5);cor.copy(verde).lerp(seco,lim(v*1.5-.25,0,1));cor.lerp(terra,urb(zn)?.4:.0);if(urb(zn)&&a<34)cor.lerp(lote,.4);if(rioC&&s>this.RI-20&&s<705+this.O){if(lat>20)cor.copy(verde).lerp(seco,v*.3).multiplyScalar(.95);else if(lat<-60)cor.copy(verde).lerp(seco,v*.6)}q.cl.push(cor.r,cor.g,cor.b)};
      for(let u=0;u<=n;u++)for(let w=0;w<=n;w++)poe(i*T0+u*c,j*T0+w*c);for(let u=0;u<n;u++)for(let w=0;w<n;w++){const k=b0+u*(n+1)+w;q.ix.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1)}
      // saia nas emendas entre o chao detalhado e o de longe
      if(fi)for(const[di,dj]of[[-1,0],[1,0],[0,-1],[0,1]])if(!fino.has((i+di)+','+(j+dj)))for(let u=0;u<n;u++){const L=t=>di?[(i+(di>0))*T0,j*T0+t*c]:[i*T0+t*c,(j+(dj>0))*T0],k=q.pos.length/3;poe(...L(u));poe(...L(u+1));poe(...L(u),-6);poe(...L(u+1),-6);q.ix.push(k,k+1,k+2,k+1,k+3,k+2,k,k+2,k+1,k+1,k+2,k+3)}}
    for(const q of bl.values()){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q.pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(q.uv,2));g.setAttribute('color',new T.Float32BufferAttribute(q.cl,3));g.setIndex(q.ix);g.computeVertexNormals();const m=new T.Mesh(g,K.chao);m.receiveShadow=true;this.g.add(m)}}
  inst(g,mat,ms,sombra=true,cores,perto=0){if(!ms.length)return;const o=new T.InstancedMesh(g,mat,ms.length);ms.forEach((m,i)=>{o.setMatrixAt(i,m);if(cores)o.setColorAt(i,cores[i])});o.castShadow=sombra;o.receiveShadow=true;o.computeBoundingSphere();this.at.add(o);if(perto)o.layers.set(1);if(perto)(this.at.perto??=[]).push([o,perto]);return o}
  pedaco(a,b,r){const p=this.p,k=K,at=this.at=new T.Group;at.a=a;at.b=b;this.ped.push(at);this.g.add(at);
    const B={hex:new Malha,fac2:new Malha,tij:new Malha,reb:new Malha,grade:new Malha,agua:new Malha,rua:new Malha,calc:new Malha,fach:new Malha,telha:new Malha,liso:new Malha,metal:new Malha,luz:new Malha,lamp:new Malha,igr:new Malha,par:new Malha,hexR:new Malha,barro:new Malha,foto:new Malha,foto2:new Malha,placas:new Malha,mad:new Malha,margem:new Malha,anun:new Malha,foto3:new Malha,foto4:new Malha,asf:new Malha,pedraF:new Malha,terra:new Malha,let3:new Malha,let4:new Malha,let5:new Malha,trilha:new Malha,letr:new Malha,pedrisco:new Malha},I=this.I={obs:[],oi:[],ar:[],hatch:[],picape:[],van:[],moto:[],bici:[],onibus:[],gente1:[],gente2:[],gente3:[],gente4:[],c1:[],ce:[],ip:[],ro:[],cana:[],cap:[],pal:[],ped:[],pos:[]};const noite=this.c.noite;
    const faixaL=(m,s,s2,l0,y0,l1,y1,n,uv)=>{const A0=p.em(s,l0),B0=p.em(s,l1),A1=p.em(s2,l0),B1=p.em(s2,l1);m.quad(V(A0.x,A0.y+y0,A0.z),V(B0.x,B0.y+y1,B0.z),V(B1.x,B1.y+y1,B1.z),V(A1.x,A1.y+y0,A1.z),n,uv)};
    for(let s=a;s<b-.01;s+=4){const e=Math.min(s+4,b),n=V(0,1,0);const zn=p.zona(s),ur=urb(zn);
      const re=this.f.real&&s>=this.RI&&s<this.RF;if(this.f.flo!=null&&s-this.f.flo<FIM_FLO)continue;const pa=this.f.av!=null&&s>=this.f.av+AV0&&pisoAv(s-this.f.av);const mz=this.f.mer!=null&&s>=this.f.mer-2&&s<(this.f.sg??1e9)+6&&(this.f.sg!=null||s<this.f.mer+410);const dz=this.f.dir!=null&&s<this.f.off2+240,Ld=dz?larguraDir(s-this.f.dir+2)+.35:MEIA+.35;faixaL(dz?s<this.f.dir+40?B.hexR:B.asf:mz?B.asf:pa?B[pa]:re&&s-this.O>=RUA0?B.hexR:zn=='bloquete'||zn=='feira'||zn=='onibus'?B.hex:B.rua,s,e,-Ld,.05,Ld,.05,n,[0,s/15,1,e/15]);if(dz&&s<this.f.off2+200)continue;if(zn=='ponte'){if(this.f.sg!=null)ponteCentro(this,B,s,e);else this.f.real?muretaPonte(this,B,s,e):ponte(this,B,s,e);continue}if(zn=='mercado')mercado(this,B,s,p.zonas.find(o=>s<o.b))
      for(const q of[-1,1])if(re&&q>0&&s-this.O>=FIM_RUA)beira(this.visto(this.O),B,I,s-this.O,e-this.O,r);else if(ur&&pa!='terra'){const h=p.val(p.h,s),lado=V(-q*Math.cos(h),0,-q*Math.sin(h));for(const[x,y,bo]of partes(this.f,s,e,q)){if(bo)continue;faixaL(B.calc,x,y,q*7.15,.05,q*7.15,.24,lado,[0,x/3,.08,y/3]);faixaL(B.calc,x,y,q*7.15,.24,q*10.8,.24,n,[0,x/3,1.2,y/3])}}
      else if(zn=='serra'){const h=p.val(p.h,s),lado=V(-q*Math.cos(h),0,-q*Math.sin(h));for(const[y0,y1,d]of[[.42,.58,.05],[.58,.66,-.05],[.66,.82,.05]])faixaL(B.metal,s,e,q*(8+d),y0,q*(8-d),y1,lado);if(Math.round(s/4)%1==0){const f=this.quadro(s);B.metal.geo(new T.BoxGeometry(.12,.9,.12),f.m(q*8.12,.42),0xffffff)}}
      else if(Math.round(s/4)%2==0&&pa!='terra'){const f=this.quadro(s);B.liso.geo(new T.CylinderGeometry(.07,.09,1.3,6),f.m(q*10.2,.6),0x6b4a30);for(const y of[.45,.8,1.12]){const e1=p.em(s,q*10.2),e2=p.em(s+8,q*10.2);B.liso.quad(V(e1.x,e1.y+y,e1.z),V(e2.x,e2.y+y,e2.z),V(e2.x,e2.y+y+.025,e2.z),V(e1.x,e1.y+y+.025,e1.z),V(0,1,0),undefined,0x999999)}}}
    // casas, dos dois lados
    for(const q of[-1,1]){let s=a+.5;while(s<b-6){const w=7.4+r()*3.4;if(s+w>b)break;const sm=s+w/2,zn=p.zona(sm);if(this.feito(sm,2)||ocupado(this.f,s-.2,s+w+.2,q)){s=Math.min(s+1,b);continue}
        if(urb(zn)&&!(q<0&&/jardim|praca|feira|mercado|pracinha/.test(zn))&&!(q>0&&zn=='onibus')&&!(zn=='praca'&&Math.abs(sm-this.meio(sm))<w/2+12)){if(r()<.05&&zn=='cidade'){const f=this.quadro(sm);I.c1.push(f.m(q*17,0,0,r()*6,.8+r()*.4));B.liso.geo(new T.BoxGeometry(.25,2.4,w),f.m(q*11,1.2),0xd9c9a8)}else if(zn=='cidade'&&r()<.1)this.casa(B,sm,q,w,r);else predio(this,B,sm,q,w,zn=='praca'?'historico':zn=='cidade'&&r()<.09?'historico':/jardim|feira|mercado|pracinha/.test(zn)?'cidade':zn,r)}s+=w+(r()<.12?1.4:.04)}}
    // coisas espalhadas
    const dn=this.det>1?1:.55;
    for(let s=a;s<b;s+=1){const zn=p.zona(s),ur=urb(zn);if(this.feito(s))continue;for(const q of[-1,1]){if(naRua(this.f,s,q,1.5))continue;
        const poe=(L,l,d,e,ry=r()*6.28)=>{const f=this.quadro(s);L.push(f.m(l,p.relevo(s,l)+d,0,ry,e))};
        if(zn=='cana'){for(let l=12.5;l<(dn<1?28:42);l+=2.3)if(r()<.78)poe(I.cana,q*(l+r()*.8),-.05,.85+r()*.4)}
        if(zn=='ponte'){for(let i=0;i<2;i++){if(this.f.sg!=null)break;const l=q*(11+r()*r()*70),y=p.relevo(s,l);if(y>-4.4)(r()<.12?I.oi:I.ar).push(this.quadro(s).m(l,y,0,r()*6,.9+r()*1.2))}}else if(!ur){const n=dn<1?1:3;for(let i=0;i<n;i++)poe(I.cap,q*(7.9+r()*r()*(zn=='cana'?4:16)),-.03,.7+r()*.9);
          if(r()<(zn=='serra'?.2:.035)*dn){const l=q*((zn=='serra'?13:46)+r()*r()*95),t=r();poe(t<.5?I.ce:t<.8?I.c1:t<.93?I.ip:I.ro,l,-.15,.75+r()*.6)}
          if(zn=='serra'&&r()<.1*dn){const l=q*(10.5+r()*r()*60);I.ped.push(this.quadro(s).m(l,p.relevo(s,l)-.1,0,r()*6,.4+r()*1.7,.4+r()*1.3))}
        }else{const vaga=Math.abs(((s+14)%28+28)%28-14)>3.4;if(!/praca|cidade|feira|mercado|pracinha|onibus/.test(zn)&&s%18==(q>0?4:13)&&vaga&&r()<(zn=='cidade'?.4:.75)){const f=this.quadro(s);this.arv=s;I.oi.push(f.m(q*9.5,.2,0,r()*6,.72+r()*.3));B.liso.geo(new T.BoxGeometry(1.1,.12,1.1),f.m(q*9.3,.27),0x6b4a33)}if(s%6==(q>0?1:4)&&vaga&&!(s%18<=(q>0?7:16)&&s%18>=(q>0?1:10))&&!(zn=='praca'&&q>0)&&!(zn=='onibus'&&q>0)&&r()<(/cidade|praca|feira|mercado|pracinha|onibus/.test(zn)?.72:.34)){const f=this.quadro(s),t=r();if(t<.36){for(let i=0;i<2+r()*3;i++)I.moto.push(f.m(q*(8.6+r()*.3),.24,i*.95-1,1.571*q+(r()-.5)*.4,1))}else I[t<.72?'hatch':t<.87?'picape':'van'].push(f.m(q*8.45,.24,0,(q>0?Math.PI:0)+(r()-.5)*.05,1.06))}
          const mv=/cidade|feira|mercado|onibus/.test(zn);if(r()<(mv?.085:.03)*(dn<1?.6:1)){const f=this.quadro(s);I['gente'+(1+(r()*4|0))].push(f.m(q*(zn=='mercado'&&q<0?12.6:10.15+r()*.35),.24,0,r()<.8?(r()<.5?0:Math.PI)+(r()-.5)*.5:r()*6,.95+r()*.1))}if(r()<.018&&mv)I.bici.push(this.quadro(s).m(q*10.1,.24,.4,(r()-.5)*.3+1.35,1));
          if(/feira|praca|pracinha/.test(zn)&&q<0&&r()<(zn=='feira'?.5:.16)*dn){const f=this.quadro(s);I['gente'+(1+(r()*4|0))].push(f.m(-(zn=='feira'?17+(r()*3|0)*5.6+(r()-.5)*.8:13+r()*14),.29,0,r()*6,.95+r()*.1))}
          if(r()<.04&&!/praca|feira|mercado|pracinha|onibus/.test(zn))poe(r()<.6?I.oi:I.pal,q*(28+r()*50),-.1,.9+r()*.5)}}}
    const foge=s=>{const r=naRua(this.f,s,1,.6);return r?s-r.a<r.b-s?r.a-.8:r.b+.8:s};
    for(let s0=Math.ceil(a/28)*28;s0<b;s0+=28){const s=foge(s0),s2=foge(s0+28),zn=p.zona(s),fl=x=>this.f.flo!=null&&x-this.f.flo<FIM_FLO,em3=x=>fl(x)&&Math.abs(x-this.f.flo-ROT)<58;if(zn=='serra'||zn=='ponte'||em3(s)||this.f.av!=null&&s>this.f.av+1240)continue;const f=this.quadro(s),ur=zn!='cana',l=fl(s)?14.3:ur?9.9:11.2,l2=fl(s2)?14.3:ur?9.9:11.2,cv=em3(s2);I.pos.push(f.m(l,ur?.2:0));
      for(const x of[-.95,-.35,.35,.95]){const e1=p.em(s,l+x),e2=p.em(s2,l2+x),S=6;if(cv||/serra|ponte/.test(p.zona(s2)))break;for(let i=0;i<S;i++){const P=t=>V(mix(e1.x,e2.x,t),mix(e1.y,e2.y,t)+8.3-1.1*4*t*(1-t),mix(e1.z,e2.z,t)),u=P(i/S),v=P((i+1)/S),z=.03;B.liso.quad(u,v,v.clone().setY(v.y+z),u.clone().setY(u.y+z),V(0,1,0),undefined,0x1a1a1a)}}
      if(ur&&!cv&&!/ponte/.test(p.zona(s2)))for(const[x,y,sg]of[[-.12,6.5,.75],[.12,6.25,.95],[-.12,5.95,.8]]){const e1=p.em(s,l+x),e2=p.em(s2,l2+x),S=6,P=t=>V(mix(e1.x,e2.x,t),mix(e1.y,e2.y,t)+y-sg*4*t*(1-t),mix(e1.z,e2.z,t));for(let i=0;i<S;i++){const u=P(i/S),v=P((i+1)/S);B.liso.quad(u,v,v.clone().setY(v.y+.06),u.clone().setY(u.y+.06),f.R.clone().negate(),undefined,0x121212);B.liso.quad(u,v,v.clone().setY(v.y+.06),u.clone().setY(u.y+.06),f.R,undefined,0x121212)}}
      if(ur&&Math.round(s/28)%4==0&&!this.f.real){const c1=f.pt(l,8.1),S=6,c2=f.pt(-11,5.6);for(let i=0;i<S;i++){const P=t=>c1.clone().lerp(c2,t).add(V(0,-1.1*4*t*(1-t),0)),u=P(i/S),v=P((i+1)/S);B.liso.quad(u,v,v.clone().setY(v.y+.035),u.clone().setY(u.y+.035),f.F,undefined,0x151515);B.liso.quad(u,v,v.clone().setY(v.y+.035),u.clone().setY(u.y+.035),f.F.clone().negate(),undefined,0x151515)}
        const pl=new T.Mesh(K.gPlR??=new T.PlaneGeometry(1.5,.38),K.plRua);pl.applyMatrix4(f.m(l-.95,3.1,.05));this.at.add(pl)}
      if(noite){B.lamp.geo(new T.BoxGeometry(.55,.05,.22),f.m(l-2.4,ur?7.05:6.85));const g=(l,a,y)=>f.pt(l,y,a);B.luz.quad(g(-2,-8,.09),g(12,-8,.09),g(12,8,.09),g(-2,8,.09),V(0,1,0));
        B.lamp.geo(new T.BoxGeometry(.5,.05,.22),this.quadro(s+14).m(-7.6,7.05));const f2=this.quadro(Math.min(s+14,p.fim-2));B.luz.quad(f2.pt(-12,.095,-8),f2.pt(2,.095,-8),f2.pt(2,.095,8),f2.pt(-12,.095,8),V(0,1,0));B.metal.geo(new T.CylinderGeometry(.07,.1,7.1,8),f2.m(-9.7,3.6));B.metal.geo(new T.BoxGeometry(2.3,.08,.08),f2.m(-8.6,7.12))}}
    for(const z of p.zonas)if(z.a>=a&&z.a<b){if(/jardim|praca|feira|ponte|pracinha|onibus/.test(z.t))at.b=Math.max(at.b,z.b+10);if(z.t=='jardim'){jardim(this,B,I,z,r);this.direcao(B,(z.a+z.b)/2-10)}if(z.t=='ponte')rio(this,B,z);if(z.t=='praca'){pracaCentral(this,B,I,z,r,noite);matriz(this,B,(z.a+z.b)/2)}if(z.t=='feira')feira(this,B,I,z,r);if(z.t=='pracinha')pracinha(this,B,I,z,r,noite);if(z.t=='onibus')patio(this,B,I,z,r);if(z.t=='mercado')torreMercado(this,B,z)}
    for(let s=Math.ceil((a-60)/168)*168+60;s<b;s+=168)if(s>90&&s>=a&&s<p.comp-60&&/cidade|praca|feira|pracinha/.test(p.zona(s))&&!this.feito(s,12))faixaPed(this,B,s,Math.round(s/168)%2==0);
    if(this.f.real)for(const[O,fn]of[[this.O,montaReal],[this.f.off2,montaMercado],[this.f.flo,montaFlorips],[this.f.mer,montaMer],[this.f.sg,montaSG],[this.f.av,montaAvenida]]){if(O==null)continue;const w=this.visto(O),t={b:b-O};fn(w,B,I,t,a-O,b-O,r);at.b=Math.max(at.b,t.b+O);if(fn==montaReal&&a-O<FIM_PAS+30)rioLongo(w,B,a-O,Math.min(b-O,FIM_PAS+10))}if(this.f.dir!=null)montaDireta(this,B,I,at,a,b,r,montaMer);if(this.f.real)montaRuas(this,B,I,at,a,b,FE);
    if(this.f.festa)for(let s=Math.ceil(a/16)*16;s<b;s+=16)if(urb(p.zona(s)))this.bandeiras(B,s,r);
    // paineis
    for(let s=Math.ceil(a/230)*230+90;s<b;s+=230){if(s<120||s>p.comp-60||s<a)continue;const n=Math.round((s-90)/230),t=['kryon','aya','guia'][n%3],ur=p.cid[Math.round((s-INI)/PASSO)];if(p.zona(s)=='jardim'||this.feito(s,12))continue;if(ur)this.portico(B,s,t);else this.outdoor(B,s,n%2?1:-1,t)}
    if(a<=-20&&b>-20&&this.f.flo==null&&this.f.av==null)this.outdoor(B,-20,0,'bemvindo');
    const ad=(m,mt,sm)=>{const o=m.pronta(mt,sm);if(o)at.add(o)};ad(B.rua,k.rua,false);ad(B.calc,k.calcada,false);ad(B.hex,k.hex,false);ad(B.fac2,k.fac2);ad(B.tij,k.tij);ad(B.reb,k.reb);ad(B.grade,k.grade);ad(B.agua,k.agua,false);ad(B.fach,k.fach);ad(B.telha,k.telha);ad(B.liso,k.vc);ad(B.metal,k.metal);ad(B.igr,k.igr);for(const n of['foto','foto2','foto3','foto4','let3','let4','let5','placas','mad','anun','letr','par'])ad(B[n],k[n]);for(const n of['asf','pedraF','terra','trilha','margem','pedrisco','hexR','barro'])ad(B[n],k[n],false);if(noite){const o=B.luz.pronta(k.luz,false);if(o){o.renderOrder=2;at.add(o)}ad(B.lamp,k.lamp,false)}
    // carros e motos param no asfalto, junto do meio-fio (na corrida a rua fica livre), e acompanham a ladeira
    for(const t of['hatch','picape','van','moto','bici','onibus'])I[t]=I[t].filter(m=>{const e=m.elements;let s=0,D=1e9;for(let q=a-20;q<b+30;q+=2){const d=(p.val(p.x,q)-e[12])**2+(p.val(p.z,q)-e[14])**2;if(d<D){D=d;s=q}}if(D>1200)return this.f.mer==null&&this.f.dir==null||p.perto(e[12],e[14]).d>9;
      let h=p.val(p.h,s);s+=(e[12]-p.val(p.x,s))*Math.sin(h)-(e[14]-p.val(p.z,s))*Math.cos(h);h=p.val(p.h,s);const R=V(Math.cos(h),0,Math.sin(h)),l=(e[12]-p.val(p.x,s))*R.x+(e[14]-p.val(p.z,s))*R.z,al=Math.abs(l),fl=this.f.flo!=null&&s-this.f.flo<FIM_FLO;
      if(!fl&&t!='bici'&&al>7.3&&al<9.35&&!/ponte|serra|cana/.test(p.zona(s))){if(p.desvia)return false;const n=(t=='moto'?6.15:6.02)*Math.sign(l),y=e[13];m.setPosition(p.val(p.x,s)+R.x*n,y-.19,p.val(p.z,s)+R.z*n)}
      if((this.f.mer!=null||this.f.dir!=null)&&!fl&&p.perto(e[12],e[14]).d<5.5)return false;// nas curvas fechadas, nenhum carro parado fica no meio da pista
      const y=p.val(p.y,s),i=Math.atan((p.val(p.y,s+2)-p.val(p.y,s-2))/4);if(Math.abs(i)<.008||Math.abs(e[13]-y)>1.2)return true;const P=[e[12],e[13],e[14]];m.setPosition(0,0,0);m.premultiply(M4().makeRotationAxis(R,i));m.setPosition(...P);return true});
    // onde o veiculo do passeio esbarra
    at.obs=I.obs.map(([v,q])=>[v.x,v.z,q]);const ob=(L,q,ds=[0])=>{for(const m of L){const e=m.elements,g=Math.hypot(e[8],e[10]);for(const d of ds)at.obs.push([e[12]+e[8]/g*d,e[14]+e[10]/g*d,q])}};ob(I.hatch,.95,[-1.2,0,1.2]);ob(I.picape,1,[-1.6,0,1.6]);ob(I.van,1,[-1.2,0,1.2]);ob(I.onibus,1.4,[-4.2,-2.1,0,2.1,4.2]);ob(I.moto,.42,[-.5,.4]);ob(I.bici,.35);ob(I.oi,.4);ob(I.pos,.3);ob(I.pal,.35);for(const n of[1,2,3,4])ob(I['gente'+n],.32);
    this.inst(k.gOiT,k.casca,I.oi);this.inst(k.gOiF,k.folhaO,I.oi);this.inst(k.gAr??=(()=>{const m=new Malha;for(let i=0;i<9;i++){const a=i*.7,l=.35,q=.62,c=Math.cos(a),s=Math.sin(a),x=Math.cos(i*2.4)*l,z=Math.sin(i*2.4)*l;m.quad(V(x-c*q,0,z-s*q),V(x+c*q,0,z+s*q),V(x+c*q,1.05,z+s*q),V(x-c*q,1.05,z-s*q),V(x,1,z).normalize())}const o=m.pronta(null).geometry;o.deleteAttribute('color');return o})(),k.folhaO,I.ar,this.det>1);
    I.sedan=[];I.trail=[];if(k.sedan){I.sedan=I.hatch.filter((m,i)=>m.sedan??i%2);I.hatch=I.hatch.filter((m,i)=>!(m.sedan??i%2))}if(k.trail){I.trail=I.moto.filter((_,i)=>i%3==2);I.moto=I.moto.filter((_,i)=>i%3!=2)}
    for(const t of['hatch','sedan','picape','van','moto','trail','bici','onibus','gente1','gente2','gente3','gente4']){const ms=I[t];if(!ms?.length)continue;const lg=t[0]=='g'||t=='bici'?170:t=='moto'||t=='trail'?230:0;const pal=t=='moto'||t=='trail'||t=='bici'?TINTA_MO:t=='onibus'?TINTA_BUS:t[0]=='g'?TINTA_ROUPA:TINTA_VE,cs=ms.map(m=>{const c=pal[r()*pal.length|0];return new T.Color(m.tinta??m.cor??c)});this.inst(k[t][0],t[0]=='g'?k.pano:k.lata,ms,this.det>1||t[0]!='g',cs,lg);this.inst(k[t][1],t[0]=='g'?k.vc:k.lata2,ms,this.det>1&&t[0]!='g',null,lg)}
    this.inst(k.gC1T,k.casca,I.c1);this.inst(k.gC1F,k.folha,I.c1);this.inst(k.gCeT,k.casca,I.ce);this.inst(k.gCeF,k.folhaC,I.ce);this.inst(k.gC1T,k.casca,I.ip);this.inst(k.gC1F,k.ipe,I.ip);
    this.inst(k.gCeT,k.casca,I.ro);this.inst(k.gCeF,k.rosa,I.ro);this.inst(k.gCana,k.cana,I.cana,this.det>1);this.inst(k.gCapim,k.capim,I.cap,false,null,260);this.inst(k.gPalT,k.vc,I.pal);this.inst(k.gPalF,k.palma,I.pal);this.inst(k.pedraG,k.pedra,I.ped);this.inst(k.gPoste,k.vc,I.pos)}
  casa(B,s,q,w,r){const f=this.quadro(s),t=r(),n=t<.36?r()*8|0:t<.72?8+(r()*4|0):12+(r()*4|0),alto=n>=12?7.2+r()*.5:4+r()*.7,D=9+r()*3,L=10.75,cor=X.CORES[n],y0=-.25,c=n%4,l=n>>2,e=.0015,uv=[c/4+e,1-(l+1)/4+e,(c+1)/4-e,1-l/4-e],g=(d,y,a)=>f.pt(q*(L+d),y,a),fr=f.R.clone().multiplyScalar(-q),h=w/2;
    B.fach.quad(g(0,y0+.45,q*h),g(0,y0+.45,-q*h),g(0,alto,-q*h),g(0,alto,q*h),fr,uv);
    for(const z of[-1,1])B.liso.quad(g(0,y0,z*h),g(D,y0,z*h),g(D,alto,z*h),g(0,alto,z*h),f.F.clone().multiplyScalar(z),undefined,cor);
    const be=.55,cu=1.5+r()*.6,tr=n<8&&r()<.35; // algumas lojas tem platibanda reta
    if(tr){B.liso.quad(g(0,alto,-h),g(0,alto,h),g(0,alto+.9,h),g(0,alto+.9,-h),fr,undefined,cor);for(const z of[-1,1])B.liso.quad(g(0,alto,z*h),g(D,alto,z*h),g(D,alto+.9,z*h),g(0,alto+.9,z*h),f.F.clone().multiplyScalar(z),undefined,cor);B.liso.geo(new T.BoxGeometry(.34,.14,w+.1),f.m(q*L,alto+.95),0xf4efe3);B.liso.quad(g(0,alto+.3,-h),g(0,alto+.3,h),g(D,alto+.3,h),g(D,alto+.3,-h),V(0,1,0),undefined,0x8b8378)}
    else{const nf=fr.clone().multiplyScalar(cu).add(V(0,D/2,0)).normalize(),nb=fr.clone().multiplyScalar(-cu).add(V(0,D/2,0)).normalize(),ye=alto-.12;
      B.telha.quad(g(-be,ye,-h-.12),g(-be,ye,h+.12),g(D/2,alto+cu,h+.12),g(D/2,alto+cu,-h-.12),nf,[0,0,w/3.4,1.7]);B.telha.quad(g(D+be,ye,-h-.12),g(D+be,ye,h+.12),g(D/2,alto+cu,h+.12),g(D/2,alto+cu,-h-.12),nb,[0,0,w/3.4,1.7]);
      B.liso.quad(g(-be,ye-.13,-h-.12),g(-be,ye-.13,h+.12),g(-be,ye,h+.12),g(-be,ye,-h-.12),fr,undefined,0x7a4326);B.liso.quad(g(-be,ye-.13,-h-.12),g(-be,ye-.13,h+.12),g(.02,ye-.05,h+.12),g(.02,ye-.05,-h-.12),V(0,-1,0),undefined,0x5a3a26);
      for(const z of[-1,1]){const A0=g(0,alto,z*h),B0=g(D,alto,z*h),C0=g(D/2,alto+cu,z*h);B.liso.quad(A0,B0,C0,C0,f.F.clone().multiplyScalar(z),undefined,cor)}
      B.telha.geo(new T.CylinderGeometry(.14,.14,w+.2,8),f.m(q*(L+D/2),alto+cu).multiply(M4().makeRotationX(1.571)))}
    if(n<8){const cs=[[0xd8402a,0xffffff],[0x1f7a4a,0xffffff],[0x1f5fa8,0xffe9a8]][r()*3|0],N=10;for(let i=0;i<N;i++){const a0=mix(-h+.3,h-.3,i/N),a1=mix(-h+.3,h-.3,(i+1)/N);B.liso.quad(g(-1.5,2.62,a0),g(-1.5,2.62,a1),g(.02,3.12,a1),g(.02,3.12,a0),fr.clone().multiplyScalar(.35).add(V(0,1,0)).normalize(),undefined,cs[i%2]);B.liso.quad(g(-1.5,2.4,a0),g(-1.5,2.4,a1),g(-1.5,2.62,a1),g(-1.5,2.62,a0),fr,undefined,cs[i%2])}}}
  bandeiras(B,s,r){const f=this.quadro(s),cs=[0xff3b30,0xffd21f,0x1fa9ff,0x2fc46b,0xff5fb0,0xffffff];for(let i=0;i<34;i++){const t=(i+.5)/34,l=mix(-10.6,10.6,t),y=6.4-1.5*4*t*(1-t)*.5,a=.2,c=cs[(i+(s/16|0))%6];const P=(d,e)=>f.pt(l+d,y+e,0);for(const nz of[-1,1]){const n=f.F.clone().multiplyScalar(nz).add(V(0,.6,0)).normalize(),z=nz*.004;const Q=(d,e)=>P(d,e).addScaledVector(f.F,z);B.liso.quad(Q(-a,-.62),Q(0,-.42),Q(0,0),Q(-a,0),n,undefined,c);B.liso.quad(Q(0,-.42),Q(a,-.62),Q(a,0),Q(0,0),n,undefined,c)}}}
  painel(f,l,y,a,w,h,t,ry=0){const m=new T.Mesh(K['gp'+w+h]??=new T.PlaneGeometry(w,h),K.placa(t));m.applyMatrix4(f.m(l,y,a,ry));m.castShadow=true;this.at.add(m);const v=new T.Mesh(m.geometry,m.material);v.applyMatrix4(f.m(l,y,a,ry+Math.PI).setPosition(f.pt(l,y,a).addScaledVector(V(Math.sin(-f.e.h+ry),0,Math.cos(-f.e.h+ry)),-.42)));this.at.add(v)}
  direcao(B,s){const f=this.quadro(s);B.metal.geo(new T.CylinderGeometry(.11,.14,6.4,10),f.m(8.4,3.2));B.metal.geo(new T.CylinderGeometry(.07,.09,5,10),f.m(6,6.3).multiply(M4().makeRotationZ(1.571)));B.metal.geo(new T.BoxGeometry(4.4,2.3,.08),f.m(4.4,6.3,.08));const m=new T.Mesh(K.gDir??=new T.PlaneGeometry(4.3,2.15),K.dir);m.applyMatrix4(f.m(4.4,6.3,-.02));m.castShadow=true;this.at.add(m)}
  outdoor(B,s,q,t){const f=this.quadro(s);if(q==0){this.portico(B,s,t);return}const l=q*14.5,y=this.p.relevo(s,l),ry=-q*.32;for(const d of[-3,3])B.metal.geo(new T.CylinderGeometry(.16,.2,7,10),f.m(l+d*Math.cos(ry),y+3.2,d*Math.sin(ry)));B.metal.geo(new T.BoxGeometry(9.5,4.8,.25),f.m(l,y+6.6,.2,ry));this.painel(f,l,y+6.6,-.02,9.2,4.6,t,ry)}
  portico(B,s,t){const f=this.quadro(s);for(const q of[-1,1]){B.metal.geo(new T.CylinderGeometry(.2,.26,9.4,12),f.m(q*9.2,4.6));}for(const y of[6.1,9.2])B.metal.geo(new T.BoxGeometry(18.6,.2,.2),f.m(0,y,.3));for(let x=-9;x<9;x+=1.8)B.metal.geo(new T.BoxGeometry(.09,3.5,.09),f.m(x+.9,7.65,.3).multiply(M4().makeRotationZ(x%3.6?.5:-.5)));this.painel(f,0,7.65,0,7.4,3.7,t)}
  portal(s,txt,cor,fim){const f=this.quadro(s),B=new Malha,X2=new Malha;for(const q of[-1,1]){for(const d of[-.45,.45])B.geo(new T.CylinderGeometry(.13,.13,8.4,10),f.m(q*8.4,4.2,d));for(let y=.5;y<8;y+=.95)B.geo(new T.BoxGeometry(.07,1.25,.07),f.m(q*8.4,y+.4,0).multiply(M4().makeRotationX((y/.95|0)%2?.75:-.75)));}
    for(const y of[6.6,8.4])B.geo(new T.BoxGeometry(17.4,.18,.9),f.m(0,y));this.at=this.g;const o=B.pronta(K.metal);this.g.add(o);
    const m=X.faixa(txt,cor),p=new T.Mesh(new T.PlaneGeometry(14.4,1.8),new T.MeshStandardMaterial({map:m,emissiveMap:m,emissive:0xffffff,emissiveIntensity:this.c.noite?.9:.3,roughness:.6}));p.applyMatrix4(f.m(0,7.5,-.5));this.g.add(p);
    const n=V(0,1,0);X2.quad(f.pt(-7,.075,-1),f.pt(7,.075,-1),f.pt(7,.075,1),f.pt(-7,.075,1),n,[0,0,1.75,1]);const x=X2.pronta(K.xadrez,false);this.g.add(x)}
  atualiza(s,t,c=1){const tr=c<.4,fr=c>-.4;const vis=this.det>1?620:this.f.real?440:380;for(const k of this.ped){k.visible=k.b>s-(tr?vis:45)&&k.a<s+(fr?vis:45);if(k.visible&&k.perto)for(const[o,d]of k.perto)o.visible=Math.max(k.a-s,s-k.b)<(this.det>1?d:d*.7)}K.vento.value=t;this.ceu.u.t.value=t;const e=this.p.em(s+34*c);this.sol.target.position.set(e.x,e.y,e.z);this.sol.position.set(e.x+this.solDir.x*170,e.y+this.solDir.y*170,e.z+this.solDir.z*170)}
  segue(cam){this.ceu.position.copy(cam.position);this.serra.position.set(cam.position.x,cam.position.y*.55-8,cam.position.z)}
  fim(){this.cena.remove(this.g);const comum=new Set(Object.values(K).flat().filter(v=>v?.isBufferGeometry));this.g.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry&&!comum.has(o.geometry))o.geometry.dispose()});this.sol.shadow.map?.dispose();this.rt.dispose()}
}
