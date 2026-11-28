import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
 chapters,
 castOf,
 ARC_BATTLES,
 QUEST_BATTLES,
 TRIAL_BATTLES,
 WORLD_ZONES
} from './chapter.mjs';
import {QUEST_ORDER,QUESTS} from './quests-v6.mjs';
import {
 getPersonalQuestState,
 isOtulissaQuestMissed,
 canOfferPersonalQuest,
 offerPersonalQuest,
 activatePersonalQuest,
 markPersonalQuestMissed,
 completePersonalQuest,
 listPersonalQuestObjectives
} from './bond-and-world.mjs';
import {buildEpilogueChronicle} from './act3-scenes.mjs';
import {
 createBattle,
 act,
 activeUnit,
 reachable,
 commandsAt,
 carryRoutes,
 carryDropTiles,
 canStop,
 traversable
} from './engine.mjs';

const ASSETS_DIR = path.resolve('assets');

test('S8 · personal quest state machine, rewards, objectives list, and epilogue chronicle gating', () => {
 const flags = {act2EzylrybRescued: false, ch6Started: false, twilightQuestComplete: true, personalQuests: {}, secretItems: {}};
 // Locked before Act II rescue
 assert.equal(canOfferPersonalQuest(flags, 'digger', QUESTS), false);
 assert.equal(canOfferPersonalQuest(flags, 'gylfie', QUESTS), false);

 flags.act2EzylrybRescued = true;
 for (const owl of QUEST_ORDER) {
  assert.equal(canOfferPersonalQuest(flags, owl, QUESTS), true, `${owl} offerable after Act II rescue`);
 }

 // Transition: none -> offered -> active -> done
 assert.equal(getPersonalQuestState(flags, 'gylfie'), 'none');
 offerPersonalQuest(flags, 'gylfie');
 assert.equal(getPersonalQuestState(flags, 'gylfie'), 'offered');
 activatePersonalQuest(flags, 'gylfie');
 assert.equal(getPersonalQuestState(flags, 'gylfie'), 'active');

 // Active quest must NOT appear in epilogue chronicle yet
 const midChron = buildEpilogueChronicle(flags);
 assert.ok(!midChron.some(c => /saguaro/i.test(c.text)), 'Active quest does not emit epilogue card');

 // Complete Gylfie and Eglantine quests
 const gRes = completePersonalQuest(flags, 'gylfie', QUESTS);
 assert.equal(getPersonalQuestState(flags, 'gylfie'), 'done');
 assert.equal(flags.secretItems.saguaro_star_chart, true);
 assert.equal(gRes.itemId, 'saguaro_star_chart');

 completePersonalQuest(flags, 'eglantine', QUESTS);
 assert.equal(flags.secretItems.eglantine_star_stone, true);
 assert.equal(flags.hearthAndStarUnlocked, true);

 // Objectives list includes Twilight (done) + started/completed quests
 const objs = listPersonalQuestObjectives(flags, QUESTS, QUEST_ORDER);
 assert.ok(objs.some(o => o.owl === 'twilight' && o.status === 'done'));
 assert.ok(objs.some(o => o.owl === 'gylfie' && o.status === 'done'));
 assert.ok(objs.some(o => o.owl === 'eglantine' && o.status === 'done'));

 // Completed quests DO appear in epilogue chronicle
 const endChron = buildEpilogueChronicle(flags);
 assert.ok(endChron.some(c => c.kicker === 'PERSONAL QUESTS' && /saguaro/i.test(c.text)));
});

test('S8 · Otulissa pre-Siege gate before and after ch6Started', () => {
 const flags = {act2EzylrybRescued: true, ch6Started: false, personalQuests: {}, secretItems: {}};
 assert.equal(canOfferPersonalQuest(flags, 'otulissa', QUESTS), true);
 assert.equal(isOtulissaQuestMissed(flags), false);

 // Horn sounds before Otulissa's quest is done -> cannot offer, marked missed
 flags.ch6Started = true;
 assert.equal(canOfferPersonalQuest(flags, 'otulissa', QUESTS), false);
 assert.equal(isOtulissaQuestMissed(flags), true);
 markPersonalQuestMissed(flags, 'otulissa');
 assert.equal(getPersonalQuestState(flags, 'otulissa'), 'missed');
 assert.ok(QUESTS.otulissa.missedLine.length > 0);
 // Missed quest must NOT appear in epilogue chronicle
 const chron = buildEpilogueChronicle(flags);
 assert.ok(!chron.some(c => c.kicker === 'PERSONAL QUESTS' && /Strix Struma|star-quill/i.test(c.text)));

 // If already done before horn, never considered missed
 const doneFlags = {act2EzylrybRescued: true, ch6Started: false, personalQuests: {}, secretItems: {}};
 completePersonalQuest(doneFlags, 'otulissa', QUESTS);
 doneFlags.ch6Started = true;
 assert.equal(isOtulissaQuestMissed(doneFlags), false);
 assert.equal(doneFlags.secretItems.strix_struma_quill, true);
});

