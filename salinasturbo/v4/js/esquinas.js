// Esquinas da Rua Abdenago Lisboa com a Florips: Casa das Racoes, Farmacia Rural e o predio da Drogaria Minas-Brasil, pelas fotos de Wesley
import * as T from '../lib/three.js';
import {Malha,sorteador} from './util.js';
import {tela,tex} from './texturas.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),UP=V(0,1,0),LF=15.1,PI=Math.PI,FT='"Saira Condensed",sans-serif',FH='"Segoe UI","Myriad Pro","Noto Sans","DejaVu Sans",sans-serif';
let ML,MV,ME,MP,LV=0;
// ---------- atlas unico: [x, y, largura, altura] em 2048 ----------
const RG={frente:[0,0,2048,338],lado:[0,344,1600,300],vita:[1604,344,440,500],casa:[0,650,1400,226],fone:[0,882,640,76],selo:[1404,650,190,190],droga:[0,964,1000,168],bicho:[1006,882,420,300],quartz:[1440,850,360,510],pacote:[1806,850,236,236],pare:[1806,1092,200,200],racao:[0,1192,1000,416],remedio:[0,1614,1000,420],vidro:[1006,1370,1036,300],tela:[1006,1676,128,368],n120:[1140,1676,150,76],n160:[1140,1758,150,76],saco:[1300,1676,256,180],mapa:[1140,1840,150,170]};
const uvR=(n,a=0,b=0,c=1,d=1)=>{const[x,y,w,h]=RG[n],e=1.5;return[(x+e+(w-2*e)*a)/2048,1-(y+h-e-(h-2*e)*b)/2048,(x+e+(w-2*e)*c)/2048,1-(y+h-e-(h-2*e)*d)/2048]};
function atlas(leve){const[c,g]=tela(leve?1024:2048),r=sorteador(616);if(leve)g.scale(.5,.5);g.textBaseline='middle';g.lineJoin='round';
  const em=(n,fn)=>{const[x,y,w,h]=RG[n];g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);fn(w,h);g.restore()},R=(k,x,y,w,h)=>{g.fillStyle=k;g.fillRect(x,y,w,h)},
    t=(s,x,y,h,k,m,p=800,al='center',f=FT,bo,lw=6)=>{g.font=`${p} ${h}px ${f}`;g.textAlign=al;if(bo){g.strokeStyle=bo;g.lineWidth=lw;g.strokeText(s,x,y,m)}g.fillStyle=k;g.fillText(s,x,y,m)},
    pol=(k,...p)=>{g.fillStyle=k;g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i],p[i+1]);g.closePath();g.fill()},el=(k,x,y,a,b,z=0)=>{g.fillStyle=k;g.beginPath();g.ellipse(x,y,a,b,z,0,7);g.fill()};
  // a letra F e a cruz da farmacia
  const cruzF=(x,y,e,cz,bf)=>{g.save();g.translate(x,y);g.scale(e,e);for(const[k,d]of[['rgba(40,90,40,.55)',5],[bf,0]]){R(k,18+d,d,96,44);R(k,18+d,d,50,176);R(k,-8+d,64+d,96,50)}R(cz,29,48,28,118);R(cz,2,78,82,28);g.restore()};
  em('frente',(w,h)=>{const k=g.createLinearGradient(330,0,1720,0);k.addColorStop(0,'#4f9a2e');k.addColorStop(.3,'#8fbf3a');k.addColorStop(.62,'#c9cf45');k.addColorStop(.85,'#a9ad3c');k.addColorStop(1,'#56682a');R(k,0,0,w,h);const v=g.createLinearGradient(0,0,0,h);v.addColorStop(0,'rgba(255,240,120,.25)');v.addColorStop(1,'rgba(30,90,20,.3)');R(v,0,0,w,h);
    g.strokeStyle='#2f7a2a';g.lineWidth=13;g.beginPath();g.arc(640,170,250,2.55,3.75);g.stroke();
    cruzF(440,38,1.13,'#d9363a','#fbfdf6');t('ARMÁCIA RURAL',590,150,176,'#14603a',1090,800,'left',FT,'#f4f8ea',13);t('3841-2587',1690,44,54,'#2f4326',250,700,'right');t('Produtos Agropecuários e Pet Shop',1130,246,46,'#f7faea',800,'italic 500','center','Georgia,"Times New Roman",serif');
    t('MEDICAMENTOS - VACINAS - RAÇÕES - MINERAIS - ADUBOS - PET-SHOP',1040,303,46,'#15240f',1270,700);
    for(const x of[0,1722]){const q=g.createLinearGradient(x,0,x+326,h);q.addColorStop(0,'#a9a9b2');q.addColorStop(1,'#94949f');R(q,x,0,326,h);t('Husqvarna',x+163,176,84,'#fbfbfc',296,700,'center',FH)}});
  em('lado',(w,h)=>{const k=g.createLinearGradient(230,0,1300,0);k.addColorStop(0,'#d9dcc0');k.addColorStop(.35,'#e9ebcf');k.addColorStop(.75,'#f3f1dd');k.addColorStop(1,'#a9a798');R(k,0,0,w,h);const v=g.createLinearGradient(0,0,0,h);v.addColorStop(0,'rgba(190,190,190,.4)');v.addColorStop(.5,'rgba(230,230,170,.1)');v.addColorStop(1,'rgba(190,205,110,.45)');R(v,0,0,w,h);
    cruzF(262,40,.98,'#efc4b6','#fffef8');t('ARMÁCIA RURAL',384,142,150,'#8d9488',840,800,'left',FT,'#fbfbf4',10);t('3841-2587',1240,40,50,'#77776f',240,700,'right');t('Produtos Agropecuários e Pet Shop',800,216,36,'#fdfdf4',620,'italic 500','center','Georgia,serif');t('MEDICAMENTOS - VACINAS - RAÇÕES - MINERAIS - ADUBOS - PET-SHOP',766,268,40,'#2c2f28',1010,700);
    R('#8f948c',0,0,222,h);R('#eef0ee',8,8,208,136);R('#eef0ee',8,152,208,140);t('RAÇÕES',112,76,52,'#a3a6a0',180,700);t('PET SHOP',112,222,52,'#7b7f7a',180,700);R('#8f948c',1310,0,290,h);R('#f7f8f6',1320,8,272,136);R('#f7f8f6',1320,152,272,140);t('SAFRASUL',1456,78,62,'#2b2d2c',240,800);t('CALBOS',1456,222,74,'#2b2d2c',240,800)});
  em('vita',(w,h)=>{R('#f4f5f4',0,0,w,h);R('#b9bdbc',0,246,w,5);g.strokeStyle='#1d1e20';g.lineWidth=7;g.beginPath();g.arc(220,76,56,0,7);g.stroke();t('LA',220,80,62,'#1d1e20',90,600);t('LA VITÁ',220,172,74,'#1d1e20',330,600,'center',FH);t('ODONTOLOGIA E ESTÉTICA',220,220,22,'#6c7072',300,500);
    el('#2f8f3e',220,334,70,66);for(let i=0;i<10;i++)el('#2f8f3e',220+Math.cos(i*.628)*70,334+Math.sin(i*.628)*66,15,15);el('#f4f5f4',220,340,48,46);pol('#173d6b',160,392,200,306,220,344,240,306,280,392,256,392,238,348,220,384,202,348,184,392);t('NORTE AMBIENTAL',220,430,52,'#15233a',400,800);t('ENGENHARIA E TOPOGRAFIA',220,470,24,'#3b4a5c',330,600)});
  // letras da Casa das Racoes: fundo transparente, viram relevo
  em('casa',(w)=>{const la=(s,h)=>{g.font=`800 ${h}px ${FH}`;return g.measureText(s).width},a=la('Casa',186),b=la('das',112),c=la('Rações',186),e=(w-16)/(a+b+c+64);g.translate(8,0);g.scale(e,1);t('Casa',0,112,186,'#1f8a4c',undefined,800,'left',FH,'#1f8a4c',5);t('das',a+32,136,112,'#e0702c',undefined,800,'left',FH,'#e0702c',2);t('Rações',a+b+64,112,186,'#1f8a4c',undefined,800,'left',FH,'#1f8a4c',5)});
  em('fone',()=>{el('#1d3f7a',36,38,28,28);el('#eef1f3',36,38,19,19);el('#1d3f7a',36,38,11,11);t('(38) 99999-8808',84,40,68,'#1d3f7a',540,800,'left',FH)});
  em('selo',()=>{el('#f7f6f3',95,95,93,93);g.strokeStyle='#c3202a';g.lineWidth=5;g.beginPath();g.arc(95,95,72,0,7);g.stroke();el('#e8a33a',82,82,20,20);el('#e8a33a',110,82,20,20);pol('#e8a33a',64,92,128,92,96,130);g.strokeStyle='#c3202a';g.lineWidth=8;g.beginPath();g.arc(95,98,46,.5,2.7);g.stroke()});
  const brasil=(x,y,e,k)=>pol(k,...[38,4,54,14,70,8,78,22,100,30,122,40,140,54,132,74,122,88,118,112,100,122,92,142,80,160,70,170,62,156,72,142,60,128,58,108,46,94,28,82,12,76,4,58,18,44,20,24,32,20].map((v,i)=>i%2?y+v*e:x+v*e));
  em('droga',(w,h)=>{R('#f7f8f8',0,0,w,h);g.strokeStyle='#c9cdd0';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8);t('Drogaria',126,34,44,'#27418f',250,800,'left',FH);t('Minas-Brasil',120,92,82,'#b3182b',590,800,'left',FH);t('Desde 1955',700,144,24,'#27418f',140,700,'right',FH);brasil(792,10,.88,'#c98a1c');brasil(788,7,.88,'#f0b429')});
  // bichos: vaca verde, cachorro laranja, porquinho, coelho e passarinho azuis
  em('bicho',()=>{const vd='#4faf4a',la='#e8792f',az='#3f86c9',con=(k,...p)=>{g.beginPath();g.moveTo((p[0]+p[p.length-2])/2,(p[1]+p[p.length-1])/2);for(let i=0;i<p.length;i+=2){const n=(i+2)%p.length;g.quadraticCurveTo(p[i],p[i+1],(p[i]+p[n])/2,(p[i+1]+p[n+1])/2)}g.closePath();g.lineWidth=11;g.strokeStyle='#000';g.globalCompositeOperation='destination-out';g.stroke();g.globalCompositeOperation='source-over';g.fillStyle=k;g.fill()};
    R(az,2,8,26,280);// vaca: lombo, chifres, focinho, papo, quatro pernas e rabo
    con(vd,44,52,60,40,130,52,200,46,244,52,268,44,276,30,268,10,270,6,284,16,292,30,312,32,322,14,332,8,330,22,324,36,346,40,348,48,330,54,344,78,356,96,348,112,330,114,312,100,300,118,296,146,290,168,290,210,292,282,292,288,270,288,268,284,268,220,260,196,254,220,252,284,250,288,230,288,228,282,228,204,216,176,170,184,120,178,96,176,60,170,50,150,48,100,44,80);
    con(la,48,168,52,150,62,166,84,168,120,164,142,150,150,128,152,108,160,102,166,116,180,120,200,130,204,140,194,146,180,148,176,168,170,190,170,220,172,276,172,284,154,284,152,276,152,232,146,216,120,214,98,214,92,232,92,278,90,284,74,284,72,276,72,236,64,212,56,200,54,180);
    con(az,34,238,44,228,64,226,96,226,116,224,120,214,130,222,142,232,148,244,140,250,128,250,124,262,124,288,112,288,110,266,72,266,70,288,58,288,56,266,42,260);con(az,322,288,314,262,322,244,344,236,352,226,340,196,342,186,352,192,362,216,364,194,370,188,374,202,372,222,384,232,388,244,376,252,374,268,382,286,382,290);
    con(la,334,130,340,118,356,134,362,126,366,106,374,108,380,132,392,132,402,138,390,144,382,158,364,166,344,176,340,172,352,158,340,144)});
  em('quartz',(w,h)=>{const k=g.createLinearGradient(0,0,w,h);k.addColorStop(0,'#17181b');k.addColorStop(1,'#2c2f33');R(k,0,0,w,h);g.strokeStyle='#54595f';g.lineWidth=4;for(const[x,y]of[[180,250],[180,400]]){g.beginPath();for(let i=0;i<7;i++)g.lineTo(x+Math.cos(i*1.047+.52)*84,y+Math.sin(i*1.047+.52)*84);g.stroke()}g.strokeStyle='#0a0a0b';g.lineWidth=12;g.strokeRect(6,6,w-12,h-12);t('Quartz',180,88,112,'#f4f4f2',310,500,'center',FH)});
  em('pacote',(w,h)=>{R('#dfe3dc',0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const k=['#3f8f3a','#d8452e','#f2c230','#e9efe4','#6aa84f','#c9572b'][r()*6|0];R('#f5f5ef',x*59+3,y*59+3,53,53);R(k,x*59+7,y*59+20,45,32);el(['#d8452e','#f0a030','#7fc04a','#fff'][r()*4|0],x*59+30,y*59+36,12,10);R('#2f5f2c',x*59+9,y*59+8,40,7)}});
  em('pare',()=>{const o=(k,q)=>{g.fillStyle=k;g.beginPath();for(let i=0;i<8;i++)g.lineTo(100+Math.cos(i*.785+.393)*q,100+Math.sin(i*.785+.393)*q);g.closePath();g.fill()};o('#f4f3ef',98);o('#c3161c',90);t('PARE',100,104,78,'#fff',150,800)});
  // prateleiras por dentro das lojas
  em('racao',(w,h)=>{R('#24211d',0,0,w,h);for(let y=0;y<5;y++){const Y=78+y*82;R('#5a5650',0,Y,w,7);for(let x=6;x<w-20;){const l=16+r()*46,a=26+r()*40;R(['#8f2f22','#c9a23a','#3f6f3a','#d9d5c6','#2f4f7a','#a5562c','#4c4640','#e4e2da','#6f8f3a'][r()*9|0],x,Y-a,l-3,a);if(r()<.35){R('#24211d',x,Y-a,l*.28,10);R('#24211d',x+l*.7,Y-a,l*.3,10)}if(r()<.6)R('rgba(255,255,255,.35)',x+3,Y-a*.7,l-9,a*.3);x+=l}}for(let x=0;x<=w;x+=200)R('#4d4943',x-4,0,8,h)});
  em('remedio',(w,h)=>{R('#e6e8e8',0,0,w,h);for(let y=0;y<6;y++){const Y=64+y*69;R('#b8bcbe',0,Y,w,6);for(let x=5;x<w-16;){const l=11+r()*24,a=24+r()*30,k=['#d8452e','#f2c230','#3f8f4f','#ffffff','#3a78b8','#e58ab0','#f08a2c','#7fc4d8','#8a4fa0','#e9efe9'][r()*10|0],n=1+r()*4|0;for(let i=0;i<n&&x<w-16;i++,x+=l){R(k,x,Y-a,l-2,a);R('rgba(255,255,255,.55)',x+2,Y-a*.62,l-6,a*.26)}}}for(let x=0;x<=w;x+=200)R('#c3202a',x-5,0,10,h)});
  // o que o vidro espelhado mostra: ceu, nuvem e os predios do outro lado da rua
  em('vidro',(w,h)=>{const k=g.createLinearGradient(0,0,0,h);k.addColorStop(0,'#2b3d57');k.addColorStop(.35,'#4a6078');k.addColorStop(.5,'#5a7086');R(k,0,0,w,h);for(let i=0;i<16;i++)el('rgba(214,222,230,.2)',830+r()*200,70+r()*70,36+r()*44,14+r()*22);pol('#6f6f69',0,96,120,104,250,122,250,h,0,h);pol('#2b2f33',250,150,330,92,470,84,640,112,640,h,250,h);pol('#3b3f42',640,132,790,142,790,h,640,h);pol('#24282c',790,170,900,158,1036,176,1036,h,790,h);for(const[x,y,a,b]of[[40,150,60,46],[150,150,60,46],[300,130,70,80],[400,130,90,70],[530,150,60,60],[300,232,60,40],[420,232,60,40],[540,232,60,40],[676,170,70,50],[676,236,70,40],[840,200,60,50],[940,200,60,50]])R('#15181b',x,y,a,b);R('#77766c',858,40,16,h);g.strokeStyle='rgba(10,12,14,.6)';g.lineWidth=2.5;for(let i=0;i<9;i++){g.beginPath();g.moveTo(0,110+i*14);g.quadraticCurveTo(500,190+i*10,w,150+i*12);g.stroke()}});
  em('tela',(w,h)=>{g.strokeStyle='#b4babd';g.lineWidth=2.6;for(let i=-w;i<h+w;i+=14){g.beginPath();g.moveTo(0,i);g.lineTo(w,i+w*.8);g.moveTo(0,i+w*.8);g.lineTo(w,i);g.stroke()}});
  em('n120',(w,h)=>t('120',w/2,h/2+2,70,'#5c5a58',140,700));em('n160',(w,h)=>t('160',w/2,h/2+2,70,'#2a1c14',140,700));
  em('saco',(w,h)=>{R('#e9e6dc',0,0,w,h);R('#2f7a46',0,56,w,70);t('RAÇÃO',w/2,92,64,'#fff',220,800)});return tex(c,{rep:false})}
