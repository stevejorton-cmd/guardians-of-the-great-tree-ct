/**
 * Act 1 Rebuild — Authoritative Scene, Dialogue, Staging & Progression Registry.
 * Source of truth: docs/act-1-rebuild/SCRIPT.md (user-approved checkpoint).
 * Zero DOM dependencies: safe to import in browser, Node tests, and build.mjs bundle.
 */

export const ACT1_DEFAULT_FLAGS={
 // Part One · Home in Tyto Forest
 tytoOpeningSeen:false,
 firstMeatStarted:false,
 errandDown:false,
 errandMoss:false,
 errandCone:false,
 tytoScuffleDone:false,
 tytoPlithiverCreakHeard:false,
 tytoLegendHeard:false,
 tytoShortEarSeen:false,
 firstMeatDone:false,
 fallResolved:false,
 // Part Two · St. Aegolius Canyon
 aggieIntakeSeen:false,
 aggieSleepingLedgeSeen:false,
 aggieRollCallDone:false,
 aggieMoonDone:false,
 aggieMoonPuzzleDone:false, // legacy alias kept in sync with aggieMoonDone
 aggieMoonGuardUsed:false,
 aggieMoonRoute:null,
 aggieMoonCrossed:false,
 aggiePitsShiftDone:false,
 aggiePitsHeapsSorted:0,
 aggiePitsWorkerTalked:false,
 aggieHomeTalkDone:false,
 aggieWatchTruthDone:false,
 featherLessonSeen:false,
 flightGlideDone:false,
 flightUnlocked:false,
 aggieGrimbleMet:false,     // legacy alias kept in sync with flightUnlocked
 aggieGrimbleBeaten:false,
 aggiePlanSeen:false,
 aggieGrimbleEveSeen:false,
 aggieGylfieEveSeen:false,
 // Optional One More Shadow side quest
 aggieRescueClueWatch:false,
 aggieRescueCluePits:false,
 aggieRescueFleckFound:false,
 aggieRescueMet:false,
 aggieRescueDone:false,
 aggieRescueRewarded:false,
 aggieRescueOasisAck:false,
 // Part Three · Canyon Escape & Star-Mirror Oasis
 canyonGrimbleFell:false,
 canyonEscaped:false,
 escapeComplete:false,      // legacy alias kept in sync with canyonEscaped
 oasisArrived:false,
 oasisSafeLandSeen:false,   // legacy alias kept in sync with oasisArrived
 oasisFireRested:false
};

const noop=()=>{};
const ctxOf=(raw={})=>{
 const flags=raw.flags||{};
 const setFlag=raw.setFlag||((k,v=true)=>{flags[k]=v;});
 const addChronicle=raw.addChronicle||noop;
 const grantHerb=raw.grantHerb||noop;
 const triggerCue=raw.triggerCue||noop;
 const onConfirm=raw.onConfirm||noop;
 const onCancel=raw.onCancel||noop;
 return {flags,setFlag,addChronicle,grantHerb,triggerCue,onConfirm,onCancel};
};

export const firstMeatErrandCount=(flags={})=>
 (flags.errandDown?1:0)+(flags.errandMoss?1:0)+(flags.errandCone?1:0);

