// Pecas da garagem: rodas, para-choques, saias, aerofolio, escapamento, pintura especial, faixas, vidros, farois, neon e altura.
// Tudo e feito por conta, medindo a carroceria de cada carro, entao serve em qualquer modelo da frota.
import * as T from '../lib/three.js';
import {Malha,lim} from './util.js';
import {brilho} from './texturas.js';
import {REG,reflexoAtual} from './carros.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),M4=()=>new T.Matrix4(),P=(x,y,z)=>M4().makeTranslation(x,y,z);
export const CORES=[['#ffb70f','Amarelo ipê'],['#c23a1c','Barro'],['#c01818','Vermelho'],['#e9edf2','Branco'],['#a7acb2','Prata'],['#14191f','Preto'],['#1668d8','Azul'],['#0b2f6b','Azul-marinho'],['#19b5c9','Turquesa'],['#1d9a57','Verde'],['#5b1fa8','Roxo'],['#ff5f9e','Rosa'],['#ff6a13','Laranja'],['#6b3a1e','Marrom']];
const CR={prata:['Prata','#c3c8ce'],preta:['Preta','#15161a'],cromo:['Cromada','#f1f4f6'],ouro:['Dourada','#d9a02b'],vermelha:['Vermelha','#c3161c'],azul:['Azul','#1d5fd0'],branca:['Branca','#f0f1f2'],rosa:['Rosa','#ff5f9e'],verde:['Verde','#23b35c']};
const op=(id,nome,preco=0,o)=>({id,nome,preco,...o});
// para incluir uma peca nova: uma linha aqui e o desenho dela mais abaixo
export const CATS=[
 {id:'pintura',nome:'Pintura',de:'carro moto bici',ops:[op('','Original'),op('metal','Metálica',300),op('fosca','Fosca',500),op('brilho','Com brilho',700),op('perola','Perolada',900),op('noite','Camaleão noite',1600),op('fogo','Camaleão fogo',1600),op('cromada','Cromada',2200),op('ouro','Ouro',3000)]},
 {id:'faixa',nome:'Faixas',de:'carro',ops:[op('','Sem faixa'),op('central','Central',200),op('dupla','Dupla',300),op('lateral','Lateral',300),op('raio','Raio',450),op('xadrez','Xadrez',500)],cor:{preco:60,ini:'branca',l:['branca','preta','vermelha','ouro','azul','rosa','verde']}},
 {id:'rodas',nome:'Rodas',de:'carro',ops:[op('','Original'),op('cinco','Cinco pontas',350),op('palito','Palito',450),op('dupla','Raio duplo',550),op('disco','Fechada',600),op('turbina','Turbina',800),op('tela','Tela',950),op('raiada','Raiada',1200)],cor:{preco:120,ini:'prata',l:['prata','preta','cromo','ouro','vermelha','azul','branca','rosa','verde']}},
 {id:'aros',nome:'Rodas',de:'moto bici',ops:[op('','Original'),op('prata','Prata',150),op('ouro','Dourada',300),op('vermelha','Vermelha',300),op('azul','Azul',300),op('branca','Branca',300),op('rosa','Rosa',300),op('verde','Verde',300),op('cromo','Cromada',500)]},
 {id:'choque',nome:'Para-choque',de:'carro',ops:[op('','Original'),op('lamina','Lâmina',300),op('rua','Encorpado',700),op('corrida','Corrida',1200),op('trilha','Trilha',900)]},
 {id:'saia',nome:'Saias',de:'carro',ops:[op('','Original'),op('fina','Fina',250),op('corrida','Corrida',600),op('estribo','Estribo',450)]},
 {id:'asa',nome:'Aerofólio',de:'carro',ops:[op('','Original'),op('labio','Rabo de pato',300),op('rua','Esportivo',600),op('corrida','Corrida',1100),op('duplo','Duplo',1500)]},
 {id:'escape',nome:'Escapamento',de:'carro moto',ops:[op('','Original'),op('preta','Preto fosco',200),op('dupla','Ponteira dupla',400),op('canhao','Canhão',650),op('titanio','Titânio',1000)]},
 {id:'altura',nome:'Suspensão',de:'carro',ops:[op('','Original'),op('baixa','Rebaixada',400),op('alta','Levantada',600)]},
 {id:'vidro',nome:'Vidros',de:'carro',ops:[op('','Original'),op('preto','Película preta',200),op('azul','Espelho azul',500),op('ouro','Espelho dourado',700),op('rosa','Espelho rosa',500)]},
 {id:'farol',nome:'Faróis',de:'carro',ops:[op('','Original'),op('xenon','Xênon azul',300),op('amarelo','Amarelo',300),op('roxo','Roxo',400),op('verde','Verde',400)]},
 {id:'neon',nome:'Neon',de:'carro moto bici',ops:[op('','Sem neon'),op('azul','Azul',500,{c:'#1f8bff'}),op('rosa','Rosa',500,{c:'#ff3fb4'}),op('verde','Verde',500,{c:'#2dff6a'}),op('roxo','Roxo',500,{c:'#9a3bff'}),op('vermelho','Vermelho',500,{c:'#ff2a1f'}),op('ouro','Dourado',500,{c:'#ffb21f'}),op('branco','Branco',500,{c:'#dfeaff'})]}];