function pastilha(){const[c,g]=tela(256),r=sorteador(9);g.fillStyle='#a9adb0';g.fillRect(0,0,256,256);for(let y=0;y<16;y++)for(let x=0;x<8;x++){const v=214+r()*24|0;g.fillStyle=`rgb(${v},${v+2},${v+4})`;g.fillRect(x*32+(y%2)*16+1,y*16+1,30,14);if(y%2&&x==7)g.fillRect(-15,y*16+1,30,14)}return tex(c)}
function materiais(det){if(ML)return;const a=atlas(det<1);
  ML=new T.MeshStandardMaterial({map:a,vertexColors:true,alphaTest:.5,side:T.DoubleSide,roughness:.6,emissive:0xffffff,emissiveIntensity:.08,emissiveMap:a});
  ME=new T.MeshStandardMaterial({map:a,vertexColors:true,roughness:.07,metalness:.35,envMapIntensity:.9});
  MV=new T.MeshStandardMaterial({color:0x22323c,transparent:true,opacity:.3,depthWrite:false,roughness:.05,metalness:.1});
  MP=new T.MeshStandardMaterial({map:pastilha(),vertexColors:true,roughness:.5})}
// ---------- ajudantes: um plano de parede (x para a direita de quem olha, y para cima, d para fora) ----------
const plano=(O,U,N)=>({U,N,p:(x,y,d=0)=>V(O.x+U.x*x+N.x*d,O.y+y,O.z+U.z*x+N.z*d),m(x,y,d,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){const m=new T.Matrix4().makeBasis(U,UP,N);m.multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)));m.scale(V(sx,sy,sz));return m.setPosition(this.p(x,y,d))}});
const q4=(M,P,x0,x1,y0,y1,d,c,uv)=>M.quad(P.p(x0,y0,d),P.p(x1,y0,d),P.p(x1,y1,d),P.p(x0,y1,d),P.N,uv||[x0/9,y0/9,x1/9,y1/9],c);
const chapa=(M,P,x0,x1,d0,d1,y,c,sg=1,e=3)=>M.quad(P.p(x0,y,d1),P.p(x1,y,d1),P.p(x1,y,d0),P.p(x0,y,d0),V(0,sg,0),[x0/e,d0/e,x1/e,d1/e],c);
const lateral=(M,P,x,d0,d1,y0,y1,sg,c,eu=9,ev=9)=>M.quad(P.p(x,y0,d0),P.p(x,y0,d1),P.p(x,y1,d1),P.p(x,y1,d0),P.U.clone().multiplyScalar(sg),[d0/eu,y0/ev,d1/eu,y1/ev],c);
// caixa sem o fundo, com a textura na medida certa
function cx(M,P,x0,x1,y0,y1,d0,d1,c,eu=9,ev=9,baixo=1){q4(M,P,x0,x1,y0,y1,d1,c,[x0/eu,y0/ev,x1/eu,y1/ev]);lateral(M,P,x0,d0,d1,y0,y1,-1,c,eu,ev);lateral(M,P,x1,d0,d1,y0,y1,1,c,eu,ev);chapa(M,P,x0,x1,d0,d1,y1,c,1,eu);if(baixo)chapa(M,P,x0,x1,d0,d1,y0,c,-1,eu)}
const TJ=0xc98560,tj=(A,P,x0,x1,y0,y1,d0,d1)=>cx(A,P,x0,x1,y0,y1,d0,d1,TJ,1.84,1.28);// tijolinho: a mesma pastilha, pintada de laranja-marrom
// parede com vaos [x0,x1,y0,y1]
function parede(M,P,x0,x1,y0,y1,F,c,d=0){const X=[...new Set([x0,x1,...F.flatMap(h=>[h[0],h[1]])])].filter(v=>v>=x0&&v<=x1).sort((a,b)=>a-b);for(let i=0;i<X.length-1;i++){const a=X[i],b=X[i+1],m=(a+b)/2;let y=y0;for(const h of F.filter(h=>m>h[0]&&m<h[1]).sort((s,t)=>s[2]-t[2])){if(h[2]>y)q4(M,P,a,b,y,Math.min(h[2],y1),d,c);y=Math.max(y,h[3])}if(y<y1)q4(M,P,a,b,y,y1,d,c)}}
function vao(M,P,[x0,x1,y0,y1],e,c){lateral(M,P,x0,-e,0,y0,y1,1,c);lateral(M,P,x1,-e,0,y0,y1,-1,c);chapa(M,P,x0,x1,-e,0,y1,c,-1);chapa(M,P,x0,x1,-e,0,y0,c,1)}
// peca chata com qualquer contorno (pontos no sentido anti-horario)
function prisma(M,P,L,d0,d1,c){for(let i=1;i<L.length-1;i++){const[a,b,e]=[L[0],L[i],L[i+1]];M.quad(P.p(...a,d1),P.p(...b,d1),P.p(...e,d1),P.p(...e,d1),P.N,undefined,c)}L.forEach((a,i)=>{const b=L[(i+1)%L.length],n=P.U.clone().multiplyScalar(b[1]-a[1]).add(V(0,a[0]-b[0],0)).normalize();M.quad(P.p(...a,d0),P.p(...b,d0),P.p(...b,d1),P.p(...a,d1),n,undefined,c)})}
const fig=(L,P,n,x0,x1,y0,y1,d,c=0xffffff,uv)=>q4(L,P,x0,x1,y0,y1,d,c,uv||uvR(n));
// letra em relevo: camadas da mesma figura, as de tras mais escuras
const relevo=(L,P,n,x0,x1,y0,y1,d,esp,k)=>{for(let i=1;i<=k;i++)fig(L,P,n,x0,x1,y0,y1,d+esp*i/k,i<k?0x8d8d8d:0xffffff)};
const _q=new T.Quaternion;const cano=(M,a,b,r,c,n=6,r2=r)=>{if(LV)n=Math.min(n,4);const v=b.clone().sub(a),l=v.length();M.geo(new T.CylinderGeometry(r2,r,l,n,1),new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),_q.setFromUnitVectors(UP,v.normalize()),V(1,1,1)),c)};
let SC=[];function saco(k){if(SC[k])return SC[k];const g=k?new T.BoxGeometry(1,1,1,3,2,2):new T.BoxGeometry(1,1,1),p=g.attributes.position,n=g.attributes.normal;if(k)for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const e=Math.abs(x)>.4,f=Math.abs(z)>.4;y*=(e?.74:1)*(f?.8:1);if(e&&f){x*=.93;z*=.9}p.setXYZ(i,x,y,z);const v=V(x*.5,y*1.6,z*.7).normalize().lerp(V(n.getX(i),n.getY(i),n.getZ(i)),.45).normalize();n.setXYZ(i,v.x,v.y,v.z)}return SC[k]=g}
const pilha=(B,L,P,det,x,d,y,n,cs,r,w=.86,h=.17,e=.52)=>{for(let i=0;i<n;i++){if(det>1&&L)fig(L,P,'saco',x-w*.27,x+w*.27,y+h*(i+.2),y+h*(i+.8),d+e*.5+.035,0xc4c4c4);B.liso.geo(saco(det>1?1:0),P.m(x+(r()-.5)*.06,y+h*(i+.5),d+(r()-.5)*.05,0,(r()-.5)*.09,0,w,h*1.12,e),cs[(i*cs.length/n+r()*.9)%cs.length|0])}};
// sala atras dos vaos: chao, teto, fundo e lados com prateleiras
function sala(B,L,P,x0,x1,D,y0,y1,n,c,cl=c){chapa(B.reb,P,x0,x1,-D,0,y0,0x8b867d,1,4);chapa(B.par,P,x0,x1,-D,0,y1,0x57585a,-1);const w=x1-x0,k=Math.max(1,Math.round(w/6));for(let i=0;i<k;i++)fig(L,P,n,x0+w*i/k,x0+w*(i+1)/k,y0,y1,-D,c);for(const s of[-1,1]){const x=s<0?x0:x1,a=s<0?0:-D,b=s<0?-D:0;L.quad(P.p(x,y0,a),P.p(x,y0,b),P.p(x,y1,b),P.p(x,y1,a),P.U.clone().multiplyScalar(-s),uvR(n,0,0,Math.min(1,D/6),1),cl)}}
// predio por fora: fundo, lado e laje
const corpo=(B,P,w,D,y1,c,lados)=>{for(const s of lados)lateral(B.par,P,s<0?0:w,-D,0,-1.2,y1,s,c);B.reb.quad(P.p(w,-1.2,-D),P.p(0,-1.2,-D),P.p(0,y1,-D),P.p(w,y1,-D),P.N.clone().negate(),[0,0,w/6,y1/6],c);chapa(B.reb,P,0,w,-D,0,-.02,0x9a9287,-1)};
const roda=(M,P,x,y,d,R,l,det,c=0x1b1b1d,cr=0x9b9ea1)=>{M.geo(new T.CylinderGeometry(R,R,l,det>1?14:8).rotateX(PI/2),P.m(x,y,d),c);M.geo(new T.CylinderGeometry(R*.52,R*.52,l+.03,det>1?10:6).rotateX(PI/2),P.m(x,y,d),cr)};

