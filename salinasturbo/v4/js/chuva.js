// Chuva que chega e vai embora no meio da corrida: o ceu fecha, escurece, cai agua, troveja e depois o sol volta
import * as T from '../lib/three.js';
import {lim,mix,suave} from './util.js';
import {U} from './visual.js';
import * as som from './som.js';
const B=46,H=22;
export class Chuva{
  constructor(cena,m,nivel,trechos,comp){this.cena=cena;this.w=m;this.tr=trechos;this.comp=comp;this.nivel=nivel;this.k=this.n=0;this.raio=0;this.prox=3;this.trov=[];this.caiu=false;this.t=0;this.v=new T.Vector3;this.ant=null;this.calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
    this.ms=[];m.serra.traverse(o=>{if(o.material?.color)this.ms.push([o.material.color,o.material.color.clone()])});this.hemi=m.g.children.find(o=>o.isHemisphereLight);const u=m.ceu.material.uniforms;this.u=u;this.b={sol:m.sol.intensity,hemi:this.hemi.intensity,env:cena.environmentIntensity,fog:cena.fog.color.clone(),na:cena.fog.near,fa:cena.fog.far,topo:u.topo.value.clone(),hor:u.hor.value.clone(),bri:u.bri.value.clone(),nu:u.nu.value,ar:comp?.l.uniforms.ar.value??0,mo:U.molha.value};
    this.c={fog:new T.Color(0x6f7a85),topo:new T.Color(0x3f4852),hor:new T.Color(0x7b8690),bri:new T.Color(0x59616a),luz:new T.Color(0xcfdcff),mt:new T.Color(0x59646e)};
    this.N=nivel>1?4200:nivel?2200:900;const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute([0,-1,0, 0,1,0, 1,-1,0, 1,1,0],3));g.setIndex([0,1,2,2,1,3]);const a=new Float32Array(this.N*4);for(let i=0;i<a.length;i++)a[i]=Math.random();g.setAttribute('r',new T.InstancedBufferAttribute(a,4));g.instanceCount=0;
    this.mt=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{cam:{value:new T.Vector3},vel:{value:new T.Vector3},t:{value:0},px:{value:.001},al:{value:0},cor:{value:new T.Color(.62,.68,.76)}},
      vertexShader:`attribute vec4 r;uniform vec3 cam,vel;uniform float t,px;varying float f;varying float l;
        void main(){vec3 q=vec3(r.x*${B}.,r.y*${H}.-t*(13.+r.w*4.),r.z*${B}.)+vec3(t*1.4,0.,t*.6);
          q=mod(q-cam+vec3(${B/2}.,${H/2}.,${B/2}.),vec3(${B}.,${H}.,${B}.))-vec3(${B/2}.,${H/2}.,${B/2}.)+cam;
          vec3 risco=(vec3(1.4,-(13.+r.w*4.),.6)-vel)*.019;vec3 p=q+risco*position.x,d=normalize(q-cam);float D=length(q-cam);
          vec3 lado=normalize(cross(risco,d)+1e-5)*min(max(.0045,D*px*.62),.03);p+=lado*position.y;
          f=smoothstep(2.2,5.5,D)*(1.-smoothstep(${B/2-6}.,${B/2}.,D));l=position.x;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader:`varying float f,l;uniform float al;uniform vec3 cor;void main(){gl_FragColor=vec4(cor,al*f*(.2+.8*l));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});
    this.m=new T.Mesh(g,this.mt);this.m.frustumCulled=false;this.m.renderOrder=6;this.m.visible=false;cena.add(this.m)}
  // quanto de nuvem (chega antes) e de agua em cada ponto da pista
  alvo(s){let n=0,k=0;for(const[a,b]of this.tr){n=Math.max(n,suave(a-190,a+20,s)*(1-suave(b-40,b+170,s)));k=Math.max(k,suave(a,a+110,s)*(1-suave(b-90,b+20,s)))}return[n,k]}
  passo(dt,s,p,carros,solta,avisa,anda=true){this.t+=dt;const[n,k]=this.alvo(s);this.n+=lim(n-this.n,-dt*.6,dt*.6);this.k+=lim(k-this.k,-dt*.7,dt*.7);const K=this.k;
    if(K>.12&&!this.caiu){this.caiu=true;avisa('Começou a chover!')}else if(K<.05&&this.caiu){this.caiu=false;avisa('A chuva passou!')}
    // relampago: um clarao suave de cada vez, e o trovao depois
    if(anda&&K>.55&&(this.prox-=dt)<0){this.prox=7+Math.random()*6;this.raio=this.calmo?0:1;this.trov.push(.5+Math.random()*1.2)}this.raio=Math.max(0,this.raio-dt*2.6);this.trov=this.trov.filter(t=>t>0).map(t=>{t-=dt;if(t<=0)som.ef.trovao();return t});
    if(anda&&K>.05){// respingo no chao e nevoa de agua atras das rodas
      const q=K*(this.nivel>1?5:this.nivel?3:1.5);for(let i=0;i<q;i++){if(Math.random()>q-i)break;const e=p.em(s+3+Math.random()*Math.random()*44,(Math.random()-.5)*14.4);solta(e.x,e.y+.1,e.z,(Math.random()-.5)*1.4,1.3,(Math.random()-.5)*1.4,.17,.07,0xc4ced8,.55,9,1.6)}
      for(const c of carros){if(Math.abs(c.s-s)>70||Math.abs(c.v)<6||c.y>.1||Math.random()>.5*K)continue;const e=p.ec(c.s-1.9,c.x+(Math.random()<.5?-.7:.7)),f=Math.min(1,Math.abs(c.v)/40);solta(e.x,e.y+.22,e.z,Math.sin(e.h)*c.v*.45+(Math.random()-.5),1+Math.random()*1.4,-Math.cos(e.h)*c.v*.45+(Math.random()-.5),.34,.45+f*.4,0xb9c3cd,.17*K*f,3,2.2)}}
    this.aplica();som.chuva(K)}
  aplica(){const{b,c,u,n,k}=this,m=this.w,f=this.raio*this.raio;m.sol.intensity=b.sol*(1-.86*n);this.hemi.intensity=b.hemi*(1-.12*n)+f*1.6;this.cena.environmentIntensity=b.env*(1-.42*n)+f*.5;
    this.cena.fog.color.copy(b.fog).lerp(c.fog,n).lerp(c.luz,f*.25);this.cena.fog.near=mix(b.na,30,n);this.cena.fog.far=mix(b.fa,mix(520,330,k),n);
    u.topo.value.copy(b.topo).lerp(c.topo,n).lerp(c.luz,f*.45);u.hor.value.copy(b.hor).lerp(c.hor,n).lerp(c.luz,f*.45);u.bri.value.copy(b.bri).lerp(c.bri,n);u.nu.value=mix(b.nu,.97,n);for(const[x,o]of this.ms)x.copy(o).lerp(c.mt,n*.92);
    if(this.comp)this.comp.l.uniforms.ar.value=b.ar*(1-n);U.molha.value=Math.max(b.mo,k);
    this.m.visible=k>.01;this.m.geometry.instanceCount=Math.floor(this.N*Math.min(1,k*1.15));this.mt.uniforms.al.value=.36*Math.min(1,k*1.6)+f*.12}
  segue(cam,dt,alt){const q=this.mt.uniforms;if(this.ant&&dt>0){this.v.subVectors(cam.position,this.ant).divideScalar(dt);if(this.v.length()<120)q.vel.value.lerp(this.v,.35)}(this.ant??=new T.Vector3).copy(cam.position);q.cam.value.copy(cam.position);q.t.value=this.t;q.px.value=2*Math.tan(cam.fov*Math.PI/360)/alt}
  fim(){this.n=this.k=this.raio=0;this.aplica();U.molha.value=this.b.mo;som.chuva(0);this.cena.remove(this.m);this.m.geometry.dispose();this.mt.dispose()}}