export const amostra=id=>id=='cromo'?'linear-gradient(135deg,#fff 20%,#8b939c 45%,#fff 60%,#6d747c)':id=='prata'?'linear-gradient(135deg,#d6dade,#9aa1a9)':id=='ouro'?'linear-gradient(135deg,#ffe08a,#c98a16 60%,#ffd566)':CR[id][1],corDe=id=>CR[id],catDe=id=>CATS.find(c=>c.id==id);

// ---------- materiais ----------
const MT={},novo=(k,f)=>MT[k]??=(()=>{const m=f();if(reflexoAtual())m.envMap=reflexoAtual();REG.push(m);return m})(),st=o=>new T.MeshStandardMaterial(o);
const escuro=()=>novo('esc',()=>st({color:0x101114,roughness:.42,metalness:.3})),pecas=()=>novo('vc',()=>st({vertexColors:true,roughness:.3,metalness:.55})),cromo=()=>novo('cr',()=>st({color:0xdfe3e7,roughness:.1,metalness:1,side:T.DoubleSide})),
 aroM=c=>novo('aro'+c,()=>st({color:CR[c][1],metalness:c=='preta'||c=='branca'?.45:c=='cromo'?1:.85,roughness:c=='cromo'?.08:.26,envMapIntensity:1.5,side:T.DoubleSide})),luzM=c=>novo('luz'+c,()=>st({color:0xffffff,emissive:c,emissiveIntensity:1.35})),
 queimado=()=>novo('ti',()=>st({vertexColors:true,metalness:1,roughness:.22,side:T.DoubleSide}));