test('S8 · fireSchedule ignites tiles on schedule, damages and pushes standing unit, and spares owlets until round 6', () => {
 const spec = QUEST_BATTLES.questEmberRescue;
 const owletStarts = spec.heroes.filter(h => h.rescueOwlet).map(h => `${h.x},${h.y}`);
 for (const entry of spec.fireSchedule) {
  if (entry.round < 6) {
   for (const [fx, fy] of entry.tiles) {
    assert.ok(!owletStarts.includes(`${fx},${fy}`), `Owlet tile ${fx},${fy} must not burn before round 6 (found round ${entry.round})`);
   }
  }
 }

 // Synthetic fireSchedule test: tile (4,2) ignites on round 2 while Soren stands on it
 const map = [
  '#########',
  '#.......#',
  '#E..S...#',
  '#.......#',
  '#########'
 ];
 let st = createBattle({
  map,
  heroes: [
   {id: 'primrose', name: 'Primrose', cls: 'SCOUT', lv: 5, x: 4, y: 2, hp: 17, mp: 9, att: 15, def: 6, agi: 18, mov: 6, canCarry: true},
   {id: 'captive1', name: 'Owlet', cls: 'OWLET', lv: 1, x: 3, y: 2, hp: 10, mp: 0, att: 2, def: 2, agi: 7, mov: 4, captive: true, rescueOwlet: true}
  ],
  enemies: [{id: 'guard1', name: 'Soldier', cls: 'SOLDIER', x: 7, y: 2, hp: 16, att: 10, def: 5, agi: 6, mov: 4}],
  rescueObjective: true,
  rescueOwletsOnly: true,
  flightRules: true,
  fireSchedule: [{round: 2, tiles: [[4, 2]]}],
  fixed: true
 });

 // Verify Primrose can Carry captive owlet adjacent at (3,2) and drop onto exit E at (1,2)
 const cRoutes = carryRoutes(st, 'captive1');
 assert.ok(cRoutes.length > 0, 'Primrose has valid Carry routes for captive owlet');
 const exitRoute = cRoutes.find(p => carryDropTiles(st, 'captive1', p.x, p.y).some(d => d.x === 1 && d.y === 2));
 assert.ok(exitRoute, 'Primrose can drop captive owlet directly onto west exit E');

 // Stay on (4,2) to advance to round 2 -> (4,2) ignites, Primrose takes 3 dmg and is pushed off (4,2)
 const hpBefore = st.units.find(u => u.id === 'primrose').hp;
 st = act(st, {x: 4, y: 2, command: 'stay'});
 assert.equal(st.round, 2, 'Advanced to round 2');
 assert.equal(st.map[2][4], 'X', 'Ignited tile becomes impassable X');
 assert.equal(traversable(st.map[2][4]), false, 'Ignited fire tile is impassable');
 const priAfter = st.units.find(u => u.id === 'primrose');
 assert.equal(priAfter.hp, hpBefore - 3, 'Unit standing on igniting tile takes 3 damage');
 assert.ok(!(priAfter.x === 4 && priAfter.y === 2), 'Unit standing on igniting tile is pushed to a free tile');
 assert.ok(st.events.some(e => e.type === 'fireSpread' && e.pushed?.id === 'primrose' && e.pushed?.damage === 3));
});

