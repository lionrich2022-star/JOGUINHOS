import {sorteador,lim,mix,suave,ruido} from './util.js';
const urb=z=>/cidade|praca|bairro|muro|jardim|bloquete/.test(z);
export const PASSO=2,INI=-120,MEIA=7; // meia largura da rua, em metros
export class Pista{
  constructor(f){
    this.comp=f.zonas.reduce((a,z)=>a+z[1],0);this.fim=this.comp+320;
    const n=this.n=Math.ceil((this.fim-INI)/PASSO)+1,r=sorteador(f.semente);
    for(const k of['x','y','z','h','k','i','amp','plano','cid','rio'])this[k]=new Float32Array(n);
    this.zonas=[];let a=0;for(const[t,c]of f.zonas){this.zonas.push({t,a,b:a+c});a+=c}
    this.zonas[0].a=INI-10;this.zonas.at(-1).b=this.fim+10;
    let x=0,y=0,z=-INI,h=0,k=0,kt=0,inc=0,it=0,prox=60;
    for(let j=0;j<n;j++){const s=INI+j*PASSO,zn=this.zona(s);
      if(s>=prox){const ci=urb(zn)||zn=='ponte',km=ci?1/170:zn=='serra'?1/88:1/115;
        let sinal=r()<.5?-1:1;if(h>.5)sinal=-1;if(h<-.5)sinal=1;
        kt=r()<(ci?.4:.15)?0:sinal*km*(.5+r()*.5);if(/praca|ponte|jardim/.test(zn))kt=0;
        const im=zn=='ponte'?0:ci?.018:zn=='serra'?.075:.04;it=(r()*2-1)*im;if(y>26)it=-Math.abs(it);if(y<-8)it=Math.abs(it);
        prox=s+(ci?90:70)+r()*90}
      if(s>this.comp-70||s<40){kt=0;it=0}
      if(h>.85&&kt>0||h<-.85&&kt<0)kt=0;
      k+=(kt-k)*.075;inc+=(it-inc)*.06;h+=k*PASSO;x+=Math.sin(h)*PASSO;z-=Math.cos(h)*PASSO;y+=inc*PASSO;
      this.x[j]=x;this.y[j]=y;this.z[j]=z;this.h[j]=h;this.k[j]=k;this.i[j]=inc;
      this.amp[j]=zn=='serra'?26:zn=='cana'?5:4;this.plano[j]=zn=='praca'?62:urb(zn)||zn=='ponte'?36:zn=='cana'?40:11;this.cid[j]=urb(zn)||zn=='ponte'?1:0;this.rio[j]=zn=='ponte'?1:0}
    for(const k of['amp','plano','rio']){const o=this[k].slice();let ac=0;const J=k=='rio'?9:24;for(let j=0;j<n;j++){ac=0;for(let q=-J;q<=J;q++)ac+=o[lim(j+q,0,n-1)];this[k][j]=ac/(2*J+1)}}
  }
  zona(s){for(const z of this.zonas)if(s<z.b)return z.t;return this.zonas.at(-1).t}
  val(a,s){const f=lim((s-INI)/PASSO,0,this.n-1.001),j=f|0;return mix(a[j],a[j+1],f-j)}
  // posicao no mundo a partir de (distancia na pista, lateral)
  em(s,lat=0,o={}){const h=this.val(this.h,s);o.h=h;o.k=this.val(this.k,s);o.i=this.val(this.i,s);const c=Math.cos(h),q=Math.sin(h);
    o.x=this.val(this.x,s)+c*lat;o.z=this.val(this.z,s)+q*lat;o.y=this.val(this.y,s);return o}
  relevo(s,lat){const a=Math.abs(lat),pl=this.val(this.plano,s),am=this.val(this.amp,s);
    if(a<6.4)return-.3;let g=a<8?-.3*(8-a)/1.6:0;
    if(a>pl){const t=Math.min((a-pl)/60,3.2);g+=am*Math.pow(t,1.25)*(.25+1.1*ruido(s*.011+(lat>0?70:0),a*.016))+suave(0,14,a-pl)*(ruido(s*.09,lat*.09)-.4)*1.2}
    const ri=this.val(this.rio,s);if(ri>.01)g=mix(g,-5.8+1.6*ruido(s*.06,lat*.05),suave(.25,1,ri)*suave(7.4,9.5,a));return g}
  chao(s,lat){return this.val(this.y,s)+this.relevo(s,lat)}
  // acha (s,lat) de um ponto do mundo
  porZ(z){let a=0,b=this.n-1;while(b-a>1){const m=a+b>>1;if(this.z[m]>z)a=m;else b=m}const t=lim((this.z[a]-z)/(this.z[a]-this.z[b]||1),0,1);return INI+(a+t)*PASSO}
}
