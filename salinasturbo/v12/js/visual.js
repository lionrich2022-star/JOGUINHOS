// Visual realista: texturas de verdade (Poly Haven, dominio publico), lataria, reflexo, luz no ar e correcao de cor
import * as T from '../lib/three.js';
import {sorteador} from './util.js';
import {tela,tex} from './texturas.js';

// ---------- correcao de cor (vale para todos os niveis) ----------
T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`
vec3 CustomToneMapping( vec3 color ) { vec3 g=sqrt(ACESFilmicToneMapping(color*1.06));
  g=mix(g,g*g*(3.-2.*g),.42);
  float l=dot(g,vec3(.2126,.7152,.0722)),s=max(g.r,max(g.g,g.b))-min(g.r,min(g.g,g.b));
  g=mix(vec3(l),g,1.+.34*(1.-s));
  g+=vec3(-.022,.002,.034)*(1.-l)*(1.-l)*smoothstep(0.,.12,l);
  g*=mix(vec3(1.),vec3(1.035,1.005,.955),smoothstep(.35,.95,l));
  g=clamp(g,0.,1.);return g*g; }`);

// segura o clarao do sol nas superficies lisas (LAT_CARRO: carros, ainda mais suave)
// ponto com conta quebrada vira preto em vez de estragar o reflexo dos carros
T.ShaderChunk.opaque_fragment+='\ngl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(400.));\n';// max e min trocam a conta quebrada por zero em qualquer placa de video
T.ShaderChunk.lights_fragment_end+=`
#if defined( STANDARD )
#ifdef LAT_CARRO
reflectedLight.directSpecular=min(reflectedLight.directSpecular*.3,vec3(.16));reflectedLight.indirectSpecular=min(reflectedLight.indirectSpecular,vec3(metalnessFactor>.95?2.4:.75));
#ifdef USE_CLEARCOAT
clearcoatSpecularDirect=min(clearcoatSpecularDirect*.25,vec3(.9));clearcoatSpecularIndirect=min(clearcoatSpecularIndirect,vec3(1.6));
#endif
#else
reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(.35));
#endif
#endif
`;
// ---------- texturas ----------
const TX={},MED={asf:[.1112,.1095,.0968],tij:[.4142,.1948,.103],reb:[.4163,.373,.3583],hex:[.4151,.3389,.2444],telha:[.3158,.0847,.023],terra:[.2279,.0971,.0383],pav:[.4962,.4773,.3467]};
const RUG={asf:.77,tij:.99,reb:.92,hex:.87,telha:.92,terra:.67,pav:.84};
let pronto=null,leve=false;
export function carregaTx(nivel){return pronto??=(()=>{leve=nivel<1;const s=nivel>1?'g':'p',L=new T.TextureLoader;return Promise.all(Object.keys(MED).flatMap(k=>[[k,`v12/img/tx/${k}-${s}.webp`],[k+'N',`v12/img/tx/${k}N-${s}.jpg`]].map(async([n,u])=>{if(leve&&n!=k)return;let t;try{t=await L.loadAsync(u)}catch{return}t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=nivel>1?12:nivel?6:2;if(n==k)t.colorSpace=T.SRGBColorSpace;TX[n]=t})))})()}
export const fotoTx=k=>TX[k]?.image;
export const U={ssr:{value:0},molha:{value:0},t:{value:0}};
const junta=(m,f,chave)=>{const a=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{a?.call(m,s,r);f(s)};m.customProgramCacheKey=()=>chave;m.needsUpdate=true};
const RUIDO=`float dH(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float dR(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(dH(i),dH(i+vec2(1,0)),f.x),mix(dH(i+vec2(0,1)),dH(i+vec2(1,1)),f.x),f.y);}
`;
// t textura, m tamanho em metros (ou repeticoes, no modo uv), f forca da cor, n do relevo, r da rugosidade
// modo: chao, parede ou uv | troca: a foto substitui o desenho | rua: brilho do asfalto | cor: tinta por cima
export function detalha(m,{t,m:tam,f=1,n=1,r=.6,modo='parede',troca=0,rua=0,cor=null,duplo=1,borra=5}){if(!m||m.userData.det)return m;m.userData.det=1;if(!TX[t]||!leve&&!TX[t+'N'])return m;
  const D={};D['DET_'+modo.toUpperCase()]=1;if(troca)D.DET_TROCA=1;if(rua)D.DET_RUA=1;if(duplo&&!leve)D.DET_DUPLO=1;if(!leve)D.DET_NOR=1;m.defines={...m.defines,...D};
  junta(m,s=>{Object.assign(s.uniforms,{dMap:{value:TX[t]},dNor:{value:TX[t+'N']||null},dMed:{value:new T.Vector3(...MED[t])},dE:{value:modo=='uv'?tam:1/tam},dF:{value:new T.Vector4(f,n,r,RUG[t])},dCor:{value:new T.Color(cor??0xffffff)},uMolha:U.molha});
    s.vertexShader='varying vec3 vDP;varying vec3 vDN;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
      vec4 dw=vec4(transformed,1.);vec3 dn=objectNormal;
      #ifdef USE_INSTANCING
      dw=instanceMatrix*dw;dn=mat3(instanceMatrix)*dn;
      #endif
      vDP=(modelMatrix*dw).xyz;vDN=mat3(modelMatrix)*dn;`);
    s.fragmentShader=`varying vec3 vDP;varying vec3 vDN;uniform sampler2D dMap,dNor;uniform vec3 dMed,dCor;uniform vec4 dF;uniform float dE,uMolha;\n`+RUIDO+s.fragmentShader.replace('#include <map_fragment>',`
      vec3 dNn=vDN/max(length(vDN),1e-4),dT=vec3(1.,0.,0.),dB=vec3(0.,0.,-1.);vec2 dU=vec2(vDP.x,-vDP.z)*dE;
      #ifdef DET_PAREDE
      if(abs(dNn.y)<.75){dT=normalize(vec3(dNn.z,0.,-dNn.x));dB=vec3(0.,1.,0.);dU=vec2(dot(vDP,dT),vDP.y)*dE;}
      #endif
      #ifdef DET_UV
      dU=vMapUv*dE;{vec3 px=dFdx(vDP),py=dFdy(vDP);vec2 ux=dFdx(dU),uy=dFdy(dU);float q=ux.x*uy.y-uy.x*ux.y;q=q<0.?-1.:1.;dT=normalize((px*uy.y-py*ux.y)*q+1e-6);dB=normalize((py*ux.x-px*uy.x)*q+1e-6);}
      #endif
      vec3 dd=texture2D(dMap,dU).rgb/dMed;
      #ifdef DET_DUPLO
      vec2 dU2=vec2(dU.x*.8-dU.y*.6,dU.x*.6+dU.y*.8)*.23+.37;vec3 d2=texture2D(dMap,dU2).rgb/dMed;dd*=mix(vec3(1.),d2,.55);
      #endif
      #ifdef DET_NOR
      vec3 dz=texture2D(dNor,dU).xyz;
      #else
      vec3 dz=vec3(.5,.5,dF.w);
      #endif
      #ifdef DET_TROCA
        #ifdef USE_MAP
        diffuseColor.rgb*=textureLod(map,vMapUv,${borra.toFixed(1)}).rgb;
        #endif
      #else
        #include <map_fragment>
      #endif
      diffuseColor.rgb*=mix(vec3(1.),dd,dF.x)*dCor;
      #ifdef DET_RUA
      {float a=dR(vDP.xz*.16),b=dR(vDP.xz*.55+7.);diffuseColor.rgb*=mix(1.,.9,smoothstep(.42,.8,a*.65+b*.35))*mix(1.,.74,uMolha);}
      #endif
    `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor*(1.+(dz.z-dF.w)*dF.z*2.),.04,1.);
      #ifdef DET_RUA
      roughnessFactor=1.;
      #endif`).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
      #ifdef DET_RUA
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=vec3(0.);// asfalto, bloquete e terra sem brilho nenhum
      #endif`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      {vec2 q=(dz.xy*2.-1.)*dF.y;normal=normalize(1e-5+normal+(viewMatrix*vec4(dT*q.x+dB*q.y,0.)).xyz);}`)
      .replace('#include <opaque_fragment>',`#include <opaque_fragment>
`)},'det'+[t,modo,troca,rua,duplo,borra,leve].join('_'));return m}

