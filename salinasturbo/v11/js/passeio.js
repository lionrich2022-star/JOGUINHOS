// Direcao livre: o veiculo aponta para qualquer lado, faz o retorno e volta pela mesma rua
import {lim,mix} from './util.js';
import {ROT,FIM_FLO,larguraFlo,faixaFlo,larguraDir} from './pista.js';
const nova=(m,s)=>m.f.dir!=null&&s>=m.f.dir&&s<m.f.off2+202;
import {naRua,lugar} from './ruas.js';
const PI=Math.PI,vira=a=>{a%=2*PI;return a>PI?a-2*PI:a<-PI?a+2*PI:a};
// ruas que saem para os lados, em cada trecho feito com fotos: [de, ate, lado, quanto entra]
const LADOS=[[396,467,-1,48]],LADOS2=[];
// so os largos ficam abertos; as ruas sao fechadas por cavaletes
const LADOSF=[],LADOSA=[[352,393,1,44]];
// Florips: posicao na avenida, ou null fora dela
const fl=(m,s)=>m.f.flo!=null&&s-m.f.flo<FIM_FLO?s-m.f.flo:null;
const CANT=[[-400,187],[201,283],[377,486],[500,602],[616,690]];
// canteiro do meio e praca da rotatoria
const noCanteiro=(u,x,g)=>Math.abs(x)<1.6+g&&CANT.some(([a,b])=>u>a-g&&u<b+g)||(u-ROT)**2+x*x<(16+g)**2;
// ruas de lado abertas no passeio: onde saem na avenida, direcao (graus), comeco e fim, meia largura (carro, a pe)
const RL=[{s:ROT,t:99,O:33.4,fim:40,wc:2.75,wp:4.6,x:24,per:32,n:'Rua Belo Horizonte',y:.22,hw:3.75,c:.34},{s:702.7,t:-90,O:9.6,fim:52.6,wc:2.35,wp:4.2,x:-6.5,per:9,n:'Rua Ailton Brito',y:.02,hw:3.4,c:.2}];
export const naRL=(m,s,x)=>{const u=fl(m,s);if(u==null)return null;for(const r of RL){if((r.x>0?x<r.x:x>r.x)||Math.abs(u-r.s)>r.per)continue;const c=m.p.em(m.f.flo+r.s,0),h=c.h,cx=c.x,cz=c.z,e=m.p.em(s,x),X=e.x-cx,Z=e.z-cz,t=h+r.t*PI/180,d=X*Math.sin(t)-Z*Math.cos(t)-r.O,l=X*Math.cos(t)+Z*Math.sin(t);if(d>-9&&d<r.fim+4&&Math.abs(l)<7)return{d,l,t,r,h}}return null};
export const inicio=(m,s)=>{const u=fl(m,s);return u==null?3.2:Math.max(3.2,faixaFlo(u))};
function faixa(m,s,lado){const f=m.f;if(!f.real)return 0;for(const[O,L]of[[f.off===null?null:f.off||0,LADOS],[f.off2,LADOS2],[f.flo,LADOSF],[f.av,LADOSA]]){if(O==null)continue;for(const[a,b,q,d]of L)if(q==lado&&s-O>a+1&&s-O<b-1)return d}return 0}
const ciclo=(m,s)=>m.f.real&&s-m.O>132&&s-m.O<654;
// ate onde da para ir de cada lado
export function limite(m,j,s,lado,tipo,sen){const z=m.p.zona(s),carro=tipo=='carro',folga=carro?1+1.2*Math.abs(sen):.35;if(z=='ponte'||z=='serra'||z=='cana')return 7.05-folga;const e=faixa(m,s,lado);if(e)return e-folga;const u=fl(m,s);if(u!=null)return larguraFlo(u)+(Math.abs(u-ROT)<44?carro?5:7:carro?0:2.5)-folga;if(nova(m,s)&&s<m.f.dir+104)return larguraDir(s-m.f.dir)+(carro?0:1.4)-folga;if(!carro&&lado>0&&ciclo(m,s))return 19.6-folga;return(carro?7.15:10.45)-folga}
export function altura(m,s,x){{const r=naRL(m,s,x);if(r&&r.d>-4.6&&(r.r.x>0||r.d>3))return Math.abs(r.l)<r.r.hw?r.r.y:r.r.c}const a=Math.abs(x),z=m.p.zona(s),u=fl(m,s);if(u!=null)return noCanteiro(u,x,0)?.21:a<larguraFlo(u)||naRua(m.f,s,x<0?-1:1)||faixa(m,s,x<0?-1:1)?0:.19;if(a<7.15||z=='ponte'||z=='cana'||z=='serra')return 0;const e=faixa(m,s,x<0?-1:1);if(e==44||naRua(m.f,s,x<0?-1:1))return .02;if(x>0&&ciclo(m,s))return x<9.3?.19:x<11.4?mix(.21,.37,(x-9.3)/2.1):.37;return.19}
const LOCAL=[[-400,'Avenida, chegando ao mercado'],[-356,'Praça do Mercado Municipal'],[-280,'Rua do Mercado'],[-192,'Curva das lojas'],[-105,'Avenida Sebastião Moreira de Oliveira'],[108,'Passarela da Alegria'],[300,'Pátio Salinas'],[392,'Largo do hipermercado'],[470,'Passarela da Alegria'],[660,'Ponte do Rio Salinas']];
const LFLO=[[-400,'Ladeira da Florips Crispim'],[204,'Avenida Florips Crispim'],[262,'Primeira Igreja Batista'],[290,'Rotatória da Praça JK'],[362,'Avenida João Pena Sobrinho'],[640,'Chegando ao Mercado Municipal']],LMER=[[0,'Virando no Mercado Municipal'],[47,'Estacionamento do Mercado'],[112,'Virando para a Rua Frei Rogato'],[165,'Rua Frei Rogato'],[318,'Pracinha do Mercado Municipal'],[352,'Virando para a ponte']],LSG=[[126,'Avenida Antônio Carlos'],[262,'Ladeira do São Geraldo'],[416,'Praça São Geraldo'],[480,'Avenida Antônio Carlos']],LESM=[[776,'Rua Esmeralda']],LAV=[[-52,'Avenida Antônio Carlos'],[4,'Praça do Museu da Cachaça'],[130,'Museu da Cachaça'],[352,'Largo do Museu da Cachaça'],[394,'Avenida Antônio Carlos'],[596,'Mercearia São Geraldo'],[616,'Avenida Antônio Carlos'],[710,'Marcenaria Progresso'],[742,'Avenida Antônio Carlos'],[884,'Mercearia do Silo'],[912,'Praça e Auto Posto Salinas'],[988,'Avenida Antônio Carlos'],[1146,'Saída para a BR-251']];
const ZN={praca:'Praça da Igreja Matriz',feira:'Feira',jardim:'Jardim',cana:'Estrada dos canaviais',serra:'Serra do Sertão',ponte:'Ponte do Rio Salinas',mercado:'Mercado Municipal',onibus:'Rua dos ônibus',pracinha:'Pracinha dos arcos',bloquete:'Rua de bloquete'};
export function onde(m,s,x=0){{const r=naRL(m,s,x);if(r?.d>-1)return r.r.n}if(nova(m,s))return s<m.f.dir+46?'Fundo do Mercado Municipal':s<m.f.off2+150?'Avenida João Pena Sobrinho, ao lado do Mercado':'Esquina da Ciclo Dias';const nr=lugar(m,s);if(nr)return nr;const z=m.p.zona(s);if(ZN[z])return ZN[z];for(const[O,L]of[[fl(m,s)==null?null:m.f.flo,LFLO],[m.f.mer!=null&&s>=m.f.mer&&s<m.f.mer+382?m.f.mer:null,LMER],[m.f.sg!=null&&s>=m.f.sg&&(m.f.av==null||s<m.f.av)?m.f.sg:null,LSG],[m.f.mer!=null&&m.f.sg==null&&s>=m.f.off+776?m.f.off:null,LESM],[m.f.av!=null&&s>=m.f.av-52?m.f.av:null,LAV]])if(O!=null){let n='';for(const[a,t]of L)if(s-O>=a)n=t;return n}if(m.f.real){const v=s-m.O;if(v<692&&(m.f.off2!=null?v>-420:v>-45)){let n='';for(const[a,t]of LOCAL)if(v>=a)n=t;return n}}return'Salinas, Minas Gerais'}
export function dirige(m,j,te,dt,bate){const c=j.vc,p=m.p,e=p.em(j.s,j.x);
  // acelera, freia, da re
  if(te.f)j.v=j.v>.05?Math.max(0,j.v-c.frear*dt):(j.par=(j.par||0)+dt)>.18?Math.max(c.re,j.v-c.ace*.7*dt):0;else{j.par=0;if(te.n)j.v=j.v<0?Math.min(0,j.v+c.frear*dt):Math.min(c.vel,j.v+c.ace*(1.08-j.v/c.vel)*dt);else j.v=j.v>0?Math.max(0,j.v-(1+c.ace*.35)*dt):Math.min(0,j.v+c.frear*.6*dt)}
  // guidao: quanto mais rapido, menos vira
  const al=te.d-te.e,v=j.v,av=Math.abs(v);j.dir=mix(j.dir||0,al,1-Math.exp(-dt*(al?4.5:8)));const mx=Math.min(c.vira,Math.atan(c.lat*c.eixo/Math.max(av*av,.01)));let w=v*Math.tan(j.dir*mx)/c.eixo;if(c.gira&&av<1.6)w=mix(j.dir*c.gira*(v<-.05?-1:1),w,av/1.6);
  const k=p.val(p.k,j.s),co=Math.cos(j.yaw),se=Math.sin(j.yaw),ds=v*co/Math.max(.35,1-k*j.x);
  // solto, ele acompanha a rua
  const uf=fl(m,j.s);if(av>1&&Math.abs(j.x)<(uf==null?9.5:larguraFlo(uf)+4)){const ida=Math.abs(j.yaw)<PI/2,gi=uf!=null&&Math.abs(uf-ROT)<54?Math.atan((faixaFlo(uf+1)-faixaFlo(uf-1))/2)*(j.x<0?-1:1):0;const d=vira((ida?gi:PI-gi)-j.yaw);if(Math.abs(d)<.7)w+=al?k*ds*.6:d*Math.min(1.6,av*.16)+k*ds}
  j.w0=mix(j.w0||0,w,1-Math.exp(-dt*10));j.yaw=vira(j.yaw+w*dt-k*ds*dt);let ns=j.s+ds*dt,nx=j.x+v*se*dt,tranco=0;
  // beiradas
  const S=Math.sin(j.yaw),cabe=(s,x)=>{const q=x<0?-1:1,u=fl(m,s);if(u!=null&&c.id=='carro'&&noCanteiro(u,x,.95))return false;return Math.abs(x)<=limite(m,j,s,q,c.id,S)};
  const rl=naRL(m,ns,nx);let dentro=false;
  if(rl&&!cabe(ns,nx)){const W=c.id=='carro'?rl.r.wc:rl.r.wp,F=rl.r.fim-(c.id=='carro'?2.4:1.2),dl=lim(rl.l,-W,W)-rl.l,dd=Math.min(rl.d,F)-rl.d;if(Math.abs(dl)<.9){dentro=true;if(dl||dd){const ca=Math.cos(rl.h),sa=Math.sin(rl.h),X=dl*Math.cos(rl.t)+dd*Math.sin(rl.t),Z=dl*Math.sin(rl.t)-dd*Math.cos(rl.t);nx+=X*ca+Z*sa;ns+=X*sa-Z*ca;tranco=dd?av*.8:Math.abs(Math.sin(e.h+j.yaw-rl.t))*av}}}
  if(!dentro&&!cabe(ns,nx)){if(Math.abs(nx)>Math.abs(j.x)&&cabe(ns,j.x)){tranco=Math.abs(v*se);nx=j.x}else if(cabe(j.s,nx)){tranco=Math.abs(v*co);ns=j.s}else{const q=nx<0?-1:1,L=limite(m,j,ns,q,c.id,S);if(Math.abs(nx)<L+1.6){nx=q*Math.max(L,Math.abs(nx)-3*dt);tranco=Math.abs(v*se)*.4}else{ns=j.s;nx=j.x;tranco=av}}}
  const a=-78,b=p.comp+90;if(ns<a||ns>b){ns=lim(ns,a,b);tranco=Math.max(tranco,av*Math.abs(co));if(!(j.avF>0)){j.avF=4;bate('fim')}}j.avF=Math.max(0,(j.avF||0)-dt);
  // carros parados, postes, arvores, gente
  const t=p.em(ns,nx),H=t.h+j.yaw,fx=Math.sin(H),fz=-Math.cos(H);let px=0,pz=0;
  for(const q of m.ped){if(!q.obs||q.b<ns-12||q.a>ns+12)continue;for(const[ox,oz,r]of q.obs)for(const d of c.r[1]){const X=t.x+fx*d+px-ox,Z=t.z+fz*d+pz-oz,R=r+c.r[0],g=X*X+Z*Z;if(g<R*R&&g>1e-4){const l=Math.sqrt(g),i=(R-l)/l;px+=X*i;pz+=Z*i;const con=-(X*fx+Z*fz)/l*Math.sign(v||1);if(con>.2)tranco=Math.max(tranco,av*con)}}}
  if(px||pz){const ch=Math.cos(t.h),sh=Math.sin(t.h),n=Math.hypot(px,pz),l=n>.4?.4/n:1;const x2=nx+(px*ch+pz*sh)*l,s2=ns+(px*sh-pz*ch)*l;if(cabe(s2,x2)||dentro){nx=x2;ns=s2}else{ns=j.s;nx=j.x}}
  if(tranco>.4){if(tranco>2.2&&!(j.inv>0)){j.inv=.5;bate('bate',tranco)}j.v*=Math.max(0,1-Math.min(1,tranco/(av+.1))*(tranco>2?.75:.22*60*dt))}
  j.inv=Math.max(0,(j.inv||0)-dt);j.s=ns;j.x=nx;j.alt=mix(j.alt||0,altura(m,ns,nx),1-Math.exp(-dt*14));
  j.est=j.dir*Math.min(1,.35+3/(av+1));const inc=Math.atan(v*j.w0/9.8);j.rol=mix(j.rol,c.id=='carro'?-inc*.1:inc*.9,1-Math.exp(-dt*7));j.arf=c.id=='carro'?mix(j.arf,te.f&&v>1?.025:te.n&&v<c.vel*.7?-.018:0,.08):0}
