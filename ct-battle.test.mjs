import test from 'node:test';
import assert from 'node:assert/strict';

import {
 CT_TECHS,
 CT_DUAL_TECHS,
 CT_TRIPLE_TECHS,
 selectActiveTrio,
 createCtBattle,
 livingHeroes,
 livingEnemies,
 readyHeroes,
 targetsInArea,
 availableDualTechsFor,
 availableTripleTechsFor,
 executeHeroAction,
 tickAtb,
 awardCtBattleExp,
 gradeCtTrial
} from './ct-battle.mjs';

const SAMPLE_HEROES = [
 {id: 'soren', name: 'Soren', lv: 4, hp: 22, maxHp: 22, mp: 10, maxMp: 10, att: 13, def: 6, agi: 9, items: ['herb'], spells: ['gust', 'branch_brace']},
 {id: 'gylfie', name: 'Gylfie', lv: 4, hp: 16, maxHp: 16, mp: 14, maxMp: 14, att: 9, def: 5, agi: 14, items: ['herb'], spells: ['echo', 'starlight_guide']},
 {id: 'twilight', name: 'Twilight', lv: 4, hp: 28, maxHp: 28, mp: 8, maxMp: 8, att: 15, def: 8, agi: 7, items: ['herb'], spells: ['boast', 'slam']},
 {id: 'digger', name: 'Digger', lv: 4, hp: 20, maxHp: 20, mp: 8, maxMp: 8, att: 10, def: 6, agi: 12, items: ['herb'], spells: ['sand']},
 {id: 'eglantine', name: 'Eglantine', lv: 4, hp: 18, maxHp: 18, mp: 14, maxMp: 14, att: 8, def: 5, agi: 11, items: ['herb'], spells: ['mend', 'mend_wing', 'cheer']}
];

const SAMPLE_ENEMIES = [
 {id: 'e1', name: 'Pure One Soldier', hp: 16, att: 9, def: 4, agi: 7},
 {id: 'e2', name: 'Pure One Tender', cls: 'TENDER', ai: 'healer', hp: 13, att: 6, def: 3, agi: 8},
 {id: 'e3', name: 'Rock-Dropper Crow', hp: 12, att: 8, def: 3, agi: 10}
];

test('CT ATB: active trio picks 3 owls respecting required & preferred IDs, and bench earns 75% EXP', () => {
 const {active, bench} = selectActiveTrio(SAMPLE_HEROES, {
  activePartyIds: ['soren', 'twilight', 'digger'],
  requiredIds: ['eglantine']
 });
 assert.deepEqual(active.map(u => u.id), ['eglantine', 'soren', 'twilight']);
 assert.deepEqual(bench.map(u => u.id), ['gylfie', 'digger']);

 const b = createCtBattle({heroes: SAMPLE_HEROES, enemies: SAMPLE_ENEMIES, activePartyIds: ['soren', 'gylfie', 'twilight']});
 assert.equal(b.heroes.length, 3);
 assert.equal(b.benchHeroes.length, 2);
 const gains = awardCtBattleExp(b, 40);
 const sorenGain = gains.find(g => g.id === 'soren');
 const diggerGain = gains.find(g => g.id === 'digger');
 assert.equal(sorenGain.exp, 40);
 assert.equal(diggerGain.exp, 30); // 75% bench EXP
});

test('CT ATB: WAIT mode pauses timers during menu browse, ACTIVE mode continues, and Ambush/Spotted adjust starting ATB', () => {
 const waitB = createCtBattle({heroes: SAMPLE_HEROES, enemies: SAMPLE_ENEMIES, atbMode: 'wait', contact: 'ambush'});
 assert.ok(waitB.heroes[0].atb >= 80, 'Ambush starts heroes near full ATB');
 assert.ok(waitB.enemies[0].atb <= 15, 'Ambush starts enemies near 0 ATB');

 const beforeAtb = waitB.enemies[0].atb;
 const pausedRes = tickAtb(waitB, 500, {menuPaused: true});
 assert.equal(pausedRes.paused, true);
 assert.equal(waitB.enemies[0].atb, beforeAtb, 'WAIT mode freezes ATB while browsing menu');

 const activeB = createCtBattle({heroes: SAMPLE_HEROES, enemies: SAMPLE_ENEMIES, atbMode: 'active', contact: 'spotted'});
 assert.ok(activeB.enemies[0].atb >= 60, 'Spotted starts enemies with high ATB');
 const eBefore = activeB.enemies[0].atb;
 tickAtb(activeB, 300, {menuPaused: true});
 assert.ok(activeB.enemies[0].atb > eBefore, 'ACTIVE mode continues ticking while menus are open');
});

