import {sorteador,lim,mix,suave,ruido} from './util.js';
const urb=z=>/cidade|praca|bairro|muro|jardim|bloquete|mercado|feira|pracinha|onibus|florips|avenida/.test(z);
export const PASSO=2,INI=-120,MEIA=7; // meia largura da rua, em metros
// curvas medidas no mapa: [distancia a partir da Rua Sebastiao Moreira Oliveira, direcao em graus]
const GIRO=[[-378,-54],[-338,-30],[-192,-30],[-107,25.5],[50,25.5],[74,13.5],[125,13.5],[145,19],[160,19],[197,5],[300,5],[375,12],[462,12],[525,-22],[572,-22],[660,45]],GF=690;
const reta=v=>{if(v<=GIRO[0][0])return GIRO[0][1];for(let i=1;i<GIRO.length;i++)if(v<GIRO[i][0]){const[a,b]=GIRO[i-1],[c,d]=GIRO[i];return mix(b,d,(v-a)/(c-a))}return GIRO.at(-1)[1]};
export const giro=v=>{let t=0;for(let d=-12;d<=12;d+=4)t+=reta(v+d);return t/7*Math.PI/180};
// ---- Avenida Florips Crispim: duas pistas com canteiro no meio e a rotatoria ----
export const ROT=330,FIM_FLO=722;
const onda=(u,m)=>{const d=Math.abs(u-ROT);return d<m?Math.cos(Math.PI*d/(2*m))**2:0};
// a rota direta segue do fim da avenida para a Sebastiao Moreira: onde comeca e onde fica o zero de la
export const DIRE=722,OFF3=736;
// meia largura da rua entre a DP Store e o Mercado
export const larguraDir=v=>v<40||v>104?7.15:v<54?mix(7.15,4.7,suave(40,54,v)):v<76?4.7:mix(4.7,7.15,suave(76,104,v));
export const larguraFlo=u=>u>692?mix(12.2,7.35,suave(692,FIM_FLO,u)):12.2+15.6*onda(u,48);
// por onde passa a faixa de quem corre (na corrida) ou anda pela direita (no passeio)
export const faixaFlo=u=>u>684?mix(6.5,0,suave(684,748,u)):6.5+15.1*onda(u,52);
// caminho medido no mapa; altura medida no terreno (satelite SRTM, 30 m), com a rotatoria valendo zero. Distancias a partir do comeco de cada trecho
export const caminho=({flo,mer,off,off2,av,sg,dir})=>{const c=[],al=[];
  if(dir!=null){const F=[[-400,14],[-80,17.4],[-4,20.4],[40,20.2],[72,18.6],[110,15.4],[148,12.2],[186,9.2],[224,6],[262,2.6],[292,.4],[330,0],[368,-.3],[414,-2],[452,-4],[490,-6],[528,-7.9],[566,-8.8],[640,-8.5]];c.push([flo-400,95],[dir+44,95],[dir+78,16.75],[dir+180,16.75],[dir+200,25.5]);for(const[v,g]of GIRO)if(v>-104)c.push([off+v,g]);for(const[s,y]of F)al.push([flo+s,y]);al.push([dir,-7.6],[dir+50,-7.4],[dir+120,-7.75],[off2+150,-8],[off+1300,-8]);return{c,al}}
  // caminho certo em volta do Mercado, medido no mapa e conferido com Wesley: direita, esquerda, e esquerda na ponte (alturas do terreno, 30 em 30 m)
  if(mer!=null){c.push([flo-400,95],[mer,95],[mer+47,198],[mer+112,198],[mer+165,83]);al.push([flo-400,14],[flo-80,17.4],[flo-4,20.4],[flo+40,20.2],[flo+72,18.6],[flo+110,15.4],[flo+148,12.2],[flo+186,9.2],[flo+224,6],[flo+262,2.6],[flo+292,.4],[flo+330,0],[flo+368,-.3],[flo+414,-2],[flo+452,-4],[flo+490,-6],[flo+528,-7.9],[flo+566,-8.8],[flo+640,-8.5],[mer,-7.6],[mer+112,-6.4],[mer+354,-6.6]);
    if(sg!=null){c.push([mer+354,83],[sg+14,16],[sg+130,18]);al.push([sg+14,-6.9],[sg+30,-7.4],[sg+126,-10.4],[sg+174,-10.6],[sg+260,-9.9],[sg+288,-9],[sg+316,-6.8],[sg+344,-4.2],[sg+371,-2.7],[sg+399,-1.4],[sg+427,-.3],[sg+455,0],[sg+566,-.2],[sg+594,-1.4],[sg+650,-2.2],[sg+706,-4.3],[sg+790,-4.9],[sg+870,-4],[sg+956,-3.4])}
    else{c.push([mer+341,83],[mer+375,-38]);for(const[v,g]of GIRO)if(v>-335)c.push([off+v,g]);al.push([off-330,-6.8],[off-240,-8],[off+1300,-8])}
    if(av!=null){c.push([av-90,16],[av+230,16],[av+520,11],[av+700,8],[av+1600,8]);al.push([av-12,-2.1],[av+122,-1.6],[av+350,.5],[av+654,2.6],[av+882,5.4],[av+1034,7],[av+1262,10.4],[av+1600,12.5])}return{c,al}}
  if(flo!=null){c.push([flo-400,50],[flo+568,50],[flo+634,-54]);al.push([flo-400,14],[flo-80,17.4],[flo-4,20.4],[flo+40,20.2],[flo+72,18.6],[flo+110,15.4],[flo+148,12.2],[flo+186,9.2],[flo+224,6],[flo+262,2.6],[flo+292,.4],[flo+330,0],[flo+368,-.3],[flo+414,-2],[flo+452,-4],[flo+490,-6],[flo+528,-7.9],[flo+566,-9.2],[flo+604,-10],[flo+660,-10.6])}
  if(off!=null){for(const[v,g]of GIRO)if(v>-378)c.push([off+v,g]);al.push([off-300,-10.6],[off+900,-10.6])}
  if(av!=null){if(off!=null)c.push([av-268,48],[av-222,16]);else c.push([av-600,24],[av-150,24]);c.push([av-90,16],[av+230,16],[av+520,11],[av+700,8],[av+1600,8]);al.push([av-410,-9.5],[av-258,-6],[av-106,-3.6],[av+122,-1.6],[av+350,.5],[av+654,2.6],[av+882,5.4],[av+1034,7],[av+1262,10.4],[av+1600,12.5])}return{c,al}};