export function esquinaRural(w0,B,I){const det=w0.det,alto=det>1,L=new Malha,G=new Malha,E=new Malha,A=new Malha,r=sorteador(604);materiais(det);LV=det<1;
  const cena=w0.quadro(619);// tira os carros sorteados que nasceriam na frente destas lojas
  for(const t of['hatch','picape','van','moto','gente1','gente2','gente3','gente4'])I[t]=I[t].filter(m=>{const e=m.elements,x=e[12]-cena.P.x,z=e[14]-cena.P.z,a=x*cena.F.x+z*cena.F.z,l=x*cena.R.x+z*cena.R.z;return a<-28.5||a>28.5||l>-8.5||l<-15.1});
  racoes(w0,B,I,L,det,r);rural(w0,B,I,L,G,A,det,r);cinza(w0,B,I,L,G,E,A,det,r);rua(w0,B,I,L,det,r);
  const poe=(m,mt,s)=>{const o=m.pronta(mt,s);if(o)w0.at.add(o);return o};poe(L,ML,true);poe(E,ME,false);poe(A,MP,true);const v=poe(G,MV,false);if(v){v.renderOrder=3;v.receiveShadow=false}}

// ---------- 1. Casa das Racoes ----------
function racoes(w0,B,I,L,det,r){const w=11.6,D=16,H=5.5,yb=3.85,alto=det>1,f=w0.quadro(592+w/2),P=plano(f.pt(-LF,0,-w/2),f.F,f.R),S=plano(f.pt(-LF,0,w/2),f.R.clone().negate(),f.F),BR=0xeef0f1,AZ=0x22385a,CZ=0x8794a2,VI=0x1a4f9c;
  corpo(B,P,w,D,H-.1,0xd9d8d3,[-1]);const F=[[1.2,5.3,.38,3.25],[6.3,10,.38,3.25]];
  parede(B.par,P,0,4.15,-1.2,yb+.1,F,AZ);parede(B.par,P,4.15,w,-1.2,yb+.1,F,BR);
  for(const h of F){vao(B.par,P,h,.28,h[0]<2?0xc9ccce:0xdfe1e2);cx(B.reb,P,h[0]-.05,h[1]+.05,.2,.39,0,.16,0xb9b3a6);// soleira
    for(const y of[2.83,3.2])cx(B.liso,P,h[0],h[1],y,y+.07,-.2,-.06,0xb4babd);const n=3,p=(h[1]-h[0])/n;for(let i=0;i<=n;i++)cx(B.liso,P,h[0]+p*i-(i?i<n?.035:.07:0),h[0]+p*i+(i<n?i?.035:.07:0),2.85,3.25,-.2,-.06,0xb4babd);q4(B.liso,P,h[0],h[1],2.88,3.22,-.13,0x7f8b90)}
  sala(B,L,P,.2,w-.3,6,.38,3.6,'racao',0x5c5c5c,0x484848);
  // testeira para a frente e dando a volta na esquina
  const X=w+.9;cx(B.par,P,0,X,yb,H,0,1,BR);q4(B.par,P,0,1.15,yb,H,1.012,0xc9d2d9);q4(B.par,P,1.15,4.5,yb,H,1.012,CZ);chapa(B.par,P,0,X,0,1,yb-.004,0xc4c6c7,-1);
  relevo(L,P,'bicho',1.35,3.65,yb+.05,H-.03,1.02,.09,alto?5:2);relevo(L,P,'casa',4.75,11.65,yb+.42,yb+1.54,1.02,.15,alto?9:3);relevo(L,P,'fone',8.5,11.3,yb+.1,yb+.42,1.02,.05,alto?3:1);
  const pl=(a,b,c,e,k)=>B.par.quad(S.p(a,yb,.9),S.p(b,yb,.9),S.p(c,H,.9),S.p(e,H,.9),S.N,[a/9,0,b/9,.18],k);pl(0,2.5,4.7,0,BR);pl(2.5,6.1,6.1,4.7,0x55687f);pl(6.1,D,D,6.1,BR);
  chapa(B.par,S,0,D,0,.9,yb,0xb9bcbf,-1);chapa(B.par,S,0,D,-.2,.9,H,BR);lateral(B.par,S,D,0,.9,yb,H,1,BR);lateral(B.par,S,0,-.2,.9,H-.02,H,-1,BR);
  // telha ondulada atras da testeira
  {const p=alto?.2:.5,n=alto?4:2,y=x=>H+.11+Math.cos(x/p*2*PI)*.045,X1=w+.3;for(let i=0;i<X1/p*n-1;i++){const a=i*p/n,b=(i+1)*p/n,ya=y(a),yc=y(b),N=V(0,1,0).addScaledVector(P.U,(ya-yc)/(b-a)*.8).normalize();B.liso.quad(P.p(a,ya,.96),P.p(b,yc,.96),P.p(b,yc+.5,-D),P.p(a,ya+.5,-D),N,undefined,0x4a4b4e);B.liso.quad(P.p(a,H,.96),P.p(b,H,.96),P.p(b,yc,.96),P.p(a,ya,.96),P.N,undefined,0x2c2d30)}B.liso.quad(P.p(X1,H-.05,.96),P.p(X1,H-.05,-D),P.p(X1,H+.62,-D),P.p(X1,H+.1,.96),P.U,undefined,0x3a3b3e)}
  // seta azul em forma de casinha, em volta da porta da direita
  prisma(B.liso,P,[[5.42,.25],[6.24,.25],[6.24,2.62],[5.42,2.45]],0,.13,VI);prisma(B.liso,P,[[5.32,2.2],[8.85,3.33],[8.85,3.83],[4.92,2.6]],0,.24,VI);prisma(B.liso,P,[[8.85,3.33],[10.26,2.98],[10.46,3.36],[8.85,3.83]],0,.24,0x174689);
  fig(L,P,'n120',10.55,11.05,2.72,2.98,.02);
  // lado da rua Abdenago
  parede(B.par,S,0,D,-1.2,yb+.05,[],0xe6ebe8);prisma(B.par,S,[[4.9,-.5],[5.2,-.5],[5.2,yb],[.15,yb]],0,.012,0x2c4a68);
  for(const x of[1,3.35]){cx(B.liso,S,x,x+1.75,2.35,3,0,.05,0x2a2f33);for(let i=0;i<=(alto?14:5);i++)cx(B.liso,S,x+i*1.72/(alto?14:5),x+i*1.72/(alto?14:5)+.03,2.35,3,.05,.075,0x7c8286,9,9,0)}
  cx(B.liso,S,5.95,8.45,.45,3.7,0,.07,0x0d0d0f);fig(L,S,'quartz',6,8.4,.5,3.65,.078);
  cx(B.liso,S,8.9,9.75,2.75,3.35,0,.35,0xe2e4e4);B.liso.geo(new T.CylinderGeometry(.23,.23,.03,14).rotateX(PI/2),S.m(9.25,3.05,.36),0x4c5052);
  cx(B.liso,S,9.4,10.3,.24,2.5,0,.05,0xf2f4f3);cx(B.liso,S,9.52,10.18,.3,2.4,.05,.07,0x9fb0ac);for(const x of[10.7,13.3]){cx(B.liso,S,x,x+2.2,.24,3.1,0,.05,0xb9c4c0);for(let y=.35;y<2.7;y+=alto?.12:.4)cx(B.liso,S,x+.08,x+2.12,y,y+.05,.05,.07,0x93a09c,9,9,0);q4(B.liso,S,x+.1,x+2.1,2.76,3.02,.055,0x5d6a6c)}
  // dentro: sacos empilhados e o mostrador de sementes
  const nv=det>0?1:.6,VD=[0x1f7a4a,0x1c1d1f,0x238a55,0x1c1d1f];for(const[x,d,n,c]of[[9.45,-.85,10,[0x1f8a55,0x1f8a55,0x1c1d1f,0x1c1d1f]],[9.45,-1.45,11,VD],[8.4,-2.4,9,[0x3a3a3c,0x55483c]],[7.4,-2.6,8,[0x4a4038,0x2c2d2f]],[2.6,-1,4,[0x1c1d1f,0xd9b02c,0x1c1d1f]],[3.55,-1,5,[0x1c1d1f,0xd9b02c]],[4.5,-1.05,4,[0x2c2d2f,0x8a2f24]],[3.1,-1.7,6,[0x3a3a3c,0x1f5f8a]],[4.1,-1.7,7,[0x5a4a3a,0x2c2d2f]]])pilha(B,d>-2?L:null,P,det,x,d,.5,Math.round(n*nv),c,r);
  for(const[x,d]of[[9.45,-1.15],[3.5,-1.2]])cx(B.liso,P,x-(x<5?1.4:.5),x+(x<5?1.5:.5),.38,.5,d-.6,d+.6,0x9a7448);
  {const x=6.95,d=.28;cano(B.metal,P.p(x,.3,d),P.p(x,2.35,d),.025,0xffffff);for(const a of[0,PI/2])cx(B.metal,P,x-(a?.03:.3),x+(a?.03:.3),.3,.33,d-(a?.3:.03),d+(a?.3:.03),0xffffff);for(let i=0;i<5;i++){const y=.5+i*.32;for(let k=0;k<(det?6:3);k++){const m=P.m(x,y+.15,d,0,k*(det?1.047:2.09),0),g=new T.PlaneGeometry(.32,.3).translate(0,0,.24),u=g.attributes.uv,[a,b,c,e]=uvR('pacote',(k%3)/4,(i%4)/4,(k%3)/4+.25,(i%4)/4+.25);for(let j=0;j<4;j++)u.setXY(j,u.getX(j)?c:a,u.getY(j)?e:b);L.geo(g,m)}}fig(L,P,'pacote',x-.3,x+.3,2.2,2.6,d+.02)}
  // na calcada: ancinhos, cabos, escada, triturador e mangueira
  const LA=0xe8481c,anc=(x,y,d,e,giro=0)=>{const n=alto?13:7,c=P.p(x,y,d);for(let i=0;i<n;i++){const t=(i/(n-1)-.5)*1.25+giro;cano(B.liso,c,P.p(x+Math.sin(t)*.62*e,y+Math.cos(t)*.62*e,d+.03),.013,LA,3,.02)}const g=new T.CircleGeometry(.44*e,alto?8:4,PI/2-.62-giro,1.24);B.liso.geo(g,P.m(x,y,d+.012),0xd23f16)};
  anc(.62,2.05,.35,1.15);cano(B.liso,P.p(.62,2.1,.35),P.p(.72,.28,.62),.018,0xb98a55,5);anc(.95,1.15,.55,.8,.15);cano(B.liso,P.p(.95,1.2,.55),P.p(1.1,.28,.8),.018,0xb98a55,5);
  for(let i=0;i<(det?7:3);i++)cano(B.liso,P.p(.12+i*.11,.26,.5+(i%3)*.08),P.p(.05+i*.12,1.35+(i%3)*.16,.1),.017,0xb98a55,5);for(const x of[.2,.42])B.liso.geo(new T.BoxGeometry(.2,.34,.03),P.m(x,.42,.62,.2),0x2a2c2f);
  for(const s of[0,.42])cano(B.liso,P.p(1.45+s,.27,.75),P.p(1.5+s*.75,2.3,.2),.028,LA,5);for(let i=1;i<7;i++)cano(B.liso,P.p(1.46,.27+i*.29,.75-i*.079),P.p(1.86-i*.012,.27+i*.29,.75-i*.079),.018,LA,4);
  {const x=5.85,d=1.05;for(const a of[-1,1])for(const b of[-1,1])cano(B.liso,P.p(x+a*.34,.26,d+b*.24),P.p(x+a*.1,1,d+b*.1),.03,LA,5);cx(B.liso,P,x-.19,x+.21,.92,1.28,d-.17,d+.17,LA);B.liso.geo(new T.CylinderGeometry(.27,.1,.3,10,1,true),P.m(x-.02,1.46,d),0x1e1f21);B.liso.geo(new T.CircleGeometry(.24,10).rotateX(-PI/2),P.m(x-.02,1.5,d),0x0d0d0e);B.liso.geo(new T.CylinderGeometry(.13,.13,.36,10).rotateZ(PI/2),P.m(x+.42,1.1,d),0x26282b);cano(B.liso,P.p(x+.1,1.25,d+.1),P.p(x+.42,1.42,d+.2),.018,LA,4);for(let i=0;i<3;i++)B.liso.geo(new T.TorusGeometry(.33+i*.025,.022,4,alto?18:9),P.m(x-.42,.62,d+.1+i*.05,0,.5),0xc9ced0);I.obs.push([P.p(x,0,d),.5])}
  I.obs.push([P.p(.7,0,.5),.5]);
  // poste da esquina com rolos de tela, carrinho e braco da luz
  const pc=P.p(10.75,0,2.45);poste(B,L,P,10.75,2.45,8.6,det);I.obs.push([pc,.32]);
  for(const[x,d,h,R]of[[11.25,2.55,1.5,.2],[10.95,2.05,1.7,.19],[11.62,2.3,1.25,.17]])for(const e of alto?[1,.72]:[1]){const g=new T.CylinderGeometry(R*e,R*e,h,alto?14:8,1,true),u=g.attributes.uv,[a,b,c,k]=uvR('tela');for(let j=0;j<u.count;j++)u.setXY(j,a+(c-a)*u.getX(j),b+(k-b)*Math.min(1,u.getY(j)));L.geo(g,P.m(x,.25+h/2,d))}
  I.obs.push([P.p(11.3,0,2.4),.42]);
  carrinho(B,P,10.15,2.2,.25,det);{const x=9.35,d=2.35,az=0x2f63a8;for(const s of[-.2,.2]){cano(B.liso,P.p(x+s,.3,d),P.p(x+s+.02,1.45,d-.42),.022,az,5);cano(B.liso,P.p(x+s+.02,1.45,d-.42),P.p(x+s+.02,1.55,d-.62),.022,az,5);roda(B.liso,plano(P.p(x+s*1.5,0,d-.1),P.N.clone().negate(),P.U),0,.4,0,.15,.07,det)}for(let i=0;i<4;i++)cano(B.liso,P.p(x-.2,.5+i*.27,d-.07-i*.1),P.p(x+.2,.5+i*.27,d-.07-i*.1),.016,az,4);cx(B.liso,P,x-.22,x+.22,.26,.29,d,d+.28,az)}
  // caixa de lixo de ferro e as caixas, na ponta do canteiro
  {const g=w0.quadro(599.4),Q=plano(g.pt(-.5,0,0),g.F,g.R);for(const x of[-.55,.55])cano(B.liso,Q.p(x,.25,0),Q.p(x*.8,1,0),.03,0x3a2a24,5);prisma(B.liso,Q,[[-.95,.95],[.95,.95],[1.02,1.4],[-1.02,1.4]],-.32,.32,0x4a2c24);q4(B.liso,plano(Q.p(0,0,0),Q.U.clone().negate(),Q.N.clone().negate()),-.98,.98,.95,1.4,.325,0x432820);chapa(B.liso,Q,-1,1,-.3,.3,1.405,0x17181a);for(const[x,h,c]of[[-.7,.34,0x1b1c1e],[-.2,.24,0xb58a55],[.25,.26,0xe6e6e4],[.62,.22,0xe0532a]])B.liso.geo(new T.IcosahedronGeometry(h,1),Q.m(x,1.42,0,0,x,0,1,.6,.95),c);
    cx(B.liso,Q,-1,-.35,.26,.62,-.7,-.2,0x4f9ccb);cx(B.liso,Q,-.2,.65,.26,.66,-.75,-.25,0x8cc4e2);cx(B.liso,Q,.05,.4,.66,1.05,-.65,-.35,0x3f8fc4);I.obs.push([Q.p(0,0,0),.8])}}
