// Emberwick: All rendering: player, enemies, bosses, lighting, HUD, menus
'use strict';
// ================= DRAW =================
function px(x){return Math.round(x);}
function drawPlayer(ox,oy){if(P.dead)return;if(P.inv>0&&(P.inv>>2)%2&&P.dashT===0)return;
 const cx=px(P.x+P.w/2-ox),by=px(P.y+P.h-oy),f=P.face;const g=ctx;
 const run=P.onGround&&Math.abs(P.vx)>.3;const ph=run?Math.sin(P.anim*2.2):0;const sq=P.squash>0?2:0;
 // legs
 g.fillStyle='#231a35';if(P.onGround){g.fillRect(cx-3+Math.round(ph*2),by-5,2,5);g.fillRect(cx+1-Math.round(ph*2),by-5,2,5);}else{g.fillRect(cx-3,by-6,2,4);g.fillRect(cx+1,by-5,2,4);}
 // cloak
 const top=by-14+sq;g.fillStyle='#4b3a78';g.beginPath();g.moveTo(cx-5-(P.wall?0:0),by-4);g.lineTo(cx+5,by-4);g.lineTo(cx+3,top);g.lineTo(cx-3,top);g.closePath();g.fill();
 g.fillStyle='#6d58a8';g.fillRect(cx-2+(f>0?2:-1),top+2,2,7);
 g.fillStyle='#2b2048';g.fillRect(cx-5,by-5,10,1);
 // cape tail
 g.fillStyle='#3a2c62';const tail=Math.round(clamp(-P.vx,-3,3)+Math.sin(frame*.15));g.fillRect(cx-f*4+(f>0?-2:0)+tail*0,top+3,2,8);
 // head (wax)
 const hy=top-6;g.fillStyle='#f3e6cf';g.fillRect(cx-3,hy,6,6);g.fillStyle='#d9c6a8';g.fillRect(cx-3,hy+5,6,1);
 g.fillStyle='#1a0f14';g.fillRect(cx+f*1-(f<0?1:0)+(f>0?0:0),hy+2,1,2);g.fillRect(cx+f*1+(f>0?2:-2),hy+2,1,2);
 // flame
 const hpR=clamp(P.hp/S.maxhp,0,1);const fh=5+hpR*4+Math.sin(frame*.3)*1.2;const lean=clamp(-P.vx*.6,-3,3);
 g.globalCompositeOperation='lighter';
 g.fillStyle='rgba(255,110,40,.9)';g.beginPath();g.moveTo(cx-3,hy);g.quadraticCurveTo(cx-3+lean,hy-fh*.6,cx+lean,hy-fh);g.quadraticCurveTo(cx+3+lean,hy-fh*.6,cx+3,hy);g.fill();
 g.fillStyle='rgba(255,210,100,.95)';g.beginPath();g.moveTo(cx-2,hy);g.quadraticCurveTo(cx-1+lean,hy-fh*.4,cx+lean*.7,hy-fh*.7);g.quadraticCurveTo(cx+2+lean,hy-fh*.4,cx+2,hy);g.fill();
 g.fillStyle='#fff6d8';g.fillRect(cx-1+Math.round(lean*.3),hy-3,2,3);
 g.globalCompositeOperation='source-over';
 if(P.pound){g.fillStyle='rgba(255,204,85,.6)';g.fillRect(cx-6,by-24,1,10);g.fillRect(cx+5,by-24,1,10);}
}
function drawEnemy(e,ox,oy){const x=px(e.x-ox),y=px(e.y-oy),g=ctx,reg=REG[cur.reg];const fl=e.flash>0;
 if(e.type==='c'){const lp=Math.sin(e.t*.3)>0?1:0;g.fillStyle='#1a0f14';for(let i=0;i<3;i++)g.fillRect(x+2+i*4+lp,y+8,1,2);g.fillStyle=fl?'#fff':'#8a3d22';g.beginPath();g.ellipse(x+7,y+7,7,6,0,Math.PI,0);g.fill();g.fillRect(x,y+6,14,3);g.fillStyle=fl?'#fff':'#c0703a';g.fillRect(x+3,y+2,6,1);g.fillStyle='#ffd36b';g.fillRect(e.face>0?x+12:x+1,y+5,1,1);}
 if(e.type==='h'){const sq=e.onGround?1:-1;g.fillStyle=fl?'#fff':'#3f8a3a';g.beginPath();g.ellipse(x+7,y+8-sq,7,5+sq,0,0,7);g.fill();g.fillStyle=fl?'#fff':'#7ccf5c';g.fillRect(x+3,y+3-sq,8,2);g.fillStyle='#fff';g.fillRect(x+3,y+2-sq,3,3);g.fillRect(x+8,y+2-sq,3,3);g.fillStyle='#000';g.fillRect(x+4+(e.face>0?1:0),y+3-sq,1,2);g.fillRect(x+9+(e.face>0?1:0),y+3-sq,1,2);}
 if(e.type==='f'){const w=Math.sin(e.t*.4)*4;g.fillStyle=fl?'#fff':'rgba(220,200,255,.7)';g.beginPath();g.ellipse(x+2,y+4-w*.3,5,3+Math.abs(w)*.4,-.4,0,7);g.ellipse(x+10,y+4-w*.3,5,3+Math.abs(w)*.4,.4,0,7);g.fill();g.fillStyle=fl?'#fff':'#4b2a6a';g.fillRect(x+4,y+3,4,7);g.fillStyle=reg.acc;g.fillRect(x+5,y+4,2,1);}
 if(e.type==='t'){g.fillStyle=fl?'#fff':'#3a3a48';g.fillRect(x,y+6,14,6);g.fillStyle=fl?'#fff':'#5a5a6e';g.beginPath();g.arc(x+7,y+6,6,Math.PI,0);g.fill();const a=Math.atan2(P.y+10-(e.y+2),P.x+5-(e.x+7));g.strokeStyle='#22222c';g.lineWidth=3;g.beginPath();g.moveTo(x+7,y+4);g.lineTo(x+7+Math.cos(a)*8,y+4+Math.sin(a)*8);g.stroke();g.fillStyle=e.warn>0&&(e.warn>>2)%2?'#fff':'#ff4a4a';g.fillRect(x+6,y+3,3,2);}
 if(e.type==='q'){g.globalCompositeOperation='lighter';g.fillStyle='rgba(180,120,255,.35)';g.beginPath();g.arc(x+6,y+6,9,0,7);g.fill();g.globalCompositeOperation='source-over';g.fillStyle=fl?'#fff':'#7a3fd0';g.beginPath();g.moveTo(x+6,y-2);g.lineTo(x+13,y+6);g.lineTo(x+6,y+14);g.lineTo(x-1,y+6);g.fill();g.fillStyle='#e8d0ff';g.fillRect(x+4,y+2,2,6);}
 if(e.type==='a'){g.fillStyle=fl?'#fff':'#1c0a2a';g.beginPath();g.moveTo(x,y+16);g.lineTo(x+8,y-2);g.lineTo(x+16,y+16);g.fill();g.strokeStyle='#a86cff';g.lineWidth=1;g.stroke();const bo=(frame>>3)%2;g.fillStyle='#ffcc55';g.fillRect(x+7,y-12+bo,2,5);g.fillRect(x+5,y-8+bo,6,2);g.fillRect(x+6,y-6+bo,4,1);}
 if(e.type==='k'){const st=Math.sin(e.t*.15)>0?1:0;g.fillStyle='#1a1424';g.fillRect(x+3,y+16,3,4-st);g.fillRect(x+8,y+16,3,3+st);g.fillStyle=fl?'#fff':'#46506a';g.fillRect(x+2,y+5,10,12);g.fillStyle=fl?'#fff':'#6a7896';g.fillRect(x+3,y,8,6);g.fillStyle='#7ad8ff';g.fillRect(x+(e.face>0?7:4),y+2,3,1);
  g.fillStyle=fl?'#fff':'#a8b4cc';const sx=e.face>0?x+11:x-2;g.fillRect(sx,y+4,5,12);g.fillStyle='#5a6680';g.fillRect(sx+2,y+6,1,8);}
}
function drawBoss(b,ox,oy){if(b.dead)return;const x=px(b.x-ox),y=px(b.y-oy),g=ctx,fl=b.flash>0;const cx=x+b.w/2,cy=y+b.h/2;
 if(b.type==='W'){const sh=b.st==='tele'?Math.round(rnd(-2,2)):0;const X=x+sh;
  g.fillStyle='#1a0f0a';g.fillRect(X+6,y+b.h-6,8,6);g.fillRect(X+b.w-14,y+b.h-6,8,6);
  g.fillStyle=fl?'#fff':'#6a3a22';g.beginPath();g.moveTo(X+2,y+b.h-5);g.lineTo(X+b.w-2,y+b.h-5);g.lineTo(X+b.w-6,y+6);g.lineTo(X+6,y+6);g.closePath();g.fill();
  g.fillStyle=fl?'#fff':'#a8643a';for(let i=0;i<4;i++)g.fillRect(X+8+i*8,y+8,5,3);g.fillStyle=fl?'#fff':'#4a2614';g.fillRect(X+4,y+18,b.w-8,3);
  const hx=b.face>0?X+b.w-14:X+2;g.fillStyle=fl?'#fff':'#8a4a2a';g.fillRect(hx,y,12,12);g.fillStyle=b.st==='stun'?'#555':(b.st==='tele'||b.st==='charge'?'#ff3b2a':'#ffb347');g.fillRect(hx+(b.face>0?7:2),y+4,3,3);
  if(b.st==='stun'){for(let i=0;i<3;i++){const a=frame*.1+i*2.1;g.fillStyle='#ffd36b';g.fillRect(cx+Math.cos(a)*14,y-6+Math.sin(a)*3,2,2);}}}
 if(b.type==='M'){const w=Math.sin(frame*.25)*8;g.fillStyle=fl?'#fff':'rgba(200,230,170,.85)';g.beginPath();g.ellipse(cx-14,cy-4-w*.4,16,10+Math.abs(w),-.5,0,7);g.ellipse(cx+14,cy-4-w*.4,16,10+Math.abs(w),.5,0,7);g.fill();
  g.fillStyle=fl?'#fff':'rgba(120,170,90,.8)';g.beginPath();g.ellipse(cx-12,cy+8,9,6,-.8,0,7);g.ellipse(cx+12,cy+8,9,6,.8,0,7);g.fill();
  g.fillStyle='#c2ff7a';g.beginPath();g.arc(cx-16,cy-6,3,0,7);g.arc(cx+16,cy-6,3,0,7);g.fill();
  g.fillStyle=fl?'#fff':'#3a2a1a';g.fillRect(cx-4,cy-8,8,20);g.fillStyle=fl?'#fff':'#e8d8b0';g.fillRect(cx-5,cy-12,10,6);g.fillStyle='#000';g.fillRect(cx-3,cy-10,2,2);g.fillRect(cx+1,cy-10,2,2);
  g.strokeStyle='#e8d8b0';g.beginPath();g.moveTo(cx-2,cy-12);g.lineTo(cx-6,cy-20);g.moveTo(cx+2,cy-12);g.lineTo(cx+6,cy-20);g.stroke();
  if(b.st==='dtele'){g.strokeStyle='rgba(255,80,80,.6)';g.beginPath();g.moveTo(cx,cy);g.lineTo(px(P.x+5-ox),px(P.y+10-oy));g.stroke();}}
 if(b.type==='R'){g.globalAlpha=b.alpha;g.fillStyle=fl?'#fff':'#1c2c4a';g.beginPath();g.moveTo(cx-14,y+b.h);g.lineTo(cx+14,y+b.h);g.lineTo(cx+8,y+10);g.lineTo(cx-8,y+10);g.closePath();g.fill();
  g.fillStyle=fl?'#fff':'#2f4a78';g.fillRect(cx-9,y+14,18,3);g.fillStyle=fl?'#fff':'#c8d6ee';g.beginPath();g.arc(cx,y+8,7,0,7);g.fill();g.fillStyle='#0a1426';g.fillRect(cx-5,y+6,10,4);g.fillStyle='#7ad8ff';g.fillRect(cx-4,y+7,3,2);g.fillRect(cx+1,y+7,3,2);
  for(let i=0;i<3;i++){const a=frame*.04+i*2.09;g.fillStyle='#fff6d8';g.fillRect(cx+Math.cos(a)*20-3,y+20+Math.sin(a)*8-4,6,8);g.fillStyle='#72aee8';g.fillRect(cx+Math.cos(a)*20-2,y+20+Math.sin(a)*8-2,4,1);}
  g.globalAlpha=1;
  if(b.marks){for(const mx of b.marks){g.fillStyle=(frame>>2)%2?'rgba(122,216,255,.7)':'rgba(122,216,255,.3)';g.fillRect(px(mx-ox)-1,20-oy,2,cur.H*TS-52);}}}
 if(b.type==='Z'){const ph=b.ph||1;const FY=cur.H*TS-32-oy;
  if(b.tideOn){const gr=g.createLinearGradient(0,FY-14,0,FY);gr.addColorStop(0,'rgba(120,40,200,0)');gr.addColorStop(1,'rgba(150,60,240,.85)');g.fillStyle=gr;g.fillRect(16-ox,FY-14,448,14);
   g.fillStyle='#d890ff';for(let x=16;x<464;x+=4)g.fillRect(x-ox,FY-6+Math.round(Math.sin(x*.08+frame*.2)*3),4,2);}
  if(b.beam){for(let k=0;k<b.beam.n;k++){const a=b.beam.a+k*6.283/b.beam.n;g.strokeStyle=b.beam.on?'rgba(255,170,255,.95)':'rgba(255,120,220,.35)';g.lineWidth=b.beam.on?6+Math.sin(frame*.8)*2:1;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*700,cy+Math.sin(a)*700);g.stroke();if(b.beam.on){g.strokeStyle='#fff';g.lineWidth=2;g.stroke();}}}
  if(b.st==='erupt'){const zx0=b.side?240:16;g.fillStyle=b.t<50?'rgba(216,144,255,.5)':((frame>>2)%2?'rgba(216,144,255,.3)':'rgba(216,144,255,.1)');g.fillRect(px(zx0-ox),cur.H*TS-32-(b.t<50?28:6)-oy,224,b.t<50?28:6);}
  for(let i=0;i<8;i++){const a=frame*.03*(i%2?1:-1)+i*.785;g.fillStyle=ph===3?'#3d0f2a':'#2a0f3d';g.beginPath();g.ellipse(cx+Math.cos(a)*30,cy+Math.sin(a)*30,10,4,a,0,7);g.fill();}
  g.fillStyle=fl?'#fff':'#14061f';g.beginPath();g.arc(cx,cy,26,0,7);g.fill();g.strokeStyle=ph===3?'#ff5a8a':'#a86cff';g.lineWidth=2;g.stroke();
  if(b.shield){g.strokeStyle=`rgba(200,150,255,${.5+.3*Math.sin(frame*.2)})`;g.lineWidth=2;g.beginPath();for(let i=0;i<=6;i++){const a=i/6*6.283+frame*.02;g.lineTo(cx+Math.cos(a)*34,cy+Math.sin(a)*34);}g.stroke();
   g.fillStyle='#2a1040';g.beginPath();g.ellipse(cx,cy,16,10,0,0,7);g.fill();g.strokeStyle='#a86cff';g.beginPath();g.moveTo(cx-14,cy);g.quadraticCurveTo(cx,cy+6,cx+14,cy);g.stroke();}
  else{g.fillStyle=fl?'#fff':'#e8e0f0';g.beginPath();g.ellipse(cx,cy,16,10,0,0,7);g.fill();
   const st=b.st==='stun';const ea=st?frame*.3:Math.atan2(P.y+10-oy-cy,P.x+5-ox-cx);g.fillStyle=ph===3?'#ff3b6a':'#7a2ad0';g.beginPath();g.arc(cx+Math.cos(ea)*6,cy+Math.sin(ea)*4,st?4:6,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(cx+Math.cos(ea)*7,cy+Math.sin(ea)*5,st?2:3,0,7);g.fill();}
  for(const e of ents)if(e.type==='a'&&!e.dead){g.strokeStyle='rgba(120,60,180,.6)';g.lineWidth=1;g.setLineDash([3,3]);g.beginPath();g.moveTo(cx,cy);g.lineTo(px(e.x+8-ox),px(e.y-oy));g.stroke();g.setLineDash([]);}}
}
function drawEnts(ox,oy){const g=ctx;
 for(const e of ents){if(e.dead&&e.kind!=='boss')continue;const x=px(e.x-ox),y=px(e.y-oy);
  if(e.kind==='enemy')drawEnemy(e,ox,oy);
  else if(e.kind==='boss')drawBoss(e,ox,oy);
  else if(e.kind==='shrine'){g.fillStyle='#2a2238';g.fillRect(x,y+18,16,6);g.fillStyle='#4a3d66';g.fillRect(x+3,y+6,10,12);g.fillStyle='#6b5a8a';g.fillRect(x+2,y+4,12,3);
   const fl=Math.sin(frame*.2)*1.5;g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,160,60,.9)';g.beginPath();g.ellipse(x+8,y+1-fl*.3,3,5+fl,0,0,7);g.fill();g.fillStyle='#fff2c0';g.fillRect(x+7,y,2,3);g.globalCompositeOperation='source-over';
   g.fillStyle='#ffd36b';g.fillRect(x+7,y+10,2,4);}
  else if(e.kind==='tablet'){g.fillStyle='#3d3550';g.fillRect(x,y+2,12,12);g.fillStyle='#5d5378';g.fillRect(x,y,12,3);g.fillStyle=REG[cur.reg].acc;g.globalAlpha=.7;for(let i=0;i<3;i++)g.fillRect(x+2,y+5+i*3,8-(i%2)*3,1);g.globalAlpha=1;
   if(Math.abs(e.x+6-P.x-5)<16&&Math.abs(e.y+14-P.y-P.h)<20&&!dialog){g.fillStyle='#fff';const b=Math.sin(frame*.15)*2;g.fillRect(x+5,y-10+b,3,1);g.fillRect(x+4,y-9+b,5,1);g.fillRect(x+3,y-8+b,7,1);}}
  else if(e.kind==='brazier'){g.fillStyle='#2a2238';g.fillRect(x+4,y+6,16,8);g.fillStyle='#6b5a8a';g.fillRect(x,y,24,6);g.fillStyle='#8a76b0';g.fillRect(x,y,24,2);
   if(S.done){g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){g.fillStyle=`rgba(255,${120+i*25},40,.6)`;g.beginPath();g.ellipse(x+12+Math.sin(frame*.2+i)*2,y-6-i*3,8-i,10-i,0,0,7);g.fill();}g.globalCompositeOperation='source-over';}
   else{g.fillStyle='#3a3048';g.fillRect(x+4,y-2,16,2);if(frame%20===0)parts.push({x:e.x+12,y:e.y,vx:rnd(-.2,.2),vy:-.4,life:60,max:60,col:'#6a6080',size:2});}}
  else if(e.kind==='shard'){const b=Math.sin(frame*.08)*2;g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,120,160,.35)';g.beginPath();g.arc(x+6,y+6+b,9,0,7);g.fill();g.globalCompositeOperation='source-over';
   g.fillStyle='#ff6a8a';g.beginPath();g.moveTo(x+6,y-1+b);g.lineTo(x+11,y+6+b);g.lineTo(x+6,y+13+b);g.lineTo(x+1,y+6+b);g.fill();g.fillStyle='#ffd0dc';g.fillRect(x+4,y+3+b,2,4);}
  else if(e.kind==='orb'){g.fillStyle=(e.t<120&&(e.t>>3)%2)?'#fff':'#ff8aa8';g.beginPath();g.arc(x+4,y+4,3.5,0,7);g.fill();g.fillStyle='#fff';g.fillRect(x+3,y+2,1,1);}
  else if(e.kind==='ability'){const b=Math.sin(frame*.08)*3;g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,200,90,.35)';g.beginPath();g.arc(x+7,y+7+b,13+Math.sin(frame*.2)*2,0,7);g.fill();g.globalCompositeOperation='source-over';
   g.fillStyle='#ffd36b';g.save();g.translate(x+7,y+7+b);g.rotate(frame*.03);g.fillRect(-5,-5,10,10);g.restore();g.fillStyle='#fff6d8';g.fillRect(x+5,y+5+b,4,4);
   if(!e.fall&&!(cur.ents.some(q=>'25'.includes(q.ch)))){} }
 }}
