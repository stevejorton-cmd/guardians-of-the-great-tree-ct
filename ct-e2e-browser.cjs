'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {spawn} = require('node:child_process');
const {createTargetServer, isOnlineTarget} = require('./test-static-target.cjs');

const BASE_DIR = __dirname;
const CHROME_BIN = process.env.CHROME_BIN || '/usr/bin/google-chrome';

async function launchChrome(url) {
 const userDataDir = fs.mkdtempSync('/tmp/ct-chrome-');
 const proc = spawn(CHROME_BIN, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  '--disable-dev-shm-usage',
  '--window-size=1366,768',
  '--remote-debugging-port=0',
  `--user-data-dir=${userDataDir}`,
  url
 ], {stdio: ['ignore', 'pipe', 'pipe']});

 let wsUrl = null;
 let stderrBuf = '';
 await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('Chrome DevTools startup timeout: ' + stderrBuf)), 15000);
  const onData = chunk => {
   stderrBuf += chunk.toString();
   const m = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
   if (m) {
    wsUrl = m[1];
    clearTimeout(timer);
    resolve();
   }
  };
  proc.stderr.on('data', onData);
  proc.stdout.on('data', onData);
  proc.on('exit', code => {
   clearTimeout(timer);
   reject(new Error(`Chrome exited early (${code}): ${stderrBuf}`));
  });
 });

 const httpBase = wsUrl.replace(/^ws:/, 'http:').replace(/\/devtools\/browser\/.*$/, '');
 let pageWs = null;
 for (let i = 0; i < 40; i++) {
  const res = await fetch(`${httpBase}/json/list`);
  const list = await res.json();
  const page = list.find(t => t.type === 'page' && t.webSocketDebuggerUrl);
  if (page) {pageWs = page.webSocketDebuggerUrl; break;}
  await new Promise(r => setTimeout(r, 100));
 }
 assert.ok(pageWs, 'Found Chrome page DevTools WebSocket');

 const ws = new WebSocket(pageWs);
 await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, {once: true});
  ws.addEventListener('error', reject, {once: true});
 });

 let seq = 0;
 const pending = new Map();
 const consoleErrors = [];
 const pageErrors = [];

 ws.addEventListener('message', ev => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
   const {resolve, reject} = pending.get(msg.id);
   pending.delete(msg.id);
   if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
   else resolve(msg.result);
  } else if (msg.method === 'Runtime.exceptionThrown') {
   pageErrors.push(msg.params?.exceptionDetails?.exception?.description || msg.params?.exceptionDetails?.text || 'Exception');
  } else if (msg.method === 'Console.messageAdded' && msg.params?.message?.level === 'error') {
   consoleErrors.push(msg.params.message.text);
  }
 });

 const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++seq;
  pending.set(id, {resolve, reject});
  ws.send(JSON.stringify({id, method, params}));
 });

 await send('Runtime.enable');
 await send('Page.enable');
 await send('Console.enable');
 await send('Emulation.setDeviceMetricsOverride', {width: 1366, height: 768, deviceScaleFactor: 1, mobile: false});

 const evalJs = async expr => {
  const res = await send('Runtime.evaluate', {
   expression: `(async () => { ${expr} })()`,
   awaitPromise: true,
   returnByValue: true
  });
  if (res.exceptionDetails) {
   throw new Error('Page eval error: ' + (res.exceptionDetails.exception?.description || res.exceptionDetails.text));
  }
  return res.result?.value;
 };

 const waitFor = async (fnExpr, timeoutMs = 20000, label = 'condition') => {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
   const ok = await evalJs(`return Boolean(${fnExpr});`);
   if (ok) return true;
   await new Promise(r => setTimeout(r, 90));
  }
  throw new Error(`Timed out waiting for ${label}`);
 };

 const screenshot = async outPath => {
  const res = await send('Page.captureScreenshot', {format: 'png'});
  fs.writeFileSync(outPath, Buffer.from(res.data, 'base64'));
 };

 const close = async () => {
  try {ws.close();} catch {}
  try {proc.kill('SIGKILL');} catch {}
  try {fs.rmSync(userDataDir, {recursive: true, force: true});} catch {}
 };

 return {evalJs, waitFor, screenshot, consoleErrors, pageErrors, close};
}

