/**
 * Personal quests v6 (Sprint S8). Dialogue and battle text by Opus 5.5. No DOM. Design doc §4.3.
 * Every quest unlocks after act2EzylrybRescued and appears under "Personal Quests" in the objectives list.
 * Exception: Otulissa's quest can only be started before the Siege horn (it needs Strix Struma alive).
 * Scenes use the usual {speaker, line, mood?, choices?, onShow?} shape. Flags go in storyFlags.personalQuests[owl]
 * ('offered' | 'active' | 'done'). Rewards set storyFlags.secretItems[itemId]=true (see promotions-v6.mjs).
 * Canon guard-rails: no reunions with lost families (the books never give Gylfie or Primrose one);
 * no magic; only Pure Ones wear masks; Strix Struma is alive only before the Siege.
 */

export const QUEST_ORDER = ['digger','gylfie','otulissa','primrose','eglantine','soren'];

export const QUESTS = {

 // ───────────────────────── Digger (already authored; wire it) ─────────────────────────
 digger:{
  id:'digger',title:'The Fleck-Cache of Ancient Kuneer',battleId:'diggerFleckCache',
  reward:{secretItem:'burrow_flint_idol'},
  offer:[
   {speaker:'digger',line:'Soren. There’s something under the old burrows in Kuneer I never told you about. A cache. Older than my family, older than anyone’s.'},
   {speaker:'digger',line:'When the flecks started turning up everywhere, I started wondering who else knew it was there. I’d like to look. I’d like you to come.'}
  ],
  done:[
   {speaker:'digger',line:'An idol of burrow-flint. Someone carved it when Kuneer was young, and set it where only a digger would find it.'},
   {speaker:'digger',line:'I think they were telling us the ground keeps faith with whoever keeps faith with it. I’ll keep this close.'}
  ]
 },

 // ───────────────────────── Gylfie ─────────────────────────
 gylfie:{
  id:'gylfie',title:'The Saguaro Hollow',
  exploreZone:'saguaroHollow',battleId:'questSaguaroRaid',
  reward:{secretItem:'saguaro_star_chart'},
  offer:[
   {speaker:'gylfie',line:'Soren, a traveller at the Tree says raiders have been knocking holes in the saguaros at the edge of Kuneer. Looking for nests.'},
   {speaker:'gylfie',line:'One of those saguaros was mine. I don’t know who lives there now. I just know I can’t let them do to some other owlet what St. Aegolius did to me.'}
  ],
  arrive:[
   {speaker:'gylfie',mood:'worried',line:'There. The tall one with three arms. I used to count the stars through the top hole until I fell asleep.'},
   {speaker:'soren',line:'Do you want to go in alone first?'},
   {speaker:'gylfie',line:'...Yes. Just for a moment.'}
  ],
  hollow:[
   {speaker:'gylfie',line:'Empty. Somebody else’s down in the corner—a new family, I think. They must have fled when the raiders came.'},
   {speaker:'gylfie',line:'And this. Scratched into the wall: the Little Raccoon, the Golden Talons, every star I could see from here. I drew it when I was barely fledged.'},
   {speaker:'gylfie',mood:'determined',line:'I’m taking it with me. And then we’re making sure that new family has something to come home to.'}
  ],
  battleIntro:[
   {speaker:'digger',line:'Six of them, and a pair of crows working the high arms. They’re chipping holes the size of an elf owl.'},
   {speaker:'gylfie',mood:'determined',line:'Then they’ll find one. Soren, keep the crows off the saguaro. I’ll show these scouts what small means.'}
  ],
  done:[
   {speaker:'gylfie',line:'They won’t come back. Not to this grove.'},
   {speaker:'twilight',line:'A small owl defending a small hollow against a large crowd. There is a ballad in that, Gylfie.'},
   {speaker:'gylfie',mood:'joyful',line:'Write it, then. But make me taller.'}
  ],
  battleText:{kicker:'GYLFIE’S QUEST · THE SAGUARO HOLLOW',title:'Raiders in the Saguaros',objective:'Drive off the raiders before they break into the saguaro.',
   endWin:{kicker:'THE GROVE IS SAFE',title:'A hollow to come home to',copy:'The raiders scattered into the dunes. Gylfie carried home a star-chart she drew before she could fly.'},
   endLose:{kicker:'THE RAIDERS HOLD THE GROVE',title:'Fall back to the dunes',copy:'Keep the Rock-Dropper crows busy and use the cacti for cover; the raiders hit hard but break quickly.'}}
 },

 // ───────────────────────── Otulissa (before the Siege only) ─────────────────────────
 otulissa:{
  id:'otulissa',title:'Strix Struma’s Lesson',battleId:'questStrixLesson',
  availableWhen:'act2EzylrybRescued && !ch6Started',
  reward:{secretItem:'strix_struma_quill'},
  missedLine:[{speaker:'otulissa',line:'She said she would teach me the fleck-storm when the Tree was quiet again. The Tree never got quiet.'}],
  offer:[
   {speaker:'otulissa',line:'Soren. Strix Struma has agreed to test me in a fleck-storm. A real one, in the old stores, with the braziers lit.'},
   {speaker:'otulissa',line:'She asked for Gylfie and for you. She said a navigator who cannot lead two others through bad air is not a navigator, only a reader. I intend to prove her wrong.'}
  ],
  battleIntro:[
   {speaker:'strix_struma',speakerLabel:'STRIX STRUMA',line:'Three braziers. Six of the Tree’s own guards, who will not go easy on you. You may not see the shore. You must still know where it is.'},
   {speaker:'otulissa',mood:'worried',line:'Ma’am, the guards are—'},
   {speaker:'strix_struma',speakerLabel:'STRIX STRUMA',line:'Yielding when struck, yes. Nobody is to be hurt tonight. Except your pride, perhaps. Begin.'}
  ],
  done:[
   {speaker:'strix_struma',speakerLabel:'STRIX STRUMA',line:'Hm. Your bearing on the second brazier was a feather’s width off. You corrected it before I could say so. That is the only part I care about.'},
   {speaker:'strix_struma',speakerLabel:'STRIX STRUMA',line:'Take this. I cut it from my own primaries when I was your age and have written every chart since with it. It ought to go to someone who argues.'},
   {speaker:'otulissa',mood:'joyful',line:'Ma’am... I shall keep it until I am at least as old as you.'},
   {speaker:'strix_struma',speakerLabel:'STRIX STRUMA',line:'See that you do.'}
  ],
  battleText:{kicker:'OTULISSA’S QUEST · STRIX STRUMA’S LESSON',title:'The Fleck-Storm Trial',objective:'Put out all three braziers. The Tree’s guards yield when beaten.',
   endWin:{kicker:'TRIAL PASSED',title:'A navigator, not a reader',copy:'Strix Struma said very little. She gave Otulissa her star-quill, which said the rest.'},
   endLose:{kicker:'TRIAL FAILED',title:'Again, from the beginning',copy:'Otulissa can read a brazier out from range 3. Let Gylfie and Soren hold the guards while she does.'}}
 },

 // ───────────────────────── Primrose ─────────────────────────
 primrose:{
  id:'primrose',title:'Ember Rescue',battleId:'questEmberRescue',
  reward:{secretItem:'rescue_bell'},
  offer:[
   {speaker:'primrose',mood:'worried',line:'Soren—smoke over the spruce woods past the Puffins’ Coast. The Search and Rescue owls are already out, but three owlets were seen in a nest the fire hasn’t reached yet.'},
   {speaker:'primrose',line:'I know what a fire sounds like from inside a nest. I’m going. I’d rather not go alone.'}
  ],
  battleIntro:[
   {speaker:'primrose',mood:'determined',line:'Three nests—there, there and there. The fire’s moving east to west. Get to the far nest first; the near ones have more time.'},
   {speaker:'eglantine',line:'And those two by the burning pine? They’re not fighting the fire. They started it.'},
   {speaker:'primrose',mood:'determined',line:'Then they can wait. Owlets first.'}
  ],
  done:[
   {speaker:'primrose',line:'Three out. All three. Nobody left on the ground.'},
   {speaker:'primrose',line:'The Search and Rescue ryb gave me this. It’s rung for every owl carried home since the Tree was young. She says it’s mine to ring now.'},
   {speaker:'soren',line:'You were born for this, Primrose.'},
   {speaker:'primrose',mood:'joyful',line:'No. I was carried out of one. That’s why.'}
  ],
  battleText:{kicker:'PRIMROSE’S QUEST · EMBER RESCUE',title:'Three Owlets in the Smoke',objective:'Bring all three owlets to the exit before the fire reaches them.',
   endWin:{kicker:'ALL THREE ARE SAFE',title:'Nobody left on the ground',copy:'The fire took the spruce woods. It did not take a single owlet.'},
   endLose:{kicker:'THE FIRE WAS FASTER',title:'Try again',copy:'Primrose can Carry an owlet and still move. Reach the far nest first; the fire spreads east to west.'}}
 },

 // ───────────────────────── Eglantine ─────────────────────────
 eglantine:{
  id:'eglantine',title:'What the Moon Took',battleId:'questEglantineNightmare',
  reward:{secretItem:'eglantine_star_stone',unlockTriple:'hearth_and_star'},
  offer:[
   {speaker:'eglantine',mood:'worried',line:'Soren? I keep having the same dream. I’m back at our hollow in Tyto, and it’s night, and something is coming through the trees, and I can’t fly.'},
   {speaker:'eglantine',line:'Mrs. Plithiver says the only way to end a dream like that is to go back and look at the place while you’re awake. Will you come with me?'}
  ],
  arrive:[
   {speaker:'eglantine',line:'It’s so small. I remember it being enormous.'},
   {speaker:'soren',line:'We were smaller.'},
   {speaker:'eglantine',mood:'worried',line:'Soren... I can hear them. In the trees. I know they’re not really there. I can still hear them.'}
  ],
  battleIntro:[
   {speaker:'soren',mood:'determined',line:'Then we face them together. Whatever they are, they’re not taking you twice.'}
  ],
  done:[
   {speaker:'eglantine',line:'They’re gone. They were only shadows. They were always only shadows.'},
   {speaker:'eglantine',line:'Look—my star. The one I used to watch from that little hole. It’s still there.'},
   {speaker:'gylfie',line:'Of course it is. Stars are very bad at leaving.'},
   {speaker:'eglantine',mood:'joyful',line:'Gylfie, Soren—stand with me. I think I know how to share it.'}
  ],
  battleText:{kicker:'EGLANTINE’S QUEST · WHAT THE MOON TOOK',title:'Shadows in Tyto',objective:'Stand with Eglantine until dawn (6 rounds), or scatter every shadow.',
   endWin:{kicker:'DAWN OVER TYTO',title:'Only shadows',copy:'The dream did not come back. Eglantine slept under her star, and Soren kept watch.'},
   endLose:{kicker:'THE DREAM HOLDS',title:'Wake, and try again',copy:'The shadows cannot truly hurt anyone. Keep Eglantine and Soren side by side; her Tend Wing keeps them both standing.'}}
 },

 // ───────────────────────── Soren (no battle) ─────────────────────────
 soren:{
  id:'soren',title:'The Empty Hollow',exploreZone:'familyNestNight',
  reward:{secretItem:'noctus_feather'},
  offer:[
   {speaker:'soren',line:'Gylfie... I want to go back to the hollow in Tyto. At night. Just once, before everything changes again.'},
   {speaker:'gylfie',line:'Then we go at night. I’ll wait at the bottom of the tree.'}
  ],
  hollow:[
   {speaker:'soren',line:'Mum’s moss is still in the corner. Somebody else would have cleared it out by now, if anybody had ever come.'},
   {speaker:'soren',line:'And there. Caught in the bark above Da’s perch. One of his feathers.'},
   {speaker:'soren',mood:'worried',line:'He used to say a feather left behind is a promise to come back for it.'},
   {speaker:'soren',mood:'determined',line:'I came back, Da.'}
  ],
  done:[
   {speaker:'gylfie',line:'You were up there a long time.'},
   {speaker:'soren',line:'I found something of his. I’m going to carry it.'},
   {speaker:'gylfie',line:'Good. Come on. The Tree’s a long way, and you’re going to want to tell me all of it on the way.'}
  ]
 }
};

