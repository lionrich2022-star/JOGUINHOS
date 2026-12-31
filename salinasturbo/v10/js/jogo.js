import './real5.js';
import * as T from '../lib/three.js';
import {Mundo,pegaKit} from './mundo.js';
import {fotos} from './real.js';
import {fotos2} from './real2.js';
import {fotos3,fotos4} from './real3.js';
import {carregaTx,realca,Imagem,Reflexo,poeiraNoAr,Marcas,U} from './visual.js';
import * as MAPA from './mapa.js';
import {VEIC,fazMotoE,fazGente} from './veiculos.js';
import {dirige,olha,onde,inicio} from './passeio.js';
import {MEIA} from './pista.js';
import {urb} from './cidade.js';
import {CARROS as ANTIGOS,fazCarro,reflete} from './carros.js';
import {CATS,CORES,amostra,corDe,corFixa,veste} from './pecas.js';
import {Oficina} from './oficina.js';
import {FROTA,naFrota,fazVeiculo,prepara3D,pronto3D,carregaParados} from './frota.js';
import {Chuva} from './chuva.js';
import {Itens,Corredor} from './itens.js';
import {brilho} from './texturas.js';
import {lim,mix} from './util.js';
import * as som from './som.js';
window.__jogoLigou=1;
const $=i=>document.getElementById(i),espera=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]),toque=matchMedia('(pointer:coarse)').matches;

export const FASES=[
  {id:'passarela',nome:'Passarela da Alegria',hora:'Com fotos reais de Salinas',clima:'meiodia',real:1,semente:118,dif:1,riv:41.5,premio:1.1,zonas:[['cidade',660],['ponte',110],['cidade',330],['jardim',120],['bairro',300],['cidade',330]]},
  {id:'mercado',nome:'Do Mercado ao Rio',hora:'Com fotos reais de Salinas',clima:'meiodia',real:1,off:1072,off2:760,ini:680,semente:131,dif:1,riv:42,premio:1.1,zonas:[['cidade',420],['jardim',120],['cidade',904]]},
  {id:'florips',nome:'Avenida Florips Crispim',hora:'Com fotos reais de Salinas',clima:'meiodia',real:1,flo:40,mer:762,sg:1130,off:null,semente:77,dif:1,riv:41,premio:1.15,zonas:[['florips',762],['cidade',398],['ponte',96],['cidade',130]]},
  {id:'centro',nome:'Avenida Antônio Carlos',hora:'Com fotos reais de Salinas',clima:'meiodia',real:1,av:110,off:null,ini:1e9,semente:12,dif:1,riv:41.5,premio:1,zonas:[['cidade',50],['avenida',1190]]},
  {id:'ponta',nome:'De Ponta a Ponta',hora:'Cidade inteira, com chuva no caminho',clima:'meiodia',real:1,sempre:1,flo:40,mer:762,sg:1130,off:null,av:2188,semente:211,dif:2,riv:43,premio:2,chuva:[[600,1640],[2560,3060]],zonas:[['florips',762],['cidade',398],['ponte',96],['cidade',920],['avenida',1150]]},
  {id:'matriz',nome:'Centro e Igreja Matriz',hora:'Dia de feira',clima:'dia',semente:57,dif:1,riv:42.4,premio:1.15,zonas:[['cidade',330],['mercado',200],['cidade',240],['praca',230],['feira',170],['cidade',320],['jardim',120],['bairro',280],['cidade',310]]},
  {id:'comercio',nome:'Rua do Comércio',hora:'Sábado movimentado',clima:'dia',semente:64,dif:2,riv:43,premio:1.2,zonas:[['cidade',300],['pracinha',150],['mercado',180],['cidade',360],['onibus',420],['cidade',330],['feira',150],['cidade',330]]},
  {id:'canaviais',nome:'Estrada dos Canaviais',hora:'Fim de tarde',clima:'tarde',semente:41,dif:2,riv:43.5,premio:1.3,zonas:[['bairro',260],['cana',1150],['serra',380],['cana',760]]},
  {id:'serra',nome:'Serra do Sertão',hora:'Pôr do sol',clima:'porsol',semente:73,dif:3,riv:45.8,premio:1.6,zonas:[['cana',340],['serra',1500],['cana',300],['serra',620]]},
  {id:'saojoao',nome:'Noite de São João',hora:'Noite de festa',clima:'noite',festa:1,semente:29,dif:4,riv:48,premio:2,zonas:[['cidade',700],['praca',120],['cidade',460],['bairro',320],['cana',420],['bloquete',300],['praca',120],['cidade',480]]},
  {id:'final',nome:'Grande Final',hora:'Amanhecer',clima:'aurora',semente:88,dif:5,riv:50.5,premio:2.6,zonas:[['cidade',360],['ponte',120],['cana',560],['serra',980],['cana',420],['cidade',500],['praca',120],['cidade',420]]}];
// a cidade inteira numa rua so, para passear
const CIDADE={id:'cidade',nome:'Salinas',livre:1,clima:'meiodia',real:1,flo:0,mer:722,sg:1090,off:null,av:2148,semente:204,dif:1,riv:40,premio:0,zonas:[['florips',722],['cidade',398],['ponte',96],['cidade',920],['avenida',1294]]};
// o mesmo comeco, mas no cruzamento da ponte vira para a Passarela da Alegria
const PASSARELA={id:'cidade2',nome:'Passarela da Alegria',livre:1,clima:'meiodia',real:1,flo:0,mer:722,off:1469,off2:1157,ini:1118,semente:205,dif:1,riv:40,premio:0,zonas:[['florips',722],['cidade',1407],['ponte',110],['cidade',100]]};
// segue direto no fim da avenida, passa ao lado do Mercado e sai na Ciclo Dias
const DIRETA={id:'cidade3',nome:'Rua do Mercado',livre:1,clima:'meiodia',real:1,flo:0,dir:722,off:1048,off2:736,ini:930,semente:206,dif:1,riv:40,premio:0,zonas:[['florips',722],['cidade',986],['ponte',110],['cidade',100]]};
const PARADAS=[['Ladeira da Florips',20],['Rotatória da Florips',262],['João Pena Sobrinho',392],['Farmácia Rural',600],['Volta do Mercado',716],['Rua Frei Rogato',892],['Pracinha do Mercado',1030],['Ponte',1112],['Ladeira do São Geraldo',1300],['Praça São Geraldo',1490],['Avenida Antônio Carlos',1850],['Bompreço',2090],['Praça do museu',2168],['Museu da Cachaça',2328],['Mercearia São Geraldo',2728],['Auto Posto Salinas',3058],['Curva das lojas',1309,1],['Souza Shopping',1439,1],['Pátio Salinas',1747,1],['Bazar do Campo e ponte',1997,1],['Rua Esmeralda',2249,1],['Rua ao lado do Mercado',800,2],['Ciclo Dias',914,2]];
// onde da para trocar de rua no passeio: [de, ate, texto, rota, chega em, virado para tras]
const VIRA={cidade:[[676,736,'Seguir reto para a Ciclo Dias',2,742],[1022,1117,'Virar para a Passarela',1,1131],[1803,1857,'Entrar na Rua Esmeralda',1,2326,1]],cidade2:[[676,736,'Seguir reto para a Ciclo Dias',2,742],[1283,1372,'Descer para o Mercado',2,918,1],[1022,1108,'Atravessar a ponte',0,1122],[2286,1e9,'Entrar na Antônio Carlos',0,1832]],cidade3:[[676,752,'Virar para a ponte',0,730],[862,949,'Descer para a pracinha',1,1330,1],[1863,1e9,'Entrar na Antônio Carlos',0,1832]]},ROTAS=()=>[CIDADE,PASSARELA,DIRETA],ehRota=f=>ROTAS().includes(f);
const CARROS=[...FROTA.filter(v=>v.cl=='carro'),...ANTIGOS.map(c=>({cl:'carro',...c})),...FROTA.filter(v=>v.cl!='carro')];
const RIVAIS=[['Tião','#1668d8',{carro:'super',moto:'esportiva',bici:'speed'}],['Bia','#ff5f9e',{carro:'hatch',moto:'naked',bici:'mtb'}],['Juca','#1d9a57',{carro:'picape',moto:'trail',bici:'mtb'}],['Dandara','#5b1fa8',{carro:'aya',moto:'custom',bici:'speed'}],['Nando','#e9edf2',{carro:'muscle',moto:'esportiva',bici:'speed'}]];
// bicicleta corre em outra escala de velocidade
const ESC={carro:1,moto:1,bici:.27};

// ---------- progresso salvo ----------
const CH='salinas_turbo_v1',novo=()=>({nome:'',moedas:0,carro:'hatch',meus:['hatch','naked','mtb','cupe'],pCarro:'',pMoto:'esportiva',pBici:'mtb',tinta:{},vis:{},mel:{},estrelas:{},rank:{},q:'auto',musica:true,efeitos:true,dica:0,livre:[],v7:1,veic:'carro',rod:''});
let G=novo();try{const s=JSON.parse(localStorage.getItem(CH)||'null');if(s){G={...G,...s};
  // fases novas entraram no meio: o que ja estava liberado continua liberado
  if(!s.v7){const e=G.estrelas||{};G.livre=[(e.centro||e.matriz)&&'canaviais',e.canaviais&&'serra',e.serra&&'saojoao',e.saojoao&&'final'].filter(Boolean)}}}catch{}