function drawBullets(ox,oy){const g=ctx;g.globalCompositeOperation='lighter';
 for(const b of bullets){const x=px(b.x-ox),y=px(b.y-oy);
  if(b.friendly){g.fillStyle=b.prism?'rgba(200,140,255,.5)':'rgba(255,170,60,.45)';g.beginPath();g.arc(x,y,b.r+3,0,7);g.fill();g.fillStyle=b.prism?'#f0dcff':'#fff2c0';g.fillRect(x-b.r/2-(b.vx?2:0),y-b.r/2-(b.vy?2:0),b.r+(b.vx?4:0),b.r+(b.vy?4:0));}
  else if(b.wave){g.fillStyle='rgba(255,170,60,.7)';g.beginPath();g.moveTo(x-7,y+7);g.lineTo(x,y-7);g.lineTo(x+7,y+7);g.fill();}
  else if(b.page){g.globalCompositeOperation='source-over';g.fillStyle='#fff6d8';g.fillRect(x-4,y-5,8,10);g.fillStyle='#72aee8';g.fillRect(x-2,y-3,4,1);g.fillRect(x-2,y,4,1);g.globalCompositeOperation='lighter';}
  else{g.fillStyle=b.col;g.globalAlpha=.4;g.beginPath();g.arc(x,y,b.r+2,0,7);g.fill();g.globalAlpha=1;g.fillStyle='#fff';g.beginPath();g.arc(x,y,b.r*.5,0,7);g.fill();g.fillStyle=b.col;g.beginPath();g.arc(x,y,b.r*.8,0,7);g.globalAlpha=.6;g.fill();g.globalAlpha=1;}}
 g.globalCompositeOperation='source-over';}