// ---------- medidas da carroceria ----------
const MD={};
function mede(m,id){return MD[id]??=(()=>{const ps=[],a=V(),b=V(),c=V(),v=V();let zmax=-9,zmin=9;
  for(const o of m.corpo.children){if(!/^(pintura|detalhe|preto|cromo|farol)$/.test(o.userData.k||''))continue;const g=o.geometry,p=g.attributes.position,ix=g.index,n=ix?ix.count:p.count;
    for(let i=0;i<n;i+=3){const q=k=>ix?ix.getX(i+k):i+k;a.fromBufferAttribute(p,q(0));b.fromBufferAttribute(p,q(1));c.fromBufferAttribute(p,q(2));const L=Math.max(a.distanceTo(b),b.distanceTo(c),c.distanceTo(a)),d=lim(Math.ceil(L/.05),1,24);
      for(let u=0;u<=d;u++)for(let w=0;w<=d-u;w++){v.copy(a).multiplyScalar(1-(u+w)/d).addScaledVector(b,u/d).addScaledVector(c,w/d);ps.push(Math.abs(v.x),v.y,v.z)}}}
  for(let i=2;i<ps.length;i+=3){zmax=Math.max(zmax,ps[i]);zmin=Math.min(zmin,ps[i])}
  const R=m.rodas.filter(w=>w.x>0).map(w=>w.e.position),zF=Math.max(...R.map(r=>r.z)),zR=Math.min(...R.map(r=>r.z)),r=R[0].y;
  // altura maxima por fatia de comprimento, em tres faixas de largura
  const N=Math.ceil((zmax-zmin)/.05)+1,H=[0,1,2].map(()=>new Float32Array(N));for(let i=0;i<ps.length;i+=3){const k=Math.round((ps[i+2]-zmin)/.05),f=ps[i]<.32?0:ps[i]<.62?1:2;H[f][k]=Math.max(H[f][k],ps[i+1])}
  const alt=(x,z)=>{const h=H[x<.32?0:x<.62?1:2],k=Math.round((z-zmin)/.05);let y=0;for(let j=-1;j<2;j++)y=Math.max(y,h[lim(k+j,0,N-1)]);return y};
  const larg=(y0,y1,z0,z1)=>{let x=0;for(let i=0;i<ps.length;i+=3)if(ps[i+1]>=y0&&ps[i+1]<=y1&&ps[i+2]>=z0&&ps[i+2]<=z1)x=Math.max(x,ps[i]);return x};
  const piso=(z0,z1,x0=0)=>{const l=[];for(let i=0;i<ps.length;i+=3)if(ps[i+2]>=z0&&ps[i+2]<=z1&&ps[i]>=x0)l.push(ps[i+1]);l.sort((a,b)=>a-b);return l[l.length*.01|0]??.2};
  const z1=Math.min(zF+r*1.24,zmax-.24),z0=Math.max(zR-r*1.24,zmin+.24);
  // contorno visto de cima (s=1 frente, -1 traseira) entre duas alturas
  const volta=(s,y0,y1)=>{const zc=s>0?z1:z0,Q=[];for(let i=0;i<ps.length;i+=3)if(ps[i+1]>=y0&&ps[i+1]<=y1&&(ps[i+2]-zc)*s>=-.02)Q.push([ps[i],ps[i+2]*s]);
    let xm=0;for(const q of Q)xm=Math.max(xm,q[0]);Q.push([xm,zc*s]);Q.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    // casca de cima: do meio do carro ate o paralama
    const h=[];let t=-9;for(const q of Q)if(q[0]<.03)t=Math.max(t,q[1]);h.push([0,t]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
    for(const q of Q){if(q[0]<.03)continue;while(h.length>1&&cr(h[h.length-2],h[h.length-1],q)>=0)h.pop();h.push(q)}const e=h[h.length-1];if(e[1]>zc*s+.02)h.push([xm,zc*s]);
    // pontos a cada 5 cm, espelhados
    const d=[];for(let i=0;i<h.length-1;i++){const A=h[i],B=h[i+1],l=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.max(1,Math.round(l/.05));for(let j=0;j<n;j++)d.push([A[0]+(B[0]-A[0])*j/n,A[1]+(B[1]-A[1])*j/n])}d.push(h[h.length-1]);
    for(let k=0;k<3;k++)for(let i=1;i<d.length-1;i++)d[i]=[(d[i-1][0]+d[i][0]*2+d[i+1][0])/4,(d[i-1][1]+d[i][1]*2+d[i+1][1])/4];
    const f=[...d.slice(1).reverse().map(q=>[-q[0],q[1]]),...d];return f.map((q,i)=>{const A=f[Math.max(0,i-1)],B=f[Math.min(f.length-1,i+1)],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;return{x:q[0],z:q[1]*s,nx:-(B[1]-A[1])/l,nz:(B[0]-A[0])/l*s}})};
  return{z0,z1,zmax,zmin,zF,zR,r,alt,larg,piso,volta}})()}

// ---------- ferramentas de desenho ----------
// passa um perfil [para fora, altura] ao longo de um caminho visto de cima
function varre(m,cam,per,cor=0x15161a){const n=per.length,cp=(per.reduce((s,a,i)=>{const b=per[(i+1)%n];return s+a[0]*b[1]-b[0]*a[1]},0)>0?1:-1),c=new T.Color(cor),pt=(q,a)=>V(q.x+q.nx*a[0],a[1],q.z+q.nz*a[0]);
  for(let e=0;e<n;e++){const a=per[e],b=per[(e+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1e-5)continue;const no=(b[1]-a[1])/l*cp,ny=-(b[0]-a[0])/l*cp,k0=m.p.length/3;
    cam.forEach((q,i)=>{for(const w of[a,b]){const p=pt(q,w);m.p.push(p.x,p.y,p.z);m.n.push(q.nx*no,ny,q.nz*no);m.u.push(0,0);m.c.push(c.r,c.g,c.b)}if(i){const k=k0+i*2;tri(m,k-2,k-1,k+1);tri(m,k-2,k+1,k)}})}
  for(const[q,s]of[[cam[0],-1],[cam[cam.length-1],1]]){const d=s<0?[cam[0],cam[1]]:[cam[cam.length-2],cam[cam.length-1]],t=V(d[1].x-d[0].x,0,d[1].z-d[0].z).normalize().multiplyScalar(s),k=m.p.length/3;for(const w of per){const p=pt(q,w);m.p.push(p.x,p.y,p.z);m.n.push(t.x,t.y,t.z);m.u.push(0,0);m.c.push(c.r,c.g,c.b)}for(let i=1;i<n-1;i++)tri(m,k,k+i,k+i+1)}}
const _p=[V(),V(),V()],_n=V(),_u=V();
function tri(m,a,b,c){[a,b,c].forEach((k,i)=>_p[i].set(m.p[k*3],m.p[k*3+1],m.p[k*3+2]));_n.subVectors(_p[1],_p[0]).cross(_u.subVectors(_p[2],_p[0]));if(_n.x*m.n[a*3]+_n.y*m.n[a*3+1]+_n.z*m.n[a*3+2]>=0)m.i.push(a,b,c);else m.i.push(a,c,b)}
const caixa=(m,w,h,d,x,y,z,c=0x15161a,rx=0,ry=0,rz=0)=>m.geo(new T.BoxGeometry(w,h,d),P(x,y,z).multiply(M4().makeRotationFromEuler(new T.Euler(rx,ry,rz))),c);
const cano=(m,a,b,r,c=0x17181c,n=10)=>{const d=b.clone().sub(a),l=d.length();m.geo(new T.CylinderGeometry(r,r,l,n),M4().compose(a.clone().add(b).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1)),c)};
const tubo=(m,ps,r,c=0x17181c)=>m.geo(new T.TubeGeometry(new T.CatmullRomCurve3(ps),ps.length*6,r,10,false),M4(),c);
const so=(cam,a,b)=>cam.filter(q=>Math.abs(q.x)>=a&&Math.abs(q.x)<=b),lados=(cam,a,b)=>[cam.filter(q=>q.x>=a&&q.x<=b),cam.filter(q=>q.x<=-a&&q.x>=-b)].filter(l=>l.length>1);

// ---------- para-choques: a frente e a traseira trocam juntas ----------
const CHOQUE={
  lamina(D,o){for(const s of[1,-1]){const y=o.y[s],c=D.volta(s,y,y+.22);varre(o.esc,c,[[-.03,y+.004],[.07,y-.004],[.078,y+.012],[-.03,y+.05]]);if(s>0)for(const l of lados(c,.3,.34))for(const q of l.slice(0,1))caixa(o.esc,.02,.09,.09,q.x+q.nx*.03,y+.045,q.z+q.nz*.03)}},
  rua(D,o){for(const s of[1,-1]){const y=o.y[s]-.015,c=D.volta(s,y,y+.32);varre(o.pin,c,[[-.04,y],[.05,y],[.068,y+.03],[.062,y+.15],[.03,y+.2],[-.04,y+.215]]);varre(o.esc,c,[[-.04,y-.022],[.088,y-.022],[.094,y-.008],[.05,y+.004],[-.04,y+.004]]);
      if(s>0){varre(o.esc,so(c,0,.36),[[.03,y+.035],[.072,y+.035],[.07,y+.135],[.03,y+.135]]);for(const l of lados(c,.46,.7)){varre(o.esc,l,[[.03,y+.035],[.073,y+.035],[.07,y+.13],[.03,y+.13]]);const q=l[l.length>>1];o.luz.geo(new T.SphereGeometry(.032,12,8),P(q.x+q.nx*.062,y+.082,q.z+q.nz*.062))}
        for(let i=0;i<3;i++)varre(o.cr,so(c,0,.36),[[.06,y+.055+i*.028],[.076,y+.055+i*.028],[.076,y+.062+i*.028],[.06,y+.062+i*.028]],0x8b9097)}
      else{varre(o.esc,so(c,0,.42),[[.03,y+.01],[.076,y+.01],[.07,y+.12],[.03,y+.12]]);for(const q of[-.3,-.1,.1,.3])caixa(o.esc,.014,.12,.14,q,y+.045,D.zmin-.05)}}},
  corrida(D,o){for(const s of[1,-1]){const y=o.y[s]-.02,c=D.volta(s,y,y+.3);varre(o.esc,c,[[-.05,y-.012],[s>0?.15:.06,y-.012],[s>0?.155:.066,y+.002],[-.05,y+.012]]);varre(o.vm,c,[[s>0?.146:.056,y-.013],[s>0?.158:.068,y-.013],[s>0?.158:.068,y+.004],[s>0?.146:.056,y+.004]],0xc3161c);
      if(s>0){varre(o.pin,c,[[-.04,y+.03],[.035,y+.03],[.05,y+.06],[.03,y+.16],[-.04,y+.18]]);varre(o.esc,so(c,0,.5),[[.02,y+.05],[.056,y+.05],[.046,y+.14],[.02,y+.14]]);for(const x of[-.42,.42]){const q=c.reduce((a,b)=>Math.abs(b.x-x)<Math.abs(a.x-x)?b:a);cano(o.cr,V(q.x+q.nx*.13,y,q.z+q.nz*.13),V(q.x+q.nx*.02,y+.2,q.z+q.nz*.02),.007,0xd9dde1,6)}
        const n=c.length;for(const[i,k]of[[3,1],[n-4,-1]])for(let j=0;j<2;j++){const q=c[i],a=Math.atan2(q.nx,q.nz);caixa(o.esc,.13,.008,.24,q.x+q.nx*.06,y+.2+j*.11,q.z+q.nz*.06,0x101114,-.22,a-(k>0?-1.571:1.571)*.0,0)}caixa(o.vm,.04,.012,.09,.5,y+.12,D.volta(1,y,y+.3).find(q=>q.x>.48).z+.07,0xc3161c)}
      else{for(let i=0;i<7;i++){const x=(i-3)*.17;caixa(o.esc,.012,.17,.34,x,y+.075,D.zmin+.06,0x101114,.12)}caixa(o.esc,1.12,.012,.36,0,y+.12,D.zmin+.08,0x101114,.3);o.verm.geo(new T.BoxGeometry(.09,.035,.02),P(0,y+.19,D.zmin-.045))}}},
  trilha(D,o){for(const s of[1,-1]){const y=o.y[s]+.06,c=D.volta(s,y-.04,y+.36),w=s>0?.62:.72,q=x=>c.reduce((a,b)=>Math.abs(b.x-x)<Math.abs(a.x-x)?b:a),pt=(x,h,f)=>{const k=q(x);return V(x,y+h,k.z+s*f)},r=.034;
      tubo(o.cr2,[pt(-w,.02,.03),pt(-w*.6,0,.11),pt(0,0,.12),pt(w*.6,0,.11),pt(w,.02,.03)],r);if(s>0){tubo(o.cr2,[pt(-w*.62,0,.11),pt(-w*.6,.26,.12),pt(-w*.42,.4,.12),pt(0,.42,.12),pt(w*.42,.4,.12),pt(w*.6,.26,.12),pt(w*.62,0,.11)],r);for(const x of[-.2,.2])cano(o.cr2,pt(x,0,.12),pt(x,.41,.12),.024);
        for(const x of[-.33,.33]){const l=pt(x,.21,.13);o.esc.geo(new T.CylinderGeometry(.085,.07,.07,18).rotateX(1.571),P(l.x,l.y,l.z));o.luz.geo(new T.CylinderGeometry(.072,.072,.012,18).rotateX(1.571),P(l.x,l.y,l.z+.037))}varre(o.esc,so(c,0,.5),[[-.02,y-.1],[.03,y-.1],[.1,y-.02],[.08,y-.02],[-.02,y-.06]],0x9aa0a6)}
      else{tubo(o.cr2,[pt(-w,.14,.03),pt(-w*.6,.14,.1),pt(0,.14,.1),pt(w*.6,.14,.1),pt(w,.14,.03)],r);for(const x of[-.3,.3])cano(o.cr2,pt(x,0,.1),pt(x,.14,.1),.022);caixa(o.vm,.05,.09,.05,.5,y-.04,D.zmin-.1);caixa(o.vm,.05,.09,.05,-.5,y-.04,D.zmin-.1)}}}};
const SAIA={
  caminho(D,s,x,a=1.2){const z0=D.zR+D.r*a,z1=D.zF-D.r*a,l=[];for(let i=0;i<=12;i++)l.push({x:s*x,z:z0+(z1-z0)*i/12,nx:s,nz:0});return l},
  fina(D,o){const y=o.ys;for(const s of[1,-1])varre(o.esc,this.caminho(D,s,o.xs),[[-.08,y-.005],[.045,y-.005],[.05,y+.012],[-.02,y+.05],[-.08,y+.05]])},
  corrida(D,o){const y=o.ys-.01;for(const s of[1,-1]){const c=this.caminho(D,s,o.xs);varre(o.pin,c,[[-.08,y+.02],[.05,y+.02],[.06,y+.05],[.012,y+.14],[-.08,y+.14]]);varre(o.esc,c,[[-.08,y-.012],[.1,y-.012],[.105,y+.002],[.05,y+.018],[-.08,y+.018]]);varre(o.vm,c,[[.098,y-.013],[.109,y-.013],[.109,y+.003],[.098,y+.003]],0xc3161c);
      const z=c[0].z;caixa(o.esc,.012,.15,.2,s*(o.xs+.09),y+.06,z+.1,0x101114,-.3)}},
  estribo(D,o){const y=o.ys-.02;for(const s of[1,-1]){const c=this.caminho(D,s,o.xs,1.35),a=c[0].z,b=c[12].z,X=s*(o.xs+.07);tubo(o.cr2,[V(s*(o.xs-.08),y+.02,a),V(X,y,a+.1),V(X,y,(a+b)/2),V(X,y,b-.1),V(s*(o.xs-.08),y+.02,b)],.036);for(const t of[.3,.7])caixa(o.esc,.11,.014,.34,s*(o.xs+.05),y+.037,a+(b-a)*t)}}};
// ---------- aerofolios ----------
function traseira(D){const h=z=>Math.max(D.alt(0,z),D.alt(.5,z),D.alt(.8,z));let top=0;for(let z=D.zmin;z<D.zmax;z+=.05)top=Math.max(top,h(z)*.56);let z=D.zmin+.06;for(let k=0;k<26;k++,z+=.05)if(h(z)>top&&Math.abs(h(z+.22)-h(z))<.12&&h(z)>=h(D.zmin+.02)-.02)break;return{z:Math.max(z,D.zmin+.08),y:h(z)}}
function lamina(m,w,c,y,z,cor,inc=.12){const l=[];for(let i=0;i<=14;i++){const x=(i/14*2-1)*w;l.push({x,z:z-.03*(x/w)**2,nx:0,nz:1})}const p=[];for(const[a,b]of[[0,0],[.06,.024],[.18,.034],[.42,.03],[.75,.014],[1,.002],[1,-.004],[.7,-.002],[.35,.002],[.1,-.008]]){const u=(.5-a)*c,v=b*c*3.4;p.push([u*Math.cos(inc)+v*Math.sin(inc),y-u*Math.sin(inc)+v*Math.cos(inc)])}varre(m,l,p,cor)}
const ASA={
  labio(D,o,t){const l=[],w=Math.min(D.larg(t.y-.3,t.y+.1,t.z-.1,t.z+.15)-.06,.72);for(let i=0;i<=16;i++){const x=(i/16*2-1)*w;l.push({x,z:t.z-.05*(x/w)**2*-1,nx:0,nz:1,y:D.alt(Math.abs(x)*.98,t.z)})}
    const y=t.y;varre(o.pin,l,[[.2,y-.03],[.2,y+.004],[.06,y+.028],[-.05,y+.085],[-.062,y+.08],[-.04,y+.02],[-.02,y-.03]]);varre(o.esc,l,[[-.045,y+.083],[-.066,y+.094],[-.07,y+.086],[-.055,y+.076]])},
  pes(D,o,t,xs,h,c){for(const x of xs){const b=Math.min(D.alt(Math.abs(x),t.z+.05),t.y+.06);caixa(o.esc,.022,h+t.y-b+.05,.13,x,(b+t.y+h)/2-.01,t.z+.03,0x101114,-.15);caixa(o.esc,.07,.012,.2,x,b+.006,t.z+.05)}},
  rua(D,o,t){const w=.68;this.pes(D,o,t,[-.44,.44],.17);lamina(o.pin,w,.27,t.y+.2,t.z-.02,0xffffff);for(const s of[1,-1])caixa(o.esc,.014,.1,.29,s*(w+.006),t.y+.2,t.z-.02,0x101114,.05)},
  corrida(D,o,t){const w=.8;this.pes(D,o,t,[-.4,.4],.33);lamina(o.esc,w,.34,t.y+.37,t.z-.04,0x101114,.16);varre(o.vm,[{x:-w,z:t.z-.21,nx:0,nz:1},{x:w,z:t.z-.21,nx:0,nz:1}],[[0,t.y+.39],[.008,t.y+.39],[.008,t.y+.42],[0,t.y+.42]],0xc3161c);for(const s of[1,-1]){caixa(o.esc,.012,.24,.42,s*(w+.006),t.y+.32,t.z-.05);caixa(o.vm,.014,.03,.42,s*(w+.007),t.y+.425,t.z-.05,0xc3161c)}},
  duplo(D,o,t){const w=.74;this.pes(D,o,t,[-.46,.46],.16);lamina(o.pin,w,.28,t.y+.18,t.z,0xffffff,.1);lamina(o.esc,w,.2,t.y+.34,t.z-.09,0x101114,.24);for(const s of[1,-1])caixa(o.esc,.014,.27,.36,s*(w+.006),t.y+.24,t.z-.04)}};
// ---------- escapamentos ----------
function ponteira(m,x,y,z,r,l,cor,inc=0,dg){const q=[[r*.8,0],[r*.96,l*.12],[r,l*.4],[r,l*.96],[r*.97,l],[r*.88,l*.985],[r*.86,l*.5],[0,l*.45]],g=new T.LatheGeometry(q.map(a=>new T.Vector2(a[0],a[1])),22),k0=m.p.length/3;m.geo(g,P(x,y,z+l*.55).multiply(M4().makeRotationX(-1.571+inc)),cor);
  const n=g.attributes.position.count,c=new T.Color;for(let i=0;i<n;i++){const a=g.attributes.position.getY(i)/l,rr=Math.hypot(g.attributes.position.getX(i),g.attributes.position.getZ(i));let u=null;if(rr<r*.87&&a<.97)u=c.set(0x08080a);else if(dg)u=c.set(a<.3?0xb9b2a4:a<.5?0xc78a2c:a<.75?0x8a3fae:0x2f6fe0);if(u){m.c[(k0+i)*3]=u.r;m.c[(k0+i)*3+1]=u.g;m.c[(k0+i)*3+2]=u.b}}}
const ESCAPE={preta:(m,x,y,z,k)=>ponteira(m,x,y,z,.052*k,.24*k,0x1c1d20),dupla:(m,x,y,z,k)=>{for(const d of[-1,1])ponteira(m,x+d*.052*k,y,z,.045*k,.22*k,0xd8dce0)},canhao:(m,x,y,z,k)=>ponteira(m,x,y+.012,z,.085*k,.32*k,0xe2e6ea,.08),titanio:(m,x,y,z,k)=>ponteira(m,x,y,z,.064*k,.3*k,0xffffff,.05,1)};
// ---------- rodas (raio do pneu = 1) ----------
const extr=(s,x0,x1,b=.012)=>new T.ExtrudeGeometry(s,{depth:x1-x0-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:10}).translate(0,0,x0+b).rotateY(1.5708);
const poli=l=>new T.Shape(l.map(a=>new T.Vector2(a[0],a[1]))),raioP=(la,lb,r0,r1,g=0)=>{const l=[],r=[],n=6;for(let i=0;i<=n;i++){const t=i/n,R=r0+(r1-r0)*t,w=la+(lb-la)*t,a=g*t*t;l.push([Math.cos(a)*-w-Math.sin(a)*R,Math.cos(a)*R-Math.sin(a)*w]);r.unshift([Math.cos(a)*w-Math.sin(a)*R,Math.cos(a)*R+Math.sin(a)*w])}return poli([...l,...r])};
const GR={};
function aroG(tipo,rr,w){return GR[tipo+rr.toFixed(2)+w.toFixed(2)]??=(()=>{const m=new Malha,f=w*.66,gira=(g,n,d=0)=>{for(let i=0;i<n;i++)m.geo(g,M4().makeRotationX(i/n*6.2832+d))};
  m.geo(new T.LatheGeometry([[rr+.02,-w+.02],[rr-.03,-w+.05],[rr-.045,w-.16],[rr-.02,w-.05],[rr+.005,w-.012],[rr+.03,w],[rr+.04,w-.03]].map(a=>new T.Vector2(a[0],a[1])),48).rotateZ(-1.5708),M4());
  const cubo=(r=.15,x=f+.03)=>{m.geo(new T.CylinderGeometry(r*.92,r,.12,26).rotateZ(-1.5708),P(x-.05,0,0));m.geo(new T.CylinderGeometry(r*.42,r*.46,.05,18).rotateZ(-1.5708),P(x+.02,0,0),0x1a1b1f);for(let i=0;i<5;i++){const a=i*1.2566+.3;m.geo(new T.CylinderGeometry(.018,.018,.04,6).rotateZ(-1.5708),P(x+.012,Math.cos(a)*r*.7,Math.sin(a)*r*.7),0x2a2c31)}},R=rr-.02;
  if(tipo=='cinco'){gira(extr(raioP(.1,.15,.08,R),f-.08,f+.02),5);gira(extr(raioP(.018,.05,.2,R*.98),f+.0,f+.035,.006),5);cubo(.17)}
  if(tipo=='palito'){gira(extr(raioP(.026,.03,.1,R),f-.06,f+.02,.008),14);cubo(.14)}
  if(tipo=='dupla'){for(const d of[-.17,.17])gira(extr(raioP(.034,.036,.1,R),f-.07,f+.025,.01),6,d);cubo(.16)}
  if(tipo=='turbina'){gira(extr(raioP(.05,.1,.1,R,.62),f-.05,f+.02,.008),9);cubo(.15)}
  if(tipo=='tela'){for(const g of[.42,-.42])gira(extr(raioP(.021,.021,.12,R,g),f-.045+(g>0?.008:0),f+.015+(g>0?.008:0),.007),12,g>0?0:.05);cubo(.16);m.geo(new T.TorusGeometry(rr*.5,.016,8,48).rotateY(1.5708),P(f,0,0))}
  if(tipo=='raiada'){for(let i=0;i<40;i++){const a=i/40*6.2832,s=i%2?1:-1,e=a+s*.36,x=i%4<2?f+.02:f-.12;cano(m,V(x,Math.cos(a)*.13,Math.sin(a)*.13),V(f-.05,Math.cos(e)*R,Math.sin(e)*R),.0095,0xffffff,6)}m.geo(new T.CylinderGeometry(.1,.15,.24,24).rotateZ(-1.5708),P(f-.03,0,0));m.geo(new T.CylinderGeometry(.045,.07,.08,18).rotateZ(-1.5708),P(f+.12,0,0),0x1a1b1f)}
  if(tipo=='disco'){const s=new T.Shape;s.absarc(0,0,R,0,6.2832);for(let i=0;i<10;i++){const a=i/10*6.2832,h=new T.Path;h.absellipse(Math.cos(a)*R*.72,Math.sin(a)*R*.72,.085,.055,0,6.2832,true,a);s.holes.push(h)}m.geo(extr(s,f-.07,f),M4());cubo(.2,f+.05)}
  const g=m.pronta(null).geometry;return g})()}

export const aroExpo=aroG;
// ---------- pintura ----------
const PINTA={metal:{metalness:.85,roughness:.26,gl:.25},fosca:{metalness:.1,roughness:.82,cc:0},brilho:{metalness:.6,roughness:.24,gl:1},perola:{metalness:.45,roughness:.22,pe:.75},noite:{metalness:.7,roughness:.2,cor:'#4a12a8',c2:'#10d98a',pe:1,gl:.2},fogo:{metalness:.7,roughness:.2,cor:'#b0121c',c2:'#ffc21f',pe:1,gl:.2},cromada:{metalness:1,roughness:.045,cor:'#eef2f5'},ouro:{metalness:1,roughness:.1,cor:'#f0b030'}};
const VID={preto:{color:0x020203,metalness:.1,roughness:.12},azul:{color:0x2f7bff,metalness:.95,roughness:.05},ouro:{color:0xe8a52c,metalness:.95,roughness:.07},rosa:{color:0xff5fae,metalness:.95,roughness:.06}},FAR={xenon:0x4f9bff,amarelo:0xffc21f,roxo:0xa03bff,verde:0x2dff6a},FXT={dupla:1,central:2,lateral:3,xadrez:4,raio:5};
export const corFixa=v=>PINTA[v?.pintura]?.cor;
export function pinta(m,v,cor){if(!v?.pintura&&m.pint.userData.fab)return;const a=PINTA[v?.pintura]||{},p=m.pint,u=p.userData.u;p.color.set(a.cor||cor);if(a.metalness!=null){p.metalness=a.metalness;p.roughness=a.roughness}if(p.clearcoat!=null&&a.cc===0)p.clearcoat=.001;
  if(!u?.pe)return;const h={h:0,s:0,l:0};new T.Color(a.cor||cor).getHSL(h);const c2=a.c2?new T.Color(a.c2):new T.Color().setHSL(h.s<.25?.82:(h.h+.92)%1,h.s<.25?.5:.75,.74);u.pe.value.set(c2.r,c2.g,c2.b,a.pe||0);u.gl.value=a.gl||0}

let NT;const GN={};
// veste o carro com tudo o que foi escolhido na garagem
export function veste(m,id,cl,v,cor){if(!v)return m;pinta(m,v,cor);const fim=[],add=(ma,mt,pai=m.corpo)=>{const o=ma.pronta(mt);if(o){pai.add(o);fim.push(o.geometry)}return o};
  const troca=(k,mt)=>m.vira.traverse(o=>{if(o.isMesh&&k.test(o.userData.k||''))o.material=mt});
  if(v.neon){const c=catDe('neon').ops.find(o=>o.id==v.neon)?.c;if(c){m.ne&&(m.ne.visible=false);NT??=brilho();const mt=new T.MeshBasicMaterial({map:NT,color:new T.Color(c).multiplyScalar(2.1),transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}),k=cl=='carro'?1:.5,n=new T.Mesh(GN.p??=new T.PlaneGeometry(4.1,7).rotateX(-1.571),mt);n.scale.set(k,1,cl=='carro'?1:.6);n.position.y=.036;n.renderOrder=2;m.raiz.add(n);fim.push(mt);m.brilha=n}}
  if(cl!='carro'){if(v.aros)troca(/^aro$/,aroM(v.aros));if(v.escape&&m.esc?.[0]){const o=new Malha,[x,y,z]=m.esc[0];ESCAPE[v.escape]?.(o,x,y,z,.82);add(o,v.escape=='titanio'?queimado():pecas())}return termina()}
  // o supercarro ja vem com aerofolio: sai quando outro e colocado
  if(v.asa&&id=='super'){const q=m.corpo.children.find(c=>c.userData.k=='detalhe');if(q)q.geometry=GN.su??=(()=>{const g=q.geometry.clone(),p=g.attributes.position,x=g.index,l=[];for(let i=0;i<x.count;i+=3){const t=[0,1,2].map(k=>x.getX(i+k));if(!t.every(k=>p.getZ(k)<-1.6&&p.getY(k)>.885))l.push(...t)}g.setIndex(l);return g})()}
  const D=mede(m,id+(v.asa?'a':'')),o={esc:new Malha,pin:new Malha,cr:new Malha,cr2:new Malha,luz:new Malha,verm:new Malha,vm:new Malha};
  o.y={1:Math.max(.12,D.piso(D.z1+.02,D.zmax)),[-1]:Math.max(.12,D.piso(D.zmin,D.z0-.02))};const zc=(D.zF+D.zR)/2;o.ys=Math.max(.13,D.piso(zc-.5,zc+.5,.62));o.xs=D.larg(o.ys-.02,o.ys+.16,zc-.6,zc+.6);
  if(v.choque){CHOQUE[v.choque]?.(D,o);const pl=m.corpo.children.find(q=>q.userData.k=='placa');if(pl&&pl.position.y-.09<o.y[-1]+(v.choque=='rua'?.21:v.choque=='lamina'?.05:.25))pl.position.z=Math.min(pl.position.z,D.zmin-(v.choque=='trilha'?.15:.085))}if(v.saia&&v.saia!='caminho')SAIA[v.saia]?.(D,o);if(v.asa&&v.asa!='pes')ASA[v.asa]?.(D,o,traseira(D));
  add(o.esc,escuro());add(o.pin,m.pint);add(o.cr,pecas());add(o.cr2,novo('tb',()=>st({color:0x1b1c20,roughness:.35,metalness:.7})));add(o.luz,luzM('#fff2cf'));add(o.verm,luzM('#ff1a10'));add(o.vm,novo('vm',()=>st({color:0xc3161c,roughness:.35,metalness:.2})));
  if(v.escape){const e=new Malha,l=m.esc||[[-.62,.24,D.zmin],[.62,.24,D.zmin]],f=v.choque&&v.choque!='trilha'?.06:.02;for(const[x,y,z]of l){const j=Math.abs(x)<.3&&l.length>1;ESCAPE[v.escape]?.(e,x,y+(j?.05:0),Math.min(z,D.zmin+.06)-f,j?.66:1)};add(e,v.escape=='titanio'?queimado():pecas())}
  if(v.rodas){const pn=[];for(const w of m.rodas){let g=null;w.g.traverse(q=>{if(q.userData.k=='pneu')g=q.geometry});const a=w.g.children.find(q=>q.userData.k=='aro');if(!g||!a)continue;if(!g.boundingBox)g.computeBoundingBox();if(!a.geometry.boundingBox)a.geometry.computeBoundingBox();const R=g.boundingBox.max.y,rr=(a.geometry.boundingBox.max.y/R)-.03,lw=Math.min(g.boundingBox.max.x/R,.38),n=new T.Mesh(aroG(v.rodas,rr,lw),aroM(v.rodasC||'prata'));n.scale.setScalar(R);n.castShadow=false;a.visible=false;for(const q of w.g.children)if(q.userData.k=='escura')q.visible=false;w.g.add(n)}}
  else if(v.rodasC)troca(/^aro$/,aroM(v.rodasC));
  if(v.altura){const d=v.altura=='baixa'?-.055:.1;m.corpo.position.y=d}
  if(v.vidro&&VID[v.vidro])troca(/^vidro$/,novo('vd'+v.vidro,()=>st({...VID[v.vidro],envMapIntensity:1.4})));
  if(v.farol&&FAR[v.farol]){const c=FAR[v.farol];troca(/^farol$/,novo('fa'+c,()=>st({color:0xdfe6ea,emissive:c,emissiveIntensity:1.5,roughness:.12,metalness:.3})));troca(/^drl$/,novo('dr'+c,()=>st({color:0xffffff,emissive:c,emissiveIntensity:3})))}
  if(v.faixa&&m.pint.userData.u?.fa){const u=m.pint.userData.u,c=new T.Color(CR[v.faixaC||'branca'][1]);u.fa.value.set(FXT[v.faixa]||0,o.ys+D.r*1.1,D.zR,D.zF);u.fc.value.copy(c)}
  return termina();
  function termina(){const f=m.fim;m.fim=()=>{f();fim.forEach(g=>g.dispose())};return m}}