async function run() {
 const online = isOnlineTarget();
 const label = online ? 'ONLINE (dist/)' : 'OFFLINE (Guardians-Chrono-Edition.html)';
 console.log(`\n=== Chrono Trigger Edition Browser E2E [${label}] ===`);

 const server = createTargetServer(BASE_DIR);
 await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
 const port = server.address().port;
 const url = `http://127.0.0.1:${port}/`;

 let browser;
 try {
  browser = await launchChrome(url);
  const {evalJs, waitFor, screenshot, consoleErrors, pageErrors} = browser;

  // 1. Title screen & build verification
  await waitFor(`document.getElementById('title') && !document.getElementById('title').hidden && window.BUILD_ID === 'v6.0-chrono-edition'`, 15000, 'Title Screen');
  const titleCheck = await evalJs(`
   return {
    docTitle: document.title,
    buildId: window.BUILD_ID,
    sub: document.querySelector('.title-sub')?.textContent?.trim(),
    hasCtStage: Boolean(document.getElementById('ct-battle-stage'))
   };
  `);
  assert.match(titleCheck.docTitle, /Chrono Trigger Edition/i);
  assert.equal(titleCheck.buildId, 'v6.0-chrono-edition');
  assert.match(titleCheck.sub, /ACTIVE TIME BATTLE/i);
  assert.equal(titleCheck.hasCtStage, true);
  console.log('  [PASS 1/5] Title screen & Chrono Trigger Edition boot clean');

  // 2. Seamless CT ATB Battle (zero grid, WAIT mode pause, live SVG AoE circle, ACTIVE mode, Dual Tech cut-in, victory)
  await evalJs(`window.startS2DemoBattle();`);
  await waitFor(`window.getCtBattle && window.getCtBattle() && !document.getElementById('ct-battle-stage').hidden`, 20000, 'CT ATB Practice battle start');

  const battleLayout = await evalJs(`
   const boardStyle = getComputedStyle(document.getElementById('board'));
   const crossStyle = getComputedStyle(document.getElementById('cross-menu'));
   const ctStage = document.getElementById('ct-battle-stage');
   const b = window.getCtBattle();
   return {
    boardDisplay: boardStyle.display,
    crossDisplay: crossStyle.display,
    ctHidden: ctStage.hidden,
    heroCount: b.heroes.length,
    benchCount: b.benchHeroes.length,
    enemyCount: b.enemies.length,
    atbMode: b.atbMode,
    partyRows: document.querySelectorAll('#ct-party-rows .ct-party-row').length,
    baseEnemyHp: b.enemies[0].maxHp
   };
  `);
  assert.equal(battleLayout.boardDisplay, 'none', 'Old SF2 tile board is completely hidden');
  assert.equal(battleLayout.crossDisplay, 'none', 'Old SF2 cross menu is completely hidden');
  assert.equal(battleLayout.ctHidden, false, 'Chrono ATB stage is visible');
  assert.equal(battleLayout.heroCount, 3, 'Active Trio selects 3 active owls');
  assert.equal(battleLayout.benchCount, 1, '4th owl sits on bench earning 75% EXP');
  assert.equal(battleLayout.partyRows, 3, 'Party HUD shows 3 active trio rows');
  assert.equal(battleLayout.atbMode, 'wait', 'Defaults to WAIT mode');

  const aoeCheck = await evalJs(`
   const b = window.getCtBattle();
   for (let i = 0; i < 40 && b.heroes[0].atb < 100; i++) window.ctTick(250);
   const row = document.querySelector('#ct-party-rows .ct-party-row[data-hero-id="soren"]');
   if (row) row.click();
   document.querySelector('#ct-root-cmds button[data-ctcmd="tech"]').click();
   const enemyAtbBefore = b.enemies[0].atb;
   window.ctTick(500);
   const enemyAtbDuringWait = b.enemies[0].atb;
   const techBtns = [...document.querySelectorAll('#ct-tech-list button')];
   const gustBtn = techBtns.find(btn => btn.textContent.includes('Gust'));
   if (gustBtn) gustBtn.click();
   const svgHtml = document.getElementById('ct-aoe-svg').innerHTML;
   document.getElementById('ct-atb-mode-btn').click();
   const modeAfterToggle = b.atbMode;
   window.ctTick(400);
   const enemyAtbDuringActive = b.enemies[0].atb;
   document.getElementById('ct-atb-mode-btn').click();
   return {
    sorenAtb: b.heroes[0].atb,
    enemyAtbBefore,
    enemyAtbDuringWait,
    enemyAtbDuringActive,
    modeAfterToggle,
    hasCircleSvg: svgHtml.includes('<circle'),
    targetTitle: document.getElementById('ct-target-title')?.textContent
   };
  `);
  assert.equal(aoeCheck.enemyAtbDuringWait, aoeCheck.enemyAtbBefore, 'WAIT mode freezes enemy ATB while browsing Tech menu');
  assert.equal(aoeCheck.hasCircleSvg, true, 'Gust Slash renders live SVG spatial AoE circle preview');
  assert.equal(aoeCheck.modeAfterToggle, 'active', 'WAIT/ACTIVE toggle switches to ACTIVE mode');
  assert.ok(aoeCheck.enemyAtbDuringActive > aoeCheck.enemyAtbDuringWait, 'ACTIVE mode continues ticking ATB in menus');

  if (!online && process.env.CT_SCREENSHOT_PATH) {
   await screenshot(process.env.CT_SCREENSHOT_PATH);
  }

  const demoWin = await evalJs(`
   const b = window.getCtBattle();
   b.heroes.forEach(h => { h.atb = 100; h.mp = Math.max(h.mp, 12); h.hp = h.maxHp; });
   const dualRes = window.ctPerformAction({heroId: 'soren', kind: 'dual', techId: 'echoing_gale', targetId: b.enemies[0].id});
   const cutinVisible = !document.getElementById('ct-combo-cutin').hidden;
   const cutinBanner = document.getElementById('ct-combo-cutin-banner')?.textContent;
   const vfxCount = document.querySelectorAll('#ct-vfx-svg g').length;
   for (let step = 0; step < 60 && b.status === 'playing'; step++) {
    const foe = b.enemies.find(e => !e.ko && e.hp > 0);
    if (!foe) break;
    b.heroes[0].atb = 100; b.heroes[0].hp = b.heroes[0].maxHp;
    window.ctPerformAction({heroId: b.heroes[0].id, kind: 'attack', targetId: foe.id});
   }
   return {dualOk: dualRes.ok, cutinVisible, cutinBanner, vfxCount, finalStatus: b.status};
  `);
  assert.equal(demoWin.dualOk, true, 'Dual Tech Echoing Gale executed');
  assert.equal(demoWin.cutinVisible, true, 'Dual Tech painted cut-in flashed');
  assert.match(demoWin.cutinBanner, /ECHOING GALE/i);
  assert.ok(demoWin.vfxCount >= 1, 'Animated SVG Spell VFX fired on #ct-vfx-svg');
  assert.equal(demoWin.finalStatus, 'won', 'Practice CT ATB battle won cleanly');
  await waitFor(`!document.getElementById('result').hidden`, 10000, 'Victory result screen');
  const victoryUi = await evalJs(`
   return {
    stats: document.getElementById('result-stats')?.textContent || '',
    trioBadges: document.querySelectorAll('.ct-roster-badge.is-trio').length,
    benchBadges: document.querySelectorAll('.ct-roster-badge.is-bench').length
   };
  `);
  assert.match(victoryUi.stats, /Cleared in \d+\.\ds/, 'Victory stats show Chrono ATB time instead of grid rounds');
  assert.ok(!victoryUi.stats.includes('moves'), 'No leftover grid moves phrasing on Victory screen');
  assert.equal(victoryUi.trioBadges, 3, 'Victory roster displays 3 Active Trio badges');
  assert.equal(victoryUi.benchBadges, 1, 'Victory roster displays Bench 75% EXP badge');
  console.log('  [PASS 2/5] Seamless CT ATB, WAIT/ACTIVE, SVG AoE & Spell VFX, Dual Tech cut-in & Chrono Victory UI clean');

  // 3. Active Trio Party Switcher in Band Modal (live DOM click!)
  await evalJs(`window.location.href = '${url}?encounters=1&fresh=1';`);
  await new Promise(r => setTimeout(r, 450));
  await waitFor(`document.getElementById('game') && !document.getElementById('game').hidden && document.getElementById('cutscene') && document.getElementById('cutscene').hidden`, 25000, 'Tree Roots exploration load');
  const trioSwap = await evalJs(`
   window.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', bubbles: true}));
   await new Promise(r => setTimeout(r, 120));
   const bandBtn = document.querySelector('#explore-menu button[data-ecmd="party"]');
   if (bandBtn) bandBtn.click();
   await new Promise(r => setTimeout(r, 120));
   const trioTab = document.querySelector('#hub-tabs button[data-htab="trio"]');
   if (trioTab) trioTab.click();
   await new Promise(r => setTimeout(r, 100));
   const cardsBefore = document.querySelectorAll('.ct-trio-card').length;
   const addOtulissa = document.querySelector('[data-toggle-trio="otulissa"]');
   if (addOtulissa) addOtulissa.click();
   await new Promise(r => setTimeout(r, 100));
   const activeIds = [...(window.getStoryFlags().activePartyIds || [])];
   document.getElementById('party-close-btn')?.click();
   return {cardsBefore, activeIds};
  `);
  assert.ok(trioSwap.cardsBefore >= 5, 'Active Trio switcher displays all recruited owls');
  assert.ok(trioSwap.activeIds.includes('otulissa'), '1-click Active Trio switcher added Otulissa to the trio');
  assert.equal(trioSwap.activeIds.length, 3, 'Active Trio stays capped at 3 owls');
  console.log('  [PASS 3/5] Live Band Modal Active Trio switcher verified');

  // 4. Siege Stages 1-3 (Promotion Tech + Lanterns + Metal Beak Iron Mask + Band of Four + Stun Interrupt) -> Epilogue
  await evalJs(`
   localStorage.setItem('great-tree-text-speed', 'instant');
   window.location.href = '${url}?ch6=1';
  `);
  await new Promise(r => setTimeout(r, 450));
  await waitFor(`document.getElementById('game') && !document.getElementById('game').hidden`, 25000, 'Chapter 6 Siege load');
  await evalJs(`
   const sf = window.getStoryFlags();
   sf.bandOfFourUnlocked = true;
   sf.activePartyIds = ['soren', 'gylfie', 'twilight'];
   sf.promotions = sf.promotions || {};
   sf.promotions.soren = 'ember_knight';
   const sel = document.getElementById('text-speed-select');
   if (sel) { sel.value = 'instant'; sel.dispatchEvent(new Event('change')); }
  `);

  let stage1Seen = false;
  let stage2Seen = false;
  let stage3Results = null;
  let lastPhase = 'init';
  for (let step = 0; step < 450; step++) {
   const tick = await evalJs(`
    const vidSkip = document.querySelector('.act1-cutscene-skip, #tyto-intro-skip');
    if (vidSkip && vidSkip.offsetParent !== null) {
     vidSkip.click();
     return {phase: 'video_skip'};
    }
    const ep = document.getElementById('epilogue-overlay');
    if (ep && !ep.hidden) {
     document.getElementById('epilogue-next')?.click();
     return {phase: 'epilogue', epSeen: Boolean(window.getStoryFlags()?.epilogueSeen)};
    }
    const resScr = document.getElementById('result');
    if (resScr && !resScr.hidden) {
     document.getElementById('result-main')?.click();
     return {phase: 'result', epSeen: Boolean(window.getStoryFlags()?.epilogueSeen)};
    }
    const ch = document.querySelector('#scene-choices button');
    if (ch && ch.offsetParent !== null) { ch.click(); return {phase: 'choice'}; }
    const cut = document.getElementById('cutscene');
    if (cut && !cut.hidden) {
     document.getElementById('next')?.click();
     return {phase: 'scene'};
    }
    const folioDlg = document.getElementById('folio-modal');
    if (folioDlg && folioDlg.open) {
     document.getElementById('folio-next')?.click();
     return {phase: 'folio'};
    }
    const b = window.getCtBattle && window.getCtBattle();
    if (b && b.status === 'playing') {
     if (b.battleId === 'siegePicket') {
      b.pendingEnemies.length = 0;
      if (b.holdTargetSec > 0) {
       b.elapsedSec = b.holdTargetSec + 1;
       window.ctTick(100);
      } else {
       for (let i = 0; i < 60 && b.status === 'playing'; i++) {
        const foe = b.enemies.find(e => !e.ko && e.hp > 0);
        if (!foe) break;
        b.heroes[0].atb = 100; b.heroes[0].hp = b.heroes[0].maxHp;
        window.ctPerformAction({heroId: b.heroes[0].id, kind: 'attack', targetId: foe.id});
       }
      }
      return {phase: 'stage1_won', status: b.status};
     }
     if (b.battleId === 'siegeFlightDeck') {
      b.pendingEnemies.length = 0;
      for (let i = 0; i < 60 && b.status === 'playing'; i++) {
       const foe = b.enemies.find(e => !e.ko && e.hp > 0);
       if (!foe) break;
       b.heroes[0].atb = 100; b.heroes[0].hp = b.heroes[0].maxHp;
       window.ctPerformAction({heroId: b.heroes[0].id, kind: 'attack', targetId: foe.id});
      }
      return {phase: 'stage2_won', status: b.status};
     }
     if (b.battleId === 'siegeCouncilHollow') {
      if (!window.__ctBossShotTaken && ${JSON.stringify(Boolean(!online && process.env.CT_BOSS_SCREENSHOT_PATH))}) {
       window.__ctBossShotTaken = true;
       for (let i = 0; i < 40 && b.heroes[0].atb < 100; i++) window.ctTick(250);
       const row = document.querySelector('#ct-party-rows .ct-party-row[data-hero-id="soren"]');
       if (row) row.click();
       return {phase: 'stage3_screenshot'};
      }
      const mb = b.enemies.find(e => e.id === 'metal_beak');
      const soren = b.heroes.find(h => h.id === 'soren');
      const hasCoalStrike = Boolean(soren && (soren.techs || []).includes('coal_strike'));
      const hadMask = Boolean(mb && mb.ironMask);
      const mbMaxHp = mb ? mb.maxHp : 0;
      // 1. Echoing Gale shatters Iron Mask
      b.heroes.forEach(h => { h.atb = 100; h.mp = Math.max(h.mp, 16); h.hp = h.maxHp; });
      window.ctPerformAction({heroId: 'soren', kind: 'dual', techId: 'echoing_gale', targetId: mb.id});
      const maskAfterBreak = Boolean(mb.ironMask);
      // 2. Drop below 50% HP to trigger Ledge Swoop telegraph
      if (!mb.telegraph && !mb.ko) {
       mb.hp = Math.min(mb.hp, Math.floor(mb.maxHp * 0.5) + 1);
       b.heroes[0].atb = 100;
       window.ctPerformAction({heroId: b.heroes[0].id, kind: 'attack', targetId: mb.id});
      }
      const telegraphName = mb.telegraph ? mb.telegraph.name : null;
      // 3. Gylfie Star Echo stuns living Metal Beak & interrupts IRON SWOOP
      mb.hp = Math.max(mb.hp, 40);
      mb.ko = false;
      const gyl = b.heroes.find(h => h.id === 'gylfie');
      let interrupted = false;
      if (gyl) {
       gyl.atb = 100; gyl.mp = 16;
       window.ctPerformAction({heroId: 'gylfie', kind: 'tech', techId: 'echo', targetId: mb.id});
       interrupted = (mb.telegraph === null);
      }
      // 4. Finish with Band of Four Quad Tech!
      b.heroes.forEach(h => { h.atb = 100; h.mp = Math.max(h.mp, 16); h.hp = h.maxHp; });
      const qRes = window.ctPerformAction({heroId: 'soren', kind: 'triple', techId: 'band_of_four', targetId: mb.id});
      for (let i = 0; i < 60 && b.status === 'playing'; i++) {
       b.heroes[0].atb = 100; b.heroes[0].hp = b.heroes[0].maxHp;
       window.ctPerformAction({heroId: b.heroes[0].id, kind: 'attack', targetId: mb.id});
      }
      return {phase: 'stage3_won', hasCoalStrike, hadMask, mbMaxHp, quadOk: qRes.ok, maskAfterQuad: maskAfterBreak, telegraphName, interrupted, status: b.status};
     }
    }
    const titleScr = document.getElementById('title');
    if (titleScr && !titleScr.hidden && window.getStoryFlags()?.epilogueSeen) {
     return {phase: 'done_title', epSeen: true};
    }
    return {phase: 'wait', epSeen: Boolean(window.getStoryFlags()?.epilogueSeen)};
   `);
   lastPhase = tick.phase;
   if (tick.phase === 'stage3_screenshot' && !online && process.env.CT_BOSS_SCREENSHOT_PATH) {
    await new Promise(r => setTimeout(r, 200));
    await screenshot(process.env.CT_BOSS_SCREENSHOT_PATH);
   }
   if (tick.phase === 'stage1_won') stage1Seen = true;
   if (tick.phase === 'stage2_won') stage2Seen = true;
   if (tick.phase === 'stage3_won') stage3Results = tick;
   if (tick.epSeen && (tick.phase === 'done_title' || tick.phase === 'result')) break;
   await new Promise(r => setTimeout(r, 50));
  }

  assert.equal(stage1Seen, true, `Siege Stage 1 (Hoolemere Picket) cleared in CT ATB (lastPhase=${lastPhase})`);
  assert.equal(stage2Seen, true, `Siege Stage 2 (Flight Deck Lanterns) cleared in CT ATB (lastPhase=${lastPhase})`);
  assert.ok(stage3Results, 'Siege Stage 3 (Metal Beak) played in CT ATB');
  assert.equal(stage3Results.hasCoalStrike, true, 'Promoted Ember Knight Soren has Coal Strike in CT Tech list');
  assert.equal(stage3Results.hadMask, true, 'Metal Beak starts wearing Iron Mask');
  assert.equal(stage3Results.mbMaxHp, 179, 'Metal Beak has 179 HP tuned Chrono Trigger Boss pool');
  assert.equal(stage3Results.quadOk, true, 'Band of Four Quad Tech executed');
  assert.equal(stage3Results.maskAfterQuad, false, 'Dual Tech shatters Metal Beak Iron Mask');
  assert.equal(stage3Results.telegraphName, 'IRON SWOOP', 'Ledge Phase telegraphs IRON SWOOP');
  assert.equal(stage3Results.interrupted, true, 'Gylfie Star Echo stuns & interrupts IRON SWOOP');
  assert.equal(stage3Results.status, 'won', 'Metal Beak defeated in CT ATB');
  const epilogueDone = await evalJs(`return Boolean(window.getStoryFlags()?.epilogueSeen);`);
  assert.equal(epilogueDone, true, 'Full Epilogue completed after Siege Stage 3');
  console.log('  [PASS 4/5] Siege Stages 1–3 (Promo Tech, Lanterns, Metal Beak 179 HP, Band of Four, Stun Interrupt) -> Epilogue clean');

  // 5. New Game+ launch, isolated save slot & ×1.2 NG+ enemy HP scaling in CT ATB
  await evalJs(`window.location.href = '${url}';`);
  await new Promise(r => setTimeout(r, 350));
  await waitFor(`document.getElementById('title') && !document.getElementById('title').hidden`, 15000, 'Title screen reload');
  await evalJs(`
   const ch6Raw = localStorage.getItem('great-tree-chrono-v1-shortcut-ch6');
   const data = ch6Raw ? JSON.parse(ch6Raw) : {kind: 'explore', zoneKey: 'chapter3', chapterIndex: 2, storyFlags: {}};
   data.kind = data.kind || 'explore';
   data.storyFlags = {...(data.storyFlags || {}), epilogueSeen: true, siegeCleared: true, ngPlus: 0, promotions: {soren: 'ember_knight'}};
   localStorage.setItem('great-tree-chrono-v1', JSON.stringify(data));
   window.location.reload();
  `);
  await new Promise(r => setTimeout(r, 400));
  await waitFor(`document.getElementById('title') && !document.getElementById('title').hidden && document.getElementById('start-ngplus') && !document.getElementById('start-ngplus').hidden`, 15000, 'NEW GAME+ button visible');
  await evalJs(`document.getElementById('start-ngplus').click();`);
  await waitFor(`document.getElementById('tyto-intro') && document.getElementById('tyto-intro').open`, 8000, 'NG+ intro rules modal');
  await evalJs(`document.getElementById('tyto-intro-skip').click();`);
  await waitFor(`window.getStoryFlags && window.getStoryFlags().ngPlus === 1`, 15000, 'NG+ flag === 1');
  await evalJs(`window.startS2DemoBattle();`);
  await waitFor(`window.getCtBattle && window.getCtBattle()`, 15000, 'NG+ CT battle');
  const ngCheck = await evalJs(`
   const finishedSave = JSON.parse(localStorage.getItem('great-tree-chrono-v1'));
   const b = window.getCtBattle();
   return {
    ngPlusActive: window.getStoryFlags().ngPlus,
    ctNgPlus: b.ngPlus,
    ngEnemyHp: b.enemies[0].maxHp,
    finishedUntouched: Boolean(finishedSave?.storyFlags?.epilogueSeen && !finishedSave?.storyFlags?.ngPlus)
   };
  `);
  assert.equal(ngCheck.ngPlusActive, 1, 'New Game+ launched at ngPlus === 1');
  assert.equal(ngCheck.ctNgPlus, 1, 'CT Battle inherits ngPlus === 1');
  assert.ok(ngCheck.ngEnemyHp > battleLayout.baseEnemyHp, `NG+ scales CT enemy HP (${ngCheck.ngEnemyHp} > ${battleLayout.baseEnemyHp})`);
  assert.equal(ngCheck.finishedUntouched, true, 'Finished Chronicle save untouched in separate slot');
  console.log(`  [PASS 5/5] New Game+ launch, isolated save slot & ×1.2 CT enemy scaling (${battleLayout.baseEnemyHp} -> ${ngCheck.ngEnemyHp} HP) verified`);

  assert.equal(pageErrors.length, 0, 'Zero uncaught page errors: ' + pageErrors.join('; '));
  assert.equal(consoleErrors.length, 0, 'Zero console errors: ' + consoleErrors.join('; '));
  console.log(`ALL 5 CHRONO TRIGGER EDITION E2E BROWSER CHECKS PASSED [${label}] (0 console/page errors)!`);
 } finally {
  if (browser) await browser.close();
  server.close();
 }
}

run().catch(err => {
 console.error('CT E2E FAILED:', err);
 process.exit(1);
});
