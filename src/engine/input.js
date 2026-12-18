// Emberwick: Keyboard and gamepad input
'use strict';
// ================= INPUT =================
const KEYMAP={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',KeyZ:'jump',Space:'jump',KeyK:'jump',KeyX:'shoot',KeyJ:'shoot',KeyC:'dash',ShiftLeft:'dash',ShiftRight:'dash',KeyL:'dash',KeyM:'map',Tab:'map',KeyN:'mute',Escape:'pause',KeyP:'pause',Enter:'start'};
const key={},pressed={};
function press(a){if(!key[a])pressed[a]=true;key[a]=true;}
addEventListener('keydown',e=>{const a=KEYMAP[e.code];initAudio();if(a){e.preventDefault();if(!e.repeat)press(a);}});
addEventListener('keyup',e=>{const a=KEYMAP[e.code];if(a)key[a]=false;});
addEventListener('blur',()=>{for(const k in key)key[k]=false;});
cv.addEventListener('pointerdown',()=>{initAudio();cv.focus();});
let padPrev={};
function pollPad(){const pads=navigator.getGamepads?navigator.getGamepads():[];const p=pads&&pads[0];if(!p)return;
 const b=i=>p.buttons[i]&&p.buttons[i].pressed;const ax=p.axes[0]||0,ay=p.axes[1]||0;
 const st={left:b(14)||ax<-.4,right:b(15)||ax>.4,up:b(12)||ay<-.5,down:b(13)||ay>.5,jump:b(0),shoot:b(2)||b(3),dash:b(1)||b(5)||b(7)||b(4)||b(6),pause:b(9),map:b(8)};
 for(const k in st){if(st[k]&&!padPrev[k]){press(k);initAudio();}if(!st[k]&&padPrev[k])key[k]=false;padPrev[k]=st[k];}}