// carrinho de mao cinza
function carrinho(B,P,x,d,y,det){prisma(B.liso,P,[[x-.3,y+.42],[x+.28,y+.3],[x+.5,y+.72],[x-.42,y+.78]],d-.28,d+.28,0x6d7378);chapa(B.liso,P,x-.36,x+.44,d-.24,d+.24,y+.79,0x3a3d40);roda(B.liso,P,x+.42,y+.19,d,.19,.1,det,0x1b1b1d,0xa8322a);for(const s of[-.22,.22]){cano(B.liso,P.p(x+.42,y+.2,d+s*.4),P.p(x-.35,y+.42,d+s),.02,0x35383b,5);cano(B.liso,P.p(x-.35,y+.42,d+s),P.p(x-.85,y+.8,d+s*1.1),.02,0x35383b,5);cano(B.liso,P.p(x-.25,y+.42,d+s),P.p(x-.3,y,d+s),.02,0x35383b,5)}}
// poste de concreto com braco de luz virado para a avenida
function poste(B,L,P,x,d,H,det,luz=1){B.reb.geo(new T.CylinderGeometry(.13,.21,H,det>1?14:8),P.m(x,H/2,d),0xd6cfc0);for(const y of[4.6,5.5,6.3])B.liso.geo(new T.CylinderGeometry(.175,.18,.05,10),P.m(x,y,d),0x4c5054);cx(B.liso,P,x-.12,x+.12,3.5,3.85,d+.16,d+.3,0xd9dcdc);cano(B.metal,P.p(x-.2,.3,d+.05),P.p(x-.17,5.4,d+.02),.035,0xffffff,6);
  if(luz){const a=P.p(x-.1,5.2,d+.1),b=P.p(x-.5,8.4,d+.9),c=P.p(x-.7,9.1,d+1.5);cano(B.metal,a,b,.045,0xffffff,6);cano(B.metal,b,c,.04,0xffffff,6);B.liso.geo(new T.BoxGeometry(.32,.09,.62),P.m(x-.75,9.12,d+1.75),0x3a3e42)}}
