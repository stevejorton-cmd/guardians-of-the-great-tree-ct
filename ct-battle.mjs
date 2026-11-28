/**
 * GUARDIANS OF THE GREAT TREE: CHRONO TRIGGER EDITION
 * Pure, zero-DOM Active Time Battle (ATB 2.0) combat engine (ct-battle.mjs).
 *
 * Implements:
 * - Seamless on-map Chrono Trigger combat (no tile grid)
 * - 3-owl active battle trio with bench EXP sharing (75%) + Band of Four 4th-owl dive-in
 * - Continuous AGI-driven ATB gauges (0..100) with WAIT (default) & ACTIVE modes
 * - Dynamic enemy battlefield roaming & spatial AoE Techs (single, circle, line, all)
 * - Synchronized Dual, Triple & Quad Techs requiring participating owls' ATB >= 100
 * - Full v6 mechanics in ATB: Enemy Roles (S2), Fleck Braziers, Lanterns & Relight,
 *   Metal Beak Iron Mask + Ledge Swoop telegraph phase, Promotions (S5), Forge Gear (S9),
 *   Visible Encounter Ambush/Spotted ATB starts (S6/S11), Parliament Trial grading (S11),
 *   and New Game+ ×1.2 enemy scaling (S12).
 */

import {PROMOTION_TECHNIQUES} from './promotions-v6.mjs';

/* ---------- DETERMINISTIC PRNG ---------- */
function nextRand(s) {
 s.seed = (Math.imul(s.seed >>> 0, 1664525) + 1013904223) >>> 0;
 return s.seed / 4294967296;
}

/* ---------- SPATIAL TECH & COMBO CATALOG ---------- */
export const CT_TECHS = {
 // Soren
 gust: {
  id: 'gust', name: 'Gust Slash', mp: 4, power: 1.25, bonus: 3, shape: 'circle', radius: 22,
  targetSide: 'enemy', desc: 'Cyclone wing-slash hitting all foes near the target.',
  callout: 'Soren whips a Cyclone gale across the field!'
 },
 branch_brace: {
  id: 'branch_brace', name: 'Branch Brace', mp: 3, power: 0, shape: 'all_allies',
  targetSide: 'ally', defBuff: 2, desc: 'Steady wings raise DEF +2 for the active trio.',
  callout: 'Soren braces his wings — Band DEF rises!'
 },
 relight: {
  id: 'relight', name: 'Relight Lantern', mp: 0, power: 0, shape: 'single_lantern',
  targetSide: 'lantern', relight: true, desc: 'Rekindle a snuffed Lantern-Hollow.',
  callout: 'Soren strikes a living coal — the Lantern-Hollow blazes anew!'
 },
 // Gylfie
 echo: {
  id: 'echo', name: 'Star Echo', mp: 4, power: 1.05, bonus: 2, shape: 'circle', radius: 22,
  targetSide: 'enemy', guaranteedHit: true, stunSec: 4.5, desc: '100% hit star-call that stuns grouped foes.',
  callout: 'Gylfie’s Star Echo rings out — foes stagger!'
 },
 starlight_guide: {
  id: 'starlight_guide', name: 'Starlight Guide', mp: 3, power: 0, shape: 'all_allies',
  targetSide: 'ally', agiBuff: 3, hitBuff: 15, desc: 'Boosts party Speed (ATB) and accuracy.',
  callout: 'Gylfie charts the star-lanes — party speed surges!'
 },
 // Twilight
 boast: {
  id: 'boast', name: 'War Boast', mp: 3, power: 0.9, bonus: 2, shape: 'all_enemies',
  targetSide: 'enemy', selfAttBuff: 2, desc: 'Thunderous battle-verse shakes all foes and boosts ATT +2.',
  callout: 'Twilight belts a deafening Orphan School war-stanza!'
 },
 slam: {
  id: 'slam', name: 'Great Grey Slam', mp: 5, power: 1.45, bonus: 3, shape: 'circle', radius: 24,
  targetSide: 'enemy', armorBreak: 2, desc: 'Heavy diving shockwave that cracks armor in a circle.',
  callout: 'Twilight drops like thunder!'
 },
 // Digger
 sand: {
  id: 'sand', name: 'Sand Blind', mp: 4, power: 1.05, bonus: 2, shape: 'circle', radius: 25,
  targetSide: 'enemy', hitDebuff: 20, stunSec: 3.0, desc: 'Desert grit blinds and rattles clustered foes.',
  callout: 'Digger kicks a stinging Kuneer grit-cloud!'
 },
 // Otulissa
 lore: {
  id: 'lore', name: 'Scholar’s Gale', mp: 4, power: 1.2, bonus: 3, shape: 'line', width: 16,
  targetSide: 'enemy', guaranteedHit: true, desc: 'Precise slipstream beam slicing all foes in a line.',
  callout: 'Otulissa traces a flawless aerodynamic line!'
 },
 fleck_read: {
  id: 'fleck_read', name: 'Read Flecks', mp: 4, power: 1.25, bonus: 4, shape: 'all_enemies',
  targetSide: 'enemy', dispelFlecks: true, defDebuff: 2, bonusVsBrazier: 8,
  desc: 'Disrupts fleck auras, shreds DEF -2, and shatters Fleck Braziers.',
  callout: 'Otulissa reads the magnetic field — the flecks recoil!'
 },
 // Primrose
 dart: {
  id: 'dart', name: 'Needle Dart', mp: 4, power: 1.35, bonus: 2, shape: 'single',
  targetSide: 'enemy', critBonus: 35, atbRefund: 25, desc: 'Blindingly fast high-crit strike; refunds 25% ATB.',
  callout: 'Primrose darts through the slipstream!'
 },
 rescue_dash: {
  id: 'rescue_dash', name: 'Rescue Dash', mp: 4, power: 0, shape: 'single_ally',
  targetSide: 'ally', includeKO: true, heal: 10, revive: true, desc: 'Rouses a fallen ally or mends 10 HP.',
  callout: 'Primrose swoops in for a Search & Rescue lift!'
 },
 // Eglantine
 mend: {
  id: 'mend', name: 'Mend', mp: 4, power: 0, shape: 'single_ally',
  targetSide: 'ally', heal: 14, desc: 'Gentle soothing warmth restores 14 HP to an ally.',
  callout: 'Eglantine mends her friend’s feathers!'
 },
 mend_wing: {
  id: 'mend_wing', name: 'Mend Wing', mp: 5, power: 0, shape: 'single_ally',
  targetSide: 'ally', includeKO: true, heal: 12, revive: true, desc: 'Revives a fallen owl at 60% HP or heals 12 HP.',
  callout: 'Eglantine binds a broken wing back into the fight!'
 },
 cheer: {
  id: 'cheer', name: 'Star Cheer', mp: 3, power: 0, shape: 'all_allies',
  targetSide: 'ally', atbBoost: 25, attBuff: 1, desc: 'Fills allies’ ATB by 25% and raises ATT +1.',
  callout: 'Eglantine cheers the Band on!'
 },
 // Grimble (Act I guest)
 frost_dive: {
  id: 'frost_dive', name: 'Frost Dive', mp: 4, power: 1.3, bonus: 3, shape: 'line', width: 16,
  targetSide: 'enemy', desc: 'Sweeping canyon dive hitting every guard in a line.',
  callout: 'Grimble carves a cold canyon line!'
 },
 // Promotion Techniques (S5 mapped seamlessly to CT spatial shapes)
 coal_strike: {
  id: 'coal_strike', name: 'Coal Strike', mp: 5, power: 1.45, bonus: 4, shape: 'circle', radius: 18,
  targetSide: 'enemy', armorBreak: 2, burnSec: 8, burnDmg: 2, breaksMask: true,
  desc: 'Fiery collier dive: circle AoE, -2 DEF, and searing burn.',
  callout: 'Soren strikes with a blazing collier’s coal!'
 },
 cutting_echo: {
  id: 'cutting_echo', name: 'Cutting Echo', mp: 5, power: 1.3, bonus: 4, shape: 'line', width: 16,
  targetSide: 'enemy', guaranteedHit: true, pierceDef: true, desc: 'Piercing sonic line that ignores enemy DEF.',
  callout: 'Gylfie focuses a razor-sharp Cutting Echo!'
 },
 polaris_line: {
  id: 'polaris_line', name: 'Polaris Line', mp: 6, power: 1.2, bonus: 3, shape: 'line', width: 18,
  targetSide: 'enemy', hitBuffAllies: 15, desc: 'Star-beam line attack that raises Band accuracy.',
  callout: 'Gylfie draws the Polaris Line across the sky!'
 },
 iron_stand: {
  id: 'iron_stand', name: 'Iron Stand', mp: 4, power: 0, shape: 'all_allies',
  targetSide: 'ally', defBuff: 3, desc: 'Fortress stance granting +3 DEF to the active trio.',
  callout: 'Twilight plants his talons — the Iron Stand holds!'
 },
 battle_ballad: {
  id: 'battle_ballad', name: 'Battle Ballad', mp: 5, power: 0, shape: 'all_allies',
  targetSide: 'ally', attBuff: 2, atbBoost: 25, desc: 'Heroic verse boosting Band ATT +2 and ATB +25%.',
  callout: 'Twilight roars a roaring Battle Ballad!'
 },
 burrow: {
  id: 'burrow', name: 'Burrow', mp: 4, power: 1.35, bonus: 3, shape: 'single',
  targetSide: 'enemy', shieldHits: 1, desc: 'Subterranean ambush strike that dodges the next blow.',
  callout: 'Digger dives beneath the earth and erupts upward!'
 },
 sand_veil: {
  id: 'sand_veil', name: 'Sand Veil', mp: 4, power: 0, shape: 'all_allies',
  targetSide: 'ally', evadeBuff: 20, desc: 'Swirling desert haze raises party evasion +20%.',
  callout: 'Digger raises a protective Sand Veil!'
 },
 codex_ward: {
  id: 'codex_ward', name: 'Codex Ward', mp: 4, power: 0, shape: 'all_allies',
  targetSide: 'ally', defBuff: 2, cleanseFlecks: true, desc: 'Clears fleck penalties and grants +2 DEF.',
  callout: 'Otulissa invokes the Codex Ward!'
 },
 lodestone_lance: {
  id: 'lodestone_lance', name: 'Lodestone Lance', mp: 6, power: 1.65, bonus: 5, shape: 'single',
  targetSide: 'enemy', pierceDef: true, breaksMask: true, bonusVsBrazier: 10,
  desc: 'Magnetic spear that shatters Iron Masks and Fleck Braziers.',
  callout: 'Otulissa drives a Lodestone Lance straight through the iron!'
 },
 twin_dart: {
  id: 'twin_dart', name: 'Twin Dart', mp: 5, power: 0.9, bonus: 2, hits: 2, shape: 'single',
  targetSide: 'enemy', critBonus: 25, desc: 'Two rapid strikes with 25% bonus crit on each.',
  callout: 'Primrose flashes in a Twin Dart blur!'
 },
 warm_hearth: {
  id: 'warm_hearth', name: 'Warm Hearth', mp: 6, power: 0, shape: 'all_allies',
  targetSide: 'ally', heal: 13, desc: 'Restores 13 HP to every active owl.',
  callout: 'Eglantine wraps the Band in Warm Hearth light!'
 },
 moon_ward: {
  id: 'moon_ward', name: 'Moon Ward', mp: 5, power: 0, shape: 'single_ally',
  targetSide: 'ally', shieldHits: 1, heal: 5, desc: 'Shields an ally to negate the next hostile blow.',
  callout: 'Eglantine weaves a silver Moon Ward!'
 }
};