export const ACT1_SCENES={
 /* =========================================================================
  * PART ONE · HOME IN TYTO FOREST (H1–H12)
  * ========================================================================= */
 H1:{
  id:'H1',
  title:'The Noisy End of the Hollow',
  part:'home',
  mandatory:true,
  zone:'familyNest',
  trigger:'New Game start inside familyNest [5,2] after intro clips 01->02',
  requires:[],
  setsFlags:['tytoOpeningSeen'],
  staging:{
   preClips:['01-tyto-storm.mp4','02-tyto-inside-the-hollow.mp4'],
   nestBowl:{soren:[2.75,2.22],eglantine:[3.65,2.22],twig:[3.20,2.28]},
   eglantineHop:{from:[3.65,2.22],to:[3.35,2.22]},
   parentsExit:{noctus:[[8,3]],marella:[[4,3],[5,3],[6,3],[7,3],[8,3]]}
  },
  buildLines(raw){
   const {setFlag}=ctxOf(raw);
   const afterTwig=[
    {speaker:'noctus',line:'Soren, mind your toes. You nearly kicked the rim loose.',stageCue:'nest-tug-done'},
    {speaker:'soren',mood:'joyful',line:'Sorry, Da! Is dusk up already? Is tonight really First Meat?',stageCue:'nest-wake-exit'},
    {speaker:'marella',line:'Dusk is just settling through the needles, little one. And yes—tonight is your evening. Your father and I have a few things to set straight on the bough before the moon clears the ridge.'},
    {speaker:'eglantine',line:'And I have to check my star before the clouds get to it!'},
    {speaker:'marella',line:'Come join us outside when you’ve shaken the moss out of your down, Soren. We’ll be right out on the home bough.',stageCue:'parents-exit-nest',onShow:()=>{
     setFlag('tytoOpeningSeen',true);
    }}
   ];
   return [
    {speaker:'eglantine',line:'Soren? Don’t roll over. You’re sleeping on my good twig again.',stageCue:'nest-sleep-establish'},
    {speaker:'soren',line:'Mmph... I wasn’t sleeping on it, Egg. It crept under my wing by itself.',stageCue:'nest-eglantine-reach'},
    {speaker:'eglantine',line:'Twigs don’t creep. You rolled right across my half of the hollow.',stageCue:'nest-twig-contact',choices:[
     {label:'Lift your wing',lines:[
      {speaker:'soren',line:'All right, all right—up it goes. Pull before I drop it back on your crest.',stageCue:'nest-wing-lift'},
      ...afterTwig
     ]},
     {label:'Hold still and let her pull',lines:[
      {speaker:'soren',line:'I won’t budge a feather. See if you’ve got the gizzard to tug it loose.',stageCue:'nest-hold-still'},
      ...afterTwig
     ]}
    ]}
   ];
  }
 },

 H2:{
  id:'H2',
  title:'Eglantine’s Star',
  part:'home',
  mandatory:false,
  zone:'familyNest',
  trigger:'Talk to Eglantine at familyNest [6,2] before First Meat ceremony',
  requires:['tytoOpeningSeen'],
  setsFlags:[],
  staging:{starHoleBeat:true,starWindowPos:{leftPct:51.0,topPct:10.6},requiresSidestep:true},
  buildLines(raw){
   const {flags,setFlag}=ctxOf(raw);
   if(flags.h2StarSeen){
    return [{speaker:'eglantine',line:'Go on outside! I’ll catch up as soon as I find what I’m looking for.'}];
   }
   return [
    {speaker:'eglantine',line:'Duck, Soren. You’re blocking my star outside the knothole.',stageCue:'star-blocked',waitForStarSidestep:true},
    {speaker:'soren',line:'You’ve got your own star out past the bark?',stageCue:'star-clear'},
    {speaker:'eglantine',line:'Only when you step aside! That one right there—the little bright one above the far fir. Da says it’s the first one out every dusk.'},
    {speaker:'soren',line:'Then it’s a very punctual star. Are you coming outside with me?'},
    {speaker:'eglantine',line:'In a minute! I have to finish something secret first. No peeking—it’s for tonight.'},
    {speaker:'soren',line:'A secret? All right. Don’t wander off the safe boughs without telling Mum.'},
    {speaker:'eglantine',line:'I never wander. I explore. Now duck again—you’re in the way.',onShow:()=>setFlag('h2StarSeen',true)}
   ];
  }
 },

 H3:{
  id:'H3',
  title:'Out on the Bough · The First Meat Errand',
  part:'home',
  mandatory:true,
  zone:'prologue',
  trigger:'Talk to Marella on east perch [10,5] (plus optional Kludd [10,2], Star-Stone [3,5], Twig Chest [1,5])',
  requires:['tytoOpeningSeen'],
  setsFlags:['firstMeatStarted'],
  staging:{givesHerb:true},
  buildLines(raw){
   const {flags,setFlag,grantHerb,addChronicle}=ctxOf(raw);
   if(flags.firstMeatStarted){
    const n=firstMeatErrandCount(flags);
    if(flags.tytoScuffleDone&&n>=3){
     return [
      {speaker:'marella',line:'You brought back everything—down, river-moss, and your father’s pitch-cone! Step inside the hollow whenever you’re ready for First Meat, my dear.'}
     ];
    }
    const left=[];
    if(!flags.tytoScuffleDone||!flags.errandDown)left.push('Mrs. Plithiver west in Brook Clearing');
    if(!flags.errandMoss)left.push('Mistress Fernwick south at Pebble Bank');
    if(!flags.errandCone)left.push('your father north on the High Fir Boughs');
    return [
     {speaker:'marella',line:'Keep all eight toes on solid bark, Soren. Still waiting on '+left.join(' and ')+'.'}
    ];
   }
   const lines=[
    {speaker:'marella',line:'There’s my bright-eyed boy. Take a deep breath of that pine air, Soren. Do you smell how sharp the resin is tonight? That’s good omen weather for First Meat.'},
    {speaker:'soren',mood:'joyful',line:'I’ve been waiting all month, Mum! Does it mean Da will finally let me try gliding from the upper boughs?'},
    {speaker:'marella',line:'Hold your primaries, little one. Your true flight feathers are still half in sheath. First Meat comes before first flight—every Barn Owl in Tyto earns their footing before they earn the wind.'},
    {speaker:'soren',line:'Kludd says branching is for hatchlings.'},
    {speaker:'marella',line:'Kludd forgets how many times he tumbled into the ferns when he was your age. Listen—before the moon clears the high pines and we gather inside, there’s a tradition for the owlet of honor. Three small things to bring home to the hollow.'},
    {speaker:'soren',line:'I can do that! What do we need?'},
    {speaker:'marella',line:'First, hop west along the trail to Brook Clearing and ask Mrs. Plithiver for the clean lining-down she’s been airing out. Second, climb down the root-steps south to Pebble Bank—Mistress Fernwick promised a bundle of sweet river-moss for our sill. And last, climb north to the High Fir Boughs where your father is waiting to show you proper branching—he’s keeping a fresh pitch-cone up there for the ceremony.'},
    {speaker:'soren',line:'Brook Clearing west, Pebble Bank south, and High Firs north with Da. Easy!'},
    {speaker:'marella',line:'Take your time, Soren. Look around you, listen to the trees, and keep all eight toes on solid bark. Oh—and take this leaf-pouch of Healing Herb from me. A sensible owl never walks out empty-taloned.',folio:'tyto_kingdom',onShow:()=>{
     setFlag('firstMeatStarted',true);
     addChronicle('First Meat Errand: Gather nest-down (Brook Clearing), river-moss (Pebble Bank), and a pitch-cone (High Fir Boughs).');
     grantHerb('RECEIVED HEALING HERB FROM MARELLA!');
    }}
   ];
   if(flags.tytoScuffleDone&&firstMeatErrandCount(flags)>=3){
    lines.push({speaker:'marella',line:'Why—you’ve already gathered down, river-moss, and your father’s pitch-cone! Climb back inside the hollow whenever you’re ready for First Meat, my dear.'});
   }
   return lines;
  },
  kluddEarlyLines(raw){
   const {flags}=ctxOf(raw);
   if(!flags.tytoOpeningSeen){
    return [
     {speaker:'kludd',line:'Wake up inside the hollow first, hatchling.'}
    ];
   }
   if(!flags.firstMeatStarted){
    return [
     {speaker:'kludd',line:'Mum’s still waiting for you by the east perch, hatchling. Come talk to me after First Meat.'}
    ];
   }
   if(!flags.tytoScuffleDone){
    return [
     {speaker:'kludd',line:'Go west to Brook Clearing and help Eglantine with Mrs. Plithiver’s errands before you even think about the outer bough.'}
    ];
   }
   const n=firstMeatErrandCount(flags);
   if(n<3){
    const left=[];
    if(!flags.errandDown)left.push('Mrs. Plithiver in Brook Clearing');
    if(!flags.errandMoss)left.push('Mistress Fernwick at Pebble Bank');
    if(!flags.errandCone)left.push('Da in the High Fir Boughs');
    return [
     {speaker:'kludd',line:'Still running Mum’s errands? Finish up with '+left.join(' and ')+'—then maybe you’ll dare look at the outer bough.'}
    ];
   }
   return [
    {speaker:'kludd',line:'You brought everything back—climb the root steps up into the hollow for your First Meat first. I’ll be waiting out here when you’re done.'}
   ];
  },
  starStoneLines(){
   return [
    {speaker:'soren',line:'Our old mossy stone beside the roots. Someone carved a ring of stars into it long before I hatched.'},
    {speaker:'soren',line:'“From King Hoole’s ember, courage burns brighter than shadow.” Da whispers that line whenever the wind turns cold. I wonder if the Great Tree of Ga’Hoole is really out there across the sea...'}
   ];
  },
  twigChestLines(opened=false){
   if(opened){
    return [{speaker:'soren',line:'Just my collection of shiny acorn caps and smooth river pebbles left inside.'}];
   }
   return [{speaker:'soren',line:'My twig chest! My shiny blue jay feather, three smooth beetles... and an extra Healing Herb Mum tucked under the lid.'}];
  }
 },

 H4:{
  id:'H4',
  title:'Three Mouthfuls',
  part:'home',
  mandatory:false,
  zone:'prologue',
  trigger:'Inspect food hollow at prologue [11,1] before capture',
  requires:[],
  setsFlags:[],
  staging:{},
  buildLines(raw){
   const {flags,setFlag}=ctxOf(raw);
   if(flags.h4FoodSeen){
    return [{speaker:'soren',line:'I don’t think that trick would fool anybody twice.'}];
   }
   return [
    {speaker:'soren',line:'That’s an awfully little piece left for Kludd.'},
    {speaker:'marella',line:'Oh, he had his piece. That’s the three mouthfuls he left behind so he could swear to your father he hadn’t eaten the whole vole himself.'},
    {speaker:'soren',line:'Doesn’t Da notice?'},
    {speaker:'marella',line:'Your father pretended not to notice yesterday. Tonight he’s going to hand Kludd the smallest mouse on the ledge and see how fast he speaks up.',onShow:()=>setFlag('h4FoodSeen',true)}
   ];
  }
 },

 H5:{
  id:'H5',
  title:'Trouble at the Brook · The Young-Owl Scuffle',
  part:'home',
  mandatory:true,
  zone:'tytoWest',
  trigger:'Enter tytoWest before tytoScuffleDone (triggers pre-scuffle -> tytoScuffle non-lethal battle -> post-scuffle)',
  requires:[],
  setsFlags:['tytoScuffleDone'],
  staging:{
   battleId:'tytoScuffle',
   nonLethal:true,
   kluddPerch:[10,2],
   eglantineSpot:[10,5],
   bullySpots:{bramble:[5,4],finch:[4,5]}
  },
  buildLines(raw){
   const {triggerCue}=ctxOf(raw);
   return [
    {speaker:'bramble',line:'Drop that shining stone, nestling! Everything on this side of the brook is ours.',stageCue:'pan-brook-scuffle'},
    {speaker:'eglantine',line:'It’s not your side! And I found it first—it’s for Soren’s First Meat!'},
    {speaker:'finch',line:'First Meat already? Let me guess—your Da’s going to tell another fireside tale about the noble Guardians of Ga’Hoole?'},
    {speaker:'bramble',line:'Everybody knows those stories are for hatchlings who can’t hunt yet. Hand over the rock before we ruffle your down!'},
    {speaker:'soren',mood:'determined',line:'Stop that! Leave her alone! Kludd—you’re right there! Why aren’t you stopping them?',stageCue:'soren-steps-in'},
    {speaker:'kludd',line:'Nobody told her to sneak off the bough, Soren. Out in the real woods, if you can’t hold what’s yours, you lose it. Go on—show them how tough a bedtime-story owl is.'},
    {speaker:'eglantine',line:'Soren! I wasn’t trying to make trouble—I just wanted to find you a star-stone!'},
    {speaker:'soren',mood:'determined',line:'Stay close to the flowering boughs where there’s cover, Egg. If they want a scuffle, they can try getting past both of us.'},
    {speaker:'bramble',line:'Hah! Look at the baby Barn Owl puffing up! Come on, Finch—let’s teach ’em both a lesson!'}
   ];
  },
  postBattleLines(raw){
   const {setFlag,addChronicle,triggerCue}=ctxOf(raw);
   return [
    {speaker:'soren',mood:'worried',line:'Are you hurt, Egg? Did they scratch your wing?',stageCue:'bullies-flee-kludd-leaves',onShow:()=>{
     setFlag('tytoScuffleDone',true);
     addChronicle('Brook Clearing: Stood up alongside Eglantine against Bramble and Finch.');
    }},
    {speaker:'eglantine',mood:'joyful',line:'Not a scratch! You should have seen Bramble’s face when we stood our ground! He thought we’d run straight back to the hollow!'},
    {speaker:'soren',line:'You held your own, too. You’ve got real Tyto talons.'},
    {speaker:'eglantine',mood:'joyful',line:'Here—I didn’t drop it. Happy First Meat, Soren. It looks like my star, only you can carry it in your down.'},
    {speaker:'soren',line:'Thank you, Egg. It’s the best thing I’ve ever been given.',stageCue:'plithiver-emerges'}
   ];
  },
  coaching:{
   turn1:'Your turn! Pick a highlighted square your talons can reach. Step onto a Flower Bough for 30% cover—and check the red outline to see where Bramble or Finch could strike.',
   menu:'Preview your action before committing: choose Attack if you are beside a bully, Healing Herb if someone gets scuffed, or Stay to hold 30% cover.',
   afterEnemy:'Watch how the bullies moved—now pick a sheltered Flower Bough, strike an adjacent bully, or steady your sister with a Herb.',
   defeat:'Back up and catch your breath, dears—try keeping to the Flower Boughs (30% cover) this time!'
  }
 },

 H6:{
  id:'H6',
  title:'Mrs. Plithiver Knows That Walk · What It Means to Be a Barn Owl',
  part:'home',
  mandatory:true,
  zone:'tytoWest',
  trigger:'Directly after H5 (or talk to Mrs. Plithiver at tytoWest [5,3])',
  requires:['tytoScuffleDone'],
  setsFlags:['tytoPlithiverCreakHeard','errandDown'],
  staging:{
   creakCue:true,
   eglantineExitEast:true
  },
  buildLines(raw){
   const {flags,setFlag,addChronicle,triggerCue}=ctxOf(raw);
   if(flags.errandDown){
    return [
     {speaker:'plithiver',line:'Keep your talons light, my dear. Mistress Fernwick is south at Pebble Bank, and your father’s waiting north on the High Firs.'}
    ];
   }
   const finish=[
    {speaker:'plithiver',line:'Now here’s the fresh aired-out down your mother asked for. Tuck it safe. If you haven’t been down to Pebble Bank yet, Mistress Fernwick is waiting by the water—and your father’s up on the High Firs.',onShow:()=>{
     setFlag('tytoPlithiverCreakHeard',true);
     setFlag('errandDown',true);
     addChronicle('Mrs. Plithiver: Taught the branch creak and gave aired nest-down (1/3).');
    }}
   ];
   return [
    {speaker:'plithiver',line:'My word! Four sets of young talons clattering over my roof like hailstones—and two of them scurrying off faster than they came! Are my two sweet owlets all in one piece?'},
    {speaker:'eglantine',line:'Soren chased Bramble and Finch right up a fir tree, Mrs. P! And I helped!'},
    {speaker:'plithiver',line:'I felt every step of it, dear. Now you scamper straight back east to your mother before she starts checking every fern in Tyto—I’ll tell her how brave you both were.'},
    {speaker:'eglantine',line:'Yes, Mrs. P! Don’t be long, Soren—First Meat is almost ready!',stageCue:'eglantine-walks-east'},
    {speaker:'soren',line:'Mrs. P... how did you know it was us out here, and not just squirrels or wind?'},
    {speaker:'plithiver',line:'Listen with your feet, Soren. Feel that? One long creak is the evening breeze bending the bough. Then—creak, creak—two short ones, close together. That’s a Barn Owl shifting his weight while he thinks up a question.',stageCue:'branch-creak-pattern'},
    {speaker:'soren',line:'Kludd shifts his feet like that too.'},
    {speaker:'plithiver',line:'Kludd doesn’t linger afterward to ask how an old blind snake knew it was him. Look at your face in the brook sometime, Soren. Do you know why a Tyto alba—a Barn Owl—wears a heart-shaped disc around its eyes?'},
    {speaker:'soren',line:'Mum says it helps us hear mice under the snow.'},
    {speaker:'plithiver',line:'More than mice, my dear. It gathers every whisper in the dark that louder owls stomp right past. Those two bullies thought being big meant shouting over everybody. Real strength—the kind your father talks about in the old Ga’Hoole stories—starts with listening. Listening to a sister who’s scared. Listening to the wood under your toes.',choices:[
     {label:'Try stepping softly on the branch',lines:[
      {speaker:'plithiver',line:'Oh, very nice! Nearly missed your second foot. That’s Barn Owl quiet.',stageCue:'soren-soft-step'},
      ...finish
     ]},
     {label:'Sit quietly beside her and feel the wind',lines:[
      {speaker:'soren',line:'There—the branch is doing the long creak now.',stageCue:'branch-long-creak'},
      {speaker:'plithiver',line:'Mm. Peaceful, isn’t it, when the wind has the whole tree to itself?'},
      ...finish
     ]}
    ]}
   ];
  }
 },

 H7:{
  id:'H7',
  title:'Mistress Fernwick at Pebble Bank · Legends & Missing Fledglings',
  part:'home',
  mandatory:true,
  zone:'tytoPebble',
  trigger:'Talk to Mistress Fernwick at tytoPebble [9,4]',
  requires:[],
  setsFlags:['errandMoss'],
  staging:{},
  buildLines(raw){
   const {flags,setFlag,addChronicle}=ctxOf(raw);
   if(flags.errandMoss){
    return [
     {speaker:'fernwick',line:'Keep your eyes open tonight, Soren, and hurry back up to your father on the High Firs before the mist thickens.'}
    ];
   }
   return [
    {speaker:'fernwick',line:'Well now—if it isn’t Noctus’s young dreamer, all the way down by the water. Mind the slick green stones, Soren; keep your talons on the dry bank.'},
    {speaker:'soren',line:'Evening, Mistress Fernwick! Mum sent me for the river-moss—tonight’s my First Meat.'},
    {speaker:'fernwick',line:'First Meat already! Seems like half a moon ago you were nothing but white fluff peeking over the sill. Here—I gathered the softest moss from the shaded bend, where it still smells like rain.'},
    {speaker:'soren',line:'Mistress Fernwick... can I ask you something? Back in the clearing, two older owlets laughed at me for liking stories of the Great Tree of Ga’Hoole. They said stories don’t keep you safe. Are the Guardians real? Or are they just tales for hatchlings?'},
    {speaker:'fernwick',line:'My grandmother swore she met a Guardian once, after an autumn ice-storm broke half the firs in the north. A big weathered owl with forged battle claws over his talons—claws hammered from real iron by a blacksmith at the Great Tree.'},
    {speaker:'soren',line:'Battle claws? To fight?'},
    {speaker:'fernwick',line:'Not to bully smaller birds, Soren—never that. My grandmother said he used those iron talons to pull three trapped owlets out of a collapsed oak before the river rose. That’s what the legends mean when they say the Guardians fly through storm and fire to mend broken things. Whether you ever cross the Sea of Hoolemere to see that Great Tree or stay right here in Tyto, a bird who keeps his gizzard true is already kin to them.'},
    {speaker:'soren',mood:'determined',line:'I want to be like that. When my flight feathers come in, I want to see the whole sky.'},
    {speaker:'fernwick',line:'And you will, little one—in good time. Just promise an old neighbor something tonight. Stay close to your parents’ boughs once the moon rises high.'},
    {speaker:'soren',line:'Why? Is there a hawk hunting late?'},
    {speaker:'fernwick',line:'I wish it were only a hawk. Two fledglings from the ridge beyond the brook went missing three nights ago. No feathers on the moss, no scuffle—just gone into the dark. Keep your eyes open, Soren, and hurry back up to your father on the High Firs before the mist thickens.',onShow:()=>{
     setFlag('errandMoss',true);
     addChronicle('Mistress Fernwick: Heard of the Guardians’ forged claws and vanished fledglings; received river-moss.');
    }}
   ];
  },
  waterlineReflectionLines(){
   return [
    {speaker:'soren',line:'I can see the underside of our branch in the water. From home, I only ever see the top.'}
   ];
  }
 },

 H8:{
  id:'H8',
  title:'Branching on the High Firs · Heritage, First Flight Denied & Da’s Fog Story',
  part:'home',
  mandatory:true,
  zone:'tytoHigh',
  trigger:'Approach Noctus on tytoHigh [7,2] across the 3 mossy branching knots',
  requires:[],
  setsFlags:['tytoLegendHeard','errandCone'],
  staging:{
   branchingKnots:[[3,5],[3,3],[6,3]],
   perchBalancePose:true,
   barkTapCue:true
  },
  introLine:{speaker:'noctus',line:'Ah—my young Barn Owl made the climb! Come across the three mossy knots, Soren. Don’t rush—feel the bark roll under your toes, crouch before you hop, and balance when you land.'},
  buildLines(raw){
   const {flags,setFlag,addChronicle,triggerCue}=ctxOf(raw);
   if(flags.errandCone){
    return [
     {speaker:'noctus',line:'Take that pitch-cone down to your mother, son. The moon’s clearing the ridge—it’s time for your First Meat inside the hollow.'}
    ];
   }
   const afterTap=[
    {speaker:'noctus',line:'She tapped twice on the fir limb, waited in the dark, and heard one little tap answer from the roots. She climbed down toward that tiny sound, and there the owlet was, upside down in a knot of twigs with one foot free.'},
    {speaker:'soren',line:'So he found her, too!'},
    {speaker:'noctus',line:'Try telling him otherwise. Remember that, Soren—whether you’re lost in fog or in a hard night: keep your name in your gizzard, and answer when somebody calls true.'},
    {speaker:'noctus',line:'Take this pitch-cone down to your mother. The moon’s clearing the ridge—it’s time for your First Meat.',folio:'gahoole_legends',onShow:()=>{
     setFlag('tytoLegendHeard',true);
     setFlag('errandCone',true);
     addChronicle('Family Legend: Two taps from the branch, one from below. Received Noctus’s pitch-cone.');
    }}
   ];
   return [
    {speaker:'noctus',line:'Well done! Not a single wobble on that third knot. And Mrs. Plithiver sent word up the trunk that you stood firm for Eglantine down by the brook.',stageCue:'branching-complete'},
    {speaker:'soren',line:'They were trying to take her pebble, Da. And they said the Guardians of Ga’Hoole weren’t real.'},
    {speaker:'noctus',line:'Let them talk. Look out past those dark ridges, Soren. That’s all of Tyto Kingdom under the stars—and far beyond the eastern hills lies a desert, and past the desert a great silver sea.'},
    {speaker:'soren',line:'Look at that forked post across the gap, Da—one ear is snapped short. You can’t see that from the hollow! Let me try gliding over to it—just once! My wings feel strong enough!',onShow:()=>setFlag('tytoShortEarSeen',true)},
    {speaker:'noctus',line:'Not yet, son. Look at your primaries—the feathers are still soft at the tips. If you jump before the wind can hold you, you’ll only grab at empty air. Wait until your flight feathers come in full, and I’ll be right beside you for your first launch.'},
    {speaker:'soren',line:'Kludd says waiting makes you weak.'},
    {speaker:'noctus',line:'Kludd thinks being fast is the same as being ready. You’re a Tyto alba, Soren—a Barn Owl of Tyto Forest. Our strength isn’t in rushing blind into the dark. It’s in our gizzard—that quiet pull inside that tells you what’s true even when the fog rolls in.'},
    {speaker:'noctus',line:'Did I ever tell you about the Guardian of Ga’Hoole who got lost in the fog?'},
    {speaker:'soren',line:'You left that part out last time! Last time she was looking for somebody.'},
    {speaker:'noctus',line:'Looking for a lost owlet, yes. She’d flown round the exact same fir three times in the mist when it occurred to her that now there were two of them lost. Do you know what she did instead of flying round a fourth?',stageCue:'noctus-bark-taps',choices:[
     {label:'Tap back once',lines:[
      {speaker:'soren',line:'Like that?',stageCue:'soren-bark-tap'},
      {speaker:'noctus',line:'Exactly like that. Two from the branch. One from below.'},
      ...afterTap
     ]},
     {label:'Ask what she heard',lines:[
      {speaker:'soren',line:'Could she hear wings in all that fog?'},
      {speaker:'noctus',line:'No wings—just wood and patience. Two from the branch. One from below.'},
      ...afterTap
     ]}
    ]}
   ];
  }
 },

 H9:{
  id:'H9',
  title:'The Evening of First Meat',
  part:'home',
  mandatory:true,
  zone:'familyNest',
  trigger:'Return inside familyNest once errandDown, errandMoss, errandCone are all true',
  requires:['errandDown','errandMoss','errandCone'],
  setsFlags:['firstMeatDone'],
  staging:{
   eveningTint:true,
   liningsVisible:true,
   kluddExitsMidScene:true,
   parentsLeaveToHunt:true
  },
  buildLines(raw){
   const {setFlag,addChronicle,triggerCue}=ctxOf(raw);
   return [
    {speaker:'marella',line:'Look at this hollow—soft down from Mrs. Plithiver, fresh moss from Mistress Fernwick, and a pitch-cone from the high canopy. You’ve walked every bough of Tyto tonight, Soren.',stageCue:'ceremony-evening-glow'},
    {speaker:'eglantine',line:'And don’t forget my star-stone! Put it right by the doorway so it catches the moon!'},
    {speaker:'noctus',line:'Tonight you take your First Meat, Soren—no longer a blind hatchling waiting in the cup, but a true young Barn Owl of Tyto. You stood up for your sister when it mattered, you kept your footing on the high bough, and you listened when the forest spoke.'},
    {speaker:'soren',line:'Thank you, Da. Thank you, Mum. I promise I’ll keep practicing until my flight feathers come in.'},
    {speaker:'kludd',line:'All this fuss over moss and a brookside shove. You’re coddling him, Da. While you’re busy reciting Guardian lullabies, other owls out there are taking whatever they want.'},
    {speaker:'noctus',line:'We don’t confuse cruelty with strength in this hollow, Kludd. You had your First Meat evening too, and I was just as proud of you.'},
    {speaker:'kludd',line:'Hmph. If you say so.',stageCue:'kludd-exits-ceremony'},
    {speaker:'marella',line:'Don’t let your brother dim tonight, little one. He’s growing faster than his temper knows what to do with. Your father and I have to go out hunting now while the voles are moving.'},
    {speaker:'soren',line:'Mistress Fernwick said two owlets went missing beyond the brook, Mum. Is that why you and Da have been so watchful?'},
    {speaker:'marella',line:'Yes, Soren. Something strange has been flying beyond the forest edge at night. Promise me you and Eglantine will stay right inside the hollow until we get back. Don’t go out on the steep outer branch—not even for a peek.',folio:'vanishing_owlets'},
    {speaker:'soren',line:'I promise, Mum.'},
    {speaker:'noctus',line:'Keep an eye on your sister, Soren. And Mrs. P will be right outside on the bough.'},
    {speaker:'marella',line:'Never forget how loved you are, my brave boy.',stageCue:'parents-leave-hunt'},
    {speaker:'eglantine',line:'Goodnight, Soren... I’m glad you’re my brother.'},
    {speaker:'kludd',speakerLabel:'Kludd · outside the doorway',line:'Soren. Come out on the bough a moment. I want to show you something.',onShow:()=>{
     setFlag('firstMeatDone',true);
     addChronicle('Evening of First Meat: Celebrated with family inside the Tyto hollow.');
    }}
   ];
  }
 },

 H10:{
  id:'H10',
  title:'Kludd at the Outer Bough · The Fall',
  part:'home',
  mandatory:true,
  zone:'prologue',
  trigger:'Talk to Kludd on prologue east lookout [11,4] after firstMeatDone',
  requires:['firstMeatDone'],
  setsFlags:['fallResolved'],
  staging:{
   outerBoughBg:'map-tyto-outer-bough.webp',
   fallTransitionTo:'tytoFloor'
  },
  buildPrompt(raw){
   const {onConfirm,onCancel}=ctxOf(raw);
   return [
    {speaker:'kludd',line:'You done celebrating? Come out on the outer bough with me. Da won’t let you see the real drop from up here—I’ll show you where the wind comes up the trunk.'},
    {speaker:'soren',line:'Mum told us not to go out on the steep branch until they get back...'},
    {speaker:'kludd',line:'I’m right here, aren’t I? One quick look, then you can hop straight back inside to your pebble. Are you coming, or are you scared?',choices:[
     {label:'Follow Kludd out onto the bough · continue the story',onChoose:()=>onConfirm(),lines:[
      {speaker:'soren',line:'All right. Just for a second—leave me enough room to turn round.'}
     ]},
     {label:'Stay in Tyto a while',onChoose:()=>onCancel(),lines:[
      {speaker:'soren',line:'Give me a minute. I’m not finished inside yet.'}
     ]}
    ]}
   ];
  },
  buildLines(raw){
   const {setFlag,triggerCue}=ctxOf(raw);
   return [
    {speaker:'soren',line:'Whoa... you can see all the way past the brook from out here! Kludd? Where did you—',stageCue:'outer-bough-stand'},
    {speaker:'soren',line:'Kludd?! Wait—my feet—!',stageCue:'outer-bough-shove-fall'},
    {speaker:'soren',line:'That’s... the bottom of our tree. My wings didn’t catch me.',stageCue:'floor-landing-thud',onShow:()=>{
     setFlag('fallResolved',true);
    }}
   ];
  }
 },

 H11:{
  id:'H11',
  title:'Under the Roots · The Capture',
  part:'home',
  mandatory:true,
  zone:'tytoFloor',
  trigger:'Start on tytoFloor [2,5] -> walk behind mossy root log [4,4] -> reach white-tipped root hollow [10,3]',
  requires:['fallResolved'],
  setsFlags:[],
  staging:{
   bridgeClipOptional:'03-shadow-under-the-roots.mp4',
   rootCoverTile:[4,4],
   rootHollowTile:[10,3],
   compositeGrip:['carrier-grip-soren-grab.webp','carrier-grip-soren-lift.webp','carrier-grip-soren-fly.webp']
  },
  openingLines(){
   return [
    {speaker:'soren',line:'Mum? Da?! I’m down here—under the tree!'},
    {speaker:'soren',line:'Something big is circling... If I tuck my wings in, I can fit under that white-tipped root!'}
   ];
  },
  exposedRetryLine:{speaker:'soren',line:'That close? I didn’t even hear it come up!'},
  buildLines(raw){
   const {triggerCue}=ctxOf(raw);
   const capture=[
    {speaker:'carrier',speakerLabel:'Strange Owl',line:'Hold still, little one.',stageCue:'carrier-lands-root'},
    {speaker:'soren',line:'Wait—you aren’t Da! My hollow’s right up above that branch!',stageCue:'carrier-grip-grab'},
    {speaker:'soren',line:'Higher, please! You’re passing our branch—you missed it!',stageCue:'carrier-grip-lift-fly'}
   ];
   return [
    {speaker:'soren',line:'A little patch of sky above the roots...',choices:[
     {label:'Call toward home',lines:[
      {speaker:'soren',line:'Da? I’m under the root with the white tip!'},
      ...capture
     ]},
     {label:'Listen for Mum’s wings',lines:[
      {speaker:'soren',line:'I’d know Mum’s wings anywhere... even from down here.'},
      ...capture
     ]}
    ]}
   ];
  }
 },

 H12:{
  id:'H12',
  title:'Over the Firs · Transport & Meeting Gylfie',
  part:'home',
  mandatory:true,
  zone:'tytoFloor',
  trigger:'Immediately after H11 lift-off -> night-sky transport parallax -> lands at St. Aegolius intake',
  requires:['fallResolved'],
  setsFlags:[],
  staging:{
   compositeSoren:'carrier-grip-soren-fly.webp',
   compositeGylfie:'carrier-grip-gylfie-fly.webp',
   landingTarget:'chapter'
  },
  buildLines(raw){
   const {triggerCue}=ctxOf(raw);
   return [
    {speaker:'soren',line:'My mother will go looking for me under the tree. She won’t know they carried me off.',stageCue:'transport-flight'},
    {speaker:'carrier',line:'Quiet. Then she won’t get in our way.'},
    {speaker:'soren',mood:'worried',line:'Wait—I lost sight of our tree! I didn’t even see which way we turned...'},
    {speaker:'small_owl',line:'I saw which way we turned. Don’t point—they’ll cuff you if you squirm.',stageCue:'transport-pair-gylfie'},
    {speaker:'soren',line:'You did? Can you still see the big fir that sticks up higher than the others?'},
    {speaker:'small_owl',line:'There are about a hundred of them, and we’re already past the ridge. I can’t see your hollow anymore, but I’ll remember the way we came. South-east by the bright hunter star—then east over the rocks.'},
    {speaker:'soren',mood:'worried',line:'What if they put us somewhere dark where we can’t see each other?'},
    {speaker:'small_owl',line:'Then listen for me. My name’s Gylfie. If you hear me call, tell me yours.'},
    {speaker:'soren',line:'It’s Soren. I’ll answer.'},
    {speaker:'gylfie',mood:'determined',line:'Good. Don’t forget it, Soren—no matter what they try to call you when we land.'},
    {speaker:'soren',line:'Two from the branch. One from below.'},
    {speaker:'gylfie',line:'Are you counting the wingbeats?'},
    {speaker:'soren',line:'No... keeping my place in a story my father told me.'},
    {speaker:'soren',mood:'worried',line:'Gylfie?!',stageCue:'transport-descend-canyon'},
    {speaker:'gylfie',speakerLabel:'Gylfie · from above',line:'Still here, Soren. Feet ready—stone coming up.'}
   ];
  }
 },

 /* =========================================================================
  * PART TWO · ST. AEGOLIUS CANYON (A1–A14)
  * ========================================================================= */
 A1:{
  id:'A1',
  title:'Make a Mark · Intake & First Sight of Grimble',
  part:'st_aggie',
  mandatory:true,
  zone:'chapter',
  trigger:'Arrival on chapter [1,4] after H12 transport',
  requires:['fallResolved'],
  setsFlags:['aggieIntakeSeen'],
  staging:{
   gylfieEnterPath:[[2,6],[2,5],[1,5]],
   grimbleLeadPath:[[5,4],[4,4],[4,3],[3,2]]
  },
  buildLines(raw){
   const {setFlag,triggerCue}=ctxOf(raw);
   return [
    {speaker:'registrar',line:'One arrival.'},
    {speaker:'soren',line:'Two. You missed her.'},
    {speaker:'registrar',line:'I didn’t ask how many.'},
    {speaker:'gylfie',enter:{id:'gylfie',path:[[2,6],[2,5],[1,5]]},line:'You didn’t have to ask. You just wrote it wrong.'},
    {speaker:'registrar',line:'Quiet, both of you. Names stay outside the canyon rim. In here you answer to your number—47-2 for the Barn Owl, 47-3 for the little one. Step left of the white line and follow the Boreal owl to the sleeping ledges.'},
    {speaker:'grimble',line:'This way. Keep your wings tucked and your beaks shut.',stageCue:'grimble-escort-step'},
    {speaker:'soren',line:'Would it have been better if I hadn’t said anything?'},
    {speaker:'gylfie',line:'No. I liked that you noticed. And did you see that Boreal owl’s eyes? He didn’t even write our numbers down.'},
    {speaker:'soren',line:'He wears their collar-mark, Gylfie. He works for the ones who took us.'},
    {speaker:'gylfie',line:'I know. Don’t trust him—just watch him. Come on, let’s see where they’re putting us.',onShow:()=>setFlag('aggieIntakeSeen',true)}
   ];
  }
 },

 A2:{
  id:'A2',
  title:'Separate Rows · A Name in the Dark',
  part:'st_aggie',
  mandatory:true,
  zone:'chapter',
  trigger:'Inspect sleeping ledge at chapter [3,2] before aggieRollCallDone',
  requires:['aggieIntakeSeen'],
  setsFlags:['aggieSleepingLedgeSeen','aggieRollCallDone'],
  staging:{
   moonWashCue:true,
   separateRows:{soren:[5,3],gylfie:[2,3]}
  },
  buildLines(raw){
   const {setFlag,triggerCue}=ctxOf(raw);
   return [
    {speaker:'soren',line:'Look—somebody wore a hollow in the rock just about your size, Gylfie.',onShow:()=>setFlag('aggieSleepingLedgeSeen',true)},
    {speaker:'gylfie',line:'Clearly it’s been waiting for an exceptionally important Elf Owl. Wait... it’s colder than it looks. Soren? Why are all those other owlets standing out in the open light without blinking?'},
    {speaker:'attendant',speakerLabel:'Attendant · above the ledge',line:'Roll call! Out of the crevices—faces to the moon! Spread apart—no huddled pairs!',stageCue:'roll-call-separate'},
    {speaker:'attendant',speakerLabel:'Attendant · above the ledge',line:'Eyes up. When you hear your number, repeat it clearly. Forty-seven-one...',stageCue:'moon-haze-creep'},
    {speaker:'soren',mood:'worried',line:'Gylfie... that owl in front of me won’t stop saying her number... My head feels like it’s full of river-fog...'},
    {speaker:'attendant',speakerLabel:'Attendant · above the ledge',line:'Forty-seven-two! Eyes to the moon! Answer!'},
    {speaker:'soren',line:'Forty... seven...'},
    {speaker:'gylfie',mood:'determined',speakerLabel:'Gylfie · across the shadow',line:'Soren! Don’t look up! Look at your toes—tell me your name!',stageCue:'moon-haze-break'},
    {speaker:'soren',line:'Soren! My name is Soren—and yours is Gylfie!'},
    {speaker:'gylfie',line:'That’s right! You promised you’d answer! Now stay low—see those two big mossy boulders down by the water? The moonlight doesn’t reach behind them!',onShow:()=>setFlag('aggieRollCallDone',true)}
   ];
  }
 },

 A3:{
  id:'A3',
  title:'The Line Under the Moon',
  part:'st_aggie',
  mandatory:true,
  zone:'chapter',
  trigger:'Directly after A2 -> choose route -> walk to mossy boulder shelter [3,5] or [9,5]',
  requires:['aggieRollCallDone'],
  setsFlags:['aggieMoonDone','aggieMoonPuzzleDone'],
  staging:{
   grimbleRimSpot:[7,2],
   grimbleLookAwayCue:true,
   panToPelletStairs:[7,6]
  },
  buildLines(raw){
   const {onConfirm}=ctxOf(raw);
   return [
    {speaker:'soren',line:'How do we get past that moonlight without the Attendant spotting us?',choices:[
     {label:'Take the shady path on the left',onChoose:()=>onConfirm('shade'),lines:[
      {speaker:'gylfie',line:'Hug the dark wall and head for the left mossy boulder. I’ll stay right behind your wing—keep us off that pale patch.'}
     ]},
     {label:'Let Gylfie guide us right',onChoose:()=>onConfirm('guide'),lines:[
      {speaker:'gylfie',line:'I can see a thin shadow seam around the far side. Follow my tail—one step at a time to the right-hand boulder.'}
     ]},
     {label:'Cross the light holding onto Da’s Fog Story',onChoose:()=>onConfirm('story'),lines:[
      {speaker:'soren',line:'Two from the branch. One from below.'},
      {speaker:'gylfie',line:'Keep telling it under your breath as we cross! They can’t stuff a number into our heads while our beaks are full of your father’s story!'}
     ]}
    ]}
   ];
  },
  exposedWarningLine:{speaker:'gylfie',line:'Soren! That’s the open light—come back to the shadow with me!'},
  storyMidCrossingLine:{speaker:'gylfie',line:'One from below! I heard you, Soren—it worked! Now quick, behind the mossy boulder!'},
  completionLines(raw){
   const {setFlag,triggerCue}=ctxOf(raw);
   return [
    {speaker:'attendant',speakerLabel:'Attendant · far off',line:'Count complete! Down to the Pellet Pits for sorting shift!',stageCue:'grimble-looks-away'},
    {speaker:'soren',line:'Gylfie... that Boreal owl saw us leave the line. He looked right at us—and didn’t call the Attendant.'},
    {speaker:'gylfie',line:'I saw that too. Maybe he didn’t care... or maybe he didn’t want us blinking. Come on—everybody’s heading down the stairwell to the Pellet Pits. If we’re late, we’ll draw twice as much attention.',stageCue:'pan-pellet-stairs',onShow:()=>{
     setFlag('aggieMoonDone',true);
     setFlag('aggieMoonPuzzleDone',true);
    }}
   ];
  }
 },

 A4:{
  id:'A4',
  title:'The Pellet Pits Shift · Sorter, Beanpole & Grimble Steps In',
  part:'st_aggie',
  mandatory:true,
  zone:'stAggiePits',
  trigger:'Climb down recessed stairwell chapter[7,6] -> sort 3 pellet heaps + talk to Sorter/Beanpole',
  requires:['aggieMoonDone'],
  setsFlags:['aggiePitsShiftDone'],
  staging:{
   stairEntry:[7,6],
   heaps:[[4,5],[7,5],[10,5]]
  },
  sorterLines(seen=false){
   if(seen){
    return [{speaker:'sorter',line:'Keep a bit of the wondering for yourself.'}];
   }
   return [
    {speaker:'soren',line:'Excuse me... why do they make us pull every single pellet apart? What are they even looking for in all these bones?'},
    {speaker:'sorter',line:'They don’t tell us. Only that the piles have to be even, and the little shiny flecks go in the tin dish.'},
    {speaker:'soren',line:'How long have you been down here?'},
    {speaker:'sorter',line:'Long enough to know how many bones there are in a meadow vole without counting. Before I came here, I used to pull pellets apart just to see what was inside. Nobody had to tell me to count the bones. Funny. Now that it’s all I do, I can’t remember the last time I found something I wanted to show anybody.'},
    {speaker:'soren',line:'I’m sorry... I didn’t mean to—'},
    {speaker:'sorter',line:'Don’t be sorry, young one. Just keep a bit of your wondering for yourself. Don’t let them turn it into a chore.'}
   ];
  },
  beanpoleLines(seen=false){
   if(seen){
    return [{speaker:'beanpole',line:'They called me Beanpole before I got tall. It’d be a pity to waste it now.'}];
   }
   return [
    {speaker:'beanpole',line:'Look at this one. Bent right in the middle. Won’t lie flat in any of their neat little rows.'},
    {speaker:'gylfie',line:'What do you suppose the mouse did with a crooked bone like that?'},
    {speaker:'beanpole',line:'Walked, I suppose. They called me Beanpole before I got tall. Feels like it’d be a pity to waste a good name on straight lines.'}
   ];
  },
  heapLines(count){
   if(count===1)return [{speaker:'soren',line:'First heap sorted—tiny mouse skulls in one row, ribs in the next...'}];
   if(count===2)return [{speaker:'gylfie',line:'Two heaps done. Look how smooth these gray pellets are—every owl in the canyon works down here.'}];
   return [{speaker:'soren',line:'Third heap finished. My beak is full of dust.'}];
  },
  buildLines(raw){
   const {setFlag,addChronicle,triggerCue}=ctxOf(raw);
   return [
    {speaker:'soren',line:'Gylfie, this doesn’t make any sense. Why would an academy snatch owlets from Tyto and the desert just to sort old mouse bones? What are they hiding down here?'},
    {speaker:'overseer',line:'Forty-seven-two! Who gave you leave to ask questions on the floor?! Questions mean you didn’t stare long enough at roll call! Come here—you’ll stand an extra hour in the open moon!',stageCue:'overseer-stalks-in'},
    {speaker:'grimble',line:'My fault, Overseer. I told forty-seven-two to call out if his basket was short a sorting dish. He was just answering me.',stageCue:'grimble-steps-between'},
    {speaker:'overseer',line:'You’ve got a soft beak lately, Grimble. Mind your own shift or I’ll put you back on the pits with your primaries clipped. Take your pair back up to the ledges—shift’s over.'},
    {speaker:'grimble',line:'Up the stairs. Now. And learn to whisper before you get us all blinking.',stageCue:'grimble-climbs-stairs'},
    {speaker:'soren',line:'He lied for me, Gylfie. He took the Overseer’s tongue-lashing so I wouldn’t get moon-blinked.'},
    {speaker:'gylfie',line:'Twice now he’s kept us out of trouble. Come on—let’s get back up to our sleeping ledge before the guards lock the pit gate.',onShow:()=>{
     setFlag('aggiePitsShiftDone',true);
     addChronicle('Pellet Pits: Met the Sorter and Beanpole; Grimble covered for Soren before the Overseer.');
    }}
   ];
  }
 },

 A5:{
  id:'A5',
  title:'Two Homes in the Dark',
  part:'st_aggie',
  mandatory:true,
  zone:'chapter',
  trigger:'Return to sleeping ledge chapter[3,2] after aggiePitsShiftDone',
  requires:['aggiePitsShiftDone'],
  setsFlags:['aggieHomeTalkDone'],
  staging:{
   gylfieIdleDuringDialogue:true
  },
  buildLines(raw){
   const {setFlag}=ctxOf(raw);
   return [
    {speaker:'soren',line:'My toes are numb from standing on cold stone all night. Everything in Tyto is wood and moss and pine needles.'},
    {speaker:'gylfie',line:'Where I’m from, there isn’t a fir tree for a hundred leagues. In the Desert of Kuneer, my family lives inside a giant saguaro cactus—hollowed out by woodpeckers before I hatched. The sand stays warm half the night after the sun goes down.'},
    {speaker:'soren',line:'A cactus? Doesn’t it poke you?'},
    {speaker:'gylfie',line:'Only if you try to land on the outside like a clumsy Barn Owl. Inside it’s cool and quiet, and when you poke your head out the entrance hole, there aren’t any canyon walls blocking the stars. You can see the whole sky from rim to rim.'},
    {speaker:'soren',line:'My little sister Eglantine has one single star she watches through a knothole in our bark. She makes me duck every evening because my head gets in the way... Gylfie, what if we can’t get back? Neither of us can even fly yet.'},
    {speaker:'gylfie',line:'Then we learn—or we climb. Listen to me, Soren. Back in the air, I tracked the turns we made from Tyto, but down inside these canyon walls I can only see a thin slice of sky. If we can sneak up to that Upper Watchtower above the northern steps, I can read the constellations and figure out which way Tyto and Kuneer actually lie.'},
    {speaker:'soren',line:'And if a guard catches us up there?'},
    {speaker:'gylfie',line:'Then we move quiet—like you said Barn Owls do. Let’s wait until the lantern passes the arch, then climb north.',onShow:()=>setFlag('aggieHomeTalkDone',true)}
   ];
  }
 },

 A6:{
  id:'A6',
  title:'The Watchtower & the Stars · Grimble’s Truth',
  part:'st_aggie',
  mandatory:true,
  zone:'stAggieWatch',
  trigger:'Climb chapter[7,1] -> reach parapet on stAggieWatch [7,4] / talk to Grimble [7,2]',
  requires:['aggieHomeTalkDone'],
  setsFlags:['aggieWatchTruthDone'],
  staging:{
   constellationGaze:true,
   grimbleRevealFrom:[7,2]
  },
  buildLines(raw){
   const {setFlag,addChronicle,triggerCue}=ctxOf(raw);
   return [
    {speaker:'gylfie',line:'There! Look past that jagged tooth of rock—that’s the tip of the Golden Talons, and the bright hunter star just left of it. Tyto Forest is back west over the high crags... and that pale flat haze to the east—that’s desert air! That’s the way toward Kuneer!',stageCue:'watchtower-stars'},
    {speaker:'soren',line:'We’re not lost anymore, Gylfie! If only we could clear that eastern cleft—'},
    {speaker:'grimble',line:'You two are terrible at sneaking. Even an old half-deaf Boreal owl heard your toes on the ladder.',stageCue:'grimble-watch-step'},
    {speaker:'soren',line:'Go ahead and call the Overseer, then! You came with the ones who took us—you wear their mark!'},
    {speaker:'grimble',line:'Yes. I did that work. You don’t owe me an easier name for it.'},
    {speaker:'gylfie',line:'Then why didn’t you turn us in at roll call? And why did you lie to the Overseer for Soren down in the pits?'},
    {speaker:'grimble',line:'Because years ago, they brought me into this canyon the exact same way they brought you—with a pair of talons clamped round my shoulders and a family I never got back to. I fought them until my primaries were ragged and my head was full of moon-fog. Then I gave up and took a guard post so I could survive. I told myself nobody ever gets out of St. Aegolius.'},
    {speaker:'soren',line:'Then... what do you want from us?'},
    {speaker:'grimble',line:'To see two owlets get out while they still know their own names. Before this place turns you into empty shells like that poor Sorter down in the pits.'},
    {speaker:'gylfie',line:'We can’t walk out through the guards, Grimble. And neither of us knows how to fly yet.'},
    {speaker:'grimble',line:'I know. That’s why you’re going to meet me down on the low sheltered shelf beside the eastern boulders after the next work shift. Don’t come together in plain sight, and don’t tell a soul. Come if you want to learn what wings are actually for.',stageCue:'grimble-leaves-watch'},
    {speaker:'soren',line:'He really wants to help us, Gylfie.'},
    {speaker:'gylfie',line:'Watch him carefully—and listen to everything he knows. Let’s get back down to the low shelf before the patrol changes.',folio:'st_aegolius_canyon',onShow:()=>{
     setFlag('aggieWatchTruthDone',true);
     addChronicle('Upper Watchtower: Gylfie read the stars; Grimble offered to teach flight at the low shelf.');
    }}
   ];
  }
 },

 A7:{
  id:'A7',
  title:'The Feather Over the Crack',
  part:'st_aggie',
  mandatory:true,
  zone:'chapter',
  trigger:'Walk onto the low sheltered shelf chapter[6,6] beside the painted basalt crack [5,6] after aggieWatchTruthDone',
  requires:['aggieWatchTruthDone'],
  setsFlags:['featherLessonSeen'],
  staging:{
   crackTile:[5,6],
   sorenSpot:[4,6],
   gylfieSpot:[4,5],
   grimbleHideSpot:[6,5],
   featherPath:{enterFrom:[3,6],skimTo:[4,6],catchAt:[5,6],risePx:56,hoverMs:1200},
   visualBeforeDialogue:true
  },
  buildLines(raw){
   const {setFlag,addChronicle}=ctxOf(raw);
   const afterWingLift=[
    {speaker:'soren',line:'Whoa—! The outside feather moved first! It tickles—like something pushing gently under my wing!',stageCue:'soren-wing-lift'},
    {speaker:'grimble',line:'That’s the wind doing the work for you, lad. Owls don’t bully the sky into holding them up—you find where the air is rising and let it carry your weight. Go on, little one—your turn.'},
    {speaker:'gylfie',line:'All right. Either I have a faulty wing, or I’m standing behind a very tall Barn Owl.'},
    {speaker:'soren',line:'Oh! Sorry!',stageCue:'soren-steps-aside-gylfie-lift'},
    {speaker:'gylfie',line:'There! It feels like a warm breath pushing right up underneath my wing!'},
    {speaker:'grimble',line:'Remember that exact feeling in your shoulders, both of you. When you’re out over open air, don’t panic—feel for the lift. Rest tonight; tomorrow after sorting shift, we try it with both feet off the stone.',onShow:()=>{
     setFlag('featherLessonSeen',true);
     addChronicle('Feather Lesson: Grimble showed the rising air over the crack; both owlets felt the wind lift their wings.');
    }}
   ];
   return [
    {speaker:'soren',line:'Gylfie... look! What is that feather doing?! It isn’t falling!',stageCue:'feather-whoosh-rise-hover'},
    {speaker:'gylfie',line:'There’s nothing holding it up—it just shot straight into the air! How is one loose feather flying when neither of us can get an inch off the stone?!'},
    {speaker:'grimble',line:'See that feather rise? There’s air coming up through the crack. Hold a wing over it. Feel how it lifts?',stageCue:'grimble-wing-block-release',choices:[
     {label:'Hold a wing over the crack',lines:afterWingLift}
    ]}
   ];
  }
 },

 A8:{
  id:'A8',
  title:'A Flight the Width of a Wing',
  part:'st_aggie',
  mandatory:true,
  zone:'chapter',
  trigger:'Next practice at low shelf chapter[6,6] after featherLessonSeen -> playable glide to white-chip shelf [11,7]',
  requires:['featherLessonSeen'],
  setsFlags:['flightGlideDone'],
  staging:{
   launchTile:[6,6],
   targetShelf:[11,7],
   safeFloor:[9,7]
  },
  buildLines(raw){
   const {setFlag,triggerCue,onConfirm}=ctxOf(raw);
   const landSuccess=[
    {speaker:'gylfie',line:'You can straighten up now, Soren. You made it.',stageCue:'glide-land-white-chip'},
    {speaker:'soren',line:'I know. I just wanted to feel where I landed.'},
    {speaker:'grimble',line:'Not bad for two fledglings who were picking mouse bones yesterday. One more lesson—tomorrow we teach you how to turn in tight rock.',onShow:()=>{
     setFlag('flightGlideDone',true);
     onConfirm('landed');
    }}
   ];
   return [
    {speaker:'soren',line:'Grimble... when I went off our branch back home, I flapped as hard as I could and tried to grab the air. It felt like falling through water.'},
    {speaker:'grimble',line:'And did you catch any air by grabbing at it?'},
    {speaker:'soren',line:'Not a featherful.'},
    {speaker:'grimble',line:'Then don’t grab this time. Open into the draft you felt yesterday, keep your head up, and pick a spot to put your feet. Just that shelf across the dip—if you come up short, you land soft on the ridge two hops down.'},
    {speaker:'gylfie',line:'I’ll take the narrow end with the white chip. You take the broad rock beside it.',choices:[
     {label:'Glide onto the far shelf',lines:landSuccess},
     {label:'Try a short hop first',lines:[
      {speaker:'grimble',line:'You found the floor. Now find the shelf.',stageCue:'glide-short-hop'},
      {speaker:'soren',line:'The floor found me. All right—eyes on the far shelf this time!'},
      ...landSuccess
     ]},
     {label:'Practice with Grimble',lines:[
      {speaker:'grimble',line:'Watch my shoulders—open wide, don’t snap downward, and keep your eyes on the white chip. Now you.',stageCue:'grimble-glide-demo'},
      ...landSuccess
     ]}
    ]}
   ];
  }
 },

 A9:{
  id:'A9',
  title:'Taking the Turn',
  part:'st_aggie',
  mandatory:true,
  zone:'chapter',
  trigger:'Third flight practice at chapter[6,6] after flightGlideDone -> unlocks flightUnlocked',
  requires:['flightGlideDone'],
  setsFlags:['flightUnlocked','aggieGrimbleMet'],
  staging:{
   turnPreviewOverlay:true,
   gylfieBankDemo:true
  },
  buildLines(raw){
   const {setFlag,addChronicle,triggerCue}=ctxOf(raw);
   const wideTurnSuccess=[
    {speaker:'grimble',line:'Where did I tell you to turn, lad?',stageCue:'soren-wide-turn-land'},
    {speaker:'soren',line:'You didn’t.'},
    {speaker:'grimble',line:'Exactly. You felt the wall and took the room you needed.'},
    {speaker:'system',line:'Soren and Gylfie can fly.',onShow:()=>{
     setFlag('flightUnlocked',true);
     setFlag('aggieGrimbleMet',true);
     addChronicle('First Flight: Soren and Gylfie learned to ride the updraft and turn cleanly in the canyon.');
    }}
   ];
   return [
    {speaker:'grimble',line:'I can show you how a Boreal owl turns, Soren, but you haven’t got my wings. Watch Gylfie.',stageCue:'gylfie-tight-turn-demo'},
    {speaker:'gylfie',line:'I can pivot right inside that notch—I’m tiny! You’ve got wider wings, Soren; you need room to sweep.'},
    {speaker:'soren',line:'What happens if I try turning where you turned?'},
    {speaker:'gylfie',line:'Then I’ll have to explain to an enormous Barn-Owl-shaped dent in the rock why I gave it terrible advice.',choices:[
     {label:'Pick the wide turn',lines:wideTurnSuccess},
     {label:'Try the tight turn',lines:[
      {speaker:'soren',line:'Right. I would very much like to remain owl-shaped. Taking the wide arc instead!',stageCue:'soren-tight-preview'},
      ...wideTurnSuccess
     ]}
    ]}
   ];
  }
 },

 A10:{
  id:'A10',
  title:'What It Costs',
  part:'st_aggie',
  mandatory:true,
  zone:'chapter',
  trigger:'Immediately after A9 (or approaching chapter[7,3] guard notch after flightUnlocked)',
  requires:['flightUnlocked'],
  setsFlags:['aggieGrimbleBeaten'],
  staging:{
   guardSpot:[7,2],
   owletsHideSpot:[5,5],
   grimbleStepOut:[7,4],
   grimbleNotchedWingAfter:true
  },
  buildLines(raw){
   const {setFlag,addChronicle,triggerCue}=ctxOf(raw);
   return [
    {speaker:'grimble',line:'Behind that boulder—don’t breathe!',stageCue:'patrol-swoops-rim'},
    {speaker:'guard',line:'Who’s creeping down by the cleft?! Oh—it’s you, Grimble. You’re off your watch post again. Who were you talking to down here?'},
    {speaker:'grimble',line:'Nobody. Loose rock slid off the rim—I came down to check the footing.'},
    {speaker:'guard',line:'You think I’m blind, old man? The Overseer warned you in the pits!',stageCue:'guard-strikes-grimble'},
    {speaker:'guard',line:'One more slip—one stray feather out of place—and I’ll haul you straight to the clipping block myself. Get back to your post.',stageCue:'guard-leaves-rim'},
    {speaker:'soren',line:'Grimble! Your wing—he tore your primaries!',stageCue:'owlets-rush-grimble'},
    {speaker:'gylfie',line:'Here—we have a bit of Healing Herb tucked away—let us press it on—'},
    {speaker:'grimble',line:'Save your herbs for the canyon, little one. It’s only a torn feather and a bruised shoulder—I’ve had worse. Listen to me: they’re watching me now. We don’t have another week to practice. Tonight is the night you go.'},
    {speaker:'soren',line:'Tonight?! You mean we go—all three of us!'},
    {speaker:'grimble',line:'Come down to the shelf. Let me draw the canyon narrows in the dust before the moon reaches the middle wall.',onShow:()=>{
     setFlag('aggieGrimbleBeaten',true);
     addChronicle('What It Costs: Grimble took a Patrol Guard’s strike to keep Soren and Gylfie hidden.');
    }}
   ];
  }
 },

 A11:{
  id:'A11',
  title:'One More Shadow',
  part:'st_aggie',
  mandatory:false,
  zone:'chapter',
  trigger:'Optional side quest unlocked after aggieWatchTruthDone (watch clue -> pits tracks -> pocket [3,1] -> refuge [10,6])',
  requires:['aggieWatchTruthDone'],
  setsFlags:['aggieRescueDone'],
  staging:{optionalEscort:true},
  buildLines(){
   return [
    {speaker:'captive',line:'I can sleep sideways.'},
    {speaker:'soren',line:'Is that how you usually sleep?'},
    {speaker:'captive',line:'I don’t know. I’ve never had room to try.'},
    {speaker:'gylfie',line:'We’ll leave you the middle.'},
    {speaker:'captive',line:'There’s moss on the lip. Take some for your feet. You did all that walking.'}
   ];
  }
 },

 A12:{
  id:'A12',
  title:'The Plan in the Grit',
  part:'st_aggie',
  mandatory:true,
  zone:'chapter',
  trigger:'Talk to Grimble at chapter[6,6] low shelf after aggieGrimbleBeaten',
  requires:['aggieGrimbleBeaten'],
  setsFlags:['aggiePlanSeen'],
  staging:{
   gritMapOverlay:true,
   givesHerb:true
  },
  buildLines(raw){
   const {setFlag,grantHerb,triggerCue}=ctxOf(raw);
   return [
    {speaker:'grimble',line:'Look closely at the dust—this is the canyon narrows just past the eastern gate. Three full-grown Patrol Guards hold the far side.',stageCue:'grit-map-open'},
    {speaker:'grimble',line:'Right across the middle bridge falls a pale strip of moonlight. There is not a scrap of cover on that stone—if a fledgling steps into that silver light, every guard in the narrows will spot you and close in. Stay off it.',stageCue:'grit-map-moon'},
    {speaker:'grimble',line:'Your friends are these jagged rocks and mossy perches. Tuck into a mossy perch and the dark stone hides your silhouette—even a trained patrol guard struggles to land a clean strike on an owl in deep cover.',stageCue:'grit-map-cover'},
    {speaker:'gylfie',line:'Look at the bottom wall—there’s a low passage running underneath the center bridge. If the guards stay near the middle, we can hop perch to perch along the south ledge!'},
    {speaker:'grimble',line:'Sharp eyes, Elf Owl. And remember the single rule that matters tonight: you do not win by fighting three grown patrol guards. Use Gylfie’s Echo cry to rattle a guard if one gets close, keep to the mossy perches, and get both of you through that eastern cleft exit. Once you clear the notch, the updraft will carry you right out into the night.',stageCue:'grit-map-exit'},
    {speaker:'soren',line:'What about your wing, Grimble? Can you make the wide turn with those torn primaries?'},
    {speaker:'grimble',line:'Don’t worry about my wings until we reach the gate. Meet me at the eastern cleft when you’re both ready. Take a breath if you need one—and grab that pouch of herbs I stashed behind the boulder if you haven’t already.',stageCue:'grit-map-close',onShow:()=>{
     setFlag('aggiePlanSeen',true);
     grantHerb('RECEIVED HEALING HERB FROM GRIMBLE!');
    }}
   ];
  }
 },

 A13:{
  id:'A13',
  title:'On the Eve of Leaving',
  part:'st_aggie',
  mandatory:false,
  zone:'chapter',
  trigger:'Optional quiet talks with Grimble or Gylfie after aggiePlanSeen and before A14',
  requires:['aggiePlanSeen'],
  setsFlags:[],
  staging:{},
  buildLines(raw){
   return ACT1_SCENES.A13.grimbleLines(raw);
  },
  grimbleLines(raw){
   const {flags,setFlag}=ctxOf(raw);
   if(flags.aggieGrimbleEveSeen){
    return [{speaker:'grimble',line:'Low enough she can climb back without you. Little sisters like that.'}];
   }
   return [
    {speaker:'soren',line:'Grimble? When I get home to Tyto... may I tell my little sister who taught me to fly?'},
    {speaker:'grimble',line:'She learning to fly too?'},
    {speaker:'soren',line:'She’ll want to jump straight off the sill the second I tell her I can.'},
    {speaker:'grimble',line:'Then you take her to a low branch first, Soren. Low enough she can climb back up by herself if she misses. Do that before you tell her my name.',onShow:()=>setFlag('aggieGrimbleEveSeen',true)}
   ];
  },
  gylfieLines(raw){
   const {flags,setFlag}=ctxOf(raw);
   if(flags.aggieGylfieEveSeen){
    return [{speaker:'gylfie',line:'Better. It looked a lot wider when I was the only one afraid.'}];
   }
   return [
    {speaker:'gylfie',line:'I’ve been measuring the canyon mouth with my eyes. I’d have to lie end-to-end rather an alarming number of times to reach the other side.'},
    {speaker:'soren',line:'Do you want me to measure it in Sorens instead?'},
    {speaker:'gylfie',line:'No. I wanted you to say it scares you too.'},
    {speaker:'soren',line:'It scares me too, Gylfie.'},
    {speaker:'gylfie',line:'Good. It looked a lot wider when I was the only one afraid.',onShow:()=>setFlag('aggieGylfieEveSeen',true)}
   ];
  }
 },

 A14:{
  id:'A14',
  title:'The Signal to Go',
  part:'st_aggie',
  mandatory:true,
  zone:'chapter',
  trigger:'Approach eastern canyon gate chapter[11,3] / [12,2..4] after aggiePlanSeen',
  requires:['aggiePlanSeen'],
  setsFlags:[],
  staging:{
   postConfirmClip:'05-patrol-at-the-narrows.mp4',
   launchBattle:'chapter.battle'
  },
  buildLines(raw){
   const {flags,setFlag,onConfirm,onCancel}=ctxOf(raw);
   const confirmChoice={
    label:'Go together',
    onChoose:()=>onConfirm(),
    lines:[
     {speaker:'grimble',line:'Soren. Gylfie.'},
     {speaker:'grimble',line:'Good. Don’t ever answer to a number again. Now off you go.'}
    ]
   };
   const waitChoice={
    label:'Not yet',
    onChoose:()=>onCancel(),
    lines:[
     {speaker:'gylfie',line:'Tell me when, Soren. I’m right here.'}
    ]
   };
   if(flags.a14FarewellHeard){
    return [
     {speaker:'grimble',line:'Ready for the narrows, both of you?',choices:[confirmChoice,waitChoice]}
    ];
   }
   return [
    {speaker:'grimble',line:'See that notch with the sky in it? Beyond it, the cliff drops away into open air. Both of you go that far—don’t stop until your wings catch the draft.'},
    {speaker:'gylfie',line:'There’s room right behind me for you, Grimble. We can take it slow.'},
    {speaker:'grimble',line:'There’s room for a patrol guard right behind you too, little one. With this notched wing I can’t outfly their scouts—I’d only drag them onto your tails. I’m staying on this side of the cleft.'},
    {speaker:'soren',line:'No! You taught us to fly—you gave us back our names! I want another answer, Grimble!'},
    {speaker:'grimble',line:'So do I, lad.',onShow:()=>setFlag('a14FarewellHeard',true),choices:[confirmChoice,waitChoice]}
   ];
  }
 },

 /* =========================================================================
  * PART THREE · CANYON ESCAPE & STAR-MIRROR OASIS (C1–C7)
  * ========================================================================= */
 C1:{
  id:'C1',
  title:'On the Battle Map · Moonlight & Cover',
  part:'canyon_oasis',
  mandatory:true,
  zone:'chapter.battle',
  trigger:'Battle start before Round 1 on map-ch1-canyon.webp',
  requires:['aggiePlanSeen'],
  setsFlags:[],
  staging:{
   pulseTiles:{
    moon:[[6,4],[7,4],[8,4],[9,4],[10,4],[11,4]],
    cover:[[4,5],[5,8],[11,8],[10,5],[12,2]],
    exit:[[15,2]]
   }
  },
  buildLines(raw){
   const {triggerCue}=ctxOf(raw);
   return [
    {speaker:'grimble',line:'There it is—the pale moonlight strip right across the middle bridge. And your mossy perches along the low dark ledges leading up to the east cleft.',stageCue:'canyon-pulse-landmarks'},
    {speaker:'gylfie',line:'All three guards are watching the lanes! If we cross the lower shelf right now, the southern scout will cut us off!'},
    {speaker:'grimble',line:'Wait in the shadow until they turn. The second the lower ledge opens—fly.'}
   ];
  }
 },

 C2:{
  id:'C2',
  title:'Grimble Steps Into the Light · The Stand & Fall',
  part:'canyon_oasis',
  mandatory:true,
  zone:'chapter.battle',
  trigger:'Immediately after C1 on the live battle map (scriptedOpening)',
  requires:['aggiePlanSeen'],
  setsFlags:['canyonGrimbleFell'],
  staging:{
   grimbleStepTo:[7,4],
   guardAlertAndConverge:{guard1:[8,4],guard2:[9,4],guard3:[7,5]},
   grimbleCounterStrike:true,
   grimbleFallSprite:'battle-grimble-fall.webp',
   grimbleFallTile:[7,4]
  },
  buildLines(raw){
   const {setFlag,triggerCue}=ctxOf(raw);
   return [
    {speaker:'grimble',line:'Hoo! Over here, you moon-blinked crows! Looking for someone off his post?',stageCue:'grimble-steps-into-moonlight'},
    {speaker:'guard',line:'It’s Grimble! He’s helping runaways! Surround him—cut him down!',stageCue:'guards-alert-converge'},
    {speaker:'grimble',line:'Run, Soren! Gylfie, take the low ledge. Now!',stageCue:'grimble-fights-and-falls',onShow:()=>{
     setFlag('canyonGrimbleFell',true);
    }}
   ];
  }
 },

 C3:{
  id:'C3',
  title:'A Beat to React · Control Passes to the Player',
  part:'canyon_oasis',
  mandatory:true,
  zone:'chapter.battle',
  trigger:'Immediately after C2 fall, handing control to player for Round 1',
  requires:['canyonGrimbleFell'],
  setsFlags:[],
  staging:{
   panToOwlets:[1,4],
   round1GuardsBunched:true
  },
  buildLines(raw){
   const {triggerCue}=ctxOf(raw);
   return [
    {speaker:'soren',line:'Grimble—! No—we have to go back for him!',stageCue:'pan-owlets-react'},
    {speaker:'gylfie',line:'Soren, look! He pulled all three of them onto the moonlight bridge—the lower ledges are wide open! If we go back, we get caught—and he did that for nothing!'},
    {speaker:'soren',line:'...He bought us the road. We go, Gylfie. Both of us.'}
   ];
  }
 },

 C4:{
  id:'C4',
  title:'Through the Narrows',
  part:'canyon_oasis',
  mandatory:true,
  zone:'chapter.battle',
  trigger:'Playable tactical battle (Round 1 -> both owlets reach East Cleft E)',
  requires:['canyonGrimbleFell'],
  setsFlags:['canyonEscaped','escapeComplete'],
  staging:{
   objectiveBanner:'ESCAPE: Move BOTH Soren and Gylfie to the East Cleft (E). Defeating guards is not required.',
   retrySkipsC2:true,
   fallenGrimbleInspect:'Grimble · Held the bridge to clear the lower ledges.'
  },
  buildLines(){
   return [];
  },
  sorenFirstExit:{speaker:'soren',line:'I’m at the cleft, Gylfie! Hurry—I’ve got a perch waiting for you!'},
  gylfieFirstExit:{speaker:'gylfie',line:'I’m clear, Soren! Your wide turn fits right through this notch—come on!'},
  coaching:{
   turn1:'Hear that? Your turn. The outlined spaces are the perches you can reach. Hug the mossy perches (30% cover) along the lower ledge and stay off the moonlight—remember, get both owlets to the cleft exit!',
   menu:'You don’t have to strike. You can use Gylfie’s Echo to stall a guard, use a Healing Herb, or simply Stay in cover. Check the forecast before you commit.',
   defeat:'The guards closed the passage before both owls got through. Move both Soren and Gylfie to the marked east exit—defeating guards isn’t required.'
  }
 },

 C5:{
  id:'C5',
  title:'Over the Canyon · The Updraft',
  part:'canyon_oasis',
  mandatory:true,
  zone:'chapter.battle',
  trigger:'Immediately upon second owlet clearing East Cleft E',
  requires:['canyonEscaped'],
  setsFlags:[],
  staging:{
   inEngineGlide:true,
   gylfieBankFrames:['gylfie-bank-glide.webp','gylfie-bank-bank.webp','gylfie-bank-brake.webp','gylfie-bank-settle.webp'],
   sorenFlapFrames:['soren-flap1.webp','soren-flap2.webp'],
   risingFeatherMotif:true
  },
  buildLines(){
   return [];
  }
 },

 C6:{
  id:'C6',
  title:'The Outer Ledge · Quiet Exchange',
  part:'canyon_oasis',
  mandatory:true,
  zone:'chapter',
  trigger:'Post-escape outer ledge right after C5 glide (+ PR #4 Clip 06 standing ledge beat); replaces Chronicle death line',
  requires:['canyonEscaped'],
  setsFlags:['canyonEscaped','escapeComplete'],
  staging:{
   preClip:'06-grimble-payoff.mp4',
   suppressResultCard:true,
   noChronicleDeathBox:true
  },
  buildLines(raw){
   const {setFlag}=ctxOf(raw);
   return [
    {speaker:'soren',line:'Over the canyon, I felt the wind lift my wing, just like Grimble showed me. I wish he’d made it out with us.'},
    {speaker:'gylfie',line:'He’s the reason we’re standing out here under open sky, Soren. He wanted us to make it—and we did.'},
    {speaker:'soren',line:'He told me not to grab the air. Just pick a spot to put my feet.'},
    {speaker:'gylfie',line:'Then let’s pick one where we can actually rest them. Look down to the east—see where the stars break up on the water?'},
    {speaker:'soren',line:'I see it... it’s shining like a mirror. And Tyto?'},
    {speaker:'gylfie',line:'West, back along the outer rim—a long flight for tired wings. We’ll look homeward once we’re strong enough, Soren. Say which way, and I’ll come with you. Tonight, let’s get down to that water.',onShow:()=>{
     setFlag('canyonEscaped',true);
     setFlag('escapeComplete',true);
    }}
   ];
  }
 },

 C7:{
  id:'C7',
  title:'Star-Mirror Oasis · Arrival & Road East',
  part:'canyon_oasis',
  mandatory:true,
  zone:'campBetweenChapters',
  trigger:'Arrival at Star-Mirror Oasis after C6',
  requires:['canyonEscaped'],
  setsFlags:['oasisArrived','oasisSafeLandSeen'],
  staging:{
   gentleAct1CompleteToast:true,
   fireRestSpots:{soren:[6,6],gylfie:[8,6]}
  },
  buildLines(raw){
   const {setFlag}=ctxOf(raw);
   return [
    {speaker:'soren',line:'It’s warm... I thought my feet were going to stay cold forever.'},
    {speaker:'gylfie',mood:'joyful',line:'That’s sand, Soren. We really made it to the edge of Kuneer.'},
    {speaker:'soren',line:'Wait—that means we’re close to your desert, Gylfie! And there’s a lantern burning by the pool—somebody’s camping there.'},
    {speaker:'gylfie',line:'Doesn’t look like a St. Aggie patrol—too much light, and only one owl. Come on, let’s warm up by the fire and see who keeps the lantern.',onShow:()=>{
     setFlag('oasisArrived',true);
     setFlag('oasisSafeLandSeen',true);
    }}
   ];
  },
  barnabusLines(seen=false){
   if(seen){
    return [
     {speaker:'brother',line:'Follow the dry sandy trail east—keeping the pool on your right at first—to reach the burrows of Kuneer. Rest by the fire as long as you need.'}
    ];
   }
   return [
    {speaker:'brother',line:'Glauxian peace upon your weary wings, young ones. Come closer to the lantern—you look as though you’ve flown straight out of a hard night. I am Brother Barnabus, keeper of the Star-Mirror pool.'},
    {speaker:'soren',line:'We... we just escaped from St. Aegolius Canyon. We didn’t know where else to land.'},
    {speaker:'brother',line:'Then drink, rest your primaries, and let the warm sand take the chill from your talons. No canyon patrol crosses this pool while my lantern burns.'},
    {speaker:'soren',line:'Brother Barnabus... my father back in Tyto used to tell stories of the Great Tree of Ga’Hoole—an island of Guardians who help lost owls. Do you know if it’s real?'},
    {speaker:'brother',line:'More real than the canyon behind you, young Barn Owl. Far east past the dunes of Kuneer lies the Sea of Hoolemere—and out in its mists stands the Great Tree. When your wings feel steady, follow the sandy trail straight east past the pool toward the Kuneer Burrows. The sandstone ramp to the north climbs up to the High Dunes overlook, if you wish to scout the desert wind first.'},
    {speaker:'gylfie',line:'Thank you, Brother Barnabus. We really needed a quiet place out of the wind.',folio:'road_east_hoolemere'}
   ];
  },
  campfireLines(){
   return [
    {speaker:'soren',line:'Hold still a second—these hearth stones are even warmer than the sand.'},
    {speaker:'gylfie',line:'You can have that side, Soren. It’s completely out of the wind.'},
    {speaker:'soren',line:'Eglantine always got the side out of the wind at home.'},
    {speaker:'gylfie',line:'Then we’ll save it for her again when we find her. First we rest, then we find out what’s waiting east—and when we’re ready, we’ll look back toward Tyto together.'}
   ];
  },
  rescueAckLines(raw){
   const {setFlag}=ctxOf(raw);
   return [
    {speaker:'gylfie',mood:'joyful',line:'I keep picturing that little owlet back on the sheltered ledge, finally sleeping sideways with both wings stretched out. I’m really glad we stopped.',onShow:()=>setFlag('aggieRescueOasisAck',true)},
    {speaker:'soren',line:'Me too, Gylfie.'}
   ];
  }
 }
};

