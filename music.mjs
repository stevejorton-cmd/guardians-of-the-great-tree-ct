/* ============================================================================
 * GUARDIANS OF THE GREAT TREE — ORCHESTRAL WEBAUDIO SCORE ENGINE (music.mjs)
 * Pure zero-dependency WebAudio API synthesizer & multi-section fantasy score.
 * Designed for offline single-file HTML play and headless Node test safety.
 * ============================================================================ */

const NOTE_SEMITONES = {
 C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11
};

export function noteToMidi(note) {
 if (note == null || note === '-' || note === 'R' || note === '') return null;
 if (typeof note === 'number') return Number.isFinite(note) ? note : null;
 const m = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(note).trim());
 if (!m) throw new Error(`Invalid note name: ${note}`);
 const base = NOTE_SEMITONES[m[1].toUpperCase()];
 const acc = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0;
 const oct = parseInt(m[3], 10);
 return (oct + 1) * 12 + base + acc;
}

export function midiToFreq(midi) {
 return 440 * Math.pow(2, (midi - 69) / 12);
}

/* ---------- THEME METADATA & ALIASES ---------- */

export const MUSIC_THEMES = {
 title: {
  id: 'title',
  title: 'The Great Tree Legend',
  key: 'D Major / Lydian',
  tempo: 76,
  meter: '3/4',
  beatsPerBar: 3,
  bars: 24,
  crossfadeMs: 1600,
  mood: 'Mythic, reverent, storybook wonder',
  description: 'Celtic harp arpeggios, noble French horn, and warm strings introducing the Ga’Hoole Legend leitmotif.',
  scenes: ['Title Screen', 'Intro Storybook', 'Chapter Cards']
 },
 folio_lore: {
  id: 'folio_lore',
  title: 'Ember of King Hoole',
  key: 'G Lydian',
  tempo: 68,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 16,
  crossfadeMs: 1400,
  mood: 'Ancient, luminous, hushed reverence',
  description: 'Delicate harp, starlight celesta halo, and distant wooden flute singing the ancient ember motif for Lore Folios.',
  scenes: ['Lore Folios', 'Star-Carved Stone', 'Ga’Hoole Chronicles']
 },
 tyto_home: {
  id: 'tyto_home',
  title: 'The Warmth of Tyto Hollow',
  key: 'D Major / Bm',
  tempo: 84,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 24,
  crossfadeMs: 1500,
  mood: 'Warm, tender, nostalgic',
  description: 'Soren’s Theme on wooden flute, Celtic harp, and singing solo cello — cozy twilight warmth in the family fir hollow.',
  scenes: ['H1 The Noisy End of the Hollow', 'H2 Eglantine’s Star', 'H3 Home Bough', 'H4 Three Mouthfuls', 'H9 Evening of First Meat']
 },
 tyto_adventure: {
  id: 'tyto_adventure',
  title: 'Three Boughs of Tyto',
  key: 'G Major',
  tempo: 288,
  meter: '6/8',
  beatsPerBar: 6,
  bars: 32,
  crossfadeMs: 1400,
  mood: 'Epic, upbeat, lilting fantasy adventure',
  description: 'Buoyant 6/8 Celtic fantasy adventure with soaring flute, joyful harp, French horn lift, and lively bodhrán pulse.',
  scenes: ['H6 Brook Clearing', 'H7 Pebble Bank', 'H8 High Fir Boughs', 'Tyto Exploration']
 },
 scuffle: {
  id: 'scuffle',
  title: 'Wings Up at the Brook',
  key: 'A Dorian',
  tempo: 132,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 24,
  crossfadeMs: 1200,
  mood: 'Spirited, playful, heroic tussle',
  description: 'Nimble Dorian strings, cheeky flute leaps, heroic horn tags, and crisp frame drum for the non-lethal young-owl scuffle.',
  scenes: ['H5 Trouble at the Brook (tytoScuffle)']
 },
 capture_night: {
  id: 'capture_night',
  title: 'Over the Dark Firs',
  key: 'D Minor',
  tempo: 72,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 20,
  crossfadeMs: 1500,
  mood: 'Tense, breathless, heartrending',
  description: 'Trembling cello pedal, heartbeat timpani, and a minor-key echo of Soren’s Theme on solo flute as night closes in.',
  scenes: ['H10 The Outer Bough & Fall', 'H11 Under the Roots', 'H12 Transport & Gylfie', 'Empty Hollow Revisit']
 },
 st_aggie_gloom: {
  id: 'st_aggie_gloom',
  title: 'The Light That Watches',
  key: 'C Minor',
  tempo: 66,
  meter: '3/4',
  beatsPerBar: 3,
  bars: 24,
  crossfadeMs: 1600,
  mood: 'Cold, haunting, deeply soulful',
  description: 'Glassy moonlight celesta, hollow sparse harp, and an aching solo cello lament for the St. Aegolius ledges and Pellet Pits.',
  scenes: ['A1 Intake', 'A2 Separate Rows', 'A3 Moon-Blinking Puzzle', 'A4 Pellet Pits', 'A5 Two Homes in the Dark', 'A10 What It Costs']
 },
 grimble_hope: {
  id: 'grimble_hope',
  title: 'A Feather Over the Crack',
  key: 'F Major',
  tempo: 88,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 24,
  crossfadeMs: 1500,
  mood: 'Captivating, quietly soaring hope',
  description: 'Shimmering rising celesta updrafts and earnest cello building into an uplifting French horn bloom as flight awakens.',
  scenes: ['A6 Watchtower & Stars', 'A7 Feather Over the Crack', 'A8–A9 Flight Lessons', 'A12 Plan in the Grit', 'Great Tree']
 },
 canyon_stand: {
  id: 'canyon_stand',
  title: 'Grimble’s Stand in the Narrows',
  key: 'E Minor',
  tempo: 120,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 24,
  crossfadeMs: 1250,
  mood: 'Dramatic, sweeping, heartrending heroism',
  description: 'Urgent string ostinato, thunderous timpani, and a soaring tragic French horn & cello lament for Grimble’s sacrifice and escape.',
  scenes: ['A14 Signal to Go', 'C1–C2 Grimble Steps Into the Light', 'C3–C4 Canyon Escape Battle', 'Chapter Battles']
 },
 canyon_flight: {
  id: 'canyon_flight',
  title: 'Wind Beneath the Wing',
  key: 'D Major',
  tempo: 74,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 24,
  crossfadeMs: 1800,
  mood: 'Heartrending beauty, release, catharsis',
  description: 'Radiant, slow return of Soren’s Theme on solo cello and soaring flute over shimmering harp and warm orchestral swells.',
  scenes: ['C5 Over the Canyon Updraft', 'C6 Outer Ledge Quiet Exchange', 'Victory Reflection']
 },
 oasis_stars: {
  id: 'oasis_stars',
  title: 'Star-Mirror Oasis',
  key: 'A Major',
  tempo: 76,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 24,
  crossfadeMs: 1700,
  mood: 'Serene, captivating, starlit wonder',
  description: 'Sparkling starlight celesta over warm desert-night strings, lyrical flute/cello duet, and a distant Ga’Hoole horn beckoning east.',
  scenes: ['C7 Star-Mirror Oasis', 'Brother Barnabus', 'Campfire Rest', 'Kuneer Dusk']
 },
 siege_drums: {
  id: 'siege_drums',
  title: 'Drums on the Shingle',
  key: 'D Minor / Dorian',
  tempo: 112,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 20,
  crossfadeMs: 1300,
  mood: 'Fierce, rallying, war-drum resolve',
  description: 'Relentless low drum ostinato with brassy fragments of Twilight’s march blazing over Siege Stages 1–2.',
  scenes: ['Siege Stage 1: Hoolemere Picket', 'Siege Stage 2: Flight Deck']
 },
 metal_beak: {
  id: 'metal_beak',
  title: 'Iron Mask in the Hollow',
  key: 'D Minor',
  tempo: 88,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 20,
  crossfadeMs: 1400,
  mood: 'Dread, heavy, tragic reckoning',
  description: 'Soren’s motif recast in dark D minor, slower and heavier, ending on a falling note for Siege Stage 3.',
  scenes: ['Siege Stage 3: Council Hollow', 'Metal Beak Boss']
 },
 dawn_over_the_tree: {
  id: 'dawn_over_the_tree',
  title: 'Dawn Over the Great Tree',
  key: 'D Major',
  tempo: 72,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 20,
  crossfadeMs: 1700,
  mood: 'Unhurried, luminous, hard-won peace',
  description: 'Eglantine’s lullaby blossoming into Soren’s motif in full unhurried major for the Siege epilogue.',
  scenes: ['Epilogue: Dawn Over the Tree', 'Chronicle Cards']
 },
 motif_soren: {
  id: 'motif_soren',
  isMotif: true,
  owl: 'soren',
  title: 'Soren’s Leitmotif',
  key: 'D Major',
  tempo: 360,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 3,
  durationSec: 2.0,
  crossfadeMs: 400,
  mood: 'hopeful, rising',
  timbre: 'horn',
  description: 'Rising fourths on noble horn and wooden flute for Soren.',
  notes: [[1, 1], [4, 1], [5, 1], [8, 1], [7, 2], [5, 2], [4, 1], [5, 3]],
  scenes: ['Dual/Triple-Tech', 'Promotion', 'Campfire Heart-to-Heart']
 },
 motif_gylfie: {
  id: 'motif_gylfie',
  isMotif: true,
  owl: 'gylfie',
  title: 'Gylfie’s Leitmotif',
  key: 'D Major',
  tempo: 240,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 2,
  durationSec: 2.0,
  crossfadeMs: 400,
  mood: 'quick, bright',
  timbre: 'celesta',
  description: 'A high quick starlight arpeggio on celesta and flute for Gylfie.',
  notes: [[5, 0.5], [8, 0.5], [10, 0.5], [8, 0.5], [5, 0.5], [8, 0.5], [12, 1], [10, 2], [8, 2]],
  scenes: ['Dual/Triple-Tech', 'Promotion', 'Campfire Heart-to-Heart']
 },
 motif_twilight: {
  id: 'motif_twilight',
  isMotif: true,
  owl: 'twilight',
  title: 'Twilight’s Leitmotif',
  key: 'F Major',
  tempo: 240,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 2,
  durationSec: 2.0,
  crossfadeMs: 400,
  mood: 'brassy march',
  timbre: 'horn',
  description: 'A brassy battle-march on French horn and war drum for Twilight.',
  notes: [[1, 1], [1, 0.5], [1, 0.5], [5, 2], [4, 1], [3, 1], [2, 1], [1, 1]],
  scenes: ['Dual/Triple-Tech', 'Promotion', 'Campfire Heart-to-Heart']
 },
 motif_digger: {
  id: 'motif_digger',
  isMotif: true,
  owl: 'digger',
  title: 'Digger’s Leitmotif',
  key: 'D Major (low)',
  tempo: 480,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 4,
  durationSec: 2.0,
  crossfadeMs: 400,
  mood: 'low, steady',
  timbre: 'cello',
  description: 'A low steady ostinato one octave down on resonant cello for Digger.',
  notes: [[1, 2], [5, 2], [1, 2], [4, 2], [1, 2], [5, 2], [1, 4]],
  scenes: ['Dual/Triple-Tech', 'Promotion', 'Campfire Heart-to-Heart']
 },
 motif_otulissa: {
  id: 'motif_otulissa',
  isMotif: true,
  owl: 'otulissa',
  title: 'Otulissa’s Leitmotif',
  key: 'A Major',
  tempo: 270,
  meter: '3/4',
  beatsPerBar: 3,
  bars: 3,
  durationSec: 2.0,
  crossfadeMs: 400,
  mood: 'stately minuet, 3/4',
  timbre: 'harp',
  description: 'A stately triple-time minuet on harp and strings for Otulissa.',
  notes: [[5, 1], [6, 0.5], [5, 0.5], [4, 1], [3, 1], [4, 1], [5, 1], [1, 3]],
  scenes: ['Dual/Triple-Tech', 'Promotion', 'Campfire Heart-to-Heart']
 },
 motif_primrose: {
  id: 'motif_primrose',
  isMotif: true,
  owl: 'primrose',
  title: 'Primrose’s Leitmotif',
  key: 'G Major',
  tempo: 180,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 2,
  durationSec: 2.0,
  crossfadeMs: 400,
  mood: 'lilting pipe',
  timbre: 'flute',
  description: 'A light lilting pipe tune on wooden flute and harp for Primrose.',
  notes: [[3, 0.5], [5, 0.5], [6, 1], [5, 0.5], [3, 0.5], [2, 1], [3, 2]],
  scenes: ['Dual/Triple-Tech', 'Promotion', 'Campfire Heart-to-Heart']
 },
 motif_eglantine: {
  id: 'motif_eglantine',
  isMotif: true,
  owl: 'eglantine',
  title: 'Eglantine’s Leitmotif',
  key: 'D Major',
  tempo: 400,
  meter: '4/4',
  beatsPerBar: 4,
  bars: 4,
  durationSec: 2.1,
  crossfadeMs: 400,
  mood: 'lullaby',
  timbre: 'celesta',
  description: 'A tender lullaby on celesta and harp — the tune Marella sang.',
  notes: [[5, 2], [3, 1], [4, 1], [5, 2], [3, 2], [2, 2], [1, 4]],
  scenes: ['Dual/Triple-Tech', 'Promotion', 'Campfire Heart-to-Heart']
 }
};

export const MUSIC_THEME_LIST = Object.values(MUSIC_THEMES).filter(t => !t.isMotif);

export const MUSIC_MOTIFS = ['soren', 'gylfie', 'twilight', 'digger', 'otulissa', 'primrose', 'eglantine'];

export const MUSIC_ALIASES = {
 // Prompt legacy aliases
 menu: 'title',
 lore: 'folio_lore',
 folio: 'folio_lore',
 home: 'tyto_home',
 nest: 'tyto_home',
 familyNest: 'tyto_home',
 explore: 'tyto_adventure',
 forest: 'tyto_adventure',
 tyto: 'tyto_adventure',
 daylight: 'tyto_adventure',
 battle: 'canyon_stand',
 combat: 'canyon_stand',
 canyon: 'canyon_stand',
 fire: 'canyon_stand',
 siege: 'siege_drums',
 siegePicket: 'siege_drums',
 siegeFlightDeck: 'siege_drums',
 siegeCouncilHollow: 'metal_beak',
 metalBeak: 'metal_beak',
 epilogue: 'dawn_over_the_tree',
 dawn: 'dawn_over_the_tree',
 camp: 'oasis_stars',
 desert: 'oasis_stars',
 oasis: 'oasis_stars',
 victory: 'canyon_flight',
 flight: 'canyon_flight',
 glide: 'canyon_flight',
 defeat: 'st_aggie_gloom',
 gloom: 'st_aggie_gloom',
 stAggie: 'st_aggie_gloom',
 pits: 'st_aggie_gloom',
 greatTree: 'grimble_hope',
 tree: 'grimble_hope',
 hope: 'grimble_hope',
 night: 'capture_night',
 capture: 'capture_night',
 // Legacy app.mjs cue IDs
 '01-two-from-the-branch': 'tyto_home',
 '02-the-light-that-watches': 'st_aggie_gloom',
 '03-a-wings-width': 'grimble_hope',
 '04-fly-the-fissure': 'canyon_stand',
 '05-sand-under-wings': 'canyon_stand',
 '06-the-empty-hollow': 'capture_night',
 '07-room-to-stretch': 'canyon_flight'
};

export function resolveThemeId(name) {
 if (!name || typeof name !== 'string') return 'tyto_home';
 const trimmed = name.trim();
 if (MUSIC_THEMES[trimmed]) return trimmed;
 if (MUSIC_ALIASES[trimmed]) return MUSIC_ALIASES[trimmed];
 const lower = trimmed.toLowerCase();
 for (const key of Object.keys(MUSIC_THEMES)) {
  if (key.toLowerCase() === lower) return key;
 }
 for (const [alias, target] of Object.entries(MUSIC_ALIASES)) {
  if (alias.toLowerCase() === lower) return target;
 }
 return 'tyto_home';
}

/* ---------- COMPOSITIONAL HELPERS ---------- */

function createBuilder(meta) {
 const beatSec = 60 / meta.tempo;
 const totalBeats = meta.bars * meta.beatsPerBar;
 const loopDurationSec = totalBeats * beatSec;
 const events = [];

 function push(beat, note, durBeats, inst, vel = 0.72, pan = 0, expr = 'normal') {
  const midi = noteToMidi(note);
  if (midi == null) return;
  if (!Number.isFinite(beat) || !Number.isFinite(durBeats) || durBeats <= 0) return;
  const clampedBeat = Math.max(0, beat);
  if (clampedBeat >= totalBeats) return;
  const clampedVel = Math.max(0.05, Math.min(1, vel));
  events.push({
   time: clampedBeat * beatSec,
   dur: Math.max(0.04, durBeats * beatSec),
   midi,
   freq: midiToFreq(midi),
   vel: clampedVel,
   inst,
   pan: Math.max(-0.9, Math.min(0.9, pan)),
   expr
  });
 }

 function phrase(startBar, inst, items, { vel = 0.75, pan = 0, expr = 'legato', offsetBeats = 0, legato = 0.96 } = {}) {
  let cursor = startBar * meta.beatsPerBar + offsetBeats;
  for (const item of items) {
   const [note, dur, vScale = 1, itemExpr = expr] = item;
   if (note && note !== '-' && note !== 'R') {
    push(cursor, note, dur * legato, inst, vel * vScale, pan, itemExpr);
   }
   cursor += dur;
  }
  return cursor;
 }

 function chords(startBar, inst, prog, { vel = 0.56, pan = 0, strum = 0.04, overlap = 1.03, expr = 'warm' } = {}) {
  let cursor = startBar * meta.beatsPerBar;
  for (const entry of prog) {
   const [bars, notes, vScale = 1] = entry;
   const durBeats = bars * meta.beatsPerBar;
   if (Array.isArray(notes)) {
    notes.forEach((n, idx) => {
     const spread = notes.length > 1 ? ((idx / (notes.length - 1)) - 0.5) * 0.45 : 0;
     push(cursor + idx * strum, n, Math.max(0.25, durBeats * overlap - idx * strum), inst, vel * vScale, pan + spread, expr);
    });
   }
   cursor += durBeats;
  }
 }

 function arp(startBar, inst, prog, pattern, stepBeats, { vel = 0.62, pan = 0, gate = 1.65, expr = 'pluck', accent = null } = {}) {
  let cursor = startBar * meta.beatsPerBar;
  for (const entry of prog) {
   const [bars, notes, vScale = 1] = entry;
   const durBeats = bars * meta.beatsPerBar;
   const steps = Math.round(durBeats / stepBeats);
   for (let s = 0; s < steps; s++) {
    const pIdx = pattern[s % pattern.length];
    if (pIdx != null && pIdx >= 0 && Array.isArray(notes) && notes.length) {
     const n = notes[pIdx % notes.length];
     const acc = accent ? (accent[s % accent.length] ?? 1) : (s % meta.beatsPerBar === 0 ? 1.12 : 0.88);
     const spread = notes.length > 1 ? (((pIdx % notes.length) / (notes.length - 1)) - 0.5) * 0.55 : 0;
     push(cursor + s * stepBeats, n, stepBeats * gate, inst, vel * vScale * acc, pan + spread, expr);
    }
   }
   cursor += durBeats;
  }
 }

 function bass(startBar, inst, prog, patternBeats, { vel = 0.72, pan = 0.06, expr = 'warm', gate = 0.96 } = {}) {
  let cursor = startBar * meta.beatsPerBar;
  for (const entry of prog) {
   const [bars, rootOrList, vScale = 1] = entry;
   const durBeats = bars * meta.beatsPerBar;
   if (patternBeats) {
    let local = 0;
    let idx = 0;
    const notes = Array.isArray(rootOrList) ? rootOrList : [rootOrList];
    while (local < durBeats - 0.001) {
     const step = patternBeats[idx % patternBeats.length];
     const d = Math.min(step, durBeats - local);
     const n = notes[idx % notes.length];
     if (n && n !== '-') push(cursor + local, n, d * gate, inst, vel * vScale * (local === 0 ? 1.08 : 0.92), pan, expr);
     local += step;
     idx++;
    }
   } else {
    const n = Array.isArray(rootOrList) ? rootOrList[0] : rootOrList;
    if (n && n !== '-') push(cursor, n, durBeats * gate, inst, vel * vScale, pan, expr);
   }
   cursor += durBeats;
  }
 }

 function perc(startBar, barCount, hits, { vel = 0.65, pan = 0 } = {}) {
  for (let b = 0; b < barCount; b++) {
   const barStart = (startBar + b) * meta.beatsPerBar;
   for (const hit of hits) {
    const [offset, note, dur, vScale = 1, kind = 'bodhran'] = hit;
    if (offset < meta.beatsPerBar) {
     push(barStart + offset, note, dur, 'perc', vel * vScale, pan, kind);
    }
   }
  }
 }

 function finish() {
  events.sort((a, b) => a.time - b.time || a.midi - b.midi);
  return {
   id: meta.id,
   meta,
   beatSec,
   totalBeats,
   loopDurationSec,
   events
  };
 }

 return { push, phrase, chords, arp, bass, perc, finish };
}

/* ---------- 11 COMPOSED MULTI-SECTION ORCHESTRAL THEMES ---------- */