export const CT_DUAL_TECHS = {
 echoing_gale: {
  id: 'echoing_gale', name: 'Echoing Gale', kind: 'dual', owls: ['soren', 'gylfie'],
  bondKey: 'soren_gylfie', mpCost: 2, power: 1.65, bonus: 6, shape: 'line', width: 20,
  targetSide: 'enemy', guaranteedHit: true, guaranteedCrit: true, stunSec: 5.0, breaksMask: true,
  cutin: '06-echoing-gale.webp',
  desc: 'Soren × Gylfie: Guaranteed-crit line gale + Stun!',
  callout: 'Soren & Gylfie unleash ECHOING GALE!'
 },
 great_grey_breaker: {
  id: 'great_grey_breaker', name: 'Great Grey Breaker', kind: 'dual', owls: ['soren', 'twilight'],
  bondKey: 'soren_twilight', altBondKeys: ['digger_twilight'], mpCost: 2, power: 1.85, bonus: 7,
  shape: 'circle', radius: 24, targetSide: 'enemy', armorBreak: 3, breaksMask: true,
  cutin: 'cutin-great-grey-breaker.webp',
  desc: 'Soren × Twilight: Heavy circle dive + DEF -3!',
  callout: 'Soren & Twilight shatter the sky with GREAT GREY BREAKER!'
 },
 earth_star_trap: {
  id: 'earth_star_trap', name: 'Earth & Star Trap', kind: 'dual', owls: ['digger', 'otulissa'],
  bondKey: 'digger_otulissa', altBondKeys: ['soren_digger', 'otulissa_primrose'], mpCost: 2, power: 1.6, bonus: 6,
  shape: 'circle', radius: 28, targetSide: 'enemy', stunSec: 4.5, armorBreak: 2,
  cutin: 'cutin-earth-star-trap.webp',
  desc: 'Digger × Otulissa: Wide snare circle + Stun + DEF -2!',
  callout: 'Digger & Otulissa spring EARTH & STAR TRAP!'
 },
 sand_thunder_rally: {
  id: 'sand_thunder_rally', name: 'Sand & Thunder', kind: 'dual', owls: ['digger', 'twilight'],
  bondKey: 'digger_twilight', mpCost: 2, power: 1.65, bonus: 6, shape: 'circle', radius: 28,
  targetSide: 'enemy', stunSec: 4.0, allyDefBuff: 2,
  cutin: 'cutin-sand-thunder-rally.webp',
  desc: 'Digger × Twilight: Shockwave circle + Stun + DEF +2 to duo!',
  callout: 'Digger & Twilight roar with SAND & THUNDER!'
 },
 pygmy_star_volley: {
  id: 'pygmy_star_volley', name: 'Pygmy Star Volley', kind: 'dual', owls: ['otulissa', 'primrose'],
  bondKey: 'otulissa_primrose', mpCost: 2, power: 1.65, bonus: 5, shape: 'line', width: 20,
  targetSide: 'enemy', critBonus: 50, armorBreak: 2,
  cutin: 'cutin-pygmy-star-volley.webp',
  desc: 'Otulissa × Primrose: 50% Crit line barrage + DEF -2!',
  callout: 'Otulissa & Primrose fire PYGMY STAR VOLLEY!'
 }
};

export const CT_TRIPLE_TECHS = {
 hearth_and_star: {
  id: 'hearth_and_star', name: 'Hearth & Star', kind: 'triple', owls: ['soren', 'gylfie', 'eglantine'],
  requiresFlag: 'hearthAndStarUnlocked', mpCost: 2, power: 0, shape: 'all_allies',
  targetSide: 'ally', includeKO: true, heal: 16, revive: true, cleanseFlecks: true,
  cutin: 'cutin-hearth-and-star.webp',
  desc: 'Soren × Gylfie × Eglantine: Full party heal (16 HP), revives fallen, clears flecks!',
  callout: 'Soren, Gylfie & Eglantine ignite HEARTH & STAR!'
 },
 ember_echelon: {
  id: 'ember_echelon', name: 'Ember Echelon', kind: 'triple', owls: ['soren', 'otulissa', 'primrose'],
  requiresFlag: 'emberEchelonUnlocked', mpCost: 2, power: 1.9, bonus: 8, shape: 'line', width: 24,
  targetSide: 'enemy', burnSec: 10, burnDmg: 3, breaksMask: true,
  cutin: 'cutin-ember-echelon.webp',
  desc: 'Soren × Otulissa × Primrose: Blazing fire-line + heavy burn!',
  callout: 'Soren, Otulissa & Primrose dive in EMBER ECHELON!'
 },
 band_of_four: {
  id: 'band_of_four', name: 'Band of Four', kind: 'quad', owls: ['soren', 'gylfie', 'twilight', 'digger'],
  requiresFlag: 'bandOfFourUnlocked', mpCost: 1, leadMpCost: 3, power: 2.1, bonus: 10,
  shape: 'all_enemies', targetSide: 'enemy', guaranteedHit: true, breaksMask: true, allyDefBuff: 2,
  cutin: 'cutin-band-of-four.webp',
  desc: 'Founding Four: Hits every foe on the field, shatters Iron Mask, +2 DEF to Band!',
  callout: 'THE BAND OF FOUR STRIKES AS ONE!'
 }
};

