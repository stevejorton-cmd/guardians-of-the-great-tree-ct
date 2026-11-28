/**
 * Act III: The Siege of the Great Tree — Authoritative Dialogue, Battle Text, Epilogue, Chronicle Cards & Folio XIII.
 * Pass 1 dialogue by Opus 5.5 (v6 design doc §4.1–§4.2). Zero DOM dependencies, same shape as act2-scenes.mjs.
 *
 * WIRING NOTES FOR THE BUILD SPRINT (S4):
 *  - Scene lines use the existing {speaker, line, emote?, choices?, onShow?, folio?} shape.
 *    Two optional fields are new: `mood` ('determined'|'worried'|'joyful', falls back to the neutral
 *    portrait, design doc §3.8) and `portrait` (a one-line portrait override, used for Kludd unmasked).
 *  - New speakers need cast entries in chapter.mjs: strix_struma, nyra, metal_beak, pure_captain.
 *    Until their art lands: metal_beak → masked-leader-portrait.webp, pure_captain → krag-portrait.webp,
 *    nyra and strix_struma → speakerLabel only (no portrait).
 *  - Mechanics never appear in dialogue (HANDOFF §4). Numbers live only in SIEGE_BATTLE_TEXT.endLose and the battle configs.
 *
 * CANON NOTES (Lasky, Book 4 "The Siege"; checked against plot summaries, re-check against the book):
 *  - Kludd survives the siege and flees (he dies later, in Book 6, to Twilight). Here: unmasked, he escapes. Twilight's
 *    "I am keeping count" is a deliberate, quiet foreshadow.
 *  - Strix Struma, ryb of Navigation, is killed during the siege; summaries name Nyra (Kludd's mate) as her killer.
 *    Here: it happens off-screen and is reported by Primrose. No graphic detail.
 *  - The Guardians broke the siege partly by digging a tunnel through the island to strike the Pure Ones from behind.
 *    Here: Digger's root tunnel into Council Hollow (game adaptation).
 *  - A friend inside St. Aegolius warned the Tree (Mist/Hortense in the books). She is never introduced in the game,
 *    so she stays unnamed ("a friend inside St. Aegolius").
 *  - Soren first realises he has starsight after the siege. Here: one quiet beat with Gylfie in the epilogue.
 *  - Game inventions, not canon: the mask breaking in Council Hollow, Bubo forging the mask into an ember-tray,
 *    the three-stage structure, the Picket feint.
 *  - Deliberately left out (never introduced in the game): Dewlap's betrayal, the Glauxian Brother Kludd killed, Ginger.
 */

export const ACT3_DEFAULT_FLAGS={
 ch6Started:false,
 siegeHornSeen:false,
 strixStrumaMet:false,
 siegePicketPlan:null,        // 'beacons' | 'fleck_rafts'
 siegeStage1Cleared:false,
 strixStrumaFallen:false,
 siegeStage2Cleared:false,
 siegeTunnelRoute:null,       // 'taproot' | 'spring_root'
 siegeStage3Cleared:false,
 kluddUnmasked:false,
 siegeComplete:false,
 epilogueSeen:false
};

export const ACT3_CHECKLIST=[
 {id:'A3_1',flag:'siegeHornSeen',objective:'Act III · Council Hollow: Answer the horn-bough. Gather with Ezylryb and the Parliament.'},
 {id:'A3_2',flag:'siegeStage1Cleared',objective:'Act III · The Hoolemere Picket: Hold the shingle against the Pure One rafts.'},
 {id:'A3_3',flag:'siegeStage2Cleared',objective:'Act III · The Upper Flight Deck: Keep the lantern-hollows burning.'},
 {id:'A3_4',flag:'siegeStage3Cleared',objective:'Act III · Council Hollow: Come up through the roots and face Metal Beak.'},
 {id:'A3_5',flag:'epilogueSeen',objective:'Act III · Dawn Over the Tree: See what the Siege has left behind.'}
];

export function getAct3Objective(flags={}){
 if(!flags.ch6Started)return '';
 for(const c of ACT3_CHECKLIST){ if(!flags[c.flag])return c.objective; }
 return 'Chronicle Complete · The Great Tree stands. Rest, rebuild, and fly wherever the Band is needed.';
}

const noop=()=>{};
const ctxOf=(raw={})=>{
 const flags=raw.flags||{};
 const setFlag=raw.setFlag||((k,v=true)=>{flags[k]=v;});
 const addChronicle=raw.addChronicle||noop;
 const grantHerb=raw.grantHerb||noop;
 const unlockFolio=raw.unlockFolio||noop;
 return {flags,setFlag,addChronicle,grantHerb,unlockFolio};
};

