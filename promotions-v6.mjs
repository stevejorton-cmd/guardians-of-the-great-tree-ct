/**
 * Promotions v6 (Sprint S5). Data and dialogue by Opus 5.5. No DOM. Design doc §3.3.
 * Wire into chapter.mjs next to CHAW_MILESTONES. Stats are first-pass; tune after playtest.
 *
 * Unlock: an owl at Lv 7+ (lowered from the doc's 8 so a normal run reaches it before the Siege),
 * the Band at the Great Tree, and act2EzylrybRescued. Promotion is permanent; the preview shows everything.
 * On promote: +3 max HP (and HP), +1 to each `primary` stat, `growth` deltas added, `technique` learned
 * (or `passive` applied), class name replaces `cls`, battle stance + portrait art swap.
 * Secret item held (storyFlags.secretItems[owl]===true) → +1 to every stat and `secretTitle` instead of `name`.
 */

export const PROMOTION_LEVEL = 7;

export const PROMOTION_TECHNIQUES = {
 coal_strike:{id:'coal_strike',name:'COAL STRIKE',mp:3,range:1,dmg:7,defDebuff:1,burn:{dmg:2,rounds:2},exp:28,kind:'wing',targetType:'foe',
  desc:'Drive a live coal into a foe’s guard (7 dmg, -1 DEF, then 2 dmg each round for 2 rounds).'},
 cutting_echo:{id:'cutting_echo',name:'CUTTING ECHO',mp:3,range:2,dmg:5,stun:1,exp:26,kind:'call',targetType:'foe',
  desc:'A call so sharp it cuts the air (5 dmg + stun, range 2).'},
 polaris_line:{id:'polaris_line',name:'POLARIS LINE',mp:4,range:0,bandHitBuff:10,rounds:2,exp:24,kind:'call',targetType:'self',
  desc:'Fix the whole Band on one true star (+10% hit for every owl, 2 rounds).'},
 iron_stand:{id:'iron_stand',name:'IRON STAND',mp:3,range:0,adjacentAllyDef:2,exp:22,kind:'stance',targetType:'self',
  desc:'Plant like a cliff; every ally beside Twilight gains +2 DEF for the battle (max +4).'},
 battle_ballad:{id:'battle_ballad',name:'BATTLE BALLAD',mp:4,range:0,allyAttAura:{radius:2,att:1,rounds:2},exp:24,kind:'call',targetType:'self',
  desc:'A verse the whole Band can fly to (allies within 2: +1 ATT for 2 rounds).'},
 burrow:{id:'burrow',name:'BURROW',mp:2,range:0,untargetableUntilNextTurn:true,exp:18,kind:'stance',targetType:'self',
  desc:'Dig in where nothing can reach (cannot be targeted until Digger’s next turn).'},
 sand_veil:{id:'sand_veil',name:'SAND VEIL',mp:3,range:3,areaRadius:2,enemyHitDebuff:20,rounds:2,exp:24,kind:'field',targetType:'tile',
  desc:'Lift a curtain of grit over a patch of ground (foes within 2 of the tile: -20% hit, 2 rounds).'},
 codex_ward:{id:'codex_ward',name:'CODEX WARD',mp:2,range:2,fleckShieldRounds:3,clearFleck:true,exp:20,kind:'observe',targetType:'ally',
  desc:'Recite the old bearings over an ally (immune to flecks for 3 rounds).'},
 lodestone_lance:{id:'lodestone_lance',name:'LODESTONE LANCE',mp:3,range:3,dmg:5,vsFleckMultiplier:2,exp:26,kind:'observe',targetType:'foe',
  desc:'Turn the flecks’ own pull against a foe (5 dmg at range 3; double if the foe stands in a fleck field).'},
 twin_dart:{id:'twin_dart',name:'TWIN DART',mp:3,range:2,hits:2,dmg:4,critChance:0.25,exp:26,kind:'wing',targetType:'foe',
  desc:'Two swoops before the foe can turn (two hits of 4, each 25% crit, no counter).'},
 warm_hearth:{id:'warm_hearth',name:'WARM HEARTH',mp:4,range:0,areaHeal:{radius:1,heal:6,includeSelf:true},exp:24,kind:'care',targetType:'self',
  desc:'Gather the wounded close (Eglantine and every ally beside her heal 6).'},
 moon_ward:{id:'moon_ward',name:'MOON-WARD',mp:3,range:2,negateNextHit:true,rounds:2,exp:22,kind:'care',targetType:'ally',
  desc:'A ward of moonlight on an ally’s wing (the next hit against them does nothing; lasts 2 rounds).'}
};

