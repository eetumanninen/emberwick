// Emberwick: Ending trigger, dialog, shrines, pickups and interactions
'use strict';
// ================= ENDING =================
function startEnding(){mode='ending';endT=0;S.done=true;saveGame();
 dialog={lines:[{who:'THE HOLLOW',t:'...I only wanted... it to keep burning...'},{who:'ORIEL',t:'I know. So did I. But even a beacon must rest, so that it can rise again.'},{who:'ORIEL',t:'Take it home, Wick. All of it. The light, and the shadow too.'}],i:0,c:0,onDone:()=>{mode='finale';endT=0;setMusic(6);}};}

// ================= INTERACT =================
function nearest(kind,r){for(const e of ents)if(e.kind===kind&&Math.abs(e.x+e.w/2-P.x-5)<r&&Math.abs(e.y+e.h-P.y-P.h)<24)return e;return null;}
function say(lines,who,onDone){dialog={lines:lines.map(t=>typeof t==='string'?{who,t}:t),i:0,c:0,onDone};}
function updateInteract(){if(P.dead)return;
 for(const e of ents){if(e.dead)continue;
  if(e.kind==='shrine'&&overlap(P,{x:e.x-4,y:e.y,w:e.w+8,h:e.h})){if(!e.touched){e.touched=true;S.shrine={room:cur.id,x:e.x+3,y:e.y+e.h-P.h};const healed=P.hp<S.maxhp;P.hp=S.maxhp;saveGame();sfx('save');burst(e.x+8,e.y+6,'#ffd36b',20,2,40,0,true);toast={t:0,txt:healed?'Rested. Progress saved.':'Progress saved.'};
    if(ORIEL[cur.id]&&!S.oriel[cur.id]){S.oriel[cur.id]=1;saveGame();say(ORIEL[cur.id],'ORIEL');}}}
  else if(e.kind==='shrine')e.touched=false;
  if(e.kind==='tablet'&&pressed.up&&Math.abs(e.x+6-P.x-5)<16&&Math.abs(e.y+14-P.y-P.h)<20&&TABLETS[cur.id]){say([TABLETS[cur.id]],'INSCRIPTION');pressed.up=false;}
  if(e.kind==='shard'&&overlap(P,e)){e.dead=true;S.shards.push(e.id);S.maxhp++;P.hp=S.maxhp;saveGame();sfx('big');burst(e.x+6,e.y+6,'#ff9ab0',30,3,40,0,true);say([`EMBER SHARD (${S.shards.length}/6). Your flame burns hotter: maximum health increased.`],'');}
  if(e.kind==='orb'&&overlap(P,e)){e.dead=true;if(P.hp<S.maxhp)P.hp++;sfx('heal');burst(e.x+4,e.y+4,'#ff9ab0',8,1.5,20,0,true);}
  if(e.kind==='ability'&&overlap(P,e)&&!e.fall){e.dead=true;S.abil[e.ab]=true;P.hp=S.maxhp;saveGame();sfx('big');shake(6);burst(e.x+7,e.y+7,'#ffd36b',50,4,60,0,true);
   const lines=[];if(e.frag)lines.push({who:'',t:`You reclaimed a Flame of the Beacon. (${S.frag}/3)`});lines.push({who:ABIL[e.ab].name,t:ABIL[e.ab].txt});
   if(e.frag&&S.frag===3)lines.push({who:'ORIEL',t:'All three flames burn within you now. Return to the Lantern Steps and descend the Beacon Well. The seal will answer you.'});
   say(lines);}
 }
 // gate hint
 if(cur.id==='core_gate'&&S.frag<3&&P.y>150&&Math.abs(P.x-232)<40&&!S._gh){S._gh=1;say([`The seal does not move. It hungers for three flames. You carry ${S.frag}.`],'');}
}