export const ACT3_SCENES={

 // Plays after cutscene-siege-horn.mp4. Entry: act2PostRescueSeen + Ezylryb talk (design doc §4.1).
 siegeHorn:{
  id:'siegeHorn',
  title:'The Horn-Bough Sounds',
  buildLines(raw){
   const {flags,setFlag,addChronicle}=ctxOf(raw);
   const metStrix=Boolean(flags.strixStrumaMet||flags.personalQuests?.otulissa);
   return [
    {speaker:'ezylryb',mood:'determined',line:'Listen to me, all of you, and listen well, because I will not say this prettily. A friend inside St. Aegolius sent word three nights past. The Pure Ones fly tonight, with the full moon at their backs and flecks in their rafts.'},
    {speaker:'ezylryb',line:'They believe a tree is only wood, and wood burns. They believe an owl who sings the old songs has gone soft in the gizzard. Let them believe it. Let them believe it all the way across the sea.'},
    {speaker:'ezylryb',line:'We do not fight for this Tree because it is old. We fight because every hollow in it was given freely to some owl who had nowhere else to go. That is the thing they cannot forgive. That is the thing we will not give up.'},
    {speaker:'ezylryb',line:'Colliers to the coal-pots. Weather chaw to the high deck. Navigators, I want every star named before the moon clears that cloud. And the rest of you: stay alive. A dead hero carries no water.'},
    ...(metStrix?[
     {speaker:'strix_struma',speakerLabel:'STRIX STRUMA',line:'You know me already, young ones, so I will be brief. I flew the southern ledges at dusk. They are thin, Ezylryb. Too few wings for too much cliff.'}
    ]:[
     {speaker:'strix_struma',speakerLabel:'STRIX STRUMA',line:'Strix Struma, ryb of Navigation, home from the outer watch. I flew the southern ledges at dusk. They are thin, Ezylryb. Too few wings for too much cliff.'}
    ]),
    {speaker:'ezylryb',line:'Then you hold them, Strix. You and your Strikers. Nobody knows that rock the way you do.'},
    {speaker:'otulissa',mood:'worried',line:'Ma’am, I could fly the southern ledges with you. Navigation is very nearly my second chaw, and I have studied the cliff-currents there in considerable—'},
    {speaker:'strix_struma',speakerLabel:'STRIX STRUMA',line:'Your place is with your Band, Otulissa. A scholar who leaves her flight-mates to impress her teacher has learned the wrong lesson.'},
    {speaker:'strix_struma',speakerLabel:'STRIX STRUMA',line:'Fly well tonight. I shall expect a full report at dawn. Spelled correctly.'},
    {speaker:'digger',line:'I put my ear to the roots an hour ago. The whole island is humming. It isn’t the sea. It’s wings. Hundreds of them, and none of them are ours.'},
    {speaker:'twilight',mood:'joyful',line:'Then let them hear the opening stanza from across the water! “Fire on the far shore, fleck upon the foam: Twilight takes the high deck, and the Tree stays home!”'},
    {speaker:'plithiver',line:'Young Soren. The nest-maids’ hollow has been trembling since moonrise; I can feel it through every scale. Mind your gizzard tonight. It has always known more than your head.'},
    {speaker:'eglantine',mood:'worried',line:'Soren... if he comes. Kludd, I mean. Will he even know us?'},
    {speaker:'soren',line:'I don’t know, Egg. But we’ll know him. That will have to be enough.'},
    {speaker:'soren',mood:'determined',line:'Gylfie, the picket line on the Hoolemere shingle has two weak places. Where do we put our first wings?',choices:[
     {label:'Relight the shore beacons',onChoose:()=>{setFlag('siegePicketPlan','beacons');},lines:[
      {speaker:'gylfie',line:'Then every raft they launch will be a shadow against firelight. Good. I can count shadows.'}
     ]},
     {label:'Swamp the fleck-rafts before they land',onChoose:()=>{setFlag('siegePicketPlan','fleck_rafts');},lines:[
      {speaker:'otulissa',line:'Sink one raft before it touches the shingle and its flecks go to the bottom of Hoolemere. Let them blind the fish instead.'}
     ]}
    ]},
    {speaker:'soren',line:'Band, to the shingle. Whatever happens tonight, we come home together.',onShow:()=>{
     setFlag('ch6Started',true);
     setFlag('siegeHornSeen',true);
     setFlag('strixStrumaMet',true);
     setFlag('ch6Stage',1);
     addChronicle('The Horn-Bough Sounds: Ezylryb called every owl of the Great Tree to its post. The Siege has begun.');
    }}
   ];
  }
 },

 // Stage 1 opening (ARC_BATTLES.siegePicket, map-ch3-crows.webp with a night filter).
 picketBrief:{
  id:'picketBrief',
  title:'The Hoolemere Picket',
  buildLines(raw){
   const {flags}=ctxOf(raw);
   const beacons=flags.siegePicketPlan==='beacons';
   return [
    {speaker:'gylfie',line:beacons
     ?'The beacons are burning. Six rafts, low in the water, and every one of them a black shape against the fire. They wanted us flying into the moon-glare. They won’t get it.'
     :'Six rafts, low in the water, with the moon behind them. They want us flying into the glare. Keep your eyes on the water, not the sky.'},
    {speaker:'otulissa',line:'Fleck-braziers on the lead rafts. If they reach the shingle, our sense of north turns to porridge. Break the braziers first; everything else second.'},
    {speaker:'pure_captain',speakerLabel:'PURE ONE CAPTAIN',line:'Owls of the rotten island. The Pure Ones offer you a single mercy. Stand aside, and only your tree will burn.'},
    {speaker:'twilight',line:'How generous! Here is my counter-offer, equally generous: turn round now, and only your pride gets plucked.'},
    {speaker:'soren',mood:'determined',line:'Hold the shingle until the tide turns. Nobody chases them past the picket line. We fight where the Tree can see us.'}
   ];
  }
 },

 picketVictory:{
  id:'picketVictory',
  title:'A Feint in the Mist',
  buildLines(raw){
   const {setFlag}=ctxOf(raw);
   return [
    {speaker:'primrose',mood:'joyful',line:'The rafts are turning! Two are sinking, and the rest are pulling for the mist—'},
    {speaker:'digger',mood:'worried',line:'Too easy. They didn’t lose nearly enough wings for that. It felt as if they wanted us down here, on the shingle.'},
    {speaker:'gylfie',mood:'worried',line:'Because they did. Soren, look south. There’s fire on the southern ledges.'},
    {speaker:'soren',line:'Strix Struma’s ledges. Band, with me. Now!',onShow:()=>{
     setFlag('siegeStage1Cleared',true);
     setFlag('ch6Stage',2);
    }}
   ];
  }
 },

 // Between Stage 1 and Stage 2. Strix Struma's death is reported, never shown.
 strixStrumaFalls:{
  id:'strixStrumaFalls',
  title:'The Southern Ledges',
  buildLines(raw){
   const {setFlag,addChronicle}=ctxOf(raw);
   return [
    {speaker:'primrose',mood:'worried',line:'Soren, stop. Stop here. Let me go first.'},
    {speaker:'primrose',line:'I found her. She held these ledges with four Strikers against a whole wing of them, long enough for the owlets in the lower hollows to get clear. She did not let one of them through.'},
    {speaker:'otulissa',mood:'worried',line:'No. No, that isn’t possible. She is the finest flier on this island. She cannot simply have—'},
    {speaker:'primrose',line:'The one who led them was a Barn Owl, pale as frost. The others called her Nyra. They say she flies beside the one they call Metal Beak.'},
    {speaker:'soren',line:'Metal Beak.',mood:'worried'},
    {speaker:'soren',line:'Kludd.'},
    {speaker:'otulissa',line:'She told me to bring her a report at dawn. Spelled correctly.'},
    {speaker:'eglantine',line:'Otulissa... you can lean on my wing. It’s small, but it doesn’t move.'},
    {speaker:'otulissa',line:'Thank you, Eglantine. I believe I will.'},
    {speaker:'otulissa',mood:'determined',line:'Navigation was her chaw. Tonight it is mine. Gylfie, I shall need your eyes; mine are not entirely clear at present.'},
    {speaker:'gylfie',line:'You have them. Every star I’ve got.'},
    {speaker:'twilight',line:'There is no ballad for this yet. I will make one when it is morning. Not before.'},
    {speaker:'soren',mood:'determined',line:'They’re climbing for the Upper Flight Deck. If the lantern-hollows go dark, the whole Tree goes blind. We hold the deck. For her.',onShow:()=>{
     setFlag('strixStrumaFallen',true);
     addChronicle('Strix Struma, ryb of Navigation, fell holding the southern ledges so the youngest owls could fly clear. Otulissa carries her lessons now.');
    }}
   ];
  }
 },

 // Stage 2 opening (ARC_BATTLES.siegeFlightDeck, map-21-siege-flight-deck-battle.webp, flightRules:true).
 flightDeckBrief:{
  id:'flightDeckBrief',
  title:'Fire on the Flight Deck',
  buildLines(){
   return [
    {speaker:'bubo',line:'Those lantern-hollows are your eyes up here, and every last one was lit from my forge. Lose ’em and you’re fighting blind in the smoke. Soren, you’ve a collier’s talons. If a lantern gutters, you put coal back in it.'},
    {speaker:'soren',mood:'determined',line:'Coal-pot’s strapped on, Bubo. They won’t put out anything we can light again.'},
    {speaker:'gylfie',line:'The wind’s coming straight through the middle of the deck, west to east. Anything caught in it gets carried. Use it; don’t fight it.'},
    {speaker:'ezylryb',line:'Heat’s rising off the forge-vents at both edges. Ride it up, come down hard. That is all a stoop is, feather-heads: falling, with intent.'},
    {speaker:'pure_captain',speakerLabel:'PURE ONE CAPTAIN',line:'Douse the lights. An owl who cannot see her friends soon forgets she has any.'},
    {speaker:'twilight',mood:'determined',line:'“Lantern-light and lightning, talon, wing and will: blow out every candle and the Band burns brighter still!”'}
   ];
  }
 },

 flightDeckVictory:{
  id:'flightDeckVictory',
  title:'The Hollow Beneath',
  buildLines(raw){
   const {setFlag}=ctxOf(raw);
   return [
    {speaker:'primrose',mood:'joyful',line:'The deck is ours, and every lantern still burning!'},
    {speaker:'ezylryb',mood:'worried',line:'Not every hollow. While we held the deck, Metal Beak took his strongest wing straight through the bark below us. He is in Council Hollow.'},
    {speaker:'otulissa',mood:'worried',line:'Council Hollow? The archives—the Seventh Scroll—every record the Tree has ever kept is in there!'},
    {speaker:'ezylryb',line:'And every owl too old or too young to fight. Go in through the front arch and he will see you coming a league off.'},
    {speaker:'digger',mood:'determined',line:'Then we don’t go in through the front. The roots under Council Hollow run hollow in two places. I’ve listened to them every night since we came to the Tree. Give me the Band’s talons and one hour, and we come up through the floor behind him.'},
    {speaker:'twilight',mood:'joyful',line:'An ambush from below! By Glaux, Digger, that is either genius or madness, and I have decided it is both.'},
    {speaker:'ezylryb',line:'Hrrmph. I was about to suggest the same thing. Dig, Burrowing Owl. Dig as if the Tree depended on it.'},
    {speaker:'soren',line:'Two roots, Digger. Which one?',choices:[
     {label:'The old taproot (come up behind his guards)',onChoose:()=>{setFlag('siegeTunnelRoute','taproot');},lines:[
      {speaker:'digger',line:'Longer, and the soil is old and hard. But it opens right behind the brazier. His guards will never turn in time.'}
     ]},
     {label:'The spring root (come up beneath the ledges)',onChoose:()=>{setFlag('siegeTunnelRoute','spring_root');},lines:[
      {speaker:'digger',line:'Shorter, and wet. We come out under the parliament ledges, close to him. But he’ll hear us before he sees us.'}
     ]}
    ]},
    {speaker:'digger',line:'Mind your heads. Mind your wings. Mostly mind your talons. This soil remembers everything.',onShow:()=>{
     setFlag('siegeStage2Cleared',true);
     setFlag('ch6Stage',3);
    }}
   ];
  }
 },

 // Stage 3 opening (ARC_BATTLES.siegeCouncilHollow, map-22-siege-council-hollow-battle.webp). Boss: Metal Beak.
 councilHollowBrief:{
  id:'councilHollowBrief',
  title:'The Owl Behind the Mask',
  buildLines(raw){
   const {flags}=ctxOf(raw);
   const taproot=flags.siegeTunnelRoute!=='spring_root';
   return [
    {speaker:'metal_beak',speakerLabel:'METAL BEAK',line:'So the Burrowing Owl leads the rescuers up through the dirt. Fitting. You were always happiest close to the ground, Soren.'},
    {speaker:'soren',mood:'determined',line:'Take off the mask, Kludd. Say it to my face.'},
    {speaker:'metal_beak',speakerLabel:'METAL BEAK',line:'There is no Kludd. There is a Tyto, pure, and a purpose. The rest was a hatchling who listened to bedtime stories and was ashamed of it.'},
    {speaker:'eglantine',mood:'worried',line:'You looked straight at me in the canyon. You didn’t even blink.'},
    {speaker:'metal_beak',speakerLabel:'METAL BEAK',line:'...Eglantine. You should have stayed in the moss, little one. Stand aside and you will not be harmed. I promise you that much.'},
    {speaker:'eglantine',mood:'determined',line:'No. I’m standing with Soren.'},
    {speaker:'metal_beak',speakerLabel:'METAL BEAK',line:'Then you have chosen. Guards, hold the brazier. My brother is mine.'},
    {speaker:'twilight',line:'He wants a quarrel between brothers. He shall have one with the whole Band.'},
    taproot
     ?{speaker:'gylfie',line:'We’re behind his guards. Strike before they turn!'}
     :{speaker:'otulissa',line:'He heard us coming. Mind the ledges above; he will not stay on the floor for long.'}
   ];
  }
 },

 // Speaks once when the matching battle event fires during Stage 2 or 3. Neon wires the triggers.
 siegeBarks:{
  id:'siegeBarks',
  title:'Siege battle barks',
  lines:{
   lanternLost:[{speaker:'otulissa',mood:'worried',line:'The north lantern is out! Soren, the coal!'}],
   lanternRelit:[{speaker:'soren',line:'Lit! Keep them off it now.'}],
   thermalRide:[{speaker:'gylfie',line:'Up on the heat! Now come down on them!'}],
   windCarry:[{speaker:'digger',line:'The wind has them. Let it carry them off the edge.'}],
   maskAbsorbs:[{speaker:'otulissa',line:'The mask turns the first blow every time. Strike him again before he settles!'}],
   metalBeakTakesLedge:[
    {speaker:'metal_beak',speakerLabel:'METAL BEAK',line:'Enough. You fight like a flock. I fight like a Tyto.'},
    {speaker:'soren',mood:'worried',line:'He’s on the ledges. He’ll stoop! Stay off the open floor!'}
   ],
   sorenAdjacentToBoss:[{speaker:'metal_beak',speakerLabel:'METAL BEAK',line:'Da’s favourite. Always the favourite.'}],
   eglantineAdjacentToBoss:[{speaker:'metal_beak',speakerLabel:'METAL BEAK',line:'Go back, Eglantine. I will not say it again.'}],
   bandOfFourReady:[
    {speaker:'twilight',mood:'joyful',line:'Soren! Gylfie! Digger! The four of us, the way it began!'},
    {speaker:'gylfie',line:'From the canyon to here. Together.'}
   ],
   sorenDown:[{speaker:'eglantine',mood:'worried',line:'Soren! Soren, get up!'}]
  }
 },

 metalBeakCracked:{
  id:'metalBeakCracked',
  title:'The Mask Breaks',
  buildLines(raw){
   const {setFlag,addChronicle}=ctxOf(raw);
   return [
    {speaker:'soren',line:'Kludd.'},
    {speaker:'kludd',portrait:'kludd-adult-portrait.webp',line:'Look your fill. Is it what you hoped for? A brother who is sorry?'},
    {speaker:'soren',line:'No. I hoped you’d be someone I didn’t recognise. That would have been easier.'},
    {speaker:'kludd',portrait:'kludd-adult-portrait.webp',line:'Easier. You always wanted things easier. Da’s stories, Mum’s songs, your soft Tree full of soft owls—'},
    {speaker:'eglantine',line:'Mum sang to you too. I remember. You used to pretend you were asleep so she would keep going.'},
    {speaker:'kludd',portrait:'kludd-adult-portrait.webp',line:'...'},
    {speaker:'kludd',portrait:'kludd-adult-portrait.webp',line:'That owlet is dead.'},
    {speaker:'nyra',speakerLabel:'NYRA',line:'Metal Beak! The tide has turned and the south wing is broken. Fly, now, or die a martyr in their library.'},
    {speaker:'soren',mood:'determined',line:'You were my brother before you were anything else, Kludd. I will remember that, even if you won’t.'},
    {speaker:'kludd',portrait:'kludd-adult-portrait.webp',line:'Then remember this as well: I let you live tonight. A tree can burn on another night.'},
    {speaker:'twilight',mood:'determined',line:'Let me after him, Soren. One stoop. Just one.'},
    {speaker:'soren',line:'No. Not in the smoke, not with the elders behind us. Let him go. This time.'},
    {speaker:'twilight',line:'This time, then. But I am keeping count.',onShow:()=>{
     setFlag('kluddUnmasked',true);
     setFlag('siegeStage3Cleared',true);
     addChronicle('The Mask Breaks: Metal Beak was unmasked in Council Hollow. Kludd fled into the ember-smoke as the Pure Ones fell back across Hoolemere.');
    }}
   ];
  }
 },

 siegeBroken:{
  id:'siegeBroken',
  title:'The Tree Stands',
  buildLines(raw){
   const {setFlag,addChronicle,unlockFolio}=ctxOf(raw);
   return [
    {speaker:'gylfie',line:'The rafts are leaving. All of them.'},
    {speaker:'primrose',line:'Every wing that can still fly is flying west. We have wounded of our own in every hollow. I need Eglantine, and anyone else with steady talons.'},
    {speaker:'eglantine',mood:'determined',line:'I’m coming.'},
    {speaker:'ezylryb',line:'Well. The Tree stands. Somebody tell Bubo he can stop hammering; I can hear it in my good ear and my bad one.'},
    {speaker:'bubo',line:'I’ll stop when the last owl’s claws are straight again, and not a moment before.'},
    {speaker:'otulissa',line:'I should like to write it down. All of it, before any of it is forgotten. Is that... foolish?'},
    {speaker:'ezylryb',line:'It is the least foolish thing anyone has said all night. Write it down, scholar. Every name.',folio:'the_siege',onShow:()=>{
     setFlag('siegeComplete',true);
     setFlag('ch6Stage',4);
     unlockFolio('the_siege');
     addChronicle('The Siege Is Broken: The Pure Ones withdrew across the Sea of Hoolemere. The Great Tree burned, a little. It did not fall.');
    }}
   ];
  }
 },

 // Plays inside the epilogue, after panel 2.
 strixStrumaMemorial:{
  id:'strixStrumaMemorial',
  title:'For Strix Struma',
  buildLines(){
   return [
    {speaker:'otulissa',line:'Strix Struma taught Navigation at this Tree for longer than I have been alive. She was strict. She was frequently right. She was occasionally, privately, very kind.'},
    {speaker:'otulissa',line:'She said that a navigator does not need to see the shore to know where it is. She only needs to remember which way she was flying when she last saw it.'},
    {speaker:'otulissa',line:'I know which way she was flying.'},
    {speaker:'ezylryb',line:'Hrrmph. So do we all, scholar. So do we all.'}
   ];
  }
 },

 // Plays inside the epilogue, after panel 3. Soren's first glimpse of starsight (canon: realised after the siege).
 starsightBeat:{
  id:'starsightBeat',
  title:'Something Not Yet Happened',
  buildLines(){
   return [
    {speaker:'soren',line:'Gylfie. In Council Hollow, before he went up to the ledges, I saw it. Him stooping. Before he moved.'},
    {speaker:'gylfie',line:'You mean you guessed.'},
    {speaker:'soren',line:'No. I saw it. Like remembering something that hadn’t happened yet.'},
    {speaker:'gylfie',line:'...Then don’t tell Otulissa yet. She will want to footnote you.'}
   ];
  }
 },

 // Last scene before the credits / Chronicle Complete folio.
 epilogueClose:{
  id:'epilogueClose',
  title:'Dawn Over the Tree',
  buildLines(raw){
   const {setFlag}=ctxOf(raw);
   return [
    {speaker:'ezylryb',line:'Rest tonight. Tomorrow we teach the young ones to fly. Properly, in a crosswind, the way it ought to be done. The Pure Ones will be back. So will we.'},
    {speaker:'soren',line:'My gizzard says it isn’t over. But tonight the Tree is quiet, and nearly everyone I love is in it.',onShow:()=>{
     setFlag('epilogueSeen',true);
    }}
   ];
  }
 }
};

