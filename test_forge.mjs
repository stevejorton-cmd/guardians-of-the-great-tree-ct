import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
 chapters, ARC_BATTLES, SIEGE_BATTLES, ENCOUNTER_BATTLES, TRIAL_BATTLES, QUEST_BATTLES,
 WORLD_ZONES, ACCESSORIES, GEAR_LAYER_PREFIX, GEAR_LAYER_TINT, resolveGearLayer
} from './chapter.mjs';
import {
 MATERIALS, DROP_TABLES, FORGE_ACCESSORIES, RECIPES, FORGE_LINES
} from './forge-and-finale-v6.mjs';
import { PARLIAMENT_TRIALS } from './encounters-v6.mjs';
import {
 dropTableKeyForBattle, rollBattleDrops, applyMaterialDrops, parseTrialReward,
 awardTrialMaterialRewards, plusAccessoryId, canCraftRecipe, craftRecipe
} from './bond-and-world.mjs';
import {
 createBattle, act, reachable, predictCombat, fleckPenaltyForUnit, unit
} from './engine.mjs';

const ASSETS_DIR = path.join(process.cwd(), 'assets');
const assetExists = name => fs.existsSync(path.join(ASSETS_DIR, name));

test('S9: every battle maps to a valid DROP_TABLES key and seeded drops are stable across reloads', () => {
 const validTables = new Set(Object.keys(DROP_TABLES).filter(k => Array.isArray(DROP_TABLES[k])));
 const allIds = [
  ...chapters.map(c => 'chapter_' + c.id),
  ...Object.keys(ARC_BATTLES),
  ...Object.keys(SIEGE_BATTLES),
  ...Object.keys(ENCOUNTER_BATTLES),
  ...Object.keys(TRIAL_BATTLES),
  ...Object.keys(QUEST_BATTLES)
 ];
 for (const id of allIds) {
  const key = dropTableKeyForBattle(id);
  assert.ok(validTables.has(key), `Battle ${id} should resolve to a valid DROP_TABLES key (got ${key})`);
 }

 // Seeded stability across reloads
 const r1 = rollBattleDrops({ battleId: 'encounterRootsCrows', seed: 424242 });
 const r2 = rollBattleDrops({ battleId: 'encounterRootsCrows', seed: 424242 });
 assert.deepEqual(r1, r2, 'Identical seed and battleId must produce identical drops across reloads');

 // Different seeds produce varying outcomes across a sample
 const outcomes = new Set();
 for (let seed = 1; seed <= 40; seed++) {
  const d = rollBattleDrops({ battleId: 'siegePicket', seed });
  outcomes.add(d.map(x => `${x.id}:${x.count}`).join(','));
 }
 assert.ok(outcomes.size >= 3, `Expected drop variation across seeds, got ${outcomes.size}`);
});

test('S9: story battles drop on first win only and Parliament Trials pay once per new grade', () => {
 const flags = { materials: {}, storyDropClaimed: {}, trialRewardsClaimed: {} };
 // Find a seed that yields at least one drop for chapter_1 (st_aegolius)
 let firstDrop = [];
 let winningSeed = 1;
 for (let s = 1; s <= 50; s++) {
  const rolled = rollBattleDrops({ battleId: 'chapter_1', seed: s, storyBattle: true, storyDropClaimed: flags.storyDropClaimed });
  if (rolled.length > 0) { firstDrop = rolled; winningSeed = s; break; }
 }
 assert.ok(firstDrop.length > 0, 'Chapter 1 should produce drops on first win');
 const applied1 = applyMaterialDrops(flags, firstDrop, { storyBattleId: 'chapter_1' });
 assert.equal(applied1.length, firstDrop.length);
 assert.equal(flags.storyDropClaimed.chapter_1, true);

 // Replaying story battle after first win yields nothing
 const secondRoll = rollBattleDrops({ battleId: 'chapter_1', seed: winningSeed, storyBattle: true, storyDropClaimed: flags.storyDropClaimed });
 assert.deepEqual(secondRoll, [], 'Story battle must not drop again after first win');
 const applied2 = applyMaterialDrops(flags, firstDrop, { storyBattleId: 'chapter_1' });
 assert.deepEqual(applied2, [], 'applyMaterialDrops must reject duplicate storyBattleId');

 // Parliament Trials: pay once per new grade
 const trial = PARLIAMENT_TRIALS.trials.find(t => t.id === 'trial_one_brazier');
 assert.ok(trial);
 assert.deepEqual(parseTrialReward(trial.reward.gold), { id: 'fleck_iron', count: 2, name: MATERIALS.fleck_iron.name, icon: MATERIALS.fleck_iron.icon });

 const bronzePay = awardTrialMaterialRewards(flags, trial, 'bronze');
 assert.deepEqual(bronzePay.map(x => [x.id, x.count]), [['crow_quill', 1]]);
 const bronzeRepeat = awardTrialMaterialRewards(flags, trial, 'bronze');
 assert.deepEqual(bronzeRepeat, [], 'Repeating Bronze grade pays nothing');

 // Upgrading directly to Gold pays Silver + Gold once each (not Bronze again)
 const goldPay = awardTrialMaterialRewards(flags, trial, 'gold');
 assert.deepEqual(goldPay.map(x => [x.id, x.count]), [['fleck_iron', 3]]);
 const goldRepeat = awardTrialMaterialRewards(flags, trial, 'gold');
 assert.deepEqual(goldRepeat, [], 'Repeating Gold grade pays nothing');
});