function drawParts(ox,oy){const g=ctx;for(const p of parts){const a=p.life/p.max;const x=px(p.x-ox),y=px(p.y-oy);
 if(p.ghost){g.globalAlpha=a*.5;g.fillStyle=p.col;g.fillRect(x-5,y-10,10,20);continue;}
 if(p.bubble){g.globalAlpha=a*.6;g.strokeStyle=p.col;g.lineWidth=1;g.beginPath();g.arc(x,y,p.size+1,0,7);g.stroke();continue;}
 if(p.glow)g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,a*1.5);g.fillStyle=p.col;const s=Math.max(1,Math.round(p.size*(p.glow?1:a+.3)));g.fillRect(x,y,s,s);g.globalCompositeOperation='source-over';}
 g.globalAlpha=1;}
function drawLight(ox,oy){const reg=REG[cur.reg];lg.globalCompositeOperation='source-over';lg.clearRect(0,0,VW,VH);lg.fillStyle=`rgba(4,2,10,${reg.dark})`;lg.fillRect(0,0,VW,VH);lg.globalCompositeOperation='destination-out';
 const hole=(x,y,r,s)=>{const gr=lg.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(0,0,0,${s})`);gr.addColorStop(1,'rgba(0,0,0,0)');lg.fillStyle=gr;lg.fillRect(x-r,y-r,r*2,r*2);};
 if(!P.dead)hole(P.x+5-ox,P.y+4-oy,95+Math.sin(frame*.2)*3,1);
 for(const e of ents){if(e.kind==='shrine')hole(e.x+8-ox,e.y-oy,70,.9);if(e.kind==='ability'||e.kind==='shard')hole(e.x+7-ox,e.y+7-oy,50,.8);if(e.kind==='boss'&&!e.dead)hole(e.x+e.w/2-ox,e.y+e.h/2-oy,80,.6);if(e.kind==='brazier'&&S.done)hole(e.x+12-ox,e.y-oy,200,1);}
 for(const b of bullets)hole(b.x-ox,b.y-oy,b.friendly?30:24,.6);for(const e of ents){if(e.type==='q'&&!e.dead)hole(e.x+6-ox,e.y+6-oy,34,.9);if(e.type==='a'&&!e.dead)hole(e.x+8-ox,e.y+8-oy,40,.9);}
 ctx.drawImage(lightCv,0,0);
 if(boss&&boss.type==='Z'&&!boss.dead){const B=boss,cx=B.x+B.w/2-ox,cy=B.y+B.h/2-oy;ctx.globalCompositeOperation='lighter';if(B.beam){for(let k=0;k<B.beam.n;k++){const a=B.beam.a+k*6.283/B.beam.n;ctx.strokeStyle=B.beam.on?'rgba(255,120,230,.45)':'rgba(255,120,220,.25)';ctx.lineWidth=B.beam.on?14:2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*700,cy+Math.sin(a)*700);ctx.stroke();}}
  if(B.tideOn){ctx.fillStyle='rgba(170,80,255,.35)';ctx.fillRect(16-ox,cur.H*TS-32-oy-12,448,12);}ctx.globalCompositeOperation='source-over';}
 // warm tint
 if(!P.dead){ctx.globalCompositeOperation='lighter';const gr=ctx.createRadialGradient(P.x+5-ox,P.y+4-oy,0,P.x+5-ox,P.y+4-oy,70);gr.addColorStop(0,'rgba(255,140,50,.12)');gr.addColorStop(1,'rgba(255,140,50,0)');ctx.fillStyle=gr;ctx.fillRect(0,0,VW,VH);ctx.globalCompositeOperation='source-over';}}
function txt(s,x,y,col,size,align,font){ctx.font=`${size||8}px ${font||'"Press Start 2P",monospace'}`;ctx.textAlign=align||'left';ctx.textBaseline='top';ctx.fillStyle='#000';ctx.fillText(s,x+1,y+1);ctx.fillStyle=col||'#fff';ctx.fillText(s,x,y);}
function wrap(s,maxW,size){ctx.font=`${size||8}px "Press Start 2P",monospace`;const words=s.split(' ');const lines=[];let l='';for(const w of words){const t=l?l+' '+w:w;if(ctx.measureText(t).width>maxW){lines.push(l);l=w;}else l=t;}if(l)lines.push(l);return lines;}
function drawHUD(){const g=ctx;
 for(let i=0;i<S.maxhp;i++){const x=10+i*13,y=10;const full=i<P.hp;g.fillStyle='#000';g.fillRect(x-1,y-1,11,13);g.fillStyle=full?'#ff7a2f':'#2a2030';g.beginPath();g.moveTo(x+4.5,y);g.quadraticCurveTo(x+10,y+6,x+8,y+10);g.lineTo(x+1,y+10);g.quadraticCurveTo(x-1,y+6,x+4.5,y);g.fill();if(full){g.fillStyle='#ffd36b';g.fillRect(x+3,y+5,3,4);}}
 for(let i=0;i<3;i++){const x=VW-16-i*14,y=10;g.fillStyle=i<S.frag?'#ffd36b':'#2a2030';g.beginPath();g.moveTo(x+5,y);g.lineTo(x+10,y+6);g.lineTo(x+5,y+12);g.lineTo(x,y+6);g.fill();}
 const ab=['dash','claws','dj','pound','prism'];let ax=10;for(const a of ab)if(S.abil[a]){g.fillStyle='#ffd36b';g.globalAlpha=.85;g.fillRect(ax,26,6,6);g.globalAlpha=1;ax+=9;}
 if(boss&&!boss.dead&&!(boss.intro>0)){const w=240,x=(VW-w)/2,y=VH-16;g.fillStyle='#000';g.fillRect(x-2,y-2,w+4,8);g.fillStyle='#3a1020';g.fillRect(x,y,w,4);g.fillStyle='#ff4a6a';g.fillRect(x,y,w*Math.max(0,boss.hp)/boss.max,4);txt(BOSSINFO[boss.type].name,VW/2,y-12,'#ffb0c0',8,'center');}
 if(banner){const a=Math.min(1,banner.t/30,(240-banner.t)/40);ctx.globalAlpha=Math.max(0,a);txt(banner.title,VW/2,banner.boss?96:70,banner.boss?'#ff8aa0':'#ffd36b',banner.boss?16:12,'center');txt(banner.sub,VW/2,banner.boss?122:92,'#d8cfe6',8,'center');ctx.globalAlpha=1;}
 if(toast){ctx.globalAlpha=Math.min(1,(120-toast.t)/20);txt(toast.txt,VW-10,VH-20,'#ffe0a0',8,'right');ctx.globalAlpha=1;}
 if(P.dead&&deathT>20){ctx.globalAlpha=Math.min(1,(deathT-20)/30);txt('YOUR FLAME GUTTERS...',VW/2,120,'#ff9a6a',10,'center');ctx.globalAlpha=1;}}
function drawDialog(){const d=dialog;const line=d.lines[d.i];const g=ctx;const h=70,y=VH-h-8;g.fillStyle='rgba(10,6,18,.92)';g.fillRect(12,y,VW-24,h);g.strokeStyle='#8a76b0';g.lineWidth=1;g.strokeRect(12.5,y+.5,VW-25,h-1);
 let ty=y+10;if(line.who){txt(line.who,24,ty,line.who==='ORIEL'?'#ffd36b':line.who==='THE HOLLOW'?'#d890ff':'#7ad8ff',8);ty+=14;}
 const shown=line.t.slice(0,Math.floor(d.c));const ls=wrap(line.t,VW-56,8);let n=0;for(const l of ls){const part=shown.slice(n,n+l.length);txt(part,24,ty,'#f0e8ff',8);ty+=12;n+=l.length+1;}
 if(d.c>=line.t.length&&(frame>>4)%2)txt('▼',VW-30,y+h-14,'#ffd36b',8);}
function drawMap(){const g=ctx;g.fillStyle='rgba(6,4,12,.94)';g.fillRect(0,0,VW,VH);txt('MAP OF HALLOWMERE',VW/2,14,'#ffd36b',10,'center');
 const cs=46,ch=28,ox=(VW-8*cs)/2,oy=40;
 for(const r of ROOMS){if(!S.visited[r.id])continue;const x=ox+r.cx*cs,y=oy+r.cy*ch,w=r.w*cs-3,h=r.h*ch-3;const reg=REG[r.reg];g.fillStyle=reg.solid;g.fillRect(x,y,w,h);g.strokeStyle=reg.hi;g.strokeRect(x+.5,y+.5,w-1,h-1);
  if(r===cur&&(frame>>4)%2){const pxm=x+P.x/(r.W*TS)*w,pym=y+P.y/(r.H*TS)*h;g.fillStyle='#fff';g.fillRect(pxm-2,pym-2,5,5);}
  if(r.ents.some(e=>e.ch==='S')){g.fillStyle='#ffd36b';g.fillRect(x+3,y+3,4,4);}
  if(r.boss&&!S.bosses[r.boss]){g.fillStyle='#ff4a6a';g.fillRect(x+w-7,y+3,4,4);}}
 txt('Gold: shrine   Red: guardian   White: you',VW/2,VH-38,'#d8cfe6',8,'center');
 const mins=Math.floor(S.time/3600);txt(`Flames ${S.frag}/3   Shards ${S.shards.length}/6   Time ${mins}m`,VW/2,VH-22,'#a898c8',8,'center');}
function drawTitle(){const g=ctx;const gr=g.createLinearGradient(0,0,0,VH);gr.addColorStop(0,'#0d0818');gr.addColorStop(1,'#2a1630');g.fillStyle=gr;g.fillRect(0,0,VW,VH);
 for(let i=0;i<100;i++){g.fillStyle=`rgba(255,240,220,${hash(i,1,1)*(.5+.5*Math.sin(frame*.03+i))})`;g.fillRect(Math.floor(hash(i,2,1)*VW),Math.floor(hash(i,3,1)*VH*.7),1,1);}
 // tower
 g.fillStyle='#1a1228';g.beginPath();g.moveTo(200,VH);g.lineTo(215,110);g.lineTo(265,110);g.lineTo(280,VH);g.fill();g.fillRect(208,96,64,16);g.fillStyle='#120c1c';for(let y=130;y<VH;y+=24)g.fillRect(232,y,16,10);
 const fl=Math.sin(frame*.15)*2;g.globalCompositeOperation='lighter';const rg=g.createRadialGradient(240,86,0,240,86,90);rg.addColorStop(0,'rgba(255,150,60,.35)');rg.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=rg;g.fillRect(0,0,VW,VH);
 g.fillStyle='rgba(255,120,40,.9)';g.beginPath();g.ellipse(240,84-fl,6,12+fl,0,0,7);g.fill();g.fillStyle='rgba(255,220,120,.9)';g.beginPath();g.ellipse(240,88-fl*.5,3,7,0,0,7);g.fill();g.globalCompositeOperation='source-over';
 if(frame%3===0)parts.push({x:240+rnd(-4,4),y:80,vx:rnd(-.3,.3),vy:rnd(-1,-.3),life:80,max:80,col:'#ffb347',size:1,glow:true});
 for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.life--;}parts=parts.filter(p=>p.life>0);drawParts(0,0);
 txt('EMBERWICK',VW/2,34,'#ffd36b',24,'center');txt('a tale of the last spark',VW/2,64,'#c8b8e8',8,'center');
 const hasSave=!!loadGame();const opts=hasSave?['Continue','New Game']:['New Game'];opts.forEach((o,i)=>{txt((i===titleSel?'> ':'  ')+o,VW/2,180+i*16,i===titleSel?'#fff':'#8a7aa8',8,'center');});
 txt('Z / Enter to select',VW/2,VH-24,'#6a5a88',8,'center');}
function drawIntro(){ctx.fillStyle='#07050b';ctx.fillRect(0,0,VW,VH);const line=INTRO[introI];const ls=wrap(line,360,8);let shown=line.slice(0,Math.floor(introC)),n=0;ls.forEach((l,i)=>{txt(shown.slice(n,n+l.length),VW/2-180,110+i*14,'#e8dcff',8,'left');n+=l.length+1;});
 if(introC>=line.length&&(frame>>4)%2)txt('▼',VW/2,180,'#ffd36b',8,'center');}
function drawFinale(){const g=ctx;const t=endT;const sky=g.createLinearGradient(0,0,0,VH);const k=Math.min(1,t/300);sky.addColorStop(0,`rgb(${20+k*60},${12+k*40},${40+k*50})`);sky.addColorStop(1,`rgb(${60+k*180},${30+k*110},${50+k*40})`);g.fillStyle=sky;g.fillRect(0,0,VW,VH);
 g.fillStyle='#1a1228';g.beginPath();g.moveTo(200,VH);g.lineTo(215,110);g.lineTo(265,110);g.lineTo(280,VH);g.fill();g.fillRect(208,96,64,16);
 g.globalCompositeOperation='lighter';const r=40+Math.min(t,200)*.8;const rg=g.createRadialGradient(240,80,0,240,80,r);rg.addColorStop(0,'rgba(255,200,100,.7)');rg.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=rg;g.fillRect(0,0,VW,VH);
 g.fillStyle='rgba(255,140,50,.9)';g.beginPath();g.ellipse(240,80,10+Math.sin(t*.2)*2,20,0,0,7);g.fill();g.fillStyle='rgba(255,240,180,.9)';g.beginPath();g.ellipse(240,86,5,10,0,0,7);g.fill();g.globalCompositeOperation='source-over';
 const sx=-60+t*.5;g.fillStyle='#2a1a30';g.fillRect(sx,50,40,8);g.fillRect(sx+8,42,24,8);g.fillRect(sx+18,30,2,12);g.fillStyle='#e8d8b0';g.beginPath();g.moveTo(sx+20,30);g.lineTo(sx+34,40);g.lineTo(sx+20,40);g.fill();
 const lines=['The Beacon of Hallowmere burns again.','Gently now, resting at dawn and rising at dusk.','Far above, a sky-ship turns its prow toward home.'];
 lines.forEach((l,i)=>{const a=clamp((t-60-i*120)/60,0,1);ctx.globalAlpha=a;txt(l,VW/2,170+i*16,'#fff6e0',8,'center');});ctx.globalAlpha=1;}
function drawCredits(){ctx.fillStyle='#07050b';ctx.fillRect(0,0,VW,VH);txt('THE END',VW/2,60,'#ffd36b',16,'center');
 const m=Math.floor(S.time/3600),s=Math.floor(S.time/60)%60;txt(`Time  ${m}:${String(s).padStart(2,'0')}`,VW/2,110,'#e8dcff',8,'center');txt(`Ember Shards  ${S.shards.length}/6`,VW/2,126,'#e8dcff',8,'center');txt(`Times the flame guttered  ${S.deaths}`,VW/2,142,'#e8dcff',8,'center');
 if(S.shards.length<6)txt('Some embers still wait in hidden places...',VW/2,172,'#a898c8',8,'center');else txt('Every ember found. The Keeper is proud.',VW/2,172,'#ffd36b',8,'center');
 txt('EMBERWICK  -  made by Claude',VW/2,214,'#6a5a88',8,'center');if(endT>120&&(endT>>4)%2)txt('Press Z',VW/2,240,'#8a7aa8',8,'center');}
function draw(){ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;
 if(mode==='title'){drawTitle();drawFade();return;}if(mode==='intro'){drawIntro();return;}if(mode==='finale'){drawFinale();return;}if(mode==='credits'){drawCredits();return;}
 if(!cur)return;
 const sx=shakeA?rnd(-shakeA,shakeA):0,sy=shakeA?rnd(-shakeA,shakeA):0;const ox=Math.round(cam.x+sx),oy=Math.round(cam.y+sy);
 ctx.drawImage(bgCv,0,0);
 ctx.drawImage(roomCv,-ox,-oy);
 if(locked){ctx.fillStyle='#8a2a3a';for(let y=0;y<cur.H;y++)for(let x=0;x<cur.W;x++)if(tiles[y][x]==='G'){const X=x*TS-ox,Y=y*TS-oy;ctx.fillStyle='#3a1020';ctx.fillRect(X,Y,TS,TS);ctx.fillStyle='#ff4a6a';ctx.fillRect(X+3,Y,2,TS);ctx.fillRect(X+11,Y,2,TS);}}
 if(cur.id==='core_gate'&&S.frag<3){ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(216,144,255,${.2+.1*Math.sin(frame*.1)})`;ctx.fillRect(13*TS-ox,15*TS-oy-2,64,4);ctx.globalCompositeOperation='source-over';}
 drawEnts(ox,oy);drawPlayer(ox,oy);drawBullets(ox,oy);
 if(cur.fakes.length){let near=false;for(const[x,y]of cur.fakes)if(Math.abs(x*TS+8-P.x-5)<40&&Math.abs(y*TS+8-P.y-10)<32)near=true;ctx.globalAlpha=near?.35:1;ctx.drawImage(fakeCv,-ox,-oy);ctx.globalAlpha=1;}
 drawParts(ox,oy);drawLight(ox,oy);drawHUD();
 if(mode==='map')drawMap();
 if(mode==='pause'){ctx.fillStyle='rgba(6,4,12,.85)';ctx.fillRect(0,0,VW,VH);txt('PAUSED',VW/2,50,'#ffd36b',12,'center');
  const c=['Move: Arrows / WASD','Jump: Z / Space / K','Shoot: X / J  (hold Up to aim up)','Dash: C / Shift / L','Slam: Down in mid-air','Read: Up   Map: M / Tab   Sound: N','Drop through ledges: Down + Jump','','Esc: resume    X: save and quit to title'];c.forEach((l,i)=>txt(l,VW/2,84+i*14,'#d8cfe6',8,'center'));}
 if(dialog)drawDialog();
 drawFade();}
function drawFade(){if(fade>0){ctx.fillStyle=`rgba(0,0,0,${fade})`;ctx.fillRect(0,0,VW,VH);}}