/* -------------------------------------------------------------------------------------------- */
/*  Battle text for the three Siege stages. Merge into the ARC_BATTLES configs in chapter.mjs.  */
/* -------------------------------------------------------------------------------------------- */
export const SIEGE_BATTLE_TEXT={
 siegePicket:{
  kicker:'ACT III · THE SIEGE · STAGE 1',
  title:'The Hoolemere Picket',
  objective:'Hold the shingle for 6 rounds, or rout the Pure One vanguard.',
  endWin:{kicker:'THE PICKET HOLDS',title:'The rafts turn back',copy:'Two rafts lie on the bottom of Hoolemere and the rest are pulling for the mist. But they gave up the shingle too easily.'},
  endLose:{kicker:'FALL BACK TO THE ROOTS',title:'The rafts reached the shingle',copy:'Break the fleck-braziers on the lead rafts first; inside their glow the Band loses its bearings. Use T perches for cover and keep Soren out of the open water lanes.'}
 },
 siegeFlightDeck:{
  kicker:'ACT III · THE SIEGE · STAGE 2',
  title:'Fire on the Flight Deck',
  objective:'Keep at least one of the three lantern-hollows burning until the Pure Ones break.',
  endWin:{kicker:'THE LANTERNS BURN',title:'The Tree can still see',copy:'Every lantern on the Upper Flight Deck is burning. Below the deck, something heavier has broken through the bark.'},
  endLose:{kicker:'THE DECK GOES DARK',title:'The lanterns were lost',copy:'Soren can relight a guttered lantern from an adjacent tile. Ride the thermals (U) at the deck edges, stoop from perches for extra damage, and let the centre wind lane push enemies away from the lanterns.'}
 },
 siegeCouncilHollow:{
  kicker:'ACT III · THE SIEGE · STAGE 3',
  title:'The Owl Behind the Mask',
  objective:'Defeat Metal Beak.',
  endWin:{kicker:'THE MASK BREAKS',title:'Brother against brother',copy:'The iron mask split down the middle, and the owl beneath it was Kludd.'},
  endLose:{kicker:'BACK INTO THE ROOTS',title:'Metal Beak holds Council Hollow',copy:'His Iron Mask softens the first hit each round, so lead with a weaker strike. Great Grey Breaker shreds his DEF. Below half HP he stoops from the parliament ledges: keep owls off the open floor and finish him with the Band of Four.'}
 }
};

