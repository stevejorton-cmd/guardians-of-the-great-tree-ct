import test from 'node:test';
import assert from 'node:assert/strict';

import {NG_PLUS} from './forge-and-finale-v6.mjs';
import {PROMOTIONS} from './promotions-v6.mjs';
import {createBattle} from './engine.mjs';
import {chapter, chapters} from './chapter.mjs';
import {
 NG_PLUS_SLOT_SUFFIX,
 ngPlusSlotKey,
 buildNewGamePlusState,
 scaleEnemyStatsForNgPlus,
 takeNgPlusCallback,
 injectNgPlusCallback,
 previousPromotionLabel,
 startNewGamePlusInStorage,
 BESTIARY_ENTRIES
} from './bond-and-world.mjs';

function makeFinishedSave({ngPlus = 0, defeatMode = 'hard'} = {}) {
 return {
  kind: 'explore',
  chapterIndex: 2,
  inPrologue: false,
  inCamp: false,
  currentZoneKey: 'chapter3',
  xp: {x: 7, y: 5},
  gf: {x: 6, y: 5},
  carriedHeroes: [
   {id: 'soren', name: 'Soren', lv: 8, hp: 32, maxHp: 32, att: 21, def: 11, agi: 12, mov: 5}
  ],
  bonusHerbs: 3,
  bonusAtt: 2,
  talkMemory: ['ezylryb', 'bubo'],
  openedProps: ['tyto-mat-1'],
  vanishedNpcs: ['crow_1'],
  storyFlags: {
   defeatMode,
   ngPlus,
   tytoOpeningSeen: true,
   fallResolved: true,
   flightUnlocked: true,
   escapeComplete: true,
   greatTreeReached: true,
   epilogueSeen: true,
   siegeComplete: true,
   ch6Started: true,
   ch6Stage: 4,
   unlockedFolios: ['folio_1', 'folio_2', 'folio_13'],
   unreadFolios: ['folio_13'],
   bestiarySeen: {pure_one_soldier: true, metal_beak: true},
   bondRanks: {soren_gylfie: 'A', twilight_digger: 'B', otulissa_primrose: 'A'},
   bondProgress: {soren_gylfie: 6, twilight_digger: 3},
   bondScenesSeen: {'soren_gylfie:B': true, 'soren_gylfie:A': true},
   materials: {kielian_ore: 3, silver_feather: 1, sea_glass: 4},
   trialGrades: {trial_one_brazier: 'gold', trial_thermal: 'silver'},
   promotions: {soren: 'collier_forge', gylfie: 'celestial_star'},
   previousPromotions: {digger: 'earth_warden'},
   ownedAccessories: ['grip_claws', 'silver_feather_charm_plus'],
   equippedAccessories: {soren: 'grip_claws'},
   chawDrills: {soren: 'collier'},
   personalQuests: {soren: 'done', gylfie: 'done', otulissa: 'done'},
   secretItems: {noctus_feather: true, saguaro_thorn: true},
   encountersCleared: ['encounterRootsCrows', 'encounterOasisRaid'],
   storyDropClaimed: {chapter_1: true, siegeCouncilHollow: true},
   trialRewardsClaimed: {'trial_one_brazier:gold': true},
   forgeCraftCount: 4,
   chronicle: ['The Siege is won.']
  }
 };
}

