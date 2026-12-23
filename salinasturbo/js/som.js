// Som feito na hora pelo navegador: motor, efeitos e um baiao original
let a,mestre,musG,efG,motor,tm=0,passoM=0,rel;
export const cfg={musica:true,efeitos:true};
let ruidoB;
export function liga(){if(a){a.resume?.();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{a=new C}catch{return}
  mestre=a.createDynamicsCompressor();mestre.connect(a.destination);musG=a.createGain();musG.connect(mestre);efG=a.createGain();efG.connect(mestre);volumes();
  ruidoB=a.createBuffer(1,a.sampleRate,a.sampleRate);const d=ruidoB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const f=a.createBiquadFilter(),g=a.createGain();f.type='lowpass';f.Q.value=2.5;g.gain.value=0;const os=[1,1.006,.5,2.01].map((m,i)=>{const o=a.createOscillator(),q=a.createGain();o.type=i==2?'square':'sawtooth';q.gain.value=[.3,.3,.35,.08][i];o.connect(q).connect(f);o.start();return[o,m]});f.connect(g).connect(efG);
  const v=a.createBufferSource(),vf=a.createBiquadFilter(),vg=a.createGain();v.buffer=ruidoB;v.loop=true;vf.type='bandpass';vf.frequency.value=700;vf.Q.value=.5;vg.gain.value=0;v.connect(vf).connect(vg).connect(efG);v.start();motor={f,g,os,vf,vg};
  tm=a.currentTime+.1;rel=setInterval(toca,60)}
export function volumes(){if(!a)return;musG.gain.value=cfg.musica?.34:0;efG.gain.value=cfg.efeitos?.8:0}
export function suspende(b){if(a)b?a.suspend():a.resume()}
export function motorEm(v,vm,nit,der,on){if(!motor)return;const t=a.currentTime,x=v/vm,m=Math.min(4,x*5|0),r=.35+((x*5-m)*.55+m*.05),hz=46+r*95;for(const[o,k]of motor.os)o.frequency.setTargetAtTime(hz*k,t,.05);motor.f.frequency.setTargetAtTime(260+r*900+(nit?900:0),t,.08);motor.g.gain.setTargetAtTime(on?.1+x*.05:0,t,.1);motor.vf.frequency.setTargetAtTime(der?1900:nit?1100:420+x*500,t,.08);motor.vg.gain.setTargetAtTime(on?(der?.2:nit?.24:.075*x):0,t,.08)}
function nota(f,t,d,v,tipo='triangle',s=efG,f2){const o=a.createOscillator(),g=a.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(s);o.start(t);o.stop(t+d+.03)}
function chiado(t,d,v,fr,s=efG,q=1){const b=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();b.buffer=ruidoB;f.type='bandpass';f.frequency.value=fr;f.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);b.connect(f).connect(g).connect(s);b.start(t,Math.random()*.5);b.stop(t+d+.02)}
let comb=0,ult=0;
export const ef={moeda(){if(!a)return;const t=a.currentTime;comb=t-ult<.7?Math.min(comb+1,12):0;ult=t;const f=880*Math.pow(2,comb/12);nota(f,t,.12,.12,'square');nota(f*1.5,t+.06,.2,.12,'square')},
  nitro(){if(!a)return;const t=a.currentTime;nota(180,t,.5,.25,'sawtooth',efG,900);chiado(t,.7,.4,1500)},item(){if(!a)return;const t=a.currentTime;[523,659,784,1047].forEach((f,i)=>nota(f,t+i*.06,.2,.16))},
  bate(){if(!a)return;const t=a.currentTime;nota(130,t,.3,.6,'sine',efG,38);chiado(t,.35,.7,900)},conta(u){if(!a)return;nota(u?1046:523,a.currentTime,u?.7:.25,.35,'square')},clique(){if(!a)return;nota(660,a.currentTime,.07,.12,'square')},
  vence(){if(!a)return;const t=a.currentTime;[523,659,784,1047,784,1047,1319].forEach((f,i)=>nota(f,t+i*.13,.32,.22,'square'))},compra(){if(!a)return;const t=a.currentTime;[784,988,1175,1568].forEach((f,i)=>nota(f,t+i*.08,.25,.2))},salto(){if(!a)return;nota(300,a.currentTime,.45,.2,'sine',efG,820)}};
// baiao em mixolidio, 16 compassos: [nota ou 0] em colcheias
const S=60/112/4,ME=[67,0,69,70,0,69,67,0,64,0,67,0,60,0,0,0, 65,0,67,69,0,67,65,0,62,0,65,0,58,0,0,0, 67,0,69,70,0,72,70,0,69,0,67,0,64,0,65,67, 65,0,64,62,0,60,62,0,60,0,0,0,60,0,0,0,
  72,0,72,74,0,72,70,0,69,0,70,0,67,0,0,0, 70,0,70,72,0,70,69,0,65,0,67,0,62,0,0,0, 69,0,67,65,0,67,69,0,70,0,69,0,67,0,65,64, 62,0,64,65,0,64,62,0,60,0,0,60,60,0,0,0],AC=[48,46,48,46,48,46,53,48];
const hz=m=>440*Math.pow(2,(m-69)/12);
function toca(){if(a.state!='running')return;if(tm<a.currentTime-.3)tm=a.currentTime+.05;while(tm<a.currentTime+.18){const p=passoM%256,c=p>>1,b=p%16,ac=AC[(c>>4)%8];
    if(cfg.musica){if(b==0||b==6||b==8&&0||b==12&&0)nota(92,tm,.26,.75,'sine',musG,44);if(b==12)nota(120,tm,.14,.4,'sine',musG,60);if(b==4||b==14)chiado(tm,.06,.22,2400,musG,2);
      chiado(tm,b%4==0?.16:.045,b%4==0?.17:.09,7800,musG,9);
      if(b==0||b==6||b==10)nota(hz(ac-12),tm,.26,.4,'triangle',musG);
      if(b%4==2)for(const i of[0,4,7,10])nota(hz(ac+12+i),tm,.11,.05,'sawtooth',musG);
      if(p%2==0){const n=ME[c%128];if(n){nota(hz(n),tm,.26,.115,'sawtooth',musG);nota(hz(n)*1.007,tm,.26,.09,'square',musG);nota(hz(n+12),tm,.18,.035,'sawtooth',musG)}}}
    passoM++;tm+=S}}
