/**
 * Full 25+ Battle Chrono Trigger ATB 2.0 Balance Simulator.
 * Simulates every story battle, visible encounter, personal quest, Parliament Trial,
 * and Siege stage (Normal & NG+) with a realistic Chrono Trigger player AI to measure
 * battle duration, damage pacing, MP usage, boss phases, and Trial grades.
 */
import {chapters, tytoScuffle, ARC_BATTLES, SIEGE_BATTLES, ENCOUNTER_BATTLES, TRIAL_BATTLES, QUEST_BATTLES} from './chapter.mjs';
import {
 CT_TECHS,
 createCtBattle,
 livingHeroes,
 livingEnemies,
 activeBraziers,
 readyHeroes,
 availableDualTechsFor,
 availableTripleTechsFor,
 executeHeroAction,
 tickAtb,
 gradeCtTrial
} from './ct-battle.mjs';

function runSim(cfg, {battleId, ngPlus = 0, storyFlags = {}} = {}) {
 const rawHeroes = (cfg.heroes || []).filter(u => !u.captive && !u.rescueOwlet);
 const b = createCtBattle({
  battleId,
  title: cfg.title || battleId,
  heroes: rawHeroes,
  enemies: cfg.enemies || [],
  enemyReinforcements: cfg.enemyReinforcements || [],
  activePartyIds: ['soren', 'gylfie', 'twilight'],
  requiredHeroIds: cfg.questId ? [cfg.questId, 'soren'] : ['soren'],
  defeatMode: cfg.nonLethal ? 'classic' : 'guardian',
  atbMode: 'wait',
  nonLethal: Boolean(cfg.nonLethal),
  fleckObjective: Boolean(cfg.fleckObjective),
  fleckSources: cfg.fleckSources || [],
  objectives: cfg.objectives || [],
  holdRounds: Number(cfg.holdRounds || 0),
  bossWin: Boolean(cfg.bossWin || battleId === 'siegeCouncilHollow'),
  storyFlags,
  ngPlus,
  seed: 20261127,
  isTrial: Boolean(TRIAL_BATTLES?.[battleId]),
  trialTargetSec: Math.max(20, Number(cfg.goldRounds || cfg.parRounds || 5) * 6.5),
  trialLimitSec: Math.max(35, Number(cfg.maxRounds || 8) * 7.5)
 });

 let heroActs = 0;
 let techActs = 0;
 let comboActs = 0;
 let healsUsed = 0;
 let telegraphsSeen = 0;
 let interrupts = 0;
 let maskBroken = false;
 let minHeroHpPct = 100;

 for (let step = 0; step < 1200 && b.status === 'playing'; step++) {
  const res = tickAtb(b, 200, {menuPaused: false, speedMul: 1});
  for (const ev of res.events) {
   if (ev.type === 'boss_phase') telegraphsSeen++;
  }
  for (const h of b.heroes) {
   if (!h.ko) minHeroHpPct = Math.min(minHeroHpPct, Math.round((h.hp / Math.max(1, h.maxHp)) * 100));
  }

  // Player AI picks actions for ready owls
  for (const h of readyHeroes(b)) {
   if (b.status !== 'playing') break;
   // 1. Relight snuffed lantern first
   const snuffed = b.lanterns.find(l => !l.lit);
   if (snuffed && h.spells.includes('relight')) {
    executeHeroAction(b, {heroId: h.id, kind: 'tech', techId: 'relight', targetId: snuffed.id});
    heroActs++; techActs++; continue;
   }
   // 2. Interrupt boss telegraph with Stun!
   const telegraphBoss = livingEnemies(b).find(e => e.telegraph);
   if (telegraphBoss && h.spells.includes('echo') && h.mp >= (CT_TECHS.echo.mp || 4)) {
    executeHeroAction(b, {heroId: h.id, kind: 'tech', techId: 'echo', targetId: telegraphBoss.id});
    if (!telegraphBoss.telegraph) interrupts++;
    heroActs++; techActs++; continue;
   }
   // 3. Heal wounded/KO ally below 42% HP
   const hurt = b.heroes.find(a => (a.ko && b.defeatMode === 'guardian') || (!a.ko && a.hp / a.maxHp < 0.42));
   if (hurt) {
    if (h.spells.includes('mend_wing') && h.mp >= 5) {
     executeHeroAction(b, {heroId: h.id, kind: 'tech', techId: 'mend_wing', targetId: hurt.id});
     heroActs++; techActs++; healsUsed++; continue;
    }
    if (h.spells.includes('mend') && h.mp >= 4 && !hurt.ko) {
     executeHeroAction(b, {heroId: h.id, kind: 'tech', techId: 'mend', targetId: hurt.id});
     heroActs++; techActs++; healsUsed++; continue;
    }
    if ((h.items || []).includes('herb')) {
     executeHeroAction(b, {heroId: h.id, kind: 'item', itemId: 'herb', targetId: hurt.id});
     heroActs++; healsUsed++; continue;
    }
   }
   // 4. Fire ready Triple/Quad Tech if available
   const triples = availableTripleTechsFor(b, h).filter(t => t.ready);
   const foes = livingEnemies(b);
   const target = (b.fleckObjective && activeBraziers(b)[0]) || foes.find(e => e.boss || e.id === 'metal_beak') || foes[0];
   if (triples.length && target) {
    const r = executeHeroAction(b, {heroId: h.id, kind: 'triple', techId: triples[0].id, targetId: target.id});
    if (r.ok) {
     if (r.events.some(e => (e.hits || []).some(x => x.maskBroken))) maskBroken = true;
     heroActs++; comboActs++; continue;
    }
   }
   // 5. Fire ready Dual Tech if available
   const duals = availableDualTechsFor(b, h).filter(d => d.ready);
   if (duals.length && target && (foes.length >= 2 || target.ironMask || target.boss)) {
    const r = executeHeroAction(b, {heroId: h.id, kind: 'dual', techId: duals[0].id, targetId: target.id});
    if (r.ok) {
     if (r.events.some(e => (e.hits || []).some(x => x.maskBroken))) maskBroken = true;
     heroActs++; comboActs++; continue;
    }
   }
   // 6. Use offensive Single Tech if MP allows
   const offTech = h.spells.find(id => {
    const sp = CT_TECHS[id];
    return sp && sp.targetSide === 'enemy' && h.mp >= (sp.mp || 0);
   });
   if (offTech && target && (foes.length >= 2 || target.isBrazier || target.boss)) {
    const r = executeHeroAction(b, {heroId: h.id, kind: 'tech', techId: offTech, targetId: target.id});
    if (r.ok) {
     heroActs++; techActs++; continue;
    }
   }
   // 7. Basic Talon Strike
   if (target) {
    executeHeroAction(b, {heroId: h.id, kind: 'attack', targetId: target.id});
    heroActs++;
   }
  }
 }

 return {
  battleId,
  status: b.status,
  sec: Number(b.elapsedSec.toFixed(1)),
  heroActs,
  techActs,
  comboActs,
  healsUsed,
  minHeroHpPct,
  anyKO: b.anyHeroKO,
  telegraphsSeen,
  interrupts,
  maskBroken,
  grade: b.isTrial ? gradeCtTrial(b) : '-'
 };
}

