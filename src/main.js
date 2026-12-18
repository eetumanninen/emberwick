// Emberwick: Game loop and boot
'use strict';
// ================= LOOP =================
let last=performance.now(),acc=0;const STEP=1000/60;
let loopOff=false;function loop(now){acc+=Math.min(100,now-last);last=now;if(loopOff){requestAnimationFrame(loop);draw();return;}while(acc>=STEP){pollPad();update();for(const k in pressed)pressed[k]=false;acc-=STEP;}draw();requestAnimationFrame(loop);}
window.__game={step(){update();for(const k in pressed)pressed[k]=false;},set loopOff(v){loopOff=v},get tiles(){return tiles},get S(){return S},P,get cur(){return cur},enterRoom,roomById,get mode(){return mode},set mode(v){mode=v},press,key,newState,setS:s=>{S=s},get ents(){return ents},get boss(){return boss},update,get dialog(){return dialog},set dialog(v){dialog=v}};
const h=window.claude&&window.claude.hot;if(h&&h.snapshot)h.snapshot(()=>S?{save:S}:{});
const boot=d=>{if(d&&d.save&&!loadGame())store.set('ew_save',JSON.stringify(d.save));requestAnimationFrame(loop);};
if(h&&h.ready)h.ready(boot);else boot({});
cv.focus();