test('S9: recipes consume exact materials, handle insufficient materials, and seed the + roll deterministically', () => {
 const recBase = RECIPES.find(r => r.id === 'r_sea_glass_anklet');
 assert.ok(recBase);
 const flags = { materials: { sea_glass: 1, pine_pitch: 1 }, ownedAccessories: [], forgeCraftCount: 0 };
 assert.equal(canCraftRecipe(flags, recBase), false);
 const failRes = craftRecipe(flags, recBase, { seed: 100 });
 assert.equal(failRes.ok, false);
 assert.equal(failRes.reason, 'missing');
 assert.equal(flags.materials.sea_glass, 1, 'Failed craft must not consume materials');

 flags.materials.sea_glass = 3;
 flags.materials.pine_pitch = 2;
 assert.equal(canCraftRecipe(flags, recBase), true);
 const okRes = craftRecipe(flags, recBase, { seed: 100 });
 assert.equal(okRes.ok, true);
 assert.equal(okRes.itemId, 'sea_glass_anklet');
 assert.equal(okRes.isPlus, false);
 assert.equal(flags.materials.sea_glass, 1, 'Should consume exactly 2 sea_glass');
 assert.equal(flags.materials.pine_pitch, 1, 'Should consume exactly 1 pine_pitch');
 assert.ok(flags.ownedAccessories.includes('sea_glass_anklet'));

 // Rare recipe seeded "+" roll: deterministic for identical (seed, rollIndex) and hits ~25%
 const recRare = RECIPES.find(r => r.rarePlus);
 assert.ok(recRare);
 const probe = seed => {
  const f = { materials: { ...recRare.needs }, ownedAccessories: [], forgeCraftCount: 0 };
  return craftRecipe(f, recRare, { seed, rollIndex: 1 });
 };
 const pA = probe(777);
 const pB = probe(777);
 assert.deepEqual(pA, pB, 'Rare "+" roll must be deterministic for same seed and rollIndex');

 let plusCount = 0;
 for (let seed = 1; seed <= 200; seed++) {
  const r = probe(seed);
  assert.equal(r.ok, true);
  if (r.isPlus) {
   plusCount++;
   assert.equal(r.itemId, plusAccessoryId(recRare.makes));
   assert.ok(ACCESSORIES[r.itemId], `${r.itemId} must exist in ACCESSORIES`);
   assert.equal(ACCESSORIES[r.itemId].name, `${FORGE_ACCESSORIES[recRare.makes].name}+`);
  }
 }
 assert.ok(plusCount >= 25 && plusCount <= 80, `Expected ~25% "+" rate out of 200 seeds, got ${plusCount}`);
});