export const PROMOTIONS = {
 soren:{
  ember_knight:{id:'ember_knight',name:'Ember Knight',chaw:'Colliering',primary:['att','hp'],growth:{att:1,hp:1},technique:'coal_strike',
   secretItem:'noctus_feather',secretTitle:'Ember Knight of Tyto',art:'soren-promo-ember-knight',
   blurb:'A collier who carries the fire into the fight.'},
  storm_lancer:{id:'storm_lancer',name:'Storm Lancer',chaw:'Weather',primary:['agi','mov'],growth:{agi:1},passive:{stoopBonus:4},
   secretItem:'noctus_feather',secretTitle:'Storm Lancer of Tyto',art:'soren-promo-storm-lancer',
   blurb:'Reads the wind and falls with it. Stoops hit for +4 instead of +2.'}
 },
 gylfie:{
  star_reader:{id:'star_reader',name:'Star-Reader',chaw:'Navigation',primary:['mp','agi'],growth:{mp:1},technique:'polaris_line',
   secretItem:'saguaro_star_chart',secretTitle:'Star-Reader of Kuneer',art:'gylfie-promo-star-reader',blurb:'Fixes the whole Band to one true star.'},
  wind_cutter:{id:'wind_cutter',name:'Wind-Cutter',chaw:'Weather',primary:['agi','att'],growth:{agi:1},technique:'cutting_echo',
   secretItem:'saguaro_star_chart',secretTitle:'Wind-Cutter of Kuneer',art:'gylfie-promo-wind-cutter',blurb:'Small enough to fly through the gap in a gale.'}
 },
 twilight:{
  vanguard:{id:'vanguard',name:'Vanguard',chaw:'Colliering',primary:['def','hp'],growth:{def:1,hp:1},technique:'iron_stand',
   secretItem:'great_down_claws',secretTitle:'Vanguard of the Great Down',art:'twilight-promo-vanguard',blurb:'The wall the Band flies behind.'},
  war_poet:{id:'war_poet',name:'War-Poet',chaw:'Ga’Hooleology',primary:['mp','att'],growth:{mp:1},technique:'battle_ballad',
   secretItem:'great_down_claws',secretTitle:'Last Poet of the Great Down',art:'twilight-promo-war-poet',blurb:'His verses steady every wing in earshot.'}
 },
 digger:{
  earth_warden:{id:'earth_warden',name:'Earth-Warden',chaw:'Tracking',primary:['def','agi'],growth:{def:1},technique:'burrow',
   secretItem:'burrow_flint_idol',secretTitle:'Earth-Warden of Kuneer',art:'digger-promo-earth-warden',blurb:'The ground hides him and warns him.'},
  sand_sage:{id:'sand_sage',name:'Sand-Sage',chaw:'Ga’Hooleology',primary:['mp','def'],growth:{mp:1},technique:'sand_veil',
   secretItem:'burrow_flint_idol',secretTitle:'Sand-Sage of the Old Burrows',art:'digger-promo-sand-sage',blurb:'Turns the desert itself against the enemy’s eyes.'}
 },
 otulissa:{
  archivist:{id:'archivist',name:'Archivist',chaw:'Ga’Hooleology',primary:['mp','agi'],growth:{mp:1},technique:'codex_ward',
   secretItem:'strix_struma_quill',secretTitle:'Keeper of the Seventh Scroll',art:'otulissa-promo-archivist',blurb:'What she has read, she can shield others with.'},
  fleck_breaker:{id:'fleck_breaker',name:'Fleck-Breaker',chaw:'Weather',primary:['att','agi'],growth:{att:1},technique:'lodestone_lance',
   secretItem:'strix_struma_quill',secretTitle:'Fleck-Breaker of the Tree',art:'otulissa-promo-fleck-breaker',blurb:'Turns the flecks’ pull back on those who forged them.'}
 },
 primrose:{
  search_rescue_captain:{id:'search_rescue_captain',name:'Search & Rescue Captain',chaw:'Search & Rescue',primary:['def','hp'],growth:{def:1,hp:1},
   passive:{carryUpgrade:true},secretItem:'rescue_bell',secretTitle:'Captain of the Rescue Bell',art:'primrose-promo-search-rescue-captain',
   blurb:'Carry costs her no movement, and she can carry a standing ally too.'},
  star_dart:{id:'star_dart',name:'Star-Dart',chaw:'Navigation',primary:['agi','att'],growth:{agi:1},technique:'twin_dart',
   secretItem:'rescue_bell',secretTitle:'Star-Dart of the Spruce',art:'primrose-promo-star-dart',blurb:'Two strikes before a foe can turn.'}
 },
 eglantine:{
  hearth_mender:{id:'hearth_mender',name:'Hearth-Mender',chaw:'Search & Rescue',primary:['mp','hp'],growth:{mp:1},technique:'warm_hearth',
   secretItem:'eglantine_star_stone',secretTitle:'Hearth-Mender of Tyto',art:'eglantine-promo-hearth-mender',blurb:'Heals everyone gathered close to her.'},
  moon_ward:{id:'moon_ward',name:'Moon-Ward',chaw:'Ga’Hooleology',primary:['def','mp'],growth:{def:1},technique:'moon_ward',
   secretItem:'eglantine_star_stone',secretTitle:'Moon-Ward of the Star-Stone',art:'eglantine-promo-moon-ward',blurb:'One blow, turned aside by moonlight.'}
 }
};