export const CT_ITEMS = {
 herb: {
  id: 'herb', name: 'Healing Herb', heal: 14, revive: true, includeKO: true,
  desc: 'Restores 14 HP to an ally (or rouses a fallen friend in Guardian mode).'
 },
 coal_poultice: {
  id: 'coal_poultice', name: 'Ember Tonic', mpHeal: 8, heal: 6,
  desc: 'Restores 6 HP and 8 MP to an owl.'
 }
};

/* ---------- FORMATION & ACTIVE TRIO SELECTION ---------- */
const HERO_SLOTS = [
 {x: 24, y: 62},
 {x: 15, y: 44},
 {x: 32, y: 78}
];

const ENEMY_SLOTS = [
 {x: 59, y: 36},
 {x: 78, y: 39},
 {x: 66, y: 59},
 {x: 85, y: 62},
 {x: 47, y: 48},
 {x: 73, y: 24},
 {x: 55, y: 74},
 {x: 80, y: 77}
];

const BOSS_ESCORT_SLOTS = [
 {x: 46, y: 42},
 {x: 88, y: 46},
 {x: 57, y: 68},
 {x: 78, y: 72},
 {x: 44, y: 72},
 {x: 89, y: 72}
];

const LANTERN_SLOTS = [
 {x: 38, y: 32},
 {x: 40, y: 54},
 {x: 44, y: 76}
];

const BRAZIER_SLOTS = [
 {x: 52, y: 34},
 {x: 55, y: 66},
 {x: 62, y: 50},
 {x: 48, y: 50}
];

export function selectActiveTrio(roster = [], {activePartyIds = [], requiredIds = [], maxSize = 3} = {}) {
 const list = (roster || []).filter(u => u && !u.captive);
 const picked = [];
 const seen = new Set();
 const add = (u) => {
  if (!u || seen.has(u.id) || picked.length >= maxSize) return;
  seen.add(u.id);
  picked.push(u);
 };
 for (const rid of (requiredIds || [])) add(list.find(u => u.id === rid));
 for (const pid of (activePartyIds || [])) add(list.find(u => u.id === pid));
 add(list.find(u => u.id === 'soren'));
 for (const u of list) add(u);
 const bench = list.filter(u => !seen.has(u.id));
 return {active: picked, bench};
}

function defaultSpellsForOwl(h) {
 const base = Array.isArray(h.spells) ? [...h.spells] : [];
 if (h.id === 'soren' && !base.includes('gust')) base.push('gust');
 if (h.id === 'gylfie' && !base.includes('echo')) base.push('echo');
 if (h.id === 'twilight') {
  if (!base.includes('boast')) base.push('boast');
  if (!base.includes('slam')) base.push('slam');
 }
 if (h.id === 'digger' && !base.includes('sand')) base.push('sand');
 if (h.id === 'otulissa' && !base.includes('lore')) base.push('lore');
 if (h.id === 'primrose') {
  if (!base.includes('dart')) base.push('dart');
  if (!base.includes('rescue_dash')) base.push('rescue_dash');
 }
 if (h.id === 'eglantine') {
  if (!base.includes('mend')) base.push('mend');
  if (!base.includes('mend_wing')) base.push('mend_wing');
 }
 if (h.id === 'grimble' && !base.includes('frost_dive')) base.push('frost_dive');
 if (h.promoTechnique && CT_TECHS[h.promoTechnique] && !base.includes(h.promoTechnique)) {
  base.push(h.promoTechnique);
 }
 return [...new Set(base.filter(id => Boolean(CT_TECHS[id])))];
}

function makeCtHero(raw, idx, initialAtb, hasLanterns, {ctScale = true} = {}) {
 const slot = HERO_SLOTS[idx % HERO_SLOTS.length];
 const origMaxHp = Math.max(8, Number(raw.maxHp ?? raw.hp ?? 15));
 const origHp = Math.max(1, Math.min(origMaxHp, Number(raw.hp ?? origMaxHp)));
 const origMaxMp = Math.max(4, Number(raw.maxMp ?? raw.mp ?? 6));
 const origMp = Math.max(0, Math.min(origMaxMp, Number(raw.mp ?? origMaxMp)));
 const hpMul = ctScale ? 1.55 : 1;
 const mpMul = ctScale ? 1.45 : 1;
 const maxHp = Math.round(origMaxHp * hpMul);
 const hp = Math.max(1, Math.min(maxHp, Math.round(origHp * hpMul)));
 const maxMp = Math.round(origMaxMp * mpMul);
 const mp = Math.max(0, Math.min(maxMp, Math.round(origMp * mpMul)));
 const spells = defaultSpellsForOwl(raw);
 if (hasLanterns && raw.id === 'soren' && !spells.includes('relight')) spells.push('relight');
 return {
  ...structuredClone(raw),
  side: 'hero',
  hp,
  maxHp,
  mp,
  maxMp,
  _origMaxHp: origMaxHp,
  _origMaxMp: origMaxMp,
  _hpMul: hpMul,
  _mpMul: mpMul,
  att: Math.max(4, Number(raw.att ?? 8)),
  def: Math.max(1, Number(raw.def ?? 4)),
  agi: Math.max(3, Number(raw.agi ?? 6)),
  lv: Math.max(1, Number(raw.lv ?? 1)),
  exp: Math.max(0, Number(raw.exp ?? 0)),
  items: Array.isArray(raw.items) && raw.items.length ? [...raw.items] : ['herb'],
  spells,
  techs: spells,
  bx: slot.x,
  by: slot.y,
  homeX: slot.x,
  homeY: slot.y,
  atb: Math.max(0, Math.min(100, initialAtb)),
  stunSec: 0,
  burnSec: 0,
  burnDmg: 0,
  attBuff: Number(raw.attBuff || 0),
  defBuff: Number(raw.defBuff || 0),
  agiBuff: Number(raw.agiBuff || 0),
  hitBuff: 0,
  evadeBuff: 0,
  shieldHits: 0,
  flecked: false,
  ko: false
 };
}

function makeCtEnemy(raw, idx, initialAtb, ngPlus = 0, {ctScale = true, nonLethal = false, hasGiantBoss = false} = {}) {
 const isMetalBeak = raw.id === 'metal_beak' || raw.bossRole === 'metal_beak';
 const slots = hasGiantBoss ? BOSS_ESCORT_SLOTS : ENEMY_SLOTS;
 const slot = isMetalBeak ? {x: 68, y: 41} : slots[idx % slots.length];
 const ngScale = ngPlus > 0 ? 1.2 : 1;
 const isBoss = Boolean(isMetalBeak || raw.boss || raw.id === 'masked_leader' || raw.id === 'overseer' || raw.id === 'grizz');
 const ctHpMul = !ctScale ? 1 : nonLethal ? 1.85 : isMetalBeak ? 3.2 : isBoss ? 2.6 : 2.35;
 const baseHp = Number(raw.maxHp ?? raw.hp ?? 10);
 const maxHp = Math.max(8, Math.round(baseHp * ctHpMul * ngScale));
 const att = Math.max(3, Math.round(Number(raw.att ?? 6) * ngScale));
 return {
  ...structuredClone(raw),
  side: 'enemy',
  hp: maxHp,
  maxHp,
  att,
  def: Math.max(1, Number(raw.def ?? 3)),
  agi: Math.max(3, Number(raw.agi ?? 5)),
  bx: slot.x,
  by: slot.y,
  homeX: slot.x,
  homeY: slot.y,
  driftPhase: (idx * 1.37) % (Math.PI * 2),
  atb: Math.max(0, Math.min(98, initialAtb)),
  stunSec: 0,
  burnSec: 0,
  burnDmg: 0,
  attBuff: 0,
  defBuff: 0,
  hitDebuff: 0,
  ironMask: Boolean(isMetalBeak || raw.ironMask),
  maskHits: 0,
  ledgePhase: false,
  ledgeTurns: 0,
  telegraph: null, // { name, secLeft, power, shape }
  ko: false,
  ngPlusScaled: ngPlus > 0
 };
}

