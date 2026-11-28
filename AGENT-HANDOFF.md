# Agent Handoff · Guardians of the Great Tree · Chrono Trigger Edition (ATB 2.0)

This folder contains the **complete, working, tested codebase** for **Guardians of the Great Tree: Chrono Trigger Edition** (`BUILD_ID = "v6.0-chrono-edition"`).

## Quick Start for an AI Agent

- **GitHub Repository (Chrono Trigger Edition):** `https://github.com/stevejorton-cmd/guardians-of-the-great-tree-ct` (branch `main`, release binaries on `release-ct-2026-11-27`)
- **Original Tactical RPG Repository (separate, untouched v6):** `https://github.com/stevejorton-cmd/guardians-of-the-great-tree`
- **Full Runnable Archive in this Drive Folder:** Unzip `guardians-chrono-edition-full-repo.zip` to get all source code **plus** all 704 painted `.webp` art assets and `.mp4` cutscenes (`assets/` + `docs/act-1-cutscenes/clips/`).
- **Direct Code Inspection:** All 31 source, data, test, and build files are also uploaded individually right here at the top level of this folder so you can read them without unzipping.

## Build & Verification Commands (Node.js 22+)

```bash
# 1. Build both editions (Offline single-file HTML + Online Cloudflare Pages dist/)
node build.mjs
node build.mjs --online

# 2. Run all unit & audio & map connectivity tests (21 unit + 10 music + Tyto loops)
node --test ct-battle.test.mjs test_forge.mjs test_ngplus.mjs test_quests.mjs
node music.test.mjs
node test_tyto_loops.mjs

# 3. Run the 33-battle Chrono Trigger ATB balance simulator
node ct-balance-sim.mjs

# 4. Run headless Chrome E2E verification on BOTH builds (requires google-chrome)
node ct-e2e-browser.cjs
GUARDIANS_ONLINE=1 node ct-e2e-browser.cjs
```

## Architecture Map

| File | Role |
|---|---|
| `ct-battle.mjs` | **Pure, zero-DOM Chrono Trigger ATB 2.0 combat engine.** Continuous AGI-driven ATB gauges, WAIT/ACTIVE modes, 3-owl Active Trio + 75% bench EXP, dynamic enemy roaming, spatial AoE geometry (`circle`, `line`, `all_enemies`, `all_allies`), Single/Dual/Triple/Quad Techs (including all 12 S5 promotion techs), Fleck Braziers, Siege Lanterns + Relight, Metal Beak Iron Mask + recurring interruptible `IRON SWOOP` telegraph, Trial grading, and NG+ `×1.2` scaling. |
| `app.mjs` | Main game runtime: exploration, cutscenes, dialogue, Band Modal (`ACTIVE TRIO` switcher, Forge, Promotions, Folios, Bestiary), Campfire Gathering, WebAudio SFX (`sfx.atbReady`, `sfx.combo`, `sfx.interrupt`, `sfx.warn`, elemental SFX), and the **Chrono Trigger ATB Battle Controller** (`startCtBattleFromState`, animated SVG Spell VFX `#ct-vfx-svg`, physical owl flight-dash/combo choreography, screen-shake/flash, painted combo cut-ins, Victory UI). Isolated save slot: `great-tree-chrono-v1`. |
| `index.html` & `style.css` | Complete UI shell including `#ct-battle-stage` (sapphire Chrono Trigger windows, `#ct-aoe-svg` targeting preview, `#ct-vfx-svg` animated spell VFX, `#ct-party-box` 3-owl HP/MP/ATB bars, `#ct-combo-cutin` overlay). |
| `build.mjs` & `packs.config.json` | Zero-dependency bundler producing self-contained `Guardians-Chrono-Edition.html` (offline) and Cloudflare Pages `dist/` (online, 6 chapter packs + `_headers` + `packs.json`). **Rule:** Keep all `export` declarations at column 0 so `build.mjs`'s `strip()` regex bundles cleanly. |
| `chapter.mjs` | World zones, character cast/sprites, enemy archetypes, accessories, and all 33 battle specs (`chapters`, `tytoScuffle`, `ARC_BATTLES`, `SIEGE_BATTLES`, `ENCOUNTER_BATTLES`, `TRIAL_BATTLES`, `QUEST_BATTLES`). |
| `act1-scenes.mjs`, `act2-scenes.mjs`, `act3-scenes.mjs` | Full Act I–III storyline dialogue, 13 Lore Folios, Siege dialogue, and Epilogue Chronicle. **Keep dialogue text verbatim.** |
| `encounters-v6.mjs`, `quests-v6.mjs`, `promotions-v6.mjs`, `bonds-v6.mjs`, `forge-and-finale-v6.mjs` | Finalized v6 story/progression data tables (encounters, Parliament Trials, 6 personal quests, 14 promotion classes & 12 promotion techs, 10 bond pairs & campfire scenes, Bubo's Forge recipes, owl leitmotifs, NG+ callbacks). |
| `bond-and-world.mjs` | Pure state helpers for hearths, consequences, bonds, personal quests, Forge crafting/drops, and New Game+. |
| `explore-motion.mjs` | Continuous Chrono-style exploration movement, smooth camera rig, NPC walkers, and visible patrol ambush/spotted detection. |
| `music.mjs` | Procedural WebAudio orchestral score engine (11 themes + 7 owl leitmotifs). **Rule:** Must remain strictly zero-import (`music.test.mjs` enforces this). |
| `engine.mjs` | Legacy tactical helper module kept for shared `gradeTrial`, `effectiveDefeatMode`, and unit-test compatibility; all live gameplay combat runs through `ct-battle.mjs`. |

## Current Verified Baseline (2026-11-27)
- Unit tests: `21/21` passing (`ct-battle.test.mjs`, `test_forge.mjs`, `test_ngplus.mjs`, `test_quests.mjs`)
- Music tests: `10/10` passing (`music.test.mjs`) + Tyto Forest loop connectivity passing
- Balance simulator: `33/33` battles won (`ct-balance-sim.mjs`)
- Headless Chrome E2E: `5/5` passing on offline build, `5/5` passing on online build, `0` console/page errors