test('S12b: NG+ carries NG_PLUS.carries, resets NG_PLUS.resets, increments ngPlus, and remembers promotion knowledge', () => {
 const finished = makeFinishedSave({ngPlus: 0, defeatMode: 'hard'});
 const ng1 = buildNewGamePlusState(finished, {defaultFlags: {tytoOpeningSeen: false, fallResolved: false}});
 const f = ng1.storyFlags;

 // Increments ngPlus & preserves previous defeatMode by default
 assert.equal(f.ngPlus, 1);
 assert.equal(ng1.previousDefeatMode, 'hard');
 assert.equal(f.defeatMode, 'hard');

 // Carries everything in NG_PLUS.carries
 assert.deepEqual(f.unlockedFolios, ['folio_1', 'folio_2', 'folio_13']);
 assert.deepEqual(f.bestiarySeen, {pure_one_soldier: true, metal_beak: true});
 assert.deepEqual(f.bondRanks, {soren_gylfie: 'A', twilight_digger: 'B', otulissa_primrose: 'A'});
 assert.deepEqual(f.bondProgress, {soren_gylfie: 6, twilight_digger: 3});
 assert.deepEqual(f.materials, {kielian_ore: 3, silver_feather: 1, sea_glass: 4});
 assert.deepEqual(f.trialGrades, {trial_one_brazier: 'gold', trial_thermal: 'silver'});
 assert.deepEqual(f.previousPromotions, {
  digger: 'earth_warden',
  soren: 'collier_forge',
  gylfie: 'celestial_star'
 });

 // Promotion preview shows "Last time: <class>"
 const sorenPrev = previousPromotionLabel(f, 'soren', PROMOTIONS);
 const gylfiePrev = previousPromotionLabel(f, 'gylfie', PROMOTIONS);
 assert.ok(sorenPrev && sorenPrev.startsWith('Last time: '), `expected Last time label, got ${sorenPrev}`);
 assert.ok(gylfiePrev && gylfiePrev.startsWith('Last time: '), `expected Last time label, got ${gylfiePrev}`);
 assert.equal(previousPromotionLabel(f, 'twilight', PROMOTIONS), null);

 // Resets everything in NG_PLUS.resets
 assert.equal(ng1.carriedHeroes, null);
 assert.equal(ng1.bonusAtt, 0);
 assert.equal(ng1.bonusHerbs, 0);
 assert.deepEqual(ng1.talkMemory, []);
 assert.deepEqual(ng1.openedProps, []);
 assert.deepEqual(ng1.vanishedNpcs, []);
 assert.deepEqual(f.ownedAccessories, []);
 assert.deepEqual(f.equippedAccessories, {});
 assert.deepEqual(f.promotions, {});
 assert.deepEqual(f.personalQuests, {});
 assert.deepEqual(f.secretItems, {});
 assert.deepEqual(f.encountersCleared, []);
 assert.equal(f.epilogueSeen, false);
 assert.equal(f.siegeComplete, false);
 assert.equal(f.tytoOpeningSeen, false);
 assert.equal(f.fallResolved, false);
 assert.deepEqual(f.chronicle, []);

 // Choosing a different defeat mode at NG+ start overrides the preselected previous choice
 const ng2 = buildNewGamePlusState(makeFinishedSave({ngPlus: 1, defeatMode: 'hard'}), {defeatMode: 'guardian'});
 assert.equal(ng2.storyFlags.ngPlus, 2);
 assert.equal(ng2.previousDefeatMode, 'hard');
 assert.equal(ng2.storyFlags.defeatMode, 'guardian');
});

test('S12b: NG+ scales enemy HP & ATT by ×1.2 (rounded) at battle creation and in Bestiary, with full parity at ngPlus=0', () => {
 const baseCfg = structuredClone(chapters[1].battle);
 const normal = createBattle({...baseCfg, seed: 424242});
 const zeroNg = createBattle({...baseCfg, seed: 424242, ngPlus: 0});
 assert.deepEqual(normal.units, zeroNg.units, 'ngPlus:0 must keep bit-for-bit parity with normal battles');

 const ngBattle = createBattle({...baseCfg, seed: 424242, ngPlus: 1});
 assert.equal(ngBattle.ngPlus, 1);

 // Heroes stay unscaled
 for (const h0 of normal.units.filter(u => u.side === 'hero')) {
  const hNg = ngBattle.units.find(u => u.id === h0.id);
  assert.equal(hNg.hp, h0.hp);
  assert.equal(hNg.maxHp, h0.maxHp);
  assert.equal(hNg.att, h0.att);
 }

 // Enemies get ×1.2 HP and ATT (rounded), DEF/AGI/MOV untouched
 for (const e0 of normal.units.filter(u => u.side === 'enemy')) {
  const eNg = ngBattle.units.find(u => u.id === e0.id);
  assert.equal(eNg.hp, Math.round(e0.hp * 1.2), `${e0.id} HP ×1.2`);
  assert.equal(eNg.maxHp, Math.round(e0.maxHp * 1.2), `${e0.id} maxHp ×1.2`);
  assert.equal(eNg.att, Math.round(e0.att * 1.2), `${e0.id} ATT ×1.2`);
  assert.equal(eNg.def, e0.def);
  assert.equal(eNg.agi, e0.agi);
 }

 // Enemy reinforcements also scale
 const withReinf = createBattle({
  map: chapter.battle.map,
  heroes: [{id: 'soren', name: 'Soren', x: 1, y: 4, hp: 15, att: 9, def: 4, agi: 6, mov: 5}],
  enemies: [{id: 'g1', name: 'Guard', x: 8, y: 4, hp: 10, att: 7, def: 3, agi: 5, mov: 3}],
  enemyReinforcements: [{id: 'g2', name: 'Reinforcement', x: 10, y: 4, hp: 13, att: 8, def: 4, agi: 5, mov: 3, joinRound: 2}],
  ngPlus: 1
 });
 assert.equal(withReinf.pendingEnemies[0].hp, Math.round(13 * 1.2));
 assert.equal(withReinf.pendingEnemies[0].att, Math.round(8 * 1.2));

 // Bestiary enemy stats scale identically for NG+
 const soldier = BESTIARY_ENTRIES.pure_one_soldier;
 const scaled = scaleEnemyStatsForNgPlus(soldier.stats, 1);
 assert.equal(scaled.hp, Math.round(soldier.stats.hp * 1.2));
 assert.equal(scaled.att, Math.round(soldier.stats.att * 1.2));
 assert.equal(scaled.def, soldier.stats.def);
});