/** Battle configs Sprint S8 builds. Boards and layouts already exist; stats are first-pass. */
export const QUEST_BATTLE_NOTES = {
 questSaguaroRaid:'Board map-24-saguaro-raid-battle with the layout in the art manifest (C = cactus cover, S = saguaro: impassable, and the objective). Enemies: 4 Desert Scouts, 2 rock_dropper_crow. If any enemy ends a turn adjacent to the saguaro for 3 rounds in total, the battle is lost (reason "hollow_broken"). Party: Gylfie (required), Soren, Digger, Twilight.',
 questStrixLesson:'Reuse act2FleckStores board and braziers. nonLethal:true, fleckObjective:true, 6 "Tree Guard" sentries (guard art, Great Tree palette if available), maxRounds 10. Party: Otulissa (required, leader for this battle), Gylfie, Soren. Strix Struma does not fight.',
 questEmberRescue:'Board map-18-first-fire-wildfire-battle (Chapter 4 board and layout). rescueObjective with 3 captive owlets (use captive-owlet art) placed at the far east, middle and near west of the board; E exits on the west edge. New fireSchedule: a list of tiles that become impassable fire at the start of given rounds, spreading east to west; a unit standing on a tile when it ignites takes 3 damage and is pushed to the nearest free tile. 2 pure_one_soldier fire-raisers. Party: Primrose (required), Eglantine, Soren, Twilight. Carry works on owlets.',
 questEglantineNightmare:'Reuse map-prologue-tyto board with the night filter. nonLethal:true, holdRounds:6. 5 "Shadow" enemies (guard art, CSS desaturate + 60% opacity, name "Shadow"), they yield when beaten. Party: Eglantine (required, leader), Soren.'
};

/** Hearth & Star triple tech (unlocked by Eglantine's quest). Sprint S7 adds the engine for triples. */
export const HEARTH_AND_STAR_UNLOCK_LINE = {speaker:'eglantine',mood:'joyful',line:'Hearth and Star. Soren carries the warmth, Gylfie finds the way, and I bring everyone home.'};