const linha=(L,v)=>{if(v<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(v<L[i][0]){const[a,b]=L[i-1],[c,d]=L[i];return mix(b,d,(v-a)/(c-a))}return L.at(-1)[1]};
export class Pista{
  constructor(f){
    this.real=f.real;this.off=f.off===null?-1e6:f.off||0;this.flo=f.flo;this.av=f.av;this.mer=f.mer;this.dir=f.dir;this.sg=f.sg;const cam=f.flo!=null||f.av!=null?caminho(f):null;this.comp=f.zonas.reduce((a,z)=>a+z[1],0);this.fim=this.comp+320;
    const n=this.n=Math.ceil((this.fim-INI)/PASSO)+1,r=sorteador(f.semente);
    for(const k of['x','y','z','h','k','i','amp','plano','cid','rio'])this[k]=new Float32Array(n);
    this.zonas=[];let a=0;for(const[t,c]of f.zonas){this.zonas.push({t,a,b:a+c});a+=c}
    this.zonas[0].a=INI-10;this.zonas.at(-1).b=this.fim+10;
    const ini=f.ini??-41;let hb,x=0,y=0,z=-INI,h=0,k=0,kt=0,inc=0,it=0,prox=60;
    for(let j=0;j<n;j++){const s=INI+j*PASSO,zn=this.zona(s);
      if(s>=prox){const ci=urb(zn)||zn=='ponte',km=ci?1/170:zn=='serra'?1/88:1/115;
        let sinal=r()<.5?-1:1;if(h>.5)sinal=-1;if(h<-.5)sinal=1;
        kt=r()<(ci?.4:.15)?0:sinal*km*(.5+r()*.5);if(/praca|ponte|jardim|mercado|feira|pracinha|onibus/.test(zn))kt=0;
        const im=zn=='ponte'?0:ci?.018:zn=='serra'?.075:.04;it=(r()*2-1)*im;if(y>26)it=-Math.abs(it);if(y<-8)it=Math.abs(it);
        prox=s+(ci?90:70)+r()*90}
      if(cam){let t=0,y0=0,y1=0;for(let d=-12;d<=12;d+=4)t+=linha(cam.c,s+d);for(let d=-9;d<=9;d+=3){y0+=linha(cam.al,s+d-1);y1+=linha(cam.al,s+d+1)}const nh=t/7*Math.PI/180;if(j){k=(nh-h)/PASSO;y=(y0+y1)/14}else y=(y0+y1)/14;h=nh;inc=(y1-y0)/14;if(j){x+=Math.sin(h)*PASSO;z-=Math.cos(h)*PASSO}}else{
      if(s>this.comp-70||s<40&&!f.real){kt=0;it=0}
      const g=f.real&&giro(s-this.off),sg=s-ini;if(f.real&&s-this.off<GF&&(ini<40||sg>-150)){const q=ini<40||sg>=-30?1:suave(-150,-30,sg);hb??=h;const nh=ini<40?g:mix(hb,g,q);if(j){k=(nh-h)/PASSO}h=nh-k*PASSO;kt=0;inc=0;it=0}
      if(h>.85&&kt>0||h<-.85&&kt<0)kt=0;
      k+=(kt-k)*.075;inc+=(it-inc)*.06;h+=k*PASSO;x+=Math.sin(h)*PASSO;z-=Math.cos(h)*PASSO;y+=inc*PASSO}
      this.x[j]=x;this.y[j]=y;this.z[j]=z;this.h[j]=h;this.k[j]=k;this.i[j]=inc;
      this.amp[j]=zn=='serra'?26:zn=='cana'?5:4;this.plano[j]=/praca|feira|mercado|pracinha/.test(zn)?70:zn=='florips'?84:zn=='avenida'?62:zn=='onibus'?48:urb(zn)||zn=='ponte'?36:zn=='cana'?40:11;this.cid[j]=urb(zn)||zn=='ponte'?1:0;this.rio[j]=zn=='ponte'?1:0}
    if(f.mer!=null)for(let j=0;j<n;j++){const s=INI+j*PASSO-f.mer;if(s>-80&&s<430)this.plano[j]=130;else if(s>=430&&!this.rio[j])this.plano[j]=Math.max(this.plano[j],70)}
    if(f.dir!=null)for(let j=0;j<n;j++){const s=INI+j*PASSO-f.dir;if(s>-80&&s<330)this.plano[j]=130}
    for(const k of['amp','plano','rio']){const o=this[k].slice();let ac=0;const J=k=='rio'?9:24;for(let j=0;j<n;j++){ac=0;for(let q=-J;q<=J;q++)ac+=o[lim(j+q,0,n-1)];this[k][j]=ac/(2*J+1)}}
  }
  zona(s){for(const z of this.zonas)if(s<z.b)return z.t;return this.zonas.at(-1).t}
  val(a,s){const f=lim((s-INI)/PASSO,0,this.n-1.001),j=f|0;return mix(a[j],a[j+1],f-j)}
  // posicao no mundo a partir de (distancia na pista, lateral)
  em(s,lat=0,o={}){const h=this.val(this.h,s);o.h=h;o.k=this.val(this.k,s);o.i=this.val(this.i,s);const c=Math.cos(h),q=Math.sin(h);
    o.x=this.val(this.x,s)+c*lat;o.z=this.val(this.z,s)+q*lat;o.y=this.val(this.y,s);return o}
  // linha de quem corre: na Florips ela vai pela pista da direita e contorna a rotatoria
  ec(s,lat=0,o={}){if(!this.desvia||this.flo==null||s-this.flo>750)return this.em(s,lat,o);const u=s-this.flo,q=mix(.58,1,suave(684,748,u)),d=faixaFlo(u),i=Math.atan((faixaFlo(u+1)-faixaFlo(u-1))/2);this.em(s,d+lat*q,o);o.h+=i;return o}
  relevo(s,lat){let a=Math.abs(lat);const mg=this.flo!=null&&s-this.flo<FIM_FLO?larguraFlo(s-this.flo)-7.35:0;const pl=this.val(this.plano,s),am=this.val(this.amp,s);
    if(a-mg<6.4)return-.3;let g=a-mg<8?-.3*(8-a+mg)/1.6:0;
    if(a>pl){const t=Math.min((a-pl)/60,3.2);g+=am*Math.pow(t,1.25)*(.25+1.1*ruido(s*.011+(lat>0?70:0),a*.016))+suave(0,14,a-pl)*(ruido(s*.09,lat*.09)-.4)*1.2}
    const v=s-this.off;if(this.real&&v>90&&v<715){const t=suave(92,130,v)*suave(700,662,v);if(lat>20)g=mix(g,lat<62?mix(.1,-4.9+1.1*ruido(s*.05,lat*.09),suave(20,30,lat)):mix(-4.9,-1.2,suave(62,78,lat)),t);else if(lat<-10)g=mix(g,-.25,suave(150,70,-lat))}const ri=this.val(this.rio,s);if(ri>.01)g=mix(g,-5.8+1.6*ruido(s*.06,lat*.05),suave(.25,1,ri)*suave(7.4,9.5,a));return g}
  chao(s,lat){return this.val(this.y,s)+this.relevo(s,lat)}
  // ponto da pista mais perto de um lugar do mundo, para quando a rua da voltas
  perto(x,z){const n=this.n;let D=1e18,b=0;for(let j=0;j<n;j+=6){const d=(this.x[j]-x)**2+(this.z[j]-z)**2;if(d<D){D=d;b=j}}D=1e18;let c=b;for(let j=Math.max(0,b-6);j<=Math.min(n-1,b+6);j++){const d=(this.x[j]-x)**2+(this.z[j]-z)**2;if(d<D){D=d;c=j}}
    const h=this.h[c],X=x-this.x[c],Z=z-this.z[c],ds=lim(X*Math.sin(h)-Z*Math.cos(h),-PASSO,PASSO),d=Math.sqrt(D);return{s:INI+c*PASSO+ds,lat:Math.sign(X*Math.cos(h)+Z*Math.sin(h)||1)*(Math.abs(ds)<PASSO?Math.abs(X*Math.cos(h)+Z*Math.sin(h)):d),d}}
  // acha (s,lat) de um ponto do mundo
  porZ(z){let a=0,b=this.n-1;while(b-a>1){const m=a+b>>1;if(this.z[m]>z)a=m;else b=m}const t=lim((this.z[a]-z)/(this.z[a]-this.z[b]||1),0,1);return INI+(a+t)*PASSO}
}
