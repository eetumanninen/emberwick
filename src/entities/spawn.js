// Emberwick: Room loading and entity spawning
'use strict';
// ================= ENTITIES =================
const EDEF={c:{w:14,h:10,hp:3},h:{w:14,h:12,hp:3},f:{w:12,h:10,hp:2},t:{w:14,h:12,hp:4},k:{w:14,h:20,hp:7}};
function spawnFromMap(e){const bx=e.x*TS+8,by=(e.y+1)*TS;const id=cur.id+':'+e.x+','+e.y;
 switch(e.ch){
 case 'c':case 'h':case 'f':case 't':case 'k':{const d=EDEF[e.ch];ents.push({kind:'enemy',type:e.ch,x:bx-d.w/2,y:by-d.h,w:d.w,h:d.h,hp:d.hp,max:d.hp,vx:0,vy:0,face:-1,t:Math.random()*100|0,flash:0,ox:bx,oy:by-d.h-8,onGround:false});break;}
 case 'S':ents.push({kind:'shrine',x:bx-8,y:by-24,w:16,h:24});break;
 case 'n':ents.push({kind:'tablet',x:bx-6,y:by-14,w:12,h:14});break;
 case 'Y':ents.push({kind:'brazier',x:bx-12,y:by-14,w:24,h:14});break;
 case 'H':if(!S.shards.includes(id))ents.push({kind:'shard',id,x:bx-6,y:by-14,w:12,h:12});break;
 case '2':case '4':{const ab=PICKCH[e.ch];if(!S.abil[ab])ents.push({kind:'ability',ab,x:bx-7,y:by-20,w:14,h:14});break;}
 case 'W':case 'M':case 'R':case 'Z':if(e.ch==='Z'||!S.bosses[e.ch])spawnBoss(e.ch,bx,by);break;
 }}
function enterRoom(room,px,py,how){cur=room;S.visited[room.id]=1;S.room=room.id;
 tiles=room.t.map(r=>r.slice());
 for(const k of S.broken){const a=k.split(':');if(a[0]===room.id)tiles[+a[2]][+a[1]]='.';}
 if(S.frag>=3)for(const r of tiles)for(let i=0;i<r.length;i++)if(r[i]==='X')r[i]='.';
 ents=[];bullets=[];parts=[];boss=null;locked=false;
 for(const e of room.ents)spawnFromMap(e);
 renderRoom();if(bgRegion!==room.reg)renderBg(room.reg);
 const prevReg=cur._lastReg;
 if(!S['seen_'+room.reg]){S['seen_'+room.reg]=1;banner={t:0,title:REG[room.reg].name,sub:room.name};}
 P.x=px;P.y=py;lastSafe={x:px,y:py};
 cam.x=clamp(P.x+P.w/2-VW/2,0,cur.W*TS-VW);cam.y=clamp(P.y+P.h/2-VH/2,0,cur.H*TS-VH);
 if(boss){boss.intro=90;setMusic(5);}else setMusic(REG[room.reg].music);
}
function spawnBoss(ch,bx,by){
 if(ch==='W')boss={kind:'boss',type:'W',x:bx-22,y:by-34,w:44,h:34,hp:34,max:34,vx:0,vy:0,face:-1,st:'idle',t:70,flash:0};
 if(ch==='M')boss={kind:'boss',type:'M',x:bx-20,y:by-30,w:40,h:28,hp:44,max:44,vx:0,vy:0,face:-1,st:'float',t:90,a:0,flash:0,adds:0};
 if(ch==='R')boss={kind:'boss',type:'R',x:bx-14,y:by-40,w:28,h:38,hp:54,max:54,vx:0,vy:0,face:-1,st:'appear',t:40,alpha:0,flash:0,n:0};
 if(ch==='Z')boss={kind:'boss',type:'Z',x:240-28,y:70,w:56,h:56,hp:180,max:180,ph:0,ci:0,vt:0,vx:0,vy:0,face:-1,st:'idle',t:90,a:0,flash:0,beam:null,n:0};
 ents.push(boss);}