/* ---------- CREATE CHRONO TRIGGER BATTLE ---------- */
export function createCtBattle({
 battleId = 'custom',
 title = 'Skirmish',
 heroes = [],
 enemies = [],
 enemyReinforcements = [],
 activePartyIds = [],
 requiredHeroIds = [],
 defeatMode = 'guardian',
 atbMode = 'wait',
 contact = 'normal', // 'normal' | 'ambush' | 'spotted'
 nonLethal = false,
 fleckObjective = false,
 fleckSources = [],
 objectives = [],
 holdRounds = 0,
 bossWin = false,
 bondRanks = {},
 storyFlags = {},
 ngPlus = 0,
 alreadyScaled = false,
 ctScale = true,
 seed = 20261127,
 canFlee = false,
 isTrial = false,
 trialTargetSec = 35,
 trialLimitSec = 65
} = {}) {
 const resolvedDefeat = defeatMode === 'classic' || defeatMode === 'hard' ? defeatMode : 'guardian';
 const resolvedAtbMode = atbMode === 'active' ? 'active' : 'wait';
 const hasLanterns = Array.isArray(objectives) && objectives.length > 0;

 const {active: trioRaw, bench} = selectActiveTrio(heroes, {
  activePartyIds,
  requiredIds: requiredHeroIds,
  maxSize: 3
 });

 const heroUnits = trioRaw.map((h, i) => {
  const startAtb = contact === 'ambush' ? 88 - i * 4 : contact === 'spotted' ? 12 + i * 4 : 26 - i * 5 + Math.min(14, (h.agi || 6));
  return makeCtHero(h, i, startAtb, hasLanterns, {ctScale});
 });

 const enemyNgScale = alreadyScaled ? 0 : ngPlus;
 const hasGiantBoss = (enemies || []).some(e => e && (e.id === 'metal_beak' || e.bossRole === 'metal_beak'));
 let escortIdx = 0;
 const enemyUnits = (enemies || []).map((e, i) => {
  const startAtb = contact === 'ambush' ? 4 + i * 3 : contact === 'spotted' ? 72 - i * 4 : 18 + i * 5;
  const isBossUnit = e && (e.id === 'metal_beak' || e.bossRole === 'metal_beak');
  const slotIdx = isBossUnit ? 0 : (hasGiantBoss ? escortIdx++ : i);
  return makeCtEnemy(e, slotIdx, startAtb, enemyNgScale, {ctScale, nonLethal, hasGiantBoss});
 });

 // Add Fleck Braziers as targetable battlefield objects when present
 const activeBraziers = (fleckSources || []).filter(src => src && src.active !== false);
 activeBraziers.forEach((src, i) => {
  const bSlot = BRAZIER_SLOTS[i % BRAZIER_SLOTS.length];
  const brHp = ctScale ? 26 : 12;
  enemyUnits.push({
   id: src.id || `brazier_${i + 1}`,
   name: src.name || 'Fleck Brazier',
   cls: 'BRAZIER',
   side: 'enemy',
   isBrazier: true,
   hp: brHp,
   maxHp: brHp,
   att: 0,
   def: 2,
   agi: 3,
   bx: bSlot.x,
   by: bSlot.y,
   homeX: bSlot.x,
   homeY: bSlot.y,
   driftPhase: 0,
   atb: 30 + i * 15,
   stunSec: 0,
   burnSec: 0,
   burnDmg: 0,
   attBuff: 0,
   defBuff: 0,
   hitDebuff: 0,
   ko: false
  });
 });

 const lanternUnits = (objectives || []).map((o, i) => {
  const lSlot = LANTERN_SLOTS[i % LANTERN_SLOTS.length];
  const maxHp = Number(o.maxHp ?? o.hp ?? 12);
  return {
   id: o.id || `lantern_${i + 1}`,
   name: o.name || `Lantern-Hollow ${i + 1}`,
   side: 'lantern',
   isLantern: true,
   hp: Number(o.hp ?? maxHp),
   maxHp,
   def: Number(o.def ?? 2),
   lit: o.lit !== undefined ? Boolean(o.lit) : true,
   bx: lSlot.x,
   by: lSlot.y
  };
 });

 const pendingEnemies = (enemyReinforcements || []).map((e, i) => ({
  spawnAtSec: Math.max(8, (Number(e.joinRound || 2) - 1) * 9),
  unit: makeCtEnemy(e, enemyUnits.length + i, 15, ngPlus)
 }));

 return {
  engine: 'chrono-atb',
  battleId,
  title,
  seed: seed >>> 0,
  status: 'playing', // 'playing' | 'won' | 'lost' | 'fled'
  elapsedSec: 0,
  atbMode: resolvedAtbMode,
  defeatMode: resolvedDefeat,
  contact,
  nonLethal: Boolean(nonLethal),
  fleckObjective: Boolean(fleckObjective),
  holdTargetSec: holdRounds > 0 ? holdRounds * 7.5 : 0,
  bossWin: Boolean(bossWin),
  canFlee: Boolean(canFlee),
  isTrial: Boolean(isTrial),
  trialTargetSec,
  trialLimitSec,
  ngPlus: Math.max(0, Number(ngPlus) || 0),
  bondRanks: {...(bondRanks || {})},
  bandOfFourUnlocked: Boolean(storyFlags?.bandOfFourUnlocked),
  hearthAndStarUnlocked: Boolean(storyFlags?.hearthAndStarUnlocked),
  emberEchelonUnlocked: Boolean(storyFlags?.emberEchelonUnlocked),
  allBandRosterIds: (heroes || []).map(h => h.id),
  heroes: heroUnits,
  benchHeroes: bench.map(u => structuredClone(u)),
  enemies: enemyUnits,
  lanterns: lanternUnits,
  pendingEnemies,
  fleckAuraActive: activeBraziers.length > 0,
  anyHeroKO: false,
  actionsTaken: 0,
  combosUsed: [],
  log: []
 };
}

/* ---------- QUERIES & SPATIAL AOE GEOMETRY ---------- */
export function livingHeroes(b) {
 return (b?.heroes || []).filter(u => u && !u.ko && u.hp > 0);
}

export function livingEnemies(b) {
 return (b?.enemies || []).filter(u => u && !u.ko && u.hp > 0);
}

export function livingCombatEnemies(b) {
 return livingEnemies(b).filter(u => !u.isBrazier);
}

export function activeBraziers(b) {
 return livingEnemies(b).filter(u => u.isBrazier);
}

export function readyHeroes(b) {
 return livingHeroes(b).filter(u => u.atb >= 100 && u.stunSec <= 0);
}