function buildTitle() {
 const b = createBuilder(MUSIC_THEMES.title); // 3/4, 76 BPM, 24 bars — D Major / Lydian
 const progA = [
  [2, ['D3', 'A3', 'D4', 'F#4', 'A4']],
  [2, ['G2', 'D3', 'G3', 'B3', 'D4', 'F#4']],
  [2, ['A2', 'E3', 'A3', 'C#4', 'E4']],
  [2, ['D3', 'A3', 'D4', 'E4', 'F#4']]
 ];
 const progA2 = [
  [2, ['B2', 'F#3', 'B3', 'D4', 'F#4']],
  [2, ['G2', 'D3', 'G3', 'B3', 'D4']],
  [2, ['E2', 'B2', 'E3', 'G3', 'B3']],
  [2, ['A2', 'E3', 'A3', 'D4', 'E4']]
 ];
 const progB = [
  [2, ['G2', 'D3', 'G3', 'B3', 'C#4', 'F#4']], // Lydian gleam!
  [2, ['F#2', 'C#3', 'F#3', 'A3', 'E4']],
  [2, ['B2', 'F#3', 'B3', 'D4', 'A4']],
  [1, ['G2', 'D3', 'G3', 'B3']],
  [1, ['A2', 'E3', 'A3', 'C#4']]
 ];

 // Harp foundation throughout (waltz arpeggios)
 b.arp(0, 'harp', progA, [0, 1, 2, 3, 4, 3], 0.5, { vel: 0.62, pan: -0.22, gate: 2.2 });
 b.arp(8, 'harp', progA2, [0, 1, 2, 3, 4, 2], 0.5, { vel: 0.66, pan: -0.22, gate: 2.2 });
 b.arp(16, 'harp', progB, [0, 1, 2, 3, 4, 3], 0.5, { vel: 0.7, pan: -0.2, gate: 2.3 });

 // Lush string choir
 b.chords(0, 'strings', [
  [2, ['D3', 'A3', 'F#4'], 0.72], [2, ['G3', 'B3', 'D4'], 0.75],
  [2, ['A3', 'C#4', 'E4'], 0.74], [2, ['D3', 'A3', 'F#4'], 0.78]
 ], { vel: 0.54, pan: 0.05 });
 b.chords(8, 'strings', [
  [2, ['B2', 'F#3', 'D4', 'F#4'], 0.85], [2, ['G2', 'D3', 'B3', 'D4'], 0.88],
  [2, ['E3', 'G3', 'B3', 'E4'], 0.84], [2, ['A2', 'E3', 'A3', 'C#4'], 0.9]
 ], { vel: 0.62, pan: 0.02 });
 b.chords(16, 'strings', [
  [2, ['G2', 'D3', 'B3', 'F#4'], 0.94], [2, ['F#2', 'C#3', 'A3', 'E4'], 0.9],
  [2, ['B2', 'F#3', 'D4', 'A4'], 0.95], [1, ['G2', 'D3', 'B3', 'D4'], 0.88], [1, ['A2', 'E3', 'C#4', 'E4'], 0.92]
 ], { vel: 0.66, pan: 0 });

 // A (bars 0-7): Flute whispers the Ga'Hoole Legend Motif
 b.phrase(0, 'flute', [
  ['-', 1], ['D4', 1, 0.85], ['A4', 1, 0.95],
  ['A4', 2, 1.0], ['G4', 0.5, 0.85], ['F#4', 0.5, 0.85],
  ['B4', 2.5, 1.0], ['A4', 0.5, 0.88],
  ['F#4', 2, 0.92], ['D4', 1, 0.82],
  ['E4', 2, 0.92], ['F#4', 1, 0.95],
  ['A4', 2, 1.0], ['G4', 1, 0.9],
  ['F#4', 3, 0.95], ['-', 3]
 ], { vel: 0.76, pan: -0.18, expr: 'lyrical' });

 // A2 (bars 8-15): Noble French Horn takes the Ga'Hoole Legend Motif!
 b.phrase(8, 'horn', [
  ['D4', 1, 0.88], ['A4', 2, 1.0],
  ['B4', 1.5, 1.0], ['A4', 0.5, 0.9], ['F#4', 1, 0.92],
  ['G4', 2, 0.96], ['A4', 1, 0.95],
  ['B4', 2, 1.0], ['D5', 1, 1.05],
  ['B4', 2, 0.96], ['G4', 1, 0.9],
  ['F#4', 1.5, 0.92], ['G4', 0.5, 0.88], ['A4', 1, 0.95],
  ['E4', 3, 0.92], ['A4', 2.5, 0.96], ['-', 0.5]
 ], { vel: 0.84, pan: 0.14, expr: 'noble' });

 // Singing solo cello counter-melody in A2 & B
 b.phrase(8, 'cello', [
  ['B2', 3, 0.85], ['D3', 2, 0.92], ['F#3', 1, 0.9],
  ['G3', 2.5, 0.95], ['F#3', 0.5, 0.86], ['D3', 3, 0.88],
  ['E3', 2, 0.9], ['G3', 1, 0.92], ['B3', 2, 0.96], ['G3', 1, 0.88],
  ['A3', 3, 0.94], ['E3', 2.5, 0.85], ['-', 0.5]
 ], { vel: 0.74, pan: 0.24, expr: 'soulful' });

 // B (bars 16-23): Soaring Lydian crest — Horn + Flute octave glow + Starlight Celesta
 b.phrase(16, 'horn', [
  ['G4', 1, 0.9], ['A4', 1, 0.95], ['B4', 1, 1.0],
  ['C#5', 2, 1.05], ['D5', 1, 1.08],
  ['C#5', 2, 1.0], ['A4', 1, 0.94],
  ['F#4', 2.5, 0.92], ['-', 0.5],
  ['D5', 2, 1.05], ['C#5', 1, 0.96],
  ['B4', 2, 0.98], ['A4', 1, 0.92],
  ['G4', 2, 0.92], ['F#4', 1, 0.88],
  ['E4', 2.5, 0.86], ['-', 0.5]
 ], { vel: 0.86, pan: 0.12, expr: 'noble' });

 b.phrase(16, 'celesta', [
  ['F#5', 1.5, 0.72], ['D5', 1.5, 0.65], ['C#5', 3, 0.75],
  ['A5', 1.5, 0.78], ['E5', 1.5, 0.68], ['C#5', 3, 0.7],
  ['F#5', 2, 0.78], ['D5', 1, 0.68], ['A5', 3, 0.82],
  ['G5', 1.5, 0.72], ['B4', 1.5, 0.65], ['E5', 3, 0.74]
 ], { vel: 0.62, pan: -0.32, expr: 'shimmer' });

 // Deep distant timpani swells on section entries
 b.perc(8, 1, [[0, 'D2', 2.5, 0.65, 'timpani']]);
 b.perc(16, 1, [[0, 'G2', 2.5, 0.72, 'timpani']]);
 b.perc(23, 1, [[2, 'A2', 1.2, 0.52, 'timpani']]);

 return b.finish();
}

function buildFolioLore() {
 const b = createBuilder(MUSIC_THEMES.folio_lore); // 4/4, 68 BPM, 16 bars — G Lydian
 const progA = [
  [2, ['G2', 'D3', 'G3', 'A3', 'B3', 'F#4']],
  [2, ['A2', 'E3', 'A3', 'C#4', 'E4']],
  [2, ['E2', 'B2', 'E3', 'G3', 'B3', 'F#4']],
  [2, ['D2', 'A2', 'D3', 'F#3', 'A3']]
 ];
 const progB = [
  [2, ['C3', 'G3', 'B3', 'D4', 'F#4']],
  [2, ['B2', 'F#3', 'A3', 'D4']],
  [2, ['A2', 'E3', 'G3', 'B3', 'D4']],
  [2, ['D2', 'A2', 'D3', 'G3', 'F#4']]
 ];

 b.arp(0, 'harp', progA, [0, 2, 3, 4, 5, 4, 3, 2], 0.5, { vel: 0.58, pan: -0.25, gate: 2.4 });
 b.arp(8, 'harp', progB, [0, 1, 2, 3, 4, 3, 2, 1], 0.5, { vel: 0.62, pan: -0.22, gate: 2.5 });

 b.chords(0, 'strings', [
  [2, ['G3', 'B3', 'F#4'], 0.65], [2, ['A3', 'C#4', 'E4'], 0.68],
  [2, ['E3', 'B3', 'F#4'], 0.7], [2, ['D3', 'A3', 'F#4'], 0.68]
 ], { vel: 0.48, pan: 0.08 });
 b.chords(8, 'strings', [
  [2, ['C3', 'G3', 'B3', 'F#4'], 0.78], [2, ['B2', 'F#3', 'A3', 'D4'], 0.75],
  [2, ['A2', 'E3', 'G3', 'B3'], 0.72], [2, ['D3', 'A3', 'D4', 'F#4'], 0.76]
 ], { vel: 0.52, pan: 0.06 });

 // Shimmering starlight celesta halo across all 16 bars
 b.phrase(0, 'celesta', [
  ['B5', 2, 0.7], ['F#5', 2, 0.62], ['D5', 4, 0.68],
  ['C#5', 2, 0.65], ['E5', 2, 0.72], ['A5', 4, 0.75],
  ['F#5', 2, 0.7], ['B4', 2, 0.62], ['G5', 4, 0.68],
  ['F#5', 3, 0.72], ['D5', 5, 0.64],
  ['B5', 2, 0.68], ['F#5', 2, 0.62], ['G5', 4, 0.68],
  ['A5', 2, 0.68], ['F#5', 2, 0.62], ['D5', 4, 0.65],
  ['E5', 2, 0.64], ['G5', 2, 0.66], ['B5', 4, 0.7],
  ['A5', 3, 0.7], ['F#5', 4, 0.62], ['-', 1]
 ], { vel: 0.54, pan: 0.34, expr: 'shimmer' });

 // Hushed ancient wooden flute melody in A, joined by distant horn in B
 b.phrase(2, 'flute', [
  ['-', 2], ['A4', 1, 0.85], ['B4', 1, 0.92],
  ['C#5', 3, 0.98], ['B4', 1, 0.86],
  ['B4', 2, 0.9], ['G4', 1, 0.84], ['F#4', 1, 0.88],
  ['E4', 2.5, 0.84], ['D4', 1.5, 0.8],
  ['F#4', 4, 0.9], ['-', 4]
 ], { vel: 0.7, pan: -0.15, expr: 'lyrical' });

 b.phrase(8, 'horn', [
  ['G4', 2, 0.82], ['F#4', 1, 0.85], ['G4', 1, 0.88],
  ['B4', 3, 0.95], ['A4', 1, 0.88],
  ['F#4', 3, 0.9], ['D4', 1, 0.82],
  ['D4', 2, 0.84], ['F#4', 2, 0.88],
  ['E4', 2, 0.86], ['G4', 2, 0.9],
  ['B4', 2, 0.92], ['A4', 2, 0.92],
  ['F#4', 2, 0.92], ['A4', 2, 0.94],
  ['G4', 3, 0.86], ['-', 1]
 ], { vel: 0.7, pan: 0.18, expr: 'noble' });

 b.bass(0, 'cello', [
  [2, 'G2'], [2, 'A2'], [2, 'E2'], [2, 'D2'],
  [2, 'C3'], [2, 'B2'], [2, 'A2'], [2, 'D2']
 ], null, { vel: 0.62, pan: 0.14, expr: 'soulful' });

 return b.finish();
}

function buildTytoHome() {
 const b = createBuilder(MUSIC_THEMES.tyto_home); // 4/4, 84 BPM, 24 bars — D Major / Bm (Soren's Theme!)
 const progA = [
  [1, ['D3', 'A3', 'D4', 'E4', 'F#4']],
  [1, ['C#3', 'A3', 'C#4', 'E4']],
  [1, ['B2', 'F#3', 'B3', 'D4', 'F#4']],
  [1, ['F#2', 'C#3', 'F#3', 'A3', 'C#4']],
  [1, ['G2', 'D3', 'G3', 'B3', 'F#4']],
  [1, ['F#2', 'D3', 'F#3', 'A3', 'D4']],
  [1, ['E2', 'B2', 'E3', 'G3', 'D4']],
  [1, ['A2', 'E3', 'A3', 'D4', 'E4']]
 ];
 const progB = [
  [1, ['B2', 'F#3', 'A3', 'D4', 'F#4']],
  [1, ['F#2', 'C#3', 'A3', 'C#4', 'E4']],
  [1, ['G2', 'D3', 'G3', 'B3', 'F#4']],
  [1, ['F#2', 'D3', 'A3', 'D4']],
  [1, ['E2', 'B2', 'G3', 'B3', 'F#4']],
  [1, ['A2', 'E3', 'G3', 'B3', 'D4']],
  [1, ['G2', 'D3', 'A3', 'B3']],
  [1, ['A2', 'E3', 'A3', 'C#4', 'E4']]
 ];

 // Rippling Celtic harp through all 24 bars
 b.arp(0, 'harp', progA, [0, 1, 2, 4, 3, 2, 1, 3], 0.5, { vel: 0.64, pan: -0.22, gate: 2.1 });
 b.arp(8, 'harp', progA, [0, 1, 2, 3, 4, 3, 2, 1], 0.5, { vel: 0.68, pan: -0.22, gate: 2.1 });
 b.arp(16, 'harp', progB, [0, 2, 3, 4, 3, 2, 1, 3], 0.5, { vel: 0.66, pan: -0.2, gate: 2.2 });

 // Warm home strings
 b.chords(0, 'strings', [
  [1, ['D3', 'F#3', 'A3'], 0.62], [1, ['C#3', 'E3', 'A3'], 0.62],
  [1, ['B2', 'D3', 'F#3'], 0.66], [1, ['F#2', 'C#3', 'A3'], 0.64],
  [1, ['G2', 'D3', 'B3'], 0.68], [1, ['F#2', 'D3', 'A3'], 0.65],
  [1, ['E2', 'B2', 'G3'], 0.66], [1, ['A2', 'E3', 'C#4'], 0.68]
 ], { vel: 0.48, pan: 0.04 });
 b.chords(8, 'strings', [
  [1, ['D3', 'A3', 'F#4'], 0.76], [1, ['C#3', 'A3', 'E4'], 0.74],
  [1, ['B2', 'F#3', 'D4'], 0.8], [1, ['F#2', 'C#3', 'A3'], 0.75],
  [1, ['G2', 'D3', 'B3', 'F#4'], 0.84], [1, ['F#2', 'D3', 'A3', 'D4'], 0.78],
  [1, ['E2', 'B2', 'G3', 'D4'], 0.8], [1, ['A2', 'E3', 'C#4', 'E4'], 0.82]
 ], { vel: 0.54, pan: 0.02 });
 b.chords(16, 'strings', [
  [1, ['B2', 'F#3', 'D4', 'A4'], 0.84], [1, ['F#2', 'C#3', 'A3', 'E4'], 0.8],
  [1, ['G2', 'D3', 'B3', 'F#4'], 0.86], [1, ['F#2', 'D3', 'A3', 'D4'], 0.82],
  [1, ['E2', 'B2', 'G3', 'D4'], 0.8], [1, ['A2', 'E3', 'G3', 'C#4'], 0.82],
  [1, ['G2', 'D3', 'B3'], 0.76], [1, ['A2', 'E3', 'C#4'], 0.78]
 ], { vel: 0.56, pan: 0 });

 // Section A (bars 0-7): Soren's Theme on Wooden Flute (tender, nostalgic!)
 b.phrase(0, 'flute', [
  ['D4', 0.5, 0.82], ['E4', 0.5, 0.86], ['F#4', 1, 0.94], ['A4', 1.5, 1.0], ['B4', 0.5, 0.94],
  ['A4', 1.5, 0.98], ['E4', 0.5, 0.86], ['F#4', 2, 0.92],
  ['D4', 1, 0.88], ['F#4', 1, 0.94], ['B4', 1.5, 1.0], ['A4', 0.5, 0.9],
  ['F#4', 2.5, 0.92], ['-', 0.5], ['E4', 0.5, 0.84], ['F#4', 0.5, 0.88],
  ['G4', 1, 0.94], ['B4', 1, 1.0], ['D5', 1.5, 1.04], ['C#5', 0.5, 0.94],
  ['A4', 1.5, 0.98], ['F#4', 0.5, 0.88], ['D4', 1.5, 0.86], ['E4', 0.5, 0.86],
  ['F#4', 1, 0.94], ['G4', 1, 0.96], ['F#4', 1, 0.92], ['D4', 1, 0.86],
  ['E4', 3, 0.9], ['-', 1]
 ], { vel: 0.78, pan: -0.16, expr: 'lyrical' });

 // Section A2 (bars 8-15): Flute repeats an octave/ornamented higher while Solo Cello sings a warm counter-melody!
 b.phrase(8, 'flute', [
  ['D4', 0.5, 0.85], ['E4', 0.5, 0.9], ['F#4', 1, 0.96], ['A4', 1, 1.0], ['D5', 1, 1.05],
  ['C#5', 1.5, 1.0], ['B4', 0.5, 0.92], ['A4', 2, 0.96],
  ['B4', 1, 0.98], ['C#5', 0.5, 0.94], ['D5', 0.5, 0.98], ['B4', 1, 0.96], ['A4', 1, 0.92],
  ['F#4', 2.5, 0.94], ['-', 0.5], ['A4', 0.5, 0.88], ['B4', 0.5, 0.92],
  ['D5', 1.5, 1.05], ['C#5', 0.5, 0.95], ['B4', 1, 0.96], ['A4', 1, 0.92],
  ['A4', 1.5, 0.96], ['F#4', 0.5, 0.88], ['D4', 1.5, 0.86], ['E4', 0.5, 0.86],
  ['F#4', 1, 0.94], ['E4', 1, 0.9], ['D4', 1, 0.88], ['E4', 1, 0.9],
  ['E4', 2.5, 0.9], ['-', 1.5]
 ], { vel: 0.78, pan: -0.18, expr: 'lyrical' });

 b.phrase(8, 'cello', [
  ['F#3', 2, 0.88], ['D3', 2, 0.84],
  ['E3', 2, 0.9], ['A3', 2, 0.94],
  ['F#3', 1.5, 0.92], ['E3', 0.5, 0.86], ['D3', 2, 0.88],
  ['C#3', 2, 0.86], ['F#3', 1.5, 0.9], ['-', 0.5],
  ['G3', 2, 0.94], ['B3', 2, 0.98],
  ['A3', 2, 0.95], ['F#3', 2, 0.88],
  ['G3', 1.5, 0.92], ['F#3', 0.5, 0.88], ['E3', 2, 0.88],
  ['A3', 2.5, 0.92], ['E3', 1.5, 0.84]
 ], { vel: 0.76, pan: 0.22, expr: 'soulful' });

 // Section B (bars 16-23): Tender nostalgic bridge — Solo Cello leads + Firefly Celesta sparkles
 b.phrase(16, 'cello', [
  ['F#3', 1, 0.9], ['A3', 1, 0.96], ['D4', 2, 1.02],
  ['C#4', 1.5, 0.98], ['B3', 0.5, 0.9], ['A3', 2, 0.94],
  ['B3', 1, 0.96], ['D4', 1, 1.0], ['B3', 1.5, 0.96], ['A3', 0.5, 0.9],
  ['F#3', 3, 0.94], ['-', 1],
  ['G3', 1, 0.92], ['A3', 1, 0.96], ['B3', 1.5, 1.0], ['A3', 0.5, 0.92],
  ['G3', 1.5, 0.94], ['F#3', 0.5, 0.88], ['E3', 2, 0.9],
  ['G3', 2, 0.92], ['F#3', 2, 0.9],
  ['E3', 3, 0.86], ['-', 1]
 ], { vel: 0.82, pan: 0.2, expr: 'soulful' });

 b.phrase(16, 'celesta', [
  ['-', 2], ['F#5', 1, 0.65], ['A5', 1, 0.7],
  ['E5', 2, 0.64], ['C#5', 2, 0.6],
  ['-', 1], ['D5', 1, 0.66], ['F#5', 1, 0.72], ['B5', 1, 0.74],
  ['A5', 2, 0.7], ['F#5', 2, 0.64],
  ['-', 2], ['B5', 1, 0.68], ['G5', 1, 0.64],
  ['E5', 2, 0.65], ['A5', 2, 0.72],
  ['D5', 2, 0.64], ['G5', 2, 0.66],
  ['E5', 3, 0.62], ['-', 1]
 ], { vel: 0.56, pan: 0.34, expr: 'shimmer' });

 // Gentle low cello root in A
 b.bass(0, 'cello', [
  [1, 'D2'], [1, 'C#2'], [1, 'B2'], [1, 'F#2'],
  [1, 'G2'], [1, 'F#2'], [1, 'E2'], [1, 'A2']
 ], null, { vel: 0.6, pan: 0.12 });

 return b.finish();
}

