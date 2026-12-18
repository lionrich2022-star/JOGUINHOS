/* sigla: [nome, capital, região, preposição, curiosidade]. */
var UF={
RR:["Roraima","Boa Vista","N","de","Tem o Monte Roraima, na fronteira com a Venezuela e a Guiana."],
AP:["Amapá","Macapá","N","do","A Linha do Equador passa pela capital, Macapá."],
AM:["Amazonas","Manaus","N","do","É o maior estado do Brasil e guarda grande parte da Floresta Amazônica."],
PA:["Pará","Belém","N","do","É famoso pelo açaí e pelo Círio de Nazaré."],
AC:["Acre","Rio Branco","N","do","É a terra do seringueiro Chico Mendes."],
RO:["Rondônia","Porto Velho","N","de","O nome é uma homenagem ao Marechal Rondon."],
TO:["Tocantins","Palmas","N","do","É o estado mais novo do Brasil, criado em 1988. O Jalapão fica lá."],
MA:["Maranhão","São Luís","NE","do","Tem os Lençóis Maranhenses, com lagoas no meio das dunas."],
CE:["Ceará","Fortaleza","NE","do","É conhecido pelas jangadas e pelas praias, como Jericoacoara."],
RN:["Rio Grande do Norte","Natal","NE","do","É o maior produtor de sal do Brasil."],
PI:["Piauí","Teresina","NE","do","Na Serra da Capivara há pinturas feitas por povos muito antigos."],
PE:["Pernambuco","Recife","NE","de","É a terra do frevo e de Fernando de Noronha."],
PB:["Paraíba","João Pessoa","NE","da","Na capital fica o ponto mais a leste das Américas no continente."],
BA:["Bahia","Salvador","NE","da","Salvador foi a primeira capital do Brasil."],
SE:["Sergipe","Aracaju","NE","de","É o menor estado do Brasil."],
AL:["Alagoas","Maceió","NE","de","Na Serra da Barriga ficava o Quilombo dos Palmares."],
MT:["Mato Grosso","Cuiabá","CO","de","Tem três biomas: Amazônia, Cerrado e Pantanal."],
GO:["Goiás","Goiânia","CO","de","A Chapada dos Veadeiros fica no norte do estado."],
DF:["Distrito Federal","Brasília","CO","do","Não é um estado: é onde fica Brasília, a capital do país."],
MS:["Mato Grosso do Sul","Campo Grande","CO","de","Tem a maior parte do Pantanal brasileiro e os rios de Bonito."],
MG:["Minas Gerais","Belo Horizonte","SE","de","É o estado com mais municípios: 853. Salinas é um deles!"],
ES:["Espírito Santo","Vitória","SE","do","É famoso pela moqueca capixaba, feita na panela de barro."],
SP:["São Paulo","São Paulo","SE","de","É o estado com mais habitantes do Brasil."],
RJ:["Rio de Janeiro","Rio de Janeiro","SE","do","O Cristo Redentor fica no alto do morro do Corcovado."],
PR:["Paraná","Curitiba","S","do","As Cataratas do Iguaçu ficam em Foz do Iguaçu."],
SC:["Santa Catarina","Florianópolis","S","de","Boa parte da capital, Florianópolis, fica numa ilha."],
RS:["Rio Grande do Sul","Porto Alegre","S","do","É a terra do chimarrão e fica no extremo sul do país."]
};
var REG={N:["Norte","#5ccb7a"],NE:["Nordeste","#ffb13d"],CO:["Centro-Oeste","#ffe066"],SE:["Sudeste","#7cc4ff"],S:["Sul","#d3a4ff"]};
var RK=makeRanking({key:"mapa",fmt:function(r){ return r.s+" pontos"; }}), modo="livre",fila,i,pontos,seguidas,acertos,erros,alvo,aberto=false;
escolha($("modos"),function(v){ modo=v; $("comecar").textContent=v==="livre"?"Explorar":"Começar"; }); $("comecar").textContent="Explorar";
/* Desenho simplificado feito para este jogo: pontos [longitude, latitude] aproximados, em décimos de grau. */
var B={
rr_am:"-589,2 -604,-7 -616,-14 -624,-8 -626,7 -639,19",rr_n:"-639,19 -634,23 -641,35 -648,42 -628,38 -607,52 -599,45 -599,24 -589,12",rr_pa:"-589,12 -589,2",
am_o:"-639,19 -655,8 -669,12 -674,22 -698,17 -699,6 -694,-10 -699,-43 -729,-51 -738,-71",am_ac:"-738,-71 -700,-85 -687,-90 -666,-99",am_ro:"-666,-99 -652,-94 -639,-83 -628,-80 -616,-88",am_mt:"-616,-88 -600,-87 -582,-74",am_pa:"-582,-74 -566,-23 -589,2",
pa_n:"-589,12 -565,19 -559,24 -545,22",pa_ap:"-545,22 -532,9 -525,-4 -518,-12",pa_l:"-518,-12 -506,-1 -484,-3 -479,-7 -461,-11",pa_ma:"-461,-11 -467,-30 -475,-46 -487,-53",pa_to:"-487,-53 -483,-64 -492,-72 -495,-85 -503,-98",pa_mt:"-503,-98 -550,-95 -567,-92 -576,-87 -582,-74",
ap_l:"-545,22 -529,22 -516,43 -511,39 -499,17 -502,6 -513,-5 -518,-12",
ma_l:"-461,-11 -446,-19 -443,-26 -434,-24 -419,-28",ma_pi:"-419,-28 -427,-37 -428,-51 -431,-65 -446,-74 -458,-90 -459,-102",ma_to:"-459,-102 -465,-92 -470,-89 -474,-76 -474,-60 -487,-53",
pi_l:"-419,-28 -413,-29",pi_ce:"-413,-29 -413,-40 -411,-52 -405,-65 -404,-73",pi_pe:"-404,-73 -414,-87",pi_ba:"-414,-87 -423,-93 -437,-94 -446,-106 -454,-108 -459,-102",
ce_l:"-413,-29 -400,-28 -385,-37 -373,-48",ce_rn:"-373,-48 -380,-54 -385,-63",ce_pb:"-385,-63 -386,-72 -387,-76",ce_pe:"-387,-76 -394,-78 -404,-73",
rn_l:"-373,-48 -364,-51 -355,-51 -350,-65",rn_pb:"-350,-65 -363,-64 -367,-69 -375,-67 -376,-61 -385,-63",pb_l:"-350,-65 -348,-75",pb_pe:"-348,-75 -360,-78 -371,-82 -374,-75 -381,-78 -387,-76",
pe_l:"-348,-75 -351,-89",pe_al:"-351,-89 -362,-90 -369,-93 -377,-90 -382,-91",pe_ba:"-382,-91 -386,-88 -394,-87 -406,-95 -414,-87",al_l:"-351,-89 -364,-105",al_se:"-364,-105 -370,-99 -379,-95",al_ba:"-379,-95 -382,-91",
se_l:"-364,-105 -373,-115",se_ba:"-373,-115 -380,-110 -378,-104 -379,-95",ba_l:"-373,-115 -384,-130 -390,-136 -390,-155 -392,-172 -397,-183",ba_es:"-397,-183 -403,-179",ba_mg:"-403,-179 -404,-168 -399,-160 -414,-155 -426,-149 -440,-143 -460,-149",ba_go:"-460,-149 -463,-143 -462,-130",ba_to:"-462,-130 -463,-120 -465,-113 -459,-102",
to_go:"-462,-130 -476,-133 -488,-129 -502,-129",to_mt:"-502,-129 -507,-115 -503,-98",go_mt:"-502,-129 -509,-140 -519,-158 -531,-173 -531,-180",go_ms:"-531,-180 -525,-187 -509,-194",go_mg:"-509,-194 -493,-184 -475,-182 -474,-167 -473,-158 -460,-149",
ro_ac:"-666,-99 -654,-97",ro_o:"-666,-99 -654,-97 -653,-109 -650,-120 -635,-125 -621,-132 -604,-137",ro_mt:"-604,-137 -600,-122 -600,-111 -615,-109 -616,-88",ac_o:"-738,-71 -732,-94 -723,-99 -712,-100 -706,-95 -706,-110 -690,-110 -676,-107 -666,-99",
mt_ms:"-531,-180 -540,-175 -555,-177 -568,-173 -578,-179",mt_o:"-578,-179 -583,-172 -584,-163 -602,-163 -602,-151 -604,-137",ms_o:"-578,-179 -577,-190 -581,-201 -579,-221 -564,-222 -557,-226 -555,-239 -543,-240",ms_pr:"-543,-240 -536,-232 -531,-226",ms_sp:"-531,-226 -520,-213 -516,-206 -510,-201",ms_mg:"-510,-201 -509,-194",
mg_sp:"-510,-201 -493,-202 -479,-200 -472,-207 -466,-220 -464,-229 -448,-224",mg_rj:"-448,-224 -432,-220 -423,-217 -419,-208",mg_es:"-419,-208 -412,-202 -411,-190 -409,-181 -403,-179",es_l:"-397,-183 -398,-196 -404,-206 -410,-213",es_rj:"-410,-213 -419,-208",
rj_l:"-410,-213 -410,-220 -420,-230 -435,-230 -447,-234",rj_sp:"-447,-234 -441,-228 -448,-224",sp_l:"-447,-234 -454,-238 -464,-240 -480,-253",sp_pr:"-480,-253 -492,-247 -494,-239 -500,-229 -531,-226",
pr_l:"-480,-253 -486,-260",pr_sc:"-486,-260 -496,-262 -509,-263 -515,-266 -537,-263",pr_o:"-537,-263 -539,-256 -546,-256 -543,-240",sc_l:"-486,-260 -485,-270 -486,-283 -497,-294",sc_rs:"-497,-294 -501,-286 -515,-275 -524,-273 -538,-272",sc_o:"-538,-272 -537,-263",
rs_l:"-497,-294 -503,-305 -521,-321 -534,-338",rs_o:"-534,-338 -535,-326 -546,-315 -559,-310 -570,-301 -576,-302 -560,-285 -550,-278 -538,-272"};
var F={RR:"rr_am rr_n rr_pa",AM:"am_o am_ac am_ro am_mt am_pa rr_am",AC:"am_ac ac_o",RO:"am_ro ro_o ro_mt",PA:"am_pa rr_pa pa_n pa_ap pa_l pa_ma pa_to pa_mt",AP:"ap_l pa_ap",TO:"ma_to pa_to to_mt to_go ba_to",MA:"ma_l ma_pi ma_to pa_ma",PI:"pi_l pi_ce pi_pe pi_ba ma_pi",CE:"ce_l ce_rn ce_pb ce_pe pi_ce",RN:"rn_l rn_pb ce_rn",PB:"pb_l pb_pe ce_pb rn_pb",PE:"pe_l pe_al pe_ba pi_pe ce_pe pb_pe",AL:"al_l al_se al_ba pe_al",SE:"se_l se_ba al_se",BA:"ba_l ba_es ba_mg ba_go ba_to pi_ba pe_ba al_ba se_ba",GO:"to_go go_mt go_ms go_mg ba_go",MT:"am_mt pa_mt to_mt go_mt mt_ms mt_o ro_mt",MS:"mt_ms go_ms ms_mg ms_sp ms_pr ms_o",MG:"go_mg ba_mg mg_es mg_rj mg_sp ms_mg",ES:"ba_es es_l es_rj mg_es",RJ:"es_rj rj_l rj_sp mg_rj",SP:"mg_sp rj_sp sp_l sp_pr ms_sp",PR:"sp_pr pr_l pr_sc pr_o ms_pr",SC:"pr_sc sc_l sc_rs sc_o",RS:"sc_rs rs_l rs_o"};
/* onde escrever a sigla; os estados pequenos têm uma bolinha no mar, com uma linha até eles */
var L={RR:[-614,20],AM:[-645,-42],AC:[-692,-101],RO:[-632,-108],PA:[-530,-45],AP:[-517,15],TO:[-483,-104],MA:[-453,-50],PI:[-424,-78],CE:[-396,-52],BA:[-417,-125],GO:[-500,-160],DF:[-478,-158],MT:[-557,-130],MS:[-548,-203],MG:[-447,-185],SP:[-490,-221],PR:[-516,-246],SC:[-504,-272],RS:[-536,-296]};
var FORA={RN:[-335,-40,-360,-58],PB:[-319,-62,-357,-71],PE:[-319,-88,-357,-83],AL:[-327,-113,-363,-97],SE:[-343,-134,-373,-107],ES:[-371,-202,-405,-196],RJ:[-389,-240,-425,-224]};
function caminho(k){
  var ps=F[k].split(" ").map(function(n){ return B[n].split(" "); }),r=ps.shift().slice();
  while(ps.length){ var f=r[r.length-1],a=-1; for(var n=0;n<ps.length;n++){ if(ps[n][0]===f){ a=n; break; } if(ps[n][ps[n].length-1]===f){ ps[n].reverse(); a=n; break; } } if(a<0) throw new Error("mapa "+k); r=r.concat(ps.splice(a,1)[0].slice(1)); }
  return "M"+r.map(function(p){ p=p.split(","); return (+p[0]+745)+" "+(60-p[1]); }).join("L")+"Z";
}
(function(){ var NS="http://www.w3.org/2000/svg",ord=Object.keys(UF).filter(function(k){ return k!=="DF"; }).concat("DF");
  function cria(pai,n,a){ var e=document.createElementNS(NS,n); for(var x in a) e.setAttribute(x,a[x]); pai.appendChild(e); return e; }
  ord.forEach(function(k){ var g=cria($("mapa"),"g",{id:"uf"+k,tabindex:0,role:"button"}),cor=REG[UF[k][2]][1],x,y,o=FORA[k];
    if(k==="DF"){ x=L.DF[0]+745; y=60-L.DF[1]; cria(g,"circle",{cx:x,cy:y,r:17,fill:"transparent"}); cria(g,"circle",{"class":"f",cx:x,cy:y,r:10.5,fill:cor}); }
    else { cria(g,"path",{"class":"f",d:caminho(k),fill:cor}); if(o){ x=o[0]+745; y=60-o[1]; cria(g,"line",{x1:o[2]+745,y1:60-o[3],x2:x,y2:y,"class":"fio"}); cria(g,"circle",{"class":"f",cx:x,cy:y,r:12.5,fill:cor}); } else { x=L[k][0]+745; y=60-L[k][1]; } }
    cria(g,"text",{x:x,y:y+4.5});
    g.addEventListener("click",function(){ toca(k); }); g.addEventListener("keydown",function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); toca(k); } });
  });
  Object.keys(REG).forEach(function(k){ var s=document.createElement("span"),c=document.createElement("i"); c.style.background=REG[k][1]; s.appendChild(c); s.appendChild(document.createTextNode(REG[k][0])); $("legenda").appendChild(s); });
})();
function limpa(sig){ Object.keys(UF).forEach(function(k){ var g=$("uf"+k); g.setAttribute("class","uf"); g.querySelector("text").textContent=sig?k:""; g.setAttribute("aria-label",sig?UF[k][0]:"Estado na região "+REG[UF[k][2]][0]); }); }
function comecar(){
  telas("jogo"); $("jogo").className="tela "+modo; $("placar").hidden=modo==="livre"; $("sair").hidden=modo!=="livre"; $("proxima").hidden=true; $("opcoes").textContent=""; $("saber").hidden=true;
  if(modo==="livre"){ limpa(true); $("enun").textContent="Toque num estado para conhecer"; narra("Toque num estado para conhecer."); return; }
  var ks=sorteia(Object.keys(UF)); if(modo==="sigla") ks=ks.filter(function(k){ return k!=="DF"; }); if(modo==="capital") ks=ks.filter(function(k){ return UF[k][0]!==UF[k][1]; });
  fila=ks.slice(0,10); i=0;pontos=0;seguidas=0;acertos=0;erros=[]; mostra();
}
function painel(){ $("num").textContent=(i+1)+"/10"; $("pts").textContent=pontos; $("seg").textContent=seguidas; }
function nomeia(k){ return UF[k][3]+" "+UF[k][0]; }
function mostra(){
  alvo=fila[i]; aberto=true; painel(); $("saber").hidden=true; $("proxima").hidden=true; $("opcoes").textContent=""; window.scrollTo(0,0);
  if(modo==="ache"){ limpa(false); $("enun").textContent="Onde fica "+artigo(alvo)+"?"; narra($("enun").textContent); return; }
  limpa(false); Object.keys(UF).forEach(function(k){ $("uf"+k).classList.add(k===alvo?"alvo":"apaga"); });
  var campo=modo==="capital"?1:0; $("uf"+alvo).querySelector("text").textContent=alvo;
  $("enun").textContent=modo==="capital"?"Qual é a capital "+nomeia(alvo)+"?":"Qual estado tem a sigla "+alvo+"?"; narra(modo==="capital"?$("enun").textContent:"Qual estado tem a sigla "+alvo.split("").join(", ")+"?");
  var perto=sorteia(Object.keys(UF).filter(function(k){ return k!==alvo&&UF[k][2]===UF[alvo][2]; })),longe=sorteia(Object.keys(UF).filter(function(k){ return UF[k][2]!==UF[alvo][2]; }));
  botoes($("opcoes"),sorteia([alvo].concat(perto.concat(longe).slice(0,3))).map(function(k){ return UF[k][campo]; }),0,function(r){ responde(r===UF[alvo][campo],r); });
}
function artigo(k){ var p=UF[k][3],n=UF[k][0]; return (p==="do"?"o ":p==="da"?"a ":"")+n; }
function toca(k){
  var u=UF[k];
  if(modo==="livre"){ som("clique"); limpa(true); $("uf"+k).classList.add("alvo"); $("enun").textContent=u[0]; saber("Capital: "+u[1],"Região "+REG[u[2]][0]+". "+u[4],[u[0]+". Capital: "+u[1]+".","Região "+REG[u[2]][0]+". "+u[4]]); return; }
  if(modo==="ache"&&aberto){ if(k!==alvo){ $("uf"+k).classList.add("errada"); $("uf"+k).querySelector("text").textContent=k; } responde(k===alvo,k); }
}
function responde(certo,r){
  if(!aberto) return; aberto=false; var u=UF[alvo]; $("uf"+alvo).classList.add("certa"); $("uf"+alvo).querySelector("text").textContent=alvo;
  if(modo!=="ache") marcaResp($("opcoes"),modo==="capital"?u[1]:u[0],r);
  if(certo){ acertos++;seguidas++; var g=10+Math.min(10,(seguidas-1)*2); pontos+=g; som("certo"); saber("Acertou! +"+g+" pontos",u[4]); }
  else { seguidas=0; som("errado"); erros.push(modo==="ache"?[u[0]+" ("+alvo+"):","região "+REG[u[2]][0]]:modo==="capital"?["Capital "+nomeia(alvo)+":",u[1]]:[alvo+":",u[0]]);
    saber(modo==="ache"?"Quase! Aí é "+artigo(r)+".":"Quase! É "+(modo==="capital"?u[1]:artigo(alvo))+".",(modo==="ache"?"O lugar certo está em verde. ":"")+u[4]); }
  painel(); segue(i<9?"Próxima pergunta":"Ver resultado");
}
$("proxima").addEventListener("click",function(){ i++; if(i<10) mostra(); else final(acertos,10,pontos,erros,RK); });
$("sair").addEventListener("click",function(){ telas("inicio"); }); ligaBotoes(comecar); RK.init();