test('S8 · protectTiles causes loss (reason hollow_broken) after 3 rounds with an enemy adjacent', () => {
 const map = [
  '#########',
  '#.......#',
  '#.....#.#',
  '#.......#',
  '#########'
 ];
 // Protect tile at (6,2); enemy starts adjacent at (5,2) and stays adjacent while Soren stays at (1,2)
 let st = createBattle({
  map,
  heroes: [{id: 'gylfie', name: 'Gylfie', cls: 'NAVIGATOR', lv: 5, x: 1, y: 2, hp: 18, mp: 16, att: 10, def: 7, agi: 16, mov: 6}],
  enemies: [{id: 'raider1', name: 'Raider', cls: 'SCOUT', ai: 'guardian', anchor: [5, 2], radius: 0, x: 5, y: 2, hp: 13, att: 10, def: 4, agi: 8, mov: 4}],
  protectTiles: [[6, 2]],
  protectLimit: 3,
  flightRules: true,
  fixed: true
 });
 assert.equal(st.status, 'playing');
 // Round 1 stay -> enemy ends turn adjacent to (6,2) -> count=1
 st = act(st, {x: 1, y: 2, command: 'stay'});
 assert.equal(st.protectRoundsCount, 1);
 assert.equal(st.status, 'playing');
 // Round 2 stay -> count=2
 st = act(st, {x: 1, y: 2, command: 'stay'});
 assert.equal(st.protectRoundsCount, 2);
 assert.equal(st.status, 'playing');
 // Round 3 stay -> count=3 -> lost with reason hollow_broken!
 st = act(st, {x: 1, y: 2, command: 'stay'});
 assert.equal(st.protectRoundsCount, 3);
 assert.equal(st.status, 'lost');
 assert.ok(st.events.some(e => e.type === 'lost' && e.reason === 'hollow_broken'));
});

test('S8 · all new quest battles, trial_rescue, and explore zones lint cleanly', () => {
 const battles = [
  ARC_BATTLES.diggerFleckCache,
  QUEST_BATTLES.questSaguaroRaid,
  QUEST_BATTLES.questStrixLesson,
  QUEST_BATTLES.questEmberRescue,
  QUEST_BATTLES.questEglantineNightmare,
  TRIAL_BATTLES.trial_rescue
 ];
 for (const b of battles) {
  assert.ok(b, 'Battle exists');
  assert.equal(b.flightRules, true, `${b.id}: flightRules true`);
  assert.ok(fs.existsSync(path.join(ASSETS_DIR, b.mapBg)), `${b.id}: mapBg ${b.mapBg} exists`);
  const st = createBattle(structuredClone(b));
  assert.equal(st.status, 'playing', `${b.id}: initializes playing`);
  const w = b.map[0].length;
  const seen = new Set();
  for (const u of st.units) {
   assert.ok(u.x >= 0 && u.x < w && u.y >= 0 && u.y < b.map.length, `${b.id}:${u.id} in bounds`);
   assert.ok(canStop(st, u, b.map[u.y][u.x]), `${b.id}:${u.id} at (${u.x},${u.y}) stoppable`);
   const k = `${u.x},${u.y}`;
   assert.ok(!seen.has(k), `${b.id}:${u.id} unique spawn ${k}`);
   seen.add(k);
   const c = castOf(u.id);
   if (c?.battle && !c.battle.startsWith('data:')) {
    assert.ok(fs.existsSync(path.join(ASSETS_DIR, c.battle)), `${b.id}:${u.id} battle art exists`);
   }
  }
 }
 // Verify Digger's scav2 is on an open '.' tile
 const scav2 = ARC_BATTLES.diggerFleckCache.enemies.find(e => e.id === 'scav2');
 assert.equal(ARC_BATTLES.diggerFleckCache.map[scav2.y][scav2.x], '.');

 // Verify new explore zones
 for (const zk of ['saguaroHollow', 'familyNestNight']) {
  const z = WORLD_ZONES[zk];
  assert.ok(z, `Zone ${zk} exists`);
  assert.ok(fs.existsSync(path.join(ASSETS_DIR, z.exploreBg)), `${zk} exploreBg exists`);
  assert.ok(traversable(z.exploration[z.start[1]][z.start[0]]), `${zk} start walkable`);
 }
});

test('S8 · existing story battle parity holds identically', () => {
 function sim(spec, seed) {
  let s = createBattle({...structuredClone(spec), seed});
  for (let step = 0; step < 30 && s.status === 'playing'; step++) {
   const h = activeUnit(s);
   if (!h) break;
   const tiles = reachable(s);
   let chosen = {x: h.x, y: h.y, command: 'stay'};
   for (const t of tiles) {
    const cmds = commandsAt(s, t.x, t.y);
    if (cmds.attack.length) { chosen = {x: t.x, y: t.y, command: 'attack', target: cmds.attack[0]}; break; }
   }
   s = act(s, chosen);
  }
  return {status: s.status, round: s.round, rng: s.rng};
 }
 for (let i = 0; i < chapters.length; i++) {
  assert.deepEqual(sim(chapters[i].battle, 99100 + i), sim(chapters[i].battle, 99100 + i));
 }
});
