// A garagem: galpao fechado, com o veiculo girando em cima de uma plataforma
import * as T from '../lib/three.js';
import {Malha,sorteador,lim,mix} from './util.js';
import {tela,tex,brilho} from './texturas.js';
import {aroExpo} from './pecas.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),P=(x,y,z)=>new T.Matrix4().makeTranslation(x,y,z),RX=a=>new T.Matrix4().makeRotationX(a),RY=a=>new T.Matrix4().makeRotationY(a),RZ=a=>new T.Matrix4().makeRotationZ(a);
export const ALT=.2; // altura da plataforma
// de onde a camera olha em cada opcao: [angulo do carro (0 traseira, pi frente), distancia, altura, altura do alvo]
const OLHO={veiculo:[2.55,1,1.5,.62],motor:[2.75,.92,1.7,.7],cor:[2.5,.95,1.45,.62],pintura:[2.45,.84,1.5,.66],faixa:[2.2,.88,1.9,.66],rodas:[1.95,.62,.62,.42],aros:[1.75,.86,.9,.6],choque:[2.72,.72,.85,.5],saia:[1.86,.78,.8,.42],asa:[.62,.88,1.65,.86],escape:[.42,.82,.8,.52],altura:[1.9,.92,.9,.55],vidro:[2.25,.8,1.6,.85],farol:[2.85,.72,.95,.6],neon:[2.2,.95,1.15,.45]};
function piso(){const[c,g]=tela(1024),r=sorteador(8);g.fillStyle='#55575b';g.fillRect(0,0,1024,1024);for(let i=0;i<90;i++){const x=r()*1024,y=r()*1024,q=60+r()*200,k=g.createRadialGradient(x,y,0,x,y,q),a=.05+r()*.09,e=r()<.5?'20,21,24':'140,140,140';k.addColorStop(0,`rgba(${e},${a})`);k.addColorStop(1,`rgba(${e},0)`);g.fillStyle=k;g.fillRect(x-q,y-q,2*q,2*q)}
  for(let i=0;i<5200;i++){g.fillStyle=r()<.5?'rgba(20,20,22,.16)':'rgba(190,190,190,.1)';g.fillRect(r()*1024,r()*1024,1+r()*2,1+r()*2)}g.strokeStyle='rgba(25,25,28,.55)';g.lineWidth=3;for(const v of[2,512]){g.beginPath();g.moveTo(v,0);g.lineTo(v,1024);g.moveTo(0,v);g.lineTo(1024,v);g.stroke()}
  for(let i=0;i<9;i++){const x=r()*1024,y=r()*1024;g.fillStyle='rgba(16,14,13,.3)';g.beginPath();g.ellipse(x,y,14+r()*44,10+r()*28,r()*3,0,7);g.fill()}const t=tex(c,{an:8});t.wrapS=t.wrapT=T.RepeatWrapping;return t}
