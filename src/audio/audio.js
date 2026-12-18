// Emberwick: Synthesized sound effects and procedural music sequencer
'use strict';
// ================= AUDIO =================
let AC=null,master,musG,sfxG,muted=store.get('ew_mute')==='1';
function initAudio(){if(AC){if(AC.state==='suspended')AC.resume();return;}
 try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=muted?0:.7;master.connect(AC.destination);
 musG=AC.createGain();musG.gain.value=.32;musG.connect(master);sfxG=AC.createGain();sfxG.gain.value=.8;sfxG.connect(master);
 const len=AC.sampleRate;noiseBuf=AC.createBuffer(1,len,AC.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
 setInterval(sched,40);}catch(e){AC=null;}}
let noiseBuf;
function tone(f,d,type,vol,f2,delay,dest){if(!AC)return;const t=AC.currentTime+(delay||0);const o=AC.createOscillator(),g=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(dest||sfxG);o.start(t);o.stop(t+d+.02);}
function noise(d,vol,ff,delay,dest){if(!AC)return;const t=AC.currentTime+(delay||0);const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=ff||3000;const g=AC.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(dest||sfxG);s.start(t);s.stop(t+d+.02);}
const SFX={
 jump:()=>tone(300,.12,'square',.06,620),dj:()=>{tone(500,.16,'triangle',.1,1000);noise(.1,.05,6000)},
 shoot:()=>tone(900,.07,'square',.035,420),prism:()=>{tone(1300,.1,'sawtooth',.04,500);tone(1950,.08,'triangle',.03,900)},
 hit:()=>noise(.07,.12,2500),kill:()=>{noise(.22,.18,1800);tone(400,.2,'square',.06,80)},
 hurt:()=>{tone(220,.3,'sawtooth',.14,70);noise(.15,.12,1200)},dash:()=>{noise(.16,.12,5000);tone(200,.12,'triangle',.07,700)},
 pound:()=>tone(500,.15,'square',.07,120),boom:()=>{noise(.5,.3,700);tone(90,.4,'sine',.25,30)},
 pickup:()=>{[523,659,784,1046].forEach((f,i)=>tone(f,.14,'square',.06,0,i*.07))},
 big:()=>{[392,523,659,784,1046,1318].forEach((f,i)=>tone(f,.3,'triangle',.1,0,i*.09))},
 save:()=>{[523,659,784].forEach(f=>tone(f,.8,'triangle',.07));},break:()=>{noise(.25,.22,1500);tone(160,.15,'square',.05,60)},
 blip:()=>tone(700,.025,'square',.015),deflect:()=>tone(1500,.05,'square',.04,2200),
 roar:()=>{tone(110,.9,'sawtooth',.18,45);noise(.8,.15,500)},tele:()=>tone(200,.3,'sine',.1,1200),
 enemyShot:()=>tone(330,.09,'triangle',.04,200),heal:()=>{tone(660,.1,'sine',.08,990);tone(990,.15,'sine',.06,1320,.06)},
};
function sfx(n){if(AC&&SFX[n])SFX[n]();}
// music: [bpm, root midi, scale, prog(degrees), lead density, drums]
const TRACKS=[
 {bpm:70,root:50,scale:[0,2,3,7,8],prog:[0,5,3,4],dens:.35,drum:0,wave:'triangle'},
 {bpm:104,root:45,scale:[0,3,5,6,7,10],prog:[0,0,3,2],dens:.55,drum:2,wave:'square'},
 {bpm:78,root:52,scale:[0,2,4,7,9],prog:[0,3,4,2],dens:.45,drum:1,wave:'triangle'},
 {bpm:66,root:48,scale:[0,2,3,7,8,10],prog:[0,5,6,4],dens:.35,drum:0,wave:'sine'},
 {bpm:60,root:43,scale:[0,1,3,6,7],prog:[0,1,0,4],dens:.3,drum:0,wave:'sawtooth'},
 {bpm:138,root:45,scale:[0,1,3,5,7,8],prog:[0,0,5,6],dens:.7,drum:3,wave:'square'},
 {bpm:60,root:55,scale:[0,2,4,7,9],prog:[0,3,4,0],dens:.3,drum:0,wave:'triangle'},
];
let track=-1,nextT=0,stepN=0;
function setMusic(i){if(track===i)return;track=i;stepN=0;if(AC)nextT=AC.currentTime+.1;}
const mf=m=>440*Math.pow(2,(m-69)/12);
function sched(){if(!AC||track<0||!musG)return;const T=TRACKS[track];const st=60/T.bpm/4;if(nextT<AC.currentTime-.5)nextT=AC.currentTime+.05;
 while(nextT<AC.currentTime+.2){const s=stepN%64,bar=(stepN>>4)%4;const deg=T.prog[bar];const sc=T.scale;const chordRoot=T.root+sc[deg%sc.length]+(deg>=sc.length?12:0);
  const t=nextT-AC.currentTime;
  if(s%8===0)tone(mf(chordRoot-12),st*7,'triangle',.16,0,t,musG);
  if(s%16===0){[0,7,12].forEach(k=>tone(mf(chordRoot+k),st*15,'sine',.035,0,t,musG));}
  if(hash(stepN,track,7)<T.dens&&s%2===0){const n=sc[Math.floor(hash(stepN,bar,3)*sc.length)]+12*(1+Math.floor(hash(stepN,1,9)*2));tone(mf(T.root+n),st*1.6,T.wave,.028,0,t,musG);}
  if(T.drum){if(s%8===0)tone(110,.12,'sine',.18,40,t,musG);if(T.drum>1&&s%4===2)noise(.03,.04,8000,t,musG);if(T.drum>=2&&s%8===4)noise(.1,.08,2200,t,musG);if(T.drum===3&&s%2===1)noise(.02,.025,9000,t,musG);}
  nextT+=st;stepN++;}}

