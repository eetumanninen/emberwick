// Emberwick: Boss AI: Rust Warden, Mother Moth, Archivist, the Hollow
'use strict';
// ================= BOSSES =================
function bossDefeated(b){sfx('boom');sfx('roar');shake(14);S.bosses[b.type]=true;locked=false;
 for(let i=0;i<5;i++)setTimeout(()=>{burst(b.x+rnd(0,b.w),b.y+rnd(0,b.h),REG[cur.reg].acc,24,4,50,0,true);sfx('boom');},i*150);
 bullets=bullets.filter(q=>q.friendly);ents=ents.filter(e=>e.kind!=='enemy');
 if(b.type==='Z'){setTimeout(()=>startEnding(),1400);setMusic(-1);return;}
 S.frag++;ents.push({kind:'ability',ab:BOSSINFO[b.type].ab,frag:true,x:clamp(b.x+b.w/2-7,40,cur.W*TS-60),y:Math.min(b.y+b.h/2,cur.H*TS-64),w:14,h:14,fall:true,vy:0});
 setMusic(REG[cur.reg].music);}
function updateBoss(b){if(b.flash>0)b.flash--;
 if(b.intro>0){b.intro--;if(b.intro===60){locked=true;sfx('roar');shake(10);const bi=BOSSINFO[b.type];banner={t:0,title:bi.name,sub:bi.sub,boss:true};}return;}
 const cx=b.x+b.w/2,cy=b.y+b.h/2,dx=P.x+5-cx;const p2=b.hp<b.max/2;b.t--;
 if(b.type==='W'){b.vy+=.5;
  if(b.st==='idle'){b.vx*=.8;b.face=Math.sign(dx)||1;if(b.t<=0){const r=Math.random();if(r<.45){b.st='tele';b.t=p2?28:40;sfx('tele');}else if(r<.78){b.st='leap';b.vy=-8.5;b.vx=clamp(dx/42,-4.5,4.5);b.air=true;}else{b.st='spray';b.t=50;b.n=0;}}}
  else if(b.st==='tele'){b.vx=0;if(b.t<=0){b.st='charge';}}
  else if(b.st==='charge'){b.vx=b.face*(p2?6.5:5.4);if(frame%3===0)burst(cx-b.face*20,b.y+b.h,'#ff7a2f',2,1,15);}
  else if(b.st==='stun'){b.vx=0;if(b.t<=0){b.st='idle';b.t=p2?25:45;}}
  else if(b.st==='spray'){b.vx=0;if(b.t%12===0&&b.n<(p2?5:3)){b.n++;eShoot(cx,b.y+6,Math.sign(dx)*rnd(1.5,3.2),-5,{grav:.18,col:'#ff9a3c'});sfx('enemyShot');}if(b.t<=0){b.st='idle';b.t=50;}}
  if(moveX(b,b.vx)&&b.st==='charge'){b.st='stun';b.t=p2?75:100;shake(12);sfx('boom');for(let i=0;i<(p2?6:4);i++)eShoot(rnd(30,440),18,0,rnd(2,3.2),{grav:.1,col:'#c0703a',r:5});}
  const r=moveY(b,b.vy,false);if(r===1){b.vy=0;if(b.st==='leap'&&b.air){b.air=false;shake(9);sfx('boom');b.st='idle';b.t=p2?35:55;for(const d of[-1,1])eShoot(cx,b.y+b.h-8,d*3.3,0,{wave:true,r:7,col:'#ffb347',life:160});}}
 }
 if(b.type==='M'){b.a+=p2?.02:.013;const tx=240+Math.cos(b.a)*160-b.w/2,ty=62+Math.sin(b.a*2)*34-b.h/2;
  if(b.st==='float'){b.x+=(tx-b.x)*.05;b.y+=(ty-b.y)*.05;if(b.t<=0){const r=Math.random();if(p2&&b.adds<2&&r<.2){b.st='summon';b.t=40;}else if(r<.55){b.st='spore';b.t=60;b.n=0;}else{b.st='dtele';b.t=36;sfx('tele');}}}
  else if(b.st==='spore'){b.x+=(tx-b.x)*.03;b.y+=(ty-b.y)*.03;if(b.t%15===0&&b.n<(p2?4:3)){b.n++;const base=Math.atan2(P.y+10-cy,P.x+5-cx);for(let i=-2;i<=2;i++){const a=base+i*.28;eShoot(cx,cy,Math.cos(a)*2.2,Math.sin(a)*2.2,{col:'#c2ff7a'});}sfx('enemyShot');}if(b.t<=0){b.st='float';b.t=p2?50:80;}}
  else if(b.st==='dtele'){if(b.t<=0){b.st='dive';const[vx,vy]=aimAt(cx,cy,p2?6.5:5.5);b.vx=vx;b.vy=vy;b.t=60;}}
  else if(b.st==='dive'){b.x+=b.vx;b.y+=b.vy;if(b.y+b.h>cur.H*TS-34||b.x<18||b.x+b.w>cur.W*TS-18||b.t<=0){b.y=Math.min(b.y,cur.H*TS-34-b.h);b.x=clamp(b.x,18,cur.W*TS-18-b.w);shake(6);b.st='float';b.t=70;for(let i=0;i<8;i++){const a=i/8*6.283;eShoot(cx,cy,Math.cos(a)*2,Math.sin(a)*2,{col:'#c2ff7a'});}}}
  else if(b.st==='summon'){if(b.t===20){for(const s of[-1,1]){ents.push({kind:'enemy',type:'f',x:cx+s*30,y:cy,w:12,h:10,hp:2,max:2,vx:0,vy:0,face:1,t:0,flash:0,ox:cx,oy:cy});}b.adds+=1;sfx('tele');}if(b.t<=0){b.st='float';b.t=60;}}
  if(frame%3===0)parts.push({x:cx+rnd(-20,20),y:cy+rnd(-5,10),vx:rnd(-.3,.3),vy:rnd(.2,.8),life:40,max:40,col:'#e8ffb0',size:1.5,glow:true});
  b.face=Math.sign(dx)||1;}
 if(b.type==='R'){const pts=[[60,180],[420,180],[110,70],[370,70],[240,120]];
  if(b.st==='appear'){b.alpha=Math.min(1,b.alpha+.04);if(b.t<=0){b.st='attack';b.n=0;const r=Math.random();b.atk=r<.38?'ring':r<.7?'pages':'rain';b.t=b.atk==='rain'?90:70;}}
  else if(b.st==='attack'){b.face=Math.sign(dx)||1;
   if(b.atk==='ring'&&b.t%(p2?20:30)===0){const off=frame*.1;const n=p2?16:12;for(let i=0;i<n;i++){const a=i/n*6.283+off;eShoot(cx,cy,Math.cos(a)*1.8,Math.sin(a)*1.8,{col:'#7ad8ff'});}sfx('enemyShot');}
   if(b.atk==='pages'&&b.t%22===0&&b.n<(p2?4:3)){b.n++;eShoot(cx,cy-10,rnd(-2,2),-2,{home:150,col:'#fff6d8',page:true,r:5,life:260});sfx('enemyShot');}
   if(b.atk==='rain'&&b.t===80){b.marks=[];for(let i=0;i<(p2?9:7);i++)b.marks.push(rnd(24,456));}
   if(b.atk==='rain'&&b.t===40&&b.marks){for(const x of b.marks)eShoot(x,20,0,4.6,{col:'#72aee8',r:5,book:true});sfx('enemyShot');b.marks=null;}
   if(b.t<=0){b.st='vanish';b.t=24;}}
  else if(b.st==='vanish'){b.alpha=Math.max(0,b.alpha-.06);if(b.t<=0){let p;do{p=pts[Math.random()*pts.length|0];}while(Math.abs(p[0]-cx)<5&&Math.abs(p[1]-cy)<5);b.x=p[0]-b.w/2;b.y=p[1]-b.h/2;b.st='appear';b.t=p2?20:32;sfx('tele');}}
  if(frame%4===0&&b.alpha>.3)parts.push({x:cx+rnd(-12,12),y:b.y+b.h,vx:0,vy:-.5,life:30,max:30,col:'#7ad8ff',size:1.5,glow:true});}
 if(b.type==='Z'){b.a+=.02;const ph=b.hp>120?1:b.hp>60?2:3;
  if(ph!==b.ph){if(b.ph){shake(14);sfx('roar');bullets=bullets.filter(q=>q.friendly);b.beam=null;b.st='idle';b.t=80;b.shield=false;for(const e of ents)if(e.type==='q'||e.type==='a')e.dead=true;
    banner={t:40,title:ph===2?'THE HOLLOW STIRS':'ECLIPSE',sub:ph===2?'The dark rises to drown the light':'It remembers everything it swallowed',boss:true};}b.ph=ph;b.ci=0;}
  const stun=b.st==='stun';
  const tyy=stun?150:(ph===3?74:60)+Math.sin(b.a)*10;b.y+=(tyy-b.y)*.06;
  if(!stun){const txx=240-28+Math.sin(b.a*.6)*(ph===1?80:ph===2?120:150);b.x+=(txx-b.x)*.08;}
  b.shield=b.st==='veil'||b.st==='tether';
  const CYC=[null,['burst','spiral','beam','veil'],['tether','burst','tide','beam','veil','spiral'],['quad','tide','tether','burst','veil','erupt','spiral']];
  if(b.st==='idle'&&b.t<=0){const seq=CYC[ph];b.st=seq[b.ci%seq.length];b.ci++;b.n=0;b.vt=0;
   b.t={burst:84,spiral:ph===1?110:150,beam:200,quad:250,veil:99999,tether:99999,tide:330,erupt:110}[b.st];
   if(b.st==='beam'||b.st==='quad'){const left=P.x+5<cx;b.beam={a:b.st==='quad'?rnd(0,1.5):(left?.15:Math.PI-.15),dir:left?1:-1,on:false,n:b.st==='quad'?4:2,warm:b.st==='quad'?70:50,total:b.t};sfx('tele');}
   if(b.st==='veil'){const n=ph+2;for(let i=0;i<n;i++)ents.push({kind:'enemy',type:'q',x:cx,y:cy,w:12,h:12,hp:ph===3?3:2,max:3,vx:0,vy:0,face:1,t:0,flash:0,ang:i/n*6.283,host:b,prismOnly:true});sfx('tele');
    if(!b.hv){b.hv=1;banner={t:40,title:'THE VEIL',sub:'Only prism light can shatter its crystals'};}}
   if(b.st==='tether'){const n=ph===3?4:3;for(let i=0;i<n;i++){const x=48+(384/(n-1))*i+rnd(-16,16);ents.push({kind:'enemy',type:'a',x:x-8,y:cy,w:16,h:16,hp:3,max:3,vx:0,vy:rnd(-3,-1),face:1,t:0,flash:0,host:b,poundOnly:true,harmless:true});}sfx('boom');shake(6);
    if(!b.ht){b.ht=1;banner={t:40,title:'SHADOW ANCHORS',sub:'Bullets cannot break them. Slam down on them.'};}}
   if(b.st==='tide'){sfx('tele');if(!b.hd){b.hd=1;banner={t:40,title:'THE TIDE',sub:'Get off the floor: walls, ledges, wings'};}}
   if(b.st==='erupt'){b.side=P.x<240?0:1;sfx('tele');}}
  if(b.st==='burst'&&b.t%24===0&&b.t<84){const base=Math.atan2(P.y+10-cy,P.x+5-cx);const k=ph===3?3:2;for(let i=-k;i<=k;i++)eShoot(cx,cy,Math.cos(base+i*.2)*3.1,Math.sin(base+i*.2)*3.1,{col:'#ff8ad8'});sfx('enemyShot');}
  if(b.st==='spiral'&&b.t%(ph===1?6:5)===0){const a=b.t*.19;const arms=ph===1?2:3;for(let k=0;k<arms;k++){const q=a+k*6.283/arms;eShoot(cx,cy,Math.cos(q)*2,Math.sin(q)*2,{col:'#d890ff'});}if(b.t%12===0)sfx('enemyShot');}
  if(b.beam){const bm=b.beam;if(bm.total-b.t>=bm.warm){if(!bm.on)sfx('roar');bm.on=true;bm.a+=bm.dir*(bm.n===4?.012:.0115);if(frame%6===0)shake(2);}
   if(bm.on&&!P.dead&&P.dashT===0){for(let k=0;k<bm.n;k++){const a=bm.a+k*6.283/bm.n;const qx=P.x+5-cx,qy=P.y+10-cy;const along=qx*Math.cos(a)+qy*Math.sin(a);const perp=Math.abs(-qx*Math.sin(a)+qy*Math.cos(a));if(along>0&&perp<7)hurtPlayer(1,cx);}}
   if(b.t<=0||!(b.st==='beam'||b.st==='quad'))b.beam=null;}
  if(b.st==='veil'){b.vt++;if(b.vt%(ph===3?32:45)===0){const[vx,vy]=aimAt(cx,cy,2.5);eShoot(cx,cy,vx,vy,{col:'#ff8ad8'});sfx('enemyShot');}
   if(b.vt%400===0){for(const e of ents)if(e.type==='q'&&!e.dead)for(let i=0;i<8;i++){const q=i/8*6.283;eShoot(e.x+6,e.y+6,Math.cos(q)*1.8,Math.sin(q)*1.8,{col:'#b98aff'});}sfx('boom');}
   if(ents.filter(e=>e.type==='q'&&!e.dead).length===0){b.st='stun';b.t=160;sfx('boom');shake(10);burst(cx,cy,'#d890ff',40,4,50,0,true);}}
  if(b.st==='tether'){b.vt++;if(b.vt%55===0){eShoot(cx,cy,rnd(-1.5,1.5),1,{home:130,col:'#a86cff',r:5,life:240});sfx('enemyShot');}
   if(ph===3&&b.vt%9===0){const q=b.vt*.15;eShoot(cx,cy,Math.cos(q)*1.6,Math.sin(q)*1.6,{col:'#d890ff'});}
   if(ents.filter(e=>e.type==='a'&&!e.dead).length===0){b.st='stun';b.t=160;sfx('boom');shake(10);burst(cx,cy,'#d890ff',40,4,50,0,true);}}
  if(b.st==='tide'){const tt=330-b.t;b.tideOn=tt>=90&&tt<310;
   if(tt<90&&frame%2===0)parts.push({x:rnd(16,464),y:cur.H*TS-32,vx:0,vy:rnd(-1.5,-.5),life:25,max:25,col:'#a86cff',size:2,glow:true});
   if(b.tideOn&&!P.dead&&P.y+P.h>=cur.H*TS-32-3)hurtPlayer(1,P.x+5+(Math.random()<.5?-1:1));
   if(b.tideOn&&b.t%(ph===3?40:60)===0){const[vx,vy]=aimAt(cx,cy,2.6);eShoot(cx,cy,vx,vy,{col:'#ff8ad8'});sfx('enemyShot');}
   if(b.tideOn&&ph===3&&b.t%7===0){const q=b.t*.17;eShoot(cx,cy,Math.cos(q)*1.7,Math.sin(q)*1.7,{col:'#d890ff'});}}
  else b.tideOn=false;
  if(b.st==='erupt'){if(b.t===50){shake(8);sfx('boom');}if(b.t<50&&b.t>10&&!P.dead){const zx0=b.side?240:16,zx1=b.side?464:240;if(P.x+5>zx0&&P.x+5<zx1&&P.y+P.h>cur.H*TS-32-28)hurtPlayer(1,240);if(frame%2===0)parts.push({x:rnd(zx0,zx1),y:cur.H*TS-32,vx:0,vy:rnd(-4,-2),life:20,max:20,col:'#d890ff',size:3,glow:true});}
   if(b.t%20===0){const base=Math.atan2(P.y+10-cy,P.x+5-cx);eShoot(cx,cy,Math.cos(base)*3.4,Math.sin(base)*3.4,{col:'#ff8ad8'});}}
  if(stun&&frame%4===0)parts.push({x:cx+rnd(-20,20),y:b.y-4,vx:0,vy:-.6,life:20,max:20,col:'#ffd36b',size:2,glow:true});
  if(b.st!=='idle'&&b.st!=='veil'&&b.st!=='tether'&&b.t<=0){b.st='idle';b.t=ph===1?50:ph===2?38:26;}
  if(frame%2===0)parts.push({x:cx+rnd(-30,30),y:cy+rnd(-30,30),vx:0,vy:-.4,life:30,max:30,col:'#4a1a6a',size:3});}
 if(!P.dead&&overlap(b,P)&&!(b.type==='R'&&b.alpha<.5)&&!(b.type==='Z'&&b.st==='stun'))hurtPlayer(1,cx);
}

