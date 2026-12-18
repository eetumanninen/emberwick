// Emberwick: Main game update: bullets, particles, camera, dialog
'use strict';
// ================= UPDATE =================
function update(){frame++;
 if(fadeDir){fade+=fadeDir*.05;if(fade>=1&&fadeDir>0){fade=1;fadeDir=0;const cb=fadeCb;fadeCb=null;if(cb)cb();}if(fade<=0&&fadeDir<0){fade=0;fadeDir=0;}}
 if(pressed.mute){muted=!muted;store.set('ew_mute',muted?'1':'0');if(master)master.gain.value=muted?0:.7;toast={t:0,txt:muted?'Sound off':'Sound on'};}
 if(mode==='title'){updateTitle();return;}
 if(mode==='intro'){updateIntro();return;}
 if(mode==='finale'||mode==='credits'){endT++;if(mode==='credits'&&endT>120&&(pressed.jump||pressed.start)){mode='title';titleSel=0;}if(mode==='finale'&&endT>520)mode='credits',endT=0;return;}
 if(dialog){updateDialog();return;}
 if(mode==='ending')return;
 if(mode==='map'){if(pressed.map||pressed.pause||pressed.jump)mode='play';return;}
 if(mode==='pause'){if(pressed.pause||pressed.start)mode='play';if(pressed.map)mode='map';if(pressed.shoot){mode='title';titleSel=0;saveGame();}return;}
 if(pressed.map){mode='map';return;}if(pressed.pause||pressed.start){mode='pause';return;}
 if(freeze>0){freeze--;return;}
 S.time++;
 updatePlayer();
 for(const e of ents){if(e.dead)continue;if(e.kind==='enemy')updateEnemy(e);else if(e.kind==='boss')updateBoss(e);
  else if(e.kind==='orb'){e.vy=Math.min(e.vy+.2,3);if(moveY(e,e.vy,true)===1)e.vy=0;if(--e.t<=0)e.dead=true;}
  else if(e.kind==='ability'&&e.fall){e.vy=Math.min(e.vy+.15,3);if(moveY(e,e.vy,true)===1){e.vy=0;e.fall=false;}}}
 // bullets
 for(const b of bullets){if(b.dead)continue;b.life--;if(b.life<=0){b.dead=true;continue;}
  if(b.grav)b.vy+=b.grav;
  if(b.home>0){b.home--;const[vx,vy]=aimAt(b.x,b.y,1.6);b.vx+=(vx-b.vx)*.04;b.vy+=(vy-b.vy)*.04;}
  if(b.wave){b.x+=b.vx;if(frame%2===0)parts.push({x:b.x,y:b.y+5,vx:0,vy:-1,life:12,max:12,col:'#ffb347',size:3});const t=tileAt(Math.floor(b.x/TS),Math.floor(b.y/TS));if(isSolid(t))b.dead=true;}
  else{b.x+=b.vx;b.y+=b.vy;const tx=Math.floor(b.x/TS),ty=Math.floor(b.y/TS);const t=tileAt(tx,ty);
   if(isSolid(t)){if(b.friendly&&t==='b'){breakTile(tx,ty);}else if(b.friendly&&t==='m'&&b.prism){const q=[[tx,ty]];let n=0;while(q.length&&n<40){const[x,y]=q.pop();if(tileAt(x,y)!=='m')continue;breakTile(x,y,n>0);n++;q.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]);}shake(3);}else if(b.friendly&&t==='m'){sfx('deflect');}
    b.dead=true;burst(b.x-b.vx,b.y-b.vy,b.friendly?'#ffd36b':b.col,4,1.5,10);continue;}
   if(b.x<-20||b.y<-20||b.x>cur.W*TS+20||b.y>cur.H*TS+20)b.dead=true;}
  if(b.friendly){for(const e of ents){if(e.dead||(e.kind!=='enemy'&&e.kind!=='boss'))continue;if(b.hit.includes(e))continue;
    if(b.x>e.x-b.r&&b.x<e.x+e.w+b.r&&b.y>e.y-b.r&&b.y<e.y+e.h+b.r){const ok=damageEnemy(e,b.dmg,b);if(b.prism&&ok)b.hit.push(e);else{b.dead=true;}break;}}
   if(!b.dead)for(const q of bullets)if(!q.friendly&&q.page&&!q.dead&&Math.hypot(q.x-b.x,q.y-b.y)<8){q.dead=true;b.dead=!b.prism;burst(q.x,q.y,'#fff6d8',6,2,15);sfx('hit');}}
  else if(!P.dead&&b.x>P.x-b.r+2&&b.x<P.x+P.w+b.r-2&&b.y>P.y-b.r+3&&b.y<P.y+P.h+b.r){if(P.dashT===0&&P.inv===0){hurtPlayer(1,b.x);b.dead=true;}}}
 bullets=bullets.filter(b=>!b.dead);ents=ents.filter(e=>!e.dead||e.kind==='boss');
 updateInteract();
 for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=p.grav||0;p.life--;}parts=parts.filter(p=>p.life>0);if(parts.length>500)parts.splice(0,parts.length-500);
 // ambient
 const reg=cur.reg;if(frame%7===0){const ax=cam.x+rnd(0,VW),ay=cam.y+rnd(0,VH);
  if(reg==='moss')parts.push({x:ax,y:ay,vx:rnd(-.2,.2),vy:-.2,life:120,max:120,col:'#c2ff7a',size:1,glow:true});
  if(reg==='rust')parts.push({x:ax,y:cam.y+VH,vx:rnd(-.3,.3),vy:rnd(-1,-.4),life:140,max:140,col:'#ff7a2f',size:1,glow:true});
  if(reg==='archive')parts.push({x:ax,y:cam.y+VH,vx:Math.sin(frame)*.2,vy:-.5,life:200,max:200,col:'#9fdcff',size:1.5,bubble:true});
  if(reg==='core')parts.push({x:ax,y:ay,vx:0,vy:-.3,life:90,max:90,col:'#d890ff',size:1,glow:true});
  if(reg==='lantern')parts.push({x:ax,y:ay,vx:.1,vy:.1,life:100,max:100,col:'#ffe0b0',size:1,glow:true});}
 // camera
 const tx=clamp(P.x+P.w/2-VW/2+P.face*20,0,cur.W*TS-VW),ty=clamp(P.y+P.h/2-VH/2,0,cur.H*TS-VH);cam.x+=(tx-cam.x)*.12;cam.y+=(ty-cam.y)*.12;
 if(shakeA>0)shakeA*=.85;if(shakeA<.3)shakeA=0;
 if(banner){banner.t++;if(banner.t>240)banner=null;}if(toast){toast.t++;if(toast.t>120)toast=null;}
}
function updateDialog(){const d=dialog;const line=d.lines[d.i];if(d.c<line.t.length){d.c+=1.5;if(frame%3===0)sfx('blip');if(pressed.jump||pressed.shoot||pressed.start)d.c=line.t.length;}
 else if(pressed.jump||pressed.shoot||pressed.start){d.i++;d.c=0;if(d.i>=d.lines.length){dialog=null;if(d.onDone)d.onDone();}}
 if(mode==='finale'||mode==='credits'){}}

