/**
 * Act II: The Search for Ezylryb — Authoritative Dialogue, Story Staging, Objectives & Illuminated Folios (VI–X).
 * Zero DOM dependencies: safe to import in browser, Node tests, and build.mjs bundle.
 */

export const ACT2_DEFAULT_FLAGS={
 act2Started:false,
 act2ReunionSeen:false,
 act2BookDiscovered:false,
 act2OtulissaSkillUnlocked:false,
 act2EglantineTalked:false,
 act2BuboBriefed:false,
 act2ApproachSeen:false,
 act2PatrolPreviewed:false,
 act2HighVisited:false,
 act2HighBluffUsed:false,
 act2HighScouted:false,
 act2LowVisited:false,
 act2LowCulvertOpened:false,
 act2LowSabotaged:false,
 act2FleckCleared:false,
 act2EzylrybFreedMidBattle:false,
 act2EzylrybRescued:false,
 act2PostRescueSeen:false,
 patrolDiggerChoice:null,
 patrolTwilightChoice:null,
 patrolPrimroseChoice:null,
 patrolSharedDiggerTwilight:false,
 hoolemerePatrolCleared:false,
 hoolemereDebriefSeen:false,
 diggerTwilightBondBEarned:false,
 chawMilestoneUnlocked:false,
 sorenChawMilestone:null,
 buboFittingEarned:false,
 twilightQuestComplete:false,
 ch5Cleared:false,
 kielianTalonsFound:false
};

export const ACT2_CHECKLIST=[
 {id:'A2_1',flag:'act2BookDiscovered',objective:'Act II · Council Hollow: Speak with Otulissa about the missing Ezylryb and the Forbidden Book (Eglantine & Bubo’s Forge are nearby).'},
 {id:'A2_2',flag:'act2ApproachSeen',objective:'Act II · Great Tree: Fly west from the Upper Flight Deck or Council Hollow’s western arch toward St. Aegolius Approach.'},
 {id:'A2_3',flag:'act2PatrolPreviewed',objective:'Act II · Canyon Approach: Inspect the eastern lookout crack to preview the High Lookout and Lower Maintenance routes before committing.'},
 {id:'A2_4',flag:'act2FleckCleared',objective:'Act II · St. Aggie Infiltration: Take either the High Lookout (north) or Lower Works (south) into the Fleck Stores and disable all 3 Fleck Braziers.'},
 {id:'A2_5',flag:'act2EzylrybRescued',objective:'Act II · The Extraction: Free Ezylryb from the lower ledge, shield him from the Masked Leader, and withdraw the Band to the eastern clefts.'},
 {id:'A2_6',flag:'act2PostRescueSeen',objective:'Act II · Great Tree Council: Gather in Council Hollow with Ezylryb to prepare the Great Tree for the coming siege.'}
];

