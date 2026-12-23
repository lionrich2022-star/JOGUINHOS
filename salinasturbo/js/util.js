import * as T from '../lib/three.js';
export function sorteador(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const lim=(v,a,b)=>v<a?a:v>b?b:v, mix=(a,b,t)=>a+(b-a)*t, suave=(a,b,v)=>{v=lim((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const h2=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)};
export function ruido(x,y){const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return mix(mix(h2(i,j),h2(i+1,j),u),mix(h2(i,j+1),h2(i+1,j+1),u),v)}
const bytes=b=>{const s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a.buffer};
export function geoDe(o,esc){const g=new T.BufferGeometry(),p=new Int16Array(bytes(o.p)),f=new Float32Array(p.length);for(let i=0;i<p.length;i++)f[i]=p[i]/esc;
  g.setAttribute('position',new T.BufferAttribute(f,3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(new Int8Array(bytes(o.n))).map(v=>v/127),3));
  if(o.u)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(new Int16Array(bytes(o.u))).map(v=>v/1000),2));
  g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(o.i)),1));return g}
// Junta muitas pecas em uma malha so (deixa o jogo leve)
const _a=new T.Vector3,_b=new T.Vector3,_c=new T.Color,_v=new T.Vector3,_n=new T.Matrix3;
export class Malha{
  constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[]}
  quad(a,b,c,d,nor,uv=[0,0,1,1],cor=0xffffff){ // a=esq-baixo b=dir-baixo c=dir-cima d=esq-cima
    const k=this.p.length/3;_c.set(cor);
    for(const v of[a,b,c,d]){this.p.push(v.x,v.y,v.z);this.n.push(nor.x,nor.y,nor.z);this.c.push(_c.r,_c.g,_c.b)}
    const[u0,v0,u1,v1]=uv;this.u.push(u0,v0,u1,v0,u1,v1,u0,v1);
    _a.subVectors(b,a);_b.subVectors(d,a);_a.cross(_b);
    if(_a.dot(nor)>=0)this.i.push(k,k+1,k+2,k,k+2,k+3);else this.i.push(k,k+2,k+1,k,k+3,k+2)}
  geo(g,m,cor=0xffffff){const k=this.p.length/3,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;_n.getNormalMatrix(m);_c.set(cor);
    for(let i=0;i<P.count;i++){_v.fromBufferAttribute(P,i).applyMatrix4(m);this.p.push(_v.x,_v.y,_v.z);_v.fromBufferAttribute(N,i).applyMatrix3(_n).normalize();this.n.push(_v.x,_v.y,_v.z);this.u.push(U?U.getX(i):0,U?U.getY(i):0);this.c.push(_c.r,_c.g,_c.b)}
    if(g.index)for(let i=0;i<g.index.count;i++)this.i.push(k+g.index.getX(i));else for(let i=0;i<P.count;i++)this.i.push(k+i)}
  pronta(mat,sombra=true){if(!this.i.length)return null;const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.i);
    const m=new T.Mesh(g,mat);m.castShadow=sombra;m.receiveShadow=true;return m}
}