/** Post-escape revisits to St. Aegolius Ledges (zero Grimble ghosts, zero battle relaunch). */
export const ACT1_POST_ESCAPE_REVISITS={
 practiceShelf:{
  first:[
   {speaker:'soren',line:'The little feather always went right to the ceiling.'},
   {speaker:'gylfie',line:'He used to catch it before it did.'}
  ],
  repeat:[{speaker:'system',line:'The current still rises here.'}]
 },
 clayTally:{
  first:[
   {speaker:'system',line:'Water got into the clay. Whatever was written here has run together.'},
   {speaker:'gylfie',line:'Yours I can remember.'},
   {speaker:'soren',line:'My number?'},
   {speaker:'gylfie',line:'No, Soren.'}
  ],
  repeat:[{speaker:'system',line:'A thumb-sized hollow in the clay.'}]
 },
 blockedNotch:{
  first:[
   {speaker:'system',line:'Only a strip of sky shows through the notch.'},
   {speaker:'gylfie',line:'We can leave this one quiet.'}
  ],
  repeat:[{speaker:'system',line:'The wind comes through. There is no way down here.'}]
 }
};

/** Flat lookup of default static dialogue arrays per scene ID for quick access & tests. */
export const ACT1_DIALOGUE=Object.fromEntries(
 Object.entries(ACT1_SCENES).map(([id,sc])=>[id,sc.buildLines()])
);