/* -------------------------------------------------------------------------------------------- */
/*  Epilogue (design doc §4.2): four panels, scenes between them, then chronicle cards.          */
/* -------------------------------------------------------------------------------------------- */
export const EPILOGUE_SEQUENCE=[
 {kind:'panel',img:'epilogue-panel-1.webp',title:'Dawn After the Siege',narration:[
  'The sun came up over Hoolemere the colour of a cooling coal. Smoke still rose from the lower boughs, and owls who had never carried anything heavier than a scroll were hauling water in their talons.',
  'The Great Tree had burned, a little. It had not fallen.'
 ]},
 {kind:'panel',img:'epilogue-panel-2.webp',title:'Seven on the High Branch',narration:[
  'The Band did not talk much that first morning. Twilight began a ballad and stopped after one line. Gylfie named the last stars as they went out.',
  'Eglantine fell asleep under her brother’s wing, and Soren did not move until noon.'
 ]},
 {kind:'scene',sceneId:'strixStrumaMemorial'},
 {kind:'panel',img:'epilogue-panel-3.webp',title:'What Bubo Made of the Mask',narration:[
  'Bubo found the broken mask in the ashes of Council Hollow. He did not hang it up as a trophy.',
  'He put it in the forge, and when it came out it was a plain, flat ember-tray, the kind every collier carries. “Iron does what it’s told,” he said. “Owls oughtn’t to.”'
 ]},
 {kind:'scene',sceneId:'starsightBeat'},
 {kind:'chronicle'},
 {kind:'panel',img:'epilogue-panel-4.webp',title:'The Hollow in Tyto',narration:[
  'Many nights later, Soren flew alone to the forest of Tyto, to the fir tree where he had hatched. The hollow was empty and smelled of old moss.',
  'He laid a single feather in the nest, so the hollow would know he had come back. Then he flew home, and for the first time, home meant the Great Tree.'
 ]},
 {kind:'scene',sceneId:'epilogueClose'},
 {kind:'folio',folioId:'the_siege'}
];

