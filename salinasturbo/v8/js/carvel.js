// Carvel Veiculos: loja de carros na esquina da Florips Crispim com a Rua Ver. Corinto, feita pelas fotos 100029, 100030 e 100031
import * as T from '../lib/three.js';
import {Malha,sorteador,ruido} from './util.js';
import {tela,tex} from './texturas.js';
import {pegaKit} from './mundo.js';
const S0=477,H=10.4,L=15.1,FD=33,Y0=.42,YF=2.55,YG=3.45,YV=5.3,YT=7.6,MO=4.16,UP=new T.Vector3(0,1,0);
const CZ=0x46443f,PE=0x64625e;let mV=null,mL=null;
// letreiros: faixa das marcas (em cima) e totem (embaixo). Tudo com o mesmo cinza da faixa no fundo
const TB=[-10.62,2.12],TT=[2.02,4.6];// trechos da faixa e do totem, em metros
// amostras de cor lisa no pe do desenho (pintura sem grao): faixa, lateral cinza, parede de dentro, teto, vermelho escuro
const AM=['#46443f','#84827e','#d3d0c8','#33322f','#7a2a2f','#9b9c9e'],TW=2048,TA=1024,pc=i=>{const u=(40+i*80)/TW,v=1-994/TA;return[u-.003,v-.004,u+.003,v+.004]};
function letras(){const[c,g]=tela(TW,TA),F='"Saira Condensed",sans-serif',cz=AM[0],r=sorteador(17);g.fillStyle=cz;g.fillRect(0,0,TW,640);const e=TW/(TB[1]-TB[0]),X=a=>(a-TB[0])*e,h=(YG-YF)*e;g.textAlign='center';g.textBaseline='middle';
  const t=(s,x,y,m,f,k)=>{g.font=f;g.fillStyle=k;g.fillText(s,x,y,m)};
  // chapas vermelhas, desbotadas e com emendas finas
  {const y0=640,hh=320,n=17,w=TW/n;for(let i=0;i<n;i++){const v=.93+r()*.13;g.fillStyle=`rgb(${157*v|0},${49*v|0},${53*v|0})`;g.fillRect(i*w,y0,w+1,hh);const k=g.createLinearGradient(0,y0,0,y0+hh);k.addColorStop(0,'rgba(214,120,112,.16)');k.addColorStop(.45,'rgba(214,120,112,0)');k.addColorStop(1,'rgba(70,10,16,.14)');g.fillStyle=k;g.fillRect(i*w,y0,w+1,hh)}
    for(let i=0;i<420;i++){const x=r()*TW,q=40+r()*250;g.fillStyle=r()<.55?'rgba(222,140,130,.05)':'rgba(66,8,14,.05)';g.fillRect(x,y0+r()*(hh-q),1+r()*7,q)}
    for(let i=1;i<n;i++){g.fillStyle='rgba(60,8,12,.62)';g.fillRect(i*w-1,y0,2,hh);g.fillStyle='rgba(230,150,142,.25)';g.fillRect(i*w+1.5,y0,1.5,hh)}}
  AM.forEach((k,i)=>{g.fillStyle=k;g.fillRect(i*80,964,80,60)});
  // [nome, meio, largura maxima, letra]: lugares medidos na foto
  for(const[n,a,w,f]of[['Ford',-10.12,.68,'italic 700 60px Georgia,serif'],['Jeep',-9.24,.68,'800 58px Arial,sans-serif'],['Volkswagen',-8.4,.76,'700 54px Arial,sans-serif'],['FIAT',-7.65,.48,'800 48px Arial,sans-serif'],['HYUNDAI',-6.93,.68,'800 52px Arial,sans-serif'],['TOYOTA',-6.14,.66,'700 52px Arial,sans-serif'],['RENAULT',-5.4,.6,'700 50px Arial,sans-serif'],['CHEVROLET',-4.52,.86,'800 52px Arial,sans-serif']])t(n,X(a),h*.53,w*e,f,'#f4f4f2');
  g.font='800 62px Arial,sans-serif';g.lineJoin='round';g.lineWidth=7;g.strokeStyle='#f4f4f4';g.strokeText('MULTIMARCAS',X(-2.72),h*.53,2.2*e);t('MULTIMARCAS',X(-2.72),h*.53,2.2*e,'800 62px Arial,sans-serif','#b82a33');
  // totem: 1,3 m de largura por 1,02 m de altura
  g.save();g.translate(330,440);t('Carvel',4,-38,560,'800 176px Arial,sans-serif','rgba(0,0,0,.45)');t('Carvel',0,-44,560,'800 176px Arial,sans-serif','#f6f6f6');t('VEÍCULOS',0,78,400,'800 84px Arial,sans-serif','#cf2430');g.restore();
  // simbolo redondo simples, com o V vazado
  g.save();g.translate(860,440);g.fillStyle=cz;g.fillRect(-190,-190,380,380);g.strokeStyle='#c8202c';g.lineWidth=54;g.beginPath();g.arc(0,0,135,0,7);g.stroke();g.lineWidth=50;g.lineJoin='miter';g.beginPath();g.moveTo(-104,-92);g.lineTo(0,48);g.lineTo(104,-92);g.moveTo(0,30);g.lineTo(0,130);g.stroke();g.restore();
  // plaquinha da lixeira
  g.save();g.translate(1300,440);g.fillStyle='#e9ecea';g.fillRect(-190,-150,380,300);g.fillStyle='#1d5c9c';g.fillRect(-190,70,380,80);t('PREFEITURA',0,-86,340,`700 60px ${F}`,'#1d5c9c');t('SALINAS',0,-8,340,`800 92px ${F}`,'#1d5c9c');t('SECRETARIA DE OBRAS',0,112,350,`700 52px ${F}`,'#fff');g.restore();
  // placa branca da quina
  g.save();g.translate(1700,470);g.fillStyle='#f3f4f3';g.fillRect(-85,-165,170,330);g.strokeStyle='#c8202c';g.lineWidth=13;g.beginPath();g.arc(0,-28,36,0,7);g.stroke();g.lineWidth=12;g.beginPath();g.moveTo(-28,-52);g.lineTo(0,-16);g.lineTo(28,-52);g.moveTo(0,-20);g.lineTo(0,6);g.stroke();t('Carvel',0,46,140,'800 48px Arial,sans-serif','#c8202c');t('veículos',0,82,120,'700 24px Arial,sans-serif','#55585c');g.restore();return tex(c,{rep:false,an:16})}