/** Ordered mandatory progression checklist driving HUD objectives & QA verification. */
export const ACT1_CHECKLIST=[
 {id:'H1',flag:'tytoOpeningSeen',zone:'familyNest',objective:'Talk to Eglantine, or step through the doorway on the right to Tyto Forest.'},
 {id:'H3',flag:'firstMeatStarted',zone:'prologue',objective:'Talk to Mum (Marella) on the east bough about tonight’s First Meat ceremony.'},
 {id:'H5',flag:'tytoScuffleDone',zone:'tytoWest',objective:'Head west to Brook Clearing and check on Eglantine and Mrs. Plithiver.'},
 {id:'H6',flag:'errandDown',zone:'tytoWest',objective:'Speak with Mrs. Plithiver in Brook Clearing for the aired nest-down.'},
 {id:'H7',flag:'errandMoss',zone:'tytoPebble',objective:'Climb down to Pebble Bank (south) and ask Mistress Fernwick for sweet river-moss.'},
 {id:'H8',flag:'errandCone',zone:'tytoHigh',objective:'Climb north to High Fir Boughs for branching practice with Da (Noctus).'},
 {id:'H9',flag:'firstMeatDone',zone:'familyNest',objective:'Return inside the family hollow for your First Meat ceremony!'},
 {id:'H10',flag:'fallResolved',zone:'prologue',objective:'Step outside to the east bough—Kludd is waiting for you.'},
 {id:'A1',flag:'aggieIntakeSeen',zone:'chapter',objective:'Follow Grimble toward the sleeping ledge.'},
 {id:'A2',flag:'aggieRollCallDone',zone:'chapter',objective:'Inspect the sleeping hollow by the upper-left rocks.'},
 {id:'A3',flag:'aggieMoonDone',zone:'chapter',objective:'Slip out of the moonlight to a shaded mossy boulder.'},
 {id:'A4',flag:'aggiePitsShiftDone',zone:'stAggiePits',objective:'Climb down the recessed stairwell [7,6] to the Pellet Pits for sorting shift.'},
 {id:'A5',flag:'aggieHomeTalkDone',zone:'chapter',objective:'Return up the stairwell to the sleeping ledge [3,2].'},
 {id:'A6',flag:'aggieWatchTruthDone',zone:'stAggieWatch',objective:'Climb the north stairs [7,1] to the Upper Watchtower to read the stars.'},
 {id:'A7',flag:'featherLessonSeen',zone:'chapter',objective:'Meet Grimble down on the low sheltered shelf [6,6].'},
 {id:'A8',flag:'flightGlideDone',zone:'chapter',objective:'Practice gliding across the low dip at Grimble’s shelf [6,6].'},
 {id:'A9',flag:'flightUnlocked',zone:'chapter',objective:'Practice the wide Barn Owl turn with Grimble at [6,6].'},
 {id:'A10',flag:'aggieGrimbleBeaten',zone:'chapter',objective:'Head back quietly from the practice shelf.'},
 {id:'A12',flag:'aggiePlanSeen',zone:'chapter',objective:'Meet Grimble at the low shelf [6,6] to review the canyon plan.'},
 {id:'C4',flag:'canyonEscaped',zone:'chapter',objective:'Meet Grimble at the eastern canyon gate [11,3] to escape together.'},
 {id:'C7',flag:'oasisArrived',zone:'campBetweenChapters',objective:'Walk east into Star-Mirror Oasis to rest by the water.'}
];