// camera atras do veiculo, sem atravessar parede
export function olha(m,j,cam,dt,ja,T){const c=j.vc,p=m.p;const alvo=j.yaw;j.cy=ja||j.cy==null?alvo:j.cy+vira(alvo-j.cy)*(1-Math.exp(-dt*(2.6+Math.abs(j.v)*.12)));j.cy=vira(j.cy);const e=p.em(j.s,j.x),H=e.h+j.cy,sn=Math.sin(j.cy);let d=c.dc+Math.abs(j.v)*.07;
  const W=q=>{const f=faixa(m,j.s,q),uf=fl(m,j.s);{const r=naRL(m,j.s,j.x);if(r&&r.r.x*q>0)return 1e3}if(uf!=null&&!(f&&Math.abs(j.x)>12))return larguraFlo(uf)+(Math.abs(uf-ROT)<44?7:2.4);return f&&Math.abs(j.x)>7?f+3:q>0&&ciclo(m,j.s)?23:m.p.zona(j.s)=='cana'?14:10.35};const l=j.x-d*sn;if(l>W(1))d=Math.max(1.7,(j.x-W(1))/sn);else if(l<-W(-1))d=Math.max(1.7,(j.x+W(-1))/sn);j.dcam=ja?d:mix(j.dcam||d,d,1-Math.exp(-dt*(d<(j.dcam||d)?14:3)));d=j.dcam;
  const y=e.y+(j.alt||0),al=c.hc+Math.max(0,c.dc-d)*.28;cam.position.set(e.x-Math.sin(H)*d,y+al,e.z+Math.cos(H)*d);cam.lookAt(e.x+Math.sin(H)*(2.4+Math.min(d,5)),y+(c.id=='carro'?1:1.15),e.z-Math.cos(H)*(2.4+Math.min(d,5)));return Math.cos(j.cy)}
