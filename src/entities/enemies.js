// Emberwick: Enemy behaviour and damage
'use strict';
// ================= ENEMIES =================
function damageEnemy(e,d,b){if(e.dead)return false;
 if(e.prismOnly&&!(b&&b.prism)){sfx('deflect');if(b)burst(b.x,b.y,'#d9b8ff',5,2,10);return false;}if(e.poundOnly&&b){sfx('deflect');burst(b.x,b.y,'#fff',5,2,10);return false;}
 if(e.kind==='boss'){if(e.intro>0)return false;if(e.type==='Z'){if(e.shield){sfx('deflect');if(b)burst(b.x,b.y,'#d9b8ff',5,2,10);return false;}d=e.st==='stun'?Math.ceil(d*1.5):1;}if(e.type==='R'&&e.alpha<.5)return false;if(e.type==='W'&&e.st==='stun')d*=2;}
 if(e.type==='k'&&b&&!b.prism&&Math.sign(b.vx)===-e.face&&b.vx!==0){sfx('deflect');burst(b.x,b.y,'#fff',5,2,10);return false;}
 e.hp-=d;e.flash=6;sfx('hit');if(e.kind==='enemy'&&b){e.vx+=Math.sign(b.vx||0)*1.2;}
 burst(b?b.x:e.x+e.w/2,b?b.y:e.y+e.h/2,'#ffe0a0',4,2,12);
 if(e.hp<=0){e.dead=true;freeze=e.kind==='boss'?20:3;
  if(e.kind==='boss')bossDefeated(e);else{sfx('kill');burst(e.x+e.w/2,e.y+e.h/2,REG[cur.reg].acc,16,3,30,.05,true);if(Math.random()<.28)ents.push({kind:'orb',x:e.x+e.w/2-4,y:e.y+e.h/2-4,w:8,h:8,vy:-2,t:600});}}
 return true;}
function eShoot(x,y,vx,vy,o){bullets.push(Object.assign({x,y,vx,vy,life:240,r:4,friendly:false,col:'#ff6a8a'},o||{}));}
function aimAt(x,y,sp){const dx=P.x+5-x,dy=P.y+10-y,d=Math.hypot(dx,dy)||1;return[dx/d*sp,dy/d*sp];}
function updateEnemy(e){e.t++;if(e.flash>0)e.flash--;const dx=P.x+5-(e.x+e.w/2),dy=P.y+10-(e.y+e.h/2),dist=Math.hypot(dx,dy);
 switch(e.type){
 case 'c':{e.vx=e.face*.65;e.vy+=.4;if(moveX(e,e.vx))e.face*=-1;else{const fx=Math.floor((e.face>0?e.x+e.w+1:e.x-1)/TS),fy=Math.floor((e.y+e.h+2)/TS);const c=tileAt(fx,fy);if(e.onGround&&!(isSolid(c)||c==='='))e.face*=-1;}
  e.onGround=moveY(e,e.vy,true)===1;if(e.onGround)e.vy=0;break;}
 case 'h':{e.vy+=.4;e.vx*=e.onGround?.8:1;if(e.onGround&&e.t>70&&dist<200){e.t=Math.random()*30|0;e.vy=-6.2;e.vx=Math.sign(dx)*1.9;e.face=Math.sign(dx)||1;}
  if(moveX(e,e.vx))e.vx*=-1;e.onGround=moveY(e,e.vy,true)===1;if(e.onGround)e.vy=0;break;}
 case 'f':{let tx,ty;if(dist<170&&!P.dead){tx=Math.sign(dx)*.75;ty=Math.sign(dy)*.55+Math.sin(e.t*.08)*.6;}else{tx=Math.sin(e.t*.02)*.5;ty=Math.sin(e.t*.05)*.4+(e.oy-e.y)*.01;}
  e.vx+=(tx-e.vx)*.05;e.vy+=(ty-e.vy)*.05;moveX(e,e.vx);moveY(e,e.vy,false);e.face=Math.sign(e.vx)||1;break;}
 case 't':{e.face=Math.sign(dx)||1;if(e.t%120===100)e.warn=20;if(e.warn>0)e.warn--;if(e.t%120===0&&dist<260&&!P.dead){const [vx,vy]=aimAt(e.x+e.w/2,e.y+2,2.3);eShoot(e.x+e.w/2,e.y+2,vx,vy);sfx('enemyShot');}break;}
 case 'q':{const hb=e.host;e.ang+=.022*(hb.ph===3?1.5:1);const r=52+Math.sin(e.t*.05)*12;e.x=hb.x+hb.w/2+Math.cos(e.ang)*r-6;e.y=hb.y+hb.h/2+Math.sin(e.ang)*r-6;break;}
 case 'a':{e.vy+=.35;if(moveY(e,e.vy,false)===1){if(!e.landed){e.landed=true;shake(4);burst(e.x+8,e.y+16,'#a86cff',10,2,20);}e.vy=0;}break;}
 case 'k':{e.vy+=.4;if(dist<170&&Math.abs(dy)<40){e.face=Math.sign(dx)||1;e.vx=e.face*.75;}else{e.vx=e.face*.4;}
  const fx=Math.floor((e.face>0?e.x+e.w+1:e.x-1)/TS),fy=Math.floor((e.y+e.h+2)/TS);const c=tileAt(fx,fy);if(e.onGround&&!(isSolid(c)||c==='=')){e.vx=0;if(dist>=170)e.face*=-1;}
  if(moveX(e,e.vx)&&dist>=170)e.face*=-1;e.onGround=moveY(e,e.vy,true)===1;if(e.onGround)e.vy=0;break;}
 }
 if(!P.dead&&!e.harmless&&overlap(e,P))hurtPlayer(1,e.x+e.w/2);}