/** Returns a concise, spoiler-free objective string for the current Act 1 flag state. */
export function getAct1Objective(flags={}){
 if(!flags.tytoOpeningSeen)return ACT1_CHECKLIST[0].objective;
 if(!flags.firstMeatStarted)return ACT1_CHECKLIST[1].objective;
 if(!flags.firstMeatDone){
  const n=firstMeatErrandCount(flags);
  if(n>=3)return 'All 3 First Meat preparations ready! Return inside the family hollow for your ceremony.';
  const parts=[];
  if(!flags.errandDown)parts.push('West: Brook Clearing');
  if(!flags.errandMoss)parts.push('South: Pebble Bank');
  if(!flags.errandCone)parts.push('North: High Firs');
  return `First Meat Errand (${n}/3) — ${parts.join(' · ')}`;
 }
 for(const item of ACT1_CHECKLIST){
  if(!flags[item.flag])return item.objective;
 }
 return 'Rest by the pool, speak with Brother Barnabus, or follow the sandy trail east to Kuneer Burrows.';
}

/**
 * Illuminated Storybook Lore Folios — rich illustrated parchment pages triggered
 * naturally at key Act 1 beats and re-readable anytime in the Lore Folios tab.
 */
export const ACT1_FOLIO_ORDER=[
 'tyto_kingdom',
 'gahoole_legends',
 'vanishing_owlets',
 'st_aegolius_canyon',
 'road_east_hoolemere'
];