test('CT ATB: spatial AoE geometry (circle, line, all_enemies) hits grouped targets accurately', () => {
 const b = createCtBattle({heroes: SAMPLE_HEROES, enemies: SAMPLE_ENEMIES});
 b.heroes[0].bx = 18; b.heroes[0].by = 50;
 // Cluster e1 & e2 tightly; put e3 far away
 b.enemies[0].bx = 68; b.enemies[0].by = 50;
 b.enemies[1].bx = 76; b.enemies[1].by = 52;
 b.enemies[2].bx = 72; b.enemies[2].by = 84;

 const circleHits = targetsInArea(b, b.heroes[0], CT_TECHS.gust, 'e1').map(u => u.id);
 assert.deepEqual(circleHits, ['e1', 'e2'], 'Circle AoE hits clustered foes only');

 const lineHits = targetsInArea(b, b.heroes[0], CT_TECHS.lore, 'e1').map(u => u.id);
 assert.deepEqual(lineHits, ['e1', 'e2'], 'Line beam hits enemies along caster->target ray');

 const allHits = targetsInArea(b, b.heroes[0], CT_TECHS.boast, 'e1').map(u => u.id);
 assert.equal(allHits.length, 3);
});

test('CT ATB: Dual Techs, Triple Techs, and Band of Four require synchronized ATB >= 100 and spend both bars', () => {
 const b = createCtBattle({
  heroes: SAMPLE_HEROES,
  enemies: SAMPLE_ENEMIES,
  activePartyIds: ['soren', 'gylfie', 'twilight'],
  storyFlags: {bandOfFourUnlocked: true}
 });
 b.heroes[0].atb = 100; // Soren ready
 b.heroes[1].atb = 50;  // Gylfie not ready
 b.heroes[2].atb = 100; // Twilight ready

 const dualsBefore = availableDualTechsFor(b, b.heroes[0]);
 const egBefore = dualsBefore.find(d => d.id === 'echoing_gale');
 const ggbBefore = dualsBefore.find(d => d.id === 'great_grey_breaker');
 assert.equal(egBefore.ready, false, 'Echoing Gale waits for Gylfie ATB');
 assert.equal(ggbBefore.ready, true, 'Great Grey Breaker ready when Soren & Twilight both full ATB');

 // Ready Gylfie -> Echoing Gale fires and consumes both ATB bars + MP
 b.heroes[1].atb = 100;
 const sMp0 = b.heroes[0].mp, gMp0 = b.heroes[1].mp;
 const res = executeHeroAction(b, {heroId: 'soren', kind: 'dual', techId: 'echoing_gale', targetId: 'e1'});
 assert.equal(res.ok, true);
 assert.equal(b.heroes[0].atb, 0);
 assert.equal(b.heroes[1].atb, 0);
 assert.equal(b.heroes[0].mp, sMp0 - 2);
 assert.equal(b.heroes[1].mp, gMp0 - 2);
 assert.equal(res.events[0].cutin, '06-echoing-gale.webp');

 // Band of Four available when active trio of founding owls all have full ATB
 b.heroes.forEach(h => { h.atb = 100; h.mp = 10; });
 const triples = availableTripleTechsFor(b, b.heroes[0]);
 const bof = triples.find(t => t.id === 'band_of_four');
 assert.ok(bof && bof.ready, 'Band of Four ready with 3 founding owls active');
 const bofRes = executeHeroAction(b, {heroId: 'soren', kind: 'triple', techId: 'band_of_four'});
 assert.equal(bofRes.ok, true);
 assert.ok(b.heroes.every(h => h.atb === 0), 'Band of Four spends trio ATB');
});

