import * as T from '../lib/three.js';
import {Mundo,pegaKit} from './mundo.js';
import {MEIA} from './pista.js';
import {urb} from './cidade.js';
import {CARROS,TINTAS,fazCarro} from './carros.js';
import {Itens} from './itens.js';
import {brilho} from './texturas.js';
import {lim,mix} from './util.js';
import * as som from './som.js';
window.__jogoLigou=1;
const $=i=>document.getElementById(i),espera=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]),toque=matchMedia('(pointer:coarse)').matches;

export const FASES=[
  {id:'centro',nome:'Avenida Antônio Carlos',hora:'Manhã de sol',clima:'dia',semente:12,dif:1,riv:41.5,premio:1,zonas:[['cidade',110],['ponte',120],['cidade',560],['jardim',130],['bairro',420],['muro',400],['bloquete',300],['bairro',180]]},
  {id:'canaviais',nome:'Estrada dos Canaviais',hora:'Fim de tarde',clima:'tarde',semente:41,dif:2,riv:43.5,premio:1.3,zonas:[['bairro',260],['cana',1150],['serra',380],['cana',760]]},
  {id:'serra',nome:'Serra do Sertão',hora:'Pôr do sol',clima:'porsol',semente:73,dif:3,riv:45.8,premio:1.6,zonas:[['cana',340],['serra',1500],['cana',300],['serra',620]]},
  {id:'saojoao',nome:'Noite de São João',hora:'Noite de festa',clima:'noite',festa:1,semente:29,dif:4,riv:48,premio:2,zonas:[['cidade',700],['praca',120],['cidade',460],['bairro',320],['cana',420],['bloquete',300],['praca',120],['cidade',480]]},
  {id:'final',nome:'Grande Final',hora:'Amanhecer',clima:'aurora',semente:88,dif:5,riv:50.5,premio:2.6,zonas:[['cidade',360],['ponte',120],['cana',560],['serra',980],['cana',420],['cidade',500],['praca',120],['cidade',420]]}];
const RIVAIS=[['Tião','#1668d8','#e9edf2','gt'],['Bia','#ff5f9e','#15171b','cupe'],['Juca','#1d9a57','#23211e','sertao'],['Dandara','#5b1fa8','#ffc91f','aya'],['Nando','#e9edf2','#c23a1c','cupe']];

// ---------- progresso salvo ----------
const CH='salinas_turbo_v1',novo=()=>({nome:'',moedas:0,carro:'cupe',meus:['cupe'],tinta:{},mel:{},estrelas:{},rank:{},q:'auto',musica:true,efeitos:true,dica:0});
let G=novo();try{G={...G,...JSON.parse(localStorage.getItem(CH)||'{}')}}catch{}
const salva=()=>{try{localStorage.setItem(CH,JSON.stringify(G))}catch{}};
const mel=id=>G.mel[id]??={motor:0,nitro:0,pneus:0},carroDe=id=>CARROS.find(c=>c.id==id);
const forca=id=>{const c=carroDe(id),m=mel(id);return{vel:c.vel+m.motor*1.15,ace:c.ace+m.motor*1.1,con:c.con*(1+m.pneus*.07),nit:c.nit*(1+m.nitro*.13),forte:c.forte}};
const aberta=i=>i==0||(G.estrelas[FASES[i-1].id]||0)>0;
const tempo=t=>`${t/60|0}:${(t%60).toFixed(2).padStart(5,'0')}`,mil=n=>n.toLocaleString('pt-BR');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