export const ACT1_FOLIOS={
 tyto_kingdom:{
  id:'tyto_kingdom',
  numeral:'I',
  kicker:'ILLUMINATED FOLIO I · THE HOME WOODS',
  title:'The Forest Kingdom of Tyto & The House of Noctus',
  emblem:'feather',
  portrait:'noctus-portrait.webp',
  headerArt:'folio-tyto-kingdom.webp',
  epigraph:'“A Barn Owl’s face is shaped like a heart so it can gather every whisper the dark tries to hide.”',
  unlockScene:'H3',
  pages:[
   {
    heading:'Beneath the Ancient Firs',
    paragraphs:[
     'High in the northern timberlands lies the Forest Kingdom of Tyto—a sea of resin-scented Douglas firs whose upper boughs catch the first dusk stars long before night reaches the mossy brook below. For generations, Barn Owls—Tyto alba—have hollowed their homes inside the broadest trunks, living by the quiet rhythms of pine wind, starlight, and seasonal ceremonies.',
     'Unlike louder forest birds, a Barn Owl is built for patience and listening. Its pale, heart-shaped facial disc funnels the faintest rustle beneath snow or fern straight to its ears, while the velvety fringes of its wingtips silence its flight. Elders say a Barn Owl thinks not only with its head, but with its gizzard—a deep inner compass that feels truth before words can name it.'
    ]
   },
   {
    heading:'The Hollow & First Meat',
    paragraphs:[
     'In one warm upper fir hollow live Noctus, a gentle storyteller who still believes in the old songs, and Marella, whose watchful eyes read every shift in the evening wind. With them live three very different owlets: Kludd, the restless older brother who scorns patience and longs for power; Soren, curious and protective; and little Eglantine, who claims a single evening star through a knothole in the bark. Tending their rim is Mrs. Plithiver, a blind pink nest-maid snake who reads every footstep and breeze through the creaks of the wood.',
     'Before a young Barn Owl’s true flight feathers grow in, it celebrates the Evening of First Meat—the milestone night when a hatchling becomes a young owl of Tyto, gathers fresh linings across the home boughs, learns its footing on the high branches, and hears the family stories that anchor its name.'
    ]
   }
  ]
 },

 gahoole_legends:{
  id:'gahoole_legends',
  numeral:'II',
  kicker:'ILLUMINATED FOLIO II · SONGS OF THE OLD KING',
  title:'Chronicle of the Great Ga’Hoole Tree',
  emblem:'tree',
  portrait:'fernwick-portrait.webp',
  headerArt:'folio-gahoole-legends.webp',
  headerImg:'folio-gahoole-legends.webp',
  img:'folio-gahoole-legends.webp',
  epigraph:'“From King Hoole’s ember, courage burns brighter than shadow.”',
  unlockScene:'H8',
  pages:[
   {
    heading:'An Island in the Mist',
    paragraphs:[
     'In every kingdom of the owls, parents whisper tales of an immense, ancient tree rising from a mist-shrouded island far across the Sea of Hoolemere. Most practical owls dismiss the Great Ga’Hoole Tree as a winter lullaby meant to keep hatchlings warm when the northern gales howl through the needles—yet mossy stones carved with rings of stars still sit beside old woodland brooks, and elders swear their grandmothers once saw owls wearing gleams of forged iron over their talons.',
     'Legend says the Great Tree was founded in the time of King Hoole to gather owls of every species—Barn, Elf, Great Grey, Burrowing, Spotted, and Pygmy alike—not to rule the forests, but to stand watch when darkness threatens the weak.'
    ]
   },
   {
    heading:'Battle Claws & The Chaws',
    paragraphs:[
     'According to the old songs, the Guardians of Ga’Hoole train in specialized orders called Chaws: Weather Interpretation owls who read storm fronts, Tracking and Navigation owls who chart the stars, Search-and-Rescue owls who pull trapped nestlings from fallen timber, and Colliering owls who carry glowing embers through dark skies.',
     'Deep among the tree’s roots, a great blacksmith is said to hammer battle claws from cold iron—not for bullies who prey on the small, but to mend what storms and cruelty break apart. To dream of the Great Tree is to believe that even a small owl can learn to answer a call in the fog.'
    ]
   }
  ]
 },

 vanishing_owlets:{
  id:'vanishing_owlets',
  numeral:'III',
  kicker:'ILLUMINATED FOLIO III · UNQUIET SKIES',
  title:'Shadows Beyond the Rim',
  emblem:'moon',
  portrait:'marella-portrait.webp',
  headerArt:'folio-vanishing-owlets.webp',
  epigraph:'“No feathers on the moss, no scuffle in the ferns—only an empty branch at dawn.”',
  unlockScene:'H9',
  pages:[
   {
    heading:'Empty Hollows Along the Edge',
    paragraphs:[
     'For months, an uneasy hush has been creeping inward from the outer borders of the Owl Kingdoms. Along the western ridge of Tyto, and even in whispers carried by wandering desert wrens from the south, parents speak in lowered voices of fledglings who stepped onto an outer branch at dusk and simply vanished before moonset.',
     'Hawks and foxes leave signs—a broken twig, scattered down, a warning screech echoing through the clearing. These disappearances leave nothing behind at all. Only silent wingbeats slipping below the canopy, and adults who fly too high and too straight to be neighbors hunting voles.'
    ]
   },
   {
    heading:'Why Honest Owls Watch the Moon',
    paragraphs:[
     'No one in Tyto Forest knows where the missing young owls are carried, nor who gives the orders in the dark beyond the ridge. Mothers like Marella tuck extra herbs beneath their children’s wings and warn them never to linger on the steep outer limbs once the parents leave to hunt.',
     'Yet for a young owl eager to feel the wind—or an older brother angry at the rules of the nest—the edge of the home bough always looks only one hop wide, until the dark beneath it opens.'
    ]
   }
  ]
 },

 st_aegolius_canyon:{
  id:'st_aegolius_canyon',
  numeral:'IV',
  kicker:'ILLUMINATED FOLIO IV · THE BLACK CANYON',
  title:'The Stone Orphanage of St. Aegolius',
  emblem:'canyon',
  portrait:'grimble-portrait.webp',
  headerArt:'folio-st-aegolius-canyon.webp',
  epigraph:'“Names stay outside the canyon rim. In here you answer to your number.”',
  unlockScene:'A6',
  pages:[
   {
    heading:'Moon-Blinking & Tallies in Clay',
    paragraphs:[
     'Carved deep into jagged basalt walls far from any fir forest or desert cactus stands the St. Aegolius Academy for Orphaned Owls. Its captors patrol the borders of distant kingdoms, snatching fallen or stray fledglings from the ground and hauling them into a labyrinth of cold stone ledges where no green branch grows.',
     'On arrival, every captive is stripped of its name and scored into damp clay as a number. Under full moonlight, attendants force rows of young owls to stare upward and repeat those numbers until a syrupy silver fog—moon-blinking—dissolves their memories of home, family, and curiosity.'
    ]
   },
   {
    heading:'The Pellet Pits & Those Who Remember',
    paragraphs:[
     'Down a recessed stairwell beneath the ledges lie the Pellet Pits, where moon-dazed captives spend endless shifts pulling gray pellets apart, stacking tiny mouse bones into neat rows, and separating strange metallic flecks into tin dishes without ever being told why. Even those who resist slowly feel their wonder ground away by stone and repetition.',
     'Yet not every spirit in the canyon is broken. Some owls—like a scarred Boreal guard named Grimble who once lost everything to the academy—still keep a quiet ember alive in the shadows, waiting for two owlets stubborn enough to keep their names and learn the wind.'
    ]
   }
  ]
 },

 road_east_hoolemere:{
  id:'road_east_hoolemere',
  numeral:'V',
  kicker:'ILLUMINATED FOLIO V · BEYOND THE CANYON',
  title:'Across Kuneer to the Sea of Hoolemere',
  emblem:'compass',
  portrait:'barnabus-portrait.webp',
  headerArt:'folio-road-east-hoolemere.webp',
  epigraph:'“The canyon is behind you now. Ahead lie warm sand, wide stars, and the sea.”',
  unlockScene:'C7',
  pages:[
   {
    heading:'The Star-Mirror Pool',
    paragraphs:[
     'Just east of St. Aegolius’s dark cleft, cold basalt gives way to the warm ochre sands of the Desert of Kuneer. Here, beside a quiet spring that mirrors every constellation overhead, burns the lantern of Brother Barnabus—a peaceful Glauxian hermit who tends weary travelers and keeps no tallies, no cages, and no numbers.',
     'For two fledglings who escaped on untested wings, the oasis is the first taste of real freedom: warm stone by the fire, clear water beneath the stars, and the quiet promise that Grimble’s sacrifice carried them safely beyond the canyon’s reach.'
    ]
   },
   {
    heading:'The Wide Road Ahead',
    paragraphs:[
     'From Star-Mirror Oasis, the wider Owl Kingdoms open in every direction. Far west across the dark crags lies Tyto Forest—Soren’s home hollow, waiting for the day he is strong enough to return and search for his family. Straight east along the dry sandy trail stretch the saguaro burrows and singing dunes of Kuneer, Gylfie’s homeland, where new allies—and desert raiders—wait.',
     'And far beyond Kuneer’s eastern shore rolls the misty Sea of Hoolemere, where Brother Barnabus confirms the legends of Noctus and Mistress Fernwick are true: the Great Tree of Ga’Hoole really stands, waiting for young owls brave enough to find it.'
    ]
   }
  ]
 }
};