export const CHRONICLE_CARDS={
 world:{
  pebbleBridgeLaid:'The footlog Soren nudged across the Pebble Bank brook still holds. Tyto owlets cross it now without ever knowing who laid it.',
  pebbleFeatherKept:'The silver-tipped feather from the Pebble Bank hangs in the Band’s hollow. Ezylryb says it belonged to a weather-owl of the old days. He will not say which.',
  canopyCurrentsMapped:'Soren’s chart of the High Fir updrafts was copied into the Navigation lessons: the first chart in the archive drawn by an owlet.',
  canyonPatrolDistracted:'At St. Aegolius they still argue about the night the watchtower scree came down. Nobody there ever learned it was a chick.',
  fleckEvidenceStudied:'The fleck folded into a dry leaf at the Pellet Pits became the first page of Otulissa’s treatise on magnetic flecks.',
  oasisTrailScouted:'The driftwood shelters charted at the Star-Mirror Oasis now guide every traveller crossing Kuneer toward the sea.',
  seventhScrollStudied:'The Seventh Scroll survived the fire in Council Hollow. Otulissa added a note in the margin, in her neatest hand: “Read by the Band, and proven.”',
  pelletPitsFreed:'The Pellet Pits are empty. Sorter and Beanpole flew out at the head of the last owlets St. Aegolius ever counted.'
 },
 bonds:{
  soren_gylfie:'Soren & Gylfie: two owlets who once counted stars from a canyon floor now count them from the highest bough of the Tree, and still disagree about which one is brightest.',
  digger_twilight:'Digger & Twilight: the Orphan School and the burrow, sharing one hollow and one long argument about whether poetry belongs underground.',
  soren_plithiver:'Soren & Mrs. Plithiver: she still calls him Young Soren. He has stopped minding.',
  otulissa_primrose:'Otulissa & Primrose: Primrose flew the wounded home; Otulissa wrote down every name.',
  soren_digger:'Soren & Digger: what the ground remembers, Digger listens for. What it forgets, Soren carries.',
  soren_twilight:'Soren & Twilight: Twilight is still keeping count. Soren has asked him not to. Neither will give way.',
  digger_otulissa:'Digger & Otulissa: the tunnel under Council Hollow is in her archive now, drawn to scale. He insists the scale is wrong.',
  soren_eglantine:'Soren & Eglantine: most nights she sleeps without dreaming of the moon. When she doesn’t, she knows which hollow to fly to.',
  gylfie_otulissa:'Gylfie & Otulissa: Navigation and Ga’Hooleology, at last on speaking terms. Strix Struma would have pretended not to be pleased.',
  twilight_primrose:'Twilight & Primrose: the biggest owl in the Band and very nearly the smallest. He sings; she tells him when to stop.'
 },
 quests:{
  digger:'The burrow-flint idol from the Fleck-Cache of Ancient Kuneer sits in Digger’s hollow. He says it hums when the ground is about to shift. Nobody has caught it lying yet.',
  gylfie:'The saguaro hollow in Kuneer still stands, and Gylfie’s family sleeps safe inside it. She carries their star-chart on every flight.',
  otulissa:'Otulissa keeps Strix Struma’s star-quill in a case of polished wood. She uses it only for the most important corrections.',
  primrose:'The three owlets Primrose carried out of the forest fire are fledglings now. Two of them want to join Search-and-Rescue. The third wants to be Primrose.',
  eglantine:'Eglantine faced what the moon took from her, and took some of it back. Hearth & Star is hers now: a light the Band flies by.',
  soren:'Soren went back to the empty hollow at night, and listened, and was not afraid. Noctus’s feather flies with him still.',
  twilight:'The Battle Claws of the Great Down hang on Twilight’s talons, and the ballad of his parents is sung at the Tree every winter. By Twilight. At length.'
 },
 promotions:{
  'soren:ember_knight':'Soren the Ember Knight kept the Great Tree’s coals burning through the long winter after the siege.',
  'soren:storm_lancer':'Soren the Storm Lancer flew the first patrol into the Hoolemere gales each night, and came home with the weather in his feathers.',
  'gylfie:star_reader':'Gylfie the Star-Reader charted a new sea-lane to the Northern Kingdoms, one no fleck-screen can blind.',
  'gylfie:wind_cutter':'Gylfie the Wind-Cutter taught the youngest owlets to fly in a crosswind, and never once let them see her worry.',
  'twilight:vanguard':'Twilight the Vanguard stood at the Tree’s front arch every night of the rebuilding. Nothing tried to pass.',
  'twilight:war_poet':'Twilight the War-Poet finished the Siege-Breaker’s Anthem at last. It has forty stanzas. The Parliament has heard all of them.',
  'digger:earth_warden':'Digger the Earth-Warden sealed the root tunnels under Council Hollow. All but one, which only the Band knows about.',
  'digger:sand_sage':'Digger the Sand-Sage spends his evenings in the archives now, debating philosophy with anyone who will sit still.',
  'otulissa:archivist':'Otulissa the Archivist rebuilt the burned shelves of Council Hollow scroll by scroll, from memory where she had to.',
  'otulissa:fleck_breaker':'Otulissa the Fleck-Breaker began mapping every fleck store between the canyon and the sea, so that none could be turned against the Tree again.',
  'primrose:search_rescue_captain':'Primrose, Captain of Search-and-Rescue, has never left an owl behind. She does not intend to start.',
  'primrose:star_dart':'Primrose the Star-Dart carries word between the Tree and the far kingdoms faster than any owl alive.',
  'eglantine:hearth_mender':'Eglantine the Hearth-Mender tends the Tree’s healing hollow. The owlets ask for her by name.',
  'eglantine:moon_ward':'Eglantine the Moon-Ward stands the night watch when the moon is full. She is not afraid of it any more.'
 },
 // Always shown, so the chronicle is never empty.
 always:[
  'Strix Struma, ryb of Navigation, is remembered at the Great Tree each year on the night of the horn-bough.',
  'Kludd was not found among the fallen. Somewhere beyond Hoolemere, the Pure Ones are counting their losses.'
 ]
};