function buildTytoAdventure() {
 const b = createBuilder(MUSIC_THEMES.tyto_adventure); // 6/8 (6 beats/bar), 288 eighth-BPM (96 dotted-quarter), 32 bars — G Major!
 const progA = [
  [2, ['G2', 'D3', 'G3', 'B3', 'D4']],
  [2, ['F#2', 'D3', 'F#3', 'A3', 'D4']],
  [2, ['E2', 'B2', 'E3', 'G3', 'B3']],
  [2, ['C3', 'G3', 'C4', 'E4', 'G4']],
  [2, ['B2', 'G3', 'B3', 'D4', 'G4']],
  [2, ['A2', 'E3', 'A3', 'C4', 'E4']],
  [2, ['C3', 'G3', 'C4', 'E4', 'G4']],
  [2, ['D2', 'A2', 'D3', 'F#3', 'A3']]
 ];
 const progB = [
  [2, ['C3', 'G3', 'B3', 'E4', 'G4']],
  [2, ['D3', 'A3', 'C4', 'F#4']],
  [2, ['B2', 'F#3', 'B3', 'D4', 'F#4']],
  [2, ['E2', 'B2', 'E3', 'G3', 'D4']],
  [2, ['A2', 'E3', 'G3', 'C4', 'E4']],
  [2, ['B2', 'F#3', 'B3', 'D4', 'F#4']],
  [2, ['C3', 'G3', 'C4', 'E4', 'G4']],
  [2, ['D2', 'A2', 'D3', 'G3', 'A3']]
 ];

 // Joyful 6/8 Celtic harp roll throughout!
 const harpPat = [0, 2, 3, 4, 3, 2];
 const harpAcc = [1.14, 0.82, 0.88, 1.06, 0.84, 0.86];
 b.arp(0, 'harp', progA, harpPat, 1, { vel: 0.66, pan: -0.26, gate: 1.85, accent: harpAcc });
 b.arp(16, 'harp', progB, harpPat, 1, { vel: 0.72, pan: -0.26, gate: 1.9, accent: harpAcc });
 // Note: bars 0-15 are progA (16 bars total), bars 16-31 are progB (16 bars total) -> 32 bars!

 // Lively bodhrán + brush 6/8 pulse (enters bar 2 for energetic takeoff!)
 b.perc(2, 14, [
  [0, 'G3', 1.2, 0.78, 'bodhran'],
  [2, 'E4', 0.4, 0.42, 'brush'],
  [3, 'D3', 1.0, 0.66, 'bodhran'],
  [5, 'E4', 0.4, 0.48, 'brush']
 ], { vel: 0.62, pan: 0.08 });
 b.perc(16, 16, [
  [0, 'G2', 1.5, 0.85, 'timpani'],
  [0, 'G3', 1.0, 0.8, 'bodhran'],
  [2, 'E4', 0.4, 0.48, 'brush'],
  [3, 'D3', 1.0, 0.76, 'bodhran'],
  [4, 'E4', 0.35, 0.44, 'brush'],
  [5, 'G3', 0.6, 0.62, 'bodhran']
 ], { vel: 0.7, pan: 0.06 });

 // Lush uplifting strings
 b.chords(0, 'strings', [
  [2, ['G3', 'B3', 'D4'], 0.7], [2, ['F#3', 'A3', 'D4'], 0.7],
  [2, ['E3', 'G3', 'B3'], 0.74], [2, ['C3', 'G3', 'E4'], 0.78],
  [2, ['B2', 'G3', 'D4'], 0.74], [2, ['A2', 'E3', 'C4'], 0.74],
  [2, ['C3', 'G3', 'E4'], 0.78], [2, ['D3', 'A3', 'F#4'], 0.82]
 ], { vel: 0.54, pan: 0.04 });
 b.chords(16, 'strings', [
  [2, ['C3', 'G3', 'B3', 'E4'], 0.88], [2, ['D3', 'A3', 'C4', 'F#4'], 0.9],
  [2, ['B2', 'F#3', 'B3', 'D4'], 0.88], [2, ['E3', 'G3', 'B3', 'D4'], 0.9],
  [2, ['A2', 'E3', 'A3', 'C4'], 0.86], [2, ['B2', 'F#3', 'B3', 'D4'], 0.9],
  [2, ['C3', 'G3', 'C4', 'E4'], 0.96], [2, ['D3', 'A3', 'D4', 'F#4'], 0.98]
 ], { vel: 0.62, pan: 0.02 });

 // Section A (bars 0-15): Soaring joyful wooden flute (lilting 6/8 echo of Soren's Theme in G!)
 b.phrase(0, 'flute', [
  // Bars 0-1 (G)
  ['D4', 1, 0.88], ['G4', 2, 0.98], ['A4', 1, 0.94], ['B4', 2, 1.02],
  ['D5', 3, 1.06], ['B4', 2, 0.96], ['A4', 1, 0.9],
  // Bars 2-3 (D/F#)
  ['A4', 2, 0.96], ['B4', 1, 0.94], ['A4', 2, 0.94], ['F#4', 1, 0.88],
  ['D4', 4, 0.9], ['-', 1], ['D4', 1, 0.86],
  // Bars 4-5 (Em)
  ['E4', 2, 0.94], ['G4', 1, 0.94], ['B4', 2, 1.0], ['A4', 1, 0.94],
  ['G4', 3, 0.98], ['F#4', 2, 0.92], ['E4', 1, 0.88],
  // Bars 6-7 (C)
  ['E4', 2, 0.94], ['G4', 1, 0.96], ['C5', 2, 1.04], ['B4', 1, 0.96],
  ['A4', 4, 0.96], ['-', 1], ['B4', 1, 0.92],
  // Bars 8-9 (G/B)
  ['D5', 2, 1.06], ['B4', 1, 0.96], ['G4', 2, 0.96], ['A4', 1, 0.94],
  ['B4', 3, 1.02], ['D5', 2, 1.04], ['E5', 1, 1.06],
  // Bars 10-11 (Am)
  ['C5', 2, 1.02], ['B4', 1, 0.96], ['A4', 2, 0.96], ['G4', 1, 0.9],
  ['E4', 3, 0.92], ['G4', 2, 0.94], ['A4', 1, 0.96],
  // Bars 12-13 (C)
  ['B4', 2, 1.0], ['C5', 1, 1.02], ['D5', 3, 1.06],
  ['E5', 3, 1.06], ['C5', 2, 0.98], ['B4', 1, 0.94],
  // Bars 14-15 (D -> turnaround)
  ['A4', 3, 0.98], ['B4', 2, 0.96], ['A4', 1, 0.92],
  ['F#4', 4, 0.92], ['-', 2]
 ], { vel: 0.82, pan: -0.18, expr: 'joyful' });

 // French Horn heroic answer in second half of A (bars 8-15) & full soar in B (bars 16-31)!
 b.phrase(8, 'horn', [
  ['G4', 3, 0.88], ['B4', 3, 0.94], ['D5', 4, 1.0], ['-', 2],
  ['C5', 3, 0.94], ['A4', 3, 0.9], ['E4', 4, 0.86], ['-', 2],
  ['G4', 3, 0.94], ['B4', 3, 0.98], ['C5', 4, 1.0], ['-', 2],
  ['A4', 3, 0.96], ['D5', 3, 1.02], ['A4', 4, 0.94], ['-', 2]
 ], { vel: 0.78, pan: 0.2, expr: 'noble' });

 // Section B (bars 16-31): Epic soaring adventure climax! Horn & Flute call-and-response + Celesta wind-sparkles!
 b.phrase(16, 'horn', [
  // Bars 16-19 (Cmaj7 -> D)
  ['G4', 2, 0.95], ['C5', 1, 1.0], ['B4', 2, 0.98], ['G4', 1, 0.92],
  ['E4', 3, 0.94], ['G4', 3, 0.96],
  ['A4', 2, 1.0], ['D5', 1, 1.06], ['C5', 2, 1.0], ['A4', 1, 0.94],
  ['F#4', 4, 0.96], ['-', 2],
  // Bars 20-23 (Bm -> Em)
  ['F#4', 2, 0.94], ['B4', 1, 1.0], ['D5', 2, 1.05], ['C#5', 1, 0.98],
  ['B4', 3, 1.0], ['A4', 3, 0.95],
  ['G4', 2, 0.96], ['B4', 1, 1.0], ['E5', 3, 1.08],
  ['D5', 4, 1.02], ['-', 2],
  // Bars 24-27 (Am -> Bm)
  ['C5', 2, 1.0], ['B4', 1, 0.96], ['A4', 2, 0.96], ['G4', 1, 0.92],
  ['A4', 3, 0.98], ['C5', 3, 1.02],
  ['D5', 2, 1.05], ['B4', 1, 0.98], ['F#4', 3, 0.95],
  ['B4', 4, 1.0], ['-', 2],
  // Bars 28-31 (C -> D triumphant lift!)
  ['C5', 2, 1.02], ['D5', 1, 1.05], ['E5', 3, 1.08],
  ['G5', 3, 1.08], ['E5', 3, 1.02],
  ['D5', 6, 1.06],
  ['D5', 4, 0.98], ['-', 2]
 ], { vel: 0.84, pan: 0.16, expr: 'noble' });

 // Joyful flute harmonies & sparkles over B
 b.phrase(16, 'flute', [
  ['-', 6], ['E5', 2, 0.92], ['G5', 1, 0.96], ['E5', 2, 0.92], ['D5', 1, 0.88],
  ['-', 6], ['D5', 2, 0.94], ['F#5', 1, 0.98], ['A5', 2, 1.0], ['F#5', 1, 0.92],
  ['-', 6], ['D5', 2, 0.92], ['F#5', 1, 0.96], ['B5', 2, 1.0], ['F#5', 1, 0.92],
  ['-', 6], ['G5', 2, 0.98], ['E5', 1, 0.94], ['D5', 2, 0.92], ['B4', 1, 0.88],
  ['E5', 2, 0.94], ['D5', 1, 0.92], ['C5', 2, 0.92], ['B4', 1, 0.88],
  ['C5', 3, 0.95], ['E5', 3, 0.98],
  ['F#5', 2, 1.0], ['D5', 1, 0.94], ['B4', 3, 0.92],
  ['D5', 3, 0.96], ['F#5', 3, 1.0],
  ['G5', 3, 1.04], ['E5', 3, 0.98], ['C5', 3, 0.95], ['G5', 3, 1.02],
  ['F#5', 3, 1.02], ['D5', 3, 0.96], ['A4', 4, 0.9], ['-', 2]
 ], { vel: 0.74, pan: -0.2, expr: 'joyful' });

 b.bass(0, 'cello', [
  [2, ['G2', 'D3']], [2, ['F#2', 'D3']], [2, ['E2', 'B2']], [2, ['C2', 'G2']],
  [2, ['B2', 'G2']], [2, ['A2', 'E3']], [2, ['C3', 'G2']], [2, ['D2', 'A2']],
  [2, ['C2', 'G2']], [2, ['D2', 'A2']], [2, ['B2', 'F#2']], [2, ['E2', 'B2']],
  [2, ['A2', 'E2']], [2, ['B2', 'F#2']], [2, ['C3', 'G2']], [2, ['D2', 'A2']]
 ], [3, 3], { vel: 0.74, pan: 0.14 });

 return b.finish();
}

function buildScuffle() {
 const b = createBuilder(MUSIC_THEMES.scuffle); // 4/4, 132 BPM, 24 bars — A Dorian (playful, heroic tussle!)
 const progA = [
  [1, ['A2', 'E3', 'G3', 'C4']],
  [1, ['G2', 'D3', 'G3', 'B3']],
  [1, ['F#2', 'D3', 'F#3', 'A3']],
  [1, ['G2', 'D3', 'G3', 'B3']],
  [1, ['A2', 'E3', 'G3', 'C4']],
  [1, ['C3', 'G3', 'C4', 'E4']],
  [1, ['D3', 'A3', 'D4', 'F#4']],
  [1, ['E2', 'B2', 'E3', 'G3']]
 ];
 const progB = [
  [2, ['F2', 'C3', 'F3', 'A3', 'E4']],
  [2, ['G2', 'D3', 'G3', 'B3', 'D4']],
  [2, ['A2', 'E3', 'A3', 'C4', 'E4']],
  [1, ['D3', 'A3', 'D4', 'F#4']],
  [1, ['E2', 'B2', 'E3', 'G#3', 'D4']]
 ];

 // Nimble driving harp/pizzicato ostinato across all 24 bars (8 + 8 + 8)
 b.arp(0, 'harp', progA, [0, 2, 1, 3, 0, 2, 3, 1], 0.5, { vel: 0.66, pan: -0.24, gate: 0.95 });
 b.arp(8, 'harp', progA, [0, 2, 3, 1, 0, 3, 2, 1], 0.5, { vel: 0.7, pan: -0.24, gate: 0.95 });
 b.arp(16, 'harp', progB, [0, 1, 2, 3, 4, 3, 2, 1], 0.5, { vel: 0.72, pan: -0.22, gate: 1.05 });

 // Crisp playful bodhrán + brush groove!
 b.perc(0, 16, [
  [0, 'A2', 0.6, 0.84, 'bodhran'],
  [0.5, 'E4', 0.25, 0.45, 'brush'],
  [1.5, 'E3', 0.5, 0.68, 'bodhran'],
  [2, 'A3', 0.5, 0.78, 'bodhran'],
  [2.5, 'E4', 0.25, 0.5, 'brush'],
  [3, 'E3', 0.4, 0.65, 'bodhran'],
  [3.5, 'A3', 0.4, 0.72, 'bodhran']
 ], { vel: 0.66, pan: 0.08 });
 b.perc(16, 8, [
  [0, 'A2', 0.9, 0.9, 'timpani'],
  [1, 'E4', 0.25, 0.52, 'brush'],
  [1.5, 'E3', 0.5, 0.72, 'bodhran'],
  [2, 'A3', 0.6, 0.84, 'bodhran'],
  [3, 'E4', 0.25, 0.55, 'brush'],
  [3.5, 'D3', 0.5, 0.76, 'bodhran']
 ], { vel: 0.74, pan: 0.06 });

 // Punchy rhythmic cello bass across all 24 bars
 b.bass(0, 'cello', [
  [1, ['A2', 'A2', 'G2', 'A2']], [1, ['G2', 'G2', 'D2', 'G2']],
  [1, ['F#2', 'F#2', 'D2', 'F#2']], [1, ['G2', 'B2', 'D3', 'B2']],
  [1, ['A2', 'A2', 'C3', 'A2']], [1, ['C3', 'C3', 'G2', 'C3']],
  [1, ['D3', 'D3', 'A2', 'D3']], [1, ['E2', 'G2', 'B2', 'G2']],
  [1, ['A2', 'A2', 'G2', 'A2']], [1, ['G2', 'G2', 'D2', 'G2']],
  [1, ['F#2', 'F#2', 'D2', 'F#2']], [1, ['G2', 'B2', 'D3', 'B2']],
  [1, ['A2', 'A2', 'C3', 'A2']], [1, ['C3', 'C3', 'G2', 'C3']],
  [1, ['D3', 'D3', 'A2', 'D3']], [1, ['E2', 'G2', 'B2', 'G2']],
  [2, ['F2', 'C3']], [2, ['G2', 'D3']], [2, ['A2', 'E3']], [1, ['D3', 'A2']], [1, ['E2', 'B2']]
 ], [1, 1, 1, 1], { vel: 0.76, pan: 0.16, gate: 0.78 });

 // Spirited, cheeky flute melody (A Dorian F# sparkle — 8 bars A + 8 bars A2 = 16 bars!)
 b.phrase(0, 'flute', [
  ['A4', 0.5, 0.95], ['C5', 0.5, 0.96], ['D5', 0.5, 1.0], ['E5', 1, 1.05], ['D5', 0.5, 0.94], ['C5', 1, 0.96],
  ['B4', 0.5, 0.94], ['A4', 0.5, 0.92], ['G4', 1, 0.96], ['B4', 1.5, 1.0], ['-', 0.5],
  ['A4', 0.5, 0.94], ['G4', 0.5, 0.92], ['F#4', 1, 0.98], ['A4', 1, 1.0], ['D5', 1, 1.04],
  ['B4', 2, 1.0], ['G4', 1, 0.92], ['-', 1],
  ['A4', 0.5, 0.95], ['C5', 0.5, 0.98], ['E5', 1, 1.05], ['G5', 1, 1.08], ['E5', 1, 1.0],
  ['E5', 0.5, 0.98], ['D5', 0.5, 0.96], ['C5', 1, 0.98], ['G4', 1.5, 0.94], ['-', 0.5],
  ['A4', 0.5, 0.96], ['B4', 0.5, 0.98], ['C5', 0.5, 1.0], ['D5', 0.5, 1.02], ['F#5', 1, 1.08], ['D5', 1, 1.0],
  ['E5', 2.5, 1.04], ['-', 1.5],
  // Bars 8-15: Soaring playful A2 variation!
  ['E5', 0.5, 0.98], ['G5', 0.5, 1.04], ['E5', 0.5, 0.98], ['D5', 0.5, 0.96], ['C5', 1, 1.0], ['A4', 1, 0.94],
  ['B4', 0.5, 0.96], ['D5', 0.5, 1.0], ['G5', 1, 1.06], ['D5', 1.5, 0.98], ['-', 0.5],
  ['F#5', 0.5, 1.04], ['E5', 0.5, 0.98], ['D5', 1, 1.0], ['A4', 1, 0.94], ['D5', 1, 1.0],
  ['B4', 1.5, 0.98], ['A4', 0.5, 0.94], ['G4', 1.5, 0.94], ['-', 0.5],
  ['A4', 0.5, 0.96], ['C5', 0.5, 0.98], ['E5', 1, 1.04], ['A5', 1, 1.08], ['G5', 1, 1.02],
  ['E5', 0.5, 1.0], ['D5', 0.5, 0.96], ['C5', 1, 0.98], ['E5', 1.5, 1.02], ['-', 0.5],
  ['F#5', 1, 1.06], ['D5', 1, 1.0], ['A4', 1, 0.94], ['D5', 1, 1.0],
  ['E5', 2.5, 1.04], ['-', 1.5]
 ], { vel: 0.82, pan: -0.18, expr: 'spirited', legato: 0.85 });

 // Warm backing strings in bars 8-23 (8 bars A2 + 8 bars B = 16 bars)
 b.chords(8, 'strings', [
  [1, ['A3', 'C4', 'E4'], 0.72], [1, ['G3', 'B3', 'D4'], 0.72],
  [1, ['F#3', 'A3', 'D4'], 0.74], [1, ['G3', 'B3', 'D4'], 0.74],
  [1, ['A3', 'C4', 'E4'], 0.78], [1, ['C4', 'E4', 'G4'], 0.8],
  [1, ['D4', 'F#4', 'A4'], 0.82], [1, ['E3', 'G3', 'B3'], 0.8],
  [2, ['F3', 'A3', 'C4', 'E4'], 0.86], [2, ['G3', 'B3', 'D4'], 0.88],
  [2, ['A3', 'C4', 'E4'], 0.9], [1, ['D3', 'F#3', 'A3'], 0.88], [1, ['E3', 'G#3', 'B3'], 0.92]
 ], { vel: 0.52, pan: 0.04 });

 // B section (bars 16-23, exact 8 bars = 32 beats): Heroic playful French horn fanfare + nimble flute answer!
 b.phrase(16, 'horn', [
  ['F4', 1, 0.96], ['A4', 1, 1.0], ['C5', 2, 1.05],
  ['E5', 1.5, 1.06], ['C5', 0.5, 0.96], ['A4', 2, 0.98],
  ['G4', 1, 0.96], ['B4', 1, 1.02], ['D5', 2, 1.06],
  ['G4', 2, 0.98], ['B4', 2, 1.02],
  ['C5', 1.5, 1.04], ['B4', 0.5, 0.96], ['A4', 1, 0.98], ['E4', 1, 0.92],
  ['A4', 1, 0.96], ['B4', 1, 1.0], ['C5', 1, 1.02], ['E5', 1, 1.06],
  ['F#4', 2, 1.0], ['A4', 2, 1.02],
  ['G#4', 2, 1.0], ['B4', 1.5, 1.04], ['-', 0.5]
 ], { vel: 0.82, pan: 0.16, expr: 'noble', legato: 0.9 });

 b.phrase(16, 'flute', [
  ['-', 4], ['E5', 0.5, 0.94], ['F5', 0.5, 0.98], ['E5', 1, 0.96], ['C5', 1, 0.92], ['-', 1],
  ['-', 4], ['D5', 0.5, 0.96], ['E5', 0.5, 1.0], ['G5', 1, 1.04], ['D5', 1, 0.96], ['-', 1],
  ['E5', 0.5, 0.98], ['D5', 0.5, 0.96], ['C5', 1, 0.98], ['A4', 2, 0.94],
  ['-', 4],
  ['D5', 1, 0.98], ['F#5', 1, 1.04], ['A5', 1.5, 1.06], ['-', 0.5],
  ['E5', 1, 0.98], ['D5', 0.5, 0.94], ['C5', 0.5, 0.94], ['B4', 1.5, 0.96], ['-', 0.5]
 ], { vel: 0.74, pan: -0.2, expr: 'spirited', legato: 0.85 });

 return b.finish();
}

function buildCaptureNight() {
 const b = createBuilder(MUSIC_THEMES.capture_night); // 4/4, 72 BPM, 20 bars — D Minor (heartrending!)
 // Trembling low cello D2 pedal + hushed heartbeat timpani (exact 20 bars)
 b.bass(0, 'cello', [
  [2, 'D2'], [2, 'Bb1'], [2, 'G2'], [2, 'A2'],
  [2, 'Bb1'], [2, 'C2'], [2, 'A2'], [2, 'D2'],
  [2, 'G2'], [1, 'E2'], [1, 'A2']
 ], null, { vel: 0.76, pan: 0.14, expr: 'tremble' });

 // Heartbeat timpani (dum-dum... pause) in bars 0-15
 b.perc(0, 16, [
  [0, 'D2', 1.1, 0.68, 'timpani'],
  [0.75, 'D2', 0.8, 0.44, 'timpani']
 ], { vel: 0.56, pan: -0.04 });

 // Aching dark string harmonies
 b.chords(0, 'strings', [
  [2, ['D3', 'F3', 'A3', 'E4'], 0.72], [2, ['Bb2', 'F3', 'A3', 'D4'], 0.78],
  [2, ['G2', 'D3', 'F3', 'A3'], 0.76], [2, ['A2', 'E3', 'G3', 'C#4'], 0.82],
  // B (bars 8-15): breathless lift into the night sky
  [2, ['Bb2', 'F3', 'A3', 'D4'], 0.88], [2, ['C3', 'G3', 'Bb3', 'E4'], 0.86],
  [2, ['A2', 'E3', 'G3', 'C4'], 0.84], [2, ['D3', 'F3', 'A3', 'E4'], 0.9],
  // Coda (bars 16-19): fragile promise between Soren & Gylfie
  [2, ['G2', 'D3', 'Bb3', 'F4'], 0.78], [1, ['E2', 'Bb2', 'G3', 'D4'], 0.76], [1, ['A2', 'E3', 'G3', 'C#4'], 0.72]
 ], { vel: 0.58, pan: 0.02, expr: 'dark' });

 // Sparse haunted harp pulse
 b.arp(0, 'harp', [
  [2, ['D3', 'A3', 'E4', 'F4']], [2, ['Bb2', 'F3', 'A3', 'D4']],
  [2, ['G2', 'D3', 'A3', 'Bb3']], [2, ['A2', 'E3', 'G3', 'C#4']],
  [2, ['Bb2', 'F3', 'A3', 'D4']], [2, ['C3', 'G3', 'Bb3', 'E4']],
  [2, ['A2', 'E3', 'C4', 'E4']], [2, ['D3', 'A3', 'D4', 'F4']],
  [2, ['G2', 'D3', 'Bb3', 'D4']], [2, ['A2', 'E3', 'A3', 'C#4']]
 ], [0, 1, 2, null, 3, 2, null, 1], 0.5, { vel: 0.46, pan: -0.28, gate: 2.3 });

 // A (bars 0-7): Minor-key fractured echo of Soren's Theme on Solo Wooden Flute!
 b.phrase(0, 'flute', [
  ['-', 1], ['D4', 0.5, 0.76], ['E4', 0.5, 0.8], ['F4', 1, 0.9], ['A4', 1, 0.96],
  ['Bb4', 2, 1.0], ['A4', 1, 0.88], ['F4', 1, 0.84],
  ['E4', 2, 0.86], ['D4', 2, 0.82],
  ['-', 1], ['F4', 1, 0.88], ['G4', 1, 0.92], ['A4', 1, 0.96],
  ['Bb4', 1.5, 0.98], ['A4', 0.5, 0.9], ['G4', 1, 0.88], ['F4', 1, 0.84],
  ['E4', 3, 0.86], ['-', 1],
  ['F4', 1.5, 0.9], ['E4', 0.5, 0.84], ['D4', 2, 0.84],
  ['C#4', 3, 0.82], ['-', 1]
 ], { vel: 0.76, pan: -0.18, expr: 'haunting' });

 // B (bars 8-15): Sweeping nocturnal ache — Solo Cello & mournful distant French Horn
 b.phrase(8, 'cello', [
  ['D3', 1, 0.88], ['F3', 1, 0.94], ['A3', 2, 1.02],
  ['Bb3', 1.5, 1.04], ['A3', 0.5, 0.94], ['G3', 2, 0.96],
  ['G3', 1, 0.94], ['A3', 1, 0.98], ['C4', 2, 1.04],
  ['Bb3', 2, 1.0], ['A3', 2, 0.96],
  ['E3', 1, 0.9], ['G3', 1, 0.96], ['C4', 2, 1.02],
  ['B3', 1, 0.96], ['A3', 1, 0.94], ['G3', 2, 0.9],
  ['F3', 2, 0.96], ['A3', 1, 0.98], ['F3', 1, 0.92],
  ['E3', 3, 0.9], ['-', 1]
 ], { vel: 0.84, pan: 0.22, expr: 'soulful' });

 b.phrase(10, 'horn', [
  ['C4', 2, 0.8], ['E4', 2, 0.88],
  ['G4', 3, 0.92], ['F4', 1, 0.86],
  ['E4', 3, 0.88], ['C4', 1, 0.82],
  ['D4', 3, 0.9], ['A3', 1, 0.82],
  ['F4', 2, 0.88], ['E4', 2, 0.84],
  ['D4', 3, 0.86], ['-', 1]
 ], { vel: 0.72, pan: 0.14, expr: 'mournful' });

 // Coda (bars 16-19): Fragile starlight celesta + lonely flute whisper ("Remember my name")
 b.phrase(16, 'celesta', [
  ['Bb5', 2, 0.64], ['A5', 2, 0.6], ['F5', 2, 0.58], ['D5', 2, 0.56],
  ['G5', 2, 0.62], ['E5', 2, 0.58], ['C#5', 3, 0.56], ['-', 1]
 ], { vel: 0.52, pan: 0.34, expr: 'shimmer' });

 b.phrase(16, 'flute', [
  ['G4', 2, 0.82], ['Bb4', 2, 0.88], ['A4', 2, 0.84], ['F4', 2, 0.8],
  ['E4', 2, 0.8], ['G4', 2, 0.84], ['E4', 3, 0.78], ['-', 1]
 ], { vel: 0.68, pan: -0.16, expr: 'haunting' });

 return b.finish();
}

