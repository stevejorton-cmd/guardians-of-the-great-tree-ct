/**
 * Interactive Campfire Rests, Sanctuary Hearth Buffs, Bond Heart-to-Hearts
 * (Chrono Trigger "Fiona's Forest" + Dark Deity 2 Camp), and Cross-Map
 * Exploration Consequences & Environmental World Reactivity.
 *
 * Pure data + deterministic helpers (zero DOM dependencies) so all rules can be
 * tested directly in Node and bundled cleanly by build.mjs.
 */

import {BOND_PAIRS_V6, BOND_PROGRESS, BOND_SCENES_V6} from './bonds-v6.mjs';
import {MATERIALS, DROP_TABLES, FORGE_ACCESSORIES, RECIPES, NG_PLUS} from './forge-and-finale-v6.mjs';

export const HEARTH_SANCTUARIES = {
 nest_warmth: {
  id: 'nest_warmth',
  zoneKeys: ['familyNest', 'prologue'],
  name: 'Home Hollow Calm',
  shortTag: 'HEARTH: HOME CALM',
  desc: 'The scent of fir needles and family down steadies your stance for the next battle (+1 DEF).',
  defBuff: 1,
  agiBuff: 0,
  fleckShield: 0,
  mpBonus: 0
 },
 oasis_resolve: {
  id: 'oasis_resolve',
  zoneKeys: ['campBetweenChapters'],
  name: 'Oasis Hearth Resolve',
  shortTag: 'HEARTH: OASIS RESOLVE',
  desc: 'Warm desert stones and starlight steady the Band for the next battle (+1 DEF, +1 AGI, 1-rd Fleck Shield).',
  defBuff: 1,
  agiBuff: 1,
  fleckShield: 1,
  mpBonus: 0
 },
 forge_ember: {
  id: 'forge_ember',
  zoneKeys: ['chapter3'],
  name: 'Colliering Hearth',
  shortTag: 'HEARTH: COLLIERING',
  desc: 'Sacred Colliering coals fortify the entire Band for the next battle (+1 DEF, +1 AGI, 2-rd Fleck Shield).',
  defBuff: 1,
  agiBuff: 1,
  fleckShield: 2,
  mpBonus: 0
 }
};

export const WORLD_CONSEQUENCES = {
 pebbleBridgeLaid: {
  id: 'pebbleBridgeLaid',
  title: 'Pebble Bank Footlog',
  zone: 'Pebble Bank',
  summary: 'Nudged a fallen pine bough across the lower brook [7,6], linking the east and west wooden docks directly.',
  payoff: 'Direct lower-brook crossing stays open across revisits and saves.'
 },
 pebbleFeatherKept: {
  id: 'pebbleFeatherKept',
  title: 'Silver-Tipped Traveler’s Feather',
  zone: 'Pebble Bank',
  summary: 'Found a broad silver-tipped flight feather tucked beside the wet brook roots.',
  payoff: 'Recognized in Campfire Talks & by Ezylryb · Grants Soren +1 AGI (Elder Wind-Reading) in Great Tree & Hoolemere battles.'
 },
 canopyCurrentsMapped: {
  id: 'canopyCurrentsMapped',
  title: 'High Fir Updrafts Mapped',
  zone: 'High Fir Canopy',
  summary: 'Read the crosswinds above the brook bend from the High Overlook bough.',
  payoff: 'Grants Soren +1 DEF (Updraft Footing) in the Brook Clearing Scuffle and St. Aggie Canyon Escape.'
 },
 canyonPatrolDistracted: {
  id: 'canyonPatrolDistracted',
  title: 'Watchtower Scree Distraction',
  zone: 'St. Aggie Watchtower',
  summary: 'Rolled loose sandstone scree down the outer cliff to throw off the midnight patrol rhythm.',
  payoff: 'Canyon Escape begins with Guard 3 turned away (Stunned Round 1) and softened lookout pressure.'
 },
 fleckEvidenceStudied: {
  id: 'fleckEvidenceStudied',
  title: 'St. Aggie Fleck Studied',
  zone: 'St. Aggie Pellet Pits',
  summary: 'Folded a magnetic fleck sample from the sorting dust into a dry leaf for closer study.',
  payoff: 'Referenced in Great Tree & Campfire talks · Grants the Band a 1-round Fleck Shield in Act II Fleck Stores & Chapter 3.'
 },
 oasisTrailScouted: {
  id: 'oasisTrailScouted',
  title: 'Kuneer Wind-Shelters Charted',
  zone: 'Star-Mirror Oasis',
  summary: 'Scouted the western trail markers and driftwood shelters around the Star-Mirror pool.',
  payoff: 'Grants Soren & Gylfie +1 AGI (Oasis Bearing) in the Chapter 2 Desert of Kuneer Ambush.'
 },
 seventhScrollStudied: {
  id: 'seventhScrollStudied',
  title: 'Seventh Scroll Flight Cadence',
  zone: 'Great Tree Council Hollow',
  summary: 'Read the Great Tree archive’s Seventh Scroll on echelon wing-spacing and thermal lift.',
  payoff: 'Referenced by Otulissa & Primrose at camp · Grants spellcasting Band owls +1 MP at the start of Chapters 3 & 4.'
 }
};

export function defaultWorldConsequences() {
 return {
  pebbleBridgeLaid: false,
  pebbleFeatherKept: false,
  canopyCurrentsMapped: false,
  canyonPatrolDistracted: false,
  fleckEvidenceStudied: false,
  oasisTrailScouted: false,
  seventhScrollStudied: false
 };
}

export function ensureWorldFlags(storyFlags) {
 if (!storyFlags || typeof storyFlags !== 'object') return;
 if (!storyFlags.worldConsequences || typeof storyFlags.worldConsequences !== 'object') {
  storyFlags.worldConsequences = defaultWorldConsequences();
 } else {
  for (const k of Object.keys(defaultWorldConsequences())) {
   if (storyFlags.worldConsequences[k] === undefined) storyFlags.worldConsequences[k] = false;
  }
 }
 if (!storyFlags.bondScenesSeen || typeof storyFlags.bondScenesSeen !== 'object') {
  storyFlags.bondScenesSeen = {};
 }
 if (storyFlags.activeHearthBuff === undefined) {
  storyFlags.activeHearthBuff = null;
 }
 // Backfill fleckEvidenceStudied if an older save already had aggieRescueFleckFound
 if (storyFlags.aggieRescueFleckFound && !storyFlags.worldConsequences.fleckEvidenceStudied) {
  storyFlags.worldConsequences.fleckEvidenceStudied = true;
 }
}

export function recordWorldConsequence(storyFlags, key) {
 ensureWorldFlags(storyFlags);
 const spec = WORLD_CONSEQUENCES[key];
 if (!spec) return { newlyRecorded: false, spec: null };
 const prev = Boolean(storyFlags.worldConsequences[key]);
 storyFlags.worldConsequences[key] = true;
 return { newlyRecorded: !prev, spec };
}

export function getActiveConsequences(storyFlags) {
 ensureWorldFlags(storyFlags);
 return Object.values(WORLD_CONSEQUENCES).filter(spec => Boolean(storyFlags.worldConsequences[spec.id]));
}

export function getHearthBuff(storyFlags) {
 if (!storyFlags?.activeHearthBuff) return null;
 const id = typeof storyFlags.activeHearthBuff === 'string'
  ? storyFlags.activeHearthBuff
  : storyFlags.activeHearthBuff.id;
 return HEARTH_SANCTUARIES[id] || null;
}

export function activateHearthBuff(storyFlags, sanctuaryId) {
 ensureWorldFlags(storyFlags);
 const spec = HEARTH_SANCTUARIES[sanctuaryId];
 if (!spec) return null;
 storyFlags.activeHearthBuff = spec.id;
 return spec;
}

export function consumeHearthBuff(storyFlags) {
 const active = getHearthBuff(storyFlags);
 if (storyFlags && typeof storyFlags === 'object') storyFlags.activeHearthBuff = null;
 return active;
}

/**
 * Applies active Sanctuary Hearth Buff + relevant World Consequences to a fresh
 * battle cfg (heroes / enemies / alert) WITHOUT mutating base unit templates or
 * affecting unmodified deterministic runs where neither hearth nor consequences
 * were activated.
 */
export function applyHearthAndConsequenceBattleModifiers(cfg, storyFlags, ctx = {}) {
 if (!cfg || !storyFlags) return [];
 ensureWorldFlags(storyFlags);
 const notes = [];
 const wc = storyFlags.worldConsequences || {};
 const battleId = ctx.battleId || null;
 const chapterIdx = typeof ctx.chapterIndex === 'number' ? ctx.chapterIndex : null;
 const heroes = Array.isArray(cfg.heroes) ? cfg.heroes : [];
 const enemies = Array.isArray(cfg.enemies) ? cfg.enemies : [];

 const addHeroBuff = (u, { def = 0, agi = 0, fleck = 0, mp = 0 }) => {
  if (!u || u.captive) return;
  if (def) u.defBuff = Math.min(4, (u.defBuff || 0) + def);
  if (agi) u.agiBuff = Math.min(4, (u.agiBuff || 0) + agi);
  if (fleck) u.fleckShield = Math.max(u.fleckShield || 0, fleck);
  if (mp && (u.maxMp || u.mp || 0) > 0) {
   u.maxMp = (u.maxMp ?? u.mp ?? 0) + mp;
   u.mp = Math.min(u.maxMp, (u.mp ?? 0) + mp);
   u._worldMpBuff = (u._worldMpBuff || 0) + mp;
  }
 };

 // 1. Active Sanctuary Hearth Buff (applies to next battle for whole Band)
 const hearth = getHearthBuff(storyFlags);
 if (hearth) {
  for (const h of heroes) {
   addHeroBuff(h, {
    def: hearth.defBuff || 0,
    agi: hearth.agiBuff || 0,
    fleck: hearth.fleckShield || 0,
    mp: hearth.mpBonus || 0
   });
  }
  const bits = [];
  if (hearth.defBuff) bits.push('+' + hearth.defBuff + ' DEF');
  if (hearth.agiBuff) bits.push('+' + hearth.agiBuff + ' AGI');
  if (hearth.fleckShield) bits.push(hearth.fleckShield + '-rd Fleck Shield');
  notes.push(hearth.name + ' (' + bits.join(', ') + ')');
 }

 // 2. World Consequences by chapter / arc battle
 if (wc.canopyCurrentsMapped && (battleId === 'tytoScuffle' || (battleId === null && chapterIdx === 0))) {
  const soren = heroes.find(h => h.id === 'soren');
  if (soren) {
   addHeroBuff(soren, { def: 1 });
   notes.push('Updraft Footing (Soren +1 DEF)');
  }
 }

 if (wc.canyonPatrolDistracted && battleId === null && chapterIdx === 0) {
  const g3 = enemies.find(e => e.id === 'guard3') || enemies[enemies.length - 1];
  if (g3) {
   g3.stun = Math.max(g3.stun || 0, 1);
   notes.push('Watchtower Scree (Guard 3 distracted Rd 1)');
  }
 }

 if (wc.oasisTrailScouted && battleId === null && chapterIdx === 1) {
  for (const h of heroes) {
   if (h.id === 'soren' || h.id === 'gylfie') addHeroBuff(h, { agi: 1 });
  }
  notes.push('Oasis Bearing (Soren & Gylfie +1 AGI)');
 }

 if (wc.pebbleFeatherKept && ((battleId === null && chapterIdx === 2) || battleId === 'hoolemereMistPatrol')) {
  const soren = heroes.find(h => h.id === 'soren');
  if (soren) {
   addHeroBuff(soren, { agi: 1 });
   notes.push('Elder Wind-Reading (Soren +1 AGI)');
  }
 }

 if (wc.fleckEvidenceStudied && (battleId === 'act2FleckStores' || (battleId === null && chapterIdx === 2))) {
  for (const h of heroes) addHeroBuff(h, { fleck: 1 });
  notes.push('St. Aggie Fleck Study (Band 1-rd Fleck Shield)');
 }

 if (wc.seventhScrollStudied && battleId === null && (chapterIdx === 2 || chapterIdx === 3)) {
  for (const h of heroes) {
   if (!h._seventhScrollMpApplied) {
    addHeroBuff(h, { mp: 1 });
    h._seventhScrollMpApplied = true;
   }
  }
  notes.push('Seventh Scroll Cadence (Casters +1 MP)');
 }

 return notes;
}