/**
 * Builds the chronicle cards for the epilogue from the save.
 * flags: storyFlags. Expected (all optional): worldConsequences{}, bondRanks{pair:'C'|'B'|'A'},
 * personalQuests{owl:true}, twilightQuestComplete, promotions{owl:classId}.
 * Returns [{kicker, text}] in display order.
 */
export function buildEpilogueChronicle(flags={}){
 const cards=[];
 for(const text of CHRONICLE_CARDS.always)cards.push({kicker:'REMEMBERED',text});
 const world=flags.worldConsequences||{};
 for(const [id,text] of Object.entries(CHRONICLE_CARDS.world))if(world[id]||flags[id])cards.push({kicker:'WHAT REMAINS',text});
 const ranks=flags.bondRanks||{};
 for(const [pair,text] of Object.entries(CHRONICLE_CARDS.bonds))if(ranks[pair]==='A')cards.push({kicker:'BONDS',text});
 const quests={...(flags.personalQuests||{})};
 if(flags.twilightQuestComplete)quests.twilight=true;
 for(const [owl,text] of Object.entries(CHRONICLE_CARDS.quests))if(quests[owl]===true||quests[owl]==='done')cards.push({kicker:'PERSONAL QUESTS',text});
 const promos=flags.promotions||{};
 for(const [owl,cls] of Object.entries(promos)){
  const text=CHRONICLE_CARDS.promotions[`${owl}:${cls}`];
  if(text)cards.push({kicker:'WHAT THEY BECAME',text});
 }
 return cards;
}

