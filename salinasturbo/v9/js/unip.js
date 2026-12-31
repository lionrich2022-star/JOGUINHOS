// Quadra da UNIP: predio em reforma 69, Vem Digital, Sorrisus, UNIP, Arco-Iris e Estrela do Real (fotos 100038, 100039, 100041 e 99548)
import * as T from '../lib/three.js';
import {tela,tex} from './texturas.js';
import {obra,vidroEsala} from './mendo.js';
const PI=Math.PI,SS='Arial,Helvetica,sans-serif',FT='"Saira Condensed",sans-serif',CU='"Segoe Script","Brush Script MT",Georgia,serif',UP=new T.Vector3(0,1,0),RG={};let K=null;
function mats(){if(K)return K;const[c,g]=tela(1024),q=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)},t=(s,x,y,h,k,m,f=SS,p='700',b)=>{g.font=`${p} ${h}px ${f}`;g.textAlign='center';g.textBaseline='middle';if(b){g.strokeStyle=b;g.lineWidth=h*.14;g.lineJoin='round';g.strokeText(s,x,y,m)}g.fillStyle=k;g.fillText(s,x,y,m)},rg=(n,x,y,w,h)=>RG[n]=[(x+1)/1024,1-(y+h-1)/1024,(x+w-1)/1024,1-(y+1)/1024],gir=(x,y,a,fn)=>{g.save();g.translate(x,y);g.rotate(a);fn();g.restore()};
  q(0,0,1024,1024,'#fff');rg('b',1000,1000,20,20);
  // painel azul da Arco-Iris
  rg('arc',0,0,1024,200);q(0,0,1024,200,'#2f9fd6');for(const[x,y,r]of[[70,180,60],[130,196,50],[560,186,56],[610,200,44]]){g.fillStyle='#e9f4fa';g.beginPath();g.arc(x,y,r,0,7);g.fill()}for(let i=0;i<6;i++){g.strokeStyle=['#d8262b','#ef7d1c','#f7d42f','#3aa648','#2458b8','#7a3fae'][i];g.lineWidth=13;g.beginPath();g.arc(335,214,196-i*13,PI*1.12,PI*1.88);g.stroke()}t('ARCO-ÍRIS',335,128,86,'#f7d42f',360,FT,'900','#b5202a');t('Moda Infantil e Juvenil',335,178,28,'#fff',330);t('Enxoval, Calçados',830,56,42,'#fff',340);t('e Brinquedos',830,104,42,'#fff',300);
  rg('est',0,206,640,180);q(0,206,640,180,'#c4262c');g.fillStyle='#f6d04a';g.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,r=i%2?26:64;g.lineTo(90+Math.cos(a)*r,296+Math.sin(a)*r)}g.fill();t('Estrela do Real',390,272,80,'#fff',460,CU,'italic 700','#7a1218');t('ATACADO E VAREJO',390,346,38,'#fbe9c8',420);
  // UNIP de pe, faixa da frente e Instituto Mix
  rg('uni',650,206,300,540);q(650,206,300,540,'#1c3668');g.fillStyle='#e6e1d6';g.beginPath();g.moveTo(650,746);g.lineTo(650,612);g.quadraticCurveTo(740,672,950,632);g.lineTo(950,746);g.fill();gir(738,428,-PI/2,()=>t('UNIP',0,0,150,'#e9e4da',380,SS,'italic 900'));gir(842,430,-PI/2,()=>t('UNIVERSIDADE PAULISTA',0,0,38,'#e9e4da',390));gir(904,430,-PI/2,()=>t('POLO SALINAS',0,0,40,'#e9e4da',300,SS,'400'));t('POLO SALINAS',800,706,34,'#1c2a4a',260);
  rg('fax',0,392,640,150);q(0,392,640,150,'#1f3f80');g.globalAlpha=.25;for(let i=0;i<7;i++){g.strokeStyle='#6f93d0';g.lineWidth=5;g.beginPath();g.moveTo(i*110-60,542);g.lineTo(i*110+60,392);g.stroke()}g.globalAlpha=1;t('EAD',66,466,52,'#e9edf6',90);t('UNIP',240,452,104,'#f0ebe0',200,SS,'italic 900');t('UNIVERSIDADE PAULISTA',480,452,40,'#f0ebe0',290,SS,'italic 700');q(350,490,274,40,'#f1d13a');t('POLO SALINAS',487,511,32,'#1c2a4a',240);
  rg('mix',0,548,320,150);q(0,548,320,150,'#c2305c');t('instituto',118,604,50,'#fff',180);t('Mix',246,600,70,'#f7d42f',110,SS,'900');t('CURSOS PROFISSIONALIZANTES',160,660,24,'#fff',290);
  rg('vem',326,548,318,150);q(326,548,318,150,'#d4d8dd');g.fillStyle='#6d7276';g.beginPath();g.moveTo(560,548);g.lineTo(644,548);g.lineTo(644,698);g.lineTo(520,698);g.fill();t('vem',408,602,104,'#f4f6f8',150,SS,'900','#3f4a54');g.fillStyle='#7fbf5f';g.beginPath();g.roundRect(480,596,104,46,22);g.fill();t('Digital',532,620,30,'#21402a',88);t('Internet Fibra Óptica',440,674,26,'#2c3a48',200);
  rg('fib',960,206,40,540);q(960,206,40,540,'#24407c');gir(980,476,-PI/2,()=>t('Internet Fibra Óptica',0,2,30,'#e9edf6',400,SS,'400'));
  rg('sor',0,704,640,130);q(0,704,640,130,'#f0f1f1');t('Sorrisus',270,760,96,'#24508c',420,SS,'900');g.strokeStyle='#2f9fc6';g.lineWidth=14;g.beginPath();g.arc(530,748,40,.15,PI-.15);g.stroke();t('CLÍNICA ODONTOLÓGICA',270,816,26,'#24508c',360);
  rg('n69',0,840,150,110);q(0,840,150,110,'#8d9091');t('69',75,898,90,'#d9dada',120,SS,'400');
  rg('zeb',160,840,400,40);q(160,840,400,40,'#e9c62f');g.fillStyle='#1c1c1e';for(let i=0;i<14;i++){g.beginPath();g.moveTo(160+i*32,880);g.lineTo(176+i*32,840);g.lineTo(190+i*32,840);g.lineTo(174+i*32,880);g.fill()}
  rg('cur',600,840,256,150);for(let x=0;x<256;x++){const v=150+34*Math.sin(x*.3)+14*Math.sin(x*.83);q(600+x,840,1,150,`rgb(${v*.62|0},${v*.8|0},${v|0})`)}
  return K={mt:new T.MeshStandardMaterial({map:tex(c,{rep:false}),vertexColors:true,roughness:.65,side:T.DoubleSide}),...vidroEsala()}}