/**
 * Literary Campfire Heart-to-Heart Bond Vignettes (Rank B & Rank A)
 * Written in authentic Guardians of Ga'Hoole character voices with dynamic
 * callbacks to World Consequences and meaningful player dialogue choices.
 */
export const BOND_HEART_META = {
 soren_gylfie: {
  B: { title: 'Counting the Stars Below the Rim', kicker: 'CAMPFIRE HEART-TO-HEART · RANK B' },
  A: { title: 'Wing-to-Wing Against the Gale', kicker: 'CAMPFIRE HEART-TO-HEART · RANK A' }
 },
 digger_twilight: {
  B: { title: 'Ballads of Sand and Shadow', kicker: 'CAMPFIRE HEART-TO-HEART · RANK B' },
  A: { title: 'The Orphan School & The Burrow', kicker: 'CAMPFIRE HEART-TO-HEART · RANK A' }
 },
 soren_plithiver: {
  B: { title: 'Listening With Your Feet', kicker: 'CAMPFIRE HEART-TO-HEART · RANK B' },
  A: { title: 'The Song of the Home Hollow', kicker: 'CAMPFIRE HEART-TO-HEART · RANK A' }
 },
 otulissa_primrose: {
  B: { title: 'Barometrics & Pygmy Echelons', kicker: 'CAMPFIRE HEART-TO-HEART · RANK B' },
  A: { title: 'Small Wings, Great Currents', kicker: 'CAMPFIRE HEART-TO-HEART · RANK A' }
 },
 soren_digger: {
  B: { title: 'What the Ground Remembers', kicker: 'CAMPFIRE HEART-TO-HEART · RANK B' },
  A: { title: 'Roots Across the Sea', kicker: 'CAMPFIRE HEART-TO-HEART · RANK A' }
 },
 ...Object.fromEntries((BOND_PAIRS_V6 || []).map(p => [
  p.key,
  {
   B: { title: BOND_SCENES_V6?.[p.key]?.B?.title || p.title, kicker: 'CAMPFIRE HEART-TO-HEART · RANK B' },
   A: { title: BOND_SCENES_V6?.[p.key]?.A?.title || p.title, kicker: 'CAMPFIRE HEART-TO-HEART · RANK A' }
  }
 ]))
};

export const ALL_BOND_PAIRS_BASE = [
 { key: 'soren_gylfie', a: 'soren', b: 'gylfie', title: 'Soren & Gylfie', legacy: true },
 { key: 'digger_twilight', a: 'digger', b: 'twilight', title: 'Digger & Twilight', legacy: true },
 { key: 'soren_plithiver', a: 'soren', b: 'plithiver', title: 'Soren & Mrs. Plithiver', legacy: true },
 { key: 'otulissa_primrose', a: 'otulissa', b: 'primrose', title: 'Otulissa & Primrose', legacy: true },
 { key: 'soren_digger', a: 'soren', b: 'digger', title: 'Soren & Digger', legacy: true },
 ...(BOND_PAIRS_V6 || []).map(p => ({ key: p.key, a: p.a, b: p.b, title: p.title, legacy: false }))
];

export function bondSceneKey(pairKey, rank) {
 return `${pairKey}:${rank}`;
}

/**
 * S7a Battle Bond Progress: when an owl finishes a turn adjacent (dist === 1) to a
 * bond partner, storyFlags.bondProgress[pairKey] increments by +1 (at most once per
 * round per pair). Pure & deterministic; never touches engine RNG.
 */
export function recordBattleBondAdjacency(storyFlags, battleState, roundSet, actingUnitId, actingPos) {
 if (!storyFlags || !battleState || !actingUnitId || !actingPos) return [];
 if (!storyFlags.bondProgress || typeof storyFlags.bondProgress !== 'object') storyFlags.bondProgress = {};
 const round = battleState.round || 1;
 const awarded = [];
 for (const bp of ALL_BOND_PAIRS_BASE) {
  if (bp.a !== actingUnitId && bp.b !== actingUnitId) continue;
  const partnerId = bp.a === actingUnitId ? bp.b : bp.a;
  const partner = (battleState.units || []).find(u =>
   u && u.side === 'hero' && u.id === partnerId && !u.escaped && !u.carriedOff && !u.captive && (u.hp || 0) > 0
  );
  if (!partner) continue;
  const d = Math.abs((actingPos.x ?? 0) - (partner.x ?? 0)) + Math.abs((actingPos.y ?? 0) - (partner.y ?? 0));
  if (d !== 1) continue;
  const rKey = `${round}:${bp.key}`;
  if (roundSet && roundSet.has(rKey)) continue;
  if (roundSet) roundSet.add(rKey);
  storyFlags.bondProgress[bp.key] = (storyFlags.bondProgress[bp.key] || 0) + 1;
  awarded.push({ key: bp.key, a: bp.a, b: bp.b, title: bp.title, total: storyFlags.bondProgress[bp.key] });
 }
 return awarded;
}

export function isBondRankUnlocked(storyFlags, pairKey, targetRank) {
 if (!pairKey || !targetRank) return false;
 const currentRank = storyFlags?.bondRanks?.[pairKey] || 'C';
 if (targetRank === 'B' && currentRank !== 'C') return false;
 if (targetRank === 'A' && currentRank !== 'B') return false;
 const v6Scene = BOND_SCENES_V6?.[pairKey]?.[targetRank];
 if (v6Scene?.requires && !storyFlags?.[v6Scene.requires]) return false;
 const progress = Number(storyFlags?.bondProgress?.[pairKey] || 0);
 const needB = BOND_PROGRESS?.rankB ?? 6;
 const needA = BOND_PROGRESS?.rankA ?? 12;
 if (v6Scene) {
  return targetRank === 'B' ? progress >= needB : progress >= needA;
 }
 // Existing 5 pairs: keep story unlocks AND allow battle bond progress (whichever comes first)
 if (pairKey === 'digger_twilight' && targetRank === 'B') {
  return Boolean(storyFlags?.diggerTwilightBondBEarned) || progress >= needB;
 }
 return true;
}

export function getAvailableCampfireTalks(storyFlags, activeBondPairs) {
 ensureWorldFlags(storyFlags);
 const out = [];
 for (const bp of activeBondPairs || []) {
  const rank = storyFlags.bondRanks?.[bp.key] || 'C';
  const nextRank = rank === 'C' ? 'B' : rank === 'B' ? 'A' : null;
  if (nextRank && BOND_HEART_META[bp.key]?.[nextRank] && isBondRankUnlocked(storyFlags, bp.key, nextRank)) {
   out.push({
    pairKey: bp.key,
    title: bp.title,
    currentRank: rank,
    targetRank: nextRank,
    sceneTitle: BOND_HEART_META[bp.key][nextRank].title,
    isReplay: false
   });
  }
 }
 return out;
}