// vidro: transparente, com ceu, nuvens e telhados refletidos na parte de cima
function reflexo(){const[c,g]=tela(1024,512),R=sorteador(31),Y=y=>512*(1-y/YV);g.fillStyle='rgba(16,24,30,.26)';g.fillRect(0,0,1024,512);
  const k=g.createLinearGradient(0,0,0,Y(YG));k.addColorStop(0,'rgba(40,52,66,.42)');k.addColorStop(1,'rgba(18,24,30,.4)');g.fillStyle=k;g.fillRect(0,0,1024,Y(YG));
  // nuvens refletidas nos panos de cima
  {const H2=Math.floor(Y(YG)),d=g.getImageData(0,0,1024,H2),q=d.data;for(let y=0;y<H2;y++)for(let x=0;x<1024;x++){const u=x/170,w=y/62,n=ruido(u,w)*.5+ruido(u*2.1+7,w*2.1)*.27+ruido(u*4.3,w*4.3+3)*.15+ruido(u*9,w*9)*.08,s=Math.min(1,Math.max(0,(n-.4)/.36)),i=(y*1024+x)*4,k=s*s*(3-2*s);q[i]+=k*120;q[i+1]+=k*125;q[i+2]+=k*131;q[i+3]+=k*4}g.putImageData(d,0,0)}
  g.fillStyle='rgba(10,13,16,.42)';for(let x=0;x<700;){const w=36+R()*70,h=18+R()*46;g.fillRect(x,Y(YG)-h,w,h);x+=w+R()*26}
  g.fillStyle='rgba(12,18,14,.4)';for(let i=0;i<40;i++){g.beginPath();g.arc([150,400,640][i%3]+(R()-.5)*70,Y(YG)-20-R()*46,9+R()*14,0,7);g.fill()}
  g.lineWidth=5;g.strokeStyle='rgba(214,228,240,.07)';for(let i=0;i<9;i++){const x=i*125+R()*40;g.beginPath();g.moveTo(x,512);g.lineTo(x+130,Y(YG));g.stroke()}return tex(c,{rep:false})}
