// Emberwick: Tile queries, breaking and tile art
'use strict';
// ================= TILES =================
function tileAt(tx,ty){if(tx<0||ty<0||tx>=cur.W||ty>=cur.H)return '.';return tiles[ty][tx];}
function isSolid(ch){return ch==='#'||ch==='b'||ch==='m'||ch==='p'||ch==='X'||(ch==='G'&&locked);}
function solidish(x,y){if(x<0||y<0||x>=cur.W||y>=cur.H)return true;const c=tiles[y][x];return c==='#'||c==='?'||c==='b'||c==='m'||c==='p'||c==='X';}
function breakTile(tx,ty,silent){if(tileAt(tx,ty)==='.')return;tiles[ty][tx]='.';S.broken.push(cur.id+':'+tx+':'+ty);
 const reg=REG[cur.reg];for(let i=0;i<10;i++)parts.push({x:tx*TS+8,y:ty*TS+8,vx:rnd(-2.5,2.5),vy:rnd(-3,1),life:40,max:40,col:i%2?reg.hi:reg.solid,size:rnd(2,4),grav:.2});
 redrawAround(tx,ty);if(!silent)sfx('break');}
function redrawAround(tx,ty){for(let y=ty-1;y<=ty+1;y++)for(let x=tx-1;x<=tx+1;x++){if(x<0||y<0||x>=cur.W||y>=cur.H)continue;roomG.clearRect(x*TS,y*TS,TS,TS);drawTile(roomG,tiles[y][x],x,y);}}
function drawTile(g,ch,x,y){const reg=REG[cur.reg];const px=x*TS,py=y*TS;
 if(ch==='#'){g.fillStyle=reg.solid;g.fillRect(px,py,TS,TS);
  for(let i=0;i<6;i++){const h=hash(x,y,i);const qx=Math.floor(hash(x,y,i+10)*14),qy=Math.floor(hash(x,y,i+20)*14);g.fillStyle=h<.5?reg.dk:reg.hi;g.globalAlpha=.25;g.fillRect(px+qx,py+qy,2,2);}
  g.globalAlpha=1;
  if(cur.reg==='lantern'||cur.reg==='archive'){g.fillStyle=reg.dk;g.globalAlpha=.5;g.fillRect(px,py+((x+y)%2?7:15),TS,1);g.fillRect(px+(y%2?4:12),py,1,TS);g.globalAlpha=1;}
  if(cur.reg==='rust'&&hash(x,y,5)<.25){g.fillStyle=reg.hi;g.globalAlpha=.6;g.fillRect(px+4,py+4,2,2);g.fillRect(px+11,py+11,2,2);g.globalAlpha=1;}
  if(!solidish(x,y-1)){g.fillStyle=reg.hi;g.fillRect(px,py,TS,2);
   if(cur.reg==='moss'){g.fillStyle='#9be36a';for(let i=0;i<4;i++){const q=Math.floor(hash(x,y,i+40)*15);g.fillRect(px+q,py-1-Math.floor(hash(x,y,i+50)*3),1,3);}g.fillStyle='#3f8a3a';for(let i=0;i<3;i++){const q=Math.floor(hash(x,y,i+60)*15);g.fillRect(px+q,py+2,1,2+Math.floor(hash(x,y,i)*4));}}
   if(cur.reg==='core'){g.fillStyle='#e2b8ff';g.fillRect(px+Math.floor(hash(x,y,3)*14),py,2,1);}}
  if(!solidish(x,y+1)){g.fillStyle=reg.dk;g.fillRect(px,py+TS-3,TS,3);
   if(cur.reg==='moss'&&hash(x,y,8)<.5){g.fillStyle='#3f8a3a';const q=Math.floor(hash(x,y,9)*14);g.fillRect(px+q,py+TS,1,3+Math.floor(hash(x,y,11)*8));}}
  if(!solidish(x-1,y)){g.fillStyle=reg.hi;g.globalAlpha=.5;g.fillRect(px,py,1,TS);g.globalAlpha=1;}
  if(!solidish(x+1,y)){g.fillStyle=reg.dk;g.fillRect(px+TS-2,py,2,TS);}
 }else if(ch==='='){g.fillStyle=reg.dk;g.fillRect(px,py,TS,5);g.fillStyle=reg.hi;g.fillRect(px,py,TS,2);g.fillStyle=reg.solid;g.fillRect(px+2,py+5,2,3);g.fillRect(px+12,py+5,2,3);}
 else if(ch==='^'){g.fillStyle=reg.dk;g.fillRect(px,py+13,TS,3);for(let i=0;i<4;i++){g.fillStyle='#d8cfe6';g.beginPath();g.moveTo(px+i*4,py+14);g.lineTo(px+i*4+2,py+5);g.lineTo(px+i*4+4,py+14);g.fill();g.fillStyle=reg.acc;g.fillRect(px+i*4+1,py+6,1,2);}}
 else if(ch==='b'){g.fillStyle=reg.solid;g.fillRect(px,py,TS,TS);g.fillStyle=reg.hi;g.fillRect(px+1,py+1,TS-2,1);g.strokeStyle='#0b0710';g.lineWidth=1;g.beginPath();g.moveTo(px+3,py+2);g.lineTo(px+7,py+7);g.lineTo(px+5,py+12);g.moveTo(px+7,py+7);g.lineTo(px+13,py+9);g.lineTo(px+12,py+14);g.stroke();}
 else if(ch==='m'){g.fillStyle='#2a1446';g.fillRect(px,py,TS,TS);g.fillStyle='#7a3fd0';g.beginPath();g.moveTo(px+8,py+1);g.lineTo(px+14,py+8);g.lineTo(px+8,py+15);g.lineTo(px+2,py+8);g.fill();g.fillStyle='#d9b8ff';g.fillRect(px+6,py+4,2,5);g.fillRect(px+8,py+3,1,2);}
 else if(ch==='p'){g.fillStyle='#4a5466';g.fillRect(px,py,TS,TS);g.fillStyle='#7c879c';g.fillRect(px,py,TS,2);g.fillStyle='#2a303c';g.fillRect(px,py+TS-2,TS,2);g.fillStyle='#ffcc55';g.fillRect(px+7,py+4,2,5);g.fillRect(px+5,py+8,6,2);g.fillRect(px+6,py+10,4,1);g.fillStyle='#9aa6bb';g.fillRect(px+2,py+3,1,1);g.fillRect(px+13,py+3,1,1);g.fillRect(px+2,py+12,1,1);g.fillRect(px+13,py+12,1,1);}
 else if(ch==='X'){g.fillStyle='#1f1030';g.fillRect(px,py,TS,TS);g.fillStyle='#d890ff';g.fillRect(px+3,py+6,10,1);g.fillRect(px+7,py+2,2,12);g.fillStyle='#5a2d8a';g.fillRect(px,py,TS,1);}
}
function renderRoom(){roomCv=document.createElement('canvas');roomCv.width=cur.W*TS;roomCv.height=cur.H*TS;roomG=roomCv.getContext('2d');
 fakeCv=document.createElement('canvas');fakeCv.width=cur.W*TS;fakeCv.height=cur.H*TS;fakeG=fakeCv.getContext('2d');
 for(let y=0;y<cur.H;y++)for(let x=0;x<cur.W;x++){const c=tiles[y][x];if(c==='?')drawTile(fakeG,'#',x,y);else drawTile(roomG,c,x,y);}
 cur.fakes=[];for(let y=0;y<cur.H;y++)for(let x=0;x<cur.W;x++)if(tiles[y][x]==='?')cur.fakes.push([x,y]);}