export function buildBondHeartScene(pairKey, targetRank, storyFlags, { onFinish } = {}) {
 ensureWorldFlags(storyFlags);
 const wc = storyFlags.worldConsequences || {};
 const finishCb = () => { if (typeof onFinish === 'function') onFinish(); };

 if (pairKey === 'soren_gylfie' && targetRank === 'B') {
  return [
   { speaker: 'system', line: 'Campfire Heart-to-Heart · “Counting the Stars Below the Rim”' },
   { speaker: 'gylfie', line: 'Sixteen wing-spans from the eastern ridge to the water-line, if the crosswind holds steady at three degrees north. Though I’m estimating with Barn Owl primaries, not Elf Owl feathers.' },
   { speaker: 'soren', line: 'You never really stop calculating, do you, Gylfie? Even when the embers are crackling and nobody’s chasing us.' },
   { speaker: 'gylfie', line: 'Numbers don’t lie, Soren. At St. Aegolius everything tried to blur—our names, the moon, which way was up. Counting stars kept the edges sharp.' },
   ...(wc.pebbleFeatherKept ? [
    { speaker: 'soren', line: 'Wait—look at this broad silver-tipped feather I found tucked by the roots back at Pebble Bank. Even before the fall, somebody else flew out past the rim and left a trail.' },
    { speaker: 'gylfie', line: 'A Snowy or Great Grey primary—broad-webbed for sea-wind. That proves the legends weren’t just bedtime smoke, Soren. Someone really came from across the water.' }
   ] : []),
   {
    speaker: 'gylfie',
    line: 'Still... I know it’s heavy, carrying your father’s legends in your gizzard while everyone looks to you to pick the heading.',
    choices: [
     {
      label: '“I fly steadier when you call the bearings.”',
      lines: [
       { speaker: 'soren', line: 'I’m not carrying it alone, Gylfie. I dream of the Great Tree, yes—but you’re the one who proves there’s a real sky that reaches it.' },
       { speaker: 'gylfie', line: 'Hmph. Well, don’t go drifting off-heading while I’m preening, then. You’re stuck with my bearings all the way to the Sea of Hoolemere.' },
       { speaker: 'system', line: 'Band Bond deepened: Soren & Gylfie reached Rank B! (Pair Bonus doubled: ATT +2 · AGI +2)', onShow: finishCb }
      ]
     },
     {
      label: '“We don’t have to reach the Tree in one wingbeat.”',
      lines: [
       { speaker: 'soren', line: 'One safe perch at a time. Tonight the fire’s warm, our down is dry, and we’re not in a stone pit anymore.' },
       { speaker: 'gylfie', line: 'One perch at a time... I can chart that. Sit still, Soren—you’ve got an ash flake right above your left ear-tuft.' },
       { speaker: 'system', line: 'Band Bond deepened: Soren & Gylfie reached Rank B! (Pair Bonus doubled: ATT +2 · AGI +2)', onShow: finishCb }
      ]
     }
    ]
   }
  ];
 }

 if (pairKey === 'soren_gylfie' && targetRank === 'A') {
  return [
   { speaker: 'system', line: 'Campfire Heart-to-Heart · “Wing-to-Wing Against the Gale”' },
   { speaker: 'soren', line: 'Sometimes when the wind drops right before dawn, I still hear Grimble’s wingbeat in the canyon—that last sharp bank he took so the guards would turn toward him instead of us.' },
   { speaker: 'gylfie', line: 'I hear it too. He taught two flightless owlets how to catch an updraft in a stone prison and gave us his whole sky in exchange.' },
   { speaker: 'soren', line: 'Do you think I’m being foolish—believing we can keep every owl in this Band safe, and still go back for the ones who couldn’t jump?' },
   {
    speaker: 'gylfie',
    line: 'Astronomically speaking, the odds against a Barn Owl and an Elf Owl escaping St. Aegolius were zero. Yet here we are, warming our talons by the same coals.',
    choices: [
     {
      label: '“Wing-to-wing until every owlet flies free.”',
      lines: [
       { speaker: 'soren', line: 'Then let’s break the odds together. Wing-to-wing, Gylfie—through storms, embers, or whatever waits across the sea.' },
       { speaker: 'gylfie', line: 'Wing-to-wing, Soren. Where your gizzard leads, my stars will follow.' },
       { speaker: 'system', line: 'Band Bond mastered: Soren & Gylfie reached Rank A! (Pair Bonus tripled: ATT +3 · AGI +3)', onShow: finishCb }
      ]
     },
     {
      label: '“Grimble’s sky belongs to all of us now.”',
      lines: [
       { speaker: 'soren', line: 'Every clear dawn we reach is part of the sky he bought us. We’ll make sure it’s wide enough for the whole Band.' },
       { speaker: 'gylfie', line: 'He’d scoff and tell us to tuck our tail feathers tighter on the turn—and he’d be proud. Come on, Captain. First light won’t wait.' },
       { speaker: 'system', line: 'Band Bond mastered: Soren & Gylfie reached Rank A! (Pair Bonus tripled: ATT +3 · AGI +3)', onShow: finishCb }
      ]
     }
    ]
   }
  ];
 }

 if (pairKey === 'digger_twilight' && targetRank === 'B') {
  return [
   { speaker: 'system', line: 'Campfire Heart-to-Heart · “Ballads of Sand and Shadow”' },
   { speaker: 'twilight', line: 'Hark, comrades of the ember! Behold Stanza Four of my immortal epic: “When Twilight Swooped, the Canyon Wept—And Every Ruffian Promptly Slept!”' },
   { speaker: 'digger', line: 'You rhymed “wept” with “slept,” Twilight. Also, the canyon didn’t weep. That was wind in a chalk crack, and I stepped on a dry beetle.' },
   { speaker: 'twilight', line: 'A mere technicality of desert acoustics, my earthy brother! Great deeds demand grand cadence! Tell him, Soren—does not a warrior’s verse lift the very thermals?' },
   {
    speaker: 'digger',
    line: 'Wind boasts loud over the dunes, Soren, until it hits a deep root that doesn’t move an inch. Which one keeps you standing when the sand blows sideways?',
    choices: [
     {
      label: '“Twilight’s verse rattles foes—and Digger holds the ground.”',
      lines: [
       { speaker: 'soren', line: 'You’re both right. Twilight draws every eye in the sky with a bellow big enough to shake bark loose, and Digger reads the one quiet track nobody else notices.' },
       { speaker: 'twilight', line: 'Ha! Hear that, Digger? Thunder above, immovable sandstone below! An unbeatable duet of the Orphan School!' },
       { speaker: 'digger', line: '...I can walk beneath thunder, long as it doesn’t step on my burrow roof.' },
       { speaker: 'system', line: 'Band Bond deepened: Digger & Twilight reached Rank B! (Pair Bonus doubled: DEF +2 · HP +4)', onShow: finishCb }
      ]
     },
     {
      label: '“I’d still listen to Digger before stepping on loose sand.”',
      lines: [
       { speaker: 'soren', line: 'Your ballads are unforgettable, Twilight—truly—but when the footing turns slick, I’m watching where Digger puts his talons.' },
       { speaker: 'digger', line: 'Wise owl. Soft grit tells the truth before any song does.' },
       { speaker: 'twilight', line: 'Fine, fine—I shall dedicate Stanza Five to “Digger’s Unshakable Talons”! Try arguing with that meter!' },
       { speaker: 'system', line: 'Band Bond deepened: Digger & Twilight reached Rank B! (Pair Bonus doubled: DEF +2 · HP +4)', onShow: finishCb }
      ]
     }
    ]
   }
  ];
 }

 if (pairKey === 'digger_twilight' && targetRank === 'A') {
  return [
   { speaker: 'system', line: 'Campfire Heart-to-Heart · “The Orphan School & The Burrow”' },
   { speaker: 'twilight', line: '...You know, Digger, I sing loud because a hollow with no parents in it gets awfully quiet once the sun drops.' },
   { speaker: 'digger', line: 'I know that quiet, Twilight. After the shadow came to my family’s burrow in Kuneer, I walked two whole nights just to hear my own claws on gravel.' },
   { speaker: 'twilight', line: 'At the Orphan School of Tough Learning, you learn to make yourself look twice as big as the dark. Funny thing is... sitting by this hearth, I don’t feel like I have to puff my feathers out at all.' },
   {
    speaker: 'digger',
    line: 'Because a burrow isn’t just red dirt and roots. It’s whoever keeps watch while you close your eyes.',
    choices: [
     {
      label: '“This Band is our hollow now.”',
      lines: [
       { speaker: 'twilight', line: 'Aye—and let any crow, Pure One, or storm try to rattle our roof! We’ve got roots and war-songs now!' },
       { speaker: 'digger', line: 'Stand easy, brother. I’ve got your blind side from the ground up.' },
       { speaker: 'system', line: 'Band Bond mastered: Digger & Twilight reached Rank A! (Pair Bonus tripled: DEF +3 · HP +6)', onShow: finishCb }
      ]
     }
    ]
   }
  ];
 }

 if (pairKey === 'soren_plithiver' && targetRank === 'B') {
  return [
   { speaker: 'system', line: 'Campfire Heart-to-Heart · “Listening With Your Feet”' },
   { speaker: 'plithiver', line: 'Settle your talons flat on the warm wood, Soren. Don’t hurry the hearth—even dry timber remembers the wind that bent it.' },
   { speaker: 'soren', line: 'I can feel the crackle of the coals traveling all the way through the floor plank, Mrs. P. Like a tiny heartbeat.' },
   { speaker: 'plithiver', line: 'That’s it, sweet owlet. Your father Noctus had that same steady land—two light taps on the outer bark, never startling the nestlings. You’re beginning to sound just like him.' },
   {
    speaker: 'plithiver',
    line: 'Tell an old nest-maid the truth now: when the sky turns dark and wide, what keeps your gizzard steady?',
    choices: [
     {
      label: '“Remembering the sound of Home Hollow.”',
      lines: [
       { speaker: 'soren', line: 'Every time I hear wind in fir needles or feel warm wood under my talons, I remember you, Mum, Da, and Eglantine. It keeps me from getting lost.' },
       { speaker: 'plithiver', line: 'Then carry that warmth in your down wherever the currents take you, Soren. I’ll listen for every hidden root along your way.' },
       { speaker: 'system', line: 'Band Bond deepened: Soren & Mrs. Plithiver reached Rank B! (Pair Bonus doubled: HP +4 · MP +2)', onShow: finishCb }
      ]
     }
    ]
   }
  ];
 }

 if (pairKey === 'soren_plithiver' && targetRank === 'A') {
  return [
   { speaker: 'system', line: 'Campfire Heart-to-Heart · “The Song of the Home Hollow”' },
   { speaker: 'plithiver', line: 'Hush a moment, Soren—hear how the ember wind hums across the doorway? That’s the very tune Marella used to sing when you and Eglantine wouldn’t tuck your heads under your wings.' },
   { speaker: 'soren', line: '“Hold fast the bough, hold bright the spark, a Barn Owl’s heart outshines the dark...” I thought I’d forgotten the second line.' },
   { speaker: 'plithiver', line: 'A nest-maid never forgets a single verse, child. You’ve grown taller than any branch in Tyto, yet your heart kept every promise you made as a downy little owlet.' },
   {
    speaker: 'soren',
    line: 'Thank you for finding us again, Mrs. P. It wouldn’t feel like a true homecoming without you in the Band.',
    choices: [
     {
      label: '“Stay right beside us, Mrs. P.”',
      lines: [
       { speaker: 'plithiver', line: 'Wouldn’t dream of leaving you to tidy your own feathers, Soren! Now chin up—there are great deeds still ahead.' },
       { speaker: 'system', line: 'Band Bond mastered: Soren & Mrs. Plithiver reached Rank A! (Pair Bonus tripled: HP +6 · MP +3)', onShow: finishCb }
      ]
     }
    ]
   }
  ];
 }

 if (pairKey === 'otulissa_primrose' && targetRank === 'B') {
  return [
   { speaker: 'system', line: 'Campfire Heart-to-Heart · “Barometrics & Pygmy Echelons”' },
   { speaker: 'otulissa', line: 'Primrose, kindly observe that according to the Seventh Scroll of Ga’Hoole, a proper echelon interval requires precisely two-point-four wingspans of lateral barometric clearance!' },
   { speaker: 'primrose', line: 'Otulissa, if I leave two-point-four of my wingspans, I’m practically perched on your shoulder! Watch—if I tuck in behind your primary feathers, your wake flings me along twice as fast!' },
   ...(wc.seventhScrollStudied ? [
    { speaker: 'soren', line: 'Actually, I read the Seventh Scroll back in Council Hollow—there’s a footnote in the margin about Northern Pygmy owls using slipstream drafts inside larger wingspans.' },
    { speaker: 'otulissa', line: 'Ahem! Well—yes—Footnote 14B does allow an empirical variance for exceptionally compact Search & Rescue flyers...' }
   ] : []),
   {
    speaker: 'primrose',
    line: 'See? Theory and instinct fly better side by side! Back me up here, Soren!',
    choices: [
     {
      label: '“Otulissa reads the storm; Primrose slips through the gap.”',
      lines: [
       { speaker: 'otulissa', line: 'Hm. A surprisingly concise synthesis, Soren. Very well, Primrose—you may utilize my wingtip vortex, provided you announce your vector!' },
       { speaker: 'primrose', line: 'Deal! Vector is “straight past the crows before they blink!”' },
       { speaker: 'system', line: 'Band Bond deepened: Otulissa & Primrose reached Rank B! (Pair Bonus doubled: AGI +4 · MP +2)', onShow: finishCb }
      ]
     }
    ]
   }
  ];
 }

 if (pairKey === 'otulissa_primrose' && targetRank === 'A') {
  return [
   { speaker: 'system', line: 'Campfire Heart-to-Heart · “Small Wings, Great Currents”' },
   { speaker: 'otulissa', line: 'I must confess something irregular, Primrose. During the mist patrol, my calculations said that downdraft would almost certainly collapse... yet you dove straight through anyway.' },
   { speaker: 'primrose', line: 'Only because I heard you calling the exact angle of the fleck drift from above! Being small means every gust feels huge—so knowing you’re watching the whole sky makes me fearless.' },
   { speaker: 'otulissa', line: 'There is no treatise in the Great Tree library that quantifies courage like yours. Consider my scholarly flank permanently assigned to your echelon, Primrose.' },
   {
    speaker: 'primrose',
    line: 'And I’ll keep the sparks off your scrolls, scholar!',
    choices: [
     {
      label: '“The sharpest eyes and fastest wings in the Great Tree.”',
      lines: [
       { speaker: 'otulissa', line: 'An impeccably accurate assessment, Soren. Let the Pure Ones test our formation if they dare.' },
       { speaker: 'system', line: 'Band Bond mastered: Otulissa & Primrose reached Rank A! (Pair Bonus tripled: AGI +6 · MP +3)', onShow: finishCb }
      ]
     }
    ]
   }
  ];
 }

 if (pairKey === 'soren_digger' && targetRank === 'B') {
  return [
   { speaker: 'system', line: 'Campfire Heart-to-Heart · “What the Ground Remembers”' },
   { speaker: 'digger', line: 'Look at the ash ring around these stones, Soren. Flyers always read the sky first, so they miss how clearly the dirt tells a story.' },
   ...(wc.pebbleFeatherKept ? [
    { speaker: 'soren', line: 'You’d have liked Pebble Bank back in Tyto, Digger. I found a broad silver-tipped feather pressed into the wet brook roots—the mud held its print even after the traveler flew on.' },
    { speaker: 'digger', line: 'Wet brook clay keeps a truer memory than sandstone. If an elder owl landed there, it was to drink and check the eastern wind. Good eyes, Soren.' }
   ] : wc.fleckEvidenceStudied ? [
    { speaker: 'soren', line: 'We kept a tiny speck of St. Aggie fleck dust folded in a leaf from the Pellet Pits. Even a pinch of it makes my gizzard hum.' },
    { speaker: 'digger', line: 'Unnatural stone. Real desert iron sleeps quiet in the earth—whoever mined those flecks tore them awake. Good thing you saved proof.' }
   ] : [
    { speaker: 'soren', line: 'I’ve spent so long watching for clouds and moonlight that I forget how much shelter is right under our talons.' },
    { speaker: 'digger', line: 'Sky gives you speed, Soren. Ground gives you patience. You need both to outlast a storm.' }
   ]),
   {
    speaker: 'digger',
    line: 'Whenever the Band lands in strange territory, walk three paces slow before you leap. The earth will warn you.',
    choices: [
     {
      label: '“Teach me to read the tracks, Digger.”',
      lines: [
       { speaker: 'digger', line: 'Gladly. Start by watching where the gravel shifts under a heavy talon—you’ll spot an ambush two heartbeats before the wind carries it.' },
       { speaker: 'system', line: 'Band Bond deepened: Soren & Digger reached Rank B! (Unlocked Pair Bonus: DEF +1 · AGI +1)', onShow: finishCb }
      ]
     }
    ]
   }
  ];
 }

 if (pairKey === 'soren_digger' && targetRank === 'A') {
  return [
   { speaker: 'system', line: 'Campfire Heart-to-Heart · “Roots Across the Sea”' },
   { speaker: 'digger', line: 'Never thought a Kuneer Burrowing Owl would cross the Sea of Hoolemere and roost in the branches of a giant island tree.' },
   { speaker: 'soren', line: 'Do you miss the red dunes and the burrow tunnels?' },
   { speaker: 'digger', line: 'Every evening when the air cools. But look down at the base of the Great Tree—its roots grip island stone just like Kuneer desert scrub grips dry sand. Same quiet strength, just taller.' },
   {
    speaker: 'soren',
    line: 'No matter how high we fly, Digger, you keep the whole Band grounded.',
    choices: [
     {
      label: '“Deep roots and steady wings.”',
      lines: [
       { speaker: 'digger', line: 'Deep roots and steady wings, Soren. Wherever the trail leads next, I’ll walk point.' },
       { speaker: 'system', line: 'Band Bond mastered: Soren & Digger reached Rank A! (Upgraded Pair Bonus: DEF +2 · AGI +2)', onShow: finishCb }
      ]
     }
    ]
   }
  ];
 }

 const v6Scene = BOND_SCENES_V6?.[pairKey]?.[targetRank];
 if (v6Scene) {
  const pairMeta = (BOND_PAIRS_V6 || []).find(p => p.key === pairKey);
  const titleText = BOND_HEART_META[pairKey]?.[targetRank]?.title || v6Scene.title || pairKey;
  const mult = targetRank === 'A' ? 3 : 2;
  const bonusParts = [];
  if (pairMeta?.bonus) {
   if (pairMeta.bonus.att) bonusParts.push('ATT +' + (pairMeta.bonus.att * mult));
   if (pairMeta.bonus.def) bonusParts.push('DEF +' + (pairMeta.bonus.def * mult));
   if (pairMeta.bonus.agi) bonusParts.push('AGI +' + (pairMeta.bonus.agi * mult));
   if (pairMeta.bonus.maxHp) bonusParts.push('HP +' + (pairMeta.bonus.maxHp * mult));
   if (pairMeta.bonus.maxMp) bonusParts.push('MP +' + (pairMeta.bonus.maxMp * mult));
  }
  const scaledBonus = bonusParts.length ? bonusParts.join(' · ') : (pairMeta?.bonusLabel || '');
  const finishLine = {
   speaker: 'system',
   line: targetRank === 'A'
    ? `Band Bond mastered: ${pairMeta?.title || pairKey} reached Rank A! (Pair Bonus tripled: ${scaledBonus})`
    : `Band Bond deepened: ${pairMeta?.title || pairKey} reached Rank B! (Pair Bonus doubled: ${scaledBonus})`,
   onShow: finishCb
  };
  const resolveLine = ln => {
   let txt = ln.line;
   if (ln.variants && typeof ln.variants === 'object') {
    for (const [flagKey, altText] of Object.entries(ln.variants)) {
     if (storyFlags?.[flagKey] || wc?.[flagKey]) {
      txt = altText;
      break;
     }
    }
   }
   const out = { speaker: ln.speaker, line: txt };
   if (ln.mood) out.mood = ln.mood;
   return out;
  };
  const mappedLines = (v6Scene.lines || []).map(resolveLine);
  const mappedChoices = (v6Scene.choices || []).map(ch => ({
   label: ch.label,
   lines: [
    ...(ch.lines || []).map(resolveLine),
    finishLine
   ]
  }));
  const result = [
   { speaker: 'system', line: `Campfire Heart-to-Heart · “${titleText}”` }
  ];
  if (mappedLines.length && mappedChoices.length) {
   result.push(...mappedLines.slice(0, -1));
   result.push({ ...mappedLines[mappedLines.length - 1], choices: mappedChoices });
  } else {
   result.push(...mappedLines, finishLine);
  }
  return result;
 }

 return [
  { speaker: 'system', line: 'The embers glow warmly as the Band shares quiet resolve.', onShow: finishCb }
 ];
}