const mats=()=>{mL??=(()=>{const m=letras();return new T.MeshStandardMaterial({map:m,emissiveMap:m,emissive:0xffffff,emissiveIntensity:.1,roughness:.85})})();
  mV??=new T.MeshStandardMaterial({map:reflexo(),transparent:true,depthWrite:false,roughness:.05,metalness:.1,envMapIntensity:1.1,side:T.DoubleSide})};
export function carvel(w0,B,I){mats();const f=w0.quadro(S0),alto=w0.det>1,medio=w0.det>0,r=sorteador(4770),N=f.R.clone(),F=f.F.clone(),LT=new Malha,VD=new Malha,P=(l,y,a)=>f.pt(-l,y,a);
  // caixa entre distancias l, alturas y e posicoes a (l positivo = para dentro da loja)
  const bx=(m,l0,l1,y0,y1,a0,a1,c)=>m.geo(new T.BoxGeometry(l1-l0,y1-y0,a1-a0),f.m(-(l0+l1)/2,(y0+y1)/2,(a0+a1)/2),c);
  const bl=(l0,l1,y0,y1,a0,a1,i)=>{const g=new T.BoxGeometry(l1-l0,y1-y0,a1-a0),u=g.attributes.uv,q=pc(i);for(let k=0;k<u.count;k++)u.setXY(k,(q[0]+q[2])/2,(q[1]+q[3])/2);LT.geo(g,f.m(-(l0+l1)/2,(y0+y1)/2,(a0+a1)/2))};// caixa com a tinta lisa do desenho
  const fr=(m,l,y0,y1,a0,a1,c,uv)=>m.quad(P(l,y0,a0),P(l,y0,a1),P(l,y1,a1),P(l,y1,a0),N,uv,c);// de frente para a avenida
  const la=(m,a,y0,y1,l0,l1,c,uv)=>m.quad(P(l0,y0,a),P(l1,y0,a),P(l1,y1,a),P(l0,y1,a),F,uv,c);// de frente para a rua lateral
  const cal=a=>w0.quadro(S0+a).P.y-f.P.y+.24,G=L+.2,AB=[-1.1,1.4];// altura da calcada, plano do vidro e abertura
  // ---- rodape que acompanha a ladeira ----
  for(let a=-H;a<H-.01;a+=1.6){const e=Math.min(a+1.6,H),t=Math.max(Y0,cal(a)+.04);bx(B.par,L-.06,L+.34,-1.5,t,a,e,PE)}
  bx(B.par,L+.3,FD,-1.9,Y0-.01,H-.36,H+.04,PE);bx(B.par,L+.3,FD,-1.7,Y0-.02,-H,-H+.3,0xd9d6ce);bx(B.reb,FD-.3,FD,-1.7,Y0,-H,H,0x9a9287);
  B.reb.quad(P(L-1.3,cal(.2)+.01,AB[0]),P(L-1.3,cal(.2)+.01,AB[1]),P(L-.05,Y0+.01,AB[1]),P(L-.05,Y0+.01,AB[0]),UP,[0,0,.5,.3],0xb9b6ae);
  for(const a of AB)B.reb.quad(P(L-1.3,cal(.2)-.1,a),P(L-.05,cal(.2)-.1,a),P(L-.05,Y0+.01,a),P(L-1.3,cal(.2)+.01,a),F.clone().multiplyScalar(a<0?-1:1),[0,0,.4,.1],0xaaa79f);
  // passeio e meio-fio da rua lateral
  bx(B.reb,L-.06,FD+.4,-1.2,-.37,H,H+.95,0xb5b1a8);bx(B.reb,12.2,L-.06,-1.2,-.36,H+.5,H+.95,0xc9c4b9);
  // ---- estrutura: 5 modulos de 3 panos, como na foto ----
  for(let i=0;i<=5;i++){const a=Math.min(Math.max(-H+i*MO,-H+.15),H-.15);bl(L+.02,L+.34,Y0-.05,YV,a-.14,a+.14,5)}
  const NL=4,ML=(FD-L-.3)/NL;for(let i=1;i<=NL;i++){const l=L+.2+i*ML;bl(l-.14,l+.14,Y0-.05,YV,H-.32,H,5)}
  const garra=(l,y,a)=>{if(!alto)return;for(const s of[-1,1])B.metal.geo(new T.BoxGeometry(.02,.022,.17),f.m(-l,y,a).multiply(new T.Matrix4().makeRotationX(s*.6)),0xd6dadd)};
  for(let i=0;i<5;i++)for(let j=1;j<3;j++){const a=-H+i*MO+j*MO/3,tot=i==3&&j==1;bl(L+.1,L+.3,i<3?YG:tot?3:Y0,YV,a-.05,a+.05,5);if(i<3&&!(a>AB[0]+.05&&a<AB[1]-.05))bl(L+.1,L+.3,Y0,YF,a-.045,a+.045,5);garra(L+.05,4.12,a);if(i>3)garra(L+.05,1.95,a)}
  for(let i=0;i<NL;i++)for(let j=1;j<3;j++){const l=L+.2+(i+j/3)*ML;bl(l-.05,l+.05,Y0,YV,H-.28,H-.08,5);if(alto)for(const s of[-1,1])B.metal.geo(new T.BoxGeometry(.17,.022,.02),f.m(-l,4.12,H-.03).multiply(new T.Matrix4().makeRotationZ(s*.6)),0xd6dadd)}
  for(const a of AB)bl(L+.08,L+.28,Y0,YF,a-.05,a+.05,5);bl(L+.1,L+.3,Y0,Y0+.06,-H,AB[0],5);bl(L+.1,L+.3,Y0,Y0+.06,AB[1],H,5);bl(L+.3,FD,Y0,Y0+.06,H-.28,H-.08,5);
  if(medio){for(const[y,a0,a1]of[[4.12,-H,H],[1.95,2.1+MO,H]])bx(B.liso,G-.012,G+.012,y-.008,y+.008,a0,a1,0x9fb0ba);bx(B.liso,L+.3,FD,4.11,4.128,H-.2,H-.17,0x9fb0ba)}
  // ---- vidros ----
  const vf=(a0,a1,y0,y1)=>fr(VD,G,y0,y1,a0,a1,0xffffff,[(a0+H)/(2*H),y0/YV,(a1+H)/(2*H),y1/YV]);
  vf(-H,2.08,YG,YV);vf(-H,AB[0],Y0,YF);vf(AB[1],2.08,Y0,YF);vf(2.08,H,Y0,YV);la(VD,H-.18,Y0,YV,G,FD-.2,0xffffff,[.72,Y0/YV,1,1]);
  // folhas da porta de vidro, abertas para dentro
  for(const[a,s]of[[AB[0]+.06,1],[AB[1]-.06,-1]]){la(VD,a,Y0+.03,YF-.05,G+.1,G+1.15,0xffffff,[.75,.05,.8,.5]);bx(B.metal,G+.95,G+1.02,Y0+.75,Y0+1.35,a+s*.03,a+s*.07,0xd6dadd)}
  // ---- caixa vermelha: chapas soltas sobre fundo escuro ----
  bx(B.liso,L-.02,L+.45,YV,YT-.04,-H-.02,H-.02,0x4e1015);fr(LT,L-.06,YV-.02,YT,-H-.05,H+.05,0xffffff,[0,1-960/TA,1,1-640/TA]);
  bx(B.liso,L-.06,L+.45,YT-.02,YT+.02,-H-.05,H+.05,0x8f3339);bx(B.liso,L-.05,L+.45,YV-.03,YV,-H-.04,H+.04,0x6d2227);bx(B.liso,L-.05,L+.45,YV,YT,-H-.05,-H,0x8a2f35);
  // lateral cinza da esquina, laje, platibanda do fundo e do vizinho
  bx(B.liso,L-.05,FD,YV-.02,YT,H-.3,H+.03,0x8a2f35);la(LT,H+.032,YV-.02,YT,L-.05,FD,0xffffff,[0,1-960/TA,.86,1-640/TA]);if(medio)for(let l=L+1.6;l<FD;l+=1.62)0;
  bx(B.par,L+.4,FD,Y0-.4,YT,-H-.02,-H+.2,0xe4e2dc);bx(B.par,FD-.2,FD,Y0-.4,YT,-H,H,0xe9e8e4);B.reb.quad(P(L+.4,6.9,-H),P(L+.4,6.9,H),P(FD,6.9,H),P(FD,6.9,-H),UP,[0,0,3,3],0x8f9294);
  // refletores nas hastes
  const ref=(p,d,U)=>{const q=p.clone().addScaledVector(d,1.15).add(new T.Vector3(0,.62,0)),m=p.clone().add(q).multiplyScalar(.5),v=q.clone().sub(p),h=v.length(),Q=new T.Quaternion().setFromUnitVectors(UP,v.normalize());
    B.liso.geo(new T.CylinderGeometry(.022,.026,h,5),new T.Matrix4().compose(m,Q,new T.Vector3(1,1,1)),0x4a4d50);const b=new T.Matrix4().makeBasis(U,UP,d).multiply(new T.Matrix4().makeRotationX(.5)).setPosition(q);B.liso.geo(new T.BoxGeometry(.42,.09,.26),b,0x33363a);B.liso.geo(new T.BoxGeometry(.36,.02,.2),b.clone().multiply(new T.Matrix4().makeTranslation(0,-.056,0)),0xe6e9ea)};
  const Um=F.clone().negate();for(const a of[-7.45,-5.05,-.95,1.7,7.1])ref(P(L,YT,a),N,Um);ref(P(L+2.6,YT,H),F,N);
  // ---- faixa das marcas e totem ----
  const LF=L-.14;bx(B.liso,LF+.01,L+.34,YF,YG,TB[0],TB[1],CZ);fr(LT,LF,YF,YG,TB[0],TB[1],0xffffff,[0,1-((YG-YF)*2048/(TB[1]-TB[0]))/TA,1,1]);
  {const l0=L-.16,l1=L+.36,A=[2.02,-.45],D=[4.6,-.45],E=[2.98,YG],C=[2.02,YG],q=(l,n)=>LT.quad(P(l,A[1],A[0]),P(l,D[1],D[0]),P(l,E[1],E[0]),P(l,C[1],C[0]),n,pc(0));q(l0,N);q(l1,N.clone().negate());
    const nd=F.clone().multiplyScalar(YG-D[1]).addScaledVector(UP,D[0]-E[0]).normalize();LT.quad(P(l0,D[1],D[0]),P(l1,D[1],D[0]),P(l1,E[1],E[0]),P(l0,E[1],E[0]),nd,pc(0));B.liso.quad(P(l1,A[1],A[0]),P(l0,A[1],A[0]),P(l0,C[1],C[0]),P(l1,C[1],C[0]),F.clone().negate(),undefined,CZ);B.liso.quad(P(l0,YG,A[0]),P(l0,YG,E[0]),P(l1,YG,E[0]),P(l1,YG,A[0]),UP,undefined,CZ);
    const u=(x,y,w,h)=>[(x-w)/2048,1-(y+h)/TA,(x+w)/2048,1-(y-h)/TA];fr(LT,l0-.003,1.36,2.02,2.2,3.42,0xffffff,u(330,440,290,155));
    const c=[2.8,2.52],R=.36;B.liso.geo(new T.CylinderGeometry(R,R,.07,alto?32:18).rotateZ(Math.PI/2),f.m(-l0+.03,c[1],c[0]),0xa51a25);const g=new T.CircleGeometry(R,alto?32:18),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,(860+(uv.getX(i)-.5)*320)/2048,1-(440-(uv.getY(i)-.5)*320)/TA);LT.geo(g,new T.Matrix4().makeBasis(F,UP,N).setPosition(P(l0-.068,c[1],c[0])))}
  // placa branca estreita, saindo da esquina no alto
  bx(B.liso,L+.05,L+1.45,3.35,6.1,H+.12,H+.4,0xf3f4f3);la(LT,H+.402,3.36,6.09,L+.05,L+1.45,0xffffff,[1616/2048,1-634/TA,1784/2048,1-306/TA]);bx(B.liso,L+.03,L+1.47,3.3,3.36,H+.1,H+.42,0x9a9ea2);for(const y of[4,5.5])bx(B.liso,L+.5,L+.6,y,y+.06,H-.05,H+.14,0x5b5f63);
  // ---- por dentro ----
  const pz=alto?8:4;for(let i=0;i<pz;i++)for(let j=0;j<pz;j++){const a=-H+.2+i*(2*H-.4)/pz,e=a+(2*H-.4)/pz,l=L+.3+j*(FD-L-.5)/pz,m=l+(FD-L-.5)/pz;B.liso.quad(P(l,Y0,a),P(l,Y0,e),P(m,Y0,e),P(m,Y0,a),UP,undefined,(i+j)%2?0xd6d7d3:0xcdcecb)}
  fr(LT,FD-.22,Y0,YV,-H,H,0xffffff,pc(2));LT.quad(P(L+.3,Y0,-H+.22),P(FD,Y0,-H+.22),P(FD,YV,-H+.22),P(L+.3,YV,-H+.22),F,pc(2));
  LT.quad(P(L+.3,YV-.02,-H),P(L+.3,YV-.02,H),P(FD,YV-.02,H),P(FD,YV-.02,-H),UP.clone().negate(),pc(3));
  for(const l of[21.4,27.6])for(const a of[-6.24,-2.08,2.08,6.24])if(l<25||a>-3)bx(B.liso,l-.13,l+.13,Y0,YV,a-.13,a+.13,0xc9cccd);
  if(medio){for(const l of[18.5,24.5,30])for(const a of[-7.5,-2.5,2.5,7.5])bx(B.liso,l-.12,l+.12,YV-.1,YV-.03,a-.9,a+.9,0xffffff);for(const l of[21.4,27.6])bx(B.liso,l-.1,l+.1,YV-.4,YV-.02,-H+.2,H-.3,0x3d4044)}
  // mezanino e escada no fundo, a esquerda
  const ym=Y0+2.7;bx(B.liso,28.8,FD-.22,ym-.22,ym,-H+.2,-3.4,0x4a4d52);fr(B.liso,FD-.24,Y0,Y0+2.1,-5,-4.1,0x5a4a3e);fr(B.liso,FD-.24,Y0+.9,Y0+2,-8.6,-6.4,0x33434e);fr(B.liso,FD-.24,Y0,Y0+2.4,4.6,7.4,0x8b9196);
  const ns=alto?13:7;for(let i=0;i<ns;i++){const a=-1.2-(i+.5)*4.6/ns,y=Y0+(i+1)*2.7/ns;bx(B.liso,27.7,28.75,y-.05,y,a-.2,a+.2,0x2d2f33)}
  if(medio){const v=(l,y0,a0,y1,a1,e,c)=>{const A=P(l,y0,a0),D=P(l,y1,a1),d=D.clone().sub(A),n=d.length();B.liso.geo(new T.BoxGeometry(e,n,e),new T.Matrix4().compose(A.clone().add(D).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(UP,d.normalize()),new T.Vector3(1,1,1)),c)};
    for(const l of[27.68,28.76]){v(l,Y0-.02,-1.1,ym-.05,-5.8,.1,0x24262a);v(l,Y0+.95,-1.1,ym+.95,-5.8,.045,0x24262a);if(alto)for(let i=0;i<6;i++){const t=i/5;v(l,Y0+t*2.7,-1.15-t*4.6,Y0+.95+t*2.7,-1.15-t*4.6,.035,0x24262a)}}
    bx(B.liso,28.8,28.84,ym+.93,ym+.98,-H+.2,-5.8,0x24262a);for(let a=-H+.3;a<-5.7;a+=alto?.45:1.1)bx(B.liso,28.8,28.83,ym,ym+.95,a,a+.03,0x24262a)}
  // mesa de atendimento, com cadeiras e computador
  bx(B.liso,24.6,25.5,Y0+.72,Y0+.77,-9.4,-7.3,0xece9e2);for(const a of[-9.3,-7.5])bx(B.liso,24.7,25.4,Y0,Y0+.72,a,a+.06,0x6d5a48);if(medio){bx(B.liso,25.1,25.14,Y0+.86,Y0+1.22,-8.7,-8.1,0x17191c);for(const[l,a]of[[24.1,-8.9],[24.1,-7.9],[26,-8.4]]){bx(B.liso,l-.22,l+.22,Y0+.42,Y0+.48,a-.22,a+.22,0xa81e28);bx(B.liso,l+(l>25?.18:-.22),l+(l>25?.22:-.18),Y0+.48,Y0+.95,a-.22,a+.22,0xa81e28);bx(B.liso,l-.03,l+.03,Y0,Y0+.42,a-.03,a+.03,0x24262a)}}
  // bolas vermelhas penduradas e caixas vermelhas no canto da vitrine
  if(alto)for(const[l,y,a]of[[17,2.75,5.3],[17.6,3.2,6.5],[16.9,2.95,7.1],[18,2.7,7.9],[17.2,3.3,8.8],[18.4,2.9,9.4]]){B.liso.geo(new T.IcosahedronGeometry(.17,1),f.m(-l,y,a),0xb01e28);bx(B.liso,l-.006,l+.006,y+.15,YV,a-.006,a+.006,0x55585c)}
  if(medio)for(const[a,h]of[[8.5,.5],[9,.75]])bx(B.liso,15.8,16.2,Y0,Y0+h,a-.18,a+.18,0xc02029);
  // ---- carros: duas fileiras, de frente ou em diagonal para a rua. O piso e plano: desfaz a inclinacao que mundo.js da pela ladeira ----
  const inc=(m,s,z)=>{const e=m.elements,i=z*Math.atan((w0.quadro(s+2).P.y-w0.quadro(s-2).P.y)/4),p=[e[12],e[13],e[14]];m.setPosition(0,0,0);m.premultiply(new T.Matrix4().makeRotationAxis(N,i));return m.setPosition(...p)};
  const CR=[[18.6,-8.4,.25,0],[18.5,-5.5,.2,0],[18.5,-2.6,.15,0],[18.7,.5,.12,0],[18.8,5.5,.5,0],[18.9,8.2,.5,0],[24.4,-3.6,.15,1],[24.5,-.4,.12,1],[24.4,3.8,.4,0],[24.6,7.2,.4,1]];
  for(const[l,a,g,p]of alto?CR:CR.filter((_,i)=>i!=1&&i!=8))I[p?'picape':'hatch'].push(inc(f.m(-l,Y0,a,Math.PI/2-g,1.02),S0+a,-1));
  // ---- na rua e na calcada ----
  {const k=pegaKit(),s=473.2,m=inc(w0.quadro(s).m(-11.05,.05,0,.02,1.05),s,1);w0.inst(k.hatch[0],k.lata,[m],true,[new T.Color('#f1f2f2')]);w0.inst(k.hatch[1],k.lata2,[m],alto);const g=w0.quadro(s);for(const d of[-1.2,0,1.2])I.obs.push([g.pt(-11.05,0,d),.95])}
  {const s=475.4,g=w0.quadro(s),l=-12.95,b=(w,h,d,x,y,z,c,m=B.liso)=>m.geo(new T.BoxGeometry(w,h,d),g.m(l+x,.24+y,z),c);B.liso.geo(new T.CylinderGeometry(.035,.045,.9,6),g.m(l,.66),0x2f2b28);b(.62,.05,1.25,0,.86,0,0x4b2c20);for(const x of[-.3,.3])b(.03,.36,1.25,x,1.06,0,0x6b3f2c);for(const z of[-.61,.61])b(.6,.36,.03,0,1.06,z,0x5c3526);
    if(medio){b(.4,.24,.5,-.02,1.26,-.28,0xb98a57);b(.36,.18,.42,.04,1.24,.26,0xc79a66);b(.3,.02,.3,.1,1.4,-.2,0xd6ad78)}const Q=(z,y)=>g.pt(l+.32,.24+y,z);LT.quad(Q(-.3,.9),Q(.3,.9),Q(.3,1.22),Q(-.3,1.22),g.R,[1110/2048,1-590/TA,1490/2048,1-290/TA]);I.obs.push([g.pt(l,0),.4])}
  for(let i=0;i<(alto?9:4);i++)I.cap.push(f.m(-L+.35+(r()-.5)*.6,cal(H)-.03,H+.35+(r()-.5)*.6,r()*6,1.05+r()*.55));
  // junta tudo na cena
  const mt=LT.pronta(mL,false);w0.at.add(mt);const v=VD.pronta(mV,false);v.receiveShadow=false;v.renderOrder=3;w0.at.add(v)}