const allSpecs = [
 ['tytoScuffle', tytoScuffle],
 ...chapters.map(c => [`chapter_${c.id}`, c.battle]),
 ...Object.entries(ARC_BATTLES || {}),
 ...Object.entries(SIEGE_BATTLES || {}),
 ...Object.entries(ENCOUNTER_BATTLES || {}),
 ...Object.entries(QUEST_BATTLES || {}),
 ...Object.entries(TRIAL_BATTLES || {})
];

console.log('Battle ID'.padEnd(26) + 'Status  Sec    Acts Tech Combo Heal MinHP% Grade');
console.log('-'.repeat(80));
let wins = 0, losses = 0, timeouts = 0;
for (const [id, spec] of allSpecs) {
 const flags = id.startsWith('siege') ? {bandOfFourUnlocked: true} : {};
 const r = runSim(spec, {battleId: id, storyFlags: flags});
 if (r.status === 'won') wins++;
 else if (r.status === 'lost') losses++;
 else timeouts++;
 console.log(
  id.padEnd(26) +
  r.status.padEnd(8) +
  String(r.sec + 's').padEnd(7) +
  String(r.heroActs).padEnd(5) +
  String(r.techActs).padEnd(5) +
  String(r.comboActs).padEnd(6) +
  String(r.healsUsed).padEnd(5) +
  String(r.minHeroHpPct + '%').padEnd(7) +
  r.grade +
  (id === 'siegeCouncilHollow' ? ` (maskBroken=${r.maskBroken}, telegraphs=${r.telegraphsSeen}, interrupts=${r.interrupts})` : '')
 );
}
console.log('-'.repeat(80));
console.log(`TOTAL: ${allSpecs.length} battles | WON: ${wins} | LOST: ${losses} | TIMEOUT: ${timeouts}`);
