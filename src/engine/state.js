// Emberwick: Save data and shared runtime state
'use strict';
// ================= STATE =================
let S;
function newState(){return{room:'beacon',x:0,y:0,abil:{},frag:0,maxhp:5,shards:[],bosses:{},broken:[],visited:{},shrine:null,oriel:{},deaths:0,time:0,read:{},done:false};}
function saveGame(){store.set('ew_save',JSON.stringify(S));}
function loadGame(){try{const s=JSON.parse(store.get('ew_save'));if(s&&s.room)return Object.assign(newState(),s);}catch(e){}return null;}

let mode='title',cur=null,tiles=null,ents=[],bullets=[],parts=[],locked=false,boss=null,frame=0,freeze=0,shakeA=0;
let cam={x:0,y:0},dialog=null,banner=null,toast=null,fade=0,fadeDir=0,fadeCb=null,lastSafe={x:0,y:0},deathT=0,endT=0;
const P={x:0,y:0,w:10,h:20,vx:0,vy:0,face:1,onGround:false,coyote:0,jbuf:0,jumping:false,lock:0,dashT:0,dashCD:0,canDash:true,djUsed:false,wall:0,inv:0,hp:5,shootCD:0,pound:false,dropT:0,dead:false,anim:0,squash:0};
let roomCv,roomG,fakeCv,fakeG,bgCv,bgRegion=null;
const lightCv=document.createElement('canvas');lightCv.width=VW;lightCv.height=VH;const lg=lightCv.getContext('2d');