function buildStAggieGloom() {
 const b = createBuilder(MUSIC_THEMES.st_aggie_gloom); // 3/4, 66 BPM, 24 bars — C Minor (cold, haunting, soulful!)
 // Glassy moonlight celesta ostinato (bars 0-7 and 16-23)
 const moonProg = [
  [2, ['C5', 'G5', 'D5', 'Eb5']],
  [2, ['Ab4', 'Eb5', 'G5', 'C5']],
  [2, ['F4', 'C5', 'G5', 'Ab5']],
  [2, ['G4', 'D5', 'F5', 'B4']]
 ];
 b.arp(0, 'celesta', moonProg, [0, 1, 2, 3, 1, null], 0.5, { vel: 0.54, pan: 0.3, gate: 2.8, expr: 'glassy' });
 b.arp(16, 'celesta', moonProg, [0, 1, 3, 2, null, 1], 0.5, { vel: 0.5, pan: 0.3, gate: 2.8, expr: 'glassy' });

 // Hollow sparse harp in open fifths
 b.arp(0, 'harp', [
  [2, ['C3', 'G3', 'D4']], [2, ['Ab2', 'Eb3', 'Bb3']],
  [2, ['F2', 'C3', 'G3']], [2, ['G2', 'D3', 'G3']],
  [2, ['Ab2', 'Eb3', 'G3', 'C4']], [2, ['Eb2', 'Bb2', 'G3']],
  [2, ['F2', 'C3', 'Ab3']], [2, ['G2', 'D3', 'F3', 'B3']],
  [2, ['C3', 'G3', 'Eb4']], [2, ['Ab2', 'Eb3', 'C4']],
  [2, ['F2', 'C3', 'G3']], [2, ['G2', 'D3', 'G3']]
 ], [0, null, 1, 2, null, null], 0.5, { vel: 0.48, pan: -0.32, gate: 2.6 });

 // Cold cavernous low strings
 b.chords(0, 'strings', [
  [2, ['C2', 'G2', 'Eb3', 'D4'], 0.68], [2, ['Ab2', 'Eb3', 'G3', 'C4'], 0.72],
  [2, ['F2', 'C3', 'G3', 'Ab3'], 0.72], [2, ['G2', 'D3', 'F3', 'B3'], 0.74],
  // B (bars 8-15): Deep shifting lament
  [2, ['Ab2', 'Eb3', 'G3', 'C4'], 0.84], [2, ['G2', 'Eb3', 'Bb3'], 0.8],
  [2, ['F2', 'C3', 'Ab3', 'Eb4'], 0.86], [1, ['D2', 'Ab2', 'F3', 'C4'], 0.82], [1, ['G2', 'D3', 'F3', 'B3'], 0.86],
  // A' (bars 16-23)
  [2, ['C2', 'G2', 'Eb3', 'D4'], 0.76], [2, ['Ab2', 'Eb3', 'C4'], 0.74],
  [2, ['F2', 'C3', 'Ab3'], 0.74], [2, ['G2', 'D3', 'G3'], 0.7]
 ], { vel: 0.56, pan: 0.02, expr: 'dark' });

 // Section B (bars 8-15): ACHING SOLO CELLO LAMENT (deeply soulful & heartrending!)
 b.phrase(8, 'cello', [
  ['C3', 1, 0.88], ['G3', 2, 1.0],
  ['Ab3', 1.5, 1.04], ['G3', 0.5, 0.94], ['Eb3', 1, 0.92],
  ['G3', 2, 0.98], ['F3', 1, 0.92],
  ['Eb3', 2, 0.92], ['D3', 1, 0.88],
  ['C3', 1, 0.92], ['Ab3', 2, 1.05],
  ['G3', 1.5, 1.0], ['F3', 0.5, 0.94], ['Eb3', 1, 0.92],
  ['F3', 2, 0.98], ['D3', 1, 0.92],
  ['B2', 2.5, 0.9], ['-', 0.5]
 ], { vel: 0.88, pan: 0.18, expr: 'soulful' });

 // Section A' (bars 16-23): Hushed wooden flute answers cello across the dark stone rows ("Soren!" / "Gylfie!")
 b.phrase(16, 'cello', [
  ['C3', 2, 0.88], ['G3', 1, 0.94],
  ['Eb3', 3, 0.9],
  ['Eb3', 2, 0.92], ['Ab3', 1, 0.96],
  ['G3', 2.5, 0.94], ['-', 0.5],
  ['F3', 2, 0.94], ['Eb3', 1, 0.9],
  ['D3', 2, 0.9], ['C3', 1, 0.86],
  ['D3', 3, 0.88], ['-', 3]
 ], { vel: 0.78, pan: 0.2, expr: 'soulful' });

 b.phrase(16, 'flute', [
  ['-', 3], ['G4', 2, 0.8], ['F4', 1, 0.78],
  ['Eb4', 2, 0.82], ['C4', 1, 0.76],
  ['-', 1], ['Eb4', 1, 0.8], ['G4', 1, 0.86],
  ['Ab4', 2, 0.9], ['G4', 1, 0.84],
  ['F4', 2, 0.84], ['Eb4', 1, 0.8],
  ['D4', 2, 0.8], ['G4', 2.5, 0.82], ['-', 1.5]
 ], { vel: 0.72, pan: -0.22, expr: 'haunting' });

 return b.finish();
}

function buildGrimbleHope() {
 const b = createBuilder(MUSIC_THEMES.grimble_hope); // 4/4, 88 BPM, 24 bars — F Major (rising feather & flight!)
 const progA = [
  [1, ['F3', 'C4', 'F4', 'G4', 'A4']],
  [1, ['E3', 'C4', 'E4', 'G4', 'C5']],
  [1, ['D3', 'A3', 'D4', 'E4', 'F4']],
  [1, ['A2', 'E3', 'A3', 'C4', 'E4']],
  [1, ['Bb2', 'F3', 'Bb3', 'C4', 'D4']],
  [1, ['A2', 'F3', 'A3', 'C4', 'F4']],
  [1, ['G2', 'D3', 'G3', 'Bb3', 'D4']],
  [1, ['C3', 'G3', 'C4', 'F4', 'G4']]
 ];
 const progB = [
  [1, ['Bb2', 'F3', 'A3', 'C4', 'D4']],
  [1, ['C3', 'G3', 'Bb3', 'D4', 'E4']],
  [1, ['A2', 'E3', 'A3', 'C4', 'E4']],
  [1, ['D3', 'A3', 'D4', 'E4', 'F4']],
  [1, ['G2', 'D3', 'G3', 'Bb3', 'D4']],
  [1, ['A2', 'E3', 'A3', 'C4', 'F4']],
  [1, ['Bb2', 'F3', 'Bb3', 'D4', 'F4']],
  [1, ['C3', 'G3', 'C4', 'E4', 'G4']]
 ];

 // Shimmering rising celesta updraft (the Feather Over the Crack!)
 b.arp(0, 'celesta', progA, [0, 1, 2, 3, 4, 3, 2, 4], 0.5, { vel: 0.56, pan: 0.3, gate: 2.4, expr: 'shimmer' });
 b.arp(16, 'celesta', progA, [0, 2, 3, 4, 2, 3, 4, 4], 0.5, { vel: 0.6, pan: 0.32, gate: 2.4, expr: 'shimmer' });

 // Warm Celtic harp weaving throughout
 b.arp(0, 'harp', progA, [0, 1, 2, 3, 4, 3, 2, 1], 0.5, { vel: 0.62, pan: -0.24, gate: 2.1 });
 b.arp(8, 'harp', progB, [0, 1, 2, 4, 3, 2, 1, 3], 0.5, { vel: 0.66, pan: -0.24, gate: 2.1 });
 b.arp(16, 'harp', progA, [0, 1, 2, 3, 4, 3, 2, 3], 0.5, { vel: 0.7, pan: -0.22, gate: 2.2 });

 // Warm glowing strings building bar by bar
 b.chords(0, 'strings', [
  [1, ['F3', 'A3', 'C4'], 0.6], [1, ['E3', 'G3', 'C4'], 0.6],
  [1, ['D3', 'A3', 'F4'], 0.65], [1, ['A2', 'E3', 'C4'], 0.64],
  [1, ['Bb2', 'F3', 'D4'], 0.7], [1, ['A2', 'F3', 'C4'], 0.68],
  [1, ['G2', 'D3', 'Bb3'], 0.7], [1, ['C3', 'G3', 'E4'], 0.72]
 ], { vel: 0.48, pan: 0.04 });
 b.chords(8, 'strings', [
  [1, ['Bb2', 'F3', 'A3', 'D4'], 0.78], [1, ['C3', 'G3', 'Bb3', 'E4'], 0.8],
  [1, ['A2', 'E3', 'A3', 'C4'], 0.78], [1, ['D3', 'A3', 'E4', 'F4'], 0.84],
  [1, ['G2', 'D3', 'Bb3', 'D4'], 0.82], [1, ['A2', 'E3', 'C4', 'F4'], 0.84],
  [1, ['Bb2', 'F3', 'D4', 'F4'], 0.88], [1, ['C3', 'G3', 'C4', 'E4'], 0.9]
 ], { vel: 0.56, pan: 0.02 });
 b.chords(16, 'strings', [
  [1, ['F3', 'C4', 'A4'], 0.92], [1, ['E3', 'C4', 'G4'], 0.9],
  [1, ['D3', 'A3', 'F4'], 0.94], [1, ['A2', 'E3', 'C4', 'E4'], 0.9],
  [1, ['Bb2', 'F3', 'D4', 'F4'], 0.96], [1, ['A2', 'F3', 'C4', 'F4'], 0.94],
  [1, ['G2', 'D3', 'Bb3', 'D4'], 0.92], [1, ['C3', 'G3', 'E4', 'G4'], 0.95]
 ], { vel: 0.62, pan: 0 });

 // A (bars 0-7): Curious, gentle flute watching the feather hover on the updraft
 b.phrase(0, 'flute', [
  ['-', 1], ['C4', 0.5, 0.82], ['F4', 0.5, 0.88], ['G4', 1, 0.92], ['A4', 1, 0.96],
  ['C5', 2, 1.0], ['G4', 2, 0.9],
  ['A4', 1.5, 0.96], ['G4', 0.5, 0.9], ['F4', 1, 0.92], ['D4', 1, 0.86],
  ['E4', 3, 0.88], ['-', 1],
  ['D4', 1, 0.88], ['F4', 1, 0.94], ['Bb4', 1.5, 1.0], ['A4', 0.5, 0.92],
  ['C5', 2, 1.0], ['A4', 2, 0.94],
  ['G4', 1.5, 0.94], ['A4', 0.5, 0.94], ['Bb4', 1, 0.98], ['G4', 1, 0.92],
  ['G4', 3, 0.9], ['-', 1]
 ], { vel: 0.74, pan: -0.18, expr: 'lyrical' });

 // B (bars 8-15): Earnest Solo Cello (Grimble's quiet resolve & mentorship!)
 b.phrase(8, 'cello', [
  ['D3', 1, 0.9], ['F3', 1, 0.95], ['A3', 2, 1.02],
  ['G3', 1.5, 0.98], ['A3', 0.5, 0.94], ['C4', 2, 1.04],
  ['C4', 1.5, 1.02], ['Bb3', 0.5, 0.94], ['A3', 2, 0.98],
  ['F3', 3, 0.95], ['-', 1],
  ['G3', 1, 0.94], ['A3', 1, 0.98], ['Bb3', 1.5, 1.02], ['C4', 0.5, 0.98],
  ['A3', 2, 1.0], ['C4', 2, 1.04],
  ['D4', 2, 1.06], ['C4', 1, 1.0], ['Bb3', 1, 0.96],
  ['C4', 3, 1.02], ['-', 1]
 ], { vel: 0.82, pan: 0.2, expr: 'soulful' });

 // C (bars 16-23): UPLIFTING FRENCH HORN BLOOM + Soaring Flute — Flight Awakens!
 b.phrase(16, 'horn', [
  ['F4', 1, 0.92], ['C5', 2, 1.05], ['A4', 1, 0.96],
  ['G4', 2, 0.98], ['C5', 2, 1.04],
  ['A4', 1.5, 1.0], ['G4', 0.5, 0.94], ['F4', 2, 0.98],
  ['E4', 2, 0.94], ['A4', 2, 1.0],
  ['Bb4', 1.5, 1.04], ['C5', 0.5, 1.02], ['D5', 2, 1.08],
  ['C5', 2, 1.04], ['A4', 2, 0.98],
  ['Bb4', 1.5, 1.0], ['A4', 0.5, 0.96], ['G4', 2, 0.96],
  ['C5', 3, 1.02], ['-', 1]
 ], { vel: 0.84, pan: 0.14, expr: 'noble' });

 b.phrase(16, 'flute', [
  ['A4', 1, 0.88], ['F5', 2, 1.02], ['C5', 1, 0.94],
  ['E5', 2, 1.0], ['G5', 2, 1.04],
  ['F5', 1.5, 1.02], ['E5', 0.5, 0.96], ['D5', 2, 0.98],
  ['C5', 2, 0.96], ['E5', 2, 1.0],
  ['D5', 1.5, 1.02], ['E5', 0.5, 1.0], ['F5', 2, 1.06],
  ['A5', 2, 1.04], ['F5', 2, 0.98],
  ['D5', 1.5, 0.98], ['C5', 0.5, 0.94], ['Bb4', 2, 0.92],
  ['G4', 3, 0.9], ['-', 1]
 ], { vel: 0.72, pan: -0.2, expr: 'lyrical' });

 b.bass(0, 'cello', [
  [1, 'F2'], [1, 'E2'], [1, 'D2'], [1, 'A2'],
  [1, 'Bb1'], [1, 'A2'], [1, 'G2'], [1, 'C2'],
  [1, 'Bb1'], [1, 'C2'], [1, 'A2'], [1, 'D2'],
  [1, 'G2'], [1, 'A2'], [1, 'Bb1'], [1, 'C2'],
  [1, 'F2'], [1, 'E2'], [1, 'D2'], [1, 'A2'],
  [1, 'Bb1'], [1, 'A2'], [1, 'G2'], [1, 'C2']
 ], null, { vel: 0.66, pan: 0.12 });

 b.perc(16, 8, [[0, 'F2', 2.0, 0.52, 'timpani']], { vel: 0.54, pan: 0 });

 return b.finish();
}

function buildCanyonStand() {
 const b = createBuilder(MUSIC_THEMES.canyon_stand); // 4/4, 120 BPM, 24 bars — E Minor (Dramatic, Heroic, Heartrending!)
 const progA = [
  [2, ['E2', 'B2', 'E3', 'G3']],
  [2, ['C2', 'G2', 'C3', 'E3', 'B3']],
  [2, ['D2', 'A2', 'D3', 'F#3']],
  [1, ['B2', 'F#3', 'B3', 'D4']],
  [1, ['B2', 'F#3', 'A3', 'D#4']]
 ];
 const progB = [
  [2, ['C3', 'G3', 'B3', 'E4']],
  [2, ['D3', 'A3', 'D4', 'F#4']],
  [2, ['E2', 'B2', 'E3', 'G3', 'F#4']],
  [2, ['G2', 'D3', 'G3', 'B3']],
  [2, ['C3', 'G3', 'C4', 'E4']],
  [2, ['A2', 'E3', 'A3', 'C4', 'E4']],
  [2, ['F#2', 'C3', 'E3', 'A3']],
  [2, ['B2', 'F#3', 'A3', 'D#4']]
 ];

 // Urgent 8th-note ostinato on harp/strings driving tension forward!
 b.arp(0, 'harp', progA, [0, 1, 2, 3, 2, 1, 2, 3], 0.5, { vel: 0.68, pan: -0.24, gate: 0.88 });
 b.arp(8, 'harp', progB, [0, 1, 2, 3, 2, 1, 2, 3], 0.5, { vel: 0.72, pan: -0.24, gate: 1.0 });

 // Cinematic timpani & war-frame drum
 b.perc(0, 8, [
  [0, 'E2', 1.2, 0.88, 'timpani'],
  [1.5, 'B2', 0.7, 0.68, 'bodhran'],
  [2, 'E3', 0.6, 0.76, 'bodhran'],
  [3, 'B2', 0.6, 0.72, 'bodhran'],
  [3.5, 'E2', 0.6, 0.74, 'timpani']
 ], { vel: 0.76, pan: 0.04 });
 b.perc(8, 16, [
  [0, 'E2', 1.5, 0.94, 'timpani'],
  [1, 'B2', 0.6, 0.7, 'bodhran'],
  [1.5, 'E3', 0.5, 0.74, 'bodhran'],
  [2, 'E2', 1.0, 0.86, 'timpani'],
  [3, 'B2', 0.6, 0.78, 'bodhran'],
  [3.5, 'E3', 0.5, 0.82, 'bodhran']
 ], { vel: 0.8, pan: 0.02 });

 // Sweeping tragic orchestral strings
 b.chords(0, 'strings', [
  [2, ['E3', 'G3', 'B3'], 0.8], [2, ['C3', 'G3', 'B3', 'E4'], 0.84],
  [2, ['D3', 'A3', 'F#4'], 0.84], [1, ['B2', 'F#3', 'D4'], 0.84], [1, ['B2', 'F#3', 'D#4'], 0.88]
 ], { vel: 0.6, pan: 0.02 });
 b.chords(8, 'strings', [
  [2, ['C3', 'G3', 'B3', 'E4'], 0.92], [2, ['D3', 'A3', 'D4', 'F#4'], 0.94],
  [2, ['E3', 'B3', 'G4'], 0.96], [2, ['G3', 'D4', 'B4'], 0.94],
  [2, ['C3', 'G3', 'E4'], 0.94], [2, ['A2', 'E3', 'C4', 'E4'], 0.92],
  [2, ['F#2', 'C3', 'A3', 'E4'], 0.92], [2, ['B2', 'F#3', 'D#4', 'F#4'], 0.98]
 ], { vel: 0.66, pan: 0 });

 // Driving low cello bass
 b.bass(0, 'cello', [
  [2, ['E2', 'E2']], [2, ['C2', 'C2']], [2, ['D2', 'D2']], [1, 'B1'], [1, 'B1'],
  [2, ['C2', 'G2']], [2, ['D2', 'A2']], [2, ['E2', 'B2']], [2, ['G2', 'D2']],
  [2, ['C2', 'G2']], [2, ['A2', 'E2']], [2, ['F#2', 'C2']], [2, ['B1', 'F#2']]
 ], [2, 2], { vel: 0.8, pan: 0.14 });

 // Section A (bars 0-7): Taut, stealth-urgency melody on Flute + Strings
 b.phrase(0, 'flute', [
  ['E4', 1, 0.92], ['G4', 1, 0.96], ['B4', 1.5, 1.04], ['A4', 0.5, 0.94],
  ['G4', 1.5, 0.98], ['F#4', 0.5, 0.92], ['E4', 2, 0.94],
  ['E4', 1, 0.94], ['G4', 1, 0.98], ['C5', 1.5, 1.06], ['B4', 0.5, 0.98],
  ['A4', 2, 1.0], ['G4', 2, 0.94],
  ['F#4', 1, 0.96], ['A4', 1, 1.0], ['D5', 1.5, 1.06], ['C5', 0.5, 0.98],
  ['B4', 2, 1.02], ['A4', 2, 0.96],
  ['B4', 2, 1.02], ['F#4', 2, 0.96],
  ['D#4', 3, 0.96], ['-', 1]
 ], { vel: 0.82, pan: -0.18, expr: 'urgent' });

 // Section B (bars 8-15): SOARING TRAGIC FRENCH HORN & CELLO LAMENT — Grimble Steps Into the Moonlight!
 b.phrase(8, 'horn', [
  ['E4', 1, 0.94], ['G4', 1, 1.0], ['B4', 2, 1.08],
  ['C5', 1.5, 1.1], ['B4', 0.5, 1.02], ['G4', 2, 1.0],
  ['A4', 1, 1.0], ['B4', 1, 1.04], ['D5', 2, 1.1],
  ['C5', 1.5, 1.04], ['B4', 0.5, 1.0], ['A4', 2, 0.98],
  ['G4', 1, 1.0], ['B4', 1, 1.06], ['E5', 2, 1.12],
  ['D5', 1, 1.04], ['B4', 1.5, 1.02], ['G4', 1.5, 0.98],
  ['D5', 2, 1.08], ['C5', 1, 1.04], ['B4', 1, 1.02],
  ['A4', 2, 1.0], ['G4', 2, 0.96]
 ], { vel: 0.88, pan: 0.14, expr: 'heroic' });

 b.phrase(8, 'cello', [
  ['G3', 2, 0.92], ['E3', 2, 0.88],
  ['G3', 2, 0.96], ['C4', 2, 1.0],
  ['F#3', 2, 0.94], ['A3', 2, 0.98],
  ['D4', 2, 1.02], ['A3', 2, 0.96],
  ['B3', 2, 1.0], ['G3', 2, 0.96],
  ['B3', 2, 1.02], ['E4', 2, 1.06],
  ['D4', 2, 1.02], ['B3', 2, 0.98],
  ['D4', 2, 1.0], ['G3', 2, 0.94]
 ], { vel: 0.8, pan: 0.24, expr: 'soulful' });

 // Section C (bars 16-23): Defiant Ga'Hoole Horn Motif driving Soren & Gylfie to the East Cleft!
 b.phrase(16, 'horn', [
  ['E4', 1, 0.96], ['B4', 2, 1.08], ['A4', 1, 1.0],
  ['G4', 2, 1.02], ['E4', 2, 0.96],
  ['A4', 1, 1.0], ['C5', 1.5, 1.08], ['B4', 0.5, 1.0], ['A4', 1, 1.0],
  ['G4', 2, 1.0], ['E4', 2, 0.96],
  ['F#4', 1.5, 1.02], ['G4', 0.5, 1.0], ['A4', 2, 1.06],
  ['C5', 2, 1.08], ['A4', 2, 1.02],
  ['B4', 3, 1.1], ['A4', 1, 1.02],
  ['B4', 3, 1.08], ['-', 1]
 ], { vel: 0.88, pan: 0.12, expr: 'heroic' });

 b.phrase(16, 'flute', [
  ['G5', 1, 0.96], ['F#5', 1, 0.94], ['E5', 2, 1.0],
  ['C5', 1, 0.94], ['E5', 1, 0.98], ['G5', 2, 1.02],
  ['E5', 1, 0.98], ['D5', 1, 0.96], ['C5', 2, 0.98],
  ['A4', 1, 0.92], ['C5', 1, 0.96], ['E5', 2, 1.0],
  ['A5', 1.5, 1.04], ['G5', 0.5, 0.98], ['F#5', 2, 1.02],
  ['E5', 2, 1.0], ['C5', 2, 0.96],
  ['F#5', 2, 1.04], ['D#5', 2, 1.0],
  ['B4', 3, 0.98], ['-', 1]
 ], { vel: 0.78, pan: -0.2, expr: 'urgent' });

 return b.finish();
}