if(!Array.isArray(G.rods))G.rods=MAPA.herda(G.rod);
for(const i of['hatch','naked','mtb'])if(!G.meus.includes(i))G.meus.push(i);
const salva=()=>{try{localStorage.setItem(CH,JSON.stringify(G))}catch{}};
const mel=id=>G.mel[id]??={motor:0,nitro:0,pneus:0},carroDe=id=>CARROS.find(c=>c.id==id)||CARROS[0];
const forca=id=>{const c=carroDe(id),m=mel(id);const k=ESC[c.cl];return{k,cl:c.cl,vel:c.vel+m.motor*1.15*k,ace:c.ace+m.motor*1.1*(k<1?.3:1),con:c.con*(1+m.pneus*.07),nit:c.nit*(1+m.nitro*.13),forte:c.forte}};
// quem ja tinha aberto fases antes da fase nova continua com elas
const aberta=i=>i<4||FASES[i].sempre||(G.estrelas[FASES[i-1].id]||0)>0||FASES[i-1].sempre&&(G.estrelas[FASES[i-2].id]||0)>0||(G.estrelas[FASES[i].id]||0)>0||(G.livre||[]).includes(FASES[i].id);
const tempo=t=>`${t/60|0}:${(t%60).toFixed(2).padStart(5,'0')}`,mil=n=>n.toLocaleString('pt-BR');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

// ---------- video ----------
const tela=$('tela');let R;
try{R=new T.WebGLRenderer({canvas:tela,antialias:true,powerPreference:'high-performance'})}catch(e){$('carga').innerHTML='<p>Este aparelho não conseguiu abrir gráficos 3D. Tente pelo Chrome atualizado.</p>';throw e}
R.toneMapping=T.CustomToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.info.autoReset=false;
const cena=new T.Scene,cam=new T.PerspectiveCamera(62,1,.3,2600);
let nivel=2,comp,pB,pV,fator=1; // 2 alta, 1 media, 0 leve
const ar=poeiraNoAr(),marcas=new Marcas;cena.add(ar,marcas.m);let dano=.2;const risca=x=>{dano=Math.min(1,dano+x);eu?.m.dano?.(dano)};
let refl=null;cam.layers.enable(1);
function escolhe(){nivel=G.q=='alta'?2:G.q=='media'?1:G.q=='leve'?0:toque?(navigator.deviceMemory||8)<=4?0:1:2;fator=1;prepara()}
function prepara(){comp?.fim();comp=pB=pV=null;refl?.fim();refl=null;R.shadowMap.enabled=nivel>0;
  if(nivel>0){comp=new Imagem(R,cena,cam,nivel);pB=comp.b;pV=comp.v;refl=new Reflexo(cena,R,nivel);if(mundo)comp.clima(mundo.c,mundo.c.exp);if(chuva)chuva.comp=comp}
  else if(eu){reflete(null,[eu,...riv].map(x=>x.m));const k=pegaKit();for(const n of['lata','lata2']){k[n].envMap=null;k[n].needsUpdate=true}}
  tamanho()}
function tamanho(){const w=innerWidth,h=innerHeight,p=Math.min(devicePixelRatio||1,nivel>1?1.75:nivel?1.25:1)*fator;R.setPixelRatio(p);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();comp?.tamanho(w,h,p)}
addEventListener('resize',tamanho);
let relD=0;function desenha(){R.info.reset();if(ofi?.on){ofi.desenha();return}mundo?.segue(cam);if(chuva){const g=performance.now();chuva.segue(cam,Math.min(.1,(g-relD)/1000),innerHeight);relD=g}const u=ar.material.uniforms;ar.visible=nivel>0;u.cam.value.copy(cam.position);u.t.value=tc;u.e.value=innerHeight*R.getPixelRatio();espelha();if(comp)comp.desenha();else R.render(cena,cam)}
// os carros refletem a rua de verdade
function espelha(tudo){if(!refl||!eu||!mundo)return;const c=[eu,...riv].map(x=>x.m),some=[eu.m.raiz,fumo,ar,...chuva?[chuva.m]:[]];if(tudo||!refl.ok||refl.pos.distanceTo(eu.m.raiz.position)>(nivel>1?60:200))refl.tudo(eu.m.raiz.position,some);else refl.passo(eu.m.raiz.position,some);reflete(refl.mapa,c,mundo.c.noite?2.7:1);const k=pegaKit();for(const n of['lata','lata2'])if(k[n].envMap!==refl.mapa){k[n].envMap=refl.mapa;k[n].needsUpdate=true}}