// fio com barriga
function fio(B,a,b,f,e=.05,n=8){if(LV)n=Math.ceil(n*.6);const P=t=>a.clone().lerp(b,t).add(V(0,-f*4*t*(1-t),0)),N=b.clone().sub(a).cross(UP).normalize();for(let i=0;i<n;i++){const u=P(i/n),v=P((i+1)/n),h=V(0,e,0);for(const s of[-1,1])B.liso.quad(u,v,v.clone().add(h),u.clone().add(h),N.clone().multiplyScalar(s),undefined,0x141517)}}

// ---------- 2. Farmacia Rural ----------
function rural(w0,B,I,L,G,A,det,r){const w=11.8,D=22,H=7.2,alto=det>1,f=w0.quadro(614.4+w/2),P=plano(f.pt(-LF,0,-w/2),f.F,f.R),S=plano(f.pt(-LF-D,0,-w/2),f.R,f.F.clone().negate()),VE=0xaef3d3,VG=0x6fae86,VQ=0x4d7a5c;
  corpo(B,P,w,D,H,VE,[1]);const F=[[1.4,4.9,.36,3.12],[7,10.5,.36,3.12]],JF=[[1.55,4.75,4.85,5.85],[7.1,10.4,4.85,5.85]],xs=d=>D-d,FS=[[xs(3.45),xs(.75),.36,3.12]],JS=[[3.9,1],[9.3,6.4],[14.4,11.4],[20,17]].map(([a,b])=>[xs(a),xs(b),4.85,5.85]);
  parede(B.par,P,0,w,-1.2,H,[...F,...JF],VE);parede(B.par,S,0,D,-1.2,H,[...FS,...JS],VE);chapa(B.reb,P,0,w,-D,0,H-.35,0x9b958b);chapa(B.par,P,0,w,-D,0,H-.4,0x6a6a68,-1);
  // tijolinho: quinas, meio, platibanda
  for(const[a,b]of[[-.1,.68],[5.6,6.2],[w-.62,w]])tj(A,P,a,b,-.6,H,0,.1);for(const[a,b]of[[0,.5],[xs(10.75),xs(10.25)]])tj(A,S,a,b,-.6,H,0,.1);lateral(A,P,-.1,-.12,.1,-.6,H,-1,TJ,1.84,1.28);
  tj(A,P,-.12,w,H-.17,H+.05,-.22,.14);tj(A,S,0,D+.02,H-.17,H+.05,-.22,.14);cx(A,P,w-.22,w,H-.17,H+.05,-D,-.2,TJ,1.84,1.28);
  const janela=(Q,[a,b,y0,y1])=>{vao(B.par,Q,[a,b,y0,y1],.16,0xb9e8cc);const e=.17;tj(A,Q,a-e,b+e,y1,y1+e,0,.07);tj(A,Q,a-e,b+e,y0-e,y0,0,.07);tj(A,Q,a-e,a,y0,y1,0,.07);tj(A,Q,b,b+e,y0,y1,0,.07);q4(B.liso,Q,a,b,y0,y1,-.15,0x3b4a4c);const n=Math.max(4,Math.round((b-a)/.42)),p=(b-a)/n;for(let i=1;i<n;i++)cx(B.liso,Q,a+p*i-.018,a+p*i+.018,y0,y1,-.15,-.1,0x9fc4ad,9,9,0);for(const t of[1/3,2/3]){const y=y0+(y1-y0)*t;cx(B.liso,Q,a,b,y-.018,y+.018,-.15,-.09,0x9fc4ad,9,9,0)}if(alto)for(let i=0;i<n;i+=3)q4(B.liso,Q,a+p*i+.02,a+p*(i+1)-.02,y0+(y1-y0)/3+.02,y0+(y1-y0)*2/3-.02,-.145,i%2?0x6d8084:0x55666a)};
  JF.forEach(j=>janela(P,j));JS.forEach(j=>janela(S,j));
  const porta=(Q,h)=>{const[a,b,y0,y1]=h;vao(B.par,Q,h,.3,VE);cx(B.reb,Q,a-.05,b+.05,.18,.38,0,.12,0xb5b0a4);cx(B.liso,Q,a,b,2.7,2.78,-.26,-.1,VQ);q4(B.liso,Q,a,b,2.78,3.12,-.2,0x4f6257);const n=8;for(let i=0;i<=n;i++){const x=a+(b-a-.03)*i/n;cx(B.liso,Q,x,x+.03,2.78,3.12,-.2,-.16,VG,9,9,0)}const m=(a+b)/2;for(const x of[a,m-.04,b-.08])cx(B.liso,Q,x,x+.08,y0,2.72,-.24,-.12,VG);q4(G,Q,a,m,y0,2.7,-.2,0xffffff);q4(G,Q,m,b,y0,2.7,-.16,0xffffff)};
  F.forEach(h=>porta(P,h));FS.forEach(h=>porta(S,h));sala(B,L,P,.25,w-.25,6.5,.36,3.9,'racao',0x6a6a6a,0x555555);
  // prateleiras de vidros no vao da direita e sacos brancos no da esquerda
  cx(B.liso,P,6.6,10.9,.36,2.9,-3,-2.7,0x3b2f26);fig(L,P,'remedio',6.6,10.9,.4,2.9,-2.68,0x8f8f8f);const BC=[0xe6e3d8,0xd9d5c8,0xc9c4b4,0xe9e7de];
  for(const[x,d,n]of[[2.3,-1.7,4],[3.2,-1.6,5],[4.2,-1.6,5],[2.8,-2.4,7],[3.8,-2.4,7],[4.7,-2.3,6],[7.6,-1.5,3],[8.6,-1.5,4]])pilha(B,d>-2?L:null,P,det,x,d,.4,det?n:n>>1,BC,r,.9,.16,.55);cx(B.liso,P,1.6,2.1,.38,.9,-1,-.6,0xa8322a);cx(B.liso,P,2.4,2.95,.38,.85,-.95,-.55,0xb08a58);
  // placas: moldura verde, face do atlas
  cx(B.liso,P,.5,w-.4,3.15,5.02,.08,.46,VQ);fig(L,P,'frente',.58,w-.48,3.22,4.95,.467);cx(B.liso,S,xs(10.2),xs(.35),3.15,5.02,.08,.42,VG);fig(L,S,'lado',xs(10.12),xs(.43),3.22,4.95,.427);
  for(const x of[2.5,4.9,7.3,9.6]){const a=P.p(x,5,.4),b=P.p(x+.35,5.5,1.05),c=P.p(x+.42,5.46,1.2);cano(B.liso,a,b,.022,0xb9c8a8,5);cano(B.liso,b,c,.022,0xb9c8a8,5);B.liso.geo(new T.CylinderGeometry(.14,.14,.34,alto?12:7).rotateZ(PI/2),P.m(x+.45,5.36,1.24),0x9a948a);B.liso.geo(new T.BoxGeometry(.3,.03,.2),P.m(x+.45,5.25,1.16,.6),0xe9e6da)}
  fig(L,P,'n160',5.68,6.12,2.5,2.74,.106);
  // portinha verde do fundo, padrao de luz e antena
  cx(B.liso,S,xs(16.9),xs(15.8),.26,2.75,0,.05,0x3f9a68);cx(B.liso,S,xs(16.78),xs(15.92),.3,2.65,.05,.07,0x57b583);cx(B.liso,S,xs(15.2),xs(14.8),1.2,1.75,0,.1,0x9fd9b8);cano(B.metal,S.p(xs(11.5),H,-.3),S.p(xs(11.5),H+1.6,-.3),.02,0xffffff,5);for(let i=0;i<4;i++)cano(B.metal,S.p(xs(11.5)-.5+i*.1,H+1.1+i*.15,-.3),S.p(xs(11.5)+.5-i*.1,H+1.1+i*.15,-.3),.012,0xffffff,4);
  // carrinhos na porta, poste fino da placa e a placa redonda (de costas) na esquina
  carrinho(B,P,5.35,.75,.24,det);carrinho(B,P,10.9,.7,.24,det);I.obs.push([P.p(5.35,0,.75),.45],[P.p(10.9,0,.7),.45]);
  cano(B.liso,P.p(2.05,.2,2.5),P.p(2.05,3.1,2.5),.04,0x5a4238,7);cx(B.liso,P,2.03,2.07,2.45,3.05,2.24,2.76,0xc9cccc);
  cano(B.metal,P.p(.25,.2,1.7),P.p(.25,2.7,1.7),.035,0xffffff,7);B.liso.geo(new T.CylinderGeometry(.3,.3,.03,18).rotateX(PI/2),P.m(.25,2.6,1.75),0x4a4f54);I.obs.push([P.p(2.05,0,2.5),.12],[P.p(.25,0,1.7),.12])}