function buildCanyonFlight() {
 const b = createBuilder(MUSIC_THEMES.canyon_flight); // 4/4, 74 BPM, 24 bars — D Major (Radiant Catharsis!)
 const progA = [
  [2, ['D3', 'A3', 'D4', 'E4', 'F#4', 'A4']],
  [2, ['D3', 'G3', 'B3', 'D4', 'F#4', 'A4']],
  [2, ['D3', 'A3', 'C#4', 'E4', 'A4']],
  [2, ['D3', 'A3', 'D4', 'F#4', 'A4']]
 ];
 const progB = [
  [1, ['D3', 'A3', 'D4', 'F#4']],
  [1, ['C#3', 'A3', 'C#4', 'E4']],
  [1, ['B2', 'F#3', 'B3', 'D4', 'A4']],
  [1, ['F#2', 'C#3', 'F#3', 'A3', 'E4']],
  [1, ['G2', 'D3', 'G3', 'B3', 'F#4']],
  [1, ['F#2', 'D3', 'F#3', 'A3', 'D4']],
  [1, ['E2', 'B2', 'E3', 'G3', 'D4']],
  [1, ['A2', 'E3', 'A3', 'C#4', 'E4']]
 ];
 const progC = [
  [2, ['G2', 'D3', 'G3', 'B3', 'F#4']],
  [2, ['A2', 'E3', 'A3', 'C#4', 'E4']],
  [2, ['B2', 'F#3', 'B3', 'D4', 'F#4']],
  [2, ['D3', 'A3', 'D4', 'F#4', 'A4']]
 ];

 // Shimmering harp air-currents + celesta rising feather sparks
 b.arp(0, 'harp', progA, [0, 1, 2, 3, 4, 5, 4, 3], 0.5, { vel: 0.64, pan: -0.24, gate: 2.5 });
 b.arp(8, 'harp', progB, [0, 1, 2, 3, 2, 1, 2, 3], 0.5, { vel: 0.68, pan: -0.24, gate: 2.3 });
 b.arp(16, 'harp', progC, [0, 1, 2, 3, 4, 3, 2, 1], 0.5, { vel: 0.66, pan: -0.22, gate: 2.5 });

 b.arp(0, 'celesta', progA, [2, 4, 5, null, 3, 5, null, 4], 0.5, { vel: 0.52, pan: 0.34, gate: 2.8, expr: 'shimmer' });
 b.arp(16, 'celesta', progC, [2, 3, 4, null, 3, 4, null, 2], 0.5, { vel: 0.56, pan: 0.34, gate: 2.8, expr: 'shimmer' });

 // Wide open, breathtaking string swell
 b.chords(0, 'strings', [
  [2, ['D3', 'A3', 'E4', 'F#4'], 0.72], [2, ['D3', 'G3', 'B3', 'F#4'], 0.78],
  [2, ['D3', 'A3', 'C#4', 'E4'], 0.76], [2, ['D3', 'A3', 'D4', 'F#4'], 0.82]
 ], { vel: 0.56, pan: 0.02 });
 b.chords(8, 'strings', [
  [1, ['D3', 'A3', 'F#4'], 0.88], [1, ['C#3', 'A3', 'E4'], 0.86],
  [1, ['B2', 'F#3', 'D4', 'A4'], 0.92], [1, ['F#2', 'C#3', 'A3', 'E4'], 0.88],
  [1, ['G2', 'D3', 'B3', 'F#4'], 0.94], [1, ['F#2', 'D3', 'A3', 'D4'], 0.9],
  [1, ['E2', 'B2', 'G3', 'D4'], 0.88], [1, ['A2', 'E3', 'C#4', 'E4'], 0.92]
 ], { vel: 0.64, pan: 0 });
 b.chords(16, 'strings', [
  [2, ['G2', 'D3', 'B3', 'F#4'], 0.94], [2, ['A2', 'E3', 'C#4', 'E4'], 0.92],
  [2, ['B2', 'F#3', 'D4', 'A4'], 0.9], [2, ['D3', 'A3', 'D4', 'F#4'], 0.86]
 ], { vel: 0.62, pan: 0 });

 // Section A (bars 0-7): Breathless updraft glide on solo flute
 b.phrase(0, 'flute', [
  ['-', 2], ['A4', 2, 0.88], ['F#4', 2, 0.86], ['E4', 2, 0.84],
  ['G4', 1.5, 0.92], ['A4', 0.5, 0.94], ['B4', 2, 0.98], ['A4', 2, 0.94], ['F#4', 2, 0.9],
  ['E4', 1.5, 0.9], ['F#4', 0.5, 0.92], ['A4', 2, 0.98], ['C#5', 2, 1.0], ['B4', 2, 0.96],
  ['A4', 4, 0.98], ['F#4', 3, 0.9], ['-', 1]
 ], { vel: 0.76, pan: -0.18, expr: 'lyrical' });

 // Section B (bars 8-15): RADIANT, HEARTBREAKINGLY BEAUTIFUL RETURN OF SOREN'S THEME on Solo Cello + Flute!
 b.phrase(8, 'cello', [
  ['D3', 0.5, 0.9], ['E3', 0.5, 0.94], ['F#3', 1, 1.0], ['A3', 1.5, 1.06], ['B3', 0.5, 1.0],
  ['A3', 1.5, 1.04], ['E3', 0.5, 0.94], ['F#3', 2, 0.98],
  ['D3', 1, 0.94], ['F#3', 1, 1.0], ['B3', 1.5, 1.06], ['A3', 0.5, 0.98],
  ['F#3', 2.5, 1.0], ['-', 0.5], ['E3', 0.5, 0.92], ['F#3', 0.5, 0.96],
  ['G3', 1, 1.0], ['B3', 1, 1.04], ['D4', 1.5, 1.1], ['C#4', 0.5, 1.0],
  ['A3', 1.5, 1.04], ['F#3', 0.5, 0.96], ['D3', 1.5, 0.94], ['E3', 0.5, 0.94],
  ['F#3', 1, 1.0], ['G3', 1, 1.02], ['F#3', 1, 0.98], ['D3', 1, 0.94],
  ['E3', 3, 0.96], ['-', 1]
 ], { vel: 0.88, pan: 0.18, expr: 'soulful' });

 b.phrase(8, 'flute', [
  ['-', 2], ['F#5', 2, 0.92], ['E5', 2, 0.9], ['C#5', 2, 0.88],
  ['D5', 2, 0.94], ['F#5', 2, 0.98], ['E5', 3, 0.94], ['-', 1],
  ['B4', 1, 0.92], ['D5', 1, 0.96], ['G5', 2, 1.02], ['F#5', 2, 0.98], ['D5', 2, 0.92],
  ['B4', 2, 0.92], ['D5', 2, 0.96], ['C#5', 3, 0.94], ['-', 1]
 ], { vel: 0.72, pan: -0.2, expr: 'lyrical' });

 // Section C (bars 16-23): Noble French Horn honors Grimble in warm D Major catharsis
 b.phrase(16, 'horn', [
  ['B4', 2, 0.96], ['A4', 1, 0.94], ['G4', 1, 0.92], ['F#4', 2, 0.94], ['D4', 2, 0.9],
  ['E4', 2, 0.94], ['A4', 2, 1.0], ['G4', 2, 0.96], ['E4', 2, 0.92],
  ['F#4', 2, 0.98], ['B4', 2, 1.04], ['A4', 2, 1.0], ['F#4', 2, 0.94],
  ['A4', 3, 1.0], ['F#4', 2, 0.94], ['D4', 2.5, 0.88], ['-', 0.5]
 ], { vel: 0.8, pan: 0.14, expr: 'noble' });

 b.bass(0, 'cello', [
  [2, 'D2'], [2, 'D2'], [2, 'D2'], [2, 'D2'],
  [1, 'D2'], [1, 'C#2'], [1, 'B1'], [1, 'F#2'],
  [1, 'G2'], [1, 'F#2'], [1, 'E2'], [1, 'A2'],
  [2, 'G2'], [2, 'A2'], [2, 'B1'], [2, 'D2']
 ], null, { vel: 0.66, pan: 0.12 });

 return b.finish();
}

function buildOasisStars() {
 const b = createBuilder(MUSIC_THEMES.oasis_stars); // 4/4, 76 BPM, 24 bars — A Major (Starlit Wonder!)
 const progA = [
  [1, ['A2', 'E3', 'A3', 'B3', 'C#4', 'E4']],
  [1, ['G#2', 'E3', 'G#3', 'B3', 'E4']],
  [1, ['F#2', 'C#3', 'F#3', 'A3', 'E4']],
  [1, ['D2', 'A2', 'D3', 'F#3', 'C#4']],
  [1, ['C#3', 'A3', 'C#4', 'E4']],
  [1, ['B2', 'F#3', 'B3', 'D4', 'A4']],
  [1, ['E2', 'B2', 'E3', 'A3', 'B3']],
  [1, ['E2', 'B2', 'E3', 'G#3', 'B3']]
 ];
 const progB = [
  [1, ['D3', 'A3', 'C#4', 'F#4']],
  [1, ['E3', 'B3', 'D4', 'G#4']],
  [1, ['C#3', 'G#3', 'B3', 'E4']],
  [1, ['F#2', 'C#3', 'A3', 'E4']],
  [1, ['B2', 'F#3', 'A3', 'D4']],
  [1, ['C#3', 'G#3', 'B3', 'E4']],
  [1, ['D3', 'A3', 'C#4', 'F#4']],
  [1, ['E2', 'B2', 'E3', 'G#3', 'B3']]
 ];

 // Sparkling starlight celesta reflections over still oasis water!
 b.arp(0, 'celesta', [
  [1, ['E5', 'A5', 'B5', 'C#6']], [1, ['E5', 'G#5', 'B5']],
  [1, ['C#5', 'E5', 'A5', 'B5']], [1, ['A4', 'C#5', 'F#5', 'A5']],
  [1, ['E5', 'A5', 'C#6']], [1, ['D5', 'F#5', 'A5', 'C#6']],
  [1, ['B4', 'E5', 'A5']], [1, ['B4', 'E5', 'G#5', 'B5']]
 ], [0, null, 1, 2, null, 3, 1, null], 0.5, { vel: 0.56, pan: 0.34, gate: 2.8, expr: 'shimmer' });
 b.arp(16, 'celesta', [
  [1, ['E5', 'A5', 'B5', 'C#6']], [1, ['E5', 'G#5', 'B5']],
  [1, ['C#5', 'E5', 'A5']], [1, ['A4', 'C#5', 'F#5', 'A5']],
  [1, ['E5', 'A5', 'C#6']], [1, ['D5', 'F#5', 'A5']],
  [1, ['B4', 'E5', 'A5']], [1, ['E5', 'G#5', 'B5', 'E6']]
 ], [0, 1, null, 2, 3, null, 1, null], 0.5, { vel: 0.58, pan: 0.34, gate: 2.8, expr: 'shimmer' });

 // Gentle desert-night harp ripples
 b.arp(0, 'harp', progA, [0, 1, 2, 3, 4, 3, 2, 1], 0.5, { vel: 0.6, pan: -0.24, gate: 2.4 });
 b.arp(8, 'harp', progB, [0, 1, 2, 3, 2, 1, 2, 3], 0.5, { vel: 0.64, pan: -0.24, gate: 2.4 });
 b.arp(16, 'harp', progA, [0, 1, 2, 4, 3, 2, 1, 3], 0.5, { vel: 0.64, pan: -0.22, gate: 2.5 });

 // Warm desert-night strings
 b.chords(0, 'strings', [
  [1, ['A2', 'E3', 'B3', 'C#4'], 0.68], [1, ['G#2', 'E3', 'B3'], 0.66],
  [1, ['F#2', 'C#3', 'A3', 'E4'], 0.72], [1, ['D2', 'A2', 'F#3', 'C#4'], 0.74],
  [1, ['C#3', 'A3', 'E4'], 0.72], [1, ['B2', 'F#3', 'D4'], 0.72],
  [1, ['E2', 'B2', 'A3'], 0.72], [1, ['E2', 'B2', 'G#3'], 0.7]
 ], { vel: 0.52, pan: 0.04 });
 b.chords(8, 'strings', [
  [1, ['D3', 'A3', 'C#4', 'F#4'], 0.82], [1, ['E3', 'B3', 'D4', 'G#4'], 0.84],
  [1, ['C#3', 'G#3', 'B3', 'E4'], 0.82], [1, ['F#2', 'C#3', 'A3', 'E4'], 0.84],
  [1, ['B2', 'F#3', 'A3', 'D4'], 0.82], [1, ['C#3', 'G#3', 'B3', 'E4'], 0.84],
  [1, ['D3', 'A3', 'C#4', 'F#4'], 0.88], [1, ['E2', 'B2', 'G#3', 'B3'], 0.86]
 ], { vel: 0.58, pan: 0.02 });
 b.chords(16, 'strings', [
  [1, ['A2', 'E3', 'C#4', 'E4'], 0.84], [1, ['G#2', 'E3', 'B3', 'E4'], 0.82],
  [1, ['F#2', 'C#3', 'A3', 'E4'], 0.86], [1, ['D2', 'A2', 'F#3', 'C#4'], 0.88],
  [1, ['C#3', 'A3', 'E4'], 0.84], [1, ['B2', 'F#3', 'D4', 'A4'], 0.82],
  [1, ['E2', 'B2', 'A3', 'E4'], 0.8], [1, ['E2', 'B2', 'G#3', 'B3'], 0.78]
 ], { vel: 0.58, pan: 0.02 });

 // A (bars 0-7): Serene flute singing under the oasis stars
 b.phrase(0, 'flute', [
  ['-', 1], ['E4', 1, 0.84], ['A4', 1, 0.92], ['B4', 1, 0.96],
  ['C#5', 2, 1.0], ['B4', 1, 0.92], ['G#4', 1, 0.88],
  ['A4', 2, 0.96], ['E4', 2, 0.88],
  ['F#4', 1.5, 0.94], ['G#4', 0.5, 0.92], ['A4', 2, 0.98],
  ['E4', 2, 0.92], ['A4', 1, 0.94], ['C#5', 1, 0.98],
  ['B4', 2, 0.98], ['A4', 1, 0.92], ['F#4', 1, 0.88],
  ['A4', 2, 0.94], ['G#4', 1, 0.9], ['E4', 1, 0.86],
  ['E4', 3, 0.86], ['-', 1]
 ], { vel: 0.74, pan: -0.18, expr: 'lyrical' });

 // B (bars 8-15): Warm Flute + Solo Cello duet of friendship
 b.phrase(8, 'cello', [
  ['F#3', 1, 0.9], ['A3', 1, 0.96], ['C#4', 2, 1.02],
  ['B3', 1.5, 0.98], ['A3', 0.5, 0.92], ['G#3', 2, 0.94],
  ['G#3', 1, 0.92], ['B3', 1, 0.98], ['E4', 2, 1.04],
  ['C#4', 2, 1.0], ['A3', 2, 0.94],
  ['D3', 1, 0.92], ['F#3', 1, 0.96], ['A3', 2, 1.0],
  ['G#3', 1, 0.94], ['B3', 1, 0.98], ['E4', 2, 1.02],
  ['C#4', 2, 1.02], ['A3', 2, 0.96],
  ['B3', 3, 0.96], ['-', 1]
 ], { vel: 0.8, pan: 0.2, expr: 'soulful' });

 b.phrase(8, 'flute', [
  ['-', 2], ['F#5', 1, 0.9], ['E5', 1, 0.88],
  ['D5', 2, 0.92], ['B4', 2, 0.88],
  ['-', 2], ['G#5', 1, 0.92], ['F#5', 1, 0.9],
  ['E5', 2, 0.96], ['C#5', 2, 0.9],
  ['-', 1], ['D5', 1, 0.9], ['C#5', 1, 0.92], ['B4', 1, 0.88],
  ['B4', 2, 0.92], ['G#4', 2, 0.88],
  ['A4', 1, 0.92], ['C#5', 1, 0.96], ['F#5', 2, 1.0],
  ['E5', 3, 0.96], ['-', 1]
 ], { vel: 0.7, pan: -0.2, expr: 'lyrical' });

 // C (bars 16-23): Distant Noble French Horn beckoning east with the Ga'Hoole Legend Motif!
 b.phrase(16, 'horn', [
  ['A3', 1, 0.84], ['E4', 2, 0.98], ['D4', 1, 0.92],
  ['E4', 2, 0.96], ['G#4', 2, 1.0],
  ['A4', 2, 1.04], ['E4', 2, 0.96],
  ['F#4', 1.5, 0.98], ['E4', 0.5, 0.92], ['D4', 2, 0.94],
  ['E4', 2, 0.96], ['A4', 2, 1.02],
  ['F#4', 2, 0.98], ['D4', 2, 0.92],
  ['E4', 2, 0.96], ['A4', 2, 1.0],
  ['G#4', 3, 0.94], ['-', 1]
 ], { vel: 0.78, pan: 0.18, expr: 'noble' });

 b.bass(0, 'cello', [
  [1, 'A2'], [1, 'G#2'], [1, 'F#2'], [1, 'D2'],
  [1, 'C#2'], [1, 'B1'], [1, 'E2'], [1, 'E2'],
  [1, 'D2'], [1, 'E2'], [1, 'C#2'], [1, 'F#2'],
  [1, 'B1'], [1, 'C#2'], [1, 'D2'], [1, 'E2'],
  [1, 'A2'], [1, 'G#2'], [1, 'F#2'], [1, 'D2'],
  [1, 'C#2'], [1, 'B1'], [1, 'E2'], [1, 'E2']
 ], null, { vel: 0.62, pan: 0.12 });

 return b.finish();
}

const MAJOR_SCALE_SEMITONES = [0, 2, 4, 5, 7, 9, 11];
const MINOR_SCALE_SEMITONES = [0, 2, 3, 5, 7, 8, 10];

function degreeToMidi(tonicMidi, scale, degree) {
 const d = Number(degree);
 if (!Number.isFinite(d) || d < 1) return tonicMidi;
 const idx = d - 1;
 const oct = Math.floor(idx / 7);
 const step = idx % 7;
 return tonicMidi + oct * 12 + scale[step];
}