// ---------- particulas ----------
const NP=420,pp=[];{const g=new T.BufferGeometry();for(const[n,k]of[['position',3],['cor',4],['tam',1]])g.setAttribute(n,new T.BufferAttribute(new Float32Array(NP*k),k));
  var fumo=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{m:{value:brilho()},e:{value:500}},vertexShader:'attribute vec4 cor;attribute float tam;varying vec4 c;uniform float e;void main(){c=cor;vec4 q=modelViewMatrix*vec4(position,1.);c.a*=smoothstep(1.5,5.5,-q.z);gl_PointSize=min(tam*e/-q.z,tam<.2?14.:220.);q.xyz-=normalize(q.xyz)*min(tam*.55,-q.z*.5);gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec4 c;uniform sampler2D m;void main(){gl_FragColor=vec4(c.rgb,c.a*texture2D(m,gl_PointCoord).a*smoothstep(.5,.25,length(gl_PointCoord-.5)));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));fumo.frustumCulled=false;fumo.renderOrder=5;cena.add(fumo)}
let ip=0;function solta(x,y,z,vx,vy,vz,vida,tam,cor,al=.5,gr=0,cresce=1){pp[ip]={x,y,z,vx,vy,vz,t:vida,v:vida,tam,c:new T.Color(cor),al,gr,cresce};ip=(ip+1)%NP}
function particulas(dt){const g=fumo.geometry.attributes;fumo.material.uniforms.e.value=innerHeight*R.getPixelRatio();for(let i=0;i<NP;i++){const p=pp[i];if(!p||p.t<=0){g.tam.array[i]=0;continue}p.t-=dt;p.vy-=p.gr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const k=Math.max(p.t/p.v,0);g.position.setXYZ(i,p.x,p.y,p.z);g.cor.setXYZW(i,p.c.r,p.c.g,p.c.b,p.al*k);g.tam.array[i]=p.tam*(1+(1-k)*p.cresce)}for(const n in g)g[n].needsUpdate=true}

// ---------- corrida ----------
let mundo,itens,livre,chuva,fase=FASES[0],eu,riv=[],estado='carga',rel=0,cont=0,tc=0,luzF,treme=0,vit=null,giro=0;
const te={e:0,d:0,f:0,n:0};
const F=new T.Object3D;F.rotation.order='YXZ';
function limpaCarros(){for(const c of[eu,...riv])if(c){cena.remove(c.m.raiz);c.m.fim()}eu=null;riv=[]}
function monta(c,s,x){c.s=s;c.x=x;c.y=0;c.vy=0;c.v=0;c.vx=0;c.yaw=0;c.arf=0;c.rol=0;c.est=0;c.m.raiz.rotation.order='YXZ';cena.add(c.m.raiz);poe(c,0);return c}
// monta qualquer veiculo da garagem. Se o modelo ainda nao chegou, mostra um carro provisorio
function fabrica(id,cor,det,rival,v){const c=carroDe(id);if(naFrota(c.id)&&!pronto3D(c.id,nivel,rival))return fazCarro('cupe',cor||c.cor,'#15171b',{alto:false});return veste(naFrota(c.id)?fazVeiculo(c.id,cor,{nivel,rival}):fazCarro(c.id,cor||c.cor,det||c.det,{alto:!rival,neon:c.neon&&(rival?'#ff3fb4':c.neon),asa:v?.asa,choque:v?.choque}),c.id,c.cl,v,cor||c.cor)}
// o que esta sendo experimentado na garagem, antes de comprar
let prova=null;const visDe=id=>G.vis[id]??={tem:[]};
function meuCarro(id=G.carro,orig){const c=carroDe(id);return{cl:c.cl,m:orig?fabrica(c.id):fabrica(c.id,G.tinta[c.id],null,0,prova?.id==c.id?prova.v:G.vis[c.id]),nit:.5,ima:0,inv:0,moedas:0,nome:G.nome||'Você',eu:1,fo:forca(c.id)}}
// no passeio todos os modelos estao liberados
const CLV={carro:'pCarro',motoca:'pMoto',bici:'pBici'},doPasseio=id=>id=='carro'?(naFrota(G.pCarro)||ANTIGOS.some(c=>c.id==G.pCarro)?G.pCarro:carroDe(G.carro).cl=='carro'?G.carro:'hatch'):id=='motoca'?G.pMoto:id=='bici'?G.pBici:null;
function meuVeic(id){const b=VEIC.find(v=>v.id==id)||VEIC[0],mod=doPasseio(b.id),c={...b,...naFrota(mod)?.pas},m=mod?meuCarro(mod):c.id=='moto'?{m:fazMotoE()}:{m:fazGente(c.id)};return{...m,vc:c,nome:G.nome||'Você',eu:1,fo:forca(G.carro)}}
function poe(c,dt){const p=mundo.p,e=p.ec(c.s,c.x);c.w=e;const r=c.m.raiz;r.position.set(e.x,e.y+.05+c.y+(c.alt||0),e.z);r.rotation.set((c.vc?.emPe?0:1)*Math.atan(e.i)*Math.cos(c.yaw)+(c.y>.05?c.vy*.018:0),-e.h-c.yaw,0);c.m.so.position.y=.03-c.y;c.m.so.visible=nivel>=0;c.m.move(c.v,dt,c.est||0,c.rol,c.arf)}
async function carrega(f){fase=f;prova=null;sala(false);limpaCarros();chuva?.fim();chuva=null;itens?.fim();mundo?.fim();await Promise.all([carregaTx(nivel),carregaParados(),prepara3D([G.carro,...f==FASES[0]&&!passeio?[ESTRELA]:[],...passeio&&doPasseio(G.veic)?[doPasseio(G.veic)]:[]],nivel)]);if(f.real)await fotos(pegaKit(),nivel);if(f.off2!=null)await fotos2(pegaKit(),nivel);if(f.flo!=null||f.av!=null)await fotos3(pegaKit(),nivel);if(f.mer!=null||f.dir!=null)await fotos4(pegaKit(),nivel);realca(pegaKit());mundo=new Mundo(cena,R,f,nivel);mundo.p.desvia=!passeio;livre=passeio?null:new Corredor(mundo);itens=new Itens(cena,mundo.p,{...f,vazio:passeio},livre);R.toneMappingExposure=mundo.c.exp;U.molha.value=f.molha??mundo.c.molha??0;comp?.clima(mundo.c,mundo.c.exp);if(f.chuva&&!passeio)chuva=new Chuva(cena,mundo,nivel,f.chuva,comp);ar.material.uniforms.sol.value.set(...mundo.c.sol).normalize();ar.material.uniforms.cor.value.set(mundo.c.corSol);ar.material.uniforms.f.value=mundo.c.noite?.25:1;refl&&(refl.ok=false,refl.fila=0)
  if(luzF){cena.remove(luzF,luzF.target);luzF.dispose();luzF=null}if(mundo.c.noite||f.chuva&&!passeio&&nivel>0){luzF=new T.SpotLight(0xfff0d0,mundo.c.noite?170:0,75,.55,.7,1.6);cena.add(luzF,luzF.target)}}
let ocupado=false;
async function abre(f,depois){if(ocupado)return;ocupado=true;$('carga').hidden=false;$('cargaTxt').textContent='Montando '+f.nome+'…';await new Promise(r=>setTimeout(r,60));try{await carrega(f);await depois();try{await espera(R.compileAsync(cena,cam),12000)}catch{}desenha()}finally{$('carga').hidden=true;ocupado=false;ant=performance.now()}}
// a tela inicial fica em frente ao Patio Salinas: [distancia, lado, giro da camera]
const VIT=[341,1.6,-1],ESTRELA='luxo',GIRA=matchMedia('(prefers-reduced-motion:reduce)').matches?.1:6.2832/14;
// m: tela inicial. Mostra sempre o carro de luxo, de fabrica, girando no lugar. Sem m: o carro do jogador
function vitrine(m){const lx=m&&pronto3D(ESTRELA,nivel);if(m&&!lx)prepara3D([ESTRELA],nivel).then(()=>{if(estado=='menu'&&!ocupado&&pronto3D(ESTRELA,nivel))vitrine(1)});
  if(m){const c=naFrota(ESTRELA);$('vCarro').hidden=!lx;$('vNome').textContent=c.nome;$('vPreco').textContent=G.meus.includes(ESTRELA)?'já é seu, está na garagem':`na garagem por ${mil(c.preco)} moedas`}
  passeio=false;document.body.classList.remove('passeio');limpaCarros();eu=monta(lx?meuCarro(ESTRELA,1):meuCarro(),VIT[0],VIT[1]);if(m){eu.yaw=YAW0;poe(eu,0)}if(ofi?.on)eu.m.dano?.(0);mundo.atualiza(VIT[0],rel);tc=0;pp.length=0;camPos(0)}
function larga(f,p,onde0,volta){som.liga();passeio=!!p;document.body.classList.toggle('passeio',passeio);abre(f,async()=>{limpaCarros();const cl=carroDe(G.carro).cl;if(!passeio)await prepara3D(RIVAIS.map(r=>r[2][cl]),nivel,1);const ord=(passeio?[]:RIVAIS).map((r,i)=>({m:fabrica(r[2][cl],r[1],null,1),cl,nome:r[0],cor:r[1],base:f.riv*(1-.018*i)*ESC[cl]*(cl=='bici'?1.03:1),alvo:0,muda:0}));if(!passeio)for(const c of ord)c.m.lk=7;
    ord.forEach((c,i)=>{monta(c,-7-i*6,i%2?2.9:-2.9);c.alvo=c.x;riv.push(c)});eu=passeio?monta(meuVeic(G.veic),0,3.2):monta(meuCarro(),-7-5*6,2.9);if(!passeio)eu.m.lk=7;rel=0;cont=3.6;tc=0;vit=null;treme=0;pp.length=0;dano=.2;marcas.limpa();te.e=te.d=te.f=te.n=0;ultC=9;mostra('hud');estado='contagem';$('bSair').firstChild.textContent=passeio?'Sair do passeio':'Sair da corrida';$('ir').hidden=!(passeio&&ehRota(f));$('bVira').hidden=true;MAPA.solta();mapinha(!!(passeio&&f.real));if(passeio){estado='corrida';cont=0;vaiPara(onde0??(ehRota(f)?20:-20),volta);$('tF').textContent='Freio e ré';$('tN').textContent='Andar';$('hDica').textContent='Seta acima anda, abaixo freia e dá ré'}else{$('tF').textContent='Freio';$('tN').textContent='Nitro';$('hDica').textContent='Espaço solta o nitro'}lento=0;amos=0;camPos(1,true)})}
let ultC=9,passeio=false;const REMAX=-15;
// re: segurar o freio com o carro parado. Depois da re o carro espera no lugar ate apertar para andar
function marcha(j,r){if(!!j.re==!!r)return;j.re=r;$('tF').textContent=r?'Ré':'Freio';$('tN').textContent=r?'Andar':'Nitro';$('hDica').textContent=r?'Seta para cima: andar. Para baixo: ré':'Espaço solta o nitro';if(r)aviso('Ré')}
function vaiPara(s,volta){MAPA.solta();const j=eu;j.s=s;j.x=inicio(mundo,s)*(volta?-1:1);j.v=0;j.yaw=volta?Math.PI:0;j.dir=j.w0=j.alt=j.rol=0;j.cy=null;poe(j,0);mundo.atualiza(s,tc);camPos(1,true);poeT('hLoc',onde(mundo,s))}
const buzina=()=>{if(passeio&&estado=='corrida')som.ef.buzina(eu.vc.id)};
function passoLivre(dt){const j=eu;rel+=dt;tc+=dt;dirige(mundo,j,te,dt,(q,f)=>{if(q=='fim')aviso('Fim da rua. Faça o retorno');else{if(j.vc.id=='carro'||f>5)som.ef.bate();treme=Math.min(.25,f*.02);if(j.vc.id!='patins'&&j.vc.id!='ape'&&f>2){risca(.05);faisca(Math.sign(j.yaw)||1)}}});
  j.m.freio(te.f&&j.v>.1);poe(j,dt);particulas(dt);const c=olha(mundo,j,cam,dt,false,T);mundo.atualiza(j.s,tc,c);if(treme>0){treme-=dt;cam.position.y+=(Math.random()-.5)*treme*.5}
  if(luzF)ponto(j,0,j.vc.id=='carro'?2.2:1.05,e=>{luzF.position.set(e.x,e.y+1.1,e.z);ponto(j,0,26,q=>luzF.target.position.set(q.x,q.y,q.z))});
  const f=(cam.aspect<1?72:60)+Math.abs(j.v)*.25;if(Math.abs(cam.fov-f)>.05){cam.fov=mix(cam.fov,f,.08);cam.updateProjectionMatrix()}if(pV)pV.uniforms.f.value=0;
  const id=j.vc.id;if(id=='carro'||id=='motoca'){som.eletrico(0,0);som.motorEm(Math.abs(j.v),id=='carro'?46:27,0,false,true)}else som.eletrico(id=='moto'?Math.abs(j.v)/j.vc.vel:0,id=='bici'||id=='patins'?Math.abs(j.v)/j.vc.vel:0);
  poeT('hVel',Math.round(Math.abs(j.v)*3.6));poeT('hLoc',onde(mundo,j.s,j.x));mapeia(dt)}
function passo(dt){
  if(passeio&&estado=='corrida')return passoLivre(dt);
  if(estado=='contagem'){cont-=dt;const n=Math.ceil(cont-.6);if(n!=ultC){ultC=n;if(n>0&&n<4){aviso(n,1);som.ef.conta()}if(n==0){aviso('VAI!',1);som.ef.conta(1);estado='corrida'}}}
  const an=estado=='corrida',fi=estado=='fim';if(an)mapeia(dt);if(an)rel+=dt;tc+=dt;const p=mundo.p,j=eu;
  // jogador
  if(an||fi){const f=j.fo,K=f.k||1;let est=te.d-te.e;if(fi)est=lim((0-j.x)*.4,-1,1);const noAr=j.y>.05;
    if(j.re&&(te.n||fi)){marcha(j,0);j.esg=true}
    const usa=an&&te.n&&j.nit>0&&!j.esg&&j.v>=0;if(usa&&!j.us)som.ef.nitro();j.us=usa;if(usa){j.nit=Math.max(0,j.nit-dt*.3/f.nit);if(j.nit==0)j.esg=true}else{j.nit=Math.min(1,j.nit+dt*.014);if(!te.n)j.esg=false}
    const der=an&&te.f&&est&&j.v>20*K&&!noAr;j.der=der;const vm=f.vel*(usa?1.34:1)*(fi?.55:1);
    if(!te.f)j.par=0;if(j.re)j.v=te.f?Math.max(REMAX*(K<1?.15:1),j.v-13*(K<1?.3:1)*dt):Math.min(0,j.v+24*dt);else if(der){j.v+=(f.vel*.84-j.v)*dt*.9;j.nit=Math.min(1,j.nit+dt*.24)}else if(te.f&&an){j.v=Math.max(Math.min(j.v,0),j.v-30*(K<1?.4:1)*dt);if(j.v<=0&&(j.par=(j.par||0)+dt)>.3)marcha(j,1)}else if(j.v<vm)j.v=Math.min(vm,j.v+f.ace*(usa?2:1)*(1.12-j.v/(vm*1.02))*dt*1.15);else j.v+=(vm-j.v)*dt*1.4;
    j.est=mix(j.est||0,est,1-Math.exp(-dt*9));const vx=j.est*(6.5+j.v*.17)*f.con*(der?1.4:1)*(noAr?.35:1)*Math.min(1,Math.abs(j.v)/7);j.vx=mix(j.vx,vx,1-Math.exp(-dt*(8-4.2*(chuva?.k||0))));j.x+=j.vx*dt-(noAr?0:j.w.k*j.v*j.v/K*.11*dt/f.con*(K<1?.5:1));
    const q=j.x>0?1:-1,L=livre?(q>0?livre.dir(j.s):-livre.esq(j.s)):MEIA-1.05;if(j.x*q>L){j.x=q*Math.max(L,j.x*q-(.6+Math.abs(j.v)*.35)*dt*4);if(j.vx*q>1){j.v*=1-dt*.55;faisca(q)}if(j.vx*q>0)j.vx=0}
    j.vy-=26*dt;j.y+=j.vy*dt;if(j.y<=0){if(j.vy<-6){treme=.25;poeira(8)}j.y=0;j.vy=0}
    j.yaw=mix(j.yaw,Math.atan2(j.vx,Math.max(Math.abs(j.v),12*K))*(der?1.5:.85)*(j.v<0?-1:1)+(der?j.est*.34:0),1-Math.exp(-dt*9));j.rol=mix(j.rol,-j.est*.045*Math.min(Math.abs(j.v)/30/K,1),.12);j.arf=mix(j.arf,te.f&&an?.03:usa?-.03:0,.1);j.m.freio(te.f&&an);
    j.s+=j.v*dt;if(j.s<-75){j.s=-75;j.v=Math.max(j.v,0)}j.ima=Math.max(0,j.ima-dt);j.inv=Math.max(0,j.inv-dt);
    itens.passo(dt,tc,j,evento);
    const bt=j.m.bit??.85,tz=j.m.zR??-1.35;if(der){for(const x of bt?[-bt,bt]:[0])ponto(j,x,tz-.15,(e)=>{solta(e.x,e.y+.3,e.z,(Math.random()-.5)*2.6,.9+Math.random(),(Math.random()-.5)*2,1.25,1.25,0xe6e4e0,.3,0,3.2)})}
    const mk=!noAr&&(der||te.f&&!j.re&&j.v>9*K&&an);if(mk&&urb(p.zona(j.s)))for(const[k,x]of bt?[[0,-bt],[1,bt]]:[[0,0]])ponto(j,x,tz,e=>marcas.poe(k,e.x,e.y+.075,e.z,Math.sin(j.w.h),-Math.cos(j.w.h),der?.62:.42));else marcas.solta();
    if(usa&&j.cl=='bici'){for(let i=0;i<2;i++)ponto(j,(Math.random()-.5)*1.6,-.6-Math.random(),e=>solta(e.x,e.y+.2+Math.random()*1.5,e.z,-Math.sin(j.w.h)*3,0,Math.cos(j.w.h)*3,.4,.16,new T.Color(.9,1.6,3),.5,0,.5))}
    else if(usa)for(const q of j.m.esc||[[-.42,.32,-2.3],[.42,.32,-2.3]])ponto(j,-q[0],q[2],e=>{const mo=j.cl=='moto'?.62:1;solta(e.x,e.y+q[1]+j.y,e.z,Math.sin(j.w.h)*j.v*.86,0,-Math.cos(j.w.h)*j.v*.86,.13,.42*mo,new T.Color(.5,1.9,7),.85,0,-.8);solta(e.x,e.y+q[1]+j.y,e.z,Math.sin(j.w.h)*j.v*.72,0,-Math.cos(j.w.h)*j.v*.72,.1,.24*mo,new T.Color(7,2.2,.4),.6,0,-.6)});
    const zn=p.zona(j.s);if(!noAr&&!urb(zn)&&zn!='ponte'&&Math.abs(j.x)>4.6&&Math.random()<.6)ponto(j,Math.sign(j.x),-1.8,e=>solta(e.x,e.y+.2,e.z,0,.8,0,.9,1,0xb98a62,.25,0,2.4));
    if(an&&j.s>=p.comp)termina()}
  // rivais
  const RK=ESC[eu.cl]||1,LG=eu.cl=='carro'?[4.5,2.15,3.4]:[2.4,.95,1.8];
  for(const c of riv){if(an||fi){const dif=eu.s-c.s,el=1+lim(dif/420/RK,-.1,.11);let vm=c.base*el*(rel<3?.9:1);c.muda-=dt;if(c.muda<0){c.muda=2+Math.random()*3;c.alvo=[-3.6,-1.3,1.3,3.6][Math.random()*4|0]}
      for(const o of itens.ob){const d=o.s-c.s;if(d<2)continue;if(d>38)break;if(o.vivo&&Math.abs(o.x-c.alvo)<2.3)c.alvo=o.x>0?o.x-3.6:o.x+3.6}
      for(const o of[eu,...riv])if(o!=c){const d=o.s-c.s;if(d>0&&d<13&&Math.abs(o.x-c.x)<2.1){if(d<7)vm=Math.min(vm,Math.max(o.v*.98,3*RK));c.alvo=o.x>0?o.x-3.2:o.x+3.2}}
      c.alvo=livre?livre.poe(c.s+14,c.alvo,.2):lim(c.alvo,-5.5,5.5);c.v+=lim(vm-c.v,-20*dt,13*(RK<1?.32:1)*dt*(1.2-c.v/70/RK));const vx=lim((c.alvo-c.x)*1.6,-6.5,6.5);c.vx=mix(c.vx,vx,1-Math.exp(-dt*5));c.x+=c.vx*dt;if(livre){const a=livre.esq(c.s),b=livre.dir(c.s);if(c.x<a||c.x>b)c.x=lim(c.x,a,b)}c.est=c.vx*.1;c.yaw=Math.atan2(c.vx,Math.max(c.v,14*RK));c.rol=-c.vx*.005;c.s+=c.v*dt;if(!c.fimT&&c.s>=p.comp)c.fimT=rel;if(c.s>p.comp+230)c.v=0,c.base=0}
    // encostou no jogador
    if(an){const d=c.s-eu.s,x=c.x-eu.x;if(Math.abs(d)<LG[0]&&Math.abs(x)<LG[1]&&eu.y<1.2){if(Math.abs(d)>LG[2]){if(d>0&&eu.v>c.v){eu.v=Math.max(c.v*.93,eu.v-9);c.v+=3*RK;if(eu.inv<=0){som.ef.bate();treme=.2;eu.inv=.8}}else if(d<0&&c.v>eu.v)c.v=Math.max(eu.v*.95,0)}else{const q=(LG[1]-Math.abs(x))*(x<0?-1:1);c.x+=q*.6;eu.x-=q*.4;eu.vx-=q*3;faisca(Math.sign(x),1)}}}
    c.m.raiz.visible=Math.abs(c.s-eu.s)<420;poe(c,dt)}
  poe(j,dt);mundo.atualiza(j.s,tc);particulas(dt);
  if(luzF)ponto(j,0,2.2,e=>{luzF.position.set(e.x,e.y+1.1,e.z);const q=p.ec(j.s+26,j.x);luzF.target.position.set(q.x,q.y,q.z)});
  chuva?.passo(dt,j.s,p,[eu,...riv],solta,aviso,an);if(chuva&&luzF)luzF.intensity=190*chuva.n;
  camPos(dt);if(j.cl=='bici'){som.motorEm(0,1,0,0,false);som.eletrico(0,Math.abs(j.v)/j.fo.vel)}else{som.eletrico(0,0);som.motorEm(Math.abs(j.v),j.fo.vel*(j.cl=='moto'?1.12:1.34),j.us,j.der,an||estado=='contagem')}if(an||estado=='contagem')painel();if(fi&&vit)festa(dt)}
function ponto(c,x,fr,fn){const h=c.w.h+c.yaw;fn({x:c.w.x+Math.cos(h)*x+Math.sin(h)*fr,y:c.w.y,z:c.w.z+Math.sin(h)*x-Math.cos(h)*fr})}
function faisca(q){if(eu.cl=='bici')return;risca(.012);for(let i=0;i<6;i++)ponto(eu,q*(eu.m.larg||1.15),(Math.random()*3-1.5)*(eu.cl=='carro'?1:.5),e=>solta(e.x,e.y+.5,e.z,Math.sin(eu.w.h)*eu.v*.6+(Math.random()-.5)*6,2+Math.random()*4,-Math.cos(eu.w.h)*eu.v*.6,.25+Math.random()*.35,.04+Math.random()*.06,new T.Color(12,5.5,1.2),1,14,0))}
function poeira(n){for(let i=0;i<n;i++)ponto(eu,Math.random()*2-1,Math.random()*3-2,e=>solta(e.x,e.y+.2,e.z,(Math.random()-.5)*5,1.2,(Math.random()-.5)*5,.8,1.2,0xc7b49a,.35,0,2))}
function evento(t,o,d){const j=eu;if(estado!='corrida')return;
  if(t=='moeda'){j.moedas++;j.nit=Math.min(1,j.nit+.012);som.ef.moeda();ponto(j,o.x-j.x,2,e=>{for(let i=0;i<4;i++)solta(e.x,e.y+1+o.y,e.z,Math.sin(j.w.h)*j.v*.7+(Math.random()-.5)*5,2+Math.random()*2,-Math.cos(j.w.h)*j.v*.7+(Math.random()-.5)*5,.35,.22,new T.Color(5,3.2,.6),1,5,0)})}
  if(t=='nitro'){j.nit=Math.min(1,j.nit+.45);som.ef.item();aviso('Nitro cheio')}if(t=='ima'){j.ima=8;som.ef.item();aviso('Ímã de moedas')}
  if(t=='rampa'&&j.vy<=0&&j.v>4){j.y=Math.max(j.y,(d<0?3-Math.min(3,-d)*0:3-d)/6*1.1*1);if(d<=-1.6||j.y>1){j.vy=9.4;j.y=Math.max(j.y,1.05);som.ef.salto()}else j.vy=.6}
  if(t=='bate'){som.ef.bate();if(j.inv<=0){j.v*=j.fo.forte?.8:.66;treme=.42;j.inv=.9;risca(.14);faisca(1);faisca(-1)}poeira(4)}}
const cp=new T.Vector3,ca=new T.Vector3;let fovA=62;
// tela inicial: a camera quase nao mexe, quem gira e o carro. Em pe, a imagem desce para o carro ficar abaixo dos botoes
const YAW0=-.5;function camMenu(dt){const j=eu,e=mundo.p.ec(j.s,j.x);giro+=dt*.16;j.yaw=(j.yaw+dt*GIRA)%6.2832;const w=innerWidth,h=innerHeight,larg=cam.aspect>1.15,a=-e.h+VIT[2]+Math.sin(giro*1.3)*.02+Math.PI,d=larg?8.1:8;
  cam.position.set(e.x+Math.sin(a)*d,e.y+(larg?1.45:1.7),e.z+Math.cos(a)*d);const f=larg?-1.75:0;cam.lookAt(e.x+Math.cos(a)*f,e.y+(larg?1.1:.9),e.z-Math.sin(a)*f);cam.fov=larg?44:77;if(larg){if(cam.view?.enabled)cam.clearViewOffset()}else cam.setViewOffset(w,h,0,-h*.3,w,h);cam.updateProjectionMatrix()}
function camPos(dt,ja){const p=mundo.p,j=eu,o={};if(passeio&&estado=='corrida'){olha(mundo,j,cam,dt,ja,T);cam.fov=cam.aspect<1?72:60;cam.updateProjectionMatrix();return}
  if(ofi?.on){ofi.passo(dt,j,cam,cat,ja);vista();return}
  if(cam.view?.enabled&&estado!='menu')cam.clearViewOffset();if(estado=='menu'){camMenu(dt);return}
  if(estado=='garagem'){giro+=dt*.32;const e=p.ec(j.s,j.x),a=-e.h+giro+Math.PI,larg=cam.aspect>1.15,pq=j.vc&&j.vc.id!='carro'||j.cl&&j.cl!='carro'?.56:1,d=7*(larg?1:1.5)*pq;
    cp.set(e.x+Math.sin(a)*d,e.y+1.9,e.z+Math.cos(a)*d);cam.position.copy(cp);const f=(larg?-1.7:0)*pq,rx=Math.cos(a),rz=-Math.sin(a);cam.lookAt(e.x+rx*f,e.y+(larg?.95:-.7),e.z+rz*f);cam.fov=46;cam.updateProjectionMatrix();return}
  const v=j.v/50/(ESC[j.cl]||1),du=j.cl!='carro',at=p.ec(j.s-(du?4.5:6.5)-v*.9,j.x*(du?.93:.86)),fr=p.ec(j.s+(du?10:13),j.x*(du?.8:.62));
  if(estado=='fim'){const e=j.w,a=-e.h+Math.min(tc*.5,2.5)+Math.sin(tc*.2)*.1,k=lim(tc/2,0,1),f=cam.aspect>1.1?-2.2*k:0;cp.set(e.x+Math.sin(a)*7.6,e.y+2.3-k*.6,e.z+Math.cos(a)*7.6);cam.position.copy(cp);cam.lookAt(e.x+Math.cos(a)*f,e.y+.9,e.z-Math.sin(a)*f);cam.fov=mix(cam.fov,54,.05);cam.updateProjectionMatrix();if(pV)pV.uniforms.f.value*=.9;return}
  const ab=estado=='contagem'?lim((cont-1.4)/2.2,0,1):0;cp.set(at.x,at.y+(du?2.15:2.35)+j.y*.65+ab*2.2,at.z);if(ab>0){const e=p.ec(j.s-7+ab*16,j.x-ab*9);cp.set(mix(cp.x,e.x,ab),mix(cp.y,e.y+2.6,ab),mix(cp.z,e.z,ab))}
  cam.position.copy(cp);if(treme>0){treme-=dt;cam.position.x+=(Math.random()-.5)*treme*.7;cam.position.y+=(Math.random()-.5)*treme*.7}if(j.us)cam.position.y+=Math.sin(tc*60)*.012;
  ca.set(fr.x,fr.y+1.05+j.y*.5,fr.z);if(ab>0)ca.lerp(new T.Vector3(j.w.x,j.w.y+.8,j.w.z),ab);cam.lookAt(ca);cam.rotateZ(-j.est*.022-j.w.k*1.6);
  fovA=mix(fovA,(cam.aspect<1?74:60)+v*7+(j.us?13:0),ja?1:1-Math.exp(-dt*4));cam.fov=fovA;cam.updateProjectionMatrix();if(pV)pV.uniforms.f.value=mix(pV.uniforms.f.value,(j.us?1:0)+Math.max(0,v-.8)*.5,.1)}
function festa(dt){if(vit>3)return;if(Math.random()<dt*26){const c=[0xffd21f,0xff3b30,0x1fa9ff,0x2fc46b,0xff5fb0][Math.random()*5|0],e=eu.w;solta(e.x+(Math.random()-.5)*12,e.y+6+Math.random()*3,e.z+(Math.random()-.5)*12,(Math.random()-.5)*3,-1,(Math.random()-.5)*3,3,.26,c,1,1.2,0)}}
const posicao=()=>1+riv.filter(c=>c.fimT!=null||c.s>eu.s).length;
function termina(){const pos=posicao(),t=rel,f=fase;estado='fim';vit=pos;tc=0;const pr=[300,200,150,80,50,30][pos-1]*f.premio|0,tot=eu.moedas*5+pr;G.moedas+=tot;const est=pos<4?4-pos:0,i=FASES.indexOf(f),tinha=i<FASES.length-1&&aberta(i+1);G.estrelas[f.id]=Math.max(G.estrelas[f.id]||0,est);
  const rk=G.rank[f.id]??=[],rec=!rk.length||t<rk[0].t,reg={n:G.nome||'Você',t};rk.push(reg);rk.sort((a,b)=>a.t-b.t);rk.length=Math.min(rk.length,5);salva();if(pos<4)som.ef.vence();
  $('fTit').textContent=['','Você venceu!','Segundo lugar!','Terceiro lugar!','Quase lá!','Continue tentando!','Continue tentando!'][pos];$('fPos').textContent=pos+'º';$('fEst').innerHTML=estr(est);$('fTempo').textContent=tempo(t);$('fRec').hidden=!rec;$('fMoe').textContent=`${eu.moedas} × 5`;$('fPre').textContent='+'+mil(pr);$('fTot').textContent=mil(tot);
  $('fRank').innerHTML=rk.map(r=>`<li class="${r==reg?'eu':''}"><span>${esc(r.n)}</span><b>${tempo(r.t)}</b></li>`).join('');
  $('fNova').hidden=!(i<FASES.length-1&&est&&!tinha);if(i<FASES.length-1)$('fNova').textContent='Fase liberada: '+FASES[i+1].nome;$('bProx').hidden=!(i<FASES.length-1&&aberta(i+1));$('bProx').onclick=()=>larga(FASES[i+1]);setTimeout(()=>{if(estado=='fim')mostra('fim')},1700)}

// ---------- telas ----------
const ESTR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z"/></svg>',estr=n=>`<span class="est" role="img" aria-label="${n} de 3 estrelas">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}">${ESTR}</i>`).join('')}</span>`;
function mostra(n){for(const s of document.querySelectorAll('.t'))s.hidden=s.id!=n;$('bolso').hidden=n=='mapa'||n=='hud'||n=='pausa'||n=='fim';$('bolsoN').textContent=mil(G.moedas)}
let av;function aviso(t,g){const a=$('aviso');a.textContent=t;a.className=g?'g':'';void a.offsetWidth;a.classList.add('v');clearTimeout(av);av=setTimeout(()=>a.className='',g?800:1300)}
const cb={};const poeT=(i,v)=>{if(cb[i]!==v){cb[i]=v;$(i).textContent=v}};
function painel(){const p=lim(eu.s/mundo.p.comp,0,1);poeT('hPos',posicao()+'º');poeT('hTempo',tempo(rel).slice(0,-1));poeT('hMoe',eu.moedas);poeT('hVel',Math.round(Math.abs(eu.v)*(eu.cl=='bici'?3.6:4.1)));$('hNit').style.transform=`scaleX(${eu.nit.toFixed(3)})`;$('nitro').classList.toggle('on',!!eu.us);$('hIma').hidden=!(eu.ima>0);$('hEu').style.left=p*100+'%';riv.forEach((c,i)=>{$('hr'+i).style.left=lim(c.s/mundo.p.comp,0,1)*100+'%'})}
// ---------- escolha do passeio ----------
function telaPasseio(){estado='garagem';prova=null;cat='veiculo';sala(true);ofi.olha('veiculo');passeio=false;document.body.classList.remove('passeio');limpaCarros();const v=VEIC.find(v=>v.id==G.veic)||VEIC[0];eu=monta(meuVeic(v.id),30,0);mundo.atualiza(30,rel);pp.length=0;mostra('escolha');const mod=doPasseio(v.id),mc=mod&&carroDe(mod);$('eNome').textContent=mc?mc.nome:v.nome;$('eTipo').textContent=mc?mc.tipo:v.tipo;$('eTxt').textContent=mc?mc.txt:v.txt;
  $('eMod').hidden=!mod;if(mod){const L=CARROS.filter(c=>c.cl==(v.id=='carro'?'carro':v.id=='motoca'?'moto':'bici')),i=L.findIndex(c=>c.id==mod);$('eQual').textContent=`${i+1} de ${L.length}`;const vai=d=>async()=>{som.liga();som.ef.clique();const n=L[(i+d+L.length)%L.length].id;G[CLV[v.id]]=n;salva();await prepara3D([n],nivel);if(estado=='garagem'&&G[CLV[v.id]]==n)telaPasseio()};$('eAnt').onclick=vai(-1);$('ePro').onclick=vai(1)}
  for(const b of $('eVei').children){b.classList.toggle('on',b.dataset.v==v.id);b.setAttribute('aria-pressed',b.dataset.v==v.id);b.onclick=()=>{som.liga();som.ef.clique();G.veic=b.dataset.v;salva();const m=doPasseio(G.veic);if(m)prepara3D([m],nivel).then(()=>{if(estado=='garagem'&&G.veic==b.dataset.v)telaPasseio()});else telaPasseio()}}
  const m0=doPasseio(v.id);if(m0&&!pronto3D(m0,nivel))prepara3D([m0],nivel).then(()=>{if(estado=='garagem'&&!$('escolha').hidden&&pronto3D(m0,nivel))telaPasseio()})}
$('eOnde').innerHTML=[['cidade','Salinas inteira, com fotos reais'],...FASES.filter(f=>!f.real).map(f=>[f.id,f.nome])].map(([i,n])=>`<option value="${i}">${n}</option>`).join('');
$('ir').innerHTML='<b>Ir direto para</b>'+PARADAS.map(([n],i)=>`<button data-i="${i}">${n}</button>`).join('');for(const b of $('ir').querySelectorAll('button'))b.onclick=()=>{som.ef.clique();const[,s,r]=PARADAS[b.dataset.i],f=ROTAS()[r||0],igual=fase==f||ehRota(fase)&&s<(fase==DIRETA||f==DIRETA?700:1020);if(igual){pausa(false);vaiPara(s)}else{som.suspende(false);larga(f,true,s)}};
let viraPara=null;$('bVira').onclick=()=>{if(!viraPara)return;som.ef.clique();const[,,,r,s,t]=viraPara;larga(ROTAS()[r],true,s,t)};
function olhaVira(){const v=passeio&&VIRA[fase.id]?.find(([a,b])=>eu.s>a&&eu.s<b)||null;if(v==viraPara&&$('bVira').hidden==!v)return;viraPara=v;$('bVira').hidden=!v;if(v)$('bVira').textContent=v[2]}
function menu(){estado='menu';prova=null;sala(false);vitrine(1);mostra('inicio')}
function irMenu(){som.motorEm(0,1,0,0,false);som.eletrico(0,0);if(fase!=FASES[0]||!mundo)abre(FASES[0],async()=>menu());else menu()}
function telaFases(){$('lista').innerHTML=FASES.map((f,i)=>{const a=aberta(i),r=G.rank[f.id]?.[0];return`<button class="fase" data-i="${i}" ${a?'':'disabled'}><img src="v10/img/${f.id}.jpg" alt=""><span class="fn">Fase ${i+1}</span><strong>${f.nome}</strong><span class="fh">${f.hora}</span>${a?estr(G.estrelas[f.id]||0):'<span class="tr">Chegue entre os 3 primeiros na fase anterior</span>'}<span class="fr">${r?`Recorde: ${esc(r.n)}, ${tempo(r.t)}`:a?'Ainda sem recorde':''}</span></button>`}).join('');for(const b of $('lista').children)b.onclick=()=>{som.ef.clique();larga(FASES[b.dataset.i])};mostra('fases')}
let ver='hatch';
function trocaVitrine(){const v=ver,g=G.carro;const poeV=()=>{const g=G.carro;G.carro=v;vitrine();G.carro=g;if(ofi?.on)camPos(0)};if(pronto3D(v,nivel))poeV();else prepara3D([v],nivel).then(()=>{if(ver==v&&estado=='garagem')poeV()})}
// ---------- garagem: entra e sai do galpao ----------
let ofi=null,cat='veiculo';
function sala(b){if(!b){if(!ofi?.on)return;ofi.on=false;cena.remove(ofi.g);for(const o of ofi.some)o.visible=true;Object.assign(cena,ofi.velho);cena.fog.near=ofi.fog[0];cena.fog.far=ofi.fog[1];cena.fog.color.copy(ofi.fog[2]);R.toneMappingExposure=mundo.c.exp;comp?.clima(mundo.c,mundo.c.exp);cam.clearViewOffset();if(refl)refl.ok=false;return}
  if(ofi&&ofi.nivel!=nivel){sala(false);ofi.fim();ofi=null}if(ofi?.on)return;
  if(!ofi){ofi=new Oficina(R,nivel,pegaKit());ofi.desenha=()=>{reflete(ofi.env,[eu.m]);const k=pegaKit();for(const n of['lata','lata2'])if(k[n].envMap!==ofi.env){k[n].envMap=ofi.env;k[n].needsUpdate=true}if(comp)comp.desenha();else R.render(cena,cam)}}
  ofi.on=true;ofi.some=cena.children.filter(o=>o.visible&&o!=ofi.g&&o!=eu?.m.raiz);for(const o of ofi.some)o.visible=false;cena.add(ofi.g);
  const f=cena.fog;ofi.velho={environment:cena.environment,environmentIntensity:cena.environmentIntensity};ofi.fog=[f.near,f.far,f.color.clone()];f.near=60;f.far=400;f.color.set(0x14100d);cena.environment=ofi.env;cena.environmentIntensity=.55;R.toneMappingExposure=1;
  if(comp){comp.clima({noite:1,sol:[0,1,0],corSol:0,ar:0},1);comp.b.strength=.32;comp.b.threshold=1.5;comp.l.uniforms.ar.value=0}ofi.passo(0,eu,cam,cat,true);vista()}
// sobe a imagem para o carro nao ficar atras dos botoes
function vista(){const w=innerWidth,h=innerHeight,g=!$('garagem').hidden,e=!$('escolha').hidden,pe=g?$('gPe').offsetHeight:0,x=e?(w>h?-w*.19:0):g&&w>900?-w*.09:0,y=e?(w>h?0:h*.2):pe*.5-(w<=700?h*.02:0);cam.setViewOffset(w,h,x,y,w,h)}
// ---------- garagem: escolher, experimentar e comprar ----------
const IC='<i class="m"></i>',visAtual=()=>prova?.id==ver?prova.v:visDe(ver),temPeca=(k,o)=>!o||visDe(ver).tem.includes(k+':'+o);
function contaProva(){if(prova?.id!=ver)return 0;const u=visDe(ver);let t=0;for(const c of CATS){const n=prova.v[c.id]||'';if(n!=(u[c.id]||'')&&!temPeca(c.id,n))t+=c.ops.find(o=>o.id==n).preco;if(c.cor){const k=c.id+'C',q=prova.v[k]||c.cor.ini;if(q!=(u[k]||c.cor.ini)&&q!=c.cor.ini&&!temPeca(k,q))t+=c.cor.preco}}return t}
function guardaProva(){const u=visDe(ver);for(const c of CATS)for(const k of[c.id,c.id+'C']){const n=prova.v[k];if(n&&!u.tem.includes(k+':'+n))u.tem.push(k+':'+n)}G.vis[ver]={...prova.v,tem:u.tem};prova=null;salva()}
function experimenta(k,o){const v={...visAtual(),[k]:o};if(!o)delete v[k];prova={id:ver,v};if(contaProva()==0){guardaProva();som.ef.clique()}else som.ef.peca();trocaVitrine();telaGar()}
const PREMEL=[150,300,550,900,1400];
function telaGar(){estado='garagem';const c=carroDe(ver),tem=G.meus.includes(ver),f=forca(ver),m=mel(ver),u=visDe(ver),v=visAtual();mostra('garagem');sala(true);const L=[{id:'veiculo',nome:c.cl=='carro'?'Carro':c.cl=='moto'?'Moto':'Bicicleta'},...tem?[{id:'motor',nome:'Desempenho'},{id:'cor',nome:'Cor'},...CATS.filter(q=>q.de.includes(c.cl))]:[]];if(!L.some(q=>q.id==cat))cat='veiculo';ofi.olha(cat);
  $('gNome').textContent=c.nome;$('gTipo').textContent=c.tipo;$('gTxt').textContent=c.txt;$('gInf').classList.toggle('so',cat!='veiculo'&&cat!='motor');
  $('gBar').innerHTML=(c.cl=='bici'?[['Velocidade',(f.vel-10)/6.5],['Arrancada',(f.ace-2.6)/4],['Agilidade',f.con/.95]]:[['Velocidade',(f.vel-40)/20],['Arrancada',(f.ace-10)/22],['Controle',(f.con-.7)/1]]).concat([['Nitro',(f.nit-.6)/1.9]]).map(([n,v])=>`<div><span>${n}</span><i><b style="width:${lim(v,.05,1)*100}%"></b></i></div>`).join('');
  const lista=(id,h,at)=>{const e=$(id),x=e.dataset.q==at?e.scrollLeft:0;e.dataset.q=at;e.innerHTML=h;e.scrollLeft=x;const on=e.querySelector('.on');if(on&&(on.offsetLeft<e.scrollLeft||on.offsetLeft+on.offsetWidth>e.scrollLeft+e.clientWidth))e.scrollLeft=on.offsetLeft-e.clientWidth/2+on.offsetWidth/2;return[...e.children]};
  for(const b of lista('gCat',L.map(q=>`<button data-k="${q.id}" class="${q.id==cat?'on':''} ${prova&&((prova.v[q.id]||'')!=(u[q.id]||'')||(prova.v[q.id+'C']||'')!=(u[q.id+'C']||''))?'mu':''}" aria-pressed="${q.id==cat}">${q.nome}</button>`).join(''),'c'))b.onclick=()=>{som.ef.clique();cat=b.dataset.k;telaGar()};
  const C=CATS.find(q=>q.id==cat),card=(k,n,p,on,uso,di)=>`<button data-k="${k}" class="${on?'on':''} ${uso?'uso':''}" aria-pressed="${on}" ${di?'disabled':''}><strong>${n}</strong><small>${p}</small></button>`;let msg='',cor='';
  if(cat=='veiculo')for(const b of lista('gOps',CARROS.filter(x=>x.cl==c.cl).map(x=>card(x.id,x.nome,G.meus.includes(x.id)?G.carro==x.id?'Em uso':'Seu':IC+mil(x.preco),x.id==ver,G.carro==x.id)).join(''),'v'+c.cl))b.onclick=()=>{som.ef.clique();ver=b.dataset.k;prova=null;trocaVitrine();telaGar()};
  else if(cat=='motor'){for(const b of lista('gOps',[['motor',c.cl=='bici'?'Pernas':'Motor'],['pneus','Pneus'],['nitro','Nitro']].map(([k,n])=>card(k,n,`<span class="nv">${PREMEL.map((_,i)=>`<i class="${i<m[k]?'on':''}"></i>`).join('')}</span>${m[k]>4?'No máximo':IC+mil(PREMEL[m[k]])}`,0,0,m[k]>4||G.moedas<PREMEL[m[k]])).join(''),'m'))b.onclick=()=>{const k=b.dataset.k;G.moedas-=PREMEL[m[k]];m[k]++;salva();som.ef.oficina();telaGar()};msg='Cada nível deixa o veículo mais forte nas corridas.'}
  else if(cat=='cor'){const at=G.tinta[ver]||c.cor;for(const b of lista('gOps',(CORES.some(q=>q[0]==at)?CORES:[[at,'Cor de fábrica'],...CORES]).map(([t,n])=>`<button class="tn ${t==at?'on':''}" style="background:${t}" data-k="${t}" aria-label="${n}" title="${n}" aria-pressed="${t==at}"></button>`).join(''),'t'))b.onclick=()=>{G.tinta[ver]=b.dataset.k;salva();som.ef.spray();trocaVitrine();telaGar()};msg=corFixa(u)?'A pintura especial em uso tem cor própria. Para ver a cor daqui, volte para outra pintura.':'As cores são de graça.'}
  else{for(const b of lista('gOps',C.ops.map(o=>{const uso=(u[cat]||'')==o.id;return card(o.id,o.nome,uso?'Em uso':temPeca(cat,o.id)?o.id?'Sua':'Grátis':IC+mil(o.preco),(v[cat]||'')==o.id,uso)}).join(''),cat))b.onclick=()=>experimenta(cat,b.dataset.k);
    if(C.cor&&(v[cat]||cat=='rodas'&&v.rodasC)){const k=cat+'C',at=v[k]||C.cor.ini;cor=C.cor.l.map(q=>{const[n]=corDe(q),h=amostra(q),pg=q!=C.cor.ini&&!temPeca(k,q);return`<button data-k="${q}" class="${q==at?'on':''}" style="background:${h}" aria-label="${n}${pg?`, ${C.cor.preco} moedas`:''}" title="${n}" aria-pressed="${q==at}"></button>`}).join('');const q=v[k]||C.cor.ini;msg=corDe(q)[0]+(q!=C.cor.ini&&!temPeca(k,q)?` +${C.cor.preco}`:'')}}
  $('gCor').innerHTML=cor;for(const b of $('gCor').children)b.onclick=()=>experimenta(cat+'C',b.dataset.k);
  const b=$('gOk'),t=contaProva();b.disabled=false;
  if(!tem){const fal=c.preco-G.moedas;b.textContent=fal>0?`Faltam ${mil(fal)} moedas`:`Comprar por ${mil(c.preco)}`;b.disabled=fal>0;msg='Compre para poder mudar rodas, pintura e tudo mais.';b.onclick=()=>{G.moedas-=c.preco;G.meus.push(ver);G.carro=ver;salva();som.ef.compra();trocaVitrine();telaGar()}}
  else if(t){const fal=t-G.moedas;b.textContent=fal>0?`Faltam ${mil(fal)} moedas`:`Comprar por ${mil(t)}`;b.disabled=fal>0;msg=msg&&cor?msg:'Você está experimentando. Só paga se comprar.';b.onclick=()=>{G.moedas-=t;guardaProva();som.ef.oficina();trocaVitrine();telaGar()}}
  else{b.textContent=G.carro==ver?'Correr':'Usar este';b.onclick=()=>{som.ef.clique();if(G.carro==ver)telaFases();else{G.carro=ver;salva();telaGar()}}}
  $('gDes').hidden=!prova||!tem;$('gDes').onclick=()=>{som.ef.clique();prova=null;trocaVitrine();telaGar()};$('gMsg').textContent=msg;$('bolsoN').textContent=mil(G.moedas);
  for(const b of $('gCl').children){const o=b.dataset.c==c.cl;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o);b.onclick=()=>{som.ef.clique();prova=null;ver=(CARROS.find(x=>x.cl==b.dataset.c&&x.id==G.carro)||CARROS.find(x=>x.cl==b.dataset.c&&G.meus.includes(x.id))||CARROS.find(x=>x.cl==b.dataset.c)).id;trocaVitrine();telaGar()}}
  vista()}