/* -------------------------------------------------------------------------------------------- */
/*  Folio XIII. Same shape as ACT2 folios. Header art: folio-the-siege.webp (manifest, Tier B).  */
/* -------------------------------------------------------------------------------------------- */
export const ACT3_FOLIOS={
 the_siege:{
  id:'the_siege',
  numeral:'XIII',
  kicker:'ILLUMINATED FOLIO XIII · CHRONICLE COMPLETE',
  title:'The Siege of the Great Tree',
  emblem:'tree',
  portrait:'ezylryb-portrait.webp',
  headerArt:'folio-the-siege.webp',
  headerImg:'folio-the-siege.webp',
  img:'folio-the-siege.webp',
  epigraph:'“A tree is only wood. What lives in it is not.”',
  unlockHint:'Break the Siege of the Great Tree',
  pages:[
   {
    heading:'The Night of the Horn-Bough',
    paragraphs:[
     'Warned by a friend inside St. Aegolius, the Great Tree had three nights to make ready. The Pure Ones came on the full moon, in rafts that carried fleck-braziers to blind the island’s navigators, and they struck the Hoolemere shingle first.',
     'It was a feint. While the Band held the picket, a second wing fell on the thinly guarded southern ledges, and a third climbed for the lantern-hollows of the Upper Flight Deck.'
    ]
   },
   {
    heading:'The Southern Ledges',
    paragraphs:[
     'Strix Struma, ryb of Navigation, held the southern ledges with four Strikers against a full Pure One wing, long enough for the youngest owls of the lower hollows to fly clear. She did not survive the night.',
     'Her student Otulissa flew the rest of the siege as the Band’s navigator. It is recorded that she did not once mistake her bearing.'
    ]
   },
   {
    heading:'Up Through the Roots',
    paragraphs:[
     'When Metal Beak broke into Council Hollow, the Band did not storm the front arch. Digger led them up through the hollow roots beneath the Tree, and they came out behind the Pure One guard.',
     'In the fight that followed, the iron mask was split. The owl beneath it was Kludd, Soren’s elder brother. He fled into the ember-smoke as the Pure Ones withdrew across the sea. He was not found among the fallen.'
    ]
   },
   {
    heading:'What the Tree Kept',
    paragraphs:[
     'The Great Tree burned, a little, and did not fall. Bubo forged the broken mask into a collier’s ember-tray. The archives of Council Hollow were rebuilt, scroll by scroll.',
     'The owls of Ga’Hoole say that a tree is only wood, and that what lives in it is not. After the Siege, nobody at the Great Tree needed that explained.'
    ]
   }
  ]
 }
};