export function realca(k){
  for(const n of['rua','asf','hex','hexR','chao','terra','barro','trilha','pedrisco'])if(k[n]){k[n].roughness=1;k[n].metalness=0;k[n].envMapIntensity=0}
  detalha(k.rua,{t:'asf',m:3.1,f:1,n:1.1,r:.8,modo:'chao',rua:1,cor:0xd2d1d0});
  detalha(k.asf,{t:'asf',m:3.1,f:1,n:1.1,r:.8,modo:'chao',rua:1,cor:0xd2d1d0});
  detalha(k.tij,{t:'tij',m:1.5,f:1,n:1.2,modo:'parede',troca:1,duplo:0,cor:0xd6cbc4,borra:8});
  for(const q of['reb','par'])detalha(k[q],{t:'reb',m:2.6,f:.95,n:1,modo:'parede'});
  if(!leve)for(const q of['foto','foto2','foto3','fac2','fach','igr'])detalha(k[q],{t:'reb',m:2.2,f:.6,n:.6,modo:'parede',duplo:0});
  detalha(k.hex,{t:'hex',m:7,f:1,n:1.3,r:.8,modo:'uv',troca:1,rua:1,duplo:0,borra:6,cor:0xcfcfd2});detalha(k.hexR,{t:'hex',m:7.14,f:1,n:1.3,r:.8,modo:'uv',troca:1,rua:1,duplo:0,borra:6,cor:0xcfcfd2});
  detalha(k.calcada,{t:'pav',m:1.7,f:.8,n:.8,modo:'parede'});if(k.calc)detalha(k.calc,{t:'pav',m:1.7,f:.8,n:.8,modo:'chao'});
  detalha(k.telha,{t:'telha',m:1,f:1,n:1.2,modo:'uv',troca:1,duplo:0,borra:8});
  detalha(k.chao,{t:'terra',m:2.8,f:.8,n:1,modo:'chao',rua:1});detalha(k.terra,{t:'terra',m:2.8,f:.85,n:1,modo:'chao',rua:1});
  if(!leve)detalha(k.vc,{t:'pav',m:1.1,f:.32,n:.35,r:.3,duplo:0});
  detalha(k.pedraF,{t:'pav',m:1.4,f:.8,n:1,modo:'parede',duplo:0});
}