export function getAct2Objective(flags={}){
 if(!flags.act2Started)return '';
 if(!flags.act2BookDiscovered)return ACT2_CHECKLIST[0].objective;
 if(!flags.act2ApproachSeen)return ACT2_CHECKLIST[1].objective;
 if(!flags.act2FleckCleared){
  if(!flags.act2PatrolPreviewed)return ACT2_CHECKLIST[2].objective;
  return ACT2_CHECKLIST[3].objective;
 }
 if(!flags.act2EzylrybRescued)return ACT2_CHECKLIST[4].objective;
 return 'Siege Preparation · Ezylryb is home safely. Speak with Ezylryb, Otulissa, Bubo, and the Band around Council Hollow as the storm gathers over Hoolemere.';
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

export const ACT2_SCENES={
 reunion:{
  id:'reunion',
  title:'The Empty Rostrum · Back at the Great Tree',
  buildLines(raw){
   const {flags,setFlag,addChronicle}=ctxOf(raw);
   const hasIceTalons=Boolean(flags.ch5Cleared||(flags.ownedAccessories||[]).includes('kielian_ice_talons'));
   return [
    {speaker:'eglantine',emote:{id:'eglantine',kind:'jump'},line:'Soren—look up! There isn’t just one fir bough in here. The floor is wide enough for a hundred hollows, and the ceiling’s all full of starlight!'},
    {speaker:'soren',line:'Wait till you smell Bubo’s hearth down in the roots, Egg. Hold a wing—why is everybody by the council brazier speaking so low?'},
    {speaker:'twilight',line:'Perhaps word of my devastating “Orphan School Aerial Triple-Feint” reached the Parliament ahead of us! I tried to keep it humble. I only rehearsed four stanzas on the flight back.'},
    {speaker:'gylfie',line:'Six stanzas, Twilight. You counted aloud every time the sea-spray hit your beak. Quiet a second—that’s Bubo’s apprentice ringing the forge bell early.'},
    {speaker:'bubo',line:'Clang. Easy there, youngsters. Glad to see that little barn owlet out of the Pure Ones’ clutches with every wing-covert intact.'},
    ...(hasIceTalons?[{speaker:'bubo',line:'By Glaux’s anvil—are those genuine brine-quenched **Kielian Ice Talons** in your satchel, Soren? Breaking Frost-Beak’s blockade on the Bitter Shelf before flying home... there’s not a smith in the north who wouldn’t hoot for steel like that!'}]:[]),
    {speaker:'bubo',line:'Tell me, Soren... where did you leave Ezylryb when the smoke cleared?'},
    {speaker:'soren',line:'Leave him? Bubo, Ezylryb never flew to the coast with us—we thought he stayed here checking the northern squall lines!'},
    {speaker:'digger',line:'Look at the dust on the weather-hollow stair, Bubo. Nobody’s scuffed it in days. If Ezylryb flew north before the wildfire, he never came back up through this tree.'},
    {speaker:'otulissa',line:'Hush, all of you—I knew it! I told the weather-scribes twice that he hadn’t checked his copper astrolabe back into the hollow-shelf! Give me room by the high desk, Soren. If Ezylryb flew near those strange metallic flecks you brought back from the canyon pits... then there’s one forbidden shelf nobody in this tree was ever meant to pull down.',onShow:()=>{
     setFlag('act2ReunionSeen',true);
     addChronicle(hasIceTalons?'Act II · Returned to the Great Tree bearing Kielian Ice Talons: Ezylryb is three moons overdue.':'Act II · Returned to the Great Tree after First Fire: Ezylryb is three moons overdue.');
    }}
   ];
  }
 },

 forbiddenBook:{
  id:'forbiddenBook',
  title:'Otulissa’s Forbidden Book & The Flecks',
  buildLines(raw){
   const {flags,setFlag,addChronicle,unlockFolio}=ctxOf(raw);
   if(flags.act2BookDiscovered&&flags.act2OtulissaSkillUnlocked){
    return [
     {speaker:'otulissa',line:'Keep my margin notes in order, Soren! A burning fleck brazier throws off an owl’s inner compass within two wing-lengths. Overturn one from beside the crucible—or let me read the currents and snuff it out from afar.'},
     {speaker:'system',line:'Tactical Brief: Active Fleck Braziers impose -20% HIT, -2 DEF within 2 tiles. Otulissa’s READ FLECKS (2 MP, Range 3) snuffs a brazier or shields an ally.'},
     {speaker:'gylfie',line:'Western arch or the Flight Deck thermal takes us back toward St. Aegolius whenever you’re ready.'}
    ];
   }
   const base=[
    {speaker:'otulissa',line:'Look at this leather-bound folio wedged behind the Seventh Scroll—no ink seal, no Parliament stamp, and half the pages scorched around the margins. Soren, step closer to the lantern.'},
    {speaker:'soren',line:'That dust glued across the vellum... Gylfie! Look closely—it’s the exact same shimmering gray-blue grains Sorter showed us in the St. Aggie Pellet Pits!'},
    {speaker:'gylfie',line:'The ones we pulled out of mouse pellets for weeks without knowing why. Wait—Otulissa, why does a compass feather spin crooked when you wave it near the page?'},
    {speaker:'otulissa',line:'Because these aren’t ordinary quarry scrapings, Gylfie! This banned monograph describes **magnetic flecks** roasted over St. Aegolius coal-braziers—ore strong enough to scramble an owl’s inner gizzard-sense mid-wingbeat and turn clean talons clumsier in flight!'},
    {speaker:'twilight',line:'Hah! Let magnetic dust try tangling with Twilight’s heroic intuition! Wait... why is my left primary twitching just standing next to the jar?'},
    {speaker:'otulissa',line:'Because magnetic flux obeys empirical distance, Twilight, not poetry! Ezylryb’s final weather-strip mentions an unnatural blue mist pooling beneath St. Aggie’s lower galleries—he didn’t get blown off course by a squall. St. Aggie’s or their Pure One masters baited a trap with flecks, and they’ve got him down in the canyon!'},
    {speaker:'digger',line:'Back into St. Aegolius... There’s an old maintenance culvert below the rim and the exposed watch-ledges above. Nobody’s forcing us down the front gate twice.'},
    {speaker:'otulissa',folio:'forbidden_book_flecks',line:'Even better—if I calibrate starlight bearings against those fleck currents before we commit a single strike, I can read which currents are fouled and disrupt a brazier—or steady an ally’s gizzard against the magnetic pull—from three winglengths away!',onShow:()=>{
     setFlag('act2BookDiscovered',true);
     unlockFolio('forbidden_book_flecks');
     addChronicle('Otulissa decoded the Forbidden Book: St. Aegolius is refining magnetic flecks that scramble owls’ compasses and trap Ezylryb.');
    }},
    {speaker:'system',line:'Tactical Brief: Fouled Fleck Brazier tiles impose -20% HIT, -2 DEF. Otulissa’s READ FLECKS (2 MP, Range 3) snuffs one active Fleck Brazier from afar, or clears Flecked and grants +2 DEF for battle & a 2-round Fleck Shield.'},
    {speaker:'otulissa',line:'I could work out the fleck currents now—a breath of study, no more—or we can talk it over at Bubo’s forge first.',choices:[
     {label:'Preview & Learn READ FLECKS now (2 MP · Range 3)',onChoose:()=>{
      setFlag('act2OtulissaSkillUnlocked',true);
      addChronicle('Otulissa mastered READ FLECKS (Range 3 hazard snuff & anti-fleck ward).');
     },lines:[
      {speaker:'otulissa',mood:'joyful',emote:{id:'otulissa',kind:'jump'},line:'Splendid scholarship! I can read the flecks now, from three wing-lengths off. Let’s see Bubo, or fly west from the Flight Deck or the Council Arch whenever you say the word!'}
     ]},
     {label:'Review later · Keep exploring Great Tree first',lines:[
      {speaker:'otulissa',line:'Prudent enough—though do ask me again or let me finish sketching the bearings before we dive into the canyon braziers! You can still fly west whenever you’re ready.'}
     ]}
    ]}
   ];
   if(flags.act2BookDiscovered&&!flags.act2OtulissaSkillUnlocked){
    return [
     {speaker:'system',line:'Tactical Brief: READ FLECKS (2 MP, Range 3) snuffs a Fleck Brazier (-20% HIT, -2 DEF) from afar OR clears Flecked, granting +2 DEF for battle & a 2-round Fleck Shield.'},
     {speaker:'otulissa',line:'Shall I work out the fleck currents now? You saw how the needles pull.',choices:[
      {label:'Learn READ FLECKS now (2 MP · Range 3)',onChoose:()=>{
       setFlag('act2OtulissaSkillUnlocked',true);
       addChronicle('Otulissa mastered READ FLECKS (Range 3 hazard snuff & anti-fleck ward).');
      },lines:[
       {speaker:'otulissa',emote:{id:'otulissa',kind:'jump'},line:'Splendid! I can read the flecks whenever we face the Fleck Stores.'}
      ]},
      {label:'Leave it for now · Head west as we are',lines:[
       {speaker:'otulissa',line:'Understood—adjacent owls can still physically overturn a brazier without my technique, so nothing blocks our rescue flight.'}
      ]}
     ]}
    ];
   }
   return base;
  }
 },

 eglantineHub:{
  id:'eglantineHub',
  title:'Little Sister on Safe Timber',
  buildLines(raw){
   const {flags,setFlag}=ctxOf(raw);
   const wornGear=Object.values(flags.equippedAccessories||{}).find(Boolean);
   const sorenGear=flags.equippedAccessories?.soren;
   if(flags.act2EglantineTalked){
    return [
     ...(sorenGear?[{speaker:'eglantine',line:'Your iron talons glint in the hearth-light, Soren. Just promise you’ll keep them strapped tight down in that canyon.'}]:[]),
     {speaker:'eglantine',line:'I kept three fresh dry leaves rolled under my wing for binding hurt feathers. I’m not staying behind in any nest hollow while you go back to St. Aggie’s!'}
    ];
   }
   return [
    {speaker:'eglantine',emote:{id:'eglantine',kind:'jump'},line:'Soren—look! Fold your wing a moment. No—wait, don’t move. That high opening outside the eastern arch isn’t a knothole, it’s a whole circle of stars!'},
    {speaker:'soren',line:'Nobody’s chasing you for stepping near it either, Egg. Though Twilight nearly tried to sing his epic poem to the moonbeam until Gylfie dropped an acorn on his head.'},
    {speaker:'eglantine',line:'I liked the part where he claimed he single-talonedly frightened off a pine-wildfire by glaring at it. Wait... Soren. Before you fly back toward the stone canyon for Master Ezylryb...'},
    {speaker:'soren',line:'Eglantine, we promised you wouldn’t ever have to smell St. Aggie basalt again—'},
    {speaker:'eglantine',mood:'determined',line:'No! Listen to me! In those smoke cages, I couldn’t open either wing without touching metal bars. Here I can bind a broken wing in the middle of a fight. You found my star out past the rim—now let me keep your Band’s wings whole until Ezylryb comes home!',onShow:()=>{
     setFlag('act2EglantineTalked',true);
    }}
   ];
  }
 },

 approachOpening:{
  id:'approachOpening',
  title:'Back Under Canyon Stone',
  buildLines(raw){
   const {setFlag,addChronicle}=ctxOf(raw);
   return [
    {speaker:'gylfie',line:'Cold stone again... Smell that bitter juniper-smoke rolling up through the lower cleft? St. Aegolius didn’t quiet down after we escaped. It doubled its lamps.'},
    {speaker:'soren',mood:'worried',line:'Gylfie... are you sure you’re steady enough to fly this rim? We won’t hold it against you if we wait—'},
    {speaker:'gylfie',line:'Soren, I spent half my fledging nights staring down that basalt drop measuring myself in elf-owl lengths. Look left—north of this shelf climbs the **Upper Lookout Walk** under the moon; south drops down into the **Lower Maintenance Pits**.'},
    {speaker:'otulissa',line:'Inspect the eastern watch crack right ahead before committing a feather to either trail! We can read their patrol light cycles before anybody steps out.' ,onShow:()=>{
     setFlag('act2ApproachSeen',true);
     addChronicle('Reached St. Aegolius Outer Approach: two reversible infiltration paths ahead.');
    }}
   ];
  }
 },

 patrolPreview:{
  id:'patrolPreview',
  title:'Before the First Commitment',
  buildLines(raw){
   const {setFlag}=ctxOf(raw);
   return [
    {speaker:'otulissa',line:'Hold still by the basalt lip—look through the wind-split! Up on the **High Lookout Ridge**, three moon-blinked sentries sweep an open crescent every dozen beats. Exposed terrain, yes—but you see every stair down and any alert slate they keep!'},
    {speaker:'digger',line:'Down in the **Lower Maintenance Tunnel**, the ceiling hangs three spans thick over wet slate. No moonlight gets in—just cracked pellet chutes, ore sluices, and tight limestone culverts I could loosen in three scrapes.'},
    {speaker:'gylfie',line:'Best of all, neither trail traps us one way: climb up or creep low, backtrack to the Great Tree forge if we need gear, and slip into the Fleck Stores once we know where the Braziers burn.' ,onShow:()=>{
     setFlag('act2PatrolPreviewed',true);
    }}
   ];
  }
 },

 highLookoutSentry:{
  id:'highLookoutSentry',
  title:'A Remembered Password on the High Rim',
  buildLines(raw){
   const {flags,setFlag,addChronicle}=ctxOf(raw);
   if(flags.act2HighBluffUsed){
    return [{speaker:'gylfie',line:'Keep low past the second pillar—that sentry’s halfway down the western stair still counting dummy wing-spans!'}];
   }
   return [
    {speaker:'guard',line:'Halt there in the shadow! By order of the Hatchery Roster, announce wing-count, intake batch, and pellet-sorting district—or sound the bronze clapper!'},
    {speaker:'primrose',line:'(Soren—he can’t make us out in this fog. Do we talk our way past him, or knock him off the ledge?)'},
    {speaker:'gylfie',line:'Wait—let me handle him. *“Forty-seven! Batch Nine, First Quarter Moon—sent up from the Pelletorium with defective ore-trays for Ablah General Skench’s inspection!”*',choices:[
     {label:'Let Gylfie bluff the sentry off-post (High Lookout tactic)',onChoose:()=>{
      setFlag('act2HighBluffUsed',true);
      addChronicle('High Lookout: Gylfie’s remembered St. Aggie intake phrasing sent the rim sentry scrambling down the wrong stair.');
     },lines:[
      {speaker:'guard',line:'Batch Nine? Southern Tray Three wasn’t signed off after the flare—if Ablah General Skench finds the tally short, she’ll have my primaries clipped! Keep clear of the parapet while I check the ledger below!'},
      {speaker:'twilight',line:'Ha! Did you hear his talons skitter down the slate? “Orphan School Dramatic Arts—Fourth Stanza!”'},
      {speaker:'gylfie',line:'Don’t laugh too loud, featherbrain. That buys us clean breathing room along the rim slate—go check what orders they left by the signal brazier!'}
     ]},
     {label:'Duck back behind the ridge & circle quietly',lines:[
      {speaker:'gylfie',line:'Even safer—keep behind the western crag until his lamp turns east.'}
     ]}
    ]}
   ];
  }
 },

 highLedgerProp:{
  id:'highLedgerProp',
  title:'Shift Slate & Signal Mirror',
  buildLines(raw){
   const {flags,setFlag,addChronicle,unlockFolio}=ctxOf(raw);
   if(flags.act2HighScouted){
    return [{speaker:'otulissa',line:'Shift intervals noted! Because we timed their changeover from up here, the Fleck Stores sentries won’t start converged on our perch.'}];
   }
   return [
    {speaker:'soren',line:'Look—etched right into this slate slab beside the signal mirror: moon-guard rotation times and delivery tallies, signed... “Commander-Delegate of the Metal Mask”!'},
    {speaker:'otulissa',folio:'canyon_return_scars',line:'Look at that delivery spacing! They pull half their guards off the upper rafters whenever the lower furnace bell rings! If we breach the **Fleck Stores** from here, none of the sentries will start actively hunting us—the opening sweep stays completely calm until we strike!',onShow:()=>{
     setFlag('act2HighScouted',true);
     unlockFolio('canyon_return_scars');
     addChronicle('High Lookout Scouted: Guard shift slate copied — Fleck Stores sentries start un-alerted on entry.');
    }}
   ];
  }
 },

 lowCulvertProp:{
  id:'lowCulvertProp',
  title:'The Collapsed Maintenance Culvert',
  buildLines(raw){
   const {flags,setFlag,addChronicle,grantHerb}=ctxOf(raw);
   if(flags.act2LowCulvertOpened){
    return [{speaker:'digger',line:'Side culvert stays open cleanly—good dry crawlspace straight behind the lower shelves if we need to slip out again.'}];
   }
   return [
    {speaker:'digger',line:'Hold a moment—feel the cool draft slipping between those tumbled limestone flagstones? That’s an old rain-culvert sealed off since the founders carved the pits! Barn owl claws would skate right off this grit—stand back and let a Burrowing Owl read the mortar.'},
    {speaker:'soren',line:'Wait... can you really clear that without bringing the whole tunnel ceiling down on top of us?'},
    {speaker:'digger',line:'Watch the bedding plane, Soren. Two wedges here, scrape out the damp lime-mortar there—*SCRITCH-THUNK!* Clear side passage under the shelf... plus an untouched leather satchel of dried meadow-herbs somebody stashed before St. Aggie’s walled it over!',onShow:()=>{
     setFlag('act2LowCulvertOpened',true);
     grantHerb('DIGGER OPENED CULVERT CACHE · +1 HERB!');
     addChronicle('Lower Works: Digger cleared a collapsed limestone culvert side-tunnel and recovered a dry Healing Herb.');
    }}
   ];
  }
 },

 lowAssayProp:{
  id:'lowAssayProp',
  title:'Tin-Dish Assay & Sluice Lever',
  buildLines(raw){
   const {flags,setFlag,addChronicle,unlockFolio}=ctxOf(raw);
   if(flags.act2LowSabotaged){
    return [{speaker:'otulissa',line:'Ore sluice stays jammed shut—the north brazier inside the Fleck Stores has lost half its magnetic radius already!'}];
   }
   return [
    {speaker:'otulissa',line:'Look at this tin assay bench beneath the sluice gate! Dozens of tiny copper filings sorted right beside crushed magnetite—that sluice feeds fresh fleck dust straight into the north heating crucible inside the Fleck Stores!'},
    {speaker:'eglantine',line:'If Sorter had to pull all those out with sore little toes... Soren, can we wedge that iron sluice gate crooked so the blue mist chokes down?'},
    {speaker:'digger',line:'Already got a sandstone chock jammed under the pawl—*CRACK!* There! The north brazier inside the vault will burn at half-radius when we breach the Fleck Stores!',onShow:()=>{
     setFlag('act2LowSabotaged',true);
     unlockFolio('blue_fog_magnetic_ore');
     addChronicle('Lower Works Sabotaged: Jammed the fleck ore sluice — weakening the North Brazier inside the Fleck Stores.');
    }}
   ];
  }
 },

 fleckStoresOpening(raw){
  const {flags}=ctxOf(raw);
  const parts=[
   {speaker:'otulissa',line:'Hold at the threshold! Count three glowing blue **Fleck Braziers** spaced along the gallery—North, Center, and South! Every span washed in that cold cobalt aura scrambles a Band owl’s gizzard-compass!'},
   {speaker:'soren',mood:'determined',line:'We don’t have to cut down every single guard here—knock out all **three Fleck Braziers** to break the magnetic lock and tear open the safe route to Ezylryb!'},
   {speaker:'twilight',line:'Two ways in, Band: storm straight down the center stone causeway together—or hug the sheltered rock pillars along the upper and lower flanks to dodge the worst of their talons!'},
   {speaker:'system',line:'Tactical Brief: Active Fleck Braziers project a 2-tile aura (-20% HIT, -2 DEF). Use DISABLE adjacent to a brazier or Otulissa’s READ FLECKS (Range 3) to extinguish all 3.'}
  ];
  if(flags.act2LowSabotaged){
   parts.push({speaker:'digger',line:'Ha! Look at that north crucible flickering thin—our sluice wedge upstairs cut its magnetic field right in half!'});
  }
  if(flags.act2HighScouted){
   parts.push({speaker:'gylfie',line:'And because we clocked their shift change on the High Lookout, not a single sentry starts actively hunting us!'});
  }
  return parts;
 },

 fleckStoresVictory:{
  id:'fleckStoresVictory',
  title:'Blue Mist Cleared',
  buildLines(raw){
   const {setFlag,addChronicle}=ctxOf(raw);
   return [
    {speaker:'otulissa',mood:'joyful',line:'All three crucibles darkened—every compass needle in my satchel just snapped true north! Even the iron bolts along that eastern vault arch stopped shivering!'},
    {speaker:'soren',emote:{id:'soren',kind:'jump'},line:'Down beside the cracked hearthstone—a single grey whiskered primary feather! Ezylryb didn’t go down without throwing half a bench at them!'},
    {speaker:'gylfie',line:'They dragged him deeper onto the eastern execution ledge... and look who’s standing beneath that banner in a forged black iron mask! Forward, Band—quiet wings till we see every guard and exit!' ,onShow:()=>{
     setFlag('act2FleckCleared',true);
     addChronicle('The Fleck Stores Disabled: Shattered all three magnetic braziers and tracked Ezylryb to the eastern ledge.');
    }}
   ];
  }
 },

 maskedLeaderOpening:{
  id:'maskedLeaderOpening',
  title:'Iron Mask Over the Eastern Cleft',
  buildLines(){
   return [
    {speaker:'soren',line:'Hold—look across the chasm before anyone beats a wing! Right beside the lower pillar brazier, they have **Ezylryb** lashed down on the central slate platform! And straight beyond him glow the **eastern extraction clefts**!'},
    {speaker:'otulissa',line:'Look closely at the towering barn-owl silhouette beside the eastern arch wearing a riveted steel war-mask. Iron mask, brutal reach—do not throw the Band into a talon-to-talon duel with him!'},
    {speaker:'gylfie',line:'Listen to me: **cut Ezylryb free from his shackles, keep him inside our wing-guard, and fly every owl out through the eastern clefts!** Wait... why does that voice beneath the iron helmet sound so coldly familiar?'},
    {speaker:'system',line:'Tactical Brief: Reach Ezylryb at [9,5] beside the lower brazier ([10,6]) and use FREE (F), keep him alive, then extract every owl through the eastern E exits at [15,4] or [15,5].'},
    {speaker:'masked_leader',speakerLabel:'MASKED LEADER',line:'Hold your perches on the dark stone, strays of Ga’Hoole. Your Whiskered mentor has already learned where true dominion lies—with the **Pure Ones**, not in bedtime stories of embers and hollow trees.'},
    {speaker:'soren',mood:'worried',line:'No... the way he shifts his left shoulder... it can’t be. Band, cut Ezylryb loose now and fly hard for the east cleft!'}
   ];
  }
 },

 ezylrybFreedMidBattle:{
  id:'ezylrybFreedMidBattle',
  title:'Old Screech Unbound',
  buildLines(raw){
   const {flags,setFlag}=ctxOf(raw);
   const sorenAcc=flags.equippedAccessories?.soren;
   const accLine=sorenAcc==='grip_claws'
    ?{speaker:'ezylryb',line:'Hrrrmph—notched grip claws on your talons! About time somebody in my Chaw listened to Bubo about perch discipline!'}
    :sorenAcc==='spur_talons'
     ?{speaker:'ezylryb',line:'Spur talons? Reckless weight on a canyon escape, boy—keep moving east before that masked fanatic clips your tail!'}
     :sorenAcc==='wind_anklet'
      ?{speaker:'ezylryb',line:'A wind anklet! Smart—outfly that iron mask instead of trading blows with it.'}
      :sorenAcc==='kielian_ice_talons'
       ?{speaker:'ezylryb',line:'Kielian ice talons? *Hrrrmph.* Brine-quenched northern steel. I haven’t seen a pair like that in many winters. Frost-Beak won’t be smiling about losing those.'}
       :null;
   return [
    {speaker:'ezylryb',line:'*Chomp... spit!* Blessed Glaux, took you long enough, Soren! Felt my primaries stiffening up on that cold basalt! Wait... why are all seven of you crowding one canyon ledge? And who’s this little one?'},
    ...(accLine?[accLine]:[]),
    {speaker:'eglantine',mood:'determined',emote:{id:'eglantine',kind:'jump'},line:'I’m Eglantine, sir—Soren’s sister. I came to mend wings! Now stay right between Soren and Gylfie—the eastern cleft’s straight ahead!'},
    {speaker:'masked_leader',speakerLabel:'MASKED LEADER',line:'Flee across the water while you still have wind beneath you. When the Pure Ones cross the Sea of Hoolemere under the full moon, neither iron bars nor parliament oaths will save your Tree.'},
    {speaker:'soren',line:'(That voice. That scorn for “bedtime stories”... *Kludd*? No time—get Ezylryb clear of the canyon, now!)' ,onShow:()=>{
     setFlag('act2EzylrybFreedMidBattle',true);
    }}
   ];
  }
 },

 maskedLeaderEscape:{
  id:'maskedLeaderEscape',
  title:'Clear of the Mask',
  buildLines(raw){
   const {setFlag,addChronicle,unlockFolio}=ctxOf(raw);
   return [
    {speaker:'ezylryb',line:'Fly low through the spruce mist—don’t look back till Hoolemere spray touches your feathers! Hrrrmph... nearly forgot how cold canyon stars look when you’re strapped face-down.'},
    {speaker:'gylfie',line:'All eight of us accounted for—and the cleft sealed behind our wake! Wait... Soren. Back on that dais, when the Masked Leader lifted his wing over the torches...'},
    {speaker:'soren',line:'It was Kludd. The notched slate-gray stripe on his secondary feather—and that sneer about Da filling our heads with mush. He didn’t just push me out of our hollow, Gylfie. He joined them... and whatever he’s building under that iron mask isn’t finished.'},
    {speaker:'eglantine',mood:'worried',line:'Soren... Kludd looked straight at me and didn’t even blink. Like he forgot what our tree smelled like.'},
    {speaker:'soren',folio:'iron_mask_pure_ones',line:'Then we remember enough for both of us, Egg. Come on—back to the Great Tree. Ezylryb knows what that army beneath St. Aegolius was gathering for... and the Tree needs warning before dark!' ,onShow:()=>{
     setFlag('act2EzylrybRescued',true);
     unlockFolio('iron_mask_pure_ones');
     addChronicle('Ezylryb Rescued: Escaped the Masked Leader across St. Aggie canyon—Kludd flies with the Pure Ones.');
    }}
   ];
  }
 },

 postRescueCouncil:{
  id:'postRescueCouncil',
  title:'The Gathering Before the Siege',
  buildLines(raw){
   const {setFlag,addChronicle,unlockFolio}=ctxOf(raw);
   return [
    {speaker:'ezylryb',line:'*Chomp... spit!* Clear the council benches, parliament owls—and somebody fetch Bubo up from those coals! While these youngsters were snatching my tail out of St. Aggie’s salt pan, I counted twelve Pure One battle-wings drilling over the northern crags!'},
    {speaker:'otulissa',line:'Twelve? Then those roasted flecks were never just for blinding stray scouts, Ezylryb! Look at my sea-charts: the Pure Ones mean to drift fleck-smoke across the mists of Hoolemere, blind our sentries, and lay a full **Siege of the Great Tree**!'},
    {speaker:'bubo',line:'Then let ’em bring all the cursed slag they can carry! Every anvil from the roots to the high deck will ring hot until every Chaw owl wears clean Ga’Hoolian steel!'},
    {speaker:'twilight',line:'Ha! Hear that, night sky? They couldn’t hold one weathered Screech Owl with three braziers and an iron mask! Wait till they hear my new twenty-stanza “Siege-Breaker’s Anthem”—'},
    {speaker:'digger',line:'Start saving your breath for the perimeter ditches, Twilight. Something cold is crossing the sound tonight—and our real war isn’t over at the canyon rim. It’s just about to knock on Ga’Hoole’s roots.'},
    {speaker:'soren',folio:'shadow_over_hoolemere',line:'Let them come. Six Band owls strong—no, *seven*, counting one stubborn little sister who refused to stay behind—and with Ezylryb back at the hearth, the Great Tree stands ready!',onShow:()=>{
     setFlag('act2PostRescueSeen',true);
     unlockFolio('shadow_over_hoolemere');
     addChronicle('Great Tree Mobilized: Ezylryb restored to Council Hollow — preparing defenses for the coming Siege of the Great Tree.');
    }}
   ];
  }
 },

 hoolemerePatrolBriefing:{
  id:'hoolemerePatrolBriefing',
  title:'Hoolemere Mist Patrol Briefing',
  buildLines(raw){
   const {setFlag}=ctxOf(raw);
   return [
    {speaker:'primrose',line:'Smoke-grey mist is creeping up the eastern causeway off Hoolemere Sound! Four Pure One and crow scouts are probing the cliff gaps below our Upper Flight Deck.'},
    {speaker:'digger',line:'I can either dig along the north chalk ridge to expose their lookout crow’s footing, or check the spruce root cache for bitter-leaf herbs and moss bracing. Which scout line should I work?',choices:[
     {label:'Digger: Scout the chalk ridge (-2 DEF on Crow Scout)',onChoose:()=>{setFlag('patrolDiggerChoice','chalk_ridge');},lines:[
      {speaker:'digger',line:'Understood—loose chalk under their lookout’s talons will crack their stance wide open.'}
     ]},
     {label:'Digger: Check the spruce cache (+1 Herb & spruce cover)',onChoose:()=>{setFlag('patrolDiggerChoice','spruce_cache');},lines:[
      {speaker:'digger',line:'Smart—I’ll unearth fresh bitter-leaf herbs and pack moss along our spruce perches.'}
     ]}
    ]},
    {speaker:'twilight',line:'Someone has to plug the narrow center causeway between the crags so their outrider doesn’t loop behind our navigators. Shall I anchor the exposed span myself with braced talons, or tighten our left flank for speed?',choices:[
     {label:'Twilight: Hold the exposed causeway (+2 DEF Brace ahead)',onChoose:()=>{setFlag('patrolTwilightChoice','hold_causeway');},lines:[
      {speaker:'twilight',line:'Ha! Let every crow in Hoolemere break its beak against Great Grey chest feathers! Guard my flank closely, Digger!'}
     ]},
     {label:'Twilight: Tight Band flank (+1 AGI agile formation)',onChoose:()=>{setFlag('patrolTwilightChoice','flank_with_band');},lines:[
      {speaker:'twilight',line:'Fair enough! A tight, disciplined wedge moves faster than thunder across the slate.'}
     ]}
    ]},
    {speaker:'primrose',line:'One wingbeat left before we dive: I spotted an unlit watch beacon on the cliff and a low-flying Fleck Courier carrying orders. Which target do I take on the opening sweep?',choices:[
     {label:'Primrose: Relight the Watch Beacon (+10% HIT Band-wide)',onChoose:()=>{setFlag('patrolPrimroseChoice','relight_beacon');},lines:[
      {speaker:'primrose',line:'Wait till the sea-fog splits under warm beacon fire—every owl in the Band will see crystal-clear!'}
     ]},
     {label:'Primrose: Intercept the Fleck Courier (-5 HP & -1 MOV on Courier)',onChoose:()=>{setFlag('patrolPrimroseChoice','intercept_courier');},lines:[
      {speaker:'primrose',line:'Blink and you’ll miss me—I’ll clip that courier’s wing before his message leaves the ridge!'}
     ]}
    ]},
    {speaker:'soren',line:'The six of us are ready on the Upper Flight Deck. Launch the Hoolemere Mist Patrol now?',choices:[
     {label:'Launch Hoolemere Mist Patrol',onChoose:()=>{setFlag('_launchHoolemerePatrol',true);},lines:[]},
     {label:'Hold at the Flight Deck for now',onChoose:()=>{setFlag('_launchHoolemerePatrol',false);},lines:[]}
    ]}
   ];
  }
 },

 hoolemerePatrolVictory:{
  id:'hoolemerePatrolVictory',
  title:'Hoolemere Mist Patrol Debrief',
  buildLines(raw){
   const {flags,setFlag,addChronicle}=ctxOf(raw);
   if(!flags.greatTreeOpeningSeen&&!flags.greatTreeReached){
    return [
     {speaker:'twilight',line:'Ha! Look how fast those mist-skulkers scattered when four true wings hit their flank together!'},
     {speaker:'digger',line:'Hold steady a second—the sea-fog’s parting right ahead of our wingtips. Soren, look up through the spray!'},
     {speaker:'gylfie',line:'White bark wider than a whole canyon wall... and lantern-light glowing in a hundred hollows above the waves.'},
     {speaker:'soren',line:'Da’s stories were true, Gylfie. Every word of them. Come on—the Great Tree of Ga’Hoole is right ahead!',onShow:()=>{
      setFlag('hoolemerePatrolCleared',true);
      setFlag('hoolemereCrossingOnly',true);
      addChronicle('Sea of Hoolemere Crossing: The four-owl Band broke through the mist outriders and sighted the Great Tree of Ga’Hoole.');
     }}
    ];
   }
   const dLbl=flags.patrolDiggerChoice==='chalk_ridge'
    ?'Digger’s chalk-ridge probe shook loose the enemy lookout’s footing'
    :'Digger’s spruce cache run kept the Band supplied with fresh healing moss';
   const tLbl=flags.patrolTwilightChoice==='hold_causeway'
    ?'Twilight’s stand on the exposed causeway shielded our flanks cleanly'
    :'Twilight’s tight flank kept the formation light and quick';
   const pLbl=flags.patrolPrimroseChoice==='relight_beacon'
    ?'Primrose’s relit watch beacon cut straight through the sea-fog'
    :'Primrose’s opening ambush grounded the courier before his dispatch spread';
   const synLine=flags.patrolSharedDiggerTwilight
    ?{speaker:'digger',line:'Holding that ridge side-by-side with Twilight inside two winglengths changed everything—find us in Council Hollow when you catch your breath!'}
    :{speaker:'digger',line:'Solid sweep across the mist line. Whenever Twilight and I fight within two paces of each other, our footing locks like bedrock.'};
   return [
    {speaker:'primrose',line:`Clear sky over Hoolemere Sound again! ${pLbl}—and the Pure One outriders won’t risk this ridge again anytime soon.`},
    {speaker:'twilight',line:`Ha! Hear that echo off the water? ${tLbl}, and ${dLbl}.`},
    synLine,
    {speaker:'soren',line:'Ezylryb and Bubo will want a full report down in Council Hollow—both of them promised new Chaw training and custom forge work once the perimeter was tested!',onShow:()=>{
     setFlag('hoolemerePatrolCleared',true);
     setFlag('hoolemereCrossingOnly',false);
     setFlag('chawMilestoneUnlocked',true);
     setFlag('buboFittingEarned',true);
     const own=flags.ownedAccessories||(flags.ownedAccessories=[]);
     if(!own.includes('ember_guard'))own.push('ember_guard');
     const dTag=flags.patrolDiggerChoice==='chalk_ridge'?'Chalk-Ridge Probe':'Spruce Cache Supply';
     const tTag=flags.patrolTwilightChoice==='hold_causeway'?'Causeway Stand':'Tight Band Flank';
     const pTag=flags.patrolPrimroseChoice==='intercept_courier'?'Courier Intercept':'Watch Beacon Relit';
     addChronicle(`Hoolemere Mist Patrol Cleared (${dTag} · ${tTag} · ${pTag}) — Chaw Milestone & Bubo’s Ember-Guard Bands unlocked.`);
    }}
   ];
  }
 },

 diggerTwilightBondBScene:{
  id:'diggerTwilightBondBScene',
  title:'Council Bond · Digger & Twilight',
  buildLines(raw){
   const {flags,setFlag,addChronicle}=ctxOf(raw);
   return [
    {speaker:'twilight',line:'Stand tall beside me, Digger! Even a blind mole from the Northern Waste could see how our wing-to-wing stand on the Hoolemere Patrol shook their formation!'},
    {speaker:'digger',line:'You mostly shouted at the fog, Twilight... though when my sand-blast caught the outrider and your war-boast backed me up within two paces, even the basalt stopped shaking.'},
    {speaker:'soren',line:'Watching a Great Grey brawler and a Burrowing tracker hold the same stone step without trading a single word—that’s a true Ga’Hoolian Bond!',onShow:()=>{
     setFlag('diggerTwilightBondBEarned',true);
     flags.bondRanks=flags.bondRanks||{};
     if(!flags.bondRanks.digger_twilight||flags.bondRanks.digger_twilight==='C'){
      flags.bondRanks.digger_twilight='B';
     }
     addChronicle('Earned Band Bond B (Digger & Twilight) through shared action on Hoolemere Mist Patrol and Council Hollow debrief.');
    }}
   ];
  }
 },

 ezylrybMilestoneScene:{
  id:'ezylrybMilestoneScene',
  title:'Ezylryb’s Chaw Milestone',
  buildLines(raw){
   const {setFlag,addChronicle}=ctxOf(raw);
   return [
    {speaker:'ezylryb',line:'*Chomp... spit.* Heard you swept the Hoolemere causeway without leaning on heavy forge trinkets, Soren. That means your Band actually learned how to read terrain and timing.'},
    {speaker:'ezylryb',line:'Time to carve a real Chaw Milestone into your wings—not cheap extra weight, two genuinely different ways to command a scrap. Pick your focus:',choices:[
     {label:'Collier’s Cinder Break (Unlock 2-tile CINDER BREAK: 4 dmg & -2 DEF sunder)',onChoose:()=>{
      setFlag('sorenChawMilestone','cinder_break');
      addChronicle('Chaw Milestone Chosen: Collier’s Cinder Break (-2 DEF sunder technique from range 2).');
     },lines:[
      {speaker:'ezylryb',line:'Cinder Break it is—crack heavy armor plates from two paces out so the whole Band tears right through.'}
     ]},
     {label:'Weather-Chaw Squall Wing (+1 MOV, SQUALL WARD buff & -15% enemy HIT on T perches)',onChoose:()=>{
      setFlag('sorenChawMilestone','squall_wing');
      addChronicle('Chaw Milestone Chosen: Weather-Chaw Squall Wing (+1 MOV, Squall Ward, -15% HIT taken on T perches).');
     },lines:[
      {speaker:'ezylryb',line:'Squall Wing it is. Never stay planted on flat slate when a thermal and a high perch can make every scout swipe at empty air.'}
     ]}
    ]}
   ];
  }
 },

 patrolDebriefDigger:{
  buildLines(raw){
   const {flags,setFlag}=ctxOf(raw);
   setFlag('hoolemereDebriefSeen',true);
   const msg=flags.patrolDiggerChoice==='chalk_ridge'
    ?'That chalk-ridge slide we triggered exposed every crow talon on the north bluff. Glad you trusted the desert tracker’s nose!'
    :'Breaking open that spruce-root cache gave our wounded owls real breathing room on the bridge—sometimes provisioning wins before the first wingbeat.';
   return [{speaker:'digger',line:msg}];
  }
 },

 patrolDebriefTwilight:{
  buildLines(raw){
   const {flags,setFlag}=ctxOf(raw);
   setFlag('hoolemereDebriefSeen',true);
   const msg=flags.patrolTwilightChoice==='hold_causeway'
    ?'Holding the exposed causeway with Braced talons drew every crow straight onto my shield—magnificent material for Canto Twelve!'
    :'Flying in tight Band flank let our whole line strike before those outriders even raised a wing!';
   return [{speaker:'twilight',line:msg}];
  }
 },

 patrolDebriefPrimrose:{
  buildLines(raw){
   const {flags,setFlag}=ctxOf(raw);
   setFlag('hoolemereDebriefSeen',true);
   const msg=flags.patrolPrimroseChoice==='relight_beacon'
    ?'Relighting the Hoolemere Watch Beacon pushed the mist clean off the cliffs—everyone’s sight cleared the moment the flame caught!'
    :'Clipping that Fleck Courier at the start slowed him down by a whole wing-length and dropped his guard before he could rally the patrol!';
   return [{speaker:'primrose',line:msg}];
  }
 },

 patrolDebriefBubo:{
  buildLines(){
   return [
    {speaker:'bubo',line:'Clang. Back from the Hoolemere Mist Patrol with scorched feathers and clean gizzards? Good! I hammered a special pair of **Ember-Guard Bands** for you on the forge anvil.'},
    {speaker:'bubo',line:'They fit right over the talons and turn aside the worst of any counter-blow. Come to the bench whenever you’re ready and we’ll fit them.'},
    {speaker:'system',line:'Tactical Brief: Ember-Guard Bands grant +1 DEF, +2 Max MP, and shave -2 DMG off every enemy counter-strike.'}
   ];
  }
 },

 twilightQuestHook:{
  id:'twilightQuestHook',
  title:'The Orphan’s Ballad of the Great Down',
  buildLines(raw){
   const {setFlag}=ctxOf(raw);
   return [
    {speaker:'twilight',emote:{id:'twilight',kind:'jump'},line:'Halt, Soren! Lend your ear to an epic that will echo through the ages: *The Ballad of the Scourge of Crows, Part Forty-Two!*'},
    {speaker:'soren',line:'Forty-two? Twilight... you’ve been singing battle verses since we crossed Kuneer, but you never talk about before you learned to fight. Where was your family hollow?'},
    {speaker:'twilight',line:'...My hollow?'},
    {speaker:'twilight',line:'Never had one, Soren. I was hatched in an abandoned raven skull out on the gale-swept rocks of the Great Down. No parents. Just freezing wind, scavengers, and my own loud beak.'},
    {speaker:'gylfie',line:'You grew up alone in the Great Down? That’s hundreds of leagues of barren stone...'},
    {speaker:'twilight',line:'Aye. But yesterday, Digger caught wind of a nasty flock—Grizz and his Down-Claw scavengers. They’ve established a roost on the high canyon crags, boasting that they broke the Great Greys of the Down and stole their battle claws!'},
    {speaker:'digger',line:'Their tracks are foul, Twilight. Shards of old steel, birdbones, and picked-clean nests. If your kin stood their ground up there... those scavengers are bragging over their graves.'},
    {speaker:'twilight',line:'So what say you, Band? Do we let those carrion kites mock Great Grey honor—or do we fly together and teach Grizz why owls fear the Twilight?',choices:[
     {label:'“We fly with you, Twilight. The Band always backs each other!”',onChoose:()=>{
      setFlag('_launchTwilightQuest',true);
     },lines:[
      {speaker:'twilight',emote:{id:'twilight',kind:'jump'},line:'Magnificent! Spread those wings, comrades—let the Great Down hear the chorus of Ga’Hoole!'}
     ]},
     {label:'“Tell me what you remember about the Down first.”',onChoose:()=>{},lines:[
      {speaker:'twilight',line:'The wind never stops howling out there. It teaches you to fight before your pinfeathers even come in. I swore I’d never bow my head to any bird—and with you three beside me, I never will.'},
      {speaker:'twilight',line:'Whenever you’re ready to take the high thermal with me, speak the word and we dive!'}
     ]},
     {label:'“Give us a moment to prepare our talons first.”',onChoose:()=>{},lines:[
      {speaker:'twilight',line:'Sharpen those talons at Bubo’s forge, Soren! Grizz’s scavengers hit hard, but they won’t stand against our steel!'}
     ]}
    ]}
   ];
  }
 },

 twilightQuestVictory:{
  id:'twilightQuestVictory',
  title:'The Truth of the Great Down',
  buildLines(raw){
   const {unlockFolio}=ctxOf(raw);
   return [
    {speaker:'grizz',line:'Stay your talons! Hold off, Great Grey—we yield the ridge! Take the steel and spare my wings!'},
    {speaker:'twilight',line:'Yield? You crow-hearted rogue! You claimed you broke the Great Greys and scattered our chicks to the kites!'},
    {speaker:'grizz',line:'A boast—pure boast to keep the mountain ravens off our trail! We never broke them! A pair of giant Greys fought thirty scavengers in the teeth of a gale to guard one single egg buried deep in down-feathers! They fought until the rocks broke beneath them!'},
    {speaker:'twilight',line:'...They... they fought for the egg?'},
    {speaker:'grizz',line:'Aye! We only found these notched battle claws left on the ledge after the storm cleared. Here—take them! The old Great Grey commander’s talons. They belong to you anyway!'},
    {speaker:'soren',line:'Twilight... your parents didn’t abandon you. They gave their lives so you could hatch free.'},
    {speaker:'twilight',folio:'twilight_ballad_great_down',line:'They fought thirty... and left their claws on the stone for me. Listen to the wind through these blades, Soren. It doesn’t sound like an orphan’s cry anymore. It sounds like a warrior’s song.',onShow:()=>{
     unlockFolio('twilight_ballad_great_down');
    }},
    {speaker:'digger',line:'A song that rings true right through the bedrock, brother. Let’s head back to the Great Tree—with your father’s talons leading the flight.'}
   ];
  }
 }
};

export const ACT2_FOLIO_ORDER=[
 'forbidden_book_flecks',
 'canyon_return_scars',
 'blue_fog_magnetic_ore',
 'iron_mask_pure_ones',
 'shadow_over_hoolemere',
 'twilight_ballad_great_down',
 'kielian_ice_talons'
];

export const ACT2_FOLIOS={
 forbidden_book_flecks:{
  id:'forbidden_book_flecks',
  numeral:'VI',
  kicker:'ILLUMINATED FOLIO VI · THE SEALED ARCHIVE',
  title:'The Forbidden Book of the Flecks',
  emblem:'compass',
  portrait:'otulissa-bust.webp',
  headerArt:'folio-forbidden-book-flecks.webp',
  epigraph:'“Any instrument built to confuse a bird’s gizzard strikes deeper than claws.”',
  unlockHint:'Examine the sealed treatise in the Great Tree archives',
  pages:[
   {
    heading:'Pages Removed from the Ga’Hoolian Canon',
    paragraphs:[
     'Tucked behind the dusty weather almanacs on the highest library limb of the Great Tree rests a charred leather codex stripped of every Parliament seal. Scribes of the early island wars sealed such books away not from cowardice, but because the craft inside could weaponize an owl’s very sense of stars and earth.',
     'Within its unnumbered leaves, diagrams show how tiny gray grains harvested from distant meteoric rocks—innocently named “flecks” by young owls who sorted them in St. Aegolius tin dishes—can be heated in stone braziers until an invisible pull fogs every owl’s internal magnetite compass.'
    ]
   },
   {
    heading:'Otulissa’s Tactical Deduction',
    paragraphs:[
     'Where seasoned fighters looked at Ezylryb’s three-moon absence and feared another ambush by crows or rogue hawks, Otulissa matched the pale gray grains on Soren’s quill to the banned diagrams. A storm hadn’t blown the Weather Chaw leader off course: someone across the canyon had forged flecks into an aerial trap.',
     'By charting star bearings from outside the brazier glow, an observant owl can disrupt a heated crucible before the Band plunges blindly into magnetic fog.'
    ]
   }
  ]
 },

 canyon_return_scars:{
  id:'canyon_return_scars',
  numeral:'VII',
  kicker:'ILLUMINATED FOLIO VII · OLD SCARS OF THE CANYON',
  title:'Returning to St. Aegolius on Free Wings',
  emblem:'canyon',
  portrait:'gylfie-portrait.webp',
  headerArt:'folio-canyon-return-scars.webp',
  headerImg:'folio-canyon-return-scars.webp',
  img:'folio-canyon-return-scars.webp',
  epigraph:'“It looks smaller from the rim when you know how many owl-lengths you are.”',
  unlockHint:'Scout the high canyon watch-slate during Act II',
  pages:[
   {
    heading:'A Different Light on the Basalt',
    paragraphs:[
     'No fledgling who survived the moon-blinking shelves of St. Aegolius ever returns lightly. Every stone notch still smells of cold damp feathers and whispered tallies scratched into clay trays. Yet returning beside a loyal Band changes the geometry of fear: what once towered like an endless prison cliff now reveals patrol gaps, blind angles, and sloppy sentry pride.',
     'Listening from the high wind-split, Gylfie discovered that old intake discipline could be turned backward against the Academy itself—using the very numbers meant to erase names as a lever to scatter confused guards off their stairs.'
    ]
   }
  ]
 },

 blue_fog_magnetic_ore:{
  id:'blue_fog_magnetic_ore',
  numeral:'VIII',
  kicker:'ILLUMINATED FOLIO VIII · THE UNDER-GALLERIES',
  title:'The Blue Fog & Copper Insulation',
  emblem:'moon',
  portrait:'digger-bust.webp',
  headerArt:'folio-blue-fog-magnetic-ore.webp',
  epigraph:'“Stone and copper know where the earth pulls, even when eyes lose the horizon.”',
  unlockHint:'Inspect the lower canyon works during Act II',
  pages:[
   {
    heading:'Beneath the Pellet Pits',
    paragraphs:[
     'Deep below St. Aegolius’s public courtyards run older mining sluices—limestone culverts carved long before the academy adopted its harsh orphanage pretense. Here roasted magnetite flecks cool over copper pans before being hauled to storage vaults in the lower canyon.',
     'Inside that cold blue aura, even veteran warriors lose precision (-20% HIT) and poise (-2 DEF) while trying to track enemy swoops—unless sheltered by steady footing, insulated metal work, or a scholar breaking the source from afar.'
    ]
   }
  ]
 },

 iron_mask_pure_ones:{
  id:'iron_mask_pure_ones',
  numeral:'IX',
  kicker:'ILLUMINATED FOLIO IX · BROTHER IN IRON',
  title:'The Owl Behind the Steel Mask',
  emblem:'feather',
  portrait:'kludd-portrait.webp',
  headerArt:'folio-iron-mask-pure-ones.webp',
  epigraph:'“Some owlets fall from the nest. Others jump for whatever gleams below.”',
  unlockHint:'Complete the eastern canyon mission in Act II',
  pages:[
   {
    heading:'High-Forged Vanity',
    paragraphs:[
     'True Guardians of Ga’Hoole wear battle claws forged purely on the talon—leaving face, eyes, and plumage open so every friend knows who flies beside them. Across the northern icefields and storm-swept pine ridges, a darker tradition has hardened among the Pure Ones: Barn Owls who hammer masks of blackened battle-steel across their facial discs to hide scars, erase mercy, and command weaker owls through terror.',
     'Seeing Kludd’s familiar shoulder-shift beneath the iron mask over Ezylryb’s dais confirmed a wound deeper than any canyon cut—one that neither steel claws nor hasty words could mend in a single flight.'
    ]
   }
  ]
 },

 shadow_over_hoolemere:{
  id:'shadow_over_hoolemere',
  numeral:'X',
  kicker:'ILLUMINATED FOLIO X · EVE OF THE STORM',
  title:'Clouds Over the Sea of Hoolemere',
  emblem:'tree',
  portrait:'ezylryb-portrait.webp',
  headerArt:'folio-shadow-over-hoolemere.webp',
  epigraph:'“An island’s safety never lies in how thick its bark grows, only in who stands watch upon its boughs.”',
  unlockHint:'Convene the war council at the Great Tree in Act II',
  pages:[
   {
    heading:'No Time for Empty Victories',
    paragraphs:[
     'With Ezylryb limping proudly back to the council hearth and all seven Band owls returning across the mist, lesser owls might have hung lanterns and declared peace across the kingdoms. Instead, the whiskered Screech Owl scratched war formations into the bark floor of Council Hollow.',
     'St. Aegolius’s fleck vaults were never an isolated secret—they were supply stores for an impending Pure One assault across the Sea of Hoolemere. Between Bubo’s roaring coals, Otulissa’s anti-fleck theorems, and a Band hardened from Tyto to Kuneer, the Great Tree prepares now not for quiet legends, but for the Siege ahead.'
    ]
   }
  ]
 },

 twilight_ballad_great_down:{
  id:'twilight_ballad_great_down',
  numeral:'XI',
  kicker:'ILLUMINATED FOLIO XI · THE ORPHAN’S BALLAD',
  title:'The Battle Claws of the Great Down',
  emblem:'feather',
  portrait:'twilight-bust.webp',
  headerArt:'folio-twilight-ballad-great-down.webp',
  headerImg:'folio-twilight-ballad-great-down.webp',
  img:'folio-twilight-ballad-great-down.webp',
  epigraph:'“A rogue without a nest-bough still flies under the same stars.”',
  unlockHint:'Complete Twilight’s personal quest: The Scavengers of the Great Down',
  pages:[
   {
    heading:'The Legend of the Great Down Clutch',
    paragraphs:[
     'Across the barren rock plateau known as the Great Down, winds howl fiercely enough to strip down-feathers from newly hatched owls. Long before Twilight flew into Kuneer reciting boisterous battle-rhymes, mountain scavengers spoke in fearful whispers of a lone Great Grey pair who defended their solitary nesting hollow against an entire raven horde.',
     'Though their hollow was battered by storms and raiders, their sacrifice bought life for a single unhatched egg nestled within the down. The chick who emerged spoke in song and fought like thunder—never knowing he carried the gizzard of true kings.'
    ]
   },
   {
    heading:'Heirloom of the Great Greys',
    paragraphs:[
     'Recovered from the scavenger captain Grizz, the Great Down Battle Claws (+3 ATT, +1 DEF, +1 Max MP) are forged from cold northern meteoric iron, perfectly weighted for a heavy Great Grey brawler.',
     'When strapped onto Twilight’s talons, his vanguard strikes bite with ancestral precision, empowering his devastating collaborative Dual-Techs alongside Soren and Digger.'
    ]
   }
  ]
 },
 kielian_ice_talons:{
  id:'kielian_ice_talons',
  numeral:'XII',
  kicker:'ILLUMINATED FOLIO XII · THE FROST CRAGS',
  title:'The Kielian Smiths of the Bitter Sea',
  emblem:'feather',
  portrait:'folio-kielian-smiths.webp',
  headerArt:'folio-kielian-smiths.webp',
  headerImg:'folio-kielian-smiths.webp',
  img:'folio-kielian-smiths.webp',
  epigraph:'“Cold metal bites twice as deep when the wind carries sea-salt.”',
  unlockHint:'Complete Chapter 5: The Bitter Sea & Ice Talons',
  pages:[
   {
    heading:'The Glacial Forges of the Northern Kingdoms',
    paragraphs:[
     'Far beyond the storm rim of the Sea of Hoolemere lie the frozen fjords of the Northern Kingdoms, where jagged glaciers calve into the dark Bitter Sea. Long before the Pure Ones built their masked hierarchy in the south, legendary smiths known as the Kielian artisans learned to quench red-hot iron in sea-brine crevasses, producing blades so hard and crystalline that northern warriors called them Ice Talons.',
     'Unlike the heavy bludgeoning iron worn by canyon guards, Kielian weapons are balanced for high-velocity dive strikes across arctic updrafts, turning even an icy gust into a weapon.'
    ]
   },
   {
    heading:'Defending the Northern Flight Lanes',
    paragraphs:[
     'When the renegade warlord Frost-Beak attempted to blockade Cape Glaux with his Skua mercenaries, he assumed Southern owls would freeze before reaching talon range. But Soren and the Band brought the Colliering coal-heat of the Great Tree into the blizzard, proving that courage and hearth warmth can outlast any frost-wind.',
     'The reclaimed Kielian Ice Talons (+3 ATT, +2 AGI, +1 Max MP) grant swift, razor-sharp edge to whichever Guardian takes point against the gathering storm.'
    ]
   }
  ]
 }
};