test('S9: all four forge accessories match engine behavior and combat forecast', () => {
 // 1. Sea-Glass Anklet: +5% evade when next to '~' (and 0% away from '~')
 const mkWaterBattle = (heroX, heroY, waterEvade) => createBattle({
  map: [
   '.......',
   '..~....',
   '.......',
   '.......'
  ],
  seed: 101,
  heroes: [{ id: 'soren', name: 'Soren', x: heroX, y: heroY, hp: 30, att: 12, def: 6, agi: 10, mov: 5, waterEvade }],
  enemies: [{ id: 'crow1', name: 'Crow', x: heroX + 1, y: heroY, hp: 20, att: 10, def: 4, agi: 10, mov: 4 }]
 });
 const sNextNoGear = mkWaterBattle(3, 1, 0);
 const sNextGear = mkWaterBattle(3, 1, ACCESSORIES.sea_glass_anklet.waterEvade);
 const sAwayGear = mkWaterBattle(5, 3, ACCESSORIES.sea_glass_anklet.waterEvade);
 const fcNoGear = predictCombat(sNextNoGear, unit(sNextNoGear, 'crow1'), unit(sNextNoGear, 'soren'));
 const fcGear = predictCombat(sNextGear, unit(sNextGear, 'crow1'), unit(sNextGear, 'soren'));
 const fcAway = predictCombat(sAwayGear, unit(sAwayGear, 'crow1'), unit(sAwayGear, 'soren'));
 assert.equal(fcGear.waterEvadeBonus, 5);
 assert.equal(fcAway.waterEvadeBonus, 0);
 assert.ok(Math.abs((fcNoGear.hit - fcGear.hit) - 0.05) < 1e-6, `Expected -5% enemy hit next to water (${fcNoGear.hit} vs ${fcGear.hit})`);
 assert.ok(Math.abs(fcNoGear.hit - fcAway.hit) < 1e-6, 'Away from water should not apply waterEvade');

 // 2. Fleck-Iron Spurs: immune to the fleck -2 DEF penalty (both forecast and actual strike)
 const mkFleckBattle = (fleckDefImmune) => createBattle({
  map: ['.......', '.......', '.......'],
  seed: 202,
  fixed: true,
  fleckSources: [{ id: 'b1', x: 2, y: 1, radius: 2, active: true }],
  heroes: [{ id: 'soren', name: 'Soren', x: 3, y: 1, hp: 30, att: 12, def: 6, agi: 12, mov: 5, flecked: true, fleckDefImmune }],
  enemies: [{ id: 'p1', name: 'Pure One', x: 4, y: 1, hp: 25, att: 12, def: 4, agi: 5, mov: 4, hunting: true }]
 });
 const sVuln = mkFleckBattle(false);
 const sImm = mkFleckBattle(true);
 assert.equal(fleckPenaltyForUnit(sVuln, unit(sVuln, 'soren')).defPenalty, 2);
 assert.equal(fleckPenaltyForUnit(sImm, unit(sImm, 'soren')).defPenalty, 0);
 const fcVuln = predictCombat(sVuln, unit(sVuln, 'p1'), unit(sVuln, 'soren'));
 const fcImm = predictCombat(sImm, unit(sImm, 'p1'), unit(sImm, 'soren'));
 assert.equal(fcVuln.defPenalty, 2);
 assert.equal(fcImm.defPenalty, 0);
 assert.equal(fcImm.fleckDefImmune, true);
 assert.equal(fcVuln.minDamage - fcImm.minDamage, 2, 'Fleck-Iron Spurs should prevent 2 damage from fleck DEF penalty');
 // Verify actual enemy strike matches forecast exactly under fixed:true
 const nextVuln = act(sVuln, { command: 'stay', x: 3, y: 1 });
 const nextImm = act(sImm, { command: 'stay', x: 3, y: 1 });
 const dmgVuln = 30 - unit(nextVuln, 'soren').hp;
 const dmgImm = 30 - unit(nextImm, 'soren').hp;
 assert.equal(dmgVuln, fcVuln.minDamage, 'Actual damage without Fleck-Iron Spurs matches forecast');
 assert.equal(dmgImm, fcImm.minDamage, 'Actual damage with Fleck-Iron Spurs matches forecast');

 // 3. Pitch-Bound Grips: windproof prevents end-of-round wind push
 const mkWindBattle = (windproof) => createBattle({
  map: ['.......', '..>....', '.......'],
  seed: 303,
  flightRules: true,
  heroes: [{ id: 'soren', name: 'Soren', x: 2, y: 1, hp: 30, att: 12, def: 6, agi: 10, mov: 5, windproof }],
  enemies: [{ id: 'e1', name: 'Crow', x: 6, y: 1, hp: 20, att: 8, def: 3, agi: 1, mov: 0 }]
 });
 const sPushed = act(mkWindBattle(false), { command: 'stay', x: 2, y: 1 });
 assert.equal(unit(sPushed, 'soren').x, 3, 'Without windproof, east wind tile pushes owl east');

 const sAnchored = act(mkWindBattle(true), { command: 'stay', x: 2, y: 1 });
 assert.equal(unit(sAnchored, 'soren').x, 2, 'With Pitch-Bound Grips (windproof), owl is not pushed by wind');

 // 4. Silver-Feather Charm: +1 MOV expands reachable tiles
 const mkMovBattle = (mov) => createBattle({
  map: ['.........', '.........', '.........', '.........', '.........'],
  seed: 404,
  heroes: [{ id: 'soren', name: 'Soren', x: 4, y: 2, hp: 25, att: 10, def: 5, agi: 10, mov }],
  enemies: [{ id: 'e1', name: 'Crow', x: 8, y: 4, hp: 20, att: 8, def: 3, agi: 5, mov: 4 }]
 });
 const rBase = reachable(mkMovBattle(2), unit(mkMovBattle(2), 'soren'));
 const rCharm = reachable(mkMovBattle(2 + ACCESSORIES.silver_feather_charm.mov), unit(mkMovBattle(2 + ACCESSORIES.silver_feather_charm.mov), 'soren'));
 const hasTile = (list, x, y) => list.some(t => (Array.isArray(t) ? (t[0] === x && t[1] === y) : (t.x === x && t.y === y)));
 assert.ok(rCharm.length > rBase.length, `Silver-Feather Charm (+1 MOV) should increase reachable tiles (${rBase.length} -> ${rCharm.length})`);
 assert.equal(hasTile(rBase, 1, 2), false);
 assert.equal(hasTile(rCharm, 1, 2), true);
});