// ---------- lataria: riscos, poeira e brilho metalico ----------
let RISCO=null;
function riscos(){if(RISCO)return RISCO;const r=sorteador(41),S=1024,[c,g]=tela(S);g.fillStyle='#000';g.fillRect(0,0,S,S);g.globalCompositeOperation='lighter';g.lineCap='round';
  const volta=f=>{for(const x of[-S,0,S])for(const y of[-S,0,S]){g.save();g.translate(x,y);f();g.restore()}};
  for(let i=0;i<34;i++){const x=r()*S,y=r()*S,q=60+r()*190;volta(()=>{const k=g.createRadialGradient(x,y,0,x,y,q);k.addColorStop(0,'rgba(0,0,255,.32)');k.addColorStop(1,'rgba(0,0,255,0)');g.fillStyle=k;g.fillRect(x-q,y-q,2*q,2*q)})}
  for(let i=0;i<260;i++){const x=r()*S,y=r()*S,a=(r()-.5)*(r()<.7?.5:3),l=20+r()*150,cu=(r()-.5)*30;volta(()=>{g.strokeStyle=`rgba(255,0,0,${.15+r()*.4})`;g.lineWidth=1.3;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l/2+cu,y+Math.sin(a)*l/2-cu,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()})}
  // riscos fundos: cada um com sua "ordem", os de valor alto aparecem primeiro e os outros surgem com as batidas
  for(let i=0;i<90;i++){const x=r()*S,y=r()*S,a=(r()-.5)*.55,n=1+(r()*4|0),v=70+185*(i/90);for(let j=0;j<n;j++){const l=60+r()*230,dy=(j-n/2)*(5+r()*3),dx=r()*40,cu=(r()-.5)*16,w=1.4+r()*3.2;volta(()=>{g.strokeStyle=`rgba(0,${v|0},0,1)`;g.lineWidth=w;g.setLineDash(j%2?[l*.4,6,l*.2,4]:[]);g.beginPath();g.moveTo(x+dx,y+dy);g.quadraticCurveTo(x+dx+l/2,y+dy+Math.sin(a)*l/2+cu,x+dx+Math.cos(a)*l,y+dy+Math.sin(a)*l);g.stroke()})}}
  RISCO=tex(c,{cor:false,an:8});return RISCO}