function buildSiegeDrums() {
 const b = createBuilder(MUSIC_THEMES.siege_drums); // 4/4, 112 BPM, 20 bars — D Minor / Dorian (Siege Stages 1–2!)
 const progA = [
  [2, ['D2', 'A2', 'D3', 'F3']],
  [2, ['C2', 'G2', 'C3', 'E3']],
  [2, ['Bb1', 'F2', 'Bb2', 'D3']],
  [2, ['A1', 'E2', 'A2', 'C#3']]
 ];
 const progB = [
  [2, ['D2', 'A2', 'D3', 'G3']],
  [2, ['F2', 'C3', 'F3', 'A3']],
  [2, ['G2', 'D3', 'G3', 'Bb3']],
  [2, ['A2', 'E3', 'A3', 'C#4']],
  [2, ['Bb1', 'F2', 'Bb2', 'D3']],
  [2, ['A1', 'E2', 'A2', 'C#3']]
 ];

 // Relentless low war-drum ostinato across all 20 bars
 b.perc(0, 8, [
  [0, 'D2', 1.1, 0.94, 'timpani'],
  [0.5, 'A2', 0.45, 0.62, 'bodhran'],
  [1, 'D3', 0.5, 0.78, 'bodhran'],
  [1.5, 'A2', 0.45, 0.66, 'bodhran'],
  [2, 'D2', 0.9, 0.88, 'timpani'],
  [2.5, 'E4', 0.25, 0.45, 'brush'],
  [3, 'A2', 0.5, 0.76, 'bodhran'],
  [3.5, 'D3', 0.5, 0.82, 'bodhran']
 ], { vel: 0.82, pan: 0.02 });
 b.perc(8, 12, [
  [0, 'D2', 1.2, 0.96, 'timpani'],
  [0.5, 'A2', 0.45, 0.72, 'bodhran'],
  [1, 'D3', 0.5, 0.84, 'bodhran'],
  [1.5, 'A2', 0.45, 0.74, 'bodhran'],
  [2, 'D2', 1.0, 0.92, 'timpani'],
  [2.5, 'D3', 0.45, 0.78, 'bodhran'],
  [3, 'A2', 0.5, 0.82, 'bodhran'],
  [3.5, 'D2', 0.5, 0.88, 'timpani']
 ], { vel: 0.86, pan: 0 });

 // Driving harp rhythmic pulse
 b.arp(0, 'harp', progA, [0, 1, 2, 3, 2, 1, 2, 3], 0.5, { vel: 0.64, pan: -0.24, gate: 0.85 });
 b.arp(8, 'harp', progB, [0, 1, 2, 3, 2, 1, 3, 2], 0.5, { vel: 0.7, pan: -0.24, gate: 0.9 });

 // Low cello war-ostinato bass across all 20 bars
 b.bass(0, 'cello', [
  [2, ['D2', 'D2', 'A2', 'D2']], [2, ['C2', 'C2', 'G2', 'C2']],
  [2, ['Bb1', 'Bb1', 'F2', 'Bb1']], [2, ['A1', 'A1', 'E2', 'A1']],
  [2, ['D2', 'A2', 'D2', 'G2']], [2, ['F2', 'C2', 'F2', 'A2']],
  [2, ['G2', 'D2', 'G2', 'Bb2']], [2, ['A2', 'E2', 'A2', 'C#2']],
  [2, ['Bb1', 'F2', 'Bb1', 'D2']], [2, ['A1', 'E2', 'A1', 'E2']]
 ], [1, 1, 1, 1], { vel: 0.82, pan: 0.14, gate: 0.82 });

 // Taut brass-backed strings across all 20 bars
 b.chords(0, 'strings', [
  [2, ['D3', 'F3', 'A3'], 0.78], [2, ['C3', 'E3', 'G3'], 0.76],
  [2, ['Bb2', 'D3', 'F3'], 0.82], [2, ['A2', 'C#3', 'E3'], 0.86],
  [2, ['D3', 'G3', 'A3'], 0.88], [2, ['F3', 'A3', 'C4'], 0.9],
  [2, ['G3', 'Bb3', 'D4'], 0.92], [2, ['A3', 'C#4', 'E4'], 0.94],
  [2, ['Bb2', 'F3', 'D4'], 0.94], [2, ['A2', 'E3', 'C#4'], 0.96]
 ], { vel: 0.6, pan: 0.04 });

 // Brassy French horn blasting fragments of Twilight's march ([1,1],[1,0.5],[1,0.5],[5,2],[4,1],[3,1],[2,1],[1,1])
 b.phrase(0, 'horn', [
  // Bars 0-3: Twilight's march in D minor (D4-D4-D4-A4-G4-F4-E4-D4)
  ['D4', 1, 0.98], ['D4', 0.5, 0.94], ['D4', 0.5, 0.96], ['A4', 2, 1.06],
  ['G4', 1, 0.98], ['F4', 1, 0.96], ['E4', 1, 0.94], ['D4', 1, 0.98],
  ['C4', 1, 0.94], ['C4', 0.5, 0.92], ['C4', 0.5, 0.94], ['G4', 2, 1.04],
  ['F4', 1, 0.96], ['E4', 1, 0.94], ['D4', 1, 0.92], ['C4', 1, 0.94],
  // Bars 4-7: Bb -> A rallying lift
  ['Bb3', 1, 0.94], ['Bb3', 0.5, 0.92], ['Bb3', 0.5, 0.94], ['F4', 2, 1.04],
  ['E4', 1, 0.98], ['D4', 1, 0.96], ['C4', 1, 0.94], ['Bb3', 1, 0.94],
  ['A3', 1, 0.94], ['A3', 0.5, 0.94], ['A3', 0.5, 0.96], ['E4', 2, 1.06],
  ['F4', 1, 1.0], ['E4', 1, 0.98], ['C#4', 1.5, 1.0], ['-', 0.5],
  // Bars 8-15: Twilight's march in F major/D minor high register
  ['F4', 1, 1.0], ['F4', 0.5, 0.96], ['F4', 0.5, 0.98], ['C5', 2, 1.08],
  ['Bb4', 1, 1.02], ['A4', 1, 1.0], ['G4', 1, 0.98], ['F4', 1, 1.0],
  ['F4', 1, 1.0], ['A4', 1, 1.04], ['C5', 2, 1.08],
  ['Bb4', 1, 1.02], ['A4', 1, 1.0], ['G4', 1, 0.98], ['F4', 1, 0.98],
  ['G4', 1, 1.0], ['G4', 0.5, 0.96], ['G4', 0.5, 0.98], ['D5', 2, 1.1],
  ['C5', 1, 1.04], ['Bb4', 1, 1.02], ['A4', 1, 1.0], ['G4', 1, 0.98],
  ['A4', 1, 1.02], ['A4', 0.5, 0.98], ['A4', 0.5, 1.0], ['E5', 2, 1.1],
  ['D5', 1, 1.04], ['C#5', 1, 1.02], ['A4', 1.5, 1.0], ['-', 0.5],
  // Bars 16-19: Final Siege horn charge back to D
  ['Bb4', 1, 1.04], ['Bb4', 0.5, 1.0], ['Bb4', 0.5, 1.02], ['D5', 2, 1.1],
  ['C5', 1, 1.02], ['Bb4', 1, 1.0], ['A4', 1, 0.98], ['G4', 1, 0.96],
  ['A4', 1, 1.04], ['A4', 0.5, 1.0], ['A4', 0.5, 1.02], ['E4', 2, 1.04],
  ['F4', 1, 1.0], ['E4', 1, 0.98], ['D4', 1.5, 1.02], ['-', 0.5]
 ], { vel: 0.88, pan: 0.14, expr: 'heroic', legato: 0.88 });

 // Urgent high flute calls answering the war-horns (bars 8-19)
 b.phrase(8, 'flute', [
  ['A5', 1, 0.94], ['G5', 1, 0.92], ['F5', 2, 0.96], ['-', 4],
  ['A5', 1, 0.96], ['F5', 1, 0.94], ['C5', 2, 0.96], ['-', 4],
  ['Bb5', 1, 0.98], ['A5', 1, 0.96], ['G5', 2, 0.98], ['-', 4],
  ['A5', 1, 1.0], ['G5', 1, 0.96], ['E5', 2, 0.98], ['-', 4],
  ['F5', 1, 0.98], ['G5', 1, 1.0], ['A5', 2, 1.04], ['G5', 2, 0.98], ['F5', 2, 0.96],
  ['E5', 2, 1.0], ['C#5', 2, 0.96], ['D5', 3, 1.0], ['-', 1]
 ], { vel: 0.76, pan: -0.2, expr: 'urgent' });

 return b.finish();
}

function buildMetalBeak() {
 const b = createBuilder(MUSIC_THEMES.metal_beak); // 4/4, 88 BPM, 20 bars — D Minor (Siege Stage 3: Soren's motif in minor, slower, falling last note!)
 const progA = [
  [2, ['D2', 'A2', 'D3', 'F3']],
  [2, ['Bb1', 'F2', 'Bb2', 'D3']],
  [2, ['G2', 'D3', 'G3', 'Bb3']],
  [2, ['A1', 'E2', 'A2', 'C#3']]
 ];
 const progB = [
  [2, ['Bb1', 'F2', 'Bb2', 'D3']],
  [2, ['G2', 'D3', 'G3', 'Bb3']],
  [2, ['E2', 'Bb2', 'E3', 'G3']],
  [2, ['A1', 'E2', 'A2', 'C#3']],
  [2, ['D2', 'A2', 'D3', 'F3']],
  [2, ['A1', 'E2', 'A2', 'C#3']]
 ];

 // Heavy iron timpani blows + hollow bodhrán pulse across all 20 bars
 b.perc(0, 8, [
  [0, 'D2', 1.6, 0.95, 'timpani'],
  [2, 'A2', 1.1, 0.74, 'bodhran'],
  [3.5, 'D2', 0.6, 0.78, 'timpani']
 ], { vel: 0.8, pan: 0 });
 b.perc(8, 12, [
  [0, 'D2', 1.6, 0.98, 'timpani'],
  [1.5, 'A2', 0.6, 0.7, 'bodhran'],
  [2, 'D2', 1.2, 0.88, 'timpani'],
  [3, 'A2', 0.7, 0.78, 'bodhran'],
  [3.5, 'D2', 0.5, 0.82, 'timpani']
 ], { vel: 0.84, pan: 0 });

 // Dark ominous harp arpeggio
 b.arp(0, 'harp', progA, [0, 1, 2, 3, 2, 1, 0, 2], 0.5, { vel: 0.56, pan: -0.26, gate: 1.6 });
 b.arp(8, 'harp', progB, [0, 1, 2, 3, 2, 1, 3, 2], 0.5, { vel: 0.62, pan: -0.26, gate: 1.5 });

 // Brooding orchestral low strings
 b.chords(0, 'strings', [
  [2, ['D2', 'A2', 'F3', 'E4'], 0.82], [2, ['Bb2', 'F3', 'A3', 'D4'], 0.84],
  [2, ['G2', 'D3', 'Bb3', 'F4'], 0.84], [2, ['A2', 'E3', 'G3', 'C#4'], 0.88],
  [2, ['Bb2', 'F3', 'D4'], 0.9], [2, ['G2', 'D3', 'Bb3', 'D4'], 0.9],
  [2, ['E2', 'Bb2', 'G3', 'D4'], 0.92], [2, ['A2', 'E3', 'A3', 'C#4'], 0.94],
  [2, ['D2', 'A2', 'F3', 'D4'], 0.96], [2, ['A2', 'E3', 'G3', 'C#4'], 0.94]
 ], { vel: 0.64, pan: 0.02, expr: 'dark' });

 // Deep cello bass across all 20 bars
 b.bass(0, 'cello', [
  [2, ['D2', 'A1']], [2, ['Bb1', 'F2']], [2, ['G2', 'D2']], [2, ['A1', 'E2']],
  [2, ['Bb1', 'F2']], [2, ['G2', 'D2']], [2, ['E2', 'Bb1']], [2, ['A1', 'E2']],
  [2, ['D2', 'A1']], [2, ['A1', 'E2']]
 ], [2, 2], { vel: 0.82, pan: 0.14, expr: 'dark' });

 // Section A (bars 0-7): Soren's motif (1-4-5-8-7-5-4...) recast in D Minor, slower, with a FALLING last note (G4 -> F4 -> E4 -> C#4)!
 b.phrase(0, 'horn', [
  ['D4', 1.5, 0.96], ['G4', 1.5, 1.0], ['A4', 1, 1.04],
  ['D5', 1.5, 1.08], ['C5', 2.5, 1.04],
  ['A4', 2, 1.0], ['G4', 1, 0.96], ['F4', 1, 0.94],
  ['E4', 3, 0.94], ['-', 1],
  ['D4', 1.5, 0.98], ['G4', 1.5, 1.02], ['A4', 1, 1.06],
  ['Bb4', 1.5, 1.08], ['A4', 2.5, 1.02],
  ['G4', 2, 1.0], ['F4', 1, 0.96], ['E4', 1, 0.94],
  ['C#4', 3, 0.94], ['-', 1]
 ], { vel: 0.86, pan: 0.14, expr: 'mournful' });

 // Section B (bars 8-15): Grieving solo cello + spectral flute echoing the fallen motif
 b.phrase(8, 'cello', [
  ['D3', 1, 0.94], ['G3', 1, 0.98], ['A3', 1, 1.02], ['Bb3', 1, 1.06],
  ['A3', 2, 1.02], ['F3', 2, 0.96],
  ['G3', 1, 0.96], ['Bb3', 1, 1.02], ['D4', 2, 1.06],
  ['C4', 2, 1.0], ['Bb3', 2, 0.96],
  ['E3', 1, 0.94], ['G3', 1, 0.98], ['Bb3', 2, 1.04],
  ['A3', 2, 1.0], ['G3', 2, 0.96],
  ['F3', 1.5, 0.98], ['E3', 1.5, 0.94], ['D3', 1, 0.92],
  ['C#3', 3, 0.92], ['-', 1]
 ], { vel: 0.86, pan: 0.2, expr: 'soulful' });

 b.phrase(8, 'flute', [
  ['-', 2], ['D5', 1, 0.9], ['C5', 1, 0.88], ['Bb4', 2, 0.92], ['A4', 2, 0.86],
  ['-', 2], ['Bb4', 1, 0.9], ['A4', 1, 0.88], ['G4', 2, 0.9], ['F4', 2, 0.86],
  ['-', 2], ['G4', 1, 0.92], ['F4', 1, 0.9], ['E4', 2, 0.92], ['D4', 2, 0.88],
  ['A4', 1.5, 0.96], ['G4', 1.5, 0.92], ['F4', 1, 0.9], ['E4', 3, 0.88], ['-', 1]
 ], { vel: 0.74, pan: -0.2, expr: 'haunting' });

 // Section C (bars 16-19): Full tragic brass statement of Soren's minor motif falling down to D4
 b.phrase(16, 'horn', [
  ['D4', 1, 1.0], ['G4', 1, 1.04], ['A4', 1, 1.08], ['D5', 1, 1.1],
  ['C5', 2, 1.06], ['A4', 2, 1.02],
  ['G4', 1.5, 1.0], ['F4', 1.5, 0.96], ['E4', 1, 0.94],
  ['D4', 3, 0.96], ['-', 1]
 ], { vel: 0.9, pan: 0.12, expr: 'mournful' });

 return b.finish();
}

function buildDawnOverTheTree() {
 const b = createBuilder(MUSIC_THEMES.dawn_over_the_tree); // 4/4, 72 BPM, 20 bars — D Major (Epilogue: Eglantine's lullaby -> Soren's motif in full major, unhurried!)
 const progLullaby = [
  [2, ['D3', 'A3', 'D4', 'F#4', 'A4']],
  [2, ['G2', 'D3', 'G3', 'B3', 'D4']],
  [2, ['B2', 'F#3', 'B3', 'D4', 'F#4']],
  [2, ['A2', 'E3', 'A3', 'C#4', 'E4']]
 ];
 const progDawn = [
  [2, ['D3', 'A3', 'D4', 'F#4', 'A4']],
  [2, ['G2', 'D3', 'G3', 'B3', 'F#4']],
  [2, ['A2', 'E3', 'A3', 'C#4', 'E4']],
  [2, ['B2', 'F#3', 'B3', 'D4', 'A4']],
  [2, ['G2', 'D3', 'G3', 'B3', 'D4']],
  [2, ['D3', 'A3', 'D4', 'F#4', 'A4']]
 ];

 // Rippling sunrise Celtic harp across all 20 bars
 b.arp(0, 'harp', progLullaby, [0, 1, 2, 3, 4, 3, 2, 1], 0.5, { vel: 0.62, pan: -0.24, gate: 2.3 });
 b.arp(8, 'harp', progDawn, [0, 1, 2, 4, 3, 2, 1, 3], 0.5, { vel: 0.68, pan: -0.24, gate: 2.4 });

 // Warm glowing sunrise strings across all 20 bars
 b.chords(0, 'strings', [
  [2, ['D3', 'F#3', 'A3'], 0.64], [2, ['G2', 'D3', 'B3'], 0.68],
  [2, ['B2', 'F#3', 'D4'], 0.68], [2, ['A2', 'E3', 'C#4'], 0.7],
  [2, ['D3', 'A3', 'F#4'], 0.82], [2, ['G2', 'D3', 'B3', 'F#4'], 0.86],
  [2, ['A2', 'E3', 'C#4', 'E4'], 0.86], [2, ['B2', 'F#3', 'D4', 'A4'], 0.9],
  [2, ['G2', 'D3', 'B3', 'D4'], 0.88], [2, ['D3', 'A3', 'D4', 'F#4'], 0.92]
 ], { vel: 0.56, pan: 0.04 });

 // Deep warm cello roots across all 20 bars
 b.bass(0, 'cello', [
  [2, 'D2'], [2, 'G2'], [2, 'B2'], [2, 'A2'],
  [2, 'D2'], [2, 'G2'], [2, 'A2'], [2, 'B2'],
  [2, 'G2'], [2, 'D2']
 ], null, { vel: 0.66, pan: 0.14 });

 // Section A (bars 0-7): Eglantine's lullaby (5-3-4-5-3-2-1 -> A4-F#4-G4-A4-F#4-E4-D4) on gentle celesta & flute
 b.phrase(0, 'celesta', [
  ['A5', 2, 0.72], ['F#5', 1, 0.66], ['G5', 1, 0.68],
  ['A5', 2, 0.74], ['F#5', 2, 0.68],
  ['E5', 2, 0.66], ['D5', 4, 0.72], ['-', 2],
  ['A5', 2, 0.74], ['F#5', 1, 0.68], ['G5', 1, 0.7],
  ['A5', 2, 0.76], ['F#5', 2, 0.7],
  ['E5', 2, 0.68], ['D5', 4, 0.72], ['-', 2]
 ], { vel: 0.64, pan: 0.28, expr: 'shimmer' });

 b.phrase(2, 'flute', [
  ['A4', 2, 0.84], ['F#4', 1, 0.8], ['G4', 1, 0.82],
  ['A4', 2, 0.86], ['F#4', 2, 0.82],
  ['E4', 2, 0.8], ['D4', 4, 0.84], ['-', 2],
  ['F#4', 2, 0.84], ['G4', 2, 0.86], ['E4', 3, 0.82], ['-', 1]
 ], { vel: 0.74, pan: -0.18, expr: 'lyrical' });

 // Section B (bars 8-19): Soren's motif in full, major, unhurried (1-4-5-8-7-5-4-5 -> D4-G4-A4-D5-C#5-A4-G4-A4) on noble French horn + soaring flute!
 b.phrase(8, 'horn', [
  ['D4', 1.5, 0.9], ['G4', 1.5, 0.96], ['A4', 1, 1.0],
  ['D5', 2, 1.06], ['C#5', 2, 1.02],
  ['A4', 2, 0.98], ['G4', 2, 0.96],
  ['A4', 3, 1.02], ['-', 1],
  // Second soaring full statement ascending into sunrise D5
  ['D4', 1, 0.94], ['G4', 1, 0.98], ['A4', 1, 1.02], ['D5', 1, 1.08],
  ['C#5', 2, 1.04], ['A4', 2, 1.0],
  ['G4', 2, 0.98], ['A4', 2, 1.04],
  ['B4', 2, 1.04], ['A4', 2, 1.0],
  ['G4', 2, 0.98], ['F#4', 2, 0.96],
  ['A4', 2, 1.02], ['D5', 4, 1.08], ['-', 2]
 ], { vel: 0.84, pan: 0.14, expr: 'noble' });

 b.phrase(12, 'flute', [
  ['F#5', 2, 0.92], ['G5', 1, 0.94], ['A5', 1, 0.98],
  ['F#5', 2, 0.94], ['E5', 2, 0.9],
  ['D5', 2, 0.92], ['E5', 2, 0.94],
  ['F#5', 4, 0.98],
  ['B4', 2, 0.92], ['D5', 2, 0.96],
  ['F#5', 2, 0.98], ['A5', 2, 1.02],
  ['F#5', 4, 0.96], ['-', 4]
 ], { vel: 0.74, pan: -0.2, expr: 'lyrical' });

 return b.finish();
}

const MOTIF_SPECS = {
 soren: { tonic: 'D4', scale: MAJOR_SCALE_SEMITONES, targetSec: 2.0, lead: 'horn', pad: 'flute', chord: ['D3', 'A3', 'F#4'], expr: 'noble' },
 gylfie: { tonic: 'D4', scale: MAJOR_SCALE_SEMITONES, targetSec: 2.0, lead: 'celesta', pad: 'flute', chord: ['D4', 'A4', 'F#5'], expr: 'shimmer' },
 twilight: { tonic: 'F3', scale: MAJOR_SCALE_SEMITONES, targetSec: 2.0, lead: 'horn', pad: 'perc', chord: ['F2', 'C3', 'F3'], expr: 'heroic' },
 digger: { tonic: 'D2', scale: MAJOR_SCALE_SEMITONES, targetSec: 2.0, lead: 'cello', pad: 'strings', chord: ['D2', 'A2', 'D3'], expr: 'soulful' },
 otulissa: { tonic: 'A3', scale: MAJOR_SCALE_SEMITONES, targetSec: 2.0, lead: 'harp', pad: 'strings', chord: ['A3', 'C#4', 'E4'], expr: 'lyrical' },
 primrose: { tonic: 'G4', scale: MAJOR_SCALE_SEMITONES, targetSec: 2.0, lead: 'flute', pad: 'harp', chord: ['G3', 'D4', 'B4'], expr: 'joyful' },
 eglantine: { tonic: 'D4', scale: MAJOR_SCALE_SEMITONES, targetSec: 2.1, lead: 'celesta', pad: 'harp', chord: ['D3', 'F#3', 'A3'], expr: 'shimmer' }
};

export function compileMotifScore(owlId) {
 const raw = String(owlId || '').toLowerCase().replace(/^motif_/, '');
 const meta = MUSIC_THEMES['motif_' + raw];
 const spec = MOTIF_SPECS[raw];
 if (!meta || !spec) return null;
 const tonicMidi = noteToMidi(spec.tonic);
 const totalBeats = meta.notes.reduce((sum, [, d]) => sum + d, 0) || 8;
 const beatSec = spec.targetSec / totalBeats;
 const events = [];
 const pushMidi = (time, dur, midi, inst, vel, pan = 0, expr = 'normal') => {
  if (!Number.isFinite(midi)) return;
  events.push({
   time,
   dur: Math.max(0.05, dur),
   midi,
   freq: midiToFreq(midi),
   vel: Math.max(0.05, Math.min(1, vel)),
   inst,
   pan: Math.max(-0.9, Math.min(0.9, pan)),
   expr
  });
 };

 // Subtle chordal bed tailored to the owl's timbre
 spec.chord.forEach((n, idx) => {
  const m = noteToMidi(n);
  if (m != null) {
   const bedInst = spec.pad === 'perc' ? 'strings' : spec.pad;
   pushMidi(idx * 0.04, spec.targetSec * 0.85, m, bedInst, 0.44, -0.2 + idx * 0.2, 'normal');
  }
 });

 let cursor = 0;
 for (let i = 0; i < meta.notes.length; i++) {
  const [deg, beats] = meta.notes[i];
  const t = cursor * beatSec;
  const dur = Math.max(0.08, beats * beatSec * 0.95);
  const midi = degreeToMidi(tonicMidi, spec.scale, deg);
  pushMidi(t, dur, midi, spec.lead, 0.88, 0.08, spec.expr);
  if (raw === 'soren') {
   pushMidi(t + 0.01, dur, midi, 'flute', 0.62, -0.18, 'lyrical');
  } else if (raw === 'twilight') {
   pushMidi(t, dur * 0.9, midi + 12, 'horn', 0.64, -0.14, 'heroic');
   if (i === 0 || i === 3 || i === meta.notes.length - 1) {
    pushMidi(t, 0.35, noteToMidi('F2'), 'perc', 0.78, 0, i === 0 ? 'timpani' : 'bodhran');
   }
  } else if (raw === 'digger' && i % 2 === 0) {
   pushMidi(t, 0.3, noteToMidi('D2'), 'perc', 0.56, -0.05, 'bodhran');
  } else if (raw === 'gylfie' && i >= meta.notes.length - 3) {
   pushMidi(t, dur, midi - 12, 'flute', 0.58, -0.16, 'joyful');
  } else if (raw === 'otulissa' && i % 3 === 0) {
   pushMidi(t, dur * 1.1, midi - 12, 'cello', 0.56, 0.18, 'soulful');
  } else if (raw === 'primrose') {
   pushMidi(t, dur * 1.05, midi - 12, 'harp', 0.5, -0.22, 'normal');
  } else if (raw === 'eglantine') {
   pushMidi(t, dur * 1.15, midi - 12, 'harp', 0.54, -0.2, 'normal');
  }
  cursor += beats;
 }

 events.sort((a, b) => a.time - b.time);
 return {
  id: meta.id,
  kind: meta.id,
  owl: raw,
  isMotif: true,
  beatSec,
  totalBeats,
  durationSec: spec.targetSec,
  loopDurationSec: spec.targetSec,
  events
 };
}