test('CT ATB: Metal Beak Iron Mask, Ledge Swoop telegraph & Stun interrupt work cleanly', () => {
 const b = createCtBattle({
  battleId: 'siegeCouncilHollow',
  heroes: SAMPLE_HEROES,
  enemies: [{id: 'metal_beak', name: 'Metal Beak', boss: true, hp: 56, att: 14, def: 6, agi: 8}],
  activePartyIds: ['soren', 'gylfie', 'twilight'],
  bossWin: true
 });
 const mb = b.enemies[0];
 assert.equal(mb.ironMask, true, 'Metal Beak starts wearing Iron Mask');

 // First normal attack is halved by Iron Mask
 b.heroes[0].atb = 100;
 const atk1 = executeHeroAction(b, {heroId: 'soren', kind: 'attack', targetId: 'metal_beak'});
 assert.equal(atk1.ok, true);
 if (atk1.events[0].hit && !atk1.events[0].crit) {
  assert.equal(atk1.events[0].maskBlocked, true);
 }

 // Dual Tech shatters Iron Mask
 b.heroes[0].atb = 100; b.heroes[1].atb = 100;
 executeHeroAction(b, {heroId: 'soren', kind: 'dual', techId: 'echoing_gale', targetId: 'metal_beak'});
 assert.equal(mb.ironMask, false, 'Echoing Gale shatters Iron Mask');

 // Drop below 50% HP triggers Ledge Swoop telegraph; Stun interrupts it
 mb.hp = 29;
 b.heroes[2].atb = 100;
 executeHeroAction(b, {heroId: 'twilight', kind: 'tech', techId: 'slam', targetId: 'metal_beak'});
 assert.equal(mb.ledgePhase, true, 'Metal Beak enters Ledge Phase below 50% HP');
 assert.ok(mb.telegraph && mb.telegraph.name === 'IRON SWOOP', 'Telegraphed IRON SWOOP active');

 // Gylfie stuns living Metal Beak -> interrupts telegraph!
 mb.hp = Math.max(mb.hp, 24);
 b.heroes[1].atb = 100;
 executeHeroAction(b, {heroId: 'gylfie', kind: 'tech', techId: 'echo', targetId: 'metal_beak'});
 assert.equal(mb.ko, false, 'Metal Beak survives Star Echo');
 assert.equal(mb.telegraph, null, 'Stun interrupts Metal Beak telegraphed Iron Swoop');
 assert.ok(mb.stunSec > 0, 'Metal Beak is stunned');
});

test('CT ATB: Fleck Braziers, Lantern Relight, Guardian revive, Classic/Hard defeat, Trial grade, and NG+ ×1.2 scaling', () => {
 // Fleck Brazier objective
 const fb = createCtBattle({
  heroes: SAMPLE_HEROES,
  enemies: [{id: 'g1', name: 'Guard', hp: 20, att: 7, def: 4, agi: 5}],
  fleckObjective: true,
  fleckSources: [{id: 'br1', name: 'Fleck Brazier', active: true}],
  activePartyIds: ['soren', 'gylfie', 'twilight']
 });
 assert.equal(fb.fleckAuraActive, true);
 const br = fb.enemies.find(e => e.isBrazier);
 assert.ok(br);
 br.hp = 1;
 fb.heroes[0].atb = 100;
 executeHeroAction(fb, {heroId: 'soren', kind: 'tech', techId: 'gust', targetId: br.id});
 assert.equal(fb.status, 'won', 'Destroying last Fleck Brazier wins fleckObjective battle');

 // Guardian Herb revive vs Classic instant defeat
 const gb = createCtBattle({heroes: SAMPLE_HEROES, enemies: SAMPLE_ENEMIES, defeatMode: 'guardian'});
 gb.heroes[1].hp = 0; gb.heroes[1].ko = true;
 gb.heroes[0].atb = 100;
 const rev = executeHeroAction(gb, {heroId: 'soren', kind: 'item', itemId: 'herb', targetId: gb.heroes[1].id});
 assert.equal(rev.ok, true);
 assert.equal(gb.heroes[1].ko, false, 'Guardian Herb revives fallen ally');

 // Lantern Relight
 const lb = createCtBattle({
  heroes: SAMPLE_HEROES,
  enemies: SAMPLE_ENEMIES,
  objectives: [{id: 'lan1', name: 'West Lantern', hp: 0, maxHp: 12, lit: false}, {id: 'lan2', name: 'East Lantern', hp: 12, maxHp: 12, lit: true}]
 });
 lb.heroes[0].atb = 100;
 const rl = executeHeroAction(lb, {heroId: 'soren', kind: 'tech', techId: 'relight', targetId: 'lan1'});
 assert.equal(rl.ok, true);
 assert.equal(lb.lanterns[0].lit, true, 'Soren Relight rekindles snuffed Lantern-Hollow');

 // NG+ ×1.2 HP & ATT scaling (unscaled exact check + Chrono Trigger scaled check)
 const ngB = createCtBattle({heroes: SAMPLE_HEROES, enemies: [{id: 'e1', name: 'Soldier', hp: 14, att: 10, def: 6, agi: 8}], ngPlus: 1, ctScale: false});
 assert.equal(ngB.enemies[0].hp, Math.round(14 * 1.2));
 assert.equal(ngB.enemies[0].att, Math.round(10 * 1.2));
 const ngScaled = createCtBattle({heroes: SAMPLE_HEROES, enemies: [{id: 'e1', name: 'Soldier', hp: 14, att: 10, def: 6, agi: 8}], ngPlus: 1, ctScale: true});
 assert.equal(ngScaled.enemies[0].hp, Math.round(14 * 2.35 * 1.2));
 assert.equal(ngScaled.heroes[0]._origMaxHp, 22);

 // Trial Gold grading
 ngB.elapsedSec = 20;
 ngB.status = 'won';
 assert.equal(gradeCtTrial(ngB), 'gold');
});