export function lataria(m,{inst=false,poeira=.55}={}){const u=m.userData.u={dano:{value:.22},pe:{value:new T.Vector4(0,0,0,0)},gl:{value:0},fa:{value:new T.Vector4(0,0,0,0)},fc:{value:new T.Color(1,1,1)}};m.defines={...m.defines,LAT_CARRO:1,...(leve?{}:{LAT_FINO:1}),...(inst?{LAT_INST:1}:{})};
  junta(m,s=>{Object.assign(s.uniforms,{uRis:{value:riscos()},uDano:u.dano,uPo:{value:poeira},uPe:u.pe,uGl:u.gl,uFa:u.fa,uFc:u.fc});
    s.vertexShader='varying vec3 vLP;varying vec3 vLN;varying float vLS;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
      vLP=position;vLN=normal;vLS=0.;
      #ifdef USE_INSTANCING
      vLS=fract(instanceMatrix[3].x*.37+instanceMatrix[3].z*.71);
      #endif`);
    s.fragmentShader='varying vec3 vLP;varying vec3 vLN;varying float vLS;uniform sampler2D uRis;uniform float uDano,uPo,uGl;uniform vec4 uPe,uFa;uniform vec3 uFc;vec3 lR;float lK=0.,lF=0.,lG=0.,lP=0.,lV=0.;\n'+RUIDO+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      #ifndef LAT_INST
      if(uPe.a+uGl+uFa.x>.01){vec3 nn=vNormal/max(length(vNormal),1e-4),vv=vViewPosition/max(length(vViewPosition),1e-4),aa=abs(vLN);float fr=1.-clamp(abs(dot(nn,vv)),0.,1.),px=max(length(fwidth(vLP)),1e-5);
        // perolada e camaleao: a cor muda conforme o angulo
        diffuseColor.rgb=mix(diffuseColor.rgb,uPe.rgb,clamp(smoothstep(.22,.86,fr)*uPe.a,0.,1.));
        // flocos de brilho
        if(uGl>.01){float e=.0034*exp2(floor(log2(max(px*.8/.0034,1.))));vec3 c=floor(vLP/e);float h=dH(c.xy+c.z*7.3),g=dH(c.yz*1.7+c.x*3.1);lK=step(.74,h)*g*.8*pow(abs(sin(g*50.+dot(vv,vec3(9.,7.,11.))*5.)),4.)*uGl*mix(1.,.45,clamp(log2(e/.0034)*.4,0.,1.));}
        // faixas
        if(uFa.x>.5){float f=0.,x=abs(vLP.x),y=vLP.y-uFa.y,z=vLP.z,w=px*.8+.001,cima=1.-smoothstep(.55,.7,aa.x),lado=smoothstep(.55,.7,aa.x);
          if(uFa.x<1.5)f=smoothstep(.07-w,.07+w,x)*(1.-smoothstep(.25-w,.25+w,x))*cima;
          else if(uFa.x<2.5)f=max(1.-smoothstep(.2-w,.2+w,x),smoothstep(.235-w,.235+w,x)*(1.-smoothstep(.26-w,.26+w,x)))*cima;
          else if(uFa.x<3.5){float k=.045+.02*clamp((uFa.w-z)*.4,0.,1.);f=max(1.-smoothstep(k-w,k+w,abs(y)),smoothstep(k+.02-w,k+.02+w,-y)*(1.-smoothstep(k+.035-w,k+.035+w,-y)))*lado;}
          else if(uFa.x<4.5){vec2 c=floor(vec2(z,vLP.y)/.105);float q=mod(c.x+c.y,2.);f=q*lado*smoothstep(-.1,-.7,z-dH(c)*.35);}
          else{float t=abs(fract(z*.95)-.5)*2.,b=(t-.5)*.2,k=.03+.05*clamp((uFa.w-z)*.3,0.,1.);f=(1.-smoothstep(k-w,k+w,abs(y-b)))*lado;}
          diffuseColor.rgb=mix(diffuseColor.rgb,uFc,f*.97);}}
      #endif
      {vec3 a=abs(vLN);vec2 q=a.x>.62?vec2(vLP.z,vLP.y):a.y>.62?vec2(vLP.z,vLP.x):vec2(vLP.x,vLP.y*.8);q+=vLS*vec2(3.7,1.9);
      lR=texture2D(uRis,q*.62).rgb;float lado=a.y>.62?.35:1.;
      #ifdef LAT_INST
      lV=(1.-smoothstep(.02,.06,dot(diffuseColor.rgb,vec3(.33))))*step(.78,vLP.y);
      #endif
      lF=lR.r*(1.-lV);lG=smoothstep(0.,.1,lR.g-(1.02-uDano*.95*mix(.6,1.,lado)))*(1.-lV);
      float baixo=1.-smoothstep(.12,.62,vLP.y);lP=uPo*clamp(baixo*(.35+lR.b*1.5)+lR.b*.16*lado,0.,.8)*(1.-lV*.7);
      diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,1.16)*.88;diffuseColor.rgb=max(diffuseColor.rgb,vec3(0.));diffuseColor.rgb=mix(diffuseColor.rgb,min(diffuseColor.rgb*1.5+.1,vec3(1.)),lF*.4);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.43,.45),lG*.85);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.2,.13),lP*.55);}`)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      totalEmissiveRadiance+=lK*(diffuseColor.rgb*1.6+.12)*1.7*(1.-lP);`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=mix(clamp(roughnessFactor+lF*.12+lG*.35+lP*.5,.04,1.),.05,lV);`)
      .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
      metalnessFactor*=(1.-lG*.6)*(1.-lP)*(1.-lV);`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      #ifdef LAT_FINO
      {float px=length(fwidth(vLP));float k=(1.-smoothstep(.0012,.006,px))*(1.-lV);if(k>.01){vec3 p=floor(vLP*420.);vec2 e=vec2(dH(p.xy+p.z*7.),dH(p.yz+p.x*3.))-.5;normal=normalize(normal+vec3(e,0.)*.13*k);}}
      #endif`)
      .replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
      #ifdef USE_CLEARCOAT
      material.clearcoatF0=vec3(.085);material.clearcoatRoughness=clamp(material.clearcoatRoughness+lF*.22+max(lP-.12,0.)*.6,.02,1.);material.clearcoat*=(1.-lG*.9)*(1.-lP*.75);
      #endif`)},'lat'+(inst?1:0)+(leve?1:0));return m}