test('S12b: all 7 NG_PLUS.callbacks fire once each in NG+, never on normal runs, and insert cleanly after anchor lines', () => {
 assert.equal(NG_PLUS.callbacks.length, 7);

 // Normal run (ngPlus = 0): zero callbacks fire
 const normalFlags = {ngPlus: 0, ngPlusCallbacksSeen: {}};
 for (let i = 0; i < NG_PLUS.callbacks.length; i++) {
  assert.equal(takeNgPlusCallback(normalFlags, i), null, `callback ${i} must not fire on normal run`);
 }

 // NG+ run (ngPlus = 1): each callback fires once verbatim, then never again
 const ngFlags = {ngPlus: 1, ngPlusCallbacksSeen: {}};
 for (let i = 0; i < NG_PLUS.callbacks.length; i++) {
  const expected = NG_PLUS.callbacks[i];
  const sampleScene = [
   {speaker: 'soren', line: 'Anchor before'},
   {speaker: 'gylfie', line: 'Anchor after'}
  ];
  const injected = injectNgPlusCallback(sampleScene, ngFlags, i, l => l.line === 'Anchor before');
  assert.equal(sampleScene.length, 2, 'original scene array must not be mutated');
  assert.equal(injected.length, 3);
  assert.equal(injected[1].speaker, expected.speaker);
  assert.equal(injected[1].line, expected.line);
  if (expected.mood) assert.equal(injected[1].mood, expected.mood);

  // Second attempt returns null / leaves scene untouched
  assert.equal(takeNgPlusCallback(ngFlags, i), null, `callback ${i} must fire only once`);
  const secondInject = injectNgPlusCallback(sampleScene, ngFlags, i, l => l.line === 'Anchor before');
  assert.equal(secondInject.length, 2);
 }
});

test('S12b: starting New Game+ writes to a separate slot and leaves the finished save 100% untouched', () => {
 const store = new Map();
 const mockStorage = {
  getItem: k => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => { store.set(k, String(v)); },
  removeItem: k => { store.delete(k); }
 };

 const baseKey = 'great-tree-escape-v5';
 const ngKey = ngPlusSlotKey(baseKey);
 assert.equal(ngKey, `${baseKey}${NG_PLUS_SLOT_SUFFIX}`);

 // Refuses NG+ before epilogueSeen
 const unfinished = makeFinishedSave();
 unfinished.storyFlags.epilogueSeen = false;
 mockStorage.setItem(baseKey, JSON.stringify(unfinished));
 assert.equal(startNewGamePlusInStorage(mockStorage, baseKey).ok, false);

 // With epilogueSeen: true, NG+ writes to separate slot and never touches baseKey
 const finished = makeFinishedSave({ngPlus: 0, defeatMode: 'guardian'});
 const finishedJson = JSON.stringify(finished);
 mockStorage.setItem(baseKey, finishedJson);

 const res = startNewGamePlusInStorage(mockStorage, baseKey, {defaultFlags: {epilogueSeen: false}});
 assert.equal(res.ok, true);
 assert.equal(res.ngPlusKey, ngKey);

 // Finished save in baseKey is byte-for-byte untouched!
 assert.equal(mockStorage.getItem(baseKey), finishedJson, 'finished save must stay byte-for-byte untouched');

 // Separate NG+ slot holds the new NG+ run with carries + resets
 const savedNg = JSON.parse(mockStorage.getItem(ngKey));
 assert.equal(savedNg.storyFlags.ngPlus, 1);
 assert.equal(savedNg.storyFlags.epilogueSeen, false);
 assert.deepEqual(savedNg.storyFlags.unlockedFolios, finished.storyFlags.unlockedFolios);
 assert.deepEqual(savedNg.storyFlags.materials, finished.storyFlags.materials);
 assert.deepEqual(savedNg.storyFlags.trialGrades, finished.storyFlags.trialGrades);
 assert.deepEqual(savedNg.storyFlags.ownedAccessories, []);
 assert.deepEqual(savedNg.storyFlags.encountersCleared, []);
 assert.equal(savedNg.carriedHeroes, null);
});