function letreiro(){const[c,g]=tela(1024,256);g.fillStyle='#000';g.fillRect(0,0,1024,256);g.textAlign='center';g.textBaseline='middle';g.font='800 150px "Saira Condensed",sans-serif';g.lineJoin='round';const t=(s,x,cor,b)=>{g.save();g.transform(1,0,-.16,1,20,0);g.shadowColor=cor;g.shadowBlur=26;g.strokeStyle=cor;g.lineWidth=7;for(let i=0;i<b;i++)g.strokeText(s,x,132);g.shadowBlur=0;g.strokeStyle='#fff8e8';g.lineWidth=2.4;g.strokeText(s,x,132);g.restore()};t('SALINAS',300,'#ff5a26',3);t('TURBO',742,'#ffc91f',3);return tex(c,{rep:false,an:8})}
function quadro(l1,l2,f,c1,c2){const[c,g]=tela(256,340);g.fillStyle=f;g.fillRect(0,0,256,340);g.fillStyle=c2;g.beginPath();g.moveTo(0,230);g.lineTo(256,170);g.lineTo(256,260);g.lineTo(0,320);g.fill();g.fillStyle=c1;g.textAlign='center';g.font='800 62px "Saira Condensed",sans-serif';g.fillText(l1,128,92);g.font='700 32px "Saira Condensed",sans-serif';g.fillText(l2,128,136);return tex(c,{rep:false})}
function chapa(){const[c,g]=tela(256);g.fillStyle='#6d7176';g.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.save();g.translate(x*32+16,y*32+16);g.rotate((x+y)%2?.785:-.785);g.fillStyle='#8d9197';g.fillRect(-11,-3,22,6);g.fillStyle='rgba(30,32,36,.5)';g.fillRect(-11,3,22,2);g.restore()}const t=tex(c,{an:8});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(5,5);return t}
export class Oficina{
  constructor(R,nivel,K){this.nivel=nivel;this.R=R;const g=this.g=new T.Group,st=o=>new T.MeshStandardMaterial(o),r=sorteador(77);this.mt=[];const mt=o=>{const m=st(o);this.mt.push(m);return m};
    const add=(ma,m,sm=true)=>{const o=ma.pronta(m,sm);if(o)g.add(o);return o},LX=9,LZ=8.4,H=5.4;
    // piso
    const pi=new T.Mesh(new T.PlaneGeometry(LX*2,LZ*2+4).rotateX(-1.5708),mt({map:piso(),roughness:.3,metalness:.05,envMapIntensity:.8}));pi.material.map.repeat.set(4.5,5);pi.receiveShadow=true;g.add(pi);
    // paredes: tijolo no fundo, reboco com barrado dos lados
    const tj=new Malha,rb=new Malha,vc=new Malha,mtl=new Malha,luz=new Malha,B=(w,h,d,x,y,z,c,m=vc)=>m.geo(new T.BoxGeometry(w,h,d),P(x,y,z),c),C=(R1,h,x,y,z,c,m=vc,rot,R2=R1,n=20)=>{let q=P(x,y,z);if(rot)q.multiply(rot);m.geo(new T.CylinderGeometry(R2,R1,h,n),q,c)};
    tj.quad(V(-LX,0,-LZ),V(LX,0,-LZ),V(LX,H,-LZ),V(-LX,H,-LZ),V(0,0,1),[0,0,12,3.6]);for(const s of[1,-1])rb.quad(V(s*LX,0,-LZ),V(s*LX,0,LZ+2),V(s*LX,H,LZ+2),V(s*LX,H,-LZ),V(-s,0,0),[0,0,7,2],0xa79c8f);
    rb.quad(V(-LX,H,-LZ),V(LX,H,-LZ),V(LX,H,LZ+2),V(-LX,H,LZ+2),V(0,-1,0),[0,0,6,6],0x4a4541);
    for(const s of[1,-1]){B(.05,1.15,LZ*2+2,s*(LX-.02),.575,1,0x8f2f18);B(.06,.06,LZ*2+2,s*(LX-.02),1.18,1,0xffc91f)}B(LX*2,.22,.05,0,.11,-LZ+.03,0x26201d);
    // vigas e luminarias
    for(let z=-6.5;z<=8;z+=2.9){B(LX*2,.1,.2,0,H-.36,z,0x2b2e33,mtl);B(LX*2,.05,.26,0,H-.28,z,0x2b2e33,mtl);B(LX*2,.05,.26,0,H-.44,z,0x2b2e33,mtl)}
    this.tubos=[];for(const x of[-5.4,-1.8,1.8,5.4])for(const z of[-5,-1,3]){B(.3,.07,2.4,x,H-.62,z,0xd8d9d6);B(.16,.05,2.3,x,H-.67,z,0xffffff,luz);for(const q of[-.9,.9])C(.012,.3,x,H-.45,z+q,0x222222,mtl,null,.012,6)}
    // porta de enrolar
    const pw=4.3,ph=2.55,px=-.2;B(pw+.5,.55,.45,px,ph+.25,-LZ+.24,0x4a4e54,mtl);for(const s of[1,-1])B(.14,ph,.22,px+s*(pw/2+.05),ph/2,-LZ+.12,0x3a3d42,mtl);for(let i=0;i<17;i++){B(pw,.115,.05,px,.08+i*.152,-LZ+.08,0x9aa0a5,mtl);B(pw,.03,.03,px,.155+i*.152,-LZ+.07,0x5a5f65,mtl)}B(.5,.05,.08,px,.95,-LZ+.14,0x222428,mtl);
    // letreiro aceso
    const le=letreiro(),lm=new T.MeshBasicMaterial({map:le,color:new T.Color(2.1,2.1,2.1),transparent:true,blending:T.AdditiveBlending,depthWrite:false}),lo=new T.Mesh(new T.PlaneGeometry(4.6,1.15),lm);lo.position.set(px,3.5,-LZ+.3);g.add(lo);this.mt.push(lm);
    // bancada com painel de ferramentas
    const bx=-6.3,bz=-LZ+.5;B(3.8,.09,.85,bx,.95,bz,0x8a5a34);for(const x of[-1.75,1.75])for(const z of[-.32,.32])B(.09,.92,.09,bx+x,.46,bz+z,0x2d3136,mtl);B(3.6,.05,.7,bx,.3,bz,0x3a3e44,mtl);B(3.7,1.35,.05,bx,1.95,-LZ+.05,0x33404a);
    for(let i=0;i<9;i++){const x=bx-1.55+i*.39,h=.24+(i*37%5)*.07;B(.045,h,.03,x,2.3-h/2,-LZ+.1,[0xb8bdc2,0xc3161c,0xffc91f][i%3],mtl);if(i%2)C(.055,.03,x,2.3,-LZ+.1,0xb8bdc2,mtl,RX(1.571));else B(.13,.05,.04,x,2.3-h,-LZ+.1,0xb8bdc2,mtl)}for(let i=0;i<7;i++)C(.05-.004*i,.04,bx-1.4+i*.17,1.62,-LZ+.11,0xc6cace,mtl,RX(1.571),.05-.004*i,14);
    B(.26,.2,.2,bx+1.3,1.1,bz+.1,0x1d4f8c,mtl);B(.1,.12,.32,bx+1.3,1.22,bz+.16,0x30343a,mtl);for(let i=0;i<4;i++)C(.055,.2+.05*(i%2),bx-1.5+i*.17,1.1,bz,[0xc3161c,0x1668d8,0xe9edf2,0x1d9a57][i]);B(.5,.26,.3,bx+.2,1.13,bz,0xc3161c,mtl);B(.3,.03,.03,bx+.2,1.3,bz,0x1a1b1e,mtl);
    // carrinho de ferramentas
    const c0=(x,z,ry)=>{const M=P(x,0,z).multiply(RY(ry)),b=(w,h,d,X,Y,Z,c)=>mtl.geo(new T.BoxGeometry(w,h,d),M.clone().multiply(P(X,Y,Z)),c);b(.95,.86,.5,0,.58,0,0xc3161c);b(1,.05,.55,0,1.03,0,0x1b1c20);for(let i=0;i<5;i++){b(.86,.135,.02,0,.24+i*.165,.255,0xd8241f);b(.6,.02,.03,0,.29+i*.165,.27,0xc9ced2)}for(const q of[-.4,.4])for(const w of[-.2,.2])mtl.geo(new T.CylinderGeometry(.06,.06,.05,12).rotateZ(1.571),M.clone().multiply(P(q,.07,w)),0x17181b)};c0(-7.9,-4.2,1.2);
    // estante com pneus e rodas
    const ex=6.3,ez=-LZ+.55;for(const x of[-1.7,0,1.7])for(const z of[-.32,.32])B(.07,3.1,.07,ex+x,1.55,ez+z,0x1d4f8c,mtl);for(const y of[.18,1.2,2.2,3.08])B(3.5,.05,.72,ex,y,ez,0x5a4a3a,mtl);
    const pn=(x,y,z,R0,rot)=>{const M=P(x,y,z).multiply(rot);vc.geo(new T.TorusGeometry(R0*.78,R0*.24,12,30),M.clone().multiply(new T.Matrix4().makeScale(1,1,1.05)),0x141517);vc.geo(new T.CylinderGeometry(R0*.6,R0*.6,R0*.3,24).rotateX(1.571),M,0x0c0d0f)};
    for(let i=0;i<6;i++)pn(ex-1.4+i*.3,.56,ez,.35,RY(1.571));for(let i=0;i<4;i++)pn(ex+.42+i*.31,.56,ez,.35,RY(1.571));for(let i=0;i<10;i++){const k=[0x8a5a34,0xc3161c,0x3a4d63,0xb08a3a][i%4];B(.28,.3+(i%3)*.09,.4,ex-1.45+i*.32,2.24+(.3+(i%3)*.09)/2,ez,k)}for(let i=0;i<3;i++)for(let j=0;j<3;j++)pn(7.6-(i==2?.35:i*.75),.13+j*.24,-4.9+(i==2?.65:0),.36,RX(1.571));
    // rodas de exposicao na estante e na parede
    ['cinco','turbina','tela'].forEach((q,i)=>{const m=new T.Mesh(aroExpo(q,.73,.34),mt({color:[0xc3c8ce,0xd9a02b,0x1b1c20][i],metalness:.85,roughness:.25}));m.scale.setScalar(.46);m.rotation.y=-1.5708;m.position.set(ex-1.15+i*1.12,1.6,ez+.05);m.castShadow=true;g.add(m)});
    // tambores, macaco e extintor
    for(const[x,z,c]of[[8.2,-1.6,0x1668d8],[8.3,-.9,0xc3161c]]){C(.29,.88,x,.44,z,c,mtl);for(const y of[.02,.3,.58,.87])C(.3,.03,x,y,z,c,mtl)}C(.085,.42,-8.75,1.5,-1.5,0xd01818,mtl);C(.03,.1,-8.75,1.76,-1.5,0x17181b,mtl);B(.9,.12,.34,-6.6,.12,-1.9,0xc3161c,mtl);B(.05,.05,1,-6.6,.42,-1.2,0x17181b,mtl);C(.09,.07,-6.6,.22,-2.2,0x9aa0a5,mtl);
    // elevador de duas colunas ao fundo, do lado direito
    for(const x of[3,3.25])B(.12,3.9,.3,x+.05,1.95,-6.9,0xffc91f,mtl);B(.7,.05,.9,3.2,.03,-6.9,0x2b2e33,mtl);B(1.3,.09,.12,2.5,.5,-6.7,0x2b2e33,mtl);
    // mangueira, canos
    for(const y of[3.7,3.86])C(.03,LX*2,0,y,-LZ+.12,0xb0482c,mtl,RZ(1.571),.03,8);
    add(tj,K.tij||mt({color:0x8a4a34,roughness:.95}),false);add(rb,mt({vertexColors:true,roughness:.92}),false);add(vc,mt({vertexColors:true,roughness:.72,metalness:.05}));add(mtl,mt({vertexColors:true,roughness:.38,metalness:.5}));const lz=new T.MeshBasicMaterial({color:new T.Color(3.4,3.3,3)});this.mt.push(lz);add(luz,lz,false);
    // cartazes
    [[quadro('KRYON','SYSTEMS','#0d1230','#e8ecff','#5b3df0'),-8.95,2.55,-5.2,1.571],[quadro('AYA','NO BALCÃO','#3a0f52','#ffe6fb','#ff3fb4'),-8.95,2.55,-3.4,1.571],[quadro('SALINAS','TURBO','#2a1009','#ffc91f','#c8401f'),8.95,2.6,-4.2,-1.571]].forEach(([t,x,y,z,a])=>{const m=new T.Mesh(new T.PlaneGeometry(1.15,1.53),mt({map:t,roughness:.55}));m.position.set(x,y,z);m.rotation.y=a;g.add(m)});
    // plataforma
    const pl=this.pl=new T.Group;g.add(pl);const tp=new T.Mesh(new T.CylinderGeometry(3.02,3.02,.03,96),[mt({color:0x2a2c30,roughness:.4,metalness:.6}),mt({map:chapa(),color:0x9a9ea4,roughness:.52,metalness:.7}),mt({color:0x222222})]);tp.position.y=ALT-.015;tp.receiveShadow=true;pl.add(tp);
    const ba=new T.Mesh(new T.CylinderGeometry(3.06,3.2,ALT-.03,96),mt({color:0x1c1e22,roughness:.35,metalness:.6}));ba.position.y=(ALT-.03)/2;ba.receiveShadow=true;g.add(ba);const an=new T.Mesh(new T.TorusGeometry(3.12,.022,8,140).rotateX(1.5708),new T.MeshBasicMaterial({color:new T.Color(1.7,1.05,.12)}));an.position.y=.1;g.add(an);this.mt.push(an.material);
    const gl=new T.Mesh(new T.RingGeometry(3.15,4.3,80,1).rotateX(-1.5708),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying float d;void main(){d=length(position.xz);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float d;void main(){float a=pow(clamp((4.3-d)/1.15,0.,1.),2.2);gl_FragColor=vec4(vec3(1.,.6,.1)*a*.2,1.);}'}));gl.position.y=.012;g.add(gl);this.mt.push(gl.material);
    // faixas de seguranca no chao
    const fx=new Malha;for(let i=0;i<40;i++){const a=i/40*6.2832;fx.geo(new T.BoxGeometry(.32,.004,.11),RY(a).multiply(P(4.55,.006,0)).multiply(RY(1.571)),i%2?0xffc91f:0x17181b)}add(fx,mt({vertexColors:true,roughness:.6}),false);
    // luzes
    const he=new T.HemisphereLight(0xcfd8e6,0x5a4030,.42);g.add(he);const k=this.k=new T.SpotLight(0xfff0da,62,22,.72,.7,1.55);k.position.set(2.6,5,4.4);k.target.position.set(0,.3,0);k.castShadow=nivel>0;k.shadow.mapSize.setScalar(nivel>1?2048:1024);k.shadow.bias=-.0004;k.shadow.normalBias=.02;k.shadow.camera.near=1;k.shadow.camera.far=14;g.add(k,k.target);
    const c2=new T.SpotLight(0x9fc4ff,28,20,.8,.8,1.6);c2.position.set(-5,4.4,-4.4);c2.target.position.set(0,.5,0);g.add(c2,c2.target);const c3=new T.PointLight(0xff7a3a,14,9,1.7);c3.position.set(-.2,3.4,-7.2);const c4=new T.PointLight(0xfff6ea,17,14,1.5);c4.position.set(-1.2,1.7,6.6);g.add(c3,c4);
    // reflexo: so as luzes do galpao, num ambiente simples
    const s=new T.Scene,bx2=(w,h,d,x,y,z,c,i=1)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);s.add(m)};
    bx2(18,5.4,18,0,2,0,0x4a423c);bx2(18,.05,18,0,-.6,0,0x4a4b4e);for(const x of[-5.4,-1.8,1.8,5.4])for(const z of[-5,-1,3])bx2(.45,.05,2.8,x,4.5,z,0xfff6e6,7);bx2(4.4,3.2,.1,0,1.1,-8.6,0x8a9096,.7);bx2(4.6,.7,.1,0,3.4,-8.5,0xffa030,1.3);for(const q of[-1,1])bx2(.1,1,6,q*8.7,2.1,2,0xfff2dd,3.4);bx2(7,1.6,.1,0,2.4,8.6,0xeaf0ff,1.3);
    const pm=new T.PMREMGenerator(R);this.rt=pm.fromScene(s,.015,.1,60);pm.dispose();s.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});this.env=this.rt.texture;
    this.a=2.55;this.v=.36;this.foco='veiculo';this.alvo=null;this.d=1;this.cam=V(0,1.6,7);this.oy=.6;this.pega=0;this.mv=matchMedia('(prefers-reduced-motion:reduce)').matches?.12:.36}
  olha(cat){if(cat==this.foco)return;this.foco=cat;const w=(OLHO[cat]||OLHO.veiculo)[0];let d=(w-this.a)%6.2832;if(d>3.1416)d-=6.2832;if(d<-3.1416)d+=6.2832;this.alvo=this.a+d;this.para=2.6}
  arrasta(dx){this.a+=dx*.0085;this.alvo=null;this.para=.9;this.v=lim(dx*.3,-3,3)}
  passo(dt,j,cam,modo,ja){ // gira a plataforma, aproxima a camera da peca escolhida
    if(this.alvo!=null){this.a=mix(this.a,this.alvo,1-Math.exp(-dt*5));if(Math.abs(this.a-this.alvo)<.01)this.alvo=null;this.v=0}else if(this.para>0){this.para-=dt;this.a+=this.v*dt;this.v*=Math.exp(-dt*3)}else{this.v=mix(this.v,this.mv,1-Math.exp(-dt*1.6));this.a+=this.v*dt}
    const r=j.m.raiz;r.position.set(0,ALT,0);r.rotation.set(0,this.a,0);j.m.so.position.y=.012;j.m.so.visible=true;j.m.move(0,dt,modo=='rodas'?.5:0,0,0);this.pl.rotation.y=this.a;
    const pe=j.vc?.emPe,peq=j.vc?j.vc.id!='carro':j.cl!='carro',o=OLHO[this.foco]||OLHO.veiculo,em=cam.aspect<1,L=peq?(pe?3.9:4.6):7.1,d=L*(em?Math.max(o[1],.93)*1.5:o[1])*(em?1:cam.aspect<1.5?1.12:1),y=o[2]*(peq?.95:1),ty=o[3]*(peq?1.25:1)+(pe?.35:0),k=ja?1:1-Math.exp(-dt*3.4);
    this.cam.set(mix(this.cam.x,.0,k),mix(this.cam.y,y+ALT,k),mix(this.cam.z,Math.min(d,8.2),k));this.oy=mix(this.oy,ty+ALT,k);cam.position.copy(this.cam);cam.lookAt(0,this.oy,0);cam.fov=em&&d>8.2?44*d/8.2:44;cam.updateProjectionMatrix()}
  fim(){this.g.traverse(o=>{o.geometry?.dispose()});this.mt.forEach(m=>{m.map?.dispose();m.dispose()});this.rt.dispose();this.k.shadow.map?.dispose()}}