// vidros dos carros parados: a cor azul-escura vira vidro espelhado
export function vidraca(m){m.defines={...m.defines,LAT_CARRO:1};junta(m,s=>{s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      float vG=step(diffuseColor.r*2.2,diffuseColor.b)*(1.-step(.03,diffuseColor.b));roughnessFactor=mix(roughnessFactor,.03,vG);`).replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
      material.specularColor=mix(material.specularColor,vec3(.14),vG);`)},'vidraca');return m}

// ---------- reflexo de verdade: o carro reflete a rua por onde passa ----------
export class Reflexo{
  constructor(cena,R,nivel){this.R=R;this.cena=cena;this.n=nivel;this.i=0;this.pos=new T.Vector3(1e9,0,0);this.rt=new T.WebGLCubeRenderTarget(nivel>1?256:96,{type:T.UnsignedByteType});this.c=new T.CubeCamera(.4,nivel>1?420:260,this.rt);this.c.coordinateSystem=R.coordinateSystem;this.c.updateCoordinateSystem();this.ok=false;this.fila=0;this.q=0}
  get mapa(){return this.rt.texture}
  face(i,x,y,z,some){const R=this.R,a=R.shadowMap.autoUpdate,al=R.getRenderTarget(),v=some.map(o=>o.visible);some.forEach(o=>o.visible=false);R.shadowMap.autoUpdate=false;const s=U.ssr.value;U.ssr.value=0;
    this.c.position.set(x,y,z);this.c.updateMatrixWorld(true);R.setRenderTarget(this.rt,i);R.clear();R.render(this.cena,this.c.children[i]);R.setRenderTarget(al);R.shadowMap.autoUpdate=a;U.ssr.value=s;some.forEach((o,j)=>o.visible=v[j])}
  // no nivel alto atualiza uma face por quadro; no medio, tira uma foto a cada 90 metros
  passo(p,some){if(this.n<1)return;if(this.fila<=0){if(this.n<2&&this.ok&&this.pos.distanceTo(p)<90)return;if(this.n>1&&this.ok&&this.pos.distanceTo(p)<.6&&++this.q<90)return;this.q=0;this.fila=6;this.pos.copy(p)}
    if(this.ok&&(this.i++&1))return;const i=6-this.fila;this.face(i,this.pos.x,this.pos.y+1.1,this.pos.z,some);if(--this.fila==0){this.rt.texture.needsPMREMUpdate=true;this.ok=true}}
  tudo(p,some){if(this.n<1)return;this.pos.copy(p);for(let i=0;i<6;i++)this.face(i,p.x,p.y+1.1,p.z,some);this.fila=0;this.rt.texture.needsPMREMUpdate=true;this.ok=true}
  fim(){this.rt.dispose()}
}