test('S9: 6 explore pickups, all 8 material icons, 4 forge icons, and painted gear layers exist on disk', () => {
 for (const mat of Object.values(MATERIALS)) {
  assert.ok(assetExists(mat.icon), `Missing material icon: ${mat.icon}`);
 }
 for (const acc of Object.values(FORGE_ACCESSORIES)) {
  assert.ok(assetExists(acc.icon), `Missing forge accessory icon: ${acc.icon}`);
  assert.ok(ACCESSORIES[acc.id], `${acc.id} must be in ACCESSORIES`);
  assert.ok(ACCESSORIES[acc.id + '_plus'], `${acc.id}_plus must be in ACCESSORIES`);
  assert.ok(GEAR_LAYER_PREFIX[acc.id], `${acc.id} must have a GEAR_LAYER_PREFIX`);
  assert.ok(GEAR_LAYER_TINT[acc.id], `${acc.id} must have a GEAR_LAYER_TINT`);
  for (const angle of ['grip-claws-side-right.webp', 'grip-claws-front.webp', 'grip-claws-rear.webp', 'grip-claws-combat-underside.webp']) {
   const resolved = resolveGearLayer(acc.id, angle, assetExists);
   assert.ok(resolved, `Expected painted gear layer for ${acc.id} (${angle})`);
  }
 }
 // Verify <= 6 explore material pickups, at most one per zone, all on open walkable tiles
 const pickups = [];
 const zonesWithPickup = new Set();
 for (const [zk, z] of Object.entries(WORLD_ZONES)) {
  for (const p of (z.exploreProps || [])) {
   if (!p.materialLoot) continue;
   pickups.push({ zk, p });
   assert.equal(zonesWithPickup.has(zk), false, `Zone ${zk} should have at most 1 material pickup`);
   zonesWithPickup.add(zk);
   assert.ok(MATERIALS[p.materialLoot], `Unknown materialLoot ${p.materialLoot}`);
   const ch = z.exploration?.[p.y]?.[p.x];
   assert.equal(ch, '.', `Material pickup ${p.id} in ${zk} at (${p.x},${p.y}) must sit on open tile '.' (got ${ch})`);
  }
 }
 assert.equal(pickups.length, 6, `Expected 6 one-time material pickups across explore zones, found ${pickups.length}`);
 assert.ok(FORGE_LINES.open && FORGE_LINES.craft && FORGE_LINES.plus && FORGE_LINES.missing && FORGE_LINES.firstMaterial);
});