// girar o carro com o dedo ou o mouse
for(const n of['garagem','escolha']){let px=null;const e=$(n);e.addEventListener('pointerdown',v=>{if(v.target.closest('button,select,#gPe'))return;px=v.clientX;e.setPointerCapture(v.pointerId)});e.addEventListener('pointermove',v=>{if(px==null||!ofi?.on)return;ofi.arrasta(v.clientX-px);px=v.clientX});for(const q of['pointerup','pointercancel'])e.addEventListener(q,()=>px=null)}
// a primeira entrada monta o galpao: mostra um aviso rapido
async function entraGar(f){if(ofi?.nivel===nivel){f();return}$('carga').hidden=false;$('cargaTxt').textContent='Abrindo a garagem…';await new Promise(r=>setTimeout(r,50));f();try{desenha()}catch{}$('carga').hidden=true}
// ---- mapa da cidade: pinta de verde por onde a pessoa ja passou ----
let tMini=0,tSal=0,deMapa='';
function mapeia(dt){const j=eu,S=MAPA.lugarNaCidade(fase,j.s);if(S==null)return;if(passeio)olhaVira();const n=MAPA.marca(G.rods,S,j.x);if(n){G.rods=n;tSal=tSal||4}if(tSal>0&&(tSal-=dt)<=0){tSal=0;salva()}if(passeio&&(tMini-=dt)<=0){tMini=.2;MAPA.mini($('mini'),G.rods,S,j.yaw)}}
// mapinha do canto: da para esconder e mostrar, e o jogo lembra da escolha
let temMini=false;function mapinha(b=temMini){temMini=b;const v=b&&!G.semMini,o=$('bOcu');$('bMini').classList.toggle('on',v);o.hidden=!b;o.classList.toggle('so',!v);o.textContent=v?'Ocultar mapa':'Mostrar mapa';tMini=0}
function trocaMini(){if(!temMini)return;G.semMini=!G.semMini;salva();mapinha()}
function abreMapa(){const h=!$('hud').hidden;if(h){if(estado!='corrida'&&estado!='contagem')return;pausa(true);deMapa='hud'}else deMapa=!$('pausa').hidden?'pausa':'inicio';const S=deMapa=='inicio'?null:MAPA.lugarNaCidade(fase,eu.s);mostra('mapa');salva();MAPA.mostraMapa(G.rods,S==null?null:{S,yaw:passeio?eu.yaw:0})}
function fechaMapa(){MAPA.fechaMapa();if(deMapa=='hud')pausa(false);else mostra(deMapa)}
function pausa(b){if(b&&(estado=='corrida'||estado=='contagem')){pausa.de=estado;estado='pausa';mostra('pausa');som.suspende(true)}else if(!b&&estado=='pausa'){estado=pausa.de;mostra('hud');som.suspende(false);te.e=te.d=te.f=te.n=0;ant=performance.now()}}
const clic=(i,f)=>$(i).onclick=()=>{som.liga();som.ef.clique();f()};
const guardaNome=()=>{const n=$('nome').value.trim().slice(0,14);if(n)G.nome=n;salva()};clic('bJogar',()=>{guardaNome();telaFases()});clic('bPas',()=>{guardaNome();entraGar(telaPasseio)});clic('vE',()=>irMenu());clic('eOk',()=>{const f=FASES.find(f=>f.id==$('eOnde').value)||CIDADE;larga(f,true)});$('tB').onpointerdown=e=>{e.preventDefault();buzina()};clic('bGar',()=>entraGar(()=>{ver=G.carro;cat='veiculo';vitrine();telaGar()}));clic('bAj',()=>telaAj());clic('vF',()=>irMenu());clic('vG',()=>irMenu());clic('vA',()=>irMenu());
MAPA.ligaMapa();clic('bMini',abreMapa);clic('bOcu',trocaMini);clic('bMapaI',abreMapa);clic('bMapaP',abreMapa);clic('mFecha',fechaMapa);clic('bPausa',()=>pausa(true));clic('bVolta',()=>pausa(false));clic('bRe',()=>{som.suspende(false);larga(fase,passeio)});clic('bSair',()=>{som.suspende(false);irMenu()});clic('bDeNovo',()=>larga(fase));clic('bGar2',()=>abre(FASES[0],async()=>{ver=G.carro;cat='veiculo';vitrine();telaGar()}));clic('bMenu',()=>irMenu());
function telaAj(){mostra('ajustes');$('aMus').checked=G.musica;$('aEf').checked=G.efeitos;$('aQ').value=G.q}
$('aMus').onchange=e=>{G.musica=som.cfg.musica=e.target.checked;som.volumes();salva()};$('aEf').onchange=e=>{G.efeitos=som.cfg.efeitos=e.target.checked;som.volumes();salva()};$('aQ').onchange=e=>{G.q=e.target.value;salva();escolhe();abre(FASES[0],async()=>{estado='menu';vitrine(1)})};
$('aZera').onclick=e=>{const b=e.currentTarget;if(b.dataset.ok){const n=G.nome;G={...novo(),nome:n};salva();b.dataset.ok='';b.textContent='Progresso apagado';irMenu()}else{b.dataset.ok='1';b.textContent='Toque de novo para apagar tudo'}};
$('nome').value=G.nome;som.cfg.musica=G.musica;som.cfg.efeitos=G.efeitos;
// ---------- controles ----------
const TC={ArrowLeft:'e',a:'e',A:'e',ArrowRight:'d',d:'d',D:'d',ArrowDown:'f',s:'f',S:'f',' ':'n',Shift:'n',ArrowUp:'n',w:'n',W:'n'};
addEventListener('keydown',e=>{if(e.target.matches?.('input,select'))return;if(e.key=='h'||e.key=='H')buzina();if((e.key=='n'||e.key=='N')&&!$('hud').hidden)trocaMini();const ma=!$('mapa').hidden;if(ma&&/^(Escape|m|M)$/.test(e.key))return fechaMapa();if(ma)return;if(e.key=='m'||e.key=='M'){if(!$('hud').hidden||!$('pausa').hidden)abreMapa();return}if(e.key=='Escape'||e.key=='p')pausa(estado!='pausa');const k=TC[e.key];if(k&&(estado=='corrida'||estado=='contagem')){te[k]=1;e.preventDefault()}});addEventListener('keyup',e=>{const k=TC[e.key];if(k)te[k]=0});
for(const[i,k]of[['tE','e'],['tD','d'],['tF','f'],['tN','n']]){const b=$(i),off=()=>{te[k]=0;b.classList.remove('a')};b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}te[k]=1;b.classList.add('a')};b.onpointerup=b.onpointercancel=b.onlostpointercapture=off;b.oncontextmenu=e=>e.preventDefault()}
document.body.classList.toggle('toque',toque);addEventListener('blur',()=>{te.e=te.d=te.f=te.n=0});document.addEventListener('visibilitychange',()=>{if(document.hidden){pausa(true);som.suspende(true)}else if(estado!='pausa')som.suspende(false)});
$('hBar').insertAdjacentHTML('afterbegin',RIVAIS.map((r,i)=>`<i id="hr${i}" style="background:${r[1]}"></i>`).join(''));
// ---------- laco principal ----------
let ant=performance.now(),lento=0,amos=0;
function laco(t){if(window.__parar)return;requestAnimationFrame(laco);const d=(t-ant)/1000;ant=t;if(ocupado||estado=='carga'||estado=='pausa')return;const dt=lim(d,0,.05);
  if(ofi?.on){rel+=dt;tc+=dt;camPos(dt)}else if(estado=='menu'||estado=='garagem'){rel+=dt;tc+=dt;poe(eu,dt);mundo.atualiza(eu.s,tc);particulas(dt);camPos(dt);if(pV)pV.uniforms.f.value=0}else for(let r=dt;r>1e-5;r-=1/60)passo(Math.min(r,1/60));desenha();
  // se o aparelho estiver lento, alivia sozinho
  if(estado=='corrida'&&G.q=='auto'&&d<.5){lento+=d;if(++amos>=100){const m=lento/amos;lento=amos=0;if(m>1/40){if(fator>.75){fator-=.15;tamanho()}else if(nivel>0){nivel--;fator=nivel?.9:.85;prepara();}}}}}
window.__jogo={PASSARELA,DIRETA,get ofi(){return ofi},get prova(){return prova},cat(c){cat=c;telaGar()},experimenta,get chuva(){return chuva},get livre(){return livre},get refl(){return refl},espelha,get riv2(){return riv},CIDADE,vaiPara,telaPasseio,passo,desenha,te,larga,FASES,abre,irMenu,camPos,telaFases,telaGar,vitrine,G,get eu(){return eu},get riv(){return riv},get estado(){return estado},set estado(v){estado=v},get mundo(){return mundo},get itens(){return itens},R,cam,poe,particulas,ver(v){ver=v;prova=null;trocaVitrine();telaGar()}};
$('cargaTxt').textContent='Preparando a pista…';
await espera(Promise.all([500,700,800].map(w=>document.fonts.load(w+' 40px "Saira Condensed"').catch(()=>{}))),4000);
escolhe();await abre(FASES[0],async()=>menu());window.__jogoPronto=1;requestAnimationFrame(t=>{ant=t;laco(t)});
