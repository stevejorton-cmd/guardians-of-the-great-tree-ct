# Guardians of the Great Tree · Chrono Trigger Edition

A complete **Chrono Trigger–style Active Time Battle (ATB 2.0)** edition of *Guardians of the Great Tree* — replacing the Shining Force / Dark Deity tile-grid combat with seamless on-map real-time ATB combat while keeping 100% of the story, dialogue, painted artwork, exploration, personal quests, campfires, bonds, Bubo's Forge, Lv 7 promotions, Parliament Trials, 3-stage Siege, Epilogue, procedural music + owl leitmotifs, and New Game+.

## What's New in the Chrono Trigger Edition

- **Zero Tile Grid — Seamless On-Map ATB 2.0:** Combat unfolds directly on the painted battlefield with continuous AGI-driven ATB gauges (`0..100%`).
- **WAIT Mode (Default) & ACTIVE Mode:** In **WAIT** mode, all timers freeze while you browse Techs, Items, or aim a spatial AoE. Toggle **ACTIVE** mode anytime in the top battle bar or Guide for pure real-time pressure.
- **Classic 3-Owl Active Trio + 75% Bench EXP:** Swap any 3 of your recruited owls into the Active Trio anytime in **BAND → ACTIVE TRIO**. Benched owls automatically earn **75% EXP** after every victory so nobody falls behind.
- **Dynamic Enemy Movement & Spatial AoE Techs:** Enemies roam across the arena. Aim **Circle** (`Gust Slash`, `Star Echo`, `Great Grey Slam`, `Sand Blind`) and **Line** (`Scholar’s Gale`, `Frost Dive`) Techs with live glowing SVG targeting overlays!
- **Synchronized Dual, Triple & Quad Techs:** Wait until 2 or 3 bonded owls reach **100% ATB** to unleash combo Techs (`Echoing Gale`, `Star Talon`, `Canyon Wall`, `Embers of Ga’Hoole`, `Hearth and Star`, `Ember Echelon`, and `Band of Four`) with painted cut-ins and owl leitmotif stingers.
- **Boss Telegraphs & All v6 Mechanics:** Metal Beak wears his **Iron Mask** (shattered by Dual/Triple/Quad Techs or crits) and telegraphs **IRON SWOOP** below 50% HP (interruptible by Stun like Gylfie's `Star Echo`!). Includes Fleck Braziers, Siege Lantern-Hollows + Soren's `Relight`, Ambush/Spotted ATB starts, Bubo's Forge, Lv 7 Promotions, Parliament Trials, and New Game+ (`×1.2` enemy scaling).

## Playing & Building

- **Mac / Offline:** Double-click `Guardians-Chrono-Edition.html` (completely self-contained single HTML file).
- **Online (Cloudflare Pages):** Build with `node build.mjs --online` and upload the contents of `dist/` (see [DEPLOY.md](./DEPLOY.md)).
- **Tests:**
  - Unit tests: `node --test ct-battle.test.mjs test_forge.mjs test_ngplus.mjs test_quests.mjs && node music.test.mjs && node test_tyto_loops.mjs`
  - Browser E2E (Offline): `node ct-e2e-browser.cjs`
  - Browser E2E (Online): `GUARDIANS_ONLINE=1 node ct-e2e-browser.cjs`