// ---------- 3. predio cinza: La Vita, Norte Ambiental e Drogaria Minas-Brasil ----------
function cinza(w0,B,I,L,G,E,A,det,r){const w=20,D=22,H=11.5,alto=det>1,f=w0.quadro(626.4+w/2),P=plano(f.pt(-LF,0,-w/2),f.F,f.R),VM=0xc81d25,CI=0xc3cbd4,W=0xf1f2f2,yv=4.55,yt=9.35,x0=.5,x1=17.6;
  corpo(B,P,w,D,H,CI,[-1,1]);chapa(B.reb,P,0,w,-D,0,H-.3,0x9b958b);chapa(B.par,P,0,w,-D,0,H-.35,0x6a6a68,-1);for(const[a,b,c,e]of[[-.06,w+.06,-.25,.07],[-.06,.18,-D,-.2],[w-.18,w+.06,-D,-.2]])cx(B.liso,P,a,b,H-.02,H+.1,c,e,0x5a6168);
  // pastilha branca em volta do pano de vidro
  const ps=(a,b,c,e)=>q4(A,P,a,b,c,e,0,0xf2f4f6,[a/2.1,c/2.1,b/2.1,e/2.1]);ps(0,w,yt,H);ps(0,x0,3,yt);ps(x1,w,3,yt);ps(x0,x1,3,yv);
  const n=9,p=(x1-x0)/n,R=[0,.2,.4,.6,.79,1],h=yt-yv;for(let i=0;i<n;i++)for(let j=0;j<5;j++){const t=((i*7+j*3)%5-2)*.0035,a=x0+p*i,b=a+p,c=yv+h*R[j],e=yv+h*R[j+1],N=P.N.clone().addScaledVector(P.U,t).add(V(0,-t*.7,0)).normalize();E.quad(P.p(a,c,.05),P.p(b,c,.05),P.p(b,e,.05),P.p(a,e,.05),N,uvR('vidro',i/n,R[j],(i+1)/n,R[j+1]))}
  for(let i=0;i<=n;i++)cx(B.liso,P,x0+p*i-.025,x0+p*i+.025,yv,yt,0,.085,0x767c82,9,9,0);for(const k of R)cx(B.liso,P,x0,x1,yv+h*k-.025,yv+h*k+.025,0,.08,0x767c82,9,9,0);
  // terreo
  const F=[[.75,2.15,.3,2.4],[4.4,9.4,.34,3.1],[10.6,17.1,.34,3.1]];parede(B.par,P,0,w,-1.2,3.1,F,W);for(const q of F)vao(B.par,P,q,q[0]<1?1.4:.4,0xd5d8da);
  chapa(B.reb,P,.75,2.15,-1.4,0,.3,0x8b867d);cx(B.liso,P,.75,1.5,.3,2.4,-1.4,-1.3,0x6d747a);cx(B.liso,P,1.5,2.15,.3,2.4,-1.4,-1.25,0xe2e5e6);cx(B.liso,P,1.55,1.75,1.4,1.7,-1.25,-1.2,0x2f3336);
  sala(B,L,P,3.6,w-.2,6,.34,3.2,'remedio',0x8c8c8c,0x747474);
  // prateleiras no meio da loja, balcao vermelho e cartazes
  for(const x of[5.2,7.4,11.6,14,16])cx(B.liso,P,x,x+1.3,.34,1.75,-3.6,-3,0xe9ebeb),fig(L,P,'remedio',x+.03,x+1.27,.45,1.72,-2.985,0xd0d0d0,uvR('remedio',(x*.13)%.7,0,(x*.13)%.7+.28,.62));cx(B.liso,P,12.4,16.4,.34,1.35,-5,-4.5,VM);
  for(const q of F.slice(1)){cx(B.liso,P,q[0],q[1],2.72,3.1,-.36,-.06,0xc4c8ca);if(alto)for(let x=q[0]+.1;x<q[1];x+=.2)cx(B.liso,P,x,x+.07,2.74,3.08,-.06,-.045,0x8f9599,9,9,0);const m=q[0]+(q[1]-q[0])*(q[0]<5?.5:.42);for(const x of[q[0],m,q[1]-.06])cx(B.liso,P,x,x+.06,.34,2.72,-.3,-.22,0xd5d8da);q4(G,P,q[0],m,.34,2.72,-.26,0xffffff);cx(B.reb,P,q[0],q[1],.18,.36,0,.12,0xb5b0a4)}
  // testeira vermelha, placa branca, selo redondo e pilares
  cx(B.liso,P,2.95,9.75,3.1,4.5,0,.55,VM);cx(B.liso,P,18.35,w,3.1,4.5,0,.55,VM);cx(B.liso,P,9.7,18.4,3.02,4.58,0,.78,0xf3f4f4);fig(L,P,'droga',10.1,18,3.14,4.46,.79);chapa(B.liso,P,2.95,w,0,.5,3.098,0x9a9c9e,-1);
  fig(L,P,'selo',4.6,5.75,3.25,4.4,.58);B.liso.geo(new T.CylinderGeometry(.575,.575,.05,alto?26:12).rotateX(PI/2),P.m(5.175,3.825,.55),0xe9e9e6);
  for(const[a,b]of[[9.5,10.5],[17.2,18]])cx(B.liso,P,a,b,-.4,3.1,0,.5,VM);cx(B.liso,P,18,18.9,-.4,3.1,0,.3,W);cx(B.liso,P,19.3,w,-.4,3.1,0,.3,VM);
  cx(B.liso,P,.35,2.85,2.05,4.5,.05,.3,0xdfe2e2);fig(L,P,'vita',.4,2.8,2.1,4.46,.307);
  // motos em frente e o poste com transformador
  for(const[x,t]of[[2.2,.25],[3.5,.1],[4.9,-.15],[6.2,.1],[12.4,.05],[13.5,-.1]].slice(0,det?6:4))I.moto.push(f.m(-11.35,.05,x-w/2,-1.571+t,1));
  const x=2.6,d=2.35,Y=5.7;poste(B,L,P,x,d,9.4,det,0);I.obs.push([P.p(x,0,d),.32]);cx(B.reb,P,x-1.1,x+1.1,8.85,8.98,d-.06,d+.06,0x8d8a82);
  B.liso.geo(new T.CylinderGeometry(.4,.38,.95,alto?18:9),P.m(x+.62,Y+.9,d+.1),0xe4e7e8);for(let i=0;i<(alto?7:3);i++)cx(B.liso,P,x+.98,x+1.18,Y+.5,Y+1.25,d-.22+i*.09,d-.2+i*.09,0xcfd4d6);cx(B.liso,P,x+.1,x+.35,Y+.75,Y+.95,d-.05,d+.15,0x6a7074);
  for(let i=0;i<4;i++){const a=x+.35+i*.2;B.liso.geo(new T.CylinderGeometry(.04,.055,.3,6),P.m(a,Y+1.52,d+.1),0x3a2d28);fio(B,P.p(a,Y+1.66,d+.1),P.p(x-.9+i*.6,8.98,d),-.3,.03,4)}for(let i=0;i<4;i++)B.liso.geo(new T.CylinderGeometry(.045,.06,.2,6),P.m(x-.95+i*.62,9.08,d),0x3c4a52);
  cx(B.liso,P,x-.2,x+.2,4.35,4.65,d+.16,d+.4,0x1c1d1f);
  // fios: do poste da esquina ate este, e dos dois ate a linha do outro lado da avenida
  const c0=w0.quadro(602.75),a=(y,k=0)=>c0.pt(-12.65+k,y,0),b=(y,k=0)=>P.p(x+k*.2,y,d+k),O=w0.f.flo||0,po=s=>{const g=Math.round((s+O)/28)*28-O;return w0.quadro(g)};
  for(const[y,s]of[[6.2,.7],[5.9,.8],[5.6,.9]])fio(B,a(y),b(y),s,.05);for(const[k,y]of[[-.9,9.1],[-.3,9.1],[.9,9.1]])fio(B,P.p(x+k,y,d),po(644).pt(14.3+k*.6,8.3),.9,.035,10);fio(B,a(7.4),po(616).pt(14.3,7.9),.8,.05,10)}

