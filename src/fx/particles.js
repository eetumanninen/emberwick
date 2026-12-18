// Emberwick: Particles and screen shake
'use strict';
// ================= PARTICLES =================
function burst(x,y,col,n,sp,life,grav,glow){for(let i=0;i<n;i++){const a=Math.random()*6.283,s=Math.random()*(sp||2);parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:life||30,max:life||30,col,size:rnd(1,3),grav:grav||0,glow});}}
function shake(a){shakeA=Math.max(shakeA,a);}

