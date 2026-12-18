// Emberwick: Player physics, abilities, damage and room transitions
'use strict';
// ================= PLAYER =================
function touchingWall(d){const x=d<0?P.x-1:P.x+P.w;const tx=Math.floor(x/TS);for(let y=P.y+3;y<P.y+P.h-3;y+=4){if(isSolid(tileAt(tx,Math.floor(y/TS))))return true;}return isSolid(tileAt(tx,Math.floor((P.y+P.h-4)/TS)));}
function moveX(o,dx){o.x+=dx;const t0=Math.floor(o.y/TS),t1=Math.floor((o.y+o.h-.01)/TS);
 if(dx>0){const tx=Math.floor((o.x+o.w-.01)/TS);for(let ty=t0;ty<=t1;ty++)if(isSolid(tileAt(tx,ty))){o.x=tx*TS-o.w;return true;}}
 else if(dx<0){const tx=Math.floor(o.x/TS);for(let ty=t0;ty<=t1;ty++)if(isSolid(tileAt(tx,ty))){o.x=(tx+1)*TS;return true;}}
 return false;}
function moveY(o,dy,oneway){const pb=o.y+o.h;o.y+=dy;const t0=Math.floor(o.x/TS),t1=Math.floor((o.x+o.w-.01)/TS);
 if(dy>0){const ty=Math.floor((o.y+o.h-.01)/TS);for(let tx=t0;tx<=t1;tx++){const c=tileAt(tx,ty);if(isSolid(c)||(oneway&&c==='='&&pb<=ty*TS+.5)){o.y=ty*TS-o.h;return 1;}}}
 else if(dy<0){const ty=Math.floor(o.y/TS);for(let tx=t0;tx<=t1;tx++)if(isSolid(tileAt(tx,ty))){o.y=(ty+1)*TS;return -1;}}
 return 0;}
function overlap(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
function hurtPlayer(n,fromX,spike){if(P.dead)return;
 if(spike){if(P.inv<=0){P.hp-=n;sfx('hurt');shake(5);P.inv=70;}P.x=lastSafe.x;P.y=lastSafe.y;P.vx=P.vy=0;P.dashT=0;P.pound=false;if(P.hp<=0)die();return;}
 if(P.inv>0||P.dashT>0)return;P.hp-=n;sfx('hurt');shake(6);freeze=5;P.inv=75;P.vx=(P.x+P.w/2<fromX?-1:1)*3;P.vy=-4;P.lock=10;P.dashT=0;P.pound=false;
 burst(P.x+5,P.y+10,'#ff7a2f',14,3,25);if(P.hp<=0)die();}
function die(){P.dead=true;P.hp=0;deathT=0;S.deaths++;sfx('boom');burst(P.x+5,P.y+10,'#ffd36b',40,4,60,0,true);}
function respawn(){P.dead=false;P.hp=S.maxhp;P.inv=60;P.vx=P.vy=0;P.dashT=0;P.pound=false;
 const sh=S.shrine||{room:'beacon',x:64,y:170};enterRoom(roomById[sh.room],sh.x,sh.y);fade=1;fadeDir=-1;}
function poundImpact(){shake(8);sfx('boom');burst(P.x+5,P.y+P.h,'#ffcc55',18,3,25,.1);
 const ty=Math.floor((P.y+P.h+2)/TS);const hits=[];for(let tx=Math.floor(P.x/TS);tx<=Math.floor((P.x+P.w-1)/TS);tx++)if(tileAt(tx,ty)==='p')hits.push([tx,ty]);
 if(hits.length){const q=hits.slice(),seen=new Set();let br=0;while(q.length){const [x,y]=q.pop();const k=x+','+y;if(seen.has(k)||tileAt(x,y)!=='p')continue;seen.add(k);breakTile(x,y,true);br++;q.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]);}sfx('break');}
 for(const e of ents)if((e.kind==='enemy'||e.kind==='boss')&&Math.abs(e.x+e.w/2-P.x-5)<48&&Math.abs(e.y+e.h-P.y-P.h)<30)damageEnemy(e,3,null);}