export function getReplayableCampfireTalks(storyFlags, activeBondPairs) {
 ensureWorldFlags(storyFlags);
 const out = [];
 const ranks = storyFlags.bondRanks || {};
 const seen = storyFlags.bondScenesSeen || {};
 for (const bp of activeBondPairs || []) {
  const currentRank = ranks[bp.key] || 'C';
  const ranksToCheck = currentRank === 'A' ? ['B', 'A'] : currentRank === 'B' ? ['B'] : [];
  for (const r of ranksToCheck) {
   if (seen[bondSceneKey(bp.key, r)] || (currentRank === 'A') || (currentRank === 'B' && r === 'B')) {
    const meta = BOND_HEART_META[bp.key]?.[r];
    if (meta) {
     out.push({
      pairKey: bp.key,
      title: bp.title,
      currentRank,
      targetRank: r,
      sceneTitle: meta.title,
      isReplay: true
     });
    }
   }
  }
 }
 return out;
}

/**
 * Authoritative Guardians of Ga'Hoole Species & Creature Bestiary Compendium.
 * Written in deep, authentic book lore (Kathryn Lasky) and tactical RPG specs.
 */
export const BESTIARY_ENTRIES = {
 barn_owl: {
  id: 'barn_owl',
  name: 'Barn Owl',
  latin: 'Tyto alba',
  category: 'band',
  categoryLabel: 'THE BAND',
  portrait: 'soren-portrait.webp',
  kingdom: 'Forest Kingdom of Tyto',
  order: 'Strigiformes',
  family: 'Tytonidae',
  wingspan: '80–95 cm',
  reps: 'Soren, Kludd, Eglantine, Noctus, Marella',
  anatomy: 'Characterized by an iconic white heart-shaped facial disc that funnels the faintest nocturnal rustle directly to vertically offset ear apertures. Microscopic velvety fimbriae along the leading edge of their primary flight feathers silence air turbulence, allowing ghostly silent flight. Barn Owls possess an exceptionally keen gizzard instinct, acting as a deep biological compass that senses magnetic direction and moral truth.',
  combatRole: 'Aerial Striker & Band Leader',
  stats: { hp: 15, att: 9, def: 5, agi: 5, mov: 5 },
  signatureSkills: [
   { name: 'Tempest Strike', desc: 'A fierce diving strike leveraging tail-rudder momentum.' },
   { name: 'Defend Ally', desc: 'Interposes broad wings to intercept hostile blows aimed at adjacent comrades.' },
   { name: 'Rising Gale', desc: 'Rallies allied owls with wing-beats to accelerate turn order and morale.' }
  ],
  dualTechSynergy: 'Combines with Elf Owl Gylfie to unleash “Echoing Gale”—a blinding call and a dive through the gap it opens.',
  collieringAffinity: 'High thermal resilience; downy body feathers insulate against draft shock, and heart-felt courage allows Barn Owls to fly directly through fiery blast winds to retrieve living coals.'
 },
 elf_owl: {
  id: 'elf_owl',
  name: 'Elf Owl',
  latin: 'Micrathene whitneyi',
  category: 'band',
  categoryLabel: 'THE BAND',
  portrait: 'gylfie-portrait.webp',
  kingdom: 'Desert Kingdom of Kuneer',
  order: 'Strigiformes',
  family: 'Strigidae',
  wingspan: '34–36 cm',
  reps: 'Gylfie',
  anatomy: 'The smallest owl species in the known kingdoms. Weighing less than two ounces, Elf Owls have disproportionately large, luminous amber eyes and ultra-compact wing articulation that allows rapid pivot-turns inside tight desert yucca and saguaro hollows. Master celestial observers, their minds calculate stellar coordinates, azimuths, and barometric thermal drifts with arithmetic precision.',
  combatRole: 'Celestial Navigator & Support Caster',
  stats: { hp: 12, att: 6, def: 4, agi: 9, mov: 5 },
  signatureSkills: [
   { name: 'Navigation Star', desc: 'Illuminates enemy blind spots to grant adjacent allies +20% accuracy.' },
   { name: 'Needle Talon', desc: 'Pinpoint strike targeting vulnerable joints and eye-ridges.' },
   { name: 'Sidestep', desc: 'Agile evasive flutter that slips beneath heavy enemy talon sweeps.' }
  ],
  dualTechSynergy: 'Partners with Soren for “Echoing Gale” and Otulissa for precision echelon fire routing.',
  collieringAffinity: 'Immense aerodynamic control; can weave through smoke plumes without fouling primary vanes, reading rising thermal chimneys to signal safe flight corridors.'
 },
 great_grey_owl: {
  id: 'great_grey_owl',
  name: 'Great Grey Owl',
  latin: 'Strix nebulosa',
  category: 'band',
  categoryLabel: 'THE BAND',
  portrait: 'twilight-bust.webp',
  kingdom: 'Beyond the Beyond / Bitterfrost',
  order: 'Strigiformes',
  family: 'Strigidae',
  wingspan: '135–155 cm',
  reps: 'Twilight',
  anatomy: 'One of the largest owls by wingspan and body length. Possesses a massive concentric facial disc that detects prey beneath several feet of crusty snow or deep canyon scree. Enormous body down creates deceptive bulk, insulating against arctic blizzards. Twilight’s upbringing at the Orphan School of Tough Learning honed an earth-shaking war voice and fearless frontline brawl tactics.',
  combatRole: 'Heavy Vanguard & War-Chanter',
  stats: { hp: 18, att: 10, def: 6, agi: 4, mov: 5 },
  signatureSkills: [
   { name: 'Bellowing Charge', desc: 'Roars a legendary war ballad and slams into the enemy frontline.' },
   { name: 'Cleaving Talon', desc: 'Sweeps both heavy talons across an arc to stagger multiple opponents.' },
   { name: 'War Song', desc: 'Inspires allies, boosting Band attack power and bolstering morale.' }
  ],
  dualTechSynergy: 'Combines with Digger to execute “Sand & Thunder”—grit from below, a Great Grey dropping from above.',
  collieringAffinity: 'Thick layers of down resist scorching radiated heat; can batter burning branches aside with heavy wing sweeps to clear paths for smaller flyers.'
 },
 burrowing_owl: {
  id: 'burrowing_owl',
  name: 'Burrowing Owl',
  latin: 'Athene cunicularia',
  category: 'band',
  categoryLabel: 'THE BAND',
  portrait: 'digger-bust.webp',
  kingdom: 'Desert Kingdom of Kuneer',
  order: 'Strigiformes',
  family: 'Strigidae',
  wingspan: '50–56 cm',
  reps: 'Digger',
  anatomy: 'Distinguished by exceptionally long, muscular legs evolved for walking, running, and subterranean excavation. Lacks ear tufts and perches low on earth mounds, detecting acoustic ground tremors through talon pads. Digger’s philosophical mind reads what the soil and stone remember, warning the Band of ambushes miles before enemies appear in the sky.',
  combatRole: 'Ground Scout & Subterranean Anchor',
  stats: { hp: 16, att: 7, def: 7, agi: 6, mov: 5 },
  signatureSkills: [
   { name: 'Earth Tremor', desc: 'Stamps subterranean roots to disorient and unbalance grounded foes.' },
   { name: 'Burrow Evade', desc: 'Ducks into soil folds or under sandstone ledges to evade aerial strikes.' },
   { name: 'Ground Stride', desc: 'Rapid overland sprint bypassing rough terrain penalties.' }
  ],
  dualTechSynergy: 'Partners with Twilight for “Sand & Thunder” and Soren for defensive root fortification.',
  collieringAffinity: 'Toughened keratin footpads and ground tolerance make Burrowing Owls impervious to hot volcanic ash and subterranean embers.'
 },
 spotted_owl: {
  id: 'spotted_owl',
  name: 'Spotted Owl',
  latin: 'Strix occidentalis',
  category: 'allies',
  categoryLabel: 'ALLIES & MENTORS',
  portrait: 'otulissa-bust.webp',
  kingdom: 'Forest of Ambala / Great Tree of Ga’Hoole',
  order: 'Strigiformes',
  family: 'Strigidae',
  wingspan: '100–115 cm',
  reps: 'Otulissa',
  anatomy: 'Plumage of rich chestnut brown marked with distinctive round white spots across breast and back. Large dark eyes adapted for dense old-growth canopies. Otulissa represents the pinnacle of Ga’Hoolian scholarship, having mastered classical treatises, weather sciences, barometric calculation, and the strategic formations of King Hoole.',
  combatRole: 'Tactical Scholar & Weather Caster',
  stats: { hp: 14, att: 7, def: 6, agi: 7, mov: 5 },
  signatureSkills: [
   { name: 'Star Sight', desc: 'Reads the land and the air to reveal concealed traps and fleck fields.' },
   { name: 'Aerodynamic Read', desc: 'Forecasts wind shears to bolster party agility and missile evasion.' },
   { name: 'Echelon Flank', desc: 'Directs adjacent flyers into devastating synchronized tactical flanks.' }
  ],
  dualTechSynergy: 'Partners with Primrose for “Pygmy Star Volley”—a small owl riding a scholar’s slipstream.',
  collieringAffinity: 'Knows from the old treatises exactly how hot a coal must burn, and for how long, to forge Ga’Hoolian battle claws.'
 },
 northern_pygmy_owl: {
  id: 'northern_pygmy_owl',
  name: 'Northern Pygmy Owl',
  latin: 'Glaucidium gnoma',
  category: 'allies',
  categoryLabel: 'ALLIES & MENTORS',
  portrait: 'primrose-bust.webp',
  kingdom: 'Great Tree of Ga’Hoole (Search & Rescue Chaw)',
  order: 'Strigiformes',
  family: 'Strigidae',
  wingspan: '36–40 cm',
  reps: 'Primrose',
  anatomy: 'Compact, ferocious daylight predator featuring two distinct black false eye-spots (ocelli) on the back of the head to deter ambushers from behind. Rapid, undulating flight cadence resembles a darting songbird. Serves with distinction in the Search & Rescue Chaw, braving churning storm fronts and forest fires without hesitation.',
  combatRole: 'Search & Rescue / Fast Flanker',
  stats: { hp: 13, att: 8, def: 5, agi: 9, mov: 6 },
  signatureSkills: [
   { name: 'Dart Strike', desc: 'A blindingly fast strike from unexpected canopy angles.' },
   { name: 'Slipstream Flit', desc: 'Rides an ally’s wingtip slipstream for a burst of speed.' },
   { name: 'Search & Rescue', desc: 'Rushes to fallen allies to staunch bleeding and revive battle readiness.' }
  ],
  dualTechSynergy: 'Pairs with Otulissa for “Pygmy Star Volley”, darting through firestorms with uncanny agility.',
  collieringAffinity: 'Exceptional tolerance to canopy smoke; utilizes false eye-spots to confuse smoke-disoriented predators while snatching hot coals.'
 },
 boreal_owl: {
  id: 'boreal_owl',
  name: 'Boreal Owl',
  latin: 'Aegolius funereus',
  category: 'allies',
  categoryLabel: 'ALLIES & MENTORS',
  portrait: 'grimble-portrait.webp',
  kingdom: 'Northern Kingdoms / St. Aegolius Canyon',
  order: 'Strigiformes',
  family: 'Strigidae',
  wingspan: '52–60 cm',
  reps: 'Grimble',
  anatomy: 'Stocky subalpine owl with chocolate-brown plumage speckled with white pearls and a square-shaped pale facial disc bordered by dark rims. Remarkable skull asymmetry provides superlative vertical acoustic resolution. Grimble’s forced captivity at St. Aegolius masked a heroic rebel heart, secretly teaching flight mechanics to enslaved owlets.',
  combatRole: 'Rebel Scholar & Aerial Striker',
  stats: { hp: 15, att: 9, def: 6, agi: 7, mov: 5 },
  signatureSkills: [
   { name: 'Frost Talon', desc: 'Freezes enemy resolve with an icy high-velocity canyon dive.' },
   { name: 'Rebel Guard', desc: 'Stands firm against superior odds to buy escape time for youngsters.' },
   { name: 'Secret Flight', desc: 'Imparts advanced wingtip feather angling to boost student evasion.' }
  ],
  dualTechSynergy: 'Inspires Soren and Gylfie’s earliest aerial instincts, unlocking the will to leap past prison rims.',
  collieringAffinity: 'Northern endurance; acclimated to sub-zero mountain winds that cool molten embers into hardened charcoal.'
 },
 whiskered_screech_owl: {
  id: 'whiskered_screech_owl',
  name: 'Whiskered Screech Owl',
  latin: 'Megascops trichopsis',
  category: 'allies',
  categoryLabel: 'ALLIES & MENTORS',
  portrait: 'ezylryb-portrait.webp',
  kingdom: 'Kiel Basin / Great Tree Weather Chaw',
  order: 'Strigiformes',
  family: 'Strigidae',
  wingspan: '40–46 cm',
  reps: 'Ezylryb (Lyze of Kiel)',
  anatomy: 'Distinguished by conspicuous facial bristles (whiskers) protruding beside the bill, small feathered ear tufts, and heavily barred bark-camouflaged plumage. A legendary grizzled war veteran, Ezylryb is missing a talon, and he does not say how he lost it. Head of the Weather Chaw, he reads atmospheric turbulence and drafts with visceral mastery.',
  combatRole: 'Weather Chaw Master & War Veteran',
  stats: { hp: 17, att: 10, def: 7, agi: 7, mov: 5 },
  signatureSkills: [
   { name: 'Gale Slash', desc: 'Channels hurricane downbursts into an unstoppable razor talon strike.' },
   { name: 'Ember Lash', desc: 'Swings a fiery ember branch to scorch enemy ranks.' },
   { name: 'Colliering Spark', desc: 'Kindles tactical fire in allied gizzards, granting resistance to flecks.' }
  ],
  dualTechSynergy: 'Mentors Soren in reading the true center of storms and mastering colliering flame lift.',
  collieringAffinity: 'Supreme master of the sacred Colliering arts; able to snatch burning coals from forest infernos using specialized talons and wing maneuvers.'
 },
 blind_snake: {
  id: 'blind_snake',
  name: 'Blind Snake',
  latin: 'Leptotyphlops humilis',
  category: 'creatures',
  categoryLabel: 'CREATURES & FAUNA',
  portrait: 'sprite-plithiver.webp',
  kingdom: 'Forest & Nest Kingdoms (Tyto, Ambala)',
  order: 'Squamata',
  family: 'Leptotyphlopidae',
  wingspan: 'N/A (Length: 20–35 cm)',
  reps: 'Mrs. Plithiver',
  anatomy: 'Slender, glossy subterranean serpent with vestigial subterranean eyes shielded beneath translucent head scales. Possesses heightened tactile sensitivity across the entire body, feeling seismic shifts and micro-vibrations through hollow bark fibers. In Ga’Hoolian culture, Blind Snakes serve as beloved nest-maids, keeping eggs warm and hollows pristine.',
  combatRole: 'Field Scout & Nest Scenting',
  stats: { hp: 10, att: 3, def: 8, agi: 8, mov: 4 },
  signatureSkills: [
   { name: 'Vibration Sense', desc: 'Detects hidden caches, footstep vibrations, and burrow entries.' },
   { name: 'Nest Calm', desc: 'Steadies owlets’ racing pulses, restoring MP and soothing panic.' },
   { name: 'Deep Roots', desc: 'Warns the Band of underground hazards and magnetic fleck deposits.' }
  ],
  dualTechSynergy: 'Guides Soren’s talons to the exact grain of the wood, unlocking hidden caches across biomes.',
  collieringAffinity: 'Detects subterranean coal veins and residual heat beneath the soil long before flames reach the surface.'
 },
 shore_crow: {
  id: 'shore_crow',
  name: 'Shore Crow',
  latin: 'Corvus caurinus',
  category: 'enemies',
  categoryLabel: 'HOSTILE FORCES',
  portrait: 'sprite-crow.webp',
  kingdom: 'Firth of Bitterfrost & Coastlines',
  order: 'Passeriformes',
  family: 'Corvidae',
  wingspan: '85–100 cm',
  reps: 'Shore Crows, Coast Raiders',
  anatomy: 'All-black plumage with a purplish sheen, stout curved bill, and high corvid intelligence. Operating in clamorous coastal mobs, Shore Crows exploit injured or daylight-blinded owls, diving in coordinated waves to harry and rob solitary travelers.',
  combatRole: 'Mob Harasser & Opportunist',
  stats: { hp: 12, att: 7, def: 4, agi: 8, mov: 6 },
  signatureSkills: [
   { name: 'Mob Harass', desc: 'Surrounds solitary owls in screaming dives, lowering target defense.' },
   { name: 'Harsh Caw', desc: 'Deafening alarm call that summons flock reinforcements.' },
   { name: 'Flock Flank', desc: 'Exploits allied positioning to score opportunistic flank pecks.' }
  ],
  dualTechSynergy: 'Uses flock numbers to trap owls between coastal cliffs and the freezing surf.',
  collieringAffinity: 'Terrified of open flames and charcoal coals; scattered instantly by burning Colliering branches.'
 },
 pure_one_raider: {
  id: 'pure_one_raider',
  name: 'Pure One Ember Raider',
  latin: 'Tyto tenebricosa / Tyto alba',
  category: 'enemies',
  categoryLabel: 'HOSTILE FORCES',
  portrait: 'masked-leader-portrait.webp',
  kingdom: 'High Command of St. Aegolius / Pure Ones',
  order: 'Strigiformes',
  family: 'Tytonidae',
  wingspan: '80–105 cm',
  reps: 'Kludd (High Tyto), Jatt, Jutt, Krag, Masked Sentry',
  anatomy: 'Sooty Barn Owls and corrupted Tyto zealots who wear blackened iron battle helms and forged battle claws. Adherents of an extremist ideology believing Tyto owls are destined to rule the sky. They ruthlessly exploit magnetic fleck ore to shatter the navigation gizzards of captive owlets, turning them into docile slaves.',
  combatRole: 'Heavy Raider & Fleck Specialist',
  stats: { hp: 18, att: 10, def: 7, agi: 5, mov: 5 },
  signatureSkills: [
   { name: 'Iron Talon', desc: 'Vicious strike with forged steel talons designed to crush wing bones.' },
   { name: 'Ember Strike', desc: 'Hurls burning coals and soot into targets’ eyes to blind and disorient.' },
   { name: 'Fleck Pulse', desc: 'Releases magnetic fleck dust to disrupt enemy MP and spellcasting.' }
  ],
  dualTechSynergy: 'Coordinates with masked sentries to surround targets in magnetic fleck kill-zones.',
  collieringAffinity: 'Perverts the sacred art of Colliering into warfare, using charcoal furnaces to forge iron war beaks and fleck containment cauldrons.'
 },
 pure_one_soldier: { id:'pure_one_soldier', name:'Pure One Soldier', latin:'Tyto alba', category:'enemies', categoryLabel:'HOSTILE FORCES',
  portrait:'pure-one-soldier-bestiary-portrait.webp', kingdom:'The Pure Ones', order:'Strigiformes', family:'Tytonidae', wingspan:'80–100 cm',
  reps:'Rank-and-file Pure Ones',
  anatomy:'Ordinary owls made hard by drill and doctrine. They wear plain iron half-helms and short battle claws, fly in tight wedges, and do not break formation even when the owl beside them falls.',
  combatRole:'Line Fighter',
  stats:{hp:14,att:10,def:6,agi:8,mov:4},
  signatureSkills:[{name:'Wedge Strike',desc:'Hits harder when an officer flies close behind.'},{name:'Hold the Line',desc:'Will not be drawn far from its comrades.'}],
  dualTechSynergy:'Fights best beside a commander, who steadies its talons.',
  collieringAffinity:'Carries coals for the officers but does not understand them.' },
 pure_one_tender: { id:'pure_one_tender', name:'Pure One Tender', latin:'Tyto alba', category:'enemies', categoryLabel:'HOSTILE FORCES',
  portrait:'pure-one-tender-bestiary-portrait.webp', kingdom:'The Pure Ones', order:'Strigiformes', family:'Tytonidae', wingspan:'78–95 cm',
  reps:'Field tenders of the Pure One wings',
  anatomy:'A lean Barn Owl with a moss pouch slung across its breast and no weapon claws. It keeps behind the line and presses poultices onto wounded soldiers so they can fly again.',
  combatRole:'Healer · priority target',
  stats:{hp:11,att:6,def:4,agi:9,mov:4},
  signatureSkills:[{name:'Moss Poultice',desc:'Closes the wounds of a nearby ally.'},{name:'Keep Back',desc:'Stays out of reach behind the soldiers.'}],
  dualTechSynergy:'Makes a Pure One line last far longer than it should. Reach it first.',
  collieringAffinity:'None. It knows herbs, not fire.' },
 rock_dropper_crow: { id:'rock_dropper_crow', name:'Rock-Dropper Crow', latin:'Corvus cornix', category:'enemies', categoryLabel:'HOSTILE FORCES',
  portrait:'rock-dropper-crow-bestiary-portrait.webp', kingdom:'Hoolemere cliffs & raider camps', order:'Passeriformes', family:'Corvidae', wingspan:'90–100 cm',
  reps:'Armoured crows in Pure One pay',
  anatomy:'A hooded crow fitted with a riveted helm and a breast strap. It carries a fist-sized stone, climbs out of reach, and lets it fall on whatever owl stays still too long.',
  combatRole:'Ranged Harasser',
  stats:{hp:10,att:8,def:3,agi:11,mov:5},
  signatureSkills:[{name:'Stone Drop',desc:'Strikes from two tiles away.'},{name:'Keep Away',desc:'Flies off rather than fight talon to talon.'}],
  dualTechSynergy:'Pins owls in place while the soldiers close in.',
  collieringAffinity:'Hates the smoke of a collier’s coal and will not stay near it.' }
};

