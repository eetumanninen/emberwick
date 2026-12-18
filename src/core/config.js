// Emberwick: Core constants, canvas setup, storage and math helpers
'use strict';
const TS=16,CW=30,CH=17,VW=480,VH=272;
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
cv.width=VW;cv.height=VH;
function resize(){const s=Math.min(innerWidth/VW,innerHeight/VH);const k=s>=2?Math.floor(s):Math.max(s,.5);cv.style.width=VW*k+'px';cv.style.height=VH*k+'px';cv.style.left=((innerWidth-VW*k)/2)+'px';cv.style.top=((innerHeight-VH*k)/2)+'px';}
addEventListener('resize',resize);resize();
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
function hash(x,y,s){let h=(x*374761393+y*668265263+(s|0)*982451653)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;}
const rnd=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