function updatePlayer(){
 if(P.dead){deathT++;parts.length<300&&Math.random()<.3;if(deathT===70){fade=0;fadeDir=1;fadeCb=respawn;}return;}
 if(P.inv>0)P.inv--;if(P.lock>0)P.lock--;if(P.shootCD>0)P.shootCD--;if(P.dashCD>0)P.dashCD--;if(P.dropT>0)P.dropT--;if(P.squash>0)P.squash--;
 let mx=(key.right?1:0)-(key.left?1:0);
 if(P.dashT>0){P.dashT--;P.vy=0;P.vx=P.face*7;if(frame%2===0)parts.push({x:P.x+5,y:P.y+10,vx:0,vy:0,life:14,max:14,col:'#ffb347',size:6,ghost:true});if(P.dashT===0)P.vx=P.face*2.4;}
 else if(P.pound){P.vx=0;P.vy=Math.min(P.vy+.9,11);if(frame%2===0)burst(P.x+5,P.y,'#ffcc55',1,.5,12);}
 else{
  if(P.lock<=0){const acc=P.onGround?.6:.38;const tgt=mx*2.4;P.vx+=clamp(tgt-P.vx,-acc,acc);if(mx)P.face=mx;}
  P.vy+=.42;
  P.wall=0;if(S.abil.claws&&!P.onGround&&P.vy>0){if(key.left&&touchingWall(-1))P.wall=-1;else if(key.right&&touchingWall(1))P.wall=1;}
  if(P.wall){if(P.vy>1.3)P.vy=1.3;P.canDash=true;P.djUsed=false;if(frame%5===0)parts.push({x:P.x+(P.wall<0?0:P.w),y:P.y+P.h,vx:0,vy:-.3,life:15,max:15,col:'#c9b9a0',size:1.5});}
  if(P.vy>7.5)P.vy=7.5;}
 P.coyote=P.onGround?6:Math.max(0,P.coyote-1);
 if(pressed.jump)P.jbuf=7;else if(P.jbuf>0)P.jbuf--;
 if(P.jbuf>0&&P.dashT===0&&!P.pound){
  const onOW=P.onGround&&tileAt(Math.floor((P.x+5)/TS),Math.floor((P.y+P.h+1)/TS))==='=';
  if(key.down&&onOW){P.dropT=10;P.jbuf=0;P.y+=2;}
  else if(P.coyote>0){P.vy=-7.5;P.coyote=0;P.jbuf=0;P.jumping=true;P.onGround=false;sfx('jump');burst(P.x+5,P.y+P.h,'#c9b9a0',5,1.2,14);}
  else if(S.abil.claws&&(touchingWall(-1)||touchingWall(1))){const d=touchingWall(-1)?-1:1;P.vy=-7.2;P.vx=-d*3.5;P.face=-d;P.lock=12;P.jbuf=0;P.jumping=true;P.canDash=true;sfx('jump');burst(P.x+(d<0?0:10),P.y+10,'#c9b9a0',6,1.5,14);}
  else if(S.abil.dj&&!P.djUsed){P.vy=-6.8;P.djUsed=true;P.jbuf=0;P.jumping=true;sfx('dj');for(let i=0;i<10;i++)parts.push({x:P.x+5,y:P.y+P.h,vx:rnd(-2,2),vy:rnd(.5,2),life:22,max:22,col:'#e8d8ff',size:2,glow:true});}}
 if(!key.jump&&P.jumping&&P.vy<-2.5){P.vy=-2.5;P.jumping=false;}if(P.vy>=0)P.jumping=false;
 if(pressed.dash&&S.abil.dash&&P.canDash&&P.dashT===0&&P.dashCD===0){if(P.wall)P.face=-P.wall;else if(mx)P.face=mx;P.dashT=16;P.canDash=false;P.dashCD=26;P.pound=false;P.lock=0;sfx('dash');}
 if(pressed.down&&S.abil.pound&&!P.onGround&&!P.pound&&P.dashT===0){P.pound=true;P.vy=1;sfx('pound');}
 if(pressed.shoot&&P.shootCD===0&&!P.pound){const up=key.up,pr=!!S.abil.prism;
  bullets.push({x:P.x+5+(up?0:P.face*6),y:P.y+(up?0:9),vx:up?0:P.face*7.2,vy:up?-7.2:0,life:30,dmg:pr?2:1,prism:pr,friendly:true,r:pr?4:3,hit:[]});P.shootCD=pr?11:12;sfx(pr?'prism':'shoot');
  if(!up&&P.onGround===false&&P.dashT===0){}}
 if(moveX(P,P.vx)){if(P.dashT>0){}P.vx=0;}
 const wasG=P.onGround;const r=moveY(P,P.vy,P.dropT===0&&!P.pound);
 P.onGround=false;
 if(r===1){if(!wasG&&P.vy>3){P.squash=6;burst(P.x+5,P.y+P.h,'#c9b9a0',4,1,12);}P.vy=0;P.onGround=true;P.djUsed=false;P.canDash=true;if(P.pound){P.pound=false;poundImpact();}}
 else if(r===-1){P.vy=0;P.jumping=false;}
 // spikes
 const x0=Math.floor((P.x+2)/TS),x1=Math.floor((P.x+P.w-3)/TS),y0=Math.floor((P.y+4)/TS),y1=Math.floor((P.y+P.h-1)/TS);
 let spiked=false;for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++)if(tileAt(tx,ty)==='^'&&P.y+P.h>ty*TS+6)spiked=true;
 if(spiked){hurtPlayer(1,0,true);return;}
 if(P.onGround&&P.inv<40){let safe=true;for(let tx=x0-1;tx<=x1+1;tx++){const c=tileAt(tx,Math.floor((P.y+P.h+2)/TS));if(!(isSolid(c)||c==='='))safe=false;}if(safe&&!locked)lastSafe={x:P.x,y:P.y};}
 P.anim+=P.onGround?Math.abs(P.vx)*.12:.1;
 // transitions
 const cx=P.x+P.w/2,cy=P.y+P.h/2;
 if(cx<0||cx>=cur.W*TS||cy<0||cy>=cur.H*TS){const wx=cur.cx*CW*TS+cx,wy=cur.cy*CH*TS+cy;const nr=cellMap[Math.floor(wx/(CW*TS))+','+Math.floor(wy/(CH*TS))];
  if(nr&&nr!==cur){const up=cy<0;const nx=wx-nr.cx*CW*TS-P.w/2,ny=wy-nr.cy*CH*TS-P.h/2;const vy=P.vy;enterRoom(nr,nx,ny);if(up)P.vy=Math.min(vy,-7.4);}
  else{P.x=clamp(P.x,0,cur.W*TS-P.w);if(cy>=cur.H*TS){P.y=lastSafe.y;P.x=lastSafe.x;}}}
}