// ---------- luz no ar, reflexo na rua e sombra de contato (um passo so) ----------
const LUZ=(alto)=>({uniforms:{tDiffuse:{value:null},tDepth:{value:null},P:{value:new T.Matrix4},iP:{value:new T.Matrix4},up:{value:new T.Vector3(0,1,0)},sol:{value:new T.Vector3},solUV:{value:new T.Vector3},cSol:{value:new T.Color},ar:{value:1},q:{value:new T.Vector2(1,1)}},
  vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:(alto?'#define ALTO\n':'')+`varying vec2 u;uniform sampler2D tDiffuse,tDepth;uniform mat4 P,iP;uniform vec3 up,sol,solUV,cSol;uniform float ar;uniform vec2 q;
  vec3 pos(vec2 a,float d){vec4 c=iP*vec4(a*2.-1.,d*2.-1.,1.);return c.xyz/c.w;}
  float ig(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
  void main(){vec4 t=texture2D(tDiffuse,u);vec3 o=min(max(t.rgb,vec3(0.)),vec3(400.));float d=texture2D(tDepth,u).r;vec3 p=pos(u,d),dir=normalize(p);float ceu=step(.999995,d),jt=ig(gl_FragCoord.xy);
  #ifdef ALTO
  if(ceu<.5&&-p.z<90.){ // sombra de contato
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));float oc=0.,R=.75,a=jt*6.283;for(int i=0;i<10;i++){float f=(float(i)+jt)/10.;a+=2.4;vec2 s=vec2(cos(a),sin(a))*f*R*P[1][1]*.5/-p.z;s.x*=q.y/q.x;s=clamp(s,-.12,.12);vec3 w=pos(u+s,texture2D(tDepth,u+s).r)-p;float l=length(w);oc+=max(dot(n,w)/(l+.01)-.12,0.)*smoothstep(R*2.2,R*.4,l);}
    o*=1.-min(oc*.13,.62)*(1.-smoothstep(45.,90.,-p.z));}
  float rf=(1.-t.a)*(1.-smoothstep(40.,95.,-p.z));
  if(rf>.02&&ceu<.5){vec3 n=normalize(cross(dFdx(p),dFdy(p)));n=dot(n,up)>.9?normalize(n+up*1.5):up;float liso=smoothstep(.75,1.,rf);
    n=normalize(n+vec3(jt-.5,0.,ig(gl_FragCoord.yx+17.)-.5)*mix(.022,.004,liso));
    vec3 r=reflect(dir,n);float fr=.04+.96*pow(1.-max(dot(-dir,n),0.),5.),s=.18*(1.+jt*.5),pr=0.;vec2 h=vec2(-1.);float dist=0.;
    for(int i=0;i<30;i++){dist+=s;s*=1.17;vec3 a=p+r*dist;vec4 c=P*vec4(a,1.);vec2 b=c.xy/c.w*.5+.5;if(b.x<0.||b.x>1.||b.y<0.||b.y>1.||a.z>-.2)break;
      float z=pos(b,texture2D(tDepth,b).r).z;if(a.z<z-.03&&a.z>z-(s*1.6+.35)){float lo=dist-s,hi=dist;for(int k=0;k<5;k++){float m=(lo+hi)*.5;a=p+r*m;c=P*vec4(a,1.);b=c.xy/c.w*.5+.5;z=pos(b,texture2D(tDepth,b).r).z;if(a.z<z-.03)hi=m;else lo=m;}h=b;break;}}
    if(h.x>=0.){float bo=smoothstep(0.,.08,h.x)*smoothstep(1.,.92,h.x)*smoothstep(1.,.9,h.y);vec3 c=min(texture2D(tDiffuse,h).rgb,vec3(6.));o=mix(o,c,clamp(bo*rf*mix(fr*1.5,fr*1.25+.05,liso),0.,.9));}}
  #endif
  // raios de sol passando entre as copas e os predios
  if(solUV.z>0.){float s=0.;vec2 st=(solUV.xy-u)/${alto?'22.':'9.'};vec2 a=u+st*jt;for(int i=0;i<${alto?22:9};i++){vec2 b=clamp(a,0.,1.);s+=step(.999995,texture2D(tDepth,b).r)*(1.-smoothstep(.0,.9,distance(b,solUV.xy)));a+=st;}
    s/=${alto?'22.':'9.'};vec2 e=(solUV.xy-u)*vec2(q.x/q.y,1.);o+=cSol*s*s*ar*.5*solUV.z*exp(-dot(e,e)*1.1);}
  // o ar acende na direcao do sol
  float m=max(dot(dir,sol),0.),ds=ceu>.5?260.:min(length(p),400.);o+=cSol*(1.-exp(-ds*.0045))*(pow(m,5.)*.2+pow(m,28.)*.28)*ar*(1.-ceu*.55);
  gl_FragColor=vec4(o,1.);}`});
