// Emberwick: Title screen and intro sequence
'use strict';
// ================= TITLE / INTRO =================
let titleSel=0,introI=0,introC=0;
function updateTitle(){const hasSave=!!loadGame();const opts=hasSave?['Continue','New Game']:['New Game'];
 if(pressed.up||pressed.down){titleSel=(titleSel+1)%opts.length;sfx('blip');}if(titleSel>=opts.length)titleSel=0;
 if(pressed.jump||pressed.start){initAudio();const o=opts[titleSel];sfx('save');
  if(o==='Continue'){S=loadGame();mode='play';P.hp=S.maxhp;const sh=S.shrine||{room:'beacon',x:64,y:170};enterRoom(roomById[sh.room],sh.x,sh.y);fade=1;fadeDir=-1;}
  else{S=newState();mode='intro';introI=0;introC=0;setMusic(0);}}
 if(frame%600===1)setMusic(0);}
function updateIntro(){const line=INTRO[introI];if(introC<line.length){introC+=.8;if(pressed.jump||pressed.start||pressed.shoot)introC=line.length;}
 else if(pressed.jump||pressed.start||pressed.shoot){introI++;introC=0;if(introI>=INTRO.length){mode='play';P.hp=S.maxhp;const r=roomById.beacon;const st=r.ents.find(e=>e.ch==='@');S.shrine={room:'beacon',x:st.x*TS+3,y:(st.y+1)*TS-20};enterRoom(r,st.x*TS+3,(st.y+1)*TS-20);fade=1;fadeDir=-1;
  setTimeout(()=>{if(mode==='play'&&!dialog)say(['Arrows or WASD to move. Z or Space to jump. X to shoot (hold Up to aim up).','Press Up to read inscriptions. M for the map. N toggles sound. Esc pauses.'],'');},600);}}}