/** Secret items. `source` says where each comes from; S8 quests grant most of them. */
export const SECRET_ITEMS = {
 noctus_feather:{name:'Noctus’s Feather',source:'Soren’s quest “The Empty Hollow”'},
 saguaro_star_chart:{name:'Saguaro Star-Chart',source:'Gylfie’s quest “The Saguaro Hollow”'},
 great_down_claws:{name:'Great Down Battle Claws',source:'Twilight’s quest (already in the game: twilightQuestComplete)'},
 burrow_flint_idol:{name:'Burrow-Flint Idol',source:'Digger’s quest “The Fleck-Cache of Ancient Kuneer”'},
 strix_struma_quill:{name:'Strix Struma’s Star-Quill',source:'Otulissa’s quest “Strix Struma’s Lesson”'},
 rescue_bell:{name:'Rescue Bell',source:'Primrose’s quest “Ember Rescue”'},
 eglantine_star_stone:{name:'Eglantine’s Star-Stone',source:'The star-carved stone by the Tyto brook (existing prop); Eglantine’s quest also grants it if missed'}
};

/** The Parliament Promotion Rite (Council Hollow). Lines use the usual scene shape. */
export const PROMOTION_RITE = {
 // First time any owl is eligible: Ezylryb calls them in.
 intro:[
  {speaker:'ezylryb',line:'Hrrmph. Come here, the lot of you. The Parliament has been watching you fly, whether you noticed or not.'},
  {speaker:'ezylryb',line:'When an owl of this Tree has flown long enough and hard enough, it is asked a question. Not “what are you good at?” Any fool can answer that. The question is “what will you become?”'},
  {speaker:'otulissa',mood:'joyful',line:'The Rite of the Chaws. I have read every account of it. I did not dare hope we would be asked so soon.'},
  {speaker:'ezylryb',line:'Don’t hope, scholar. Choose. And choose carefully: the Tree does not ask twice.'}
 ],
 // Per owl, shown before the two-branch preview.
 ask:{
  soren:{speaker:'ezylryb',line:'Soren. You have carried coals and you have read the wind. Which will you carry into the next fight?'},
  gylfie:{speaker:'ezylryb',line:'Gylfie. Stars or wind. You have never once been lost. Decide which gift the Band needs more.'},
  twilight:{speaker:'ezylryb',line:'Twilight. Shield or song. And before you answer: no, you may not have both.'},
  digger:{speaker:'ezylryb',line:'Digger. The ground has taught you patience. Will you guard it or turn it into a weapon?'},
  otulissa:{speaker:'ezylryb',line:'Otulissa. You have read more than the rest of the Band together. Will you keep that knowledge, or break things with it?'},
  primrose:{speaker:'ezylryb',line:'Primrose. Search and Rescue would have you as a captain. The Navigation ryb thinks you were born to dart between stars. Well?'},
  eglantine:{speaker:'ezylryb',line:'Eglantine. You mend what others break. Will you gather the wounded close, or turn the blows aside before they land?'}
 },
 // After choosing. Keyed by class id.
 after:{
  ember_knight:[{speaker:'soren',mood:'determined',line:'Colliering. If I’m going to fly into fire anyway, I’d rather bring it with me.'}],
  storm_lancer:[{speaker:'soren',mood:'determined',line:'Weather. Ezylryb says the wind tells the truth faster than any scout. I want to hear all of it.'}],
  star_reader:[{speaker:'gylfie',mood:'joyful',line:'Navigation. Every owl in the Band, on one bearing. I’ve been doing it quietly for years. Now it’s official.'}],
  wind_cutter:[{speaker:'gylfie',mood:'determined',line:'Weather. Big owls get pushed around by a gale. I get to go straight through it.'}],
  vanguard:[{speaker:'twilight',mood:'determined',line:'The shield, then. Let them break their beaks on old Twilight while the Band does the clever part.'}],
  war_poet:[{speaker:'twilight',mood:'joyful',line:'The song! Did anyone doubt it? Clear the hollow. I feel an ode to myself coming on.'}],
  earth_warden:[{speaker:'digger',line:'I’ll guard it. The ground has looked after me since Kuneer. It’s my turn.'}],
  sand_sage:[{speaker:'digger',line:'Sand gets in everything. I may as well decide where.'}],
  archivist:[{speaker:'otulissa',line:'I shall keep it. Every bearing, every scroll. A Band that remembers cannot be fooled twice.'}],
  fleck_breaker:[{speaker:'otulissa',mood:'determined',line:'I shall break things with it. Strix Emerilla wrote that knowledge is a talon. I intend to use mine.'}],
  search_rescue_captain:[{speaker:'primrose',mood:'determined',line:'Captain. Nobody gets left on the ground while I can still fly.'}],
  star_dart:[{speaker:'primrose',mood:'joyful',line:'Stars! I’ll be gone before they’ve finished turning round.'}],
  hearth_mender:[{speaker:'eglantine',line:'Close. I want them close, where I can reach them.'}],
  moon_ward:[{speaker:'eglantine',line:'Turned aside. I don’t want anyone I love to be hit at all.'}]
 },
 // Secret item held at promotion.
 secretBonus:{
  noctus_feather:[{speaker:'soren',line:'Da’s feather. I’ll carry it into every fight. He’d have liked that.'}],
  saguaro_star_chart:[{speaker:'gylfie',line:'The chart from home. I know every star on it. I learned them before I could fly.'}],
  great_down_claws:[{speaker:'twilight',line:'My father’s claws. Let the Great Down hear that his son has a title now.'}],
  burrow_flint_idol:[{speaker:'digger',line:'The old ones of Kuneer carved this. I’ll try to be worth it.'}],
  strix_struma_quill:[{speaker:'otulissa',line:'Her quill. She would say I am holding it wrong. I shall hold it anyway.'}],
  rescue_bell:[{speaker:'primrose',line:'Everyone who hears this bell gets carried home. That’s a promise.'}],
  eglantine_star_stone:[{speaker:'eglantine',line:'My star-stone from Tyto. I kept it the whole time, Soren. Even then.'}]
 },
 // When no one is eligible yet.
 notYet:[{speaker:'ezylryb',line:'Not yet. Fly a few more battles and come back. The Rite will keep.'}]
};