const FIM=(alto)=>({uniforms:{tDiffuse:{value:null},f:{value:0},c:{value:new T.Vector2(.5,.52)},toneMappingExposure:{value:1},t:{value:0},px:{value:new T.Vector2(1,1)}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float f,t;uniform vec2 c,px;
  #define saturate(a) clamp(a,0.,1.)
  #include <tonemapping_pars_fragment>
  void main(){vec2 d=u-c;float r=length(d);vec3 o=vec3(0.);
  if(f>.01){float k=f*.095*smoothstep(.16,.75,r);for(int i=0;i<9;i++)o+=min(texture2D(tDiffuse,u-d*k*float(i)/8.).rgb,vec3(12.));o/=9.;}else{o=texture2D(tDiffuse,u).rgb;
  ${alto?`vec3 b=min((texture2D(tDiffuse,u+vec2(px.x,0.)).rgb+texture2D(tDiffuse,u-vec2(px.x,0.)).rgb+texture2D(tDiffuse,u+vec2(0.,px.y)).rgb+texture2D(tDiffuse,u-vec2(0.,px.y)).rgb)*.25,vec3(4.));o=max(o+clamp(o-b,-.12,.12)*.45,0.);`:''}}
  o*=1.-smoothstep(.42,.98,r)*.42;o=CustomToneMapping(o);
  o=mix(12.92*o,1.055*pow(max(o,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,o));
  o+=(fract(sin(dot(u+t,vec2(12.9898,78.233)))*43758.5453)-.5)*.013;gl_FragColor=vec4(o,1.);}`});
export class Imagem{ // monta os passos de imagem
  constructor(R,cena,cam,nivel){const alto=nivel>1;this.cam=cam;this.alto=alto;const rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:alto?4:2,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)});
    const c=this.c=new T.EffectComposer(R,rt);c.addPass(new T.RenderPass(cena,cam));const l=this.l=new T.ShaderPass(LUZ(alto)),a=l.render.bind(l);l.render=(r,w,rd,...x)=>{l.uniforms.tDepth.value=rd.depthTexture;a(r,w,rd,...x)};l.material.depthTest=l.material.depthWrite=false;c.addPass(l);
    this.b=new T.UnrealBloomPass(new T.Vector2(256,256),.3,.55,2.2);c.addPass(this.b);this.v=new T.ShaderPass(FIM(alto));this.v.material.toneMapped=false;c.addPass(this.v);U.ssr.value=alto?1:0;this.w=new T.Vector3}
  tamanho(w,h,p){this.c.setPixelRatio(p);this.c.setSize(w,h);this.l.uniforms.q.value.set(w,h);this.v.uniforms.px.value.set(1/(w*p),1/(h*p))}
  clima(c,exp){this.b.strength=c.noite?.5:.2;this.b.threshold=c.noite?1.2:2.6;this.v.uniforms.toneMappingExposure.value=exp;this.dir=new T.Vector3(...c.sol).normalize();const u=this.l.uniforms;u.cSol.value.set(c.corSol);u.ar.value=c.noite?.12:c.ar??1}
  desenha(dt){const c=this.cam,u=this.l.uniforms;c.updateMatrixWorld();u.P.value.copy(c.projectionMatrix);u.iP.value.copy(c.projectionMatrixInverse);u.sol.value.copy(this.dir).transformDirection(c.matrixWorldInverse);u.up.value.set(0,1,0).transformDirection(c.matrixWorldInverse);
    const w=this.w.copy(c.position).addScaledVector(this.dir,900).project(c),fr=u.sol.value.z<0,b=Math.max(Math.abs(w.x),Math.abs(w.y));u.solUV.value.set(w.x*.5+.5,w.y*.5+.5,fr?Math.max(0,1-Math.max(0,b-1)/.9):0);this.v.uniforms.t.value=performance.now()%997/997;this.c.render(dt)}
  fim(){this.c.dispose();this.c.renderTarget1.depthTexture?.dispose();this.c.renderTarget2.depthTexture?.dispose();U.ssr.value=0}
}
// ---------- poeirinha dourada boiando no ar ----------
export function poeiraNoAr(n=220){const r=sorteador(5),p=new Float32Array(n*3);for(let i=0;i<n*3;i++)p[i]=r();const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(p,3));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{cam:{value:new T.Vector3},t:{value:0},sol:{value:new T.Vector3(0,1,0)},cor:{value:new T.Color(1,.9,.7)},e:{value:700},f:{value:1}},
    vertexShader:`uniform vec3 cam,sol;uniform float t,e;varying float a;void main(){vec3 B=vec3(26.,8.,26.),q=position*B+vec3(sin(t*.3+position.y*40.)*.8+t*.35,sin(t*.5+position.x*50.)*.35,cos(t*.27+position.x*30.)*.8);q=mod(q-cam,B)-B*.5+cam;vec4 v=viewMatrix*vec4(q,1.);
      float m=max(dot(normalize(q-cam),sol),0.);a=(.12+pow(m,3.)*1.3)*smoothstep(.8,2.5,-v.z)*smoothstep(13.,8.,-v.z)*(.4+.6*fract(position.x*91.));gl_PointSize=clamp((.012+.02*fract(position.z*77.))*e/-v.z,1.,7.);gl_Position=projectionMatrix*v;}`,
    fragmentShader:'varying float a;uniform vec3 cor;uniform float f;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(cor,a*f*smoothstep(.5,.1,d)*.55);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
  const o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=6;return o}
// ---------- marcas de pneu no chao ----------
export class Marcas{constructor(n=260){this.n=n;this.i=0;this.ult=[null,null];const g=this.g=new T.BufferGeometry,ix=[];this.p=new Float32Array(n*12);this.a=new Float32Array(n*4);for(let i=0;i<n;i++)ix.push(i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2);
    g.setAttribute('position',new T.BufferAttribute(this.p,3));g.setAttribute('al',new T.BufferAttribute(this.a,1));g.setIndex(ix);
    this.m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:'attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float a;void main(){gl_FragColor=vec4(.006,.006,.008,a);}'}));this.m.frustumCulled=false;this.m.renderOrder=1}
  poe(k,x,y,z,dx,dz,al){const w=.13,c=[x-dz*w,y,z+dx*w,x+dz*w,y,z-dx*w],u=this.ult[k];if(u){if(Math.hypot(u[0]-c[0],u[2]-c[2])<.35)return;const i=this.i;this.p.set(u,i*12);this.p.set(c,i*12+6);this.a.fill(al,i*4,i*4+4);this.i=(i+1)%this.n;this.g.attributes.position.needsUpdate=this.g.attributes.al.needsUpdate=true}this.ult[k]=c}
  solta(){this.ult=[null,null]}
  limpa(){this.solta();this.a.fill(0);this.g.attributes.al.needsUpdate=true}}