// ---------- video ----------
const tela=$('tela');let R;
try{R=new T.WebGLRenderer({canvas:tela,antialias:true,powerPreference:'high-performance'})}catch(e){$('carga').innerHTML='<p>Este aparelho não conseguiu abrir gráficos 3D. Tente pelo Chrome atualizado.</p>';throw e}
R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.info.autoReset=false;
const cena=new T.Scene,cam=new T.PerspectiveCamera(62,1,.3,2600);
let nivel=2,comp,pR,pB,pV,fator=1; // 2 alta, 1 media, 0 leve
const VEL={uniforms:{tDiffuse:{value:null},f:{value:0},c:{value:new T.Vector2(.5,.52)}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float f;uniform vec2 c;void main(){vec2 d=u-c;float r=length(d);vec3 o=vec3(0.);
  if(f>.01){float k=f*.085*smoothstep(.16,.75,r);for(int i=0;i<9;i++)o+=min(texture2D(tDiffuse,u-d*k*float(i)/8.).rgb,vec3(12.));o/=9.;}else o=texture2D(tDiffuse,u).rgb;
  float l=dot(o,vec3(.2126,.7152,.0722));o=mix(vec3(l),o,1.1);o*=1.-smoothstep(.45,.98,r)*.38;gl_FragColor=vec4(o,1.);}`};
function escolhe(){nivel=G.q=='alta'?2:G.q=='media'?1:G.q=='leve'?0:toque?(navigator.deviceMemory||8)<=4?0:1:2;fator=1;prepara()}
function prepara(){comp?.dispose();comp=null;R.shadowMap.enabled=nivel>0;
  if(nivel>0){const rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:nivel>1?4:2});comp=new T.EffectComposer(R,rt);pR=new T.RenderPass(cena,cam);pB=new T.UnrealBloomPass(new T.Vector2(256,256),.3,.5,2.2);pV=new T.ShaderPass(VEL);comp.addPass(pR);comp.addPass(pB);comp.addPass(pV);comp.addPass(new T.OutputPass)}
  tamanho()}
function tamanho(){const w=innerWidth,h=innerHeight,p=Math.min(devicePixelRatio||1,nivel>1?1.75:nivel?1.25:1)*fator;R.setPixelRatio(p);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(comp){comp.setPixelRatio(p);comp.setSize(w,h)}}
addEventListener('resize',tamanho);
function desenha(){R.info.reset();mundo?.segue(cam);if(comp)comp.render();else R.render(cena,cam)}

// ---------- particulas ----------
const NP=420,pp=[];{const g=new T.BufferGeometry();for(const[n,k]of[['position',3],['cor',4],['tam',1]])g.setAttribute(n,new T.BufferAttribute(new Float32Array(NP*k),k));
  var fumo=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{m:{value:brilho()},e:{value:500}},vertexShader:'attribute vec4 cor;attribute float tam;varying vec4 c;uniform float e;void main(){c=cor;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=min(tam*e/-q.z,260.);gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec4 c;uniform sampler2D m;void main(){gl_FragColor=vec4(c.rgb,c.a*texture2D(m,gl_PointCoord).a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));fumo.frustumCulled=false;fumo.renderOrder=5;cena.add(fumo)}
let ip=0;function solta(x,y,z,vx,vy,vz,vida,tam,cor,al=.5,gr=0,cresce=1){pp[ip]={x,y,z,vx,vy,vz,t:vida,v:vida,tam,c:new T.Color(cor),al,gr,cresce};ip=(ip+1)%NP}
function particulas(dt){const g=fumo.geometry.attributes;fumo.material.uniforms.e.value=innerHeight*R.getPixelRatio();for(let i=0;i<NP;i++){const p=pp[i];if(!p||p.t<=0){g.tam.array[i]=0;continue}p.t-=dt;p.vy-=p.gr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const k=Math.max(p.t/p.v,0);g.position.setXYZ(i,p.x,p.y,p.z);g.cor.setXYZW(i,p.c.r,p.c.g,p.c.b,p.al*k);g.tam.array[i]=p.tam*(1+(1-k)*p.cresce)}for(const n in g)g[n].needsUpdate=true}

// ---------- corrida ----------
let mundo,itens,fase=FASES[0],eu,riv=[],estado='carga',rel=0,cont=0,tc=0,luzF,treme=0,vit=null,giro=0;
const te={e:0,d:0,f:0,n:0};
const F=new T.Object3D;F.rotation.order='YXZ';
function limpaCarros(){for(const c of[eu,...riv])if(c){cena.remove(c.m.raiz);c.m.fim()}eu=null;riv=[]}
function monta(c,s,x){c.s=s;c.x=x;c.y=0;c.vy=0;c.v=0;c.vx=0;c.yaw=0;c.arf=0;c.rol=0;c.est=0;c.m.raiz.rotation.order='YXZ';cena.add(c.m.raiz);poe(c,0);return c}
function meuCarro(){const c=carroDe(G.carro);return{m:fazCarro(c.id,G.tinta[c.id]||c.cor,c.det,{neon:c.neon}),nit:.5,ima:0,inv:0,moedas:0,nome:G.nome||'Você',eu:1,fo:forca(c.id)}}
function poe(c,dt){const p=mundo.p,e=p.em(c.s,c.x);c.w=e;const r=c.m.raiz;r.position.set(e.x,e.y+.05+c.y,e.z);r.rotation.set(Math.atan(e.i)+(c.y>.05?c.vy*.018:0),-e.h-c.yaw,0);c.m.so.position.y=.03-c.y;c.m.so.visible=nivel>=0;c.m.move(c.v,dt,c.est||0,c.rol,c.arf)}
async function carrega(f){fase=f;limpaCarros();itens?.fim();mundo?.fim();mundo=new Mundo(cena,R,f,nivel);itens=new Itens(cena,mundo.p,f);R.toneMappingExposure=mundo.c.exp;if(pB){pB.strength=mundo.c.noite?.6:.3;pB.threshold=mundo.c.noite?1.1:2.4}
  if(luzF){cena.remove(luzF,luzF.target);luzF.dispose();luzF=null}if(mundo.c.noite){luzF=new T.SpotLight(0xfff0d0,170,75,.55,.7,1.6);cena.add(luzF,luzF.target)}}
let ocupado=false;
async function abre(f,depois){if(ocupado)return;ocupado=true;$('carga').hidden=false;$('cargaTxt').textContent='Montando '+f.nome+'…';await new Promise(r=>setTimeout(r,60));try{await carrega(f);await depois();try{await espera(R.compileAsync(cena,cam),12000)}catch{}desenha()}finally{$('carga').hidden=true;ocupado=false;ant=performance.now()}}
function vitrine(){limpaCarros();eu=monta(meuCarro(),30,0);mundo.atualiza(30,rel);tc=0;pp.length=0}
function larga(f){som.liga();abre(f,async()=>{limpaCarros();const ord=RIVAIS.map((r,i)=>({m:fazCarro(r[3],r[1],r[2],{alto:false,neon:r[3]=='aya'?'#ff3fb4':0}),nome:r[0],cor:r[1],base:f.riv*(1-.018*i),alvo:0,muda:0}));
    ord.forEach((c,i)=>{monta(c,-7-i*6,i%2?2.9:-2.9);c.alvo=c.x;riv.push(c)});eu=monta(meuCarro(),-7-5*6,2.9);rel=0;cont=3.6;tc=0;vit=null;treme=0;pp.length=0;te.e=te.d=te.f=te.n=0;ultC=9;mostra('hud');estado='contagem';lento=0;amos=0;camPos(1,true)})}
let ultC=9;
function passo(dt){
  if(estado=='contagem'){cont-=dt;const n=Math.ceil(cont-.6);if(n!=ultC){ultC=n;if(n>0&&n<4){aviso(n,1);som.ef.conta()}if(n==0){aviso('VAI!',1);som.ef.conta(1);estado='corrida'}}}
  const an=estado=='corrida',fi=estado=='fim';if(an)rel+=dt;tc+=dt;const p=mundo.p,j=eu;
  // jogador
  if(an||fi){const f=j.fo;let est=te.d-te.e;if(fi)est=lim((0-j.x)*.4,-1,1);const noAr=j.y>.05;
    const usa=an&&te.n&&j.nit>0&&!j.esg;if(usa&&!j.us)som.ef.nitro();j.us=usa;if(usa){j.nit=Math.max(0,j.nit-dt*.3/f.nit);if(j.nit==0)j.esg=true}else{j.nit=Math.min(1,j.nit+dt*.014);if(!te.n)j.esg=false}
    const der=an&&te.f&&est&&j.v>20&&!noAr;j.der=der;const vm=f.vel*(usa?1.34:1)*(fi?.55:1);
    if(der){j.v+=(f.vel*.84-j.v)*dt*.9;j.nit=Math.min(1,j.nit+dt*.24)}else if(te.f&&an)j.v=Math.max(8,j.v-30*dt);else if(j.v<vm)j.v=Math.min(vm,j.v+f.ace*(usa?2:1)*(1.12-j.v/(vm*1.02))*dt*1.15);else j.v+=(vm-j.v)*dt*1.4;
    j.est=mix(j.est||0,est,1-Math.exp(-dt*9));const vx=j.est*(6.5+j.v*.17)*f.con*(der?1.4:1)*(noAr?.35:1);j.vx=mix(j.vx,vx,1-Math.exp(-dt*8));j.x+=j.vx*dt-(noAr?0:j.w.k*j.v*j.v*.11*dt/f.con);
    const L=MEIA-1.05;if(Math.abs(j.x)>L){const q=Math.sign(j.x);j.x=q*L;if(j.vx*q>1){j.v*=1-dt*.55;faisca(q)}if(j.vx*q>0)j.vx=0}
    j.vy-=26*dt;j.y+=j.vy*dt;if(j.y<=0){if(j.vy<-6){treme=.25;poeira(8)}j.y=0;j.vy=0}
    j.yaw=mix(j.yaw,Math.atan2(j.vx,Math.max(j.v,12))*(der?1.5:.85)+(der?j.est*.34:0),1-Math.exp(-dt*9));j.rol=mix(j.rol,-j.est*.045*Math.min(j.v/30,1),.12);j.arf=mix(j.arf,te.f&&an?.03:usa?-.03:0,.1);j.m.freio(te.f&&an);
    j.s+=j.v*dt;j.ima=Math.max(0,j.ima-dt);j.inv=Math.max(0,j.inv-dt);
    itens.passo(dt,tc,j,evento);
    if(der)for(const x of[-.9,.9])ponto(j,x,-1.5,(e)=>solta(e.x,e.y+.25,e.z,(Math.random()-.5)*2,1,0,.8,1.1,0xd9d6d0,.32,0,2.2));
    if(usa)for(const x of[-.42,.42])ponto(j,x,-2.3,e=>solta(e.x,e.y+.32+j.y,e.z,Math.sin(j.w.h)*j.v*.86,0,-Math.cos(j.w.h)*j.v*.86,.13,.42,new T.Color(.5,1.9,7),.85,0,-.8));
    const zn=p.zona(j.s);if(!noAr&&!urb(zn)&&zn!='ponte'&&Math.abs(j.x)>4.6&&Math.random()<.6)ponto(j,Math.sign(j.x),-1.8,e=>solta(e.x,e.y+.2,e.z,0,.8,0,.9,1,0xb98a62,.25,0,2.4));
    if(an&&j.s>=p.comp)termina()}
  // rivais
  for(const c of riv){if(an||fi){const dif=eu.s-c.s,el=1+lim(dif/420,-.1,.11);let vm=c.base*el*(rel<3?.9:1);c.muda-=dt;if(c.muda<0){c.muda=2+Math.random()*3;c.alvo=[-4.6,-1.6,1.6,4.6][Math.random()*4|0]}
      for(const o of itens.ob){const d=o.s-c.s;if(d<2)continue;if(d>38)break;if(o.vivo&&Math.abs(o.x-c.alvo)<2.3)c.alvo=o.x>0?o.x-3.6:o.x+3.6}
      for(const o of[eu,...riv])if(o!=c){const d=o.s-c.s;if(d>0&&d<13&&Math.abs(o.x-c.x)<2.1){if(d<7)vm=Math.min(vm,o.v*.98);c.alvo=o.x>0?o.x-3.2:o.x+3.2}}
      c.alvo=lim(c.alvo,-5.5,5.5);c.v+=lim(vm-c.v,-20*dt,13*dt*(1.2-c.v/70));const vx=lim((c.alvo-c.x)*1.6,-6.5,6.5);c.vx=mix(c.vx,vx,1-Math.exp(-dt*5));c.x+=c.vx*dt;c.est=c.vx*.1;c.yaw=Math.atan2(c.vx,Math.max(c.v,14));c.rol=-c.vx*.005;c.s+=c.v*dt;if(!c.fimT&&c.s>=p.comp)c.fimT=rel;if(c.s>p.comp+230)c.v=0,c.base=0}
    // encostou no jogador
    if(an){const d=c.s-eu.s,x=c.x-eu.x;if(Math.abs(d)<4.5&&Math.abs(x)<2.15&&eu.y<1.2){if(Math.abs(d)>3.4){if(d>0&&eu.v>c.v){eu.v=Math.max(c.v*.93,eu.v-9);c.v+=3;if(eu.inv<=0){som.ef.bate();treme=.2;eu.inv=.8}}else if(d<0&&c.v>eu.v)c.v=eu.v*.95}else{const q=(2.15-Math.abs(x))*(x<0?-1:1);c.x+=q*.6;eu.x-=q*.4;eu.vx-=q*3;faisca(Math.sign(x),1)}}}
    c.m.raiz.visible=Math.abs(c.s-eu.s)<420;poe(c,dt)}
  poe(j,dt);mundo.atualiza(j.s,tc);particulas(dt);
  if(luzF)ponto(j,0,2.2,e=>{luzF.position.set(e.x,e.y+1.1,e.z);const q=p.em(j.s+26,j.x);luzF.target.position.set(q.x,q.y,q.z)});
  camPos(dt);som.motorEm(j.v,j.fo.vel*1.34,j.us,j.der,an||estado=='contagem');if(an||estado=='contagem')painel();if(fi&&vit)festa(dt)}
function ponto(c,x,fr,fn){const h=c.w.h+c.yaw;fn({x:c.w.x+Math.cos(h)*x+Math.sin(h)*fr,y:c.w.y,z:c.w.z+Math.sin(h)*x-Math.cos(h)*fr})}
function faisca(q){for(let i=0;i<3;i++)ponto(eu,q*1.15,Math.random()*3-1.5,e=>solta(e.x,e.y+.5,e.z,Math.sin(eu.w.h)*eu.v*.6+(Math.random()-.5)*6,2+Math.random()*4,-Math.cos(eu.w.h)*eu.v*.6,.35,.16,new T.Color(8,4,1),1,14,0))}
function poeira(n){for(let i=0;i<n;i++)ponto(eu,Math.random()*2-1,Math.random()*3-2,e=>solta(e.x,e.y+.2,e.z,(Math.random()-.5)*5,1.2,(Math.random()-.5)*5,.8,1.2,0xc7b49a,.35,0,2))}
function evento(t,o,d){const j=eu;if(estado!='corrida')return;
  if(t=='moeda'){j.moedas++;j.nit=Math.min(1,j.nit+.012);som.ef.moeda();ponto(j,o.x-j.x,2,e=>{for(let i=0;i<4;i++)solta(e.x,e.y+1+o.y,e.z,Math.sin(j.w.h)*j.v*.7+(Math.random()-.5)*5,2+Math.random()*2,-Math.cos(j.w.h)*j.v*.7+(Math.random()-.5)*5,.35,.22,new T.Color(5,3.2,.6),1,5,0)})}
  if(t=='nitro'){j.nit=Math.min(1,j.nit+.45);som.ef.item();aviso('Nitro cheio')}if(t=='ima'){j.ima=8;som.ef.item();aviso('Ímã de moedas')}
  if(t=='rampa'&&j.vy<=0){j.y=Math.max(j.y,(d<0?3-Math.min(3,-d)*0:3-d)/6*1.1*1);if(d<=-1.6||j.y>1){j.vy=9.4;j.y=Math.max(j.y,1.05);som.ef.salto()}else j.vy=.6}
  if(t=='bate'){som.ef.bate();if(j.inv<=0){j.v*=j.fo.forte?.8:.66;treme=.42;j.inv=.9}poeira(4)}}
const cp=new T.Vector3,ca=new T.Vector3;let fovA=62;
function camPos(dt,ja){const p=mundo.p,j=eu,o={};
  if(estado=='menu'||estado=='garagem'){giro+=dt*(estado=='menu'?.16:.32);const e=p.em(j.s,0),a=-e.h+(estado=='menu'?.62+Math.sin(giro*1.3)*.32:giro)+Math.PI,larg=cam.aspect>1.15,d=(estado=='menu'?6.6:7)*(larg?1:1.5);
    cp.set(e.x+Math.sin(a)*d,e.y+(estado=='menu'?1.35:1.9),e.z+Math.cos(a)*d);cam.position.copy(cp);const f=larg?(estado=='menu'?-1.9:-1.7):0,rx=Math.cos(a),rz=-Math.sin(a);cam.lookAt(e.x+rx*f,e.y+(larg?.95:estado=='menu'?.2:-.7),e.z+rz*f);cam.fov=46;cam.updateProjectionMatrix();return}
  const v=j.v/50,at=p.em(j.s-(6.5+v*.9),j.x*.86),fr=p.em(j.s+13,j.x*.62);
  if(estado=='fim'){const e=j.w,a=-e.h+Math.min(tc*.5,2.5)+Math.sin(tc*.2)*.1,k=lim(tc/2,0,1),f=cam.aspect>1.1?-2.2*k:0;cp.set(e.x+Math.sin(a)*7.6,e.y+2.3-k*.6,e.z+Math.cos(a)*7.6);cam.position.copy(cp);cam.lookAt(e.x+Math.cos(a)*f,e.y+.9,e.z-Math.sin(a)*f);cam.fov=mix(cam.fov,54,.05);cam.updateProjectionMatrix();if(pV)pV.uniforms.f.value*=.9;return}
  const ab=estado=='contagem'?lim((cont-1.4)/2.2,0,1):0;cp.set(at.x,at.y+2.35+j.y*.65+ab*2.2,at.z);if(ab>0){const e=p.em(j.s-7+ab*16,j.x-ab*9);cp.set(mix(cp.x,e.x,ab),mix(cp.y,e.y+2.6,ab),mix(cp.z,e.z,ab))}
  cam.position.copy(cp);if(treme>0){treme-=dt;cam.position.x+=(Math.random()-.5)*treme*.7;cam.position.y+=(Math.random()-.5)*treme*.7}if(j.us)cam.position.y+=Math.sin(tc*60)*.012;
  ca.set(fr.x,fr.y+1.05+j.y*.5,fr.z);if(ab>0)ca.lerp(new T.Vector3(j.w.x,j.w.y+.8,j.w.z),ab);cam.lookAt(ca);cam.rotateZ(-j.est*.022-j.w.k*1.6);
  fovA=mix(fovA,(cam.aspect<1?74:60)+v*7+(j.us?13:0),ja?1:1-Math.exp(-dt*4));cam.fov=fovA;cam.updateProjectionMatrix();if(pV)pV.uniforms.f.value=mix(pV.uniforms.f.value,(j.us?1:0)+Math.max(0,v-.8)*.5,.1)}
function festa(dt){if(vit>3)return;if(Math.random()<dt*26){const c=[0xffd21f,0xff3b30,0x1fa9ff,0x2fc46b,0xff5fb0][Math.random()*5|0],e=eu.w;solta(e.x+(Math.random()-.5)*12,e.y+6+Math.random()*3,e.z+(Math.random()-.5)*12,(Math.random()-.5)*3,-1,(Math.random()-.5)*3,3,.26,c,1,1.2,0)}}
const posicao=()=>1+riv.filter(c=>c.fimT!=null||c.s>eu.s).length;
function termina(){const pos=posicao(),t=rel,f=fase;estado='fim';vit=pos;tc=0;const pr=[300,200,150,80,50,30][pos-1]*f.premio|0,tot=eu.moedas*5+pr;G.moedas+=tot;const est=pos<4?4-pos:0,i=FASES.indexOf(f),tinha=i<4&&aberta(i+1);G.estrelas[f.id]=Math.max(G.estrelas[f.id]||0,est);
  const rk=G.rank[f.id]??=[],rec=!rk.length||t<rk[0].t,reg={n:G.nome||'Você',t};rk.push(reg);rk.sort((a,b)=>a.t-b.t);rk.length=Math.min(rk.length,5);salva();if(pos<4)som.ef.vence();
  $('fTit').textContent=['','Você venceu!','Segundo lugar!','Terceiro lugar!','Quase lá!','Continue tentando!','Continue tentando!'][pos];$('fPos').textContent=pos+'º';$('fEst').innerHTML=estr(est);$('fTempo').textContent=tempo(t);$('fRec').hidden=!rec;$('fMoe').textContent=`${eu.moedas} × 5`;$('fPre').textContent='+'+mil(pr);$('fTot').textContent=mil(tot);
  $('fRank').innerHTML=rk.map(r=>`<li class="${r==reg?'eu':''}"><span>${esc(r.n)}</span><b>${tempo(r.t)}</b></li>`).join('');
  $('fNova').hidden=!(i<4&&est&&!tinha);if(i<4)$('fNova').textContent='Fase liberada: '+FASES[i+1].nome;$('bProx').hidden=!(i<4&&aberta(i+1));$('bProx').onclick=()=>larga(FASES[i+1]);setTimeout(()=>{if(estado=='fim')mostra('fim')},1700)}

// ---------- telas ----------
const ESTR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z"/></svg>',estr=n=>`<span class="est" role="img" aria-label="${n} de 3 estrelas">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}">${ESTR}</i>`).join('')}</span>`;
function mostra(n){for(const s of document.querySelectorAll('.t'))s.hidden=s.id!=n;$('bolso').hidden=n=='hud'||n=='pausa'||n=='fim';$('bolsoN').textContent=mil(G.moedas)}
let av;function aviso(t,g){const a=$('aviso');a.textContent=t;a.className=g?'g':'';void a.offsetWidth;a.classList.add('v');clearTimeout(av);av=setTimeout(()=>a.className='',g?800:1300)}
const cb={};const poeT=(i,v)=>{if(cb[i]!==v){cb[i]=v;$(i).textContent=v}};
function painel(){const p=lim(eu.s/mundo.p.comp,0,1);poeT('hPos',posicao()+'º');poeT('hTempo',tempo(rel).slice(0,-1));poeT('hMoe',eu.moedas);poeT('hVel',Math.round(eu.v*4.1));$('hNit').style.transform=`scaleX(${eu.nit.toFixed(3)})`;$('nitro').classList.toggle('on',!!eu.us);$('hIma').hidden=!(eu.ima>0);$('hEu').style.left=p*100+'%';riv.forEach((c,i)=>{$('hr'+i).style.left=lim(c.s/mundo.p.comp,0,1)*100+'%'})}
function menu(){estado='menu';vitrine();mostra('inicio')}
function irMenu(){som.motorEm(0,1,0,0,false);if(fase!=FASES[0]||!mundo)abre(FASES[0],async()=>menu());else menu()}
function telaFases(){$('lista').innerHTML=FASES.map((f,i)=>{const a=aberta(i),r=G.rank[f.id]?.[0];return`<button class="fase" data-i="${i}" ${a?'':'disabled'}><img src="img/${f.id}.jpg" alt=""><span class="fn">Fase ${i+1}</span><strong>${f.nome}</strong><span class="fh">${f.hora}</span>${a?estr(G.estrelas[f.id]||0):'<span class="tr">Chegue entre os 3 primeiros na fase anterior</span>'}<span class="fr">${r?`Recorde: ${esc(r.n)}, ${tempo(r.t)}`:a?'Ainda sem recorde':''}</span></button>`}).join('');for(const b of $('lista').children)b.onclick=()=>{som.ef.clique();larga(FASES[b.dataset.i])};mostra('fases')}
let ver='cupe';
function trocaVitrine(){const c=carroDe(ver),g=G.carro;G.carro=ver;vitrine();G.carro=g}
function telaGar(){estado='garagem';const c=carroDe(ver),tem=G.meus.includes(ver),f=forca(ver),m=mel(ver);mostra('garagem');$('gNome').textContent=c.nome;$('gTipo').textContent=c.tipo;$('gTxt').textContent=c.txt;
  $('gBar').innerHTML=[['Velocidade',(f.vel-40)/20],['Arrancada',(f.ace-10)/18],['Controle',(f.con-.7)/1],['Nitro',(f.nit-.6)/1.9]].map(([n,v])=>`<div><span>${n}</span><i><b style="width:${lim(v,.05,1)*100}%"></b></i></div>`).join('');
  $('gMel').innerHTML=!tem?'':[['motor','Motor'],['pneus','Pneus'],['nitro','Nitro']].map(([k,n])=>{const q=m[k],pr=[150,300,550,900,1400][q];return`<button data-k="${k}" ${q>4||G.moedas<pr?'disabled':''}><strong>${n}</strong><span class="nv">${[0,1,2,3,4].map(i=>`<i class="${i<q?'on':''}"></i>`).join('')}</span><span>${q>4?'No máximo':mil(pr)+' moedas'}</span></button>`}).join('');
  for(const b of $('gMel').children)b.onclick=()=>{const k=b.dataset.k;G.moedas-=[150,300,550,900,1400][m[k]];m[k]++;salva();som.ef.compra();telaGar()};
  $('gTin').innerHTML=!tem?'':TINTAS.map(t=>`<button style="background:${t}" data-t="${t}" aria-label="Pintar de ${t}" class="${(G.tinta[ver]||c.cor)==t?'on':''}"></button>`).join('');for(const b of $('gTin').children)b.onclick=()=>{G.tinta[ver]=b.dataset.t;salva();som.ef.clique();eu.m.pint.color.set(b.dataset.t);telaGar()};
  const b=$('gOk');b.disabled=false;if(tem){b.textContent=G.carro==ver?'Correr com este':'Escolher este carro';b.onclick=()=>{som.ef.clique();G.carro=ver;salva();telaFases()}}else{b.textContent=G.moedas>=c.preco?`Comprar por ${mil(c.preco)}`:`Faltam ${mil(c.preco-G.moedas)} moedas`;b.disabled=G.moedas<c.preco;b.onclick=()=>{G.moedas-=c.preco;G.meus.push(ver);G.carro=ver;salva();som.ef.compra();trocaVitrine();telaGar()}}
  $('gPts').innerHTML=CARROS.map(x=>`<i class="${x.id==ver?'on':''}"></i>`).join('')}
const anda=d=>{const i=CARROS.findIndex(c=>c.id==ver);ver=CARROS[(i+d+CARROS.length)%CARROS.length].id;som.ef.clique();trocaVitrine();telaGar()};
function pausa(b){if(b&&(estado=='corrida'||estado=='contagem')){pausa.de=estado;estado='pausa';mostra('pausa');som.suspende(true)}else if(!b&&estado=='pausa'){estado=pausa.de;mostra('hud');som.suspende(false);te.e=te.d=te.f=te.n=0;ant=performance.now()}}
const clic=(i,f)=>$(i).onclick=()=>{som.liga();som.ef.clique();f()};
clic('bJogar',()=>{const n=$('nome').value.trim().slice(0,14);if(n)G.nome=n;salva();telaFases()});clic('bGar',()=>{ver=G.carro;vitrine();telaGar()});clic('bAj',()=>telaAj());clic('vF',()=>irMenu());clic('vG',()=>irMenu());clic('vA',()=>irMenu());clic('gA',()=>anda(-1));clic('gP',()=>anda(1));
clic('bPausa',()=>pausa(true));clic('bVolta',()=>pausa(false));clic('bRe',()=>{som.suspende(false);larga(fase)});clic('bSair',()=>{som.suspende(false);irMenu()});clic('bDeNovo',()=>larga(fase));clic('bGar2',()=>abre(FASES[0],async()=>{ver=G.carro;vitrine();telaGar()}));clic('bMenu',()=>irMenu());
function telaAj(){mostra('ajustes');$('aMus').checked=G.musica;$('aEf').checked=G.efeitos;$('aQ').value=G.q}
$('aMus').onchange=e=>{G.musica=som.cfg.musica=e.target.checked;som.volumes();salva()};$('aEf').onchange=e=>{G.efeitos=som.cfg.efeitos=e.target.checked;som.volumes();salva()};$('aQ').onchange=e=>{G.q=e.target.value;salva();escolhe();abre(FASES[0],async()=>{vitrine();estado='menu'})};
$('aZera').onclick=e=>{const b=e.currentTarget;if(b.dataset.ok){const n=G.nome;G={...novo(),nome:n};salva();b.dataset.ok='';b.textContent='Progresso apagado';irMenu()}else{b.dataset.ok='1';b.textContent='Toque de novo para apagar tudo'}};
$('nome').value=G.nome;som.cfg.musica=G.musica;som.cfg.efeitos=G.efeitos;
// ---------- controles ----------
const TC={ArrowLeft:'e',a:'e',A:'e',ArrowRight:'d',d:'d',D:'d',ArrowDown:'f',s:'f',S:'f',' ':'n',Shift:'n',ArrowUp:'n',w:'n',W:'n'};
addEventListener('keydown',e=>{if(e.target.matches?.('input,select'))return;if(e.key=='Escape'||e.key=='p')pausa(estado!='pausa');const k=TC[e.key];if(k&&(estado=='corrida'||estado=='contagem')){te[k]=1;e.preventDefault()}});addEventListener('keyup',e=>{const k=TC[e.key];if(k)te[k]=0});
for(const[i,k]of[['tE','e'],['tD','d'],['tF','f'],['tN','n']]){const b=$(i),off=()=>{te[k]=0;b.classList.remove('a')};b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}te[k]=1;b.classList.add('a')};b.onpointerup=b.onpointercancel=b.onlostpointercapture=off;b.oncontextmenu=e=>e.preventDefault()}
document.body.classList.toggle('toque',toque);addEventListener('blur',()=>{te.e=te.d=te.f=te.n=0});document.addEventListener('visibilitychange',()=>{if(document.hidden){pausa(true);som.suspende(true)}else if(estado!='pausa')som.suspende(false)});
$('hBar').insertAdjacentHTML('afterbegin',RIVAIS.map((r,i)=>`<i id="hr${i}" style="background:${r[1]}"></i>`).join(''));
// ---------- laco principal ----------
let ant=performance.now(),lento=0,amos=0;
function laco(t){if(window.__parar)return;requestAnimationFrame(laco);const d=(t-ant)/1000;ant=t;if(ocupado||estado=='carga'||estado=='pausa')return;const dt=lim(d,0,.05);
  if(estado=='menu'||estado=='garagem'){rel+=dt;tc+=dt;poe(eu,dt);mundo.atualiza(eu.s,tc);particulas(dt);camPos(dt);if(pV)pV.uniforms.f.value=0}else for(let r=dt;r>1e-5;r-=1/60)passo(Math.min(r,1/60));desenha();
  // se o aparelho estiver lento, alivia sozinho
  if(estado=='corrida'&&G.q=='auto'&&d<.5){lento+=d;if(++amos>=100){const m=lento/amos;lento=amos=0;if(m>1/40){if(fator>.75){fator-=.15;tamanho()}else if(nivel>0){nivel--;fator=nivel?.9:.85;prepara();if(pB&&nivel)pB.strength=mundo.c.noite?.6:.3}}}}}
window.__jogo={passo,desenha,te,larga,FASES,abre,irMenu,camPos,telaFases,telaGar,vitrine,G,get eu(){return eu},get riv(){return riv},get estado(){return estado},set estado(v){estado=v},get mundo(){return mundo},get itens(){return itens},R,cam,poe,particulas,ver(v){ver=v;trocaVitrine();telaGar()}};
$('cargaTxt').textContent='Preparando a pista…';
await espera(Promise.all([500,700,800].map(w=>document.fonts.load(w+' 40px "Saira Condensed"').catch(()=>{}))),4000);
escolhe();await abre(FASES[0],async()=>menu());window.__jogoPronto=1;requestAnimationFrame(t=>{ant=t;laco(t)});
