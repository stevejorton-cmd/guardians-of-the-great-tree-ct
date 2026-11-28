/**
 * Forge (Sprint S9), music and New Game+ (Sprint S12). Data and dialogue by Opus 5.5. No DOM.
 * Design doc §3.7, §5, §6. Stats and drop rates are first-pass.
 */

// ───────────────────────── S9 · Bubo's Forge ─────────────────────────
export const MATERIALS = {
 kielian_ore:{id:'kielian_ore',name:'Kielian Ore',icon:'mat-kielian-ore.webp',desc:'Blue-grey ore from the northern shelves. It rings when struck.'},
 fleck_iron:{id:'fleck_iron',name:'Fleck-Iron',icon:'mat-fleck-iron.webp',desc:'Iron purged of flecks in Bubo’s forge. It no longer hums.'},
 sea_glass:{id:'sea_glass',name:'Sea-Glass',icon:'mat-sea-glass.webp',desc:'Glass worn smooth by Hoolemere’s tides.'},
 ember_coal:{id:'ember_coal',name:'Ember Coal',icon:'mat-ember-coal.webp',desc:'A collier’s coal that stays hot for days.'},
 pine_pitch:{id:'pine_pitch',name:'Pine Pitch',icon:'mat-pine-pitch.webp',desc:'Sticky resin from Tyto’s firs.'},
 burrow_flint:{id:'burrow_flint',name:'Burrow Flint',icon:'mat-burrow-flint.webp',desc:'Hard flint from the old burrows of Kuneer.'},
 crow_quill:{id:'crow_quill',name:'Crow Quill',icon:'mat-crow-quill.webp',desc:'A stiff black quill dropped by a fleeing crow.'},
 silver_feather:{id:'silver_feather',name:'Silver Feather',icon:'mat-silver-feather.webp',rare:true,desc:'A feather with a silver sheen. Nobody is sure what bird it came from.'}
};

/** Drops: rolled once per won battle from the battle's table, seeded by the battle seed (no save-scumming). */
export const DROP_TABLES = {
 crows:[['crow_quill',0.8],['pine_pitch',0.3]],
 desert:[['burrow_flint',0.7],['crow_quill',0.2]],
 pure_ones:[['fleck_iron',0.6],['ember_coal',0.4],['silver_feather',0.05]],
 sea:[['sea_glass',0.7],['kielian_ore',0.3]],
 st_aegolius:[['fleck_iron',0.5],['burrow_flint',0.3]],
 siege:[['kielian_ore',0.6],['fleck_iron',0.6],['silver_feather',0.15]],
 note:'Assign each existing and new battle a table by its main enemy type. Story battles give drops too, on the first win only. Map props: Neon may add up to 6 one-time material pickups in explore zones (one per zone at most), using the existing chest/prop flow.'
};

export const FORGE_ACCESSORIES = {
 sea_glass_anklet:{id:'sea_glass_anklet',name:'Sea-Glass Anklet',slot:'talons',icon:'icon-sea-glass-anklet.webp',agi:2,waterEvade:5,
  summary:'+2 AGI · +5% evade next to water',desc:'Tide-smoothed glass threaded on a cord. Light, quick, and lucky by the sea.'},
 fleck_iron_spurs:{id:'fleck_iron_spurs',name:'Fleck-Iron Spurs',slot:'talons',icon:'icon-fleck-iron-spurs.webp',att:2,fleckDefImmune:true,
  summary:'+2 ATT · immune to the fleck DEF penalty',desc:'Spurs of purged iron. The flecks can’t get a grip on them.'},
 pitch_bound_grips:{id:'pitch_bound_grips',name:'Pitch-Bound Grips',slot:'talons',icon:'icon-pitch-bound-grips.webp',def:1,windproof:true,
  summary:'+1 DEF · can’t be pushed by wind',desc:'Grip claws bound with pine pitch. Nothing short of a hurricane shifts them.'},
 silver_feather_charm:{id:'silver_feather_charm',name:'Silver-Feather Charm',slot:'talons',icon:'icon-silver-feather-charm.webp',mov:1,
  summary:'+1 MOV',desc:'A single silver feather, bound at the ankle. Wings feel lighter just for having it.'}
};

/** Recipes. A recipe with a rare material has a 25% chance of a "+" result (+1 to its main stat), seeded. */
export const RECIPES = [
 {id:'r_sea_glass_anklet',makes:'sea_glass_anklet',needs:{sea_glass:2,pine_pitch:1}},
 {id:'r_fleck_iron_spurs',makes:'fleck_iron_spurs',needs:{fleck_iron:2,ember_coal:1}},
 {id:'r_pitch_bound_grips',makes:'pitch_bound_grips',needs:{pine_pitch:2,burrow_flint:1}},
 {id:'r_silver_feather_charm',makes:'silver_feather_charm',needs:{silver_feather:1,crow_quill:2},rarePlus:true},
 {id:'r_kielian_spurs_plus',makes:'fleck_iron_spurs',needs:{kielian_ore:2,fleck_iron:1,ember_coal:1},rarePlus:true,label:'Kielian-tempered Spurs'},
 {id:'r_kielian_anklet_plus',makes:'sea_glass_anklet',needs:{kielian_ore:1,sea_glass:2},rarePlus:true,label:'Kielian Sea-Glass Anklet'}
];