const THEME_BUILDERS = {
 title: buildTitle,
 folio_lore: buildFolioLore,
 tyto_home: buildTytoHome,
 tyto_adventure: buildTytoAdventure,
 scuffle: buildScuffle,
 capture_night: buildCaptureNight,
 st_aggie_gloom: buildStAggieGloom,
 grimble_hope: buildGrimbleHope,
 canyon_stand: buildCanyonStand,
 canyon_flight: buildCanyonFlight,
 oasis_stars: buildOasisStars,
 siege_drums: buildSiegeDrums,
 metal_beak: buildMetalBeak,
 dawn_over_the_tree: buildDawnOverTheTree,
 motif_soren: () => compileMotifScore('soren'),
 motif_gylfie: () => compileMotifScore('gylfie'),
 motif_twilight: () => compileMotifScore('twilight'),
 motif_digger: () => compileMotifScore('digger'),
 motif_otulissa: () => compileMotifScore('otulissa'),
 motif_primrose: () => compileMotifScore('primrose'),
 motif_eglantine: () => compileMotifScore('eglantine')
};

const COMPILED_CACHE = new Map();

export function compileThemeScore(name) {
 const id = resolveThemeId(name);
 if (!COMPILED_CACHE.has(id)) {
  COMPILED_CACHE.set(id, THEME_BUILDERS[id]());
 }
 return COMPILED_CACHE.get(id);
}

/* ---------- ORCHESTRAL STINGERS ---------- */

export const MUSIC_STINGERS = ['victory', 'folio', 'sacrifice', 'flight', 'errand'];

export function compileStingerScore(kind) {
 const k = String(kind || 'errand').toLowerCase();
 if (k.startsWith('motif_') || MOTIF_SPECS[k]) {
  const motif = compileMotifScore(k);
  if (motif) return motif;
 }
 const ev = [];
 const add = (time, note, dur, inst, vel, pan = 0, expr = 'normal') => {
  const midi = noteToMidi(note);
  if (midi == null) return;
  ev.push({ time, dur, midi, freq: midiToFreq(midi), vel, inst, pan, expr });
 };

 if (k === 'victory') {
  // Radiant D Major heroic fanfare + harp sweep + celesta crown (~3.2s)
  ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5'].forEach((n, i) => add(i * 0.08, n, 1.8, 'harp', 0.72, -0.25 + i * 0.1));
  add(0.05, 'D3', 2.6, 'strings', 0.62, -0.15);
  add(0.08, 'A3', 2.6, 'strings', 0.62, 0.15);
  add(0.1, 'F#4', 2.6, 'strings', 0.65, 0.0);
  add(0.15, 'D4', 0.32, 'horn', 0.82, 0.12, 'noble');
  add(0.45, 'F#4', 0.32, 'horn', 0.86, 0.12, 'noble');
  add(0.75, 'A4', 0.42, 'horn', 0.92, 0.12, 'noble');
  add(1.15, 'D5', 1.65, 'horn', 0.96, 0.12, 'noble');
  add(1.18, 'F#5', 1.5, 'celesta', 0.7, 0.28, 'shimmer');
  add(1.36, 'A5', 1.5, 'celesta', 0.74, 0.34, 'shimmer');
  add(0.12, 'D2', 1.8, 'perc', 0.72, 0, 'timpani');
  return { kind: 'victory', durationSec: 3.1, events: ev };
 }

 if (k === 'folio') {
  // Ancient Lydian storybook harp shimmer + starlight chime (~2.6s)
  ['G3', 'A3', 'B3', 'C#4', 'D4', 'F#4', 'A4'].forEach((n, i) => add(i * 0.11, n, 1.7, 'harp', 0.66, -0.3 + i * 0.1));
  add(0.45, 'D5', 1.8, 'celesta', 0.64, 0.25, 'shimmer');
  add(0.72, 'F#5', 1.8, 'celesta', 0.68, 0.32, 'shimmer');
  add(0.85, 'B4', 1.4, 'flute', 0.68, -0.14, 'lyrical');
  add(0.1, 'G3', 2.1, 'strings', 0.46, 0);
  add(0.15, 'D4', 2.1, 'strings', 0.46, 0.1);
  return { kind: 'folio', durationSec: 2.7, events: ev };
 }

 if (k === 'sacrifice') {
  // Dignified heartrending E minor elegy (~3.6s)
  add(0.0, 'E2', 2.4, 'perc', 0.78, 0, 'timpani');
  add(0.05, 'E2', 3.2, 'strings', 0.62, -0.1, 'dark');
  add(0.08, 'B2', 3.2, 'strings', 0.62, 0.1, 'dark');
  add(0.12, 'G3', 3.1, 'strings', 0.6, 0, 'dark');
  add(0.16, 'F#4', 2.9, 'strings', 0.56, 0.08, 'dark');
  add(0.25, 'E3', 1.1, 'cello', 0.88, 0.18, 'soulful');
  add(1.3, 'G3', 0.9, 'cello', 0.9, 0.18, 'soulful');
  add(2.15, 'F#3', 1.35, 'cello', 0.84, 0.18, 'soulful');
  add(0.35, 'E4', 0.95, 'horn', 0.82, -0.12, 'mournful');
  add(1.3, 'B3', 2.1, 'horn', 0.86, -0.12, 'mournful');
  return { kind: 'sacrifice', durationSec: 3.6, events: ev };
 }

 if (k === 'flight') {
  // Exhilarating rising updraft lift in F Major (~2.8s)
  ['F4', 'G4', 'A4', 'C5', 'D5', 'F5', 'A5'].forEach((n, i) => add(i * 0.1, n, 1.5, 'celesta', 0.62 + i * 0.03, -0.25 + i * 0.1, 'shimmer'));
  ['F3', 'C4', 'F4', 'A4', 'C5'].forEach((n, i) => add(0.06 + i * 0.09, n, 1.7, 'harp', 0.64, -0.2 + i * 0.08));
  add(0.35, 'C5', 0.45, 'flute', 0.78, -0.16, 'lyrical');
  add(0.75, 'F5', 1.45, 'flute', 0.84, -0.16, 'lyrical');
  add(0.55, 'F4', 1.9, 'horn', 0.8, 0.16, 'noble');
  add(0.65, 'C5', 1.85, 'horn', 0.84, 0.16, 'noble');
  return { kind: 'flight', durationSec: 2.8, events: ev };
 }

 // Default: 'errand' — Warm sunny home-ceremony chime (~2.1s)
 ['D4', 'F#4', 'A4', 'D5'].forEach((n, i) => add(i * 0.11, n, 1.35, 'harp', 0.68, -0.2 + i * 0.14));
 add(0.28, 'A4', 0.35, 'flute', 0.76, -0.12, 'joyful');
 add(0.6, 'D5', 1.15, 'flute', 0.8, -0.12, 'joyful');
 add(0.58, 'F#5', 1.3, 'celesta', 0.62, 0.24, 'shimmer');
 return { kind: 'errand', durationSec: 2.1, events: ev };
}

/* ---------- PROCEDURAL ACOUSTIC WEBAUDIO SYNTHESIS ENGINE ---------- */

function createHallImpulse(ctx, seconds = 2.4, decay = 2.6) {
 const rate = ctx.sampleRate || 44100;
 const length = Math.max(1, Math.floor(rate * seconds));
 const buffer = ctx.createBuffer(2, length, rate);
 const preDelaySamples = Math.floor(rate * 0.018);

 // Deterministic pseudo-random generator for clean, reproducible lush hall tail
 let seed = 0x5f3759df;
 const rand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 0xffffffff) * 2 - 1;
 };

 for (let ch = 0; ch < 2; ch++) {
  const data = buffer.getChannelData(ch);
  let lp = 0;
  // Subtle early forest/stone reflections
  const taps = ch === 0
   ? [[0.019, 0.24], [0.031, 0.17], [0.047, 0.12], [0.068, 0.08]]
   : [[0.023, 0.22], [0.037, 0.16], [0.053, 0.11], [0.074, 0.07]];
  for (const [tSec, amp] of taps) {
   const idx = Math.floor(tSec * rate);
   if (idx < length) data[idx] += amp;
  }
  for (let i = preDelaySamples; i < length; i++) {
   const norm = (i - preDelaySamples) / Math.max(1, length - preDelaySamples);
   const env = Math.pow(1 - norm, decay);
   // Progressive high-frequency damping so tail glows warmly without fizz
   const damp = 0.28 - norm * 0.18;
   const white = rand();
   lp = lp + damp * (white - lp);
   data[i] += lp * env * 0.42;
  }
 }
 return buffer;
}

function createNoiseBuffer(ctx, seconds = 1.6) {
 const rate = ctx.sampleRate || 44100;
 const length = Math.max(1, Math.floor(rate * seconds));
 const buffer = ctx.createBuffer(1, length, rate);
 const data = buffer.getChannelData(0);
 let seed = 0x1a2b3c4d;
 let b0 = 0, b1 = 0;
 for (let i = 0; i < length; i++) {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  const w = (seed / 0xffffffff) * 2 - 1;
  // Soft pink-ish tilt for natural breath & brush
  b0 = 0.96 * b0 + 0.04 * w;
  b1 = 0.72 * b1 + 0.28 * w;
  data[i] = (b0 * 0.5 + b1 * 0.5) * 1.4;
 }
 return buffer;
}

function makePanNode(ctx, pan) {
 if (typeof ctx.createStereoPanner === 'function') {
  const p = ctx.createStereoPanner();
  p.pan.value = Math.max(-1, Math.min(1, pan || 0));
  return p;
 }
 return ctx.createGain();
}

function connectVoice(ctx, node, bus, pan, wetAmount) {
 const panner = makePanNode(ctx, pan);
 node.connect(panner);
 panner.connect(bus.dry);
 if (bus.wet && wetAmount > 0) {
  const send = ctx.createGain();
  send.gain.value = wetAmount;
  panner.connect(send);
  send.connect(bus.wet);
 }
}

function playHarpNote(ctx, ev, startTime, bus, resources) {
 const f = ev.freq;
 const dur = Math.min(3.4, Math.max(0.45, ev.dur * 1.25));
 const vel = ev.vel * 0.095;

 const out = ctx.createGain();
 out.gain.setValueAtTime(0.0001, startTime);
 out.gain.linearRampToValueAtTime(vel, startTime + 0.009);
 out.gain.exponentialRampToValueAtTime(vel * 0.34, startTime + dur * 0.38);
 out.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

 const filt = ctx.createBiquadFilter();
 filt.type = 'lowpass';
 filt.Q.value = 1.1;
 filt.frequency.setValueAtTime(Math.min(5200, f * 6.2), startTime);
 filt.frequency.exponentialRampToValueAtTime(Math.max(260, f * 1.85), startTime + dur * 0.85);

 const o1 = ctx.createOscillator();
 o1.type = 'triangle';
 o1.frequency.setValueAtTime(f, startTime);

 const o2 = ctx.createOscillator();
 o2.type = 'sine';
 o2.frequency.setValueAtTime(f * 2, startTime);
 const g2 = ctx.createGain();
 g2.gain.setValueAtTime(0.32, startTime);
 g2.gain.exponentialRampToValueAtTime(0.001, startTime + dur * 0.45);

 const o3 = ctx.createOscillator();
 o3.type = 'sine';
 o3.frequency.setValueAtTime(f * 3, startTime);
 const g3 = ctx.createGain();
 g3.gain.setValueAtTime(0.11, startTime);
 g3.gain.exponentialRampToValueAtTime(0.001, startTime + dur * 0.2);

 o1.connect(filt);
 o2.connect(g2); g2.connect(filt);
 o3.connect(g3); g3.connect(filt);

 // Delicate finger-pluck transient
 if (resources.noiseBuffer && typeof ctx.createBufferSource === 'function') {
  const ns = ctx.createBufferSource();
  ns.buffer = resources.noiseBuffer;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(Math.min(3400, Math.max(900, f * 3)), startTime);
  bp.Q.value = 2.4;
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(vel * 0.14, startTime);
  ng.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.016);
  ns.connect(bp); bp.connect(ng); ng.connect(out);
  ns.start(startTime);
  ns.stop(startTime + 0.025);
 }

 filt.connect(out);
 connectVoice(ctx, out, bus, ev.pan, 0.48);

 o1.start(startTime); o2.start(startTime); o3.start(startTime);
 o1.stop(startTime + dur + 0.05);
 o2.stop(startTime + dur + 0.05);
 o3.stop(startTime + dur + 0.05);
}

function playStringsNote(ctx, ev, startTime, bus) {
 const f = ev.freq;
 const dur = Math.max(0.35, ev.dur);
 const atk = Math.min(0.34, dur * 0.34);
 const rel = Math.min(0.62, Math.max(0.28, dur * 0.35));
 const vel = ev.vel * 0.044;

 const out = ctx.createGain();
 out.gain.setValueAtTime(0.0001, startTime);
 out.gain.linearRampToValueAtTime(vel, startTime + atk);
 out.gain.setValueAtTime(vel * 0.92, startTime + Math.max(atk + 0.02, dur * 0.82));
 out.gain.exponentialRampToValueAtTime(0.0001, startTime + dur + rel);

 const filt = ctx.createBiquadFilter();
 filt.type = 'lowpass';
 filt.Q.value = 0.85;
 const dark = ev.expr === 'dark';
 const peakCut = Math.min(dark ? 1650 : 2800, f * (dark ? 3.2 : 4.6));
 filt.frequency.setValueAtTime(Math.max(220, f * 1.9), startTime);
 filt.frequency.linearRampToValueAtTime(peakCut, startTime + atk * 1.15);
 filt.frequency.exponentialRampToValueAtTime(Math.max(240, f * 2.4), startTime + dur + rel * 0.6);

 const o1 = ctx.createOscillator();
 o1.type = 'sawtooth';
 o1.frequency.setValueAtTime(f, startTime);
 o1.detune.setValueAtTime(-6.5, startTime);

 const o2 = ctx.createOscillator();
 o2.type = 'sawtooth';
 o2.frequency.setValueAtTime(f, startTime);
 o2.detune.setValueAtTime(6.5, startTime);

 const o3 = ctx.createOscillator();
 o3.type = 'triangle';
 o3.frequency.setValueAtTime(f, startTime);
 const g3 = ctx.createGain();
 g3.gain.value = 0.65;

 // Gentle delayed ensemble vibrato
 const lfo = ctx.createOscillator();
 lfo.type = 'sine';
 lfo.frequency.setValueAtTime(4.9, startTime);
 const lfoGain = ctx.createGain();
 lfoGain.gain.setValueAtTime(0.01, startTime);
 lfoGain.gain.linearRampToValueAtTime(4.2, startTime + Math.min(0.6, atk + 0.25));
 lfo.connect(lfoGain);
 lfoGain.connect(o1.detune);
 lfoGain.connect(o2.detune);

 o1.connect(filt);
 o2.connect(filt);
 o3.connect(g3); g3.connect(filt);
 filt.connect(out);
 connectVoice(ctx, out, bus, ev.pan, 0.58);

 const end = startTime + dur + rel + 0.06;
 o1.start(startTime); o2.start(startTime); o3.start(startTime); lfo.start(startTime);
 o1.stop(end); o2.stop(end); o3.stop(end); lfo.stop(end);
}

function playCelloNote(ctx, ev, startTime, bus) {
 const f = ev.freq;
 const dur = Math.max(0.22, ev.dur);
 const atk = Math.min(0.22, dur * 0.26);
 const rel = Math.min(0.38, Math.max(0.18, dur * 0.26));
 const vel = ev.vel * 0.115;

 const out = ctx.createGain();
 out.gain.setValueAtTime(0.0001, startTime);
 out.gain.linearRampToValueAtTime(vel * 0.88, startTime + atk);
 out.gain.linearRampToValueAtTime(vel, startTime + Math.min(dur * 0.55, atk + 0.28));
 out.gain.exponentialRampToValueAtTime(0.0001, startTime + dur + rel);

 // Warm cello wooden body resonance + bow lowpass
 const body = ctx.createBiquadFilter();
 body.type = 'peaking';
 body.frequency.setValueAtTime(255, startTime);
 body.Q.value = 1.3;
 body.gain.value = 3.5;

 const filt = ctx.createBiquadFilter();
 filt.type = 'lowpass';
 filt.Q.value = 1.25;
 filt.frequency.setValueAtTime(Math.max(240, f * 1.6), startTime);
 filt.frequency.linearRampToValueAtTime(Math.min(2400, f * 4.2), startTime + atk + 0.12);
 filt.frequency.exponentialRampToValueAtTime(Math.max(260, f * 2.5), startTime + dur + rel * 0.7);

 const o1 = ctx.createOscillator();
 o1.type = 'sawtooth';
 o1.frequency.setValueAtTime(f, startTime);

 const o2 = ctx.createOscillator();
 o2.type = 'triangle';
 o2.frequency.setValueAtTime(f, startTime);
 o2.detune.setValueAtTime(3.2, startTime);
 const g2 = ctx.createGain();
 g2.gain.value = 0.55;

 // Expressive soulful vibrato blooming after bow settles
 const lfo = ctx.createOscillator();
 lfo.type = 'sine';
 lfo.frequency.setValueAtTime(ev.expr === 'tremble' ? 6.4 : 5.2, startTime);
 const lfoGain = ctx.createGain();
 lfoGain.gain.setValueAtTime(0.01, startTime);
 lfoGain.gain.linearRampToValueAtTime(ev.expr === 'soulful' ? 9.5 : 5.5, startTime + Math.min(0.45, atk + 0.22));
 lfo.connect(lfoGain);
 lfoGain.connect(o1.detune);
 lfoGain.connect(o2.detune);

 o1.connect(body);
 o2.connect(g2); g2.connect(body);
 body.connect(filt);
 filt.connect(out);
 connectVoice(ctx, out, bus, ev.pan, 0.46);

 const end = startTime + dur + rel + 0.06;
 o1.start(startTime); o2.start(startTime); lfo.start(startTime);
 o1.stop(end); o2.stop(end); lfo.stop(end);
}

function playFluteNote(ctx, ev, startTime, bus, resources) {
 const f = ev.freq;
 const dur = Math.max(0.14, ev.dur);
 const atk = Math.min(0.085, dur * 0.24);
 const rel = Math.min(0.2, Math.max(0.09, dur * 0.2));
 const vel = ev.vel * 0.095;

 const out = ctx.createGain();
 out.gain.setValueAtTime(0.0001, startTime);
 out.gain.linearRampToValueAtTime(vel, startTime + atk);
 out.gain.setValueAtTime(vel * 0.9, startTime + Math.max(atk + 0.01, dur * 0.85));
 out.gain.exponentialRampToValueAtTime(0.0001, startTime + dur + rel);

 // Pure airy wooden flute fundamental + soft 2nd harmonic
 const o1 = ctx.createOscillator();
 o1.type = 'sine';
 // Subtle expressive pitch scoop at note onset
 o1.frequency.setValueAtTime(f * 0.991, startTime);
 o1.frequency.exponentialRampToValueAtTime(f, startTime + 0.032);

 const o2 = ctx.createOscillator();
 o2.type = 'triangle';
 o2.frequency.setValueAtTime(f * 2, startTime);
 const g2 = ctx.createGain();
 g2.gain.value = 0.14;

 // Gentle delayed flute vibrato on sustained notes
 const lfo = ctx.createOscillator();
 lfo.type = 'sine';
 lfo.frequency.setValueAtTime(5.6, startTime);
 const lfoGain = ctx.createGain();
 lfoGain.gain.setValueAtTime(0.01, startTime);
 if (dur > 0.32) {
  lfoGain.gain.linearRampToValueAtTime(7.2, startTime + Math.min(0.35, dur * 0.45));
 }
 lfo.connect(lfoGain);
 lfoGain.connect(o1.detune);

 const warm = ctx.createBiquadFilter();
 warm.type = 'lowpass';
 warm.frequency.setValueAtTime(Math.min(4800, f * 4.5), startTime);

 o1.connect(warm);
 o2.connect(g2); g2.connect(warm);
 warm.connect(out);

 // Soft breathy chiff & airy halo
 if (resources.noiseBuffer && typeof ctx.createBufferSource === 'function') {
  const ns = ctx.createBufferSource();
  ns.buffer = resources.noiseBuffer;
  ns.loop = true;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(Math.min(4200, f * 2.1), startTime);
  bp.Q.value = 3.6;
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.0001, startTime);
  ng.gain.linearRampToValueAtTime(vel * 0.22, startTime + 0.025);
  ng.gain.exponentialRampToValueAtTime(vel * 0.055, startTime + 0.09);
  ng.gain.exponentialRampToValueAtTime(0.0001, startTime + dur + rel);
  ns.connect(bp); bp.connect(ng); ng.connect(out);
  ns.start(startTime);
  ns.stop(startTime + dur + rel + 0.05);
 }

 connectVoice(ctx, out, bus, ev.pan, 0.44);

 const end = startTime + dur + rel + 0.06;
 o1.start(startTime); o2.start(startTime); lfo.start(startTime);
 o1.stop(end); o2.stop(end); lfo.stop(end);
}

function playHornNote(ctx, ev, startTime, bus) {
 const f = ev.freq;
 const dur = Math.max(0.2, ev.dur);
 const atk = Math.min(0.18, dur * 0.28);
 const rel = Math.min(0.34, Math.max(0.16, dur * 0.24));
 const vel = ev.vel * 0.105;

 const out = ctx.createGain();
 out.gain.setValueAtTime(0.0001, startTime);
 out.gain.linearRampToValueAtTime(vel, startTime + atk);
 out.gain.setValueAtTime(vel * 0.9, startTime + Math.max(atk + 0.02, dur * 0.84));
 out.gain.exponentialRampToValueAtTime(0.0001, startTime + dur + rel);

 // Brass bloom filter envelope — signature French Horn warmth!
 const filt = ctx.createBiquadFilter();
 filt.type = 'lowpass';
 filt.Q.value = 1.25;
 const heroic = ev.expr === 'heroic' || ev.expr === 'noble';
 filt.frequency.setValueAtTime(Math.max(200, f * 1.25), startTime);
 filt.frequency.linearRampToValueAtTime(Math.min(3400, f * (heroic ? 5.2 : 3.8)), startTime + atk + 0.09);
 filt.frequency.exponentialRampToValueAtTime(Math.max(260, f * 2.5), startTime + dur + rel * 0.5);

 const o1 = ctx.createOscillator();
 o1.type = 'sawtooth';
 o1.frequency.setValueAtTime(f, startTime);
 o1.detune.setValueAtTime(-3.2, startTime);

 const o2 = ctx.createOscillator();
 o2.type = 'sawtooth';
 o2.frequency.setValueAtTime(f, startTime);
 o2.detune.setValueAtTime(3.2, startTime);

 const o3 = ctx.createOscillator();
 o3.type = 'triangle';
 o3.frequency.setValueAtTime(f, startTime);
 const g3 = ctx.createGain();
 g3.gain.value = 0.65;

 const lfo = ctx.createOscillator();
 lfo.type = 'sine';
 lfo.frequency.setValueAtTime(4.6, startTime);
 const lfoGain = ctx.createGain();
 lfoGain.gain.setValueAtTime(0.01, startTime);
 if (dur > 0.45) {
  lfoGain.gain.linearRampToValueAtTime(4.0, startTime + Math.min(0.45, dur * 0.5));
 }
 lfo.connect(lfoGain);
 lfoGain.connect(o1.detune);
 lfoGain.connect(o2.detune);

 o1.connect(filt);
 o2.connect(filt);
 o3.connect(g3); g3.connect(filt);
 filt.connect(out);
 connectVoice(ctx, out, bus, ev.pan, 0.52);

 const end = startTime + dur + rel + 0.06;
 o1.start(startTime); o2.start(startTime); o3.start(startTime); lfo.start(startTime);
 o1.stop(end); o2.stop(end); o3.stop(end); lfo.stop(end);
}

