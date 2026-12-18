// Emberwick: All story text: intro, Oriel, inscriptions, bosses, abilities
'use strict';
// ================= TEXT =================
const INTRO=[
"Long ago, the Beacon of Hallowmere burned at the top of the world, guiding sky-ships home through the endless night.",
"Then the Hollow rose from below and swallowed the flame whole.",
"Its light was torn into three and dragged into the deep places of the tower.",
"In the cold brazier, a single spark remained.",
"Wake, little Wick. The night is long."];
const ORIEL={
 steps:["Ah... a spark still lives. I am Oriel, last Keeper of the Beacon. Or what remains of him.","Rest at these shrines, little one. They remember you, and will bring you back if you fall.","The flame was split three ways: east into the Rustworks, west into Mossdeep, and far below into the drowned Archive.","The thorns to the west are too wide for you yet. Go east."],
 r_furnace:["The Warden waits below. It was built to protect the Beacon. Now it protects only the dark.","It charges blindly. Let it strike the walls, then strike back while it reels."],
 m_roots:["Mossdeep. Once our gardens fed the whole lighthouse.","When the light went out, the roots grew hungry. They grasp at anything warm. Including you."],
 m_grove:["The Moth Mother nests beyond that wall.","She loved the Beacon more than any of us. She still circles the place where its light once fell."],
 a_atrium:["The Archive. Every ship the Beacon ever guided home has its name written here.","The Archivist has been reading in the dark for a hundred years. He will not want to be disturbed."],
 a_deep:["Wick... I must confess something before you go further.","The Hollow did not come from below. It came from me.","I kept the flame burning, night after night, never once letting it rest. Every light casts a shadow.","Mine grew hungry."],
 core_gate:["Bring the three flames together and the seal will open.","The Hollow waits beneath. It is only my shadow, little spark...","...but shadows forget they were ever anything else."],
};
const TABLETS={
 steps:"HALLOWMERE BEACON. 'Let no ship be lost while one flame remains.'",
 r_shaft:"Shift log, day 4,019: The Warden refuses all commands. It only repeats: PROTECT THE FLAME. PROTECT THE FLAME.",
 r_furnace:"Maintenance notice: the Warden unit stalls after any hard impact. Crews are advised to strike the plating while it recovers.",
 r_boiler:"Couriers were fitted with dash-cores so they could outrun the dark. Violet crystal resists all but the purest light.",
 m_gate:"Beyond the thornfield lies Mossdeep. Only an ember that moves like lightning may cross.",
 m_canopy:"Once the moths gathered here every night to bathe in the Beacon's glow. Now the canopy is cold.",
 m_roots:"Root-tender's note: these claws let you cling to stone. Leap from wall to wall to climb any narrow shaft.",
 m_grove:"Scratched into the bark: SHE STILL WAITS FOR THE LIGHT.",
 a_atrium:"Every ship. Every name. Every homecoming. Recorded.",
 a_deep:"Final entry of the Archivist: 'The Keeper asked me to record the night the flame never slept. I wrote: the light grows tired. He did not listen.'",
 well:"The well descends to the root of the Beacon, where the flame was first kindled, and where its shadow now sleeps.",
 core_gate:"THREE FLAMES. ONE SEAL. ONE SHADOW.",
};
const BOSSINFO={W:{name:'RUST WARDEN',sub:'Guardian Unbound',ab:'dash'},M:{name:'MOTHER MOTH',sub:'Who Circles the Lost Light',ab:'dj'},R:{name:'THE ARCHIVIST',sub:'Keeper of Every Name',ab:'prism'},Z:{name:'THE HOLLOW',sub:'Shadow of the Beacon',ab:null}};
const ABIL={
 dash:{name:'EMBER DASH',txt:'Press C or Shift to dash. You cannot be harmed while dashing.'},
 claws:{name:'ROOT CLAWS',txt:'Hold toward a wall to slide. Jump off walls, and leap wall to wall to climb narrow shafts.'},
 dj:{name:'MOTH WINGS',txt:'Press jump again in mid-air to double jump.'},
 pound:{name:'ANCHOR FALL',txt:'Press Down in mid-air to slam. Shatters heavy plated floors and stuns nearby foes.'},
 prism:{name:'PRISM FLAME',txt:'Your shots now pierce, hit twice as hard, and shatter violet crystal.'},
};
const PICKCH={'1':'dash','2':'claws','3':'dj','4':'pound','5':'prism'};