// ---------- calcada da rua de lado, carroca e quem esta por ali ----------
function rua(w0,B,I,L,det,r){const f=w0.quadro(609);
  for(const[a,b,D]of[[-5.45,-4.9,17],[4.9,5.45,23]])for(let l=0;l<D;l+=4){const e=Math.min(l+4,D);B.calc.quad(f.pt(-LF-l,.225,a),f.pt(-LF-l,.225,b),f.pt(-LF-e,.225,b),f.pt(-LF-e,.225,a),UP,[a/3,l/3,b/3,e/3])}
  for(const q of[-1,1]){const a=q*5,b=q*6.6,g=(l,y,k)=>f.pt(l,y,k);B.pedraF.quad(g(-LF,.246,a),g(-LF,.246,b),g(-12.2,.246,b),g(-12.2,.246,a),UP,[0,0,.55,.95]);B.reb.quad(g(-LF-1.2,0,a),g(-12.2,0,a),g(-12.2,.246,a),g(-LF-1.2,.246,a),f.F.clone().multiplyScalar(-q),[0,0,.5,.03],0xd9d4c8)}
  // placa de PARE: de costas para a avenida
  {const Q=plano(f.pt(-12.9,0,-5.75),f.F.clone().negate(),f.R.clone().negate());cano(B.metal,Q.p(0,.2),Q.p(0,2.95),.04,0xffffff,7);B.liso.geo(new T.CylinderGeometry(.36,.36,.02,8).rotateY(PI/8).rotateX(PI/2),Q.m(0,2.6,.045),0x4a4f54);fig(L,Q,'pare',-.36,.36,2.24,2.96,.07);I.obs.push([Q.p(0,0),.12])}
  // carro prata na frente da farmacia
  {const m=w0.quadro(622.9).m(-11.15,.05,0,PI,1.05);m.cor=0xa4a9ad;I.hatch.push(m)}
  I.gente2.push(w0.quadro(615.6).m(-14.2,.24,0,2.4,1));I.gente3.push(w0.quadro(639.5).m(-13.8,.24,0,PI,1));
  carroca(w0,B,I,615.2,-11.5,det)}