function pointToSegmentDist(px, py, x1, y1, x2, y2) {
 const dx = x2 - x1;
 const dy = y2 - y1;
 const len2 = dx * dx + dy * dy;
 if (len2 < 1e-6) return Math.hypot(px - x1, py - y1);
 const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
 return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

export function targetsInArea(b, caster, techSpec, anchorId = null) {
 if (!b || !techSpec) return [];
 const shape = techSpec.shape || 'single';
 if (shape === 'all_enemies') return livingEnemies(b);
 if (shape === 'all_allies') {
  return techSpec.includeKO ? [...b.heroes] : livingHeroes(b);
 }
 if (shape === 'self') return caster ? [caster] : [];
 if (shape === 'single_lantern') {
  const ln = b.lanterns.find(l => l.id === anchorId) || b.lanterns.find(l => !l.lit) || b.lanterns[0];
  return ln ? [ln] : [];
 }
 if (shape === 'single_ally') {
  const pool = techSpec.includeKO ? b.heroes : livingHeroes(b);
  const pick = pool.find(h => h.id === anchorId) || pool[0];
  return pick ? [pick] : [];
 }
 const foes = livingEnemies(b);
 if (!foes.length) return [];
 const anchor = foes.find(e => e.id === anchorId) || foes[0];
 if (shape === 'single') return [anchor];
 if (shape === 'circle') {
  const r = Number(techSpec.radius || 22);
  return foes.filter(e => Math.hypot(e.bx - anchor.bx, e.by - anchor.by) <= r);
 }
 if (shape === 'line') {
  const halfW = Number(techSpec.width || 18) * 0.5;
  const cx = caster?.bx ?? 18;
  const cy = caster?.by ?? 55;
  // Extend ray from caster through anchor to far edge of arena (x=100 or 120 units)
  const dx = anchor.bx - cx;
  const dy = anchor.by - cy;
  const len = Math.hypot(dx, dy) || 1;
  const ex = cx + (dx / len) * 110;
  const ey = cy + (dy / len) * 110;
  return foes.filter(e => pointToSegmentDist(e.bx, e.by, cx, cy, ex, ey) <= halfW);
 }
 return [anchor];
}

export function availableDualTechsFor(b, hero) {
 if (!b || !hero || hero.ko || hero.atb < 100 || hero.stunSec > 0) return [];
 const out = [];
 for (const dt of Object.values(CT_DUAL_TECHS)) {
  if (!dt.owls.includes(hero.id)) continue;
  const partnerId = dt.owls.find(id => id !== hero.id);
  const partner = b.heroes.find(h => h.id === partnerId);
  if (!partner || partner.ko || partner.hp <= 0 || partner.stunSec > 0) continue;
  const ready = partner.atb >= 100 && hero.mp >= dt.mpCost && partner.mp >= dt.mpCost;
  out.push({
   ...dt,
   partnerId,
   partnerName: partner.name,
   ready,
   reason: partner.atb < 100
    ? `${partner.name} ATB ${Math.floor(partner.atb)}%`
    : (hero.mp < dt.mpCost || partner.mp < dt.mpCost ? 'Not enough MP' : 'READY')
  });
 }
 return out;
}

export function availableTripleTechsFor(b, hero) {
 if (!b || !hero || hero.ko || hero.atb < 100 || hero.stunSec > 0) return [];
 const out = [];
 for (const tt of Object.values(CT_TRIPLE_TECHS)) {
  if (tt.requiresFlag && !b[tt.requiresFlag]) continue;
  if (tt.kind === 'quad') {
   // Band of Four: needs Soren + at least 2 of the other 3 founding owls active in the trio
   const founding = tt.owls;
   if (!founding.includes(hero.id)) continue;
   const activeFounding = b.heroes.filter(h => founding.includes(h.id) && !h.ko && h.hp > 0);
   if (activeFounding.length < 3 || !activeFounding.some(h => h.id === 'soren')) continue;
   const allReady = activeFounding.every(h => {
    const cost = h.id === 'soren' ? (tt.leadMpCost ?? 3) : (tt.mpCost ?? 1);
    return h.atb >= 100 && h.stunSec <= 0 && h.mp >= cost;
   });
   out.push({
    ...tt,
    participants: activeFounding.map(h => h.id),
    ready: allReady,
    reason: allReady ? 'READY' : 'Wait for Trio ATB / MP'
   });
   continue;
  }
  if (!tt.owls.includes(hero.id)) continue;
  const members = tt.owls.map(id => b.heroes.find(h => h.id === id)).filter(Boolean);
  if (members.length < 3) continue;
  const allAlive = members.every(m => !m.ko && m.hp > 0 && m.stunSec <= 0);
  const allReady = allAlive && members.every(m => m.atb >= 100 && m.mp >= tt.mpCost);
  out.push({
   ...tt,
   participants: members.map(m => m.id),
   ready: allReady,
   reason: !allAlive ? 'All 3 owls must be standing' : (allReady ? 'READY' : 'Wait for Trio ATB / MP')
  });
 }
 return out;
}

/* ---------- COMBAT MATH ---------- */
function bondBonusForCombo(b, combo) {
 const keys = [combo.bondKey, ...(combo.altBondKeys || [])].filter(Boolean);
 let best = 0;
 for (const k of keys) {
  const rank = b.bondRanks?.[k];
  if (rank === 'A') best = Math.max(best, 4);
  else if (rank === 'B') best = Math.max(best, 2);
 }
 return best;
}

function effectiveDef(b, u) {
 let d = Number(u.def || 0) + Number(u.defBuff || 0);
 if (u.side === 'hero' && b.fleckAuraActive && !u.fleckDefImmune) d -= 2;
 return Math.max(0, d);
}

function calcDamage(b, attacker, target, {power = 1, bonus = 0, pierceDef = false, guaranteedHit = false, guaranteedCrit = false, critBonus = 0, breaksMask = false, bonusVsBrazier = 0} = {}) {
 const att = Math.max(1, Number(attacker.att || 6) + Number(attacker.attBuff || 0));
 const def = pierceDef ? 0 : effectiveDef(b, target);
 let raw = Math.max(2, Math.round(att * power + bonus - def * 0.65));
 if (target.isBrazier && bonusVsBrazier) raw += bonusVsBrazier;

 // Hit check
 let hitPct = 92 + (attacker.agi - target.agi) * 1.2 + (attacker.hitBuff || 0) - (attacker.hitDebuff || 0) - (target.evadeBuff || 0);
 if (attacker.side === 'hero' && b.fleckAuraActive && !attacker.fleckDefImmune) hitPct -= 12;
 hitPct = Math.max(55, Math.min(99, hitPct));
 const hit = guaranteedHit || guaranteedCrit || nextRand(b) * 100 <= hitPct;
 if (!hit) return {hit: false, dmg: 0, crit: false, maskBlocked: false, maskBroken: false};

 // Crit check
 const critPct = guaranteedCrit ? 100 : Math.min(85, 8 + (attacker.agi || 5) * 0.8 + critBonus);
 const crit = guaranteedCrit || nextRand(b) * 100 < critPct;
 if (crit) raw = Math.round(raw * 1.45);

 // Metal Beak Iron Mask mechanic
 let maskBlocked = false;
 let maskBroken = false;
 if (target.ironMask) {
  target.maskHits = (target.maskHits || 0) + 1;
  if (breaksMask || crit || target.maskHits >= 3) {
   target.ironMask = false;
   maskBroken = true;
   raw = Math.round(raw * 1.15);
  } else {
   maskBlocked = true;
   raw = Math.max(1, Math.round(raw * 0.5));
  }
 }

 return {hit: true, dmg: Math.max(1, raw), crit, maskBlocked, maskBroken};
}

function checkBattleOutcome(b) {
 if (b.status !== 'playing') return b.status;

 // Loss conditions
 const aliveH = livingHeroes(b);
 const soren = b.heroes.find(h => h.id === 'soren');
 if (b.defeatMode === 'classic' && b.anyHeroKO) {
  b.status = 'lost';
  return b.status;
 }
 if (b.defeatMode === 'hard' && ((soren && soren.ko) || aliveH.length === 0)) {
  b.status = 'lost';
  return b.status;
 }
 if (aliveH.length === 0) {
  b.status = 'lost';
  return b.status;
 }
 if (b.lanterns.length > 0 && b.lanterns.every(l => !l.lit)) {
  b.status = 'lost';
  return b.status;
 }

 // Win conditions
 const remEnemies = livingEnemies(b);
 const remCombat = livingCombatEnemies(b);
 const remBraziers = activeBraziers(b);
 b.fleckAuraActive = remBraziers.length > 0;

 if (b.fleckObjective && b.enemies.some(e => e.isBrazier) && remBraziers.length === 0) {
  b.status = 'won';
  return b.status;
 }
 if (b.bossWin) {
  const bosses = b.enemies.filter(e => e.boss || e.id === 'metal_beak');
  if (bosses.length > 0 && bosses.every(e => e.ko || e.hp <= 0)) {
   b.status = 'won';
   return b.status;
  }
 }
 if (b.holdTargetSec > 0 && b.elapsedSec >= b.holdTargetSec && b.pendingEnemies.length === 0) {
  b.status = 'won';
  return b.status;
 }
 if (remCombat.length === 0 && remBraziers.length === 0 && b.pendingEnemies.length === 0) {
  b.status = 'won';
  return b.status;
 }
 if (!b.fleckObjective && remEnemies.length === 0 && b.pendingEnemies.length === 0) {
  b.status = 'won';
  return b.status;
 }
 return b.status;
}

/* ---------- EXECUTE HERO ACTION ---------- */
export function executeHeroAction(b, {heroId, kind = 'attack', techId = null, itemId = null, targetId = null} = {}) {
 if (!b || b.status !== 'playing') return {ok: false, reason: 'not-playing', events: []};
 const hero = b.heroes.find(h => h.id === heroId);
 if (!hero || hero.ko || hero.hp <= 0) return {ok: false, reason: 'hero-down', events: []};
 if (hero.atb < 100 || hero.stunSec > 0) return {ok: false, reason: 'not-ready', events: []};

 const events = [];
 b.actionsTaken++;

 if (kind === 'flee') {
  if (!b.canFlee) return {ok: false, reason: 'cannot-flee', events: []};
  hero.atb = 0;
  b.status = 'fled';
  events.push({type: 'flee', actorId: hero.id, banner: 'THE BAND TAKES WING!'});
  return {ok: true, events, status: b.status};
 }

 if (kind === 'attack') {
  const foes = livingEnemies(b);
  const target = foes.find(e => e.id === targetId) || foes[0];
  if (!target) return {ok: false, reason: 'no-target', events: []};
  hero.atb = 0;
  const res = calcDamage(b, hero, target, {power: 1.0, bonus: hero.stoopBonus ? 2 : 0});
  if (res.hit) {
   target.hp = Math.max(0, target.hp - res.dmg);
   if (target.hp === 0) {
    target.ko = true;
    target.telegraph = null;
   }
  }
  events.push({
   type: 'attack',
   actorId: hero.id,
   targetId: target.id,
   hit: res.hit,
   dmg: res.dmg,
   crit: res.crit,
   maskBlocked: res.maskBlocked,
   maskBroken: res.maskBroken,
   ko: target.ko,
   banner: `${hero.name} strikes!`
  });
  checkMetalBeakPhase(b, target, events);
  checkBattleOutcome(b);
  return {ok: true, events, status: b.status};
 }

 if (kind === 'item') {
  const item = CT_ITEMS[itemId || 'herb'];
  const idx = (hero.items || []).indexOf(itemId || 'herb');
  if (!item || idx < 0) return {ok: false, reason: 'no-item', events: []};
  const pool = item.includeKO && b.defeatMode === 'guardian' ? b.heroes : livingHeroes(b);
  const target = pool.find(h => h.id === targetId) || hero;
  hero.items.splice(idx, 1);
  hero.atb = 0;
  let revived = false;
  if (target.ko && item.revive && b.defeatMode === 'guardian') {
   target.ko = false;
   target.hp = Math.max(1, Math.min(target.maxHp, item.heal || Math.round(target.maxHp * 0.5)));
   target.atb = 20;
   revived = true;
  } else if (!target.ko) {
   if (item.heal) target.hp = Math.min(target.maxHp, target.hp + item.heal);
   if (item.mpHeal) target.mp = Math.min(target.maxMp, target.mp + item.mpHeal);
  }
  events.push({
   type: 'item',
   actorId: hero.id,
   targetId: target.id,
   itemId: item.id,
   heal: item.heal || 0,
   mpHeal: item.mpHeal || 0,
   revived,
   banner: `${hero.name} uses ${item.name}!`
  });
  checkBattleOutcome(b);
  return {ok: true, events, status: b.status};
 }

 if (kind === 'tech' || kind === 'dual' || kind === 'triple') {
  const spec = kind === 'dual'
   ? CT_DUAL_TECHS[techId]
   : kind === 'triple'
    ? CT_TRIPLE_TECHS[techId]
    : CT_TECHS[techId];
  if (!spec) return {ok: false, reason: 'unknown-tech', events: []};

  // Validate & spend ATB + MP for all participating owls
  const participants = [hero];
  if (kind === 'dual') {
   const pid = spec.owls.find(id => id !== hero.id);
   const partner = b.heroes.find(h => h.id === pid);
   if (!partner || partner.ko || partner.atb < 100 || hero.mp < spec.mpCost || partner.mp < spec.mpCost) {
    return {ok: false, reason: 'combo-not-ready', events: []};
   }
   participants.push(partner);
   hero.mp -= spec.mpCost;
   partner.mp -= spec.mpCost;
   hero.atb = 0;
   partner.atb = 0;
   b.combosUsed.push({id: spec.id, owls: [hero.id, partner.id]});
  } else if (kind === 'triple') {
   if (spec.requiresFlag && !b[spec.requiresFlag]) return {ok: false, reason: 'locked', events: []};
   const members = spec.kind === 'quad'
    ? b.heroes.filter(h => spec.owls.includes(h.id) && !h.ko && h.hp > 0)
    : spec.owls.map(id => b.heroes.find(h => h.id === id)).filter(Boolean);
   if (members.length < 3) return {ok: false, reason: 'combo-not-ready', events: []};
   for (const m of members) {
    const cost = (spec.kind === 'quad' && m.id === 'soren') ? (spec.leadMpCost ?? 3) : (spec.mpCost ?? 2);
    if (m.ko || m.atb < 100 || m.stunSec > 0 || m.mp < cost) return {ok: false, reason: 'combo-not-ready', events: []};
   }
   for (const m of members) {
    const cost = (spec.kind === 'quad' && m.id === 'soren') ? (spec.leadMpCost ?? 3) : (spec.mpCost ?? 2);
    m.mp -= cost;
    m.atb = 0;
    if (m.id !== hero.id) participants.push(m);
   }
   b.combosUsed.push({id: spec.id, owls: members.map(m => m.id)});
  } else {
   const mpCost = Number(spec.mp || 0);
   if (hero.mp < mpCost) return {ok: false, reason: 'no-mp', events: []};
   hero.mp -= mpCost;
   hero.atb = Number(spec.atbRefund || 0);
  }

  const targets = targetsInArea(b, hero, spec, targetId);
  const bondBonus = (kind === 'dual' || kind === 'triple') ? bondBonusForCombo(b, spec) : 0;
  const hitResults = [];

  if (spec.relight) {
   for (const ln of targets) {
    ln.lit = true;
    ln.hp = ln.maxHp;
    hitResults.push({targetId: ln.id, relit: true});
   }
  } else if (spec.targetSide === 'ally') {
   for (const ally of targets) {
    let revived = false;
    if (ally.ko && spec.revive && b.defeatMode === 'guardian') {
     ally.ko = false;
     ally.hp = Math.max(1, Math.min(ally.maxHp, spec.heal || Math.round(ally.maxHp * 0.6)));
     ally.atb = 25;
     revived = true;
    } else if (!ally.ko) {
     if (spec.heal) ally.hp = Math.min(ally.maxHp, ally.hp + spec.heal);
     if (spec.defBuff) ally.defBuff = Math.min(4, (ally.defBuff || 0) + spec.defBuff);
     if (spec.attBuff) ally.attBuff = Math.min(4, (ally.attBuff || 0) + spec.attBuff);
     if (spec.agiBuff) ally.agiBuff = Math.min(5, (ally.agiBuff || 0) + spec.agiBuff);
     if (spec.hitBuff) ally.hitBuff = Math.min(25, (ally.hitBuff || 0) + spec.hitBuff);
     if (spec.evadeBuff) ally.evadeBuff = Math.min(25, (ally.evadeBuff || 0) + spec.evadeBuff);
     if (spec.atbBoost) ally.atb = Math.min(100, ally.atb + spec.atbBoost);
     if (spec.shieldHits) ally.shieldHits = Math.max(ally.shieldHits || 0, spec.shieldHits);
     if (spec.cleanseFlecks) ally.flecked = false;
    }
    hitResults.push({targetId: ally.id, heal: spec.heal || 0, revived});
   }
  } else {
   const hitsCount = Math.max(1, Number(spec.hits || 1));
   for (const foe of targets) {
    let totalDmg = 0;
    let anyCrit = false;
    let anyHit = false;
    let maskBroken = false;
    let maskBlocked = false;
    let interrupted = false;
    for (let hIdx = 0; hIdx < hitsCount; hIdx++) {
     const res = calcDamage(b, hero, foe, {
      power: spec.power || 1.2,
      bonus: (spec.bonus || 0) + bondBonus,
      pierceDef: Boolean(spec.pierceDef),
      guaranteedHit: Boolean(spec.guaranteedHit || kind === 'dual' || kind === 'triple'),
      guaranteedCrit: Boolean(spec.guaranteedCrit),
      critBonus: Number(spec.critBonus || 0),
      breaksMask: Boolean(spec.breaksMask),
      bonusVsBrazier: Number(spec.bonusVsBrazier || 0)
     });
     if (res.hit) {
      anyHit = true;
      totalDmg += res.dmg;
      if (res.crit) anyCrit = true;
      if (res.maskBroken) maskBroken = true;
      if (res.maskBlocked) maskBlocked = true;
     }
    }
    if (anyHit) {
     foe.hp = Math.max(0, foe.hp - totalDmg);
     if (foe.hp === 0) {
      foe.ko = true;
      foe.telegraph = null;
     }
     if (!foe.ko) {
      if (spec.stunSec) {
       foe.stunSec = Math.max(foe.stunSec || 0, spec.stunSec);
       if (foe.telegraph) {
        foe.telegraph = null; // Interrupt Metal Beak's telegraphed swoop!
        interrupted = true;
       }
      }
      if (spec.armorBreak) foe.defBuff = Math.max(-4, (foe.defBuff || 0) - spec.armorBreak);
      if (spec.defDebuff) foe.defBuff = Math.max(-4, (foe.defBuff || 0) - spec.defDebuff);
      if (spec.hitDebuff) foe.hitDebuff = Math.min(25, (foe.hitDebuff || 0) + spec.hitDebuff);
      if (spec.burnSec) {
       foe.burnSec = Math.max(foe.burnSec || 0, spec.burnSec);
       foe.burnDmg = Math.max(foe.burnDmg || 0, spec.burnDmg || 2);
      }
     }
     checkMetalBeakPhase(b, foe, events);
    }
    hitResults.push({
     targetId: foe.id,
     hit: anyHit,
     dmg: totalDmg,
     crit: anyCrit,
     maskBroken,
     maskBlocked,
     interrupted,
     ko: foe.ko
    });
   }
   if (spec.selfAttBuff) hero.attBuff = Math.min(4, (hero.attBuff || 0) + spec.selfAttBuff);
   if (spec.shieldHits) hero.shieldHits = Math.max(hero.shieldHits || 0, spec.shieldHits);
   if (spec.hitBuffAllies) {
    for (const a of livingHeroes(b)) a.hitBuff = Math.min(25, (a.hitBuff || 0) + spec.hitBuffAllies);
   }
   if (spec.allyDefBuff) {
    for (const p of participants) p.defBuff = Math.min(4, (p.defBuff || 0) + spec.allyDefBuff);
   }
   if (spec.dispelFlecks) {
    for (const a of livingHeroes(b)) a.flecked = false;
   }
  }

  events.push({
   type: kind,
   actorId: hero.id,
   participants: participants.map(p => p.id),
   techId: spec.id,
   techName: spec.name,
   cutin: spec.cutin || null,
   shape: spec.shape,
   banner: spec.callout || `${hero.name} uses ${spec.name}!`,
   hits: hitResults
  });
  checkBattleOutcome(b);
  return {ok: true, events, status: b.status};
 }

 return {ok: false, reason: 'invalid-kind', events: []};
}

function checkMetalBeakPhase(b, foe, events) {
 if (!foe || foe.ko) return;
 const isMb = foe.id === 'metal_beak' || foe.bossRole === 'metal_beak';
 if (isMb && !foe.ledgePhase && foe.hp <= Math.floor(foe.maxHp * 0.5)) {
  foe.ledgePhase = true;
  foe.bx = 82;
  foe.by = 28;
  foe.telegraph = {name: 'IRON SWOOP', secLeft: 5.5, power: 1.45, shape: 'all_allies'};
  events.push({
   type: 'boss_phase',
   actorId: foe.id,
   banner: 'METAL BEAK TAKES THE HIGH LEDGE — PREPARING IRON SWOOP! (STUN TO INTERRUPT!)'
  });
 }
}

/* ---------- ENEMY AI TURN IN ATB ---------- */
function runEnemyTurn(b, enemy, events) {
 enemy.atb = 0;
 if (enemy.isBrazier) {
  b.fleckAuraActive = true;
  for (const h of livingHeroes(b)) {
   if (!h.fleckDefImmune) h.flecked = true;
  }
  events.push({
   type: 'brazier_pulse',
   actorId: enemy.id,
   banner: `${enemy.name} pulses with magnetic flecks!`
  });
  return;
 }

 // Role: Pure One Tender heals wounded ally
 if (enemy.ai === 'healer' || String(enemy.cls || '').toUpperCase() === 'TENDER') {
  const hurt = livingCombatEnemies(b)
   .filter(e => e.hp < e.maxHp)
   .sort((a, c) => (a.hp / a.maxHp) - (c.hp / c.maxHp))[0];
  if (hurt) {
   const heal = 7;
   hurt.hp = Math.min(hurt.maxHp, hurt.hp + heal);
   events.push({
    type: 'enemy_heal',
    actorId: enemy.id,
    targetId: hurt.id,
    heal,
    banner: `${enemy.name} applies Moss Poultice to ${hurt.name} (+${heal} HP)!`
   });
   return;
  }
 }

 // Role: Commander rallies nearby soldiers
 if (enemy.ai === 'commander' && nextRand(b) < 0.45) {
  for (const ally of livingCombatEnemies(b)) {
   if (ally.id !== enemy.id) {
    ally.attBuff = Math.min(3, (ally.attBuff || 0) + 1);
    ally.atb = Math.min(95, ally.atb + 15);
   }
  }
  events.push({
   type: 'enemy_buff',
   actorId: enemy.id,
   banner: `${enemy.name} barks an echelon command — enemy speed & ATT rise!`
  });
  return;
 }

 // Siege Stage 2: occasionally strike a lit Lantern-Hollow
 const litLanterns = b.lanterns.filter(l => l.lit && l.hp > 0);
 if (litLanterns.length > 0 && nextRand(b) < 0.35) {
  const ln = litLanterns[Math.floor(nextRand(b) * litLanterns.length)];
  const dmg = Math.max(2, Math.round(enemy.att * 0.65 - ln.def * 0.5));
  ln.hp = Math.max(0, ln.hp - dmg);
  if (ln.hp === 0) ln.lit = false;
  events.push({
   type: 'enemy_lantern',
   actorId: enemy.id,
   targetId: ln.id,
   dmg,
   snuffed: !ln.lit,
   banner: !ln.lit ? `${enemy.name} snuffs ${ln.name}!` : `${enemy.name} strikes ${ln.name} (-${dmg})!`
  });
  return;
 }

 // Standard enemy attack against a living hero
 const targets = livingHeroes(b);
 if (!targets.length) return;
 const target = targets[Math.floor(nextRand(b) * targets.length)];
 if (target.shieldHits > 0) {
  target.shieldHits--;
  events.push({
   type: 'enemy_attack',
   actorId: enemy.id,
   targetId: target.id,
   hit: false,
   blockedByWard: true,
   dmg: 0,
   banner: `${target.name}’s Ward turns ${enemy.name}’s blow aside!`
  });
  return;
 }

 const res = calcDamage(b, enemy, target, {power: enemy.boss ? 1.15 : 0.95});
 if (res.hit) {
  target.hp = Math.max(0, target.hp - res.dmg);
  if (target.hp === 0) {
   target.ko = true;
   target.atb = 0;
   b.anyHeroKO = true;
  }
 }
 events.push({
  type: 'enemy_attack',
  actorId: enemy.id,
  targetId: target.id,
  hit: res.hit,
  dmg: res.dmg,
  crit: res.crit,
  ko: target.ko,
  banner: res.hit ? `${enemy.name} strikes ${target.name}!` : `${target.name} evades ${enemy.name}!`
 });
}

/* ---------- CONTINUOUS ATB TICK ---------- */
export function tickAtb(b, dtMs = 100, {menuPaused = false, speedMul = 1} = {}) {
 if (!b || b.status !== 'playing') return {events: [], status: b?.status || 'idle'};
 const dtSec = Math.max(0, Math.min(0.5, (Number(dtMs) || 0) / 1000)) * Math.max(0.5, Math.min(4, Number(speedMul) || 1));
 if (dtSec <= 0) return {events: [], status: b.status};

 // Chrono Trigger WAIT mode pauses all timers while player browses Tech/Item or aims
 if (b.atbMode === 'wait' && menuPaused) {
  return {events: [], paused: true, status: b.status};
 }

 const events = [];
 b.elapsedSec += dtSec;

 // Spawn scheduled reinforcements
 if (b.pendingEnemies.length > 0) {
  const remaining = [];
  for (const pe of b.pendingEnemies) {
   if (b.elapsedSec >= pe.spawnAtSec) {
    b.enemies.push(pe.unit);
    events.push({type: 'reinforcement', actorId: pe.unit.id, banner: `${pe.unit.name} swoops into the fight!`});
   } else {
    remaining.push(pe);
   }
  }
  b.pendingEnemies = remaining;
 }

 // Advance hero ATB & status timers (authentic Chrono Trigger ~4.2-5.5s rhythm)
 for (const h of b.heroes) {
  if (h.ko || h.hp <= 0) continue;
  if (h.stunSec > 0) {
   h.stunSec = Math.max(0, h.stunSec - dtSec);
   continue;
  }
  const rate = 10.5 + (h.agi + (h.agiBuff || 0)) * 0.95;
  h.atb = Math.min(100, h.atb + rate * dtSec);
 }

 // Advance enemies (movement drift, burn DOT, telegraph swoop, ATB)
 for (const e of b.enemies) {
  if (e.ko || e.hp <= 0) continue;

  // Gentle Chrono Trigger battlefield drift (non-braziers only)
  if (!e.isBrazier && !e.ledgePhase) {
   e.driftPhase = (e.driftPhase || 0) + dtSec * (0.65 + (e.agi || 5) * 0.04);
   e.bx = Math.max(48, Math.min(88, e.homeX + Math.sin(e.driftPhase) * 6));
   e.by = Math.max(24, Math.min(78, e.homeY + Math.cos(e.driftPhase * 0.85) * 8));
  }

  // Burn DOT ticks once per 2s equivalent
  if (e.burnSec > 0) {
   const prevTick = Math.floor(e.burnSec / 2);
   e.burnSec = Math.max(0, e.burnSec - dtSec);
   const nextTick = Math.floor(e.burnSec / 2);
   if (nextTick < prevTick && e.hp > 0) {
    const bd = Math.max(1, e.burnDmg || 2);
    e.hp = Math.max(0, e.hp - bd);
    if (e.hp === 0) { e.ko = true; e.telegraph = null; }
    events.push({type: 'burn', targetId: e.id, dmg: bd, ko: e.ko, banner: `${e.name} takes ${bd} burn damage!`});
    if (e.ko) continue;
   }
  }

  if (e.stunSec > 0) {
   e.stunSec = Math.max(0, e.stunSec - dtSec);
   continue;
  }

  // Metal Beak telegraphed Ledge Swoop countdown
  if (e.telegraph) {
   e.telegraph.secLeft -= dtSec;
   if (e.telegraph.secLeft <= 0) {
    const tSpec = e.telegraph;
    e.telegraph = null;
    e.bx = e.homeX;
    e.by = e.homeY;
    const hitList = [];
    for (const h of livingHeroes(b)) {
     if (h.shieldHits > 0) {
      h.shieldHits--;
      hitList.push({targetId: h.id, dmg: 0, blockedByWard: true});
      continue;
     }
     const res = calcDamage(b, e, h, {power: tSpec.power || 1.35});
     if (res.hit) {
      h.hp = Math.max(0, h.hp - res.dmg);
      if (h.hp === 0) { h.ko = true; h.atb = 0; b.anyHeroKO = true; }
     }
     hitList.push({targetId: h.id, dmg: res.dmg, hit: res.hit, ko: h.ko});
    }
    events.push({
     type: 'enemy_aoe',
     actorId: e.id,
     banner: `${e.name} unleashes ${tSpec.name}!`,
     hits: hitList
    });
    if (checkBattleOutcome(b) !== 'playing') break;
   }
   continue;
  }

  const rate = e.isBrazier ? 9 : (9 + (e.agi || 5) * 0.9);
  e.atb = Math.min(100, e.atb + rate * dtSec);
  if (e.atb >= 100) {
   // In Ledge Phase, Metal Beak periodically climbs back to telegraph IRON SWOOP!
   if (e.ledgePhase && (e.id === 'metal_beak' || e.bossRole === 'metal_beak')) {
    e.ledgeTurns = (e.ledgeTurns || 0) + 1;
    if (e.ledgeTurns % 2 === 0) {
     e.atb = 0;
     e.bx = 82; e.by = 24;
     e.telegraph = {name: 'IRON SWOOP', secLeft: 5.8, power: 1.45, shape: 'all_allies'};
     events.push({type: 'boss_phase', actorId: e.id, banner: '⚠ Metal Beak dives to the high ledge — IRON SWOOP incoming! Stun him!'});
     continue;
    }
   }
   runEnemyTurn(b, e, events);
   if (checkBattleOutcome(b) !== 'playing') break;
  }
 }

 checkBattleOutcome(b);
 return {events, paused: false, status: b.status};
}

/* ---------- POST-BATTLE EXP, LEVEL-UPS & TRIAL GRADING ---------- */
export function awardCtBattleExp(b, baseExp = 35) {
 const gains = [];
 const applyExp = (u, amount) => {
  const prevLv = u.lv || 1;
  u.exp = (u.exp || 0) + amount;
  let lvUps = 0;
  while (u.exp >= 100 && (u.lv || 1) < 20) {
   u.exp -= 100;
   u.lv = (u.lv || 1) + 1;
   lvUps++;
   const g = u.growth || {hp: 2, mp: 1, att: 1, def: 1, agi: 1};
   if (u._origMaxHp != null) u._origMaxHp += (g.hp || 2);
   if (u._origMaxMp != null) u._origMaxMp += (g.mp || 1);
   u.maxHp = (u.maxHp || u.hp || 15) + (g.hp || 2);
   u.hp = u.maxHp;
   u.maxMp = (u.maxMp || u.mp || 6) + (g.mp || 1);
   u.mp = u.maxMp;
   u.att = (u.att || 8) + (g.att || 1);
   u.def = (u.def || 4) + (g.def || 1);
   u.agi = (u.agi || 6) + (g.agi || 1);
  }
  gains.push({id: u.id, name: u.name, exp: amount, prevLv, lv: u.lv, lvUps});
 };
 for (const h of b.heroes) applyExp(h, baseExp);
 // Bench Band members receive 75% EXP so swapping owls is always effortless
 const benchExp = Math.max(10, Math.round(baseExp * 0.75));
 for (const bh of (b.benchHeroes || [])) applyExp(bh, benchExp);
 return gains;
}

export function gradeCtTrial(b) {
 if (!b || b.status !== 'won') return null;
 if (!b.anyHeroKO && b.elapsedSec <= (b.trialTargetSec || 35)) return 'gold';
 if (b.elapsedSec <= (b.trialLimitSec || 65)) return 'silver';
 return 'bronze';
}