function escapeDialogueHtml(s) {
 return String(s ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');
}

function tokenizeDialogueMarkup(raw) {
 const s = String(raw ?? '');
 const tokens = [];
 let buf = '';
 const flush = () => { if (buf) { tokens.push({ type: 'text', text: buf }); buf = ''; } };
 let i = 0;
 while (i < s.length) {
  if (s[i] === '*' && s[i + 1] === '*') {
   const end = s.indexOf('**', i + 2);
   if (end > i + 2 && s.slice(i + 2, end).trim().length > 0) {
    flush();
    tokens.push({ type: 'strong', text: s.slice(i + 2, end) });
    i = end + 2;
    continue;
   }
  } else if (s[i] === '*' && s[i + 1] !== '*' && i + 1 < s.length && !/\s/.test(s[i + 1])) {
   let j = i + 1;
   let found = -1;
   while (j < s.length) {
    if (s[j] === '*' && s[j + 1] === '*') { j += 2; continue; }
    if (s[j] === '*' && !/\s/.test(s[j - 1])) { found = j; break; }
    j++;
   }
   if (found > i + 1) {
    flush();
    tokens.push({ type: 'em', text: s.slice(i + 1, found) });
    i = found + 1;
    continue;
   }
  }
  buf += s[i];
  i++;
 }
 flush();
 return tokens;
}

export function stripDialogueMarkup(raw) {
 return tokenizeDialogueMarkup(raw).map(t => t.text).join('');
}

export function formatDialogueHtml(raw) {
 return tokenizeDialogueMarkup(raw).map(t => {
  const esc = escapeDialogueHtml(t.text);
  if (t.type === 'strong') return '<strong>' + esc + '</strong>';
  if (t.type === 'em') return '<em>' + esc + '</em>';
  return esc;
 }).join('');
}

export function formatDialoguePrefix(raw, visibleChars) {
 let rem = Math.max(0, Number(visibleChars) || 0);
 if (rem <= 0) return '';
 const out = [];
 for (const t of tokenizeDialogueMarkup(raw)) {
  if (rem <= 0) break;
  const chars = Array.from(t.text);
  const slice = chars.slice(0, rem).join('');
  rem -= chars.length;
  if (!slice) continue;
  const esc = escapeDialogueHtml(slice);
  if (t.type === 'strong') out.push('<strong>' + esc + '</strong>');
  else if (t.type === 'em') out.push('<em>' + esc + '</em>');
  else out.push(esc);
 }
 return out.join('');
}

/* ---------- S8 Personal Quests State Machine ---------- */
export function ensurePersonalQuestFlags(flags) {
 if (!flags || typeof flags !== 'object') return flags;
 if (!flags.personalQuests || typeof flags.personalQuests !== 'object') flags.personalQuests = {};
 if (!flags.secretItems || typeof flags.secretItems !== 'object') flags.secretItems = {};
 return flags;
}

export function getPersonalQuestState(flags, owl) {
 const v = flags?.personalQuests?.[owl];
 if (v === true) return 'done';
 return (v === 'offered' || v === 'active' || v === 'done' || v === 'missed') ? v : 'none';
}

export function isOtulissaQuestMissed(flags) {
 if (!flags?.act2EzylrybRescued) return false;
 if (!flags?.ch6Started) return false;
 const st = getPersonalQuestState(flags, 'otulissa');
 return st !== 'done';
}

export function canOfferPersonalQuest(flags, owl, quests) {
 if (!flags?.act2EzylrybRescued) return false;
 const q = quests?.[owl];
 if (!q) return false;
 const st = getPersonalQuestState(flags, owl);
 if (st !== 'none') return false;
 if (owl === 'otulissa' && flags.ch6Started) return false;
 return true;
}

export function offerPersonalQuest(flags, owl) {
 ensurePersonalQuestFlags(flags);
 const cur = getPersonalQuestState(flags, owl);
 if (cur === 'none') flags.personalQuests[owl] = 'offered';
 return flags.personalQuests[owl];
}

export function activatePersonalQuest(flags, owl) {
 ensurePersonalQuestFlags(flags);
 const cur = getPersonalQuestState(flags, owl);
 if (cur === 'none' || cur === 'offered') flags.personalQuests[owl] = 'active';
 return flags.personalQuests[owl];
}

export function markPersonalQuestMissed(flags, owl) {
 ensurePersonalQuestFlags(flags);
 const cur = getPersonalQuestState(flags, owl);
 if (cur !== 'done') flags.personalQuests[owl] = 'missed';
 return flags.personalQuests[owl];
}

export function completePersonalQuest(flags, owl, quests) {
 ensurePersonalQuestFlags(flags);
 flags.personalQuests[owl] = 'done';
 const q = quests?.[owl];
 const itemId = q?.reward?.secretItem || null;
 if (itemId) flags.secretItems[itemId] = true;
 if (q?.reward?.unlockTriple === 'hearth_and_star') flags.hearthAndStarUnlocked = true;
 return {
  owl,
  title: q?.title || owl,
  itemId,
  unlockTriple: q?.reward?.unlockTriple || null,
  chronicle: `Personal Quest: ${q?.title || owl} complete.`
 };
}

export function listPersonalQuestObjectives(flags, quests, order = []) {
 const out = [];
 if (flags?.twilightQuestComplete) {
  out.push({id: 'twilight', owl: 'twilight', title: 'Twilight’s Ballad of the Great Down', status: 'done'});
 }
 for (const owl of order) {
  const q = quests?.[owl];
  if (!q) continue;
  let st = getPersonalQuestState(flags, owl);
  if (st === 'none') continue;
  out.push({id: q.id || owl, owl, title: q.title || owl, status: st});
 }
 return out;
}

// ───────────────────────── S9 · Bubo's Forge Helpers ─────────────────────────
const BATTLE_DROP_TABLE_MAP = {
 chapter_1: 'st_aegolius',
 chapter_2: 'desert',
 chapter_3: 'crows',
 chapter_4: 'sea',
 chapter_5: 'sea',
 aggiePitsSkirmish: 'st_aegolius',
 act2FleckStores: 'pure_ones',
 act2MaskedLeader: 'pure_ones',
 hoolemereMistPatrol: 'sea',
 twilightBallad: 'crows',
 diggerFleckCache: 'pure_ones',
 siegePicket: 'siege',
 siegeFlightDeck: 'siege',
 siegeCouncilHollow: 'siege',
 encounterRootsCrows: 'crows',
 encounterOasisRaid: 'desert',
 encounterPuffinEmbers: 'sea',
 encounterLowerWorks: 'pure_ones',
 encounterSkuaLead: 'sea',
 encounterHighLookout: 'pure_ones',
 encounterHoolemerePicket: 'sea',
 encounterPelletUprising: 'st_aegolius',
 questSaguaroRaid: 'desert',
 questStrixLesson: 'pure_ones',
 questEmberRescue: 'sea',
 questEglantineNightmare: 'pure_ones',
 trial_one_brazier: 'pure_ones',
 trial_thermal: 'crows',
 trial_hold_the_line: 'pure_ones',
 trial_healer_first: 'sea',
 trial_rescue: 'sea',
 trial_masked: 'siege'
};

function hashForgeSeed(seed, salt = '') {
 let h = (Number(seed) || 20261118) >>> 0;
 const s = String(salt || '');
 for (let i = 0; i < s.length; i++) {
  h = Math.imul(h ^ s.charCodeAt(i), 0x01000193) >>> 0;
 }
 h ^= h >>> 16;
 h = Math.imul(h, 0x85ebca6b) >>> 0;
 h ^= h >>> 13;
 h = Math.imul(h, 0xc2b2ae35) >>> 0;
 h ^= h >>> 16;
 return h >>> 0;
}

function forgePrng(seed, salt = '') {
 let state = hashForgeSeed(seed, salt) || 1;
 return () => {
  state = (state + 0x6d2b79f5) >>> 0;
  let t = Math.imul(state ^ (state >>> 15), 1 | state);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
 };
}

export function dropTableKeyForBattle(battleId, enemies = []) {
 if (battleId && BATTLE_DROP_TABLE_MAP[battleId]) return BATTLE_DROP_TABLE_MAP[battleId];
 const id = String(battleId || '').toLowerCase();
 if (id.includes('siege')) return 'siege';
 if (id.includes('crow') || id.includes('roots')) return 'crows';
 if (id.includes('desert') || id.includes('oasis') || id.includes('saguaro') || id.includes('kuneer')) return 'desert';
 if (id.includes('sea') || id.includes('puffin') || id.includes('skua') || id.includes('hoolemere') || id.includes('ember')) return 'sea';
 if (id.includes('aggie') || id.includes('pellet')) return 'st_aegolius';
 const ids = (enemies || []).map(e => String(e?.id || e?.cls || '').toLowerCase()).join(' ');
 if (ids.includes('crow')) return 'crows';
 if (ids.includes('skua') || ids.includes('frost')) return 'sea';
 if (ids.includes('raider')) return 'desert';
 if (ids.includes('sentinel') || ids.includes('overseer')) return 'st_aegolius';
 return 'pure_ones';
}

export function rollBattleDrops({battleId = '', seed = 20261118, tableKey = null, enemies = [], storyBattle = false, storyDropClaimed = null} = {}) {
 if (storyBattle && battleId && storyDropClaimed?.[battleId]) return [];
 const key = tableKey || dropTableKeyForBattle(battleId, enemies);
 const rows = Array.isArray(DROP_TABLES?.[key]) ? DROP_TABLES[key] : [];
 if (!rows.length) return [];
 const next = forgePrng(seed, `drop:${battleId || key}:${key}`);
 const counts = {};
 for (const [matId, prob] of rows) {
  if (!MATERIALS?.[matId]) continue;
  const r = next();
  if (r < Number(prob || 0)) counts[matId] = (counts[matId] || 0) + 1;
 }
 return Object.entries(counts).map(([id, count]) => ({
  id,
  count,
  name: MATERIALS[id]?.name || id,
  icon: MATERIALS[id]?.icon || ''
 }));
}

export function applyMaterialDrops(flags, drops, {storyBattleId = null} = {}) {
 if (!flags) return [];
 flags.materials = flags.materials || {};
 flags.storyDropClaimed = flags.storyDropClaimed || {};
 if (storyBattleId) {
  if (flags.storyDropClaimed[storyBattleId]) return [];
  flags.storyDropClaimed[storyBattleId] = true;
 }
 const applied = [];
 for (const d of (drops || [])) {
  const id = typeof d === 'string' ? d : d?.id;
  const count = Math.max(0, Number(typeof d === 'string' ? 1 : (d?.count ?? 1)));
  if (!id || !count || !MATERIALS?.[id]) continue;
  flags.materials[id] = (flags.materials[id] || 0) + count;
  applied.push({id, count, name: MATERIALS[id].name, icon: MATERIALS[id].icon});
 }
 return applied;
}

export function parseTrialReward(rewardStr) {
 if (typeof rewardStr !== 'string') return null;
 const trimmed = rewardStr.trim();
 const m = trimmed.match(/^mat-([a-z0-9-]+)(?:\s*[×x]\s*(\d+))?$/i);
 if (!m) return null;
 const id = m[1].toLowerCase().replace(/-/g, '_');
 const count = Math.max(1, Number(m[2] || 1));
 if (!MATERIALS?.[id]) return null;
 return {id, count, name: MATERIALS[id].name, icon: MATERIALS[id].icon};
}

export function awardTrialMaterialRewards(flags, trialMeta, grade) {
 if (!flags || !trialMeta?.id || !grade) return [];
 const order = ['bronze', 'silver', 'gold'];
 const idx = order.indexOf(String(grade).toLowerCase());
 if (idx < 0) return [];
 flags.materials = flags.materials || {};
 flags.trialRewardsClaimed = flags.trialRewardsClaimed || {};
 const merged = {};
 for (let i = 0; i <= idx; i++) {
  const g = order[i];
  const claimKey = `${trialMeta.id}:${g}`;
  if (flags.trialRewardsClaimed[claimKey]) continue;
  const parsed = parseTrialReward(trialMeta.reward?.[g]);
  flags.trialRewardsClaimed[claimKey] = true;
  if (parsed) {
   flags.materials[parsed.id] = (flags.materials[parsed.id] || 0) + parsed.count;
   merged[parsed.id] = (merged[parsed.id] || 0) + parsed.count;
  }
 }
 return Object.entries(merged).map(([id, count]) => ({
  id,
  count,
  name: MATERIALS[id]?.name || id,
  icon: MATERIALS[id]?.icon || ''
 }));
}

export function plusAccessoryId(id) {
 return String(id || '').endsWith('_plus') ? String(id) : `${id}_plus`;
}

export function buildPlusAccessory(base) {
 if (!base?.id) return null;
 const mainStat = base.mov ? 'mov' : base.att ? 'att' : base.agi ? 'agi' : base.def ? 'def' : 'att';
 const nextVal = Number(base[mainStat] || 0) + 1;
 const out = {
  ...base,
  id: plusAccessoryId(base.id),
  name: `${base.name}+`,
  baseId: base.id,
  isPlus: true,
  craftedOnly: true,
  cost: 0,
  [mainStat]: nextVal
 };
 const labelMap = {mov: 'MOV', att: 'ATT', agi: 'AGI', def: 'DEF'};
 const re = new RegExp(`\\+${Number(base[mainStat] || 0)}\\s+${labelMap[mainStat]}`);
 out.summary = typeof base.summary === 'string' && re.test(base.summary)
  ? base.summary.replace(re, `+${nextVal} ${labelMap[mainStat]}`)
  : `+${nextVal} ${labelMap[mainStat]}${base.summary ? ' · ' + base.summary : ''}`;
 out.tradeoff = `Masterwork forge result (+1 ${labelMap[mainStat]} over standard ${base.name}).`;
 return out;
}

export function allForgeAccessories() {
 const out = {};
 const tradeoffs = {
  sea_glass_anklet: 'Nimble coastal charm; shines when fighting next to water tiles (~).',
  fleck_iron_spurs: 'Purged iron spurs that negate the -2 DEF penalty inside magnetic fleck fields.',
  pitch_bound_grips: 'Anchored pitch claws that prevent wind tiles from pushing the wearer.',
  silver_feather_charm: 'Rare mobility charm granting +1 tile of movement range.'
 };
 for (const base of Object.values(FORGE_ACCESSORIES || {})) {
  const entry = {
   cost: 0,
   att: 0,
   def: 0,
   agi: 0,
   mov: 0,
   perchCoverBonus: 0,
   craftedOnly: true,
   tradeoff: tradeoffs[base.id] || 'Crafted at Bubo’s Forge.',
   ...base
  };
  out[entry.id] = entry;
  const plus = buildPlusAccessory(entry);
  if (plus) out[plus.id] = plus;
 }
 return out;
}

export function canCraftRecipe(flags, recipe) {
 if (!recipe?.needs) return false;
 const mats = flags?.materials || {};
 for (const [matId, qty] of Object.entries(recipe.needs)) {
  if ((mats[matId] || 0) < Number(qty || 0)) return false;
 }
 return true;
}

export function craftRecipe(flags, recipe, {seed = 20261118, rollIndex = null} = {}) {
 if (!flags || !recipe) return {ok: false, reason: 'invalid'};
 if (!canCraftRecipe(flags, recipe)) return {ok: false, reason: 'missing', recipeId: recipe.id};
 flags.materials = flags.materials || {};
 for (const [matId, qty] of Object.entries(recipe.needs || {})) {
  flags.materials[matId] = Math.max(0, (flags.materials[matId] || 0) - Number(qty || 0));
 }
 flags.forgeCraftCount = (flags.forgeCraftCount || 0) + 1;
 const idx = rollIndex != null ? Number(rollIndex) : flags.forgeCraftCount;
 let isPlus = false;
 if (recipe.rarePlus) {
  const r = forgePrng(seed, `craft:${recipe.id}:${idx}`)();
  isPlus = r < 0.25;
 }
 const itemId = isPlus ? plusAccessoryId(recipe.makes) : recipe.makes;
 flags.ownedAccessories = Array.isArray(flags.ownedAccessories) ? flags.ownedAccessories : [];
 if (!flags.ownedAccessories.includes(itemId)) flags.ownedAccessories.push(itemId);
 return {ok: true, itemId, isPlus, recipeId: recipe.id, rollIndex: idx};
}

// ───────────────────────── S12 · New Game+ Helpers ─────────────────────────
export const NG_PLUS_SLOT_SUFFIX = '-ngplus';

export function ngPlusSlotKey(baseKey) {
 return `${baseKey || 'great-tree-escape-v5'}${NG_PLUS_SLOT_SUFFIX}`;
}

export function buildNewGamePlusState(prevSave, {defaultFlags = {}, defeatMode = null} = {}) {
 const prev = prevSave?.storyFlags || {};
 const flags = structuredClone(defaultFlags || {});
 const prevDefeat = prev.defeatMode === 'guardian' || prev.defeatMode === 'classic' || prev.defeatMode === 'hard'
  ? prev.defeatMode
  : 'guardian';
 const chosenDefeat = defeatMode === 'guardian' || defeatMode === 'classic' || defeatMode === 'hard'
  ? defeatMode
  : prevDefeat;

 // Carry everything in NG_PLUS.carries:
 // folios, bestiary, bondRanks, materials, trialGrades, promotion knowledge
 flags.unlockedFolios = [...new Set(Array.isArray(prev.unlockedFolios) ? prev.unlockedFolios : [])];
 flags.unreadFolios = [];
 flags.bestiarySeen = structuredClone(prev.bestiarySeen && typeof prev.bestiarySeen === 'object' ? prev.bestiarySeen : {});
 flags.bondRanks = { ...(prev.bondRanks && typeof prev.bondRanks === 'object' ? prev.bondRanks : {}) };
 flags.bondProgress = structuredClone(prev.bondProgress && typeof prev.bondProgress === 'object' ? prev.bondProgress : {});
 flags.materials = { ...(prev.materials && typeof prev.materials === 'object' ? prev.materials : {}) };
 flags.trialGrades = { ...(prev.trialGrades && typeof prev.trialGrades === 'object' ? prev.trialGrades : {}) };
 flags.previousPromotions = {
  ...(prev.previousPromotions && typeof prev.previousPromotions === 'object' ? prev.previousPromotions : {}),
  ...(prev.promotions && typeof prev.promotions === 'object' ? prev.promotions : {})
 };

 // Explicitly reset everything in NG_PLUS.resets:
 // levels, stats, accessories, story flags, personal quests, encountersCleared
 flags.ownedAccessories = [];
 flags.equippedAccessories = {};
 flags.lastNpcGearSig = {};
 flags.chawDrills = {};
 flags.promotions = {};
 flags.promotionRiteIntroSeen = false;
 flags.personalQuests = {};
 flags.secretItems = {};
 flags.otulissaMissedLineSeen = false;
 flags.encountersCleared = [];
 flags.epilogueSeen = false;
 flags.siegeComplete = false;
 flags.ch6Started = false;
 flags.ch6Stage = 0;
 flags.storyDropClaimed = {};
 flags.trialRewardsClaimed = {};
 flags.forgeFirstMaterialSeen = false;
 flags.forgeCraftCount = 0;
 flags.activeHearthBuff = null;
 flags.bondScenesSeen = {};
 flags.bandOfFourUnlocked = false;
 flags.hearthAndStarUnlocked = false;
 flags.emberEchelonUnlocked = false;
 flags.worldConsequences = defaultWorldConsequences();
 flags.chronicle = [];
 flags.dialogueHistory = [];
 flags.spokenKeys = {};
 flags.grantedKeys = {};
 flags.reactedLines = {};

 // Increment NG+ counter & track one-shot callbacks
 flags.ngPlus = (Number(prev.ngPlus) || 0) + 1;
 flags.ngPlusCallbacksSeen = {};
 flags.defeatMode = chosenDefeat;

 return {
  storyFlags: flags,
  carriedHeroes: null,
  bonusAtt: 0,
  bonusHerbs: 0,
  talkMemory: [],
  openedProps: [],
  vanishedNpcs: [],
  previousDefeatMode: prevDefeat
 };
}

export function scaleEnemyStatsForNgPlus(stats, ngPlus = 0) {
 if (!stats || typeof stats !== 'object') return stats;
 if (!(Number(ngPlus) > 0)) return { ...stats };
 const hpMul = Number(NG_PLUS?.enemyScale?.hp) || 1.2;
 const attMul = Number(NG_PLUS?.enemyScale?.att) || 1.2;
 const out = { ...stats };
 if (typeof out.hp === 'number') out.hp = Math.round(out.hp * hpMul);
 if (typeof out.maxHp === 'number') out.maxHp = Math.round(out.maxHp * hpMul);
 if (typeof out.att === 'number') out.att = Math.round(out.att * attMul);
 return out;
}

export function takeNgPlusCallback(flags, callbackIndex, {markSeen = true} = {}) {
 if (!flags || !(Number(flags.ngPlus) > 0)) return null;
 const idx = Number(callbackIndex);
 const cb = Array.isArray(NG_PLUS?.callbacks) ? NG_PLUS.callbacks[idx] : null;
 if (!cb) return null;
 flags.ngPlusCallbacksSeen = flags.ngPlusCallbacksSeen || {};
 if (flags.ngPlusCallbacksSeen[idx]) return null;
 if (markSeen) flags.ngPlusCallbacksSeen[idx] = true;
 return {
  speaker: cb.speaker,
  ...(cb.mood ? {mood: cb.mood} : {}),
  line: cb.line,
  ngPlusCallbackIndex: idx
 };
}

export function injectNgPlusCallback(lines, flags, callbackIndex, afterPredicate = null) {
 const arr = Array.isArray(lines) ? lines.map(l => (l && typeof l === 'object' ? {...l} : l)) : [];
 const cbLine = takeNgPlusCallback(flags, callbackIndex, {markSeen: true});
 if (!cbLine) return arr;
 if (typeof afterPredicate === 'function') {
  const pos = arr.findIndex(afterPredicate);
  if (pos >= 0) {
   arr.splice(pos + 1, 0, cbLine);
   return arr;
  }
 }
 arr.push(cbLine);
 return arr;
}

export function previousPromotionLabel(flags, owlId, promotionsMap) {
 const prevId = flags?.previousPromotions?.[owlId];
 if (!prevId) return null;
 const branch = promotionsMap?.[owlId]?.[prevId];
 const title = branch?.title || prevId;
 return `Last time: ${title}`;
}

export function startNewGamePlusInStorage(storage, baseKey, {defaultFlags = {}, defeatMode = null} = {}) {
 if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') {
  return {ok: false, reason: 'no-storage'};
 }
 const ngKey = ngPlusSlotKey(baseKey);
 let baseRaw = null;
 let ngRaw = null;
 try { baseRaw = JSON.parse(storage.getItem(baseKey)); } catch {}
 try { ngRaw = JSON.parse(storage.getItem(ngKey)); } catch {}
 const baseDone = Boolean(baseRaw?.storyFlags?.epilogueSeen);
 const ngDone = Boolean(ngRaw?.storyFlags?.epilogueSeen);
 if (!baseDone && !ngDone) return {ok: false, reason: 'epilogue-not-seen'};
 const source = (ngDone && ((Number(ngRaw?.storyFlags?.ngPlus) || 0) >= (Number(baseRaw?.storyFlags?.ngPlus) || 0)))
  ? ngRaw
  : baseRaw;
 const state = buildNewGamePlusState(source, {defaultFlags, defeatMode});
 const ngPayload = {
  kind: 'explore',
  chapterIndex: 0,
  inPrologue: true,
  inTytoWest: false,
  inCamp: false,
  currentZoneKey: 'familyNest',
  xp: {x: 5, y: 2},
  gf: {x: 5, y: 2},
  carriedHeroes: null,
  bonusHerbs: 0,
  bonusAtt: 0,
  talkMemory: [],
  openedProps: [],
  vanishedNpcs: [],
  storyFlags: state.storyFlags
 };
 // Write ONLY to the dedicated NG+ slot so the finished save in baseKey is left 100% untouched.
 storage.setItem(ngKey, JSON.stringify(ngPayload));
 return {ok: true, ngPlusKey: ngKey, state, payload: ngPayload};
}