function playCelestaNote(ctx, ev, startTime, bus) {
 const f = ev.freq;
 const dur = Math.min(3.0, Math.max(0.7, ev.dur * 1.3));
 const vel = ev.vel * 0.068;

 const out = ctx.createGain();
 out.gain.setValueAtTime(0.0001, startTime);
 out.gain.linearRampToValueAtTime(vel, startTime + 0.006);
 out.gain.exponentialRampToValueAtTime(vel * 0.28, startTime + dur * 0.36);
 out.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

 const partials = [
  [1.0, 1.0, 1.0],
  [2.0, 0.24, 0.55],
  [3.98, 0.09, 0.25],
  [5.42, 0.035, 0.12]
 ];
 const end = startTime + dur + 0.05;
 for (const [ratio, amp, decayScale] of partials) {
  if (f * ratio > 11000) continue;
  const o = ctx.createOscillator();
  o.type = 'sine';
  o.frequency.setValueAtTime(f * ratio, startTime);
  const g = ctx.createGain();
  g.gain.setValueAtTime(amp, startTime);
  g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur * decayScale);
  o.connect(g); g.connect(out);
  o.start(startTime);
  o.stop(end);
 }

 connectVoice(ctx, out, bus, ev.pan, 0.68);
}

function playPercNote(ctx, ev, startTime, bus, resources) {
 const kind = ev.expr || (ev.midi < 48 ? 'timpani' : ev.midi < 60 ? 'bodhran' : 'brush');
 const vel = ev.vel * 0.145;

 if (kind === 'brush') {
  if (!resources.noiseBuffer || typeof ctx.createBufferSource !== 'function') return;
  const ns = ctx.createBufferSource();
  ns.buffer = resources.noiseBuffer;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(2400, startTime);
  bp.Q.value = 1.6;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, startTime);
  g.gain.linearRampToValueAtTime(vel * 0.32, startTime + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.065);
  ns.connect(bp); bp.connect(g);
  connectVoice(ctx, g, bus, ev.pan, 0.22);
  ns.start(startTime);
  ns.stop(startTime + 0.08);
  return;
 }

 const isTimpani = kind === 'timpani';
 const baseFreq = isTimpani ? Math.max(52, Math.min(130, ev.freq)) : Math.max(85, Math.min(210, ev.freq * 0.65));
 const dur = isTimpani ? Math.min(2.2, Math.max(0.75, ev.dur)) : 0.34;

 const out = ctx.createGain();
 out.gain.setValueAtTime(0.0001, startTime);
 out.gain.linearRampToValueAtTime(vel * (isTimpani ? 1.15 : 0.85), startTime + 0.008);
 out.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

 const lp = ctx.createBiquadFilter();
 lp.type = 'lowpass';
 lp.frequency.setValueAtTime(isTimpani ? 310 : 480, startTime);

 const o = ctx.createOscillator();
 o.type = 'sine';
 o.frequency.setValueAtTime(baseFreq * (isTimpani ? 1.48 : 1.38), startTime);
 o.frequency.exponentialRampToValueAtTime(baseFreq * (isTimpani ? 1.0 : 0.9), startTime + (isTimpani ? 0.055 : 0.075));

 const o2 = ctx.createOscillator();
 o2.type = 'triangle';
 o2.frequency.setValueAtTime(baseFreq * 1.5, startTime);
 const g2 = ctx.createGain();
 g2.gain.setValueAtTime(0.28, startTime);
 g2.gain.exponentialRampToValueAtTime(0.0001, startTime + dur * 0.4);

 o.connect(lp);
 o2.connect(g2); g2.connect(lp);
 lp.connect(out);

 // Soft felt mallet / skin slap transient
 if (resources.noiseBuffer && typeof ctx.createBufferSource === 'function') {
  const ns = ctx.createBufferSource();
  ns.buffer = resources.noiseBuffer;
  const fMallet = ctx.createBiquadFilter();
  fMallet.type = 'lowpass';
  fMallet.frequency.setValueAtTime(isTimpani ? 420 : 880, startTime);
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(vel * 0.35, startTime);
  ng.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.028);
  ns.connect(fMallet); fMallet.connect(ng); ng.connect(out);
  ns.start(startTime);
  ns.stop(startTime + 0.04);
 }

 connectVoice(ctx, out, bus, ev.pan, isTimpani ? 0.36 : 0.24);
 o.start(startTime); o2.start(startTime);
 o.stop(startTime + dur + 0.05);
 o2.stop(startTime + dur + 0.05);
}

function triggerEvent(ctx, ev, startTime, bus, resources) {
 // Gentle musical velocity humanization (±4%)
 const jitter = 0.96 + ((Math.sin(ev.time * 17.3 + ev.midi * 3.1) + 1) * 0.04);
 const humanized = { ...ev, vel: Math.min(1, ev.vel * jitter) };
 switch (ev.inst) {
  case 'harp': playHarpNote(ctx, humanized, startTime, bus, resources); break;
  case 'strings': playStringsNote(ctx, humanized, startTime, bus); break;
  case 'cello': playCelloNote(ctx, humanized, startTime, bus); break;
  case 'flute': playFluteNote(ctx, humanized, startTime, bus, resources); break;
  case 'horn': playHornNote(ctx, humanized, startTime, bus); break;
  case 'celesta': playCelestaNote(ctx, humanized, startTime, bus); break;
  case 'perc': playPercNote(ctx, humanized, startTime, bus, resources); break;
  default: playHarpNote(ctx, humanized, startTime, bus, resources); break;
 }
}

/* ---------- EQUAL-POWER CROSSFADE CURVES ---------- */

function buildEqualPowerCurve(from, to, steps = 32) {
 const curve = new Float32Array(steps);
 for (let i = 0; i < steps; i++) {
  const t = i / (steps - 1);
  if (from < to) {
   curve[i] = from + (to - from) * Math.sin(t * Math.PI * 0.5);
  } else {
   curve[i] = to + (from - to) * Math.cos(t * Math.PI * 0.5);
  }
 }
 return curve;
}

function rampParamEqualPower(param, ctx, fromVal, toVal, durationSec) {
 const now = ctx.currentTime;
 try { param.cancelScheduledValues(now); } catch {}
 if (durationSec <= 0.005) {
  param.setValueAtTime(toVal, now);
  return;
 }
 if (typeof param.setValueCurveAtTime === 'function') {
  try {
   param.setValueCurveAtTime(buildEqualPowerCurve(fromVal, toVal, 32), now, durationSec);
   return;
  } catch {}
 }
 param.setValueAtTime(fromVal, now);
 param.linearRampToValueAtTime(toVal, now + durationSec);
}

/* ---------- SCORE ENGINE PUBLIC FACTORY ---------- */

export function createScoreEngine({ getMuted, getVolume, getContext } = {}) {
 let ctx = null;
 let graph = null;
 let resources = null;
 let unlocked = false;
 let internalMuted = false;
 let internalVolume = 0.78;
 let duckLevel = 1.0;

 let activeThemeId = null;
 let playing = false;
 let activeLayer = null;
 let activeStinger = null;
 let schedulerTimer = null;
 const cleanupTimers = new Set();

 const LOOKAHEAD_SEC = 0.16;
 const TICK_MS = 28;

 function effectiveMuted() {
  if (typeof getMuted === 'function') {
   try { if (getMuted()) return true; } catch {}
  }
  return Boolean(internalMuted);
 }

 function effectiveVolume() {
  let v = internalVolume;
  if (typeof getVolume === 'function') {
   try {
    const ext = getVolume();
    if (typeof ext === 'number' && Number.isFinite(ext)) v = ext;
   } catch {}
  }
  return Math.max(0, Math.min(1, v));
 }

 function ensureContext(passedCtx = null) {
  if (ctx) return ctx;
  if (passedCtx) {
   ctx = passedCtx;
  } else if (typeof getContext === 'function') {
   try { ctx = getContext() || null; } catch {}
  }
  if (!ctx) {
   const Ctor = globalThis.AudioContext || globalThis.webkitAudioContext;
   if (typeof Ctor === 'function') {
    try { ctx = new Ctor(); } catch {}
   }
  }
  if (ctx && !graph) {
   setupMasterGraph(ctx);
  }
  return ctx;
 }

 function setupMasterGraph(audioCtx) {
  const dryBus = audioCtx.createGain();
  const reverbSend = audioCtx.createGain();
  const reverbReturn = audioCtx.createGain();
  reverbReturn.gain.value = 0.72;

  // Lush procedural stereo hall/forest ConvolverNode
  let reverbInput = reverbReturn;
  if (typeof audioCtx.createConvolver === 'function' && typeof audioCtx.createBuffer === 'function') {
   try {
    const convolver = audioCtx.createConvolver();
    convolver.buffer = createHallImpulse(audioCtx, 2.4, 2.5);
    const rvFilter = audioCtx.createBiquadFilter();
    rvFilter.type = 'lowpass';
    rvFilter.frequency.value = 3200;
    convolver.connect(rvFilter);
    rvFilter.connect(reverbReturn);
    reverbInput = convolver;
   } catch {}
  }
  reverbSend.connect(reverbInput);

  // Warm orchestral shelving EQ (rich low warmth + silky top air without harshness)
  const lowShelf = audioCtx.createBiquadFilter();
  lowShelf.type = 'lowshelf';
  lowShelf.frequency.value = 140;
  lowShelf.gain.value = 2.4;

  const highShelf = audioCtx.createBiquadFilter();
  highShelf.type = 'highshelf';
  highShelf.frequency.value = 4200;
  highShelf.gain.value = -3.2;

  // Gentle dynamics compressor prevents clipping on dramatic orchestral swells
  let limiterNode = highShelf;
  if (typeof audioCtx.createDynamicsCompressor === 'function') {
   const comp = audioCtx.createDynamicsCompressor();
   comp.threshold.value = -15;
   comp.knee.value = 18;
   comp.ratio.value = 3.5;
   comp.attack.value = 0.015;
   comp.release.value = 0.22;
   highShelf.connect(comp);
   limiterNode = comp;
  }

  const scoreDuckGain = audioCtx.createGain();
  scoreDuckGain.gain.value = duckLevel;

  const masterGain = audioCtx.createGain();
  masterGain.gain.value = effectiveMuted() ? 0 : effectiveVolume();

  // Score routes through ducking node; stingers bypass ducking so they ring out proudly!
  const stingerDry = audioCtx.createGain();
  const stingerWet = audioCtx.createGain();
  stingerDry.connect(lowShelf);
  stingerWet.connect(reverbSend);

  dryBus.connect(scoreDuckGain);
  reverbReturn.connect(lowShelf);
  scoreDuckGain.connect(lowShelf);
  lowShelf.connect(highShelf);
  limiterNode.connect(masterGain);
  masterGain.connect(audioCtx.destination);

  resources = {
   noiseBuffer: typeof audioCtx.createBuffer === 'function' ? createNoiseBuffer(audioCtx, 1.6) : null
  };

  graph = {
   dryBus,
   reverbSend,
   scoreDuckGain,
   masterGain,
   stingerBus: { dry: stingerDry, wet: stingerWet }
  };
 }

 function createThemeBus(initialGain = 0) {
  if (!ctx || !graph) return null;
  const dry = ctx.createGain();
  const wet = ctx.createGain();
  dry.gain.value = initialGain;
  wet.gain.value = initialGain;
  dry.connect(graph.dryBus);
  wet.connect(graph.reverbSend);
  return { dry, wet };
 }

 function scheduleCleanup(fn, delayMs) {
  if (delayMs <= 0) { fn(); return; }
  const t = setTimeout(() => {
   cleanupTimers.delete(t);
   fn();
  }, delayMs);
  if (typeof t.unref === 'function') t.unref();
  cleanupTimers.add(t);
 }

 function fadeOutLayer(layer, fadeMs) {
  if (!layer) return;
  layer.active = false;
  if (!ctx || !layer.bus) return;
  const fadeSec = Math.max(0, fadeMs / 1000);
  try {
   const curDry = layer.bus.dry.gain.value;
   const curWet = layer.bus.wet.gain.value;
   rampParamEqualPower(layer.bus.dry.gain, ctx, curDry, 0, fadeSec);
   rampParamEqualPower(layer.bus.wet.gain, ctx, curWet, 0, fadeSec);
  } catch {}
  scheduleCleanup(() => {
   try { layer.bus.dry.disconnect(); } catch {}
   try { layer.bus.wet.disconnect(); } catch {}
  }, Math.max(0, fadeMs + 140));
 }

 function syncMasterGain(rampSec = 0.06) {
  if (!ctx || !graph) return;
  const target = effectiveMuted() ? 0 : effectiveVolume();
  const now = ctx.currentTime;
  try {
   graph.masterGain.gain.cancelScheduledValues(now);
   graph.masterGain.gain.setValueAtTime(graph.masterGain.gain.value, now);
   if (rampSec <= 0.005) graph.masterGain.gain.setValueAtTime(target, now);
   else graph.masterGain.gain.linearRampToValueAtTime(target, now + rampSec);
  } catch {}
 }

 function stopScheduler() {
  if (schedulerTimer != null) {
   clearInterval(schedulerTimer);
   schedulerTimer = null;
  }
 }

 function scheduleTick() {
  if (!ctx || !activeLayer || !activeLayer.active || effectiveMuted()) return;
  if (ctx.state && ctx.state !== 'running') return;

  const score = activeLayer.score;
  const horizon = ctx.currentTime + LOOKAHEAD_SEC;
  const events = score.events;
  if (!events.length) return;

  let guard = 0;
  while (guard < 256) {
   guard++;
   const ev = events[activeLayer.nextIndex];
   const when = activeLayer.loopOrigin + ev.time;
   if (when > horizon) break;
   if (when >= ctx.currentTime - 0.08) {
    try {
     triggerEvent(ctx, ev, Math.max(ctx.currentTime + 0.005, when), activeLayer.bus, resources);
    } catch {}
   }
   activeLayer.nextIndex++;
   if (activeLayer.nextIndex >= events.length) {
    activeLayer.nextIndex = 0;
    activeLayer.loopOrigin += score.loopDurationSec;
   }
  }
 }

 function startScheduler() {
  if (!ctx || schedulerTimer != null) return;
  scheduleTick();
  schedulerTimer = setInterval(scheduleTick, TICK_MS);
  if (typeof schedulerTimer.unref === 'function') schedulerTimer.unref();
 }

 function startLayer(themeId, fadeMs) {
  const score = compileThemeScore(themeId);
  const fadeSec = Math.max(0, fadeMs / 1000);
  const bus = ctx ? createThemeBus(fadeSec > 0 ? 0 : 1) : null;
  const layer = {
   id: themeId,
   score,
   bus,
   active: true,
   nextIndex: 0,
   loopOrigin: ctx ? ctx.currentTime + 0.04 : 0
  };
  if (ctx && bus && fadeSec > 0) {
   rampParamEqualPower(bus.dry.gain, ctx, 0, 1, fadeSec);
   rampParamEqualPower(bus.wet.gain, ctx, 0, 1, fadeSec);
  }
  activeLayer = layer;
  if (ctx && !effectiveMuted()) {
   startScheduler();
  }
 }

 function unlock(existingCtx = null) {
  unlocked = true;
  const audioCtx = ensureContext(existingCtx);
  if (!audioCtx) return false;
  syncMasterGain(0.04);
  if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
   try {
    audioCtx.resume().then(() => {
     syncMasterGain(0.08);
     if (playing && activeThemeId && !effectiveMuted()) {
      if (!activeLayer || activeLayer.id !== activeThemeId || !activeLayer.bus) {
       startLayer(activeThemeId, 600);
      } else {
       activeLayer.loopOrigin = audioCtx.currentTime + 0.04;
       activeLayer.nextIndex = 0;
       startScheduler();
      }
     }
    }).catch(() => {});
   } catch {}
  } else if (playing && activeThemeId && !effectiveMuted()) {
   if (!activeLayer || !activeLayer.bus) startLayer(activeThemeId, 450);
   else startScheduler();
  }
  return true;
 }

 function play(theme, opts = {}) {
  const id = resolveThemeId(theme);
  const meta = MUSIC_THEMES[id];
  const fadeMs = typeof opts.fadeMs === 'number' && Number.isFinite(opts.fadeMs)
   ? Math.max(0, opts.fadeMs)
   : (meta.crossfadeMs || 1500);
  const restart = Boolean(opts.restart);

  if (typeof opts.duck === 'number' || typeof opts.duck === 'boolean') {
   setDucking(opts.duck);
  }

  // Idempotent when already playing same theme
  if (playing && activeThemeId === id && !restart) {
   if (!effectiveMuted() && ctx && (!activeLayer || !activeLayer.bus)) {
    startLayer(id, Math.min(fadeMs, 500));
   }
   return id;
  }

  const prevLayer = activeLayer;
  activeThemeId = id;
  playing = true;

  if (unlocked && !ctx) ensureContext();
  if (prevLayer) fadeOutLayer(prevLayer, fadeMs);

  if (!effectiveMuted()) {
   startLayer(id, prevLayer ? fadeMs : Math.min(fadeMs, 700));
  } else {
   activeLayer = null;
   stopScheduler();
  }
  return id;
 }

 function createStingerBus() {
  if (!ctx || !graph) return null;
  const dry = ctx.createGain();
  const wet = ctx.createGain();
  dry.gain.value = 1;
  wet.gain.value = 1;
  dry.connect(graph.stingerBus.dry);
  wet.connect(graph.stingerBus.wet);
  return { dry, wet };
 }

 function stopActiveStinger() {
  const prev = activeStinger;
  if (!prev) return;
  activeStinger = null;
  if (prev.timer != null) {
   clearTimeout(prev.timer);
   cleanupTimers.delete(prev.timer);
  }
  if (prev.bus) {
   try {
    const now = ctx ? ctx.currentTime : 0;
    prev.bus.dry.gain.cancelScheduledValues(now);
    prev.bus.wet.gain.cancelScheduledValues(now);
    prev.bus.dry.gain.setValueAtTime(0, now);
    prev.bus.wet.gain.setValueAtTime(0, now);
   } catch {}
   try { prev.bus.dry.disconnect(); } catch {}
   try { prev.bus.wet.disconnect(); } catch {}
  }
 }

 function stop(fadeMs = 600) {
  const ms = typeof fadeMs === 'number' && Number.isFinite(fadeMs) ? Math.max(0, fadeMs) : 600;
  stopScheduler();
  stopActiveStinger();
  if (activeLayer) {
   fadeOutLayer(activeLayer, ms);
   activeLayer = null;
  }
  if (ms === 0) {
   for (const t of cleanupTimers) clearTimeout(t);
   cleanupTimers.clear();
  }
  activeThemeId = null;
  playing = false;
 }

 function setMuted(bool) {
  internalMuted = Boolean(bool);
  syncMasterGain(0.09);
  if (effectiveMuted()) {
   stopScheduler();
   stopActiveStinger();
   if (activeLayer) {
    fadeOutLayer(activeLayer, 180);
    activeLayer = null;
   }
  } else if (playing && activeThemeId) {
   if (unlocked) ensureContext();
   startLayer(activeThemeId, 450);
  }
 }

 function setVolume(v) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return;
  internalVolume = Math.max(0, Math.min(1, v));
  if (effectiveVolume() <= 0) stopActiveStinger();
  syncMasterGain(0.06);
 }

 function setDucking(duck) {
  duckLevel = typeof duck === 'number' && Number.isFinite(duck)
   ? Math.max(0.15, Math.min(1, duck))
   : (duck ? 0.55 : 1.0);
  if (!ctx || !graph) return;
  const now = ctx.currentTime;
  try {
   graph.scoreDuckGain.gain.cancelScheduledValues(now);
   graph.scoreDuckGain.gain.setValueAtTime(graph.scoreDuckGain.gain.value, now);
   graph.scoreDuckGain.gain.linearRampToValueAtTime(duckLevel, now + 0.25);
  } catch {}
 }

 function playStinger(kind = 'errand') {
  const stinger = compileStingerScore(kind);
  if (effectiveMuted() || effectiveVolume() <= 0) {
   stopActiveStinger();
   return stinger.kind;
  }
  if (unlocked && !ctx) ensureContext();
  if (!ctx || !graph) return stinger.kind;
  if (ctx.state && ctx.state !== 'running') return stinger.kind;

  // Never overlap stingers or motifs: cut off any currently sounding stinger first
  stopActiveStinger();

  const bus = createStingerBus();
  if (!bus) return stinger.kind;
  const baseTime = ctx.currentTime + 0.03;
  // Gently duck background score so the stinger blooms cleanly, then restore
  try {
   const g = graph.scoreDuckGain.gain;
   g.cancelScheduledValues(baseTime);
   g.setValueAtTime(g.value, baseTime);
   g.linearRampToValueAtTime(Math.min(duckLevel, 0.48), baseTime + 0.14);
   g.setValueAtTime(Math.min(duckLevel, 0.48), baseTime + Math.max(0.4, stinger.durationSec - 0.7));
   g.linearRampToValueAtTime(duckLevel, baseTime + stinger.durationSec + 0.25);
  } catch {}

  for (const ev of stinger.events) {
   try {
    triggerEvent(ctx, ev, baseTime + ev.time, bus, resources);
   } catch {}
  }

  const entry = { kind: stinger.kind, bus, endsAt: baseTime + stinger.durationSec, timer: null };
  const cleanupMs = Math.max(250, Math.round((stinger.durationSec + 0.35) * 1000));
  const timer = setTimeout(() => {
   cleanupTimers.delete(timer);
   if (activeStinger === entry) activeStinger = null;
   try { bus.dry.disconnect(); } catch {}
   try { bus.wet.disconnect(); } catch {}
  }, cleanupMs);
  if (typeof timer.unref === 'function') timer.unref();
  cleanupTimers.add(timer);
  entry.timer = timer;
  activeStinger = entry;
  return stinger.kind;
 }

 function playMotif(owlId) {
  const motif = compileMotifScore(owlId);
  if (!motif) return null;
  return playStinger(motif.kind);
 }

 function activeStingerInfo() {
  if (!activeStinger) return null;
  return { kind: activeStinger.kind, endsAt: activeStinger.endsAt };
 }

 function currentTheme() {
  return activeThemeId;
 }

 function isPlaying() {
  return Boolean(playing && activeThemeId && !effectiveMuted());
 }

 return {
  unlock,
  play,
  stop,
  setMuted,
  setVolume,
  setDucking,
  currentTheme,
  isPlaying,
  playStinger,
  playMotif,
  activeStingerInfo
 };
}