export function quadraUnip(w0,B,I,r,{LF}){const O=obra(w0,B,mats(),RG),{direita,P,mat,bx,dd,pl,pa,casca,sala,vidro,man,arara,porta,jan,clima,X,al,lv}=O;
  // ---- numero 69, em reforma: cimento, ripado e vidro ----
  {const w=13,ci=0x9a9d9d,H=8.2;direita(665,w,LF);casca(w,13,H,ci,3.9);for(const[a,b]of[[0,.7],[2.2,2.7],[8.6,9.4],[12.3,w]])bx('par',a,b,-1,4,-.6,.25,ci);bx('par',0,w,3.7,4.25,-.5,.35,0xa3a6a5);bx('reb',-.02,w+.02,4.25,4.31,-.1,.4,0xb59a78);bx('par',0,w,-1,.12,-.6,.2,0x7f8282);
    bx('liso',.7,2.2,.12,3.7,-.5,-.42,0x141619);sala(2.7,8.6,3.7,6,0x8f8c86,0x7b7d7e);vidro(2.7,8.6,.12,3.65,3,0x1d1f22);bx('liso',9.4,12.3,.12,3.7,-.5,-.42,0x55595b);porta(9.5,12.2,3.6,0x6b7073,-.4);for(let x=1.2;x<11.8;x+=al?.2:.5)bx('liso',x,x+.12,4.5,7.7,0,.09,0xb9a88e);bx('reb',-.05,w+.05,H-.03,H+.12,-.3,.1,0xb5b7b6);pl('n69',12.2,12.9,2.5,3.05,.262);if(!lv){for(let i=0;i<10;i++)dd(3.4+(i%5)*.42,3.8+(i%5)*.42,.17+(i/5|0)*.22,.37+(i/5|0)*.22,-4,-3.6,0xa8523a);dd(6.6,8.2,.17,1.1,-5,-4.4,0xb98a58)}
    for(const x of[.8,3.6]){B.liso.geo(new T.CylinderGeometry(.09,.16,.85,10),mat(x,.65,2),0x1c1c1e);for(const y of[.5,.75])B.liso.geo(new T.CylinderGeometry(.13,.15,.13,10),mat(x,y,2),0xe9c62f)}pl('zeb',.8,3.6,.86,.95,2);for(let i=0;i<9;i++)B.tij.geo(new T.BoxGeometry(.3,.16,.2),mat(1.3+(i%4)*.42,.32+(i/4|0)*.16,1.5+(i%3)*.13),0xffffff)}
  // ---- predio branco da UNIP ----
  {const w=10,br=0xe9e7e2,H=16.4,es=0x25282d,az=0x24407c;direita(678.2,w,LF);casca(w,16,H,br,6.1);pa('par',0,4.3,2.95,6.1,br);pa('par',4.3,w,3.1,6.1,es);
    for(const[a,b,c]of[[0,.3,br],[4.1,4.6,az],[8.6,9.5,az],[9.5,w,br]])bx('par',a,b,-1,3.2,-.4,.05,c);bx('par',0,w,-1,.14,-.4,.04,0xa9a7a1);
    // Sorrisus
    sala(.3,4.1,3.05,4.5,0xcfd2d2,0xe6ecef);vidro(.3,4.1,.14,3,3,0xdfe3e5);bx('liso',.05,4.2,3.02,4.2,0,.22,0xf0f1f1);pl('sor',.12,4.12,3.1,4.12,.235);dd(.35,4,4.35,5.95,-.6,-.5,0x9fb0b8);bx('liso',.3,4.1,4.4,5.95,-.05,.02,0x8fa9b5);for(let i=0;i<=4;i++)bx('metal',.3+i*.95-.015,.3+i*.95+.015,4.4,5.95,.02,.05,0xdfe3e5);
    // Vem Digital
    sala(4.6,8.6,3.2,4.5,0xa9acb0,0x3a527f);vidro(4.6,8.6,.14,3.1,4,0x15171a);bx('liso',4.4,9.5,3.15,4.75,0,.3,0xc3c8cd);pl('vem',4.45,9.45,3.2,4.72,.315);pl('fib',8.8,9.2,.4,3,.065);for(let x=4.4;x<9.6;x+=al?.17:.4)bx('liso',x,x+.07,4.75,6.35,0,.12,0x3d4147);
    // marquise com luminarias
    bx('liso',4,w+.05,6.35,6.75,0,1.7,0x2c3036);for(const x of[4.9,6.4,7.9,9.4])bx('liso',x-.22,x+.22,6.33,6.352,.6,1,0xfff3d6);bx('liso',2.4,w,6.95,8.4,0,.16,0x1f3f80);pl('mix',2.4,4.9,6.95,8.4,.175);pl('fax',4.9,w,6.95,8.4,.175);
    // placa de pe da UNIP, para quem vem e para quem volta
    bx('liso',9.42,9.68,3.9,7,.36,2.1,0x16294f);for(const[x,s]of[[9.695,1],[9.405,-1]]){const a=s>0?2.08:.38,b=s>0?.38:2.08;X.quad(P(x,3.92,a),P(x,3.92,b),P(x,6.98,b),P(x,6.98,a),O.o().xd.clone().multiplyScalar(s),RG.uni,0xffffff)}
    // andares
    for(const y of[8.9,11.4,13.9]){jan(1.7,y,2,1.5,0xe6ebee);jan(8,y,1.7,1.5,0xe6ebee);if(y<13){bx('par',3.6,6.2,y-.35,y-.15,0,1.05,0xd3c7b4);bx('par',3.6,6.2,y-.15,y+.7,.92,1.05,0xd3c7b4);for(const x of[3.6,6.08])bx('par',x,x+.12,y-.15,y+.7,0,1.05,0xd3c7b4);bx('liso',4.1,5.6,y-.1,y+1.8,-.05,.02,0x3a4a56)}}clima(6.9,11.5);bx('reb',-.08,w+.08,H-.05,H+.18,-.3,.12,0xc9c5bc);bx('liso',2.9,2.96,8.9,8.96,.1,1.2,0x55595b);bx('liso',2.7,3.16,8.78,8.9,1,1.5,0x5c4a42);
    if(!lv){for(const x of[1,2.3,3.4]){dd(x-.22,x+.22,.55,.6,-1.5,-1.1,0xf4f6f6);dd(x-.22,x+.22,.6,1.05,-1.55,-1.5,0xf4f6f6);for(const s of[-.18,.16])dd(x+s,x+s+.03,.17,.55,-1.4,-1.37,0xc9cdd0)}dd(.8,3.6,.17,1.1,-3.4,-2.9,0x2f7fb0);dd(5,8.2,.17,1.05,-3,-2.5,0xe9edf2);dd(5.2,8,1.5,2.5,-4.45,-4.4,0x6fb05a);dd(6,6.8,1.05,1.45,-2.8,-2.75,0x15181c)}}
  // ---- predio laranja: Arco-Iris e Estrela do Real ----
  {const w=23.2,OR=0xe0a052,H=15.6,z=14.95,cl=0x3aa6da;direita(688.4,w,LF);casca(w,18,H,OR,3.3,0,1);
    for(let i=0;i<7;i++)for(const y of[7.7,10.3,12.9]){const x=1.9+i*3.25;if((i*2+(y|0))%5==0)jan(x,y+.5,.7,.7,0xdfe5e8);else jan(x,y,1.35,1.5,0xdfe5e8)}bx('reb',-.02,w+.05,H-.02,H+.24,-.2,.12,0xe6dcc8);
    // x de 0 a 8 = Estrela; de 8,2 em diante = Arco-Iris
    for(const[a,b]of[[0,.35],[3.9,4.2],[7.75,8.3]])bx('par',a,b,-1,3.4,-.4,.03,OR);sala(.35,7.75,3.3,5,0xa8a298,0xc9b9a2);vidro(.35,3.9,.14,3.2,2);vidro(4.2,7.75,.14,3.2,2);bx('liso',.1,8,4,6.1,0,.3,0xa31f25);pl('est',.15,7.95,4.03,6.07,.315);
    {const A=(x,y,q)=>P(x,y,q);B.liso.quad(A(0,3.1,1.7),A(8.1,3.1,1.7),A(8.1,3.95,.05),A(0,3.95,.05),O.o().n.clone().add(UP).normalize(),undefined,0x4a4c50);bx('liso',0,8.1,2.9,3.12,1.66,1.7,0x3a3c40)}
    for(const a of[8.3,12,15.7,19.4,22.9])bx('par',a,a+.3,-1,3.4,-.4,.04,0xf0f1f1);for(let i=0;i<4;i++){const a=8.6+i*3.7,b=a+3.4-(i==3?.2:0);sala(a,b,3.3,5,0xb9b6ae,0xd9e4ea);vidro(a,b,.14,3.2,2,0xe3e6e8)}bx('par',0,w,-1,.14,-.4,.04,0xb9b2a6);
    bx('liso',8.25,23.2,3.35,6.3,0,.6,cl);for(let k=0;k<9;k++)bx('liso',23.2,23.24,3.5,6.2,.05+k*.06,.08+k*.06,0x2b8cbc);pl('arc',8.3,23.15,3.4,6.27,.615);bx('par',0,w,3.25,3.45,-.4,.02,0xf0f1f1);bx('reb',-.6,9,-.5,.16,0,2.6,0xb3aca1);
    if(!lv){const C=[0xe0402f,0x2f8fd0,0xf0c02f,0x46a85a,0xe57ab0,0x8f5fb8];for(let i=0;i<4;i++){const a=8.8+i*3.7;arara(a,a+2.9,-2.6);man(a+.5,-.9,C[i]);man(a+1.3,-.9,C[(i+2)%6]);man(a+2.2,-.9,C[(i+4)%6])}for(const a of[.6,4.4])for(let y=.5;y<2.5;y+=.5){dd(a,a+3,y-.04,y,-3,-2.4,0xe9e6de);for(let x=a+.05,i=0;x<a+2.8;x+=.3,i++)dd(x,x+.24,y,y+.2+((i*7)%3)*.07,-2.9,-2.5,C[(i*3+(y*4|0))%6])}}}
  for(let i=0;i<6;i++)I.moto.push(w0.quadro(685+i*1.15).m(LF-4.2,.06,0,1.57+(r()-.5)*.4,1));for(const[s,k]of[[683,'gente3'],[696,'gente2'],[706,'gente1']])I[k].push(w0.quadro(s).m(LF-1.2,.24,0,r()<.5?0:PI,1));
  O.fim()}
