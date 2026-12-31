// Avenida Florips, lado esquerdo de quem desce, s=646.6 a 685.8: Oral Centter, Americanas, Stylo Kids, Musical Vida e os dois acougues, com as fotos de Wesley
import * as T from '../lib/three.js';
import {tela,tex} from './texturas.js';
import {Malha,sorteador} from './util.js';
import {pegaKit} from './mundo.js';
const L=15.1,FT='"Saira Condensed",sans-serif',SS='Arial,Helvetica,sans-serif',MAO='"Segoe Script","Brush Script MT","Comic Sans MS",cursive',V=(x,y,z)=>new T.Vector3(x,y,z),UP=V(0,1,0),M4=()=>new T.Matrix4();
const TU=0x12a5ae,CZ=0x5c5b60,VM=0xb0141a;let M=null;
// ---------- atlas unico dos letreiros ----------
const RG={};
function atlas(S){const[c,g]=tela(S,S),e=S/2200;g.scale(e,e);let X=4,Y=4,A=0;const R=sorteador(77);
  const reg=(n,w,h,fn)=>{if(X+w>2196){X=4;Y+=A+6;A=0}A=Math.max(A,h);RG[n]=[(X+1)/2200,1-(Y+h-1)/2200,(X+w-1)/2200,1-(Y+1)/2200];g.save();g.translate(X,Y);g.beginPath();g.rect(0,0,w,h);g.clip();fn(w,h);g.restore();X+=w+6};
  const t=(s,x,y,h,k,m,p=800,f=FT,al='center')=>{g.font=`${p} ${h}px ${f}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=k;g.fillText(s,x,y,m)},q=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)},bo=(x,y,r,k)=>{g.fillStyle=k;g.beginPath();g.arc(x,y,r,0,7);g.fill()},po=(l,k)=>{g.fillStyle=k;g.beginPath();l.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));g.closePath();g.fill()},el=(x,y,a,b,k,r=0)=>{g.fillStyle=k;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
  const gra=(x0,x1,...cs)=>{const k=g.createLinearGradient(x0,0,x1,0);cs.forEach((c,i)=>k.addColorStop(i/(cs.length-1),c));return k};
  reg('oral',1200,260,()=>{const k=gra(0,280,'#6a5fd6','#2f86d6','#5a3fc0');g.strokeStyle=k;g.lineWidth=34;g.beginPath();g.arc(134,126,100,0,7);g.stroke();g.strokeStyle='#8b7cf0';g.lineWidth=8;g.beginPath();g.arc(134,126,112,2.4,5.2);g.stroke();
    g.strokeStyle='#39a0e6';g.lineWidth=20;g.lineCap='round';g.beginPath();g.arc(134,104,66,.45,2.5);g.stroke();t('ral',262,140,232,gra(262,540,'#2b8fe0','#2f6fd8'),290,700,SS,'left');t('Centter',552,140,220,gra(552,1190,'#3a63d2','#5b46c8','#7a55d8'),640,400,SS,'left')});
  reg('amer',800,260,(w,h)=>{q(0,0,w,h,'#b8161c');t('AMERICANAS',400,72,104,'#fff',740,700,SS);q(30,132,740,12,'#fff');t('express',566,196,92,'#fff',400,'italic 500',SS)});
  reg('gem',1020,220,(w,h)=>{q(0,0,w,h,'#c9a67c');for(let i=0;i<9;i++)q(0,i*25,w,2,'rgba(110,70,40,.35)');for(let i=0;i<160;i++)q(R()*w,R()*h,40+R()*160,1.5,`rgba(${R()<.5?'120,80,48':'236,208,170'},.35)`);
    po([[0,140],[150,150],[90,220],[0,220]],'#4f8a34');for(let i=0;i<14;i++)el(20+R()*90,180+R()*34,24,10,i%2?'#6fae48':'#3f7a2c',R()*3);po([[60,30],[118,20],[150,210],[96,214]],'#b8bcc0');for(let i=0;i<4;i++)el(140+i*18,196-i*6,18,14,'#d8402e');
    for(let i=0;i<5;i++)el(930-i*8,130+i*22,130,20,i%2?'#e2808a':'#cf5560',-.06);for(let i=0;i<5;i++)el(930-i*8,126+i*22,110,5,'#f3c6c2',-.06);el(900,50,72,36,'#b83a48',.1);el(890,46,40,20,'#efc2bf',.1);el(990,48,42,34,'#7c2a38');po([[812,30],[840,20],[790,220],[760,220]],'#c22a3a');
    po([[352,34],[690,26],[704,176],[366,188]],'#c0203a');po([[330,164],[380,160],[366,200],[340,196]],'#8a1528');po([[676,150],[720,146],[712,186],[690,184]],'#8a1528');g.save();g.translate(528,108);g.rotate(-.03);t('CASA DE CARNES',0,-44,48,'#fff',300,700);t('DAS GÊMEAS',0,20,82,'#fff',318);g.restore();
    for(const[x,s]of[[298,1],[760,-1]]){g.save();g.translate(x,0);g.scale(s,1);const k='#241a1c';bo(0,42,15,k);el(4,54,12,20,k);po([[-20,70],[18,70],[13,104],[24,142],[-22,142],[-12,104]],k);po([[-20,72],[-13,72],[-26,116],[-6,112],[-6,118],[-34,122]],k);po([[16,72],[24,76],[28,128],[22,130]],k);po([[-14,140],[-2,140],[-5,206],[-11,206]],k);po([[4,140],[17,140],[13,206],[7,206]],k);q(-15,202,12,6,k);q(5,202,12,6,k);g.restore()}});
  reg('ivan',1000,220,(w,h)=>{q(0,0,w,h,'#c5202a');q(12,12,w-24,h-24,'#f2d21c');po([[12,12],[150,12],[118,64],[158,110],[118,164],[150,208],[12,208]],'#c5202a');for(const[y,c]of[[44,'#e07a6a'],[104,'#d6503e'],[164,'#eaa088']]){el(80,y+8,48,20,'#5f9a3a');el(80,y,46,21,c);el(80,y-3,34,8,'#f6d9cc');el(66,y+4,14,5,'#8f1d22')}
    t('AÇOUGUE',500,46,56,'#c5202a',330,700,SS);t('IVÂNIO',478,136,148,'#c5202a',590,400,'Georgia,"Times New Roman",serif');
    po([[800,12],[988,12],[988,208],[838,208],[812,170],[846,120]],'#c5202a');const b='#f7f2ea',k='#c5202a';el(902,116,38,48,b);el(902,152,34,24,'#f0b8ac');bo(890,152,5,k);bo(914,152,5,k);el(850,84,24,12,b,.35);el(954,84,24,12,b,-.35);po([[874,72],[856,38],[868,34],[892,64]],b);po([[930,72],[948,38],[936,34],[912,64]],b);el(886,104,7,9,'#2a1a1a');el(918,104,7,9,'#2a1a1a');el(926,90,14,18,'#8f1d22',.4);
    q(792,176,180,24,'#f2d21c');t('CARNES SELECIONADAS',882,189,19,k,170,700,SS)});
  const lis=(w,h)=>{const c=['#f0a9c8','#fbf7fb','#93cfe8','#fbf7fb','#bda6e0','#fbf7fb','#a4dccb','#fbf7fb'];for(let i=0;i*30<w;i++)q(i*30,0,30,h,c[i%8]);q(0,0,w,10,'#fff');q(0,h-10,w,10,'#fff')};
  // ursinho simples: bolas marrons com laco
  const urso=(x,y,s)=>{g.save();g.translate(x,y);g.scale(s,s);const a='#8a5430',b='#c99a6a';bo(-34,-66,17,a);bo(34,-66,17,a);bo(-34,-66,9,b);bo(34,-66,9,b);el(0,30,40,44,a);el(0,34,24,30,b);el(-42,18,13,24,a,.5);el(42,18,13,24,a,-.5);bo(-28,72,18,a);bo(28,72,18,a);bo(-28,74,9,b);bo(28,74,9,b);el(0,-36,44,40,a);el(0,-24,21,16,b);el(0,-31,7,5,'#2a1a14');bo(-16,-44,5,'#2a1a14');bo(16,-44,5,'#2a1a14');g.strokeStyle='#2a1a14';g.lineWidth=3;g.beginPath();g.arc(0,-24,8,.3,2.8);g.stroke();po([[0,6],[-24,-5],[-24,17]],'#3aa0d8');po([[0,6],[24,-5],[24,17]],'#3aa0d8');bo(0,6,6,'#1f78b0');g.restore()};
  const cl=['#d8307a','#e8a21c','#2f9ad2','#7a3fa8','#3aa24a'],nome=(x,y,h,d)=>{[...'Stylo'].forEach((s,i)=>{g.font=`800 ${h}px ${SS}`;t(s,x,y,h,cl[i],999,800,SS,'left');x+=g.measureText(s).width+d});return x};
  reg('styl',960,260,(w,h)=>{lis(w,h);po([[130,10],[640,10],[600,250],[150,250]],'rgba(255,255,255,.72)');nome(170,96,150,5);[...'KIDS'].forEach((s,i)=>t(s,410+i*62,204,76,['#2f9ad2','#3aa24a','#e8a21c','#d8307a'][i],70,800,SS));urso(800,128,1.22)});
  reg('stll',290,260,(w,h)=>{lis(w,h);nome(16,92,74,1);t('KIDS',120,168,44,'#2f9ad2',120,800,SS);urso(236,140,.62)});
  reg('osub',620,80,()=>t('Clínicas Odontológicas',310,42,62,'#f2f3f4',610,400,SS));
  const pt=(w,h,cs,n)=>{q(0,0,w,h,'#24262a');for(let j=0;j<n;j++){const y0=j*h/n,a=h/n;q(0,y0,w,a,'#3a3c40');for(let x=4;x<w-8;){const l=8+R()*20,k=a*(.45+R()*.35);q(x,y0+a-8-k,l,k,cs[R()*cs.length|0]);q(x+1,y0+a-8-k*.62,l-2,k*.2,'rgba(255,255,255,.55)');x+=l+2}q(0,y0+a-8,w,5,'#cfd2d4');q(0,y0+a-3,w,3,'#c5202a')}q(0,0,w,h,'rgba(12,14,18,.28)')};
  reg('prat',600,420,(w,h)=>pt(w,h,['#c5202a','#e8b62c','#2f78b8','#e9e6dc','#3c8a50','#8a4aa0','#e47a2c','#1d2024','#d86a9a'],6));
  reg('inst',760,420,(w,h)=>{q(0,0,w,h,'#2a2d31');for(let i=0;i<20;i++)q(0,i*22,w,2,'rgba(255,255,255,.05)');
    for(let i=0;i<9;i++){const x=46+i*48,c=['#a8642c','#d9a45a','#7a1c1c','#1a1a1c','#c98436'][i%5];q(x-4,40,8,96,'#5a3a22');q(x-7,28,14,20,'#2a1a10');el(x,152,19,20,c);el(x,184,25,26,c);bo(x,166,8,'#120d0a')}q(20,24,440,5,'#8d9296');
    for(const y of[262,324]){q(20,y,420,40,'#111214');for(let i=0;i<34;i++)q(26+i*12,y+16,10.6,22,'#f1efe8');for(let i=0;i<34;i++)if(i%7!=2&&i%7!=6)q(33+i*12,y+16,6,13,'#0d0d0e')}q(150,378,150,34,'#0d0e10');t('CASIO',225,396,28,'#e9eaec',130,800,SS);
    for(const[x,y,r]of[[560,330,54],[652,330,54],[606,250,34],[690,250,30]]){el(x,y,r,r*.95,'#b0242c');el(x,y,r*.86,r*.82,'#eeece6')}el(530,214,44,9,'#d6b04a',-.2);el(716,200,40,8,'#d6b04a',.2);for(let i=0;i<4;i++){q(486+i*66,40,52,92,'#16181b');bo(512+i*66,104,18,'#3a3d42');bo(512+i*66,64,9,'#3a3d42')}});
  reg('arco',300,420,(w,h)=>{q(0,0,w,h,'#ece2d8');['#d98a96','#e9b878','#f0dc9a','#a9cfa8','#94bfd8','#b9a2cf'].forEach((k,i)=>{g.strokeStyle=k;g.lineWidth=15;g.beginPath();g.arc(150,200,126-i*15,Math.PI,0);g.lineTo(276-i*15,300);g.moveTo(24+i*15,200);g.lineTo(24+i*15,300);g.stroke()});for(const[x,c]of[[70,'#f2f0ee'],[232,'#e6a9b8']]){bo(x,214,11,'#cfae94');po([[x-12,228],[x+12,228],[x+30,320],[x-30,320]],c);q(x-9,320,5,46,'#b89a84');q(x+4,320,5,46,'#b89a84')}q(0,370,w,50,'#c9b9a8')});
  reg('plan',260,420,(w,h)=>{for(let i=0;i<7;i++){const x=24+i*35,a=30+R()*110;g.strokeStyle='#5f7a34';g.lineWidth=5;g.beginPath();g.moveTo(x,h);g.lineTo(x+(R()-.5)*14,a);g.stroke();for(let y=a;y<h-40;y+=22)for(const s of[-1,1])el(x+s*17,y+R()*12,22,5,['#4f8a34','#6aa544','#3a6d2a'][R()*3|0],s*-.6)}});
  reg('disc',430,430,()=>{const c=215;bo(c,c,213,'#101114');for(let i=0;i<30;i++){const a=i/30*6.2832,b=.066,r0=150,r1=205;po([[c+Math.cos(a-b)*r0,c+Math.sin(a-b)*r0],[c+Math.cos(a-b)*r1,c+Math.sin(a-b)*r1],[c+Math.cos(a+b)*r1,c+Math.sin(a+b)*r1],[c+Math.cos(a+b)*r0,c+Math.sin(a+b)*r0]],'#f4f3ee')}bo(c,c,146,'#c21d20');g.save();g.translate(c,c);g.rotate(-.16);g.strokeStyle='#5a0c0c';g.lineWidth=9;g.lineJoin='round';for(const[s,y,h,m]of[['Musical',-38,84,262],['Vida',46,104,210]]){g.font=`italic 800 ${h}px ${MAO}`;g.textAlign='center';g.textBaseline='middle';g.strokeText(s,0,y,m);t(s,0,y,h,'#ffd91c',m,'italic 800',MAO)}g.restore()});
  reg('acou',620,430,(w,h)=>{q(0,0,w,h,'#22211f');q(0,0,w,70,'#151515');q(0,70,w,170,'#6d6a64');for(let x=0;x<w;x+=30)q(x,70,1.5,170,'#55524d');q(30,84,w-60,6,'#b8bcc0');for(let i=0;i<13;i++){const x=48+i*42,l=60+R()*66;q(x+10,88,3,12,'#d0d3d6');el(x+11,100+l/2,16,l/2,['#a82a30','#c4545a','#8f1d24','#d98a86'][i%4]);el(x+6,100+l/2,4,l/2.6,'#f0cfc6')}q(20,256,w-40,96,'#dfe6e8');q(28,264,w-56,56,'#8a3a3c');for(let i=0;i<16;i++)el(50+i*35,300,18,14,['#c23a42','#d9727a','#a3262e','#efb9b2'][i%4]);q(20,350,w-40,80,'#cfd3d4');q(20,350,w-40,5,'#8f9698');q(470,96,90,54,'#111')});
  reg('velh',700,330,(w,h)=>{q(0,0,w,h,'#cf4420');for(let i=0;i<30;i++)q(R()*w,R()*h,60+R()*120,20+R()*40,`rgba(${R()<.5?'214,84,52':'150,34,20'},.25)`);for(let i=0;i<9;i++){const x=40+R()*(w-140),y=50+R()*(h-120);po([[x,y],[x+30+R()*60,y+R()*20],[x+40+R()*40,y+26+R()*30],[x+R()*20,y+20+R()*30]],'#e9e2d6')}for(let i=1;i<4;i++)q(i*w/4,0,3,h,'rgba(90,20,12,.6)')});
  reg('cart',200,330,(w,h)=>{q(0,0,w,h,'#c5202a');for(let i=0;i<40;i++)q(R()*w,R()*74,7,7,['#f3c21c','#fff','#e8762c'][i%3]);t('oferta do dia',100,94,36,'#fff',180,700,SS);for(let j=0;j<3;j++)for(let i=0;i<3;i++){q(14+i*60,120+j*68,52,58,'#f6f2ea');q(14+i*60,120+j*68,52,15,'#8f1d22');q(20+i*60,154+j*68,40,16,'#f3c21c')}});
  reg('ofer',420,60,(w,h)=>{q(0,0,w,h,'#c5202a');[...'ofertadodia'].forEach((s,i)=>{q(8+i*37,8,32,44,'#d8434a');t(s,24+i*37,30,40,'#fff',30,700,SS)})});
  reg('n80',110,200,()=>{t('8',55,54,132,'#f6f7f7',100,800,SS);t('0',55,150,132,'#f6f7f7',100,800,SS)});reg('n54',120,70,()=>t('54',60,38,70,'#eceeee',110,700,SS));
  reg('azul',240,240,(w,h)=>{q(0,0,w,h,'#c4c6c4');for(let i=0;i<4;i++)for(let j=0;j<6;j++){const v=226+R()*14|0;q(i*60+1.5,j*40+1.5,57,37,`rgb(${v},${v},${v-3})`)}for(let i=0;i<6;i++)q(R()*w,R()*h,3,30+R()*50,'rgba(120,110,96,.25)')});
  reg('pint',900,110,(w,h)=>{q(0,0,w,h,'#c6ad93');t('AÇOUGUE IVÂNIO',330,58,88,'#a4715a',620,700,SS);t('CARNES SUÍNAS',770,34,38,'#4a3a34',240,'italic 700');t('E BOVINAS',770,78,38,'#4a3a34',200,'italic 700')});
  reg('prec',150,240,(w,h)=>{q(0,0,w,h,'#c6ad93');['PREÇO','BOM','É','AQUI!'].forEach((s,i)=>t(s,75,36+i*56,50,'#5a4238',130,'italic 700'))});
  reg('totm',90,300,(w,h)=>{q(0,0,w,h,'#eceae4');q(8,10,74,60,'#1d2024');for(let i=0;i<9;i++)q(12,90+i*20,40+R()*26,8,'#8d9296');q(8,276,74,16,'#c5202a')});
  if(Y+A>2200)console.warn('atlas cheio',Y+A);return tex(c,{rep:false,an:16})}
const mats=S=>M??=(()=>{const a=atlas(S);return{at:new T.MeshStandardMaterial({map:a,emissiveMap:a,emissive:0xffffff,emissiveIntensity:.12,roughness:.6,alphaTest:.45,side:T.DoubleSide}),vd:new T.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.34,depthWrite:false,roughness:.05,metalness:.1})}})();
// ---------- ferramentas: x corre para a direita de quem olha da rua, y sobe, z vem para a rua (0 = fachada) ----------
const ESC={par:[9,9],tij:[2.4,1.6],reb:[5,5],mad:[3,3]};
function obra(w0,B,A,G,s,W){const f=w0.quadro(s+W/2),P=(x,y,z)=>f.pt(-L+z,y,x-W/2),m=(x,y,z,ry=0)=>f.m(-L+z,y,x-W/2,ry),n={f:f.R,r:f.R.clone().negate(),d:f.F,e:f.F.clone().negate(),t:UP,b:V(0,-1,0)},o={f,W,P,m,n};
  // bloco: f frente, r fundo, e esquerda, d direita, t topo, b baixo
  o.bl=(k,x0,x1,y0,y1,z0,z1,c=0xffffff,fa='fedt')=>{const Q=B[k],[a,b]=ESC[k]||[1,1];for(const q of fa){
    if(q=='f'||q=='r'){const z=q=='f'?z1:z0;Q.quad(P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z),n[q],[x0/a,y0/b,x1/a,y1/b],c)}
    else if(q=='e'||q=='d'){const x=q=='e'?x0:x1;Q.quad(P(x,y0,z0),P(x,y0,z1),P(x,y1,z1),P(x,y1,z0),n[q],[z0/a,y0/b,z1/a,y1/b],c)}
    else{const y=q=='t'?y1:y0;Q.quad(P(x0,y,z0),P(x1,y,z0),P(x1,y,z1),P(x0,y,z1),n[q],[x0/a,z0/b,x1/a,z1/b],c)}}};
  o.li=(...a)=>o.bl('liso',...a);
  o.ft=(r,x0,x1,y0,y1,z)=>A.quad(P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z),n.f,RG[r]);
  // desenho na lateral: 'e' olha para a esquerda, 'd' para a direita
  o.la=(r,x,z0,z1,y0,y1,q)=>q=='e'?A.quad(P(x,y0,z0),P(x,y0,z1),P(x,y1,z1),P(x,y1,z0),n.e,RG[r]):A.quad(P(x,y0,z1),P(x,y0,z0),P(x,y1,z0),P(x,y1,z1),n.d,RG[r]);
  o.vi=(x0,x1,y0,y1,z,c=0x262d30)=>G.quad(P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z),n.f,undefined,c);
  o.vl=(x,z0,z1,y0,y1,c=0x262d30)=>G.quad(P(x,y0,z0),P(x,y0,z1),P(x,y1,z1),P(x,y1,z0),n.d,undefined,c);
  o.cy=(k,r0,r1,h,x,y,z,c,ax='y',s=10)=>{const g=new T.CylinderGeometry(r0,r1,h,s);if(ax=='z')g.rotateZ(-Math.PI/2);if(ax=='x')g.rotateX(Math.PI/2);B[k].geo(g,m(x,y,z),c)};
  o.barra=(k,x0,y0,x1,y1,z,e,c)=>B[k].geo(new T.BoxGeometry(e,Math.hypot(x1-x0,y1-y0),e),m((x0+x1)/2,(y0+y1)/2,z).multiply(M4().makeRotationX(Math.atan2(x0-x1,y1-y0))),c);
  // predio com um vao no terreo
  o.corpo=(D,H,c,h0,h1,hy,rec,cd=c)=>{o.bl('par',0,W,-1.2,H,-D,-rec,cd,'edr');o.bl('par',0,W,hy,H,-rec,0,c,'fedb');o.bl('par',0,h0,-1.2,hy,-rec,0,c,'fed');o.bl('par',h1,W,-1.2,hy,-rec,0,c,'fed');o.bl('reb',0,W,H-.01,H,-D,0,0xa8a49b,'t');o.bl('reb',h0,h1,-1.2,.27,-rec,.03,0xc9c5bb,'tf')};
  // grade: moldura, montantes e barras retas ou inclinadas
  o.grade=(x0,x1,y0,y1,z,c,{p=2,v=0,g=.045,ps=.2}={})=>{const e=g*.62;for(const y of[y0,y1])o.li(x0,x1,y-g/2,y+g/2,z-g/2,z+g/2,c,'frtb');const w=(x1-x0)/p,h=y1-y0;for(let i=0;i<=p;i++)o.li(x0+i*w-g/2,x0+i*w+g/2,y0,y1,z-g/2,z+g/2,c,'fred');
    for(let i=0;i<p;i++){const a=x0+i*w,b=a+w;if(v)for(let x=a+ps;x<b-ps/2;x+=ps)o.li(x-e/2,x+e/2,y0,y1,z-e/2,z+e/2,c,'fred');else for(let t=-h;t<w;t+=ps*1.45){let u0=Math.max(0,t),u1=Math.min(w,t+h),q0=u0-t,q1=u1-t;if(u1-u0<.05)continue;if(i%2){u0=w-u0;u1=w-u1}o.barra('liso',a+u0,y0+q0,a+u1,y0+q1,z,e,c)}}};
  // janela com caixilho; g = barras da grade
  o.jan=(x,y,w,h,z,c=0xd9dbdc,g=0,vd=0x26323b,n=2)=>{o.li(x,x+w,y,y+h,z-.02,z+.012,vd,'f');const e=.05;for(const k of[y,y+h])o.li(x-e,x+w+e,k-e,k+e/2,z,z+.07,c,'ftbed');for(let i=0;i<=n;i++)o.li(x+w*i/n-e/2,x+w*i/n+e/2,y,y+h,z,z+.06,c,'fed');if(g)for(let i=1;i<g;i++)o.li(x+w*i/g-.012,x+w*i/g+.012,y,y+h,z+.05,z+.075,c,'fed')};
  return o}
// ---------- 1. Oral Centter ----------
function oral(o,al){const{li,bl}=o,me=0xc6cacd;o.corpo(14,9,0x454449,.45,5.55,4.3,3,0x64625f);
  li(.45,5.55,.27,4.3,-2.98,-2.95,0x5f6669,'f');for(const[x,q]of[[.46,'d'],[5.54,'e']])li(q=='d'?.4:5.54,q=='d'?.46:5.6,.27,4.3,-3,0,0x6d7477,q);li(.45,5.55,4.24,4.28,-3,0,0x3a3d42,'b');li(.45,5.55,.27,.285,-3,0,0xb9bdbd,'t');
  // recepcao: balcao, poltronas e luzes
  li(1.6,4,.28,1.35,-2.5,-2,0xe9e8e4,'fedt');li(1.6,4,.95,1.05,-1.99,-1.98,TU,'f');for(const x of[1.2,3,4.6])li(x,x+.5,4.18,4.23,-1.6,-1.1,0xfff4d8,'b');for(const x of[.8,1.5])li(x,x+.5,.28,.8,-1.2,-.7,0x2f7f86,'fedt');
  // moldura turquesa
  for(const[a,b]of[[.08,.46],[5.54,5.92]]){li(a,b,-.6,4.3,-.2,.14,TU,'fed');li(a,b,6,8,-.5,.14,TU,'fed')}li(.46,5.54,.2,.36,-.1,.06,TU,'ft');li(.08,5.92,7.4,8,-.5,.14,TU,'fb');
  // vidro do terreo e nuvens penduradas
  for(const x of[.5,1.62,4.38,5.5])bl('metal',x-.035,x+.035,.3,4.3,-.12,-.04,me,'fed');for(const y of[3.05,4.26])bl('metal',.5,5.5,y-.035,y+.035,-.12,-.04,me,'ftb');bl('metal',2.97,3.02,.3,3.05,-.1,-.05,me,'fed');o.vi(.5,5.5,.36,4.26,-.08);for(const x of[2.9,3.09])bl('metal',x-.015,x+.015,1.2,2,-.05,.02,0xe4e6e8,'fed');
  const nu=(x,y,z,s)=>{for(const[a,b,c,r]of[[0,0,0,.2],[-.2,-.03,.03,.14],[.2,-.02,0,.15],[.07,.08,.05,.15],[-.09,.06,-.04,.14]])o.f&&NUV(o,x+a*s,y+b*s,z+c*s,r*s);li(x-.006,x+.006,y,4.24,z-.006,z+.006,0xdadada,'fed')};nu(4.95,2.95,-.55,1.15);nu(5.05,2.35,-.8,1.3);if(al){nu(4.7,3.4,-1.2,1);nu(2.2,3.3,-1.4,1)}
  for(const[a,b,z]of[[4.5,5.5,-.4],[4.45,5.45,-.75],[.6,1.5,-.5]])o.ft('plan',a,b,.32,1.95,z);li(4.4,5.5,.28,.42,-.95,-.2,0xf1f0ec,'fte');li(.55,1.55,.28,.42,-.7,-.25,0xf1f0ec,'ftd');
  // caixa do letreiro, com borda e letras em relevo
  li(0,6,4.3,6.05,0,.85,CZ);li(0,6,4.3,4.31,0,.85,0x33353c,'b');for(const[a,b,c,d]of[[0,6,5.93,6.05],[0,6,4.3,4.4],[0,.1,4.4,5.93],[5.9,6,4.4,5.93]])li(a,b,c,d,.85,.91,0x5b5e69,'fedtb');for(let i=0;i<(al?6:3);i++)o.ft('oral',.82,5.22,4.95,5.9,.87+i*(al?.018:.036));o.ft('osub',2,4.35,4.56,4.86,.865);
  // ripas de madeira penduradas
  for(let i=0;i<8;i++){const x=1.62+i*.385;li(x,x+.2,3.92,4.3,.12,.78,i%2?0xb3652c:0xc07236,'fedb')}
  // andar de cima
  li(.46,5.54,6.05,7.4,-.5,-.46,0x24303a,'f');o.vi(.46,5.54,6.05,7.4,-.05,0x3a4c58);for(const x of[.5,1.72,4.36,5.5])bl('metal',x-.04,x+.04,6.05,7.4,-.08,.02,me,'fed');bl('metal',.46,5.54,6.05,6.12,-.08,.02,me,'ft');bl('metal',.46,5.54,7.34,7.4,-.08,.02,me,'fb');
  // platibanda com spots
  li(0,6,8,8.32,-.4,.95,0x23252b,'fedb');bl('par',0,6,8.32,9.25,-.4,.75,0x605e61,'fedt');li(0,6,9.2,9.3,-.45,.8,0x3a3c44);for(const x of[1.5,2.7,3.9,5.1]){li(x-.1,x+.1,7.95,8.01,.35,.6,0xffe9b0,'fbed');li(x-.13,x+.13,7.97,8.02,.32,.63,0x101114,'fed')}
  if(al)for(const x of[1.8,3,4.2])li(x-.07,x+.07,7.36,7.4,-.02,.1,0xf6eccb,'fb');o.ft('n80',5.52,5.94,2.15,2.95,.15)}
const ICO=[];const NUV=(o,x,y,z,r)=>o.B.liso.geo(ICO[0]??=new T.IcosahedronGeometry(1,1),o.m(x,y,z).scale(V(r,r*.72,r)),0xf6f7f8);
// ---------- 2. Americanas ----------
function americanas(o,al){const{li,bl}=o,be=0xe4cfb3,h0=4.9,h1=11.2;o.corpo(16,11,be,h0,h1,3.65,4.2);bl('reb',-.02,11.82,11,11.12,-.3,.08,0xb7ab9b);
  li(4.35,9.15,7.75,10.05,0,.12,0x8c2a1a,'edtb');o.ft('velh',4.35,9.15,7.75,10.05,.125);
  // brise branco de laminas
  li(.04,11.76,4.72,7,0,.5,0xa9aaa8,'fed');li(.04,11.76,4.62,4.78,0,.86,0xe9e9e6,'fedb');li(.04,11.76,6.98,7.06,0,.8,0xf1f1ee,'fedt');const n=al?14:8,p=2.2/n;for(let i=0;i<n;i++){const y=4.78+i*p;li(.04,11.76,y+p*.2,y+p*.78,.5,.8,0xf4f4f1,'fedtb')}for(let x=.04;x<11.8;x+=2.93)li(x-.03,x+.03,4.78,7,.48,.62,0xd6d6d2,'fed');
  // portao de chapa e remendo na parede
  li(2.75,3.85,.1,2.35,-.05,.03,0x2e3135,'fedt');for(let i=0;i<7;i++)li(2.82+i*.142,2.92+i*.142,.16,2.28,.03,.06,0x5d646a,'fed');li(2.86,2.92,1.05,1.2,.06,.1,0x1c1e20);li(.5,.72,1.55,1.75,0,.012,0x3a3029,'f');bl('par',0,4.7,-.6,.5,0,.015,0xb7a48f,'ft');
  bl('metal',4.62,4.68,.3,4.6,.02,.08,0x9a9c9c,'fed');li(4.55,4.72,3.3,3.5,0,.14,0xc9c7c0);
  // testeira
  li(4.76,11.34,3.55,4.6,0,.16,VM,'fedb');o.ft('amer',7.1,10.05,3.58,4.6,.27);li(7.08,10.07,3.55,4.62,.16,.26,0x9c1016);for(const x of[4.76,11.2])li(x,x+.14,-.4,3.55,-.2,.1,VM,'fed');
  // loja por dentro
  li(h0,h1,3.6,3.64,-4.2,0,0xd3d5d6,'b');li(h0,h1,.28,.29,-4.2,0,0xcfcbc2,'t');for(let i=0;i<3;i++)o.ft('prat',h0+i*2.1,h0+(i+1)*2.1,.28,2.9,-4.1);li(h0,h1,2.9,3.65,-4.12,-4.1,VM,'f');o.la('prat',h0+.03,-4.1,-.4,.28,2.8,'d');o.la('prat',h1-.03,-4.1,-.4,.28,2.8,'e');for(const x of[5.8,7.7,9.6])li(x,x+.18,3.54,3.58,-3.8,-.5,0xffffff,'b');
  for(const x of al?[6.3,8.6]:[]){o.la('prat',x,-3.4,-1.5,.28,1.9,'e');o.la('prat',x+.5,-3.4,-1.5,.28,1.9,'d');o.ft('prat',x,x+.5,.28,1.9,-1.48)}
  // vitrines
  o.ft('prat',5,6.85,.45,1.5,-.55);li(5,6.85,.28,.45,-.8,-.5,0x3a3d42,'ft');o.ft('prat',9.6,11.1,.3,1.9,-1);for(const[a,b]of[[h0,6.95],[9.35,h1]]){o.vi(a+.12,b,.36,3.55,-.05);for(const x of[a+.14,b])bl('metal',x-.04,x+.04,.3,3.55,-.1,0,0xd6d9da,'fed');bl('metal',a+.12,b,.28,.38,-.1,0,0xd6d9da,'ft');li(a+.16,b-.04,1.1,1.24,-.045,-.04,0xc5202a,'f')}
  li(h0+.14,6.9,2.5,2.95,-.045,-.04,0xf1f0ea,'f');li(h0+.3,6.7,2.62,2.83,-.04,-.036,0xc5202a,'f');o.ft('cart',10,10.95,1.35,2.95,-.035);li(8,9.2,2.95,3.3,-.6,-.55,VM);
  // cestoes de arame com a faixa vermelha, totens e tapete
  for(const[x,z]of[[7.15,-.75],[8.3,-.35]]){const a=x,b=x+1,c=z-.75;li(a,b,.5,.95,c,z,0x57606a,'t');for(let i=0;i<12;i++)li(a+.08+i*.07,a+.2+i*.07,.95,1.05+(i%3)*.06,c+.1+(i%4)*.13,c+.24+(i%4)*.13,[0xc5202a,0xe8b62c,0x2f78b8,0xf1efe8,0x3c8a50][i%5]);const k=al?9:4;for(let i=0;i<=k;i++){const t=a+(b-a)*i/k;li(t-.008,t+.008,.32,1.1,z-.012,z,0xc2c6c9,'fed');if(al)li(a-.012,a,.32,1.1,c+.75*i/k-.008,c+.75*i/k+.008,0xc2c6c9,'fe')}for(let i=0;i<=(al?6:3);i++){const y=.32+i*.78/(al?6:3);li(a,b,y-.008,y+.008,z-.01,z+.004,0xc2c6c9,'ft')}o.ft('ofer',a+.03,b-.03,.86,1.06,z+.012)}
  for(const[x,z]of[[7.02,.12],[9.42,.12]]){li(x-.28,x+.28,.24,2.05,z-.05,z,0xb9bcbd,'edtr');o.ft('totm',x-.28,x+.28,.24,2.05,z+.004)}li(7.2,9.2,.285,.3,-.6,.9,0x9c1a20,'tfed')}
// ---------- 3. Stylo Kids: loja e dois andares claros ----------
function stylo(o,al){const{li,bl}=o,cl=0xe3dccf,az=0x3a9bd2;const D=13;bl('par',0,5.2,-1.2,11,-D,-1.7,cl,'fedr');bl('par',0,5.2,3.6,4.2,-1.7,0,cl,'fedb');
  // terreo
  bl('par',0,.35,-1.2,3.6,-1.7,0,0xe9e6df,'fed');bl('par',4.9,5.2,-1.2,3.6,-1.7,0,0xf0eee8,'fed');bl('reb',.3,5,-1.2,.27,-1.7,.03,0xc9c5bb,'tf');bl('par',4,4.95,.2,3.6,-.6,-.1,0xe4dfd2,'fe');li(.35,.75,-.4,3,-.3,.12,az,'fed');li(3.7,4.05,-.4,3,-.3,.12,az,'fed');li(.35,4.05,2.75,3,-.3,.12,az,'fb');
  li(.6,3.8,.27,3,-1.69,-1.66,0xe9dfd4,'f');o.ft('arco',1.35,2.95,.3,2.75,-1.6);li(.6,3.8,2.97,3,-1.7,-.1,0xf2efe8,'b');for(const x of[1,3.3])man(o,x,-.75,x<2?0xe6a9b8:0x8fc0dc);man(o,2.2,-.95,0xf3efe6);
  o.vi(.75,3.7,.32,2.75,-.12,0x3a4a52);for(const x of[.78,2.2,3.67])bl('metal',x-.03,x+.03,.3,2.75,-.16,-.08,0xd4d7d9,'fed');li(.75,3.7,.27,.42,-.2,0,0x8a5a3a,'ft');
  // portinha amarela de grade
  li(4.15,4.8,.3,2.75,-.1,-.06,0x6a5a2a,'f');for(let i=0;i<5;i++)li(4.15+i*.15,4.2+i*.15,.3,2.75,-.06,-.02,0xd9b944,'fed');for(let i=0;i<8;i++)li(4.15,4.8,.3+i*.34,.35+i*.34,-.06,-.03,0xd9b944,'ftb');
  // testeira listrada, com a volta do lado esquerdo
  li(.02,4.55,2.95,4.18,0,.78,0xf3f1ee,'dtb');o.ft('styl',.02,4.55,2.95,4.18,.785);o.la('stll',.015,-.02,.785,2.95,4.18,'e');li(0,4.57,2.92,2.96,.7,.81,0xdadada,'fb');
  // primeiro andar com sacada de grade bege
  li(.02,5.18,4.15,4.3,-1.7,.62,0xe2dfd8,'fedtb');const g=0xe6ddbb;o.grade(.06,5.14,4.42,5.45,.56,g,{p:4,v:1,ps:al?.13:.26});li(.03,.09,4.42,4.47,-1.6,.56,g);li(.03,.09,5.42,5.48,-1.6,.56,g);li(5.11,5.17,5.42,5.48,-1.6,.56,g);if(al)for(let z=-1.5;z<.5;z+=.16)for(const x of[.06,5.14])li(x-.015,x+.015,4.42,5.45,z-.015,z+.015,g,'fred');
  for(let i=0;i<4;i+=2)for(let k=0;k<4;k++)o.barra('liso',.1+i*1.27,4.45+k*.25,.1+i*1.27+1.2,4.65+k*.25,.58,.03,g);
  o.jan(.7,4.3,1,2.35,-1.69,0x25201c,0,0x15171a,1);o.jan(2.5,5.1,1.7,1.4,-1.69,0xe2e4e4);
  // segundo andar: vidro verde
  li(.02,5.18,7.45,7.68,-1.7,.32,0xefece6,'fedtb');bl('par',0,.25,7.68,11,-1.7,.05,cl,'fed');li(.9,4.4,7.75,10,-1.68,-1.65,0x1d3b3c,'f');for(const x of[.9,2.05,3.2,4.4])bl('metal',x-.03,x+.03,7.7,10,-1.66,-1.58,0xc9cfd0,'fed');bl('metal',.9,4.4,9.95,10.03,-1.66,-1.58,0xc9cfd0,'fb');o.vi(.3,5.18,7.72,8.6,.24,0x5fb8a4);bl('metal',.28,5.18,8.58,8.64,.2,.27,0xd4d8d9,'ftbr');
  // laje saliente e platibanda de tijolo
  bl('par',-.02,5.22,11,11.28,-D,.75,0xe7e4dd,'fedb');bl('tij',.05,5.15,11.28,12.5,-D+1,.6,0xffffff,'fedr');bl('reb',.05,5.15,12.49,12.5,-D+1,.6,0xb08a78,'t');for(const x of[.05,2.5,4.95])bl('reb',x,x+.2,11.28,12.52,.58,.63,0xb3a89a,'fed')}
// manequim simples, sem rosto
function man(o,x,z,c){o.cy('liso',.02,.02,.7,x,.65,z,0xbfc3c5);o.cy('liso',.09,.24,.62,x,1.2,z,c,'y',10);o.cy('liso',.1,.09,.36,x,1.62,z,c,'y',10);NUV2(o,x,1.98,z,.1)}
const NUV2=(o,x,y,z,r)=>o.B.liso.geo(ICO[0]??=new T.IcosahedronGeometry(1,1),o.m(x,y,z).scale(V(r,r*1.25,r)),0xe6d6c6);
// ---------- 4. Musical Vida ----------
function musical(o,al){const{li,bl}=o,cl=0xe0d9cc,me=0x8d969b,D=13;bl('par',0,5.2,-1.2,11,-D,-3,cl,'edr');bl('par',0,5.2,7.5,11,-3,-1.7,cl,'fed');for(const[a,b]of[[0,.14],[5.06,5.2]])bl('par',a,b,-1.2,7.5,-3,.02,0xc9c8c4,'fed');bl('reb',.1,5.1,-1.2,.27,-3,.03,0xb9b5ab,'tf');
  li(.14,5.06,3.3,3.45,-3,0,0x2c3034,'b');li(.14,5.06,.28,.285,-3,0,0x8f8a82,'t');o.ft('inst',.14,5.06,.28,3.3,-2.95);for(const[x,q]of[[.15,'d'],[5.05,'e']])o.la('inst',x,-2.95,-.2,.28,3.3,q);
  // instrumentos perto do vidro
  const viol=(x,y,z,c)=>{o.cy('liso',.17,.17,.09,x,y,z,c,'z',14);o.cy('liso',.21,.21,.09,x,y-.27,z,c,'z',14);o.cy('liso',.06,.06,.1,x,y-.03,z,0x120d0a,'z',10);li(x-.025,x+.025,y+.15,y+.75,z-.02,z+.05,0x4a2f1c);li(x-.045,x+.045,y+.73,y+.9,z-.02,z+.04,0x241409)};
  for(const[x,c]of[[.7,0xc98436],[1.3,0x7a1c1c],[1.9,0xd9a45a]])viol(x,2,-.7,c);
  for(const[x,y]of[[3.1,.95],[3.1,1.35]]){li(x,x+1.5,y,y+.1,-1,-.6,0x17181a);li(x+.05,x+1.45,y+.1,y+.115,-.82,-.62,0xf1efe8,'tf');if(al)for(let i=0;i<14;i++)if(i%7!=2&&i%7!=6)li(x+.1+i*.1,x+.14+i*.1,y+.115,y+.13,-.82,-.7,0x111111,'tf')}for(const x of[3.2,4.45])li(x-.02,x+.02,.28,1.3,-.82,-.78,0x111214);
  o.cy('liso',.3,.3,.42,1,.62,-1,0xb0242c,'z',18);o.cy('liso',.27,.27,.43,1,.62,-1,0xf0eee8,'z',18);for(const[x,y]of[[1.55,.85],[.5,.85]])o.cy('liso',.18,.18,.2,x,y,-1.1,0xb0242c,'y',14);for(const[x,y]of[[1.75,1.35],[.3,1.4]]){o.cy('metal',.24,.24,.015,x,y,-1.2,0xe0b84a,'y',14);o.cy('metal',.012,.012,y-.3,x,.28+(y-.28)/2,-1.2,0xc9cdd0,'y',5)}
  // pele de vidro nos dois pavimentos
  o.vi(.14,5.06,.32,3.3,-.05,0x22333c);li(.14,5.06,3.3,7.5,-.12,-.08,0x1f2a31,'f');o.vi(.14,5.06,3.3,7.5,-.03,0x54707e);for(const x of[.16,1.38,2.6,3.82,5.04])bl('metal',x-.03,x+.03,.28,7.5,-.09,0,me,'fed');for(const y of[.3,2.45,3.32,5.2,6.4,7.46])bl('metal',.14,5.06,y-.03,y+.03,-.08,-.01,me,'ftb');bl('metal',2.66,2.7,1,1.7,0,.06,0xdfe2e4,'fed');
  // brise e placa redonda
  for(let i=0;i<5;i++)li(-.0,5.1,3.36+i*.27,3.5+i*.27,.42,.54,0xf3f3f1,'fedtbr');for(const x of[.2,4.9]){li(x-.05,x+.05,3.3,4.65,.3,.42,0xe6e6e3);for(const y of[3.45,4.5])li(x-.03,x+.03,y,y+.05,-.05,.32,0xd0d0cc)}
  o.cy('liso',.94,.94,.34,2.75,3.98,.72,0x141518,'z',al?36:20);o.ft('disc',1.8,3.7,3.03,4.93,.9);o.cy('liso',.96,.96,.05,2.75,3.98,.55,0xe9e9e6,'z',al?36:20);o.ft('n54',.3,.72,2.62,2.88,.0);
  // andar claro recuado por cima do vidro
  li(.0,5.2,7.5,7.7,-1.7,.32,0xefece6,'fedtb');o.jan(.6,7.8,1.7,2.1,-1.69,0xc9cfd0,0,0x1d3b3c);o.jan(3.1,8.5,1.5,1.3,-1.69,0xc9cfd0,0,0x1d3b3c);o.vi(0,5.2,7.74,8.6,.24,0x5fb8a4);bl('metal',0,5.2,8.58,8.64,.2,.27,0xd4d8d9,'ftbr');
  bl('par',0,5.2,11,11.28,-D,.75,0xd9d6cf,'fedb');bl('par',0,5.2,11.28,11.9,-D+.5,.2,0xcac5bb,'fedr');bl('reb',0,5.2,11.89,11.9,-D+.5,.2,0xa8a49b,'t')}
// ---------- 5. Casa de Carnes das Gemeas ----------
function gemeas(o,al){const{li,bl}=o,es=0x7f7b7a,fx=0xc2c0bb,br=0xeceae5,D=14,W=5.4;bl('par',0,W,-1.2,14.3,-D,-2.8,es,'edr');
  // terreo
  bl('par',0,.75,-1.2,3.5,-2.8,0,br,'fed');bl('par',3.95,4.3,-1.2,3.5,-2.8,0,br,'fed');bl('par',5.05,W,-1.2,3.5,-2.8,0,br,'fed');bl('par',4.3,5.05,2.75,3.5,-2.8,0,0xc4703a,'fb');li(4.3,5.05,.27,2.75,-.5,-.45,0x3a2a22,'f');li(4.3,4.37,.27,2.75,-.45,0,0xc4703a,'fed');li(4.98,5.05,.27,2.75,-.45,0,0xc4703a,'fed');li(4.4,4.95,2.05,2.6,-.44,-.42,0x8fa3ab,'f');bl('par',.75,3.95,3.1,3.5,-2.8,0,br,'fb');bl('reb',.7,5.1,-1.2,.27,-2.8,.03,0xb9b5ab,'tf');
  o.ft('acou',.75,3.95,.28,3.1,-2.7);li(.75,3.95,.28,.285,-2.8,0,0xa9a59c,'t');for(const[x,q]of[[.76,'d'],[3.94,'e']])li(x,x+.001,.28,3.1,-2.8,-.0,0xb9b8b2,q);li(1.1,2.9,.28,1.25,-1.7,-1.05,0xe4e7e8);li(1.15,2.85,.75,1.15,-1.045,-1.04,0xa8343c,'f');o.vi(.78,3.92,2.45,3.08,-.06,0x34444d);o.vi(2.9,3.92,.32,2.42,-.06,0x34444d);for(const x of[.8,2.9,3.9])bl('metal',x-.03,x+.03,.3,3.1,-.1,-.02,0xd6d9da,'fed');bl('metal',.8,3.9,2.4,2.47,-.1,-.02,0xd6d9da,'fb');
  o.cy('liso',.06,.06,3.2,.3,1.8,.1,0xf1f1ee);o.cy('liso',.055,.055,.6,.6,3.35,.1,0xf1f1ee,'x');li(4.42,4.66,2.8,2.95,0,.02,0xf4efe4,'f');
  // letreiro de madeira clara
  li(0,W,3.5,3.62,-2.8,.3,0xd9d6cf,'fbed');li(.02,5.36,3.62,4.78,-.05,.3,0x9a7a5a,'edtb');o.ft('gem',.02,5.36,3.62,4.78,.305);o.grade(.04,5.34,4.84,5.6,.18,0xf1f1ee,{p:4,ps:al?.15:.3});
  // tres andares cinza-escuros com faixas de laje
  const an=(y0,y1,z)=>{bl('par',0,W,y0,y1,-2.8,z,es,'f');bl('par',5.12,W,y0,y1,z,.05,es,'fed');bl('par',0,.16,y0,y1,z,.05,fx,'fed')},ba=(y0,y1,z)=>bl('par',0,W,y0,y1,-2.8,z,fx,'fedtb');
  li(0,W,4.5,4.6,-2.8,.1,fx,'tf');an(4.6,7.4,-1.3);o.jan(.6,4.62,1,2.1,-1.29,0xe9ebec,0,0x1c2226,2);o.jan(2.3,5.4,1.7,1.3,-1.29,0xe9ebec,al?9:0,0x2c3a42,2);if(al)for(let i=0;i<4;i++)o.barra('liso',2.35+i*.4,5.45,2.7+i*.4,6.6,-1.2,.025,0xe9ebec);
  ba(7.4,8.65,.3);an(8.65,10.75,-.9);o.jan(1.9,9.05,1.9,1.2,-.89,0xe4e6e7,al?14:5,0x2c3a42,2);o.jan(.45,9.05,.8,1.2,-.89,0xe4e6e7,0,0x23292e,1);
  ba(10.75,11.95,.3);an(11.95,14.1,-.9);o.jan(1.9,12.3,1.9,1.2,-.89,0xe4e6e7,al?14:5,0x2c3a42,2);o.jan(.45,12.3,.8,1.2,-.89,0xe4e6e7,0,0x23292e,1);
  for(const[x,y,z]of[[4.4,6.6,-1.27],[4.4,10.2,-.87]]){o.cy('liso',.13,.13,.05,x,y,z,0x15171a,'z',14);o.cy('liso',.08,.08,.06,x,y,z,0x6b7078,'z',12)}
  ba(14.1,14.4,.55);bl('tij',.3,W,14.4,15.3,-8,-.6,0xffffff,'fedr');bl('reb',.3,W,15.29,15.3,-8,-.6,0xa3745f,'t');
  // placa solar inclinada
  {const P=o.P,a=P(1.2,15.75,-3.4),b=P(3.6,15.75,-3.4),c=P(3.6,16.5,-5.4),d=P(1.2,16.5,-5.4),n=V(0,.94,0).addScaledVector(o.f.R,.34);o.B.liso.quad(a,b,c,d,n,undefined,0x18202c);o.B.liso.quad(a,b,c,d,n.clone().negate(),undefined,0x8a8f94);for(const x of[1.3,3.5]){li(x-.03,x+.03,15.3,16.45,-5.3,-5.24,0x9a9fa3,'fred');li(x-.03,x+.03,15.3,15.75,-3.5,-3.44,0x9a9fa3,'fred')}}}
// ---------- 6. Acougue Ivanio ----------
function ivanio(o,al){const{li,bl}=o,be=0xc4ab91,W=5.6,D=14,pa=0xc3b39e,es=0x57514b;bl('par',0,W,-1.2,14.3,-D,-3.2,0x9d968b,'edr');
  bl('par',0,.75,2.25,3.7,-3.2,0,be,'fed');bl('par',4.75,W,2.25,3.7,-3.2,0,be,'fed');bl('par',.75,4.75,3.05,3.7,-3.2,0,be,'fb');for(const[a,b]of[[0,.75],[4.75,W]]){bl('par',a,b,-1.2,.3,-3.2,0,0xb7b2a8,'fed');o.ft('azul',a,b,.28,2.25,.004);o.la('azul',a?a:b,-1.6,0,.28,2.25,a?'e':'d');li(a,b,.28,2.25,-.02,0,0xdedfdc,a?'d':'e')}bl('reb',.7,4.8,-1.2,.27,-3.2,.03,0xa8a398,'tf');
  o.ft('pint',.1,W-.1,3.08,3.64,.012);o.ft('prec',.04,.7,2.26,3.06,.01);
  // vao escuro com balcao, porta de rolo recolhida
  o.ft('acou',.75,4.75,.28,3.05,-3.1);li(.75,4.75,.28,.285,-3.2,0,0x5f5b54,'t');for(const[x,q]of[[.76,'d'],[4.74,'e']])li(x,x+.001,.28,3.05,-3.2,-1.6,0x6a665e,q);li(.75,4.75,3.03,3.05,-3.2,0,0x2a2927,'b');li(1.4,3.5,.28,1.2,-2.3,-1.7,0x9a8468);li(1.45,3.45,.75,1.12,-1.695,-1.69,0x8f2f34,'f');li(3.95,4.6,.28,1.15,-1.1,-.6,0xf1f1ee);li(3.95,4.6,1.15,1.22,-1.1,-.6,0xb0242c);
  li(.72,4.78,2.62,3.05,-.25,.06,0xb9b7b0,'fb');for(let i=0;i<(al?30:14);i++){const x=.78+i*(al?.133:.285);li(x,x+.05,2.66,3.02,.06,.075,0x96948d,'fed')}for(const x of[.74,2.75,4.76])bl('metal',x-.03,x+.03,.28,2.62,-.05,.03,0x9a9c9c,'fed');
  // placa amarela
  li(0,W-.02,3.68,4.9,0,.32,0xb01c24,'edtb');o.ft('ivan',0,W-.02,3.68,4.9,.325);li(0,W,4.5,4.6,-3.2,.1,0xc9c6bf,'tf');o.grade(.04,W-.06,4.96,5.75,.2,0xe9e9e6,{p:3,ps:al?.15:.3});
  // 1o andar: branco gasto
  bl('par',0,W,4.6,7.4,-3.2,-1.3,0xd6d4cf,'f');bl('par',0,.18,4.6,14.2,-1.3,.05,0xb9b2a6,'fd');bl('par',W-.18,W,4.6,14.2,-3.2,.05,0xa9a196,'fed');o.jan(1.5,4.62,1.5,2.15,-1.29,0xd9dbdb,0,0x171b1e,2);o.jan(3.7,5.4,1.1,1.2,-1.29,0xd9dbdb,al?6:0,0x2c3a42,2);
  // 2o andar: sacada com tijolo aparente e grade bege
  bl('par',0,W,7.4,7.68,-3.2,.35,0xbdb4a5,'fedtb');bl('tij',.05,W-.05,7.68,8.05,.1,.28,0xffffff,'fedr');bl('reb',.02,W-.02,8.05,8.12,.06,.32,0x9a8c7a);o.grade(.05,W-.05,8.16,9.1,.2,0xc9bd9c,{p:3,ps:al?.15:.3});bl('par',0,W,7.68,10.7,-3.2,-1.3,pa,'f');o.jan(2.1,7.7,1.7,2.2,-1.29,0xe1e2e1,0,0x26343d,3);
  if(al)for(let i=0;i<26;i++){const x=.4+(i*37%50)/10,y=9+(i*23%16)/10;if(x>1.9&&x<3.95&&y<10)continue;li(x,x+.05+(i%3)*.03,y,y+.06+(i%4)*.02,-1.3,-1.285,0x6d5d4b,'f')}for(const[x,c]of[[.7,0xb5532e],[1.2,0x4f7a35],[4.6,0x5d8a3c]]){o.cy('liso',.12,.09,.2,x,8.22,.0,0xa8553a);NUV3(o,x,8.45,0,.17,c==0xb5532e?0x9c3f2c:c)}
  // laje escura manchada, com costelas por baixo
  bl('par',-.02,W+.02,10.7,11.15,-3.2,1,es,'fedt');li(-.02,W+.02,10.69,10.7,-3.2,1,0x3c3732,'b');for(let i=0;i<(al?18:9);i++){const x=.1+i*(al?.3:.6);li(x,x+.12,10.6,10.7,-1.3,.95,0x5f5850,'bfed')}bl('par',-.02,W+.02,11.02,11.2,.92,1.04,0xa39c90,'fedt');
  // 3o andar com guarda-corpo de vidro azul e parede de tijolo
  o.vi(.05,W-.05,11.25,12.15,.92,0x3f7fc0);bl('metal',.03,W-.03,12.13,12.2,.88,.95,0x33383d,'ftbr');for(let i=0;i<5;i++)bl('metal',.05+i*1.36,.1+i*1.36,11.2,12.15,.89,.94,0x33383d,'fred');bl('tij',0,W,11.15,14.2,-3.2,-1.3,0xffffff,'f');bl('par',1.4,W-.2,11.15,14.2,-1.32,-1.28,0x8b8378,'fe');o.jan(2.2,11.2,1.8,2.2,-1.27,0x2f3438,0,0x2f5a86,3);
  bl('par',-.02,W+.02,14.2,14.5,-D,.95,0x4a4540,'fedbt');
  // telhado de madeira inclinado: sobe para a rua
  {const P=o.P,z0=-8,z1=1.55,x0=-1.6,x1=W+.15,y=z=>14.75+(z-z0)/(z1-z0)*1.15,a=P(x0,y(z1),z1),b=P(x1,y(z1),z1),c=P(x1,y(z0),z0),d=P(x0,y(z0),z0),n=V(0,.99,0).addScaledVector(o.f.R,-.12);o.B.telha.quad(a,b,c,d,n,[0,0,2.4,3]);const e=[a,b,c,d].map(p=>p.clone().setY(p.y-.09));o.B.liso.quad(...e,n.clone().negate(),undefined,0x6d3a28);
    for(let i=0;i<=(al?18:8);i++){const x=x0+.05+i*(x1-x0-.1)/(al?18:8),k=(x)=>[P(x-.035,y(z1)-.24,z1-.03),P(x+.035,y(z1)-.24,z1-.03),P(x+.035,y(z0)-.24,z0),P(x-.035,y(z0)-.24,z0)];o.B.liso.quad(...k(x),n.clone().negate(),undefined,0x9a5638);for(const s of[-1,1]){const q=x+s*.035;o.B.liso.quad(P(q,y(z0)-.24,z0),P(q,y(z1)-.24,z1-.03),P(q,y(z1)-.09,z1-.03),P(q,y(z0)-.09,z0),s<0?o.n.e:o.n.d,undefined,0x7c432c)}}
    li(x0,x1,y(z1)-.26,y(z1)+.02,z1-.05,z1+.02,0x4a2f24,'fedb');for(const x of[.2,2.8,W-.25])for(const z of[.6,-3.5])li(x-.08,x+.08,14.5,y(z)-.2,z-.08,z+.08,0x6d4230,'fred')}
  bl('par',0,W,14.5,14.9,-D,-6,0x8b8378,'fedrt');
  // lado que aparece por cima da Casa & Cor: tijolo sem reboco e janelinhas
  bl('tij',W,W+.02,11.2,14.2,-D+.4,-3.4,0xffffff,'d');for(const y of[7.9,11.9])for(const z of[-6,-10]){li(W,W+.05,y,y+1.1,z,z+1.2,0xd6d4cd,'fedtbr');li(W,W+.06,y+.08,y+1.02,z+.08,z+1.12,0x27323a,'d')}
  // parabolica
  {const x=4.7,y=16.75,z=-.6;o.cy('metal',.035,.045,1.5,x,y-.75,z,0xb9bdc0);const q=o.m(x,y,z).multiply(M4().makeRotationY(.5)).multiply(M4().makeRotationZ(-.95));o.B.liso.geo(new T.SphereGeometry(1.1,al?18:10,5,0,6.2832,0,.56).translate(0,-.95,0).rotateX(Math.PI),q,0xe4e2da);o.B.liso.geo(new T.SphereGeometry(1.08,al?18:10,5,0,6.2832,0,.56).scale(-1,1,1).translate(0,-.95,0).rotateX(Math.PI),q,0xc9c6bd);o.B.metal.geo(new T.CylinderGeometry(.015,.015,.7,5).translate(0,.3,0),q,0x8a8f92)}}
const NUV3=(o,x,y,z,r,c)=>o.B.liso.geo(ICO[0]??=new T.IcosahedronGeometry(1,1),o.m(x,y,z).scale(V(r,r,r)),c);
// ---------- rua: carros com a cor da foto, motos, poste e gente ----------
function rua(w0,B,I,al){const k=pegaKit(),q=[],car=(t,s,l,c,ry=0,e=1.05)=>{const t0=k[t]?t:t=='trail'?'moto':'hatch',f=w0.quadro(s),i=Math.atan((w0.quadro(s+2).P.y-w0.quadro(s-2).P.y)/4),m=f.m(l,.05,0,ry,e),P=[m.elements[12],m.elements[13],m.elements[14]];m.setPosition(0,0,0);m.premultiply(M4().makeRotationAxis(f.R,i));m.setPosition(...P);(q[t0]??=[]).push([m,new T.Color(c)]);const mo=/moto|trail/.test(t0);for(const d of mo?[0]:[-1.4,0,1.4])I.obs.push([f.pt(l,0,d),mo?.5:1])};
  car('hatch',649.1,-11.1,'#1f5560');car('sedan',657.4,-11.1,'#8d939a');car('van',664,-11,'#f1f2f2');car('hatch',668.7,-11.1,'#15171a');
  [['trail',672.3,'#17181a'],['trail',673.6,'#4a5a72'],['moto',676.4,'#17181a'],['trail',679.2,'#c81e24'],['moto',682.6,'#1d3a6e']].forEach(([t,s,c],i)=>car(t,s,-11.3,c,-1.571+[.25,-.2,.1,.3,-.25][i],1));
  for(const t in q){const ms=q[t].map(x=>x[0]),cs=q[t].map(x=>x[1]),p=/moto|trail/.test(t)?230:0;w0.inst(k[t][0],k.lata,ms,true,cs,p);w0.inst(k[t][1],k.lata2,ms,al,null,p)}
  // poste de concreto entre os dois acougues
  I.pos.push(w0.quadro(680.1).m(-13,.2,0,Math.PI));
  for(const[g,s,l,y]of[['gente2',654.6,-13.6,0],['gente1',660.4,-14.2,2],['gente3',677,-13.6,1],['gente2',677.8,-13.4,4],['gente1',683.4,-13.4,2.5]])I[g].push(w0.quadro(s).m(l,.24,0,y,1));
  // garis de plastico e capim no meio-fio
  for(const s of[663,665.6])I.cap.push(w0.quadro(s).m(-12.35,.1,0,s,.4))}
export function lojasFlo2(w0,B,I){const al=w0.det>1,mt=mats(w0.det?2048:1024),A=new Malha,G=new Malha,N=()=>Object.values(B).reduce((n,m)=>n+m.i.length,0),n0=N();
  for(const[fn,s,w]of[[oral,646.6,6],[americanas,652.6,11.8],[stylo,664.4,5.2],[musical,669.6,5.2],[gemeas,674.8,5.4],[ivanio,680.2,5.6]]){const o=obra(w0,B,A,G,s,w);o.B=B;fn(o,al)}
  const a=A.pronta(mt.at),v=G.pronta(mt.vd,false);w0.at.add(a);if(v){v.renderOrder=3;v.receiveShadow=false;w0.at.add(v)}
  globalThis.__lf2=(N()-n0+A.i.length+G.i.length)/3;rua(w0,B,I,al)}