// carroca parada com o burrinho, encostada no meio-fio
function carroca(w0,B,I,s,l,det){const f=w0.quadro(s),P=plano(f.pt(l,0,0),f.F,f.R),n=det>1?1:0,M=B.liso,PE=0x9a6a48,PC=0xc9a987,ES=0x3a2a22,cap=(a,b,R,c,R2=R)=>{cano(M,a,b,R,c,n?10:6,R2);for(const[p,q]of[[a,R],[b,R2]])M.geo(new T.IcosahedronGeometry(q*1.02,n),new T.Matrix4().setPosition(p),c)};
  // plataforma, tabuas, varais e rodas de pneu
  cx(M,P,-.9,1.3,.92,1.02,-.62,.62,0x7d6248);for(const d of[-.62,.56])cx(M,P,-.9,1.3,1.02,1.2,d,d+.06,0x5a4634);cx(B.liso,P,.95,1.3,1.02,1.4,-.56,.56,0x38606e);cano(M,P.p(0,.45,-.72),P.p(0,.45,.72),.04,0x2a2c2e,6);for(const d of[-.4,.4])cx(M,P,-.12,.12,.45,.93,d-.03,d+.03,0x2a2c2e);
  for(const d of[-.68,.68]){roda(M,P,0,.42,d,.38,.17,det,0x1b1b1d,0xb9b2a4);cano(M,P.p(1.2,.96,d*.75),P.p(3.35,1.05,d*.55),.032,0x6b4a30,5)}
  // burro
  const x=2.45,c=(X,Y,d=0)=>P.p(x+X,Y,d);cap(c(-.5,1.06),c(.42,1.08),.27,PE,.25);cap(c(.45,1.16),c(.86,1.55),.17,PE,.12);cap(c(.86,1.6),c(1.24,1.38),.13,PE,.085);M.geo(new T.IcosahedronGeometry(.095,n),P.m(x+1.27,1.36,0),PC);for(const d of[-.07,.07]){cano(M,c(.82,1.68,d),c(.78,1.98,d*1.9),.045,PE,5,.012);cano(M,c(.94,1.6,d*1.6),c(.96,1.6,d*1.75),.022,0x111111,5)}
  for(const[X,d,k]of[[-.55,-.15,-.05],[-.55,.15,.06],[.38,-.14,.03],[.38,.14,-.04]]){cano(M,c(X+k,.52,d),c(X,1.02,d),.055,PE,6,.1);cano(M,c(X+k*.6,.1,d),c(X+k,.54,d),.042,PC,6,.055);cano(M,c(X+k*.6+.01,.04,d),c(X+k*.6,.13,d),.065,ES,6,.05)}
  for(let i=0;i<5;i++)M.geo(new T.BoxGeometry(.12,.1,.05),P.m(x+.42+i*.1,1.38+i*.095,0,0,0,.8),ES);cano(M,c(-.74,1.12),c(-.86,.62),.03,ES,5,.045);cx(M,P,x-.06,x+.2,1.3,1.38,-.2,.2,0x4a3022);for(const d of[-.29,.29])cano(M,c(.06,1.36,d*.6),c(.06,.98,d),.022,0x2c1e18,4);M.geo(new T.TorusGeometry(.24,.045,5,n?14:8).rotateY(PI/2),P.m(x+.52,1.2,0,0,0,-.5),0x3a2820);
  I.obs.push([P.p(0,0),.85],[P.p(1.4,0),.6],[P.p(x+.3,0),.55])}
