// Emberwick: Procedural parallax backgrounds per region
'use strict';
// ================= BACKGROUNDS =================
function renderBg(regName){bgRegion=regName;const reg=REG[regName];bgCv=document.createElement('canvas');bgCv.width=VW;bgCv.height=VH;const g=bgCv.getContext('2d');
 const gr=g.createLinearGradient(0,0,0,VH);gr.addColorStop(0,reg.bg);gr.addColorStop(1,reg.bg2);g.fillStyle=gr;g.fillRect(0,0,VW,VH);
 if(regName==='lantern'){for(let i=0;i<120;i++){g.fillStyle=`rgba(255,240,220,${hash(i,1,1)*.8})`;g.fillRect(Math.floor(hash(i,2,1)*VW),Math.floor(hash(i,3,1)*VH*.8),1,1);}
  g.fillStyle='#fff3d6';g.beginPath();g.arc(390,60,18,0,7);g.fill();g.fillStyle=reg.bg;g.beginPath();g.arc(398,55,16,0,7);g.fill();
  g.fillStyle='#241b3a';for(let i=0;i<8;i++){const x=i*70-20,h=60+hash(i,5,5)*80;g.fillRect(x,VH-h,40,h);g.fillRect(x+15,VH-h-20,10,20);}}
 if(regName==='rust'){g.strokeStyle='#2e1a12';g.lineWidth=6;for(let i=0;i<5;i++){const x=hash(i,1,2)*VW,y=hash(i,2,2)*VH,r=30+hash(i,3,2)*50;g.beginPath();g.arc(x,y,r,0,7);g.stroke();for(let k=0;k<10;k++){const a=k/10*6.283;g.fillStyle='#2e1a12';g.fillRect(x+Math.cos(a)*r-5,y+Math.sin(a)*r-5,10,10);}}
  g.fillStyle='#331d13';for(let i=0;i<6;i++){g.fillRect(hash(i,7,2)*VW,0,10,VH);g.fillRect(0,hash(i,8,2)*VH,VW,8);}}
 if(regName==='moss'){g.fillStyle='#0c1d15';for(let i=0;i<9;i++){const x=hash(i,1,3)*VW;g.fillRect(x,0,14+hash(i,2,3)*20,VH);}
  g.strokeStyle='#15301f';g.lineWidth=2;for(let i=0;i<30;i++){const x=hash(i,4,3)*VW;g.beginPath();g.moveTo(x,0);for(let y=0;y<hash(i,5,3)*200;y+=8)g.lineTo(x+Math.sin(y*.05+i)*6,y);g.stroke();}}
 if(regName==='archive'){g.fillStyle='#0f1f36';for(let i=0;i<7;i++){const x=i*72;g.fillRect(x,20,56,VH);for(let y=30;y<VH;y+=22){g.fillStyle='#14284a';g.fillRect(x,y+18,56,3);for(let b=0;b<12;b++){g.fillStyle=hash(i,y,b)<.5?'#1a3058':'#122442';g.fillRect(x+2+b*4.5,y+4+hash(b,y,i)*5,3,14);}g.fillStyle='#0f1f36';}}
  g.fillStyle='rgba(120,200,255,.05)';for(let i=0;i<5;i++)g.fillRect(hash(i,9,4)*VW,0,30,VH);}
 if(regName==='core'){for(let i=0;i<160;i++){g.fillStyle=`rgba(220,170,255,${hash(i,1,6)*.6})`;g.fillRect(Math.floor(hash(i,2,6)*VW),Math.floor(hash(i,3,6)*VH),1,1);}
  g.strokeStyle='rgba(170,100,255,.15)';g.lineWidth=2;for(let i=0;i<5;i++){g.beginPath();g.ellipse(240,136,60+i*45,20+i*15,.3,0,7);g.stroke();}}
}