export const FORGE_LINES = {
 open:{speaker:'bubo',line:'Bring me what you’ve gathered and I’ll see what it wants to be. Iron always knows. Owls just have to listen.'},
 craft:{speaker:'bubo',line:'Clang. Clang. There. Let it cool before you strap it on, unless you like the smell of scorched down.'},
 plus:{speaker:'bubo',line:'Well, now. That one came out better than I meant it to. Don’t tell the others; they’ll all want one.'},
 missing:{speaker:'bubo',line:'Not enough to work with yet. Fly a bit, fight a bit, bring me more.'},
 firstMaterial:{speaker:'bubo',line:'What’s that you’ve got? Bring it here. Ore like that shouldn’t sit in a satchel.'}
};

// ───────────────────────── S12 · Leitmotifs ─────────────────────────
/** 4-bar motifs as scale degrees (1 = tonic) and durations in beats. music.mjs is procedural; Neon maps these to its synth. */
export const LEITMOTIFS = {
 soren:{mood:'hopeful, rising',notes:[[1,1],[4,1],[5,1],[8,1],[7,2],[5,2],[4,1],[5,3]],note:'Rising fourths.'},
 gylfie:{mood:'quick, bright',notes:[[5,0.5],[8,0.5],[10,0.5],[8,0.5],[5,0.5],[8,0.5],[12,1],[10,2],[8,2]],note:'A high quick arpeggio.'},
 twilight:{mood:'brassy march',notes:[[1,1],[1,0.5],[1,0.5],[5,2],[4,1],[3,1],[2,1],[1,1]],note:'A march.'},
 digger:{mood:'low, steady',notes:[[1,2],[5,2],[1,2],[4,2],[1,2],[5,2],[1,4]],note:'A low ostinato, one octave down.'},
 otulissa:{mood:'stately minuet, 3/4',notes:[[5,1],[6,0.5],[5,0.5],[4,1],[3,1],[4,1],[5,1],[1,3]],note:'Triple time.'},
 primrose:{mood:'lilting pipe',notes:[[3,0.5],[5,0.5],[6,1],[5,0.5],[3,0.5],[2,1],[3,2]],note:'A light pipe tune.'},
 eglantine:{mood:'lullaby',notes:[[5,2],[3,1],[4,1],[5,2],[3,2],[2,2],[1,4]],note:'A slow lullaby; this is the tune Marella sang.'},
 themes:{
  siege_drums:'Siege Stages 1–2: low drum ostinato, Twilight’s march fragments over it.',
  metal_beak:'Siege Stage 3: Soren’s motif in the minor, slower, with a falling last note.',
  dawn_over_the_tree:'Epilogue: Eglantine’s lullaby, then Soren’s motif in full, major, unhurried.'
 },
 usage:'Play an owl’s motif as a 2-second stinger on: their Dual/Triple-Tech cut-in, their promotion, and the start of their campfire heart-to-heart. Respect the existing music volume and mute settings.'
};

// ───────────────────────── S12 · New Game+ ─────────────────────────
export const NG_PLUS = {
 carries:['folios','bestiary','bondRanks','materials','trialGrades','promotion knowledge (preview shows the class you chose last time)'],
 resets:['levels','stats','accessories','story flags','personal quests','encountersCleared'],
 enemyScale:{hp:1.2,att:1.2},
 titleLine:'NEW GAME+ · The Band remembers more than it should.',
 // NG+ callback lines: shown once, the first time each beat is reached in NG+. Insert after the named existing line/scene.
 callbacks:[
  {where:'Act I: first sight of the canyon from the patrol’s talons',speaker:'gylfie',line:'Strange. I feel as if I already know which ledge is loose.'},
  {where:'Act I: Grimble’s first lesson',speaker:'soren',line:'(I know how this ends. I’m going to listen harder this time.)'},
  {where:'Interlude: meeting Twilight',speaker:'twilight',line:'Have we met? No. I would remember an owl who looked at me like that.'},
  {where:'Chapter 3: arriving at the Great Tree',speaker:'soren',line:'Da’s stories were true. Every word. I keep having to find that out.'},
  {where:'Act II: the masked leader’s first line',speaker:'soren',mood:'worried',line:'(I know that voice. I knew it the first time, too. I just didn’t want to.)'},
  {where:'Siege: Strix Struma in the horn scene',speaker:'otulissa',line:'Ma’am... please fly carefully tonight. I can’t say why. Please.'},
  {where:'Epilogue: before the chronicle cards',speaker:'gylfie',line:'Again, then. Same stars. Different owls, a little.'}
 ]
};
