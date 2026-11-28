import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
 MUSIC_THEMES,
 MUSIC_THEME_LIST,
 MUSIC_ALIASES,
 MUSIC_STINGERS,
 MUSIC_MOTIFS,
 noteToMidi,
 midiToFreq,
 resolveThemeId,
 compileThemeScore,
 compileStingerScore,
 compileMotifScore,
 createScoreEngine
} from './music.mjs';

const VALID_INSTRUMENTS = new Set(['harp', 'strings', 'cello', 'flute', 'horn', 'celesta', 'perc']);
const REQUIRED_THEMES = [
 'title',
 'folio_lore',
 'tyto_home',
 'tyto_adventure',
 'scuffle',
 'capture_night',
 'st_aggie_gloom',
 'grimble_hope',
 'canyon_stand',
 'canyon_flight',
 'oasis_stars',
 'siege_drums',
 'metal_beak',
 'dawn_over_the_tree'
];

let passed = 0;
function test(name, fn) {
 fn();
 passed++;
 console.log(`  ok - ${name}`);
}

console.log('Running music.test.mjs...');

test('noteToMidi and midiToFreq accuracy', () => {
 assert.equal(noteToMidi('A4'), 69);
 assert.equal(noteToMidi('C4'), 60);
 assert.equal(noteToMidi('D4'), 62);
 assert.equal(noteToMidi('F#4'), 66);
 assert.equal(noteToMidi('Bb3'), 58);
 assert.equal(noteToMidi('-'), null);
 assert.equal(noteToMidi(null), null);
 assert.ok(Math.abs(midiToFreq(69) - 440) < 1e-6);
 assert.ok(Math.abs(midiToFreq(60) - 261.625565) < 1e-3);
});

test('all 11 required orchestral themes exist with rich metadata', () => {
 assert.equal(MUSIC_THEME_LIST.length, REQUIRED_THEMES.length);
 for (const id of REQUIRED_THEMES) {
  const meta = MUSIC_THEMES[id];
  assert.ok(meta, `missing theme ${id}`);
  assert.equal(meta.id, id);
  assert.ok(typeof meta.title === 'string' && meta.title.length > 3);
  assert.ok(typeof meta.mood === 'string' && meta.mood.length > 5);
  assert.ok(typeof meta.description === 'string' && meta.description.length > 15);
  assert.ok(Array.isArray(meta.scenes) && meta.scenes.length > 0);
  assert.ok(meta.bars >= 16 && meta.bars <= 32, `${id} bars ${meta.bars} outside 16..32`);
  assert.ok(meta.crossfadeMs >= 1200 && meta.crossfadeMs <= 1800, `${id} crossfadeMs ${meta.crossfadeMs} outside 1200..1800`);
 }
});

test('every theme compiles cleanly with valid bounds, orchestration, and full-loop coverage', () => {
 for (const id of REQUIRED_THEMES) {
  const score = compileThemeScore(id);
  const meta = MUSIC_THEMES[id];
  assert.equal(score.id, id);
  assert.equal(score.totalBeats, meta.bars * meta.beatsPerBar);
  assert.ok(Number.isFinite(score.loopDurationSec) && score.loopDurationSec > 25, `${id} loop too short: ${score.loopDurationSec}`);
  assert.ok(score.events.length >= 120, `${id} has too few events (${score.events.length})`);

  const instrumentsUsed = new Set();
  let prevTime = -1;
  let maxTime = 0;

  for (const ev of score.events) {
   assert.ok(Number.isFinite(ev.time) && ev.time >= 0 && ev.time < score.loopDurationSec, `${id} invalid time ${ev.time}`);
   assert.ok(ev.time >= prevTime - 1e-9, `${id} events out of chronological order`);
   prevTime = ev.time;
   if (ev.time > maxTime) maxTime = ev.time;

   assert.ok(Number.isFinite(ev.dur) && ev.dur > 0 && ev.dur < 20, `${id} invalid dur ${ev.dur}`);
   assert.ok(Number.isInteger(ev.midi) && ev.midi >= 24 && ev.midi <= 108, `${id} MIDI ${ev.midi} out of range`);
   assert.ok(Number.isFinite(ev.freq) && ev.freq >= 30 && ev.freq <= 4500, `${id} freq ${ev.freq} out of range`);
   assert.ok(Number.isFinite(ev.vel) && ev.vel > 0 && ev.vel <= 1, `${id} vel ${ev.vel} out of range`);
   assert.ok(Number.isFinite(ev.pan) && ev.pan >= -1 && ev.pan <= 1, `${id} pan ${ev.pan} out of range`);
   assert.ok(VALID_INSTRUMENTS.has(ev.inst), `${id} unknown instrument ${ev.inst}`);
   instrumentsUsed.add(ev.inst);
  }

  assert.ok(instrumentsUsed.size >= 4, `${id} should layer >=4 instruments, got ${[...instrumentsUsed].join(',')}`);
  const barSec = meta.beatsPerBar * score.beatSec;
  assert.ok(score.events[0].time < barSec * 0.5, `${id} starts too late (${score.events[0].time}s)`);
  assert.ok(maxTime > score.loopDurationSec - barSec * 2.2, `${id} stops too early (${maxTime}s / ${score.loopDurationSec}s)`);
 }
});

test('all orchestral stingers compile cleanly with zero NaN or negative times', () => {
 assert.deepEqual(MUSIC_STINGERS, ['victory', 'folio', 'sacrifice', 'flight', 'errand']);
 for (const kind of MUSIC_STINGERS) {
  const s = compileStingerScore(kind);
  assert.equal(s.kind, kind);
  assert.ok(s.durationSec >= 1.8 && s.durationSec <= 4.2);
  assert.ok(s.events.length >= 6);
  for (const ev of s.events) {
   assert.ok(Number.isFinite(ev.time) && ev.time >= 0);
   assert.ok(Number.isFinite(ev.dur) && ev.dur > 0);
   assert.ok(Number.isFinite(ev.freq) && ev.freq > 30);
   assert.ok(ev.vel > 0 && ev.vel <= 1);
   assert.ok(VALID_INSTRUMENTS.has(ev.inst));
  }
 }
});

test('fallback aliases and legacy cues resolve cleanly without throwing', () => {
 const expected = {
  explore: 'tyto_adventure',
  battle: 'canyon_stand',
  camp: 'oasis_stars',
  menu: 'title',
  victory: 'canyon_flight',
  defeat: 'st_aggie_gloom',
  greatTree: 'grimble_hope',
  desert: 'oasis_stars',
  '01-two-from-the-branch': 'tyto_home',
  '02-the-light-that-watches': 'st_aggie_gloom',
  '03-a-wings-width': 'grimble_hope',
  '04-fly-the-fissure': 'canyon_stand',
  '06-the-empty-hollow': 'capture_night',
  '07-room-to-stretch': 'canyon_flight'
 };
 for (const [alias, target] of Object.entries(expected)) {
  assert.equal(resolveThemeId(alias), target, `alias ${alias} -> ${target}`);
  assert.ok(MUSIC_THEMES[resolveThemeId(alias)]);
 }
 for (const alias of Object.keys(MUSIC_ALIASES)) {
  assert.ok(MUSIC_THEMES[resolveThemeId(alias)], `invalid alias target for ${alias}`);
 }
 assert.equal(resolveThemeId('TYTO_ADVENTURE'), 'tyto_adventure');
 assert.equal(resolveThemeId('nonexistent_cue_name'), 'tyto_home');
 assert.equal(resolveThemeId(null), 'tyto_home');
 assert.equal(resolveThemeId(''), 'tyto_home');
});

test('headless Node createScoreEngine handles play, crossfade, mute, volume, stingers, and stop safely', () => {
 let extMuted = false;
 let extVol = 0.7;
 const engine = createScoreEngine({
  getMuted: () => extMuted,
  getVolume: () => extVol
 });

 assert.equal(engine.currentTheme(), null);
 assert.equal(engine.isPlaying(), false);
 assert.equal(engine.unlock(), false); // No browser AudioContext in Node

 assert.equal(engine.play('menu'), 'title');
 assert.equal(engine.currentTheme(), 'title');
 assert.equal(engine.isPlaying(), true);

 // Idempotent play
 assert.equal(engine.play('title'), 'title');
 assert.equal(engine.isPlaying(), true);

 // Crossfade through the Act 1 emotional arc
 for (const th of ['tyto_home', 'tyto_adventure', 'scuffle', 'capture_night', 'st_aggie_gloom', 'grimble_hope', 'canyon_stand', 'canyon_flight', 'oasis_stars']) {
  assert.equal(engine.play(th, { fadeMs: 1400 }), th);
  assert.equal(engine.currentTheme(), th);
  assert.equal(engine.isPlaying(), true);
 }

 // Internal mute remembers current theme & resumes cleanly on unmute
 engine.setMuted(true);
 assert.equal(engine.isPlaying(), false);
 assert.equal(engine.currentTheme(), 'oasis_stars');
 engine.setMuted(false);
 assert.equal(engine.isPlaying(), true);
 assert.equal(engine.currentTheme(), 'oasis_stars');

 // External getMuted hook respected
 extMuted = true;
 assert.equal(engine.isPlaying(), false);
 extMuted = false;
 assert.equal(engine.isPlaying(), true);

 // Volume & ducking & stingers never throw
 engine.setVolume(0.5);
 engine.setVolume(2.5);
 engine.setVolume(-1);
 engine.setDucking(true);
 engine.setDucking(false);
 for (const st of MUSIC_STINGERS) {
  assert.equal(engine.playStinger(st), st);
 }

 engine.stop(0);
 assert.equal(engine.currentTheme(), null);
 assert.equal(engine.isPlaying(), false);
});

test('mock WebAudio context builds reverb IR, compressor, EQ, equal-power crossfades, and all 7 instruments', () => {
 const stats = {
  oscillators: 0,
  filters: 0,
  gains: 0,
  panners: 0,
  convolvers: 0,
  compressors: 0,
  bufferSources: 0,
  equalPowerCurves: 0,
  buffers: []
 };

 function makeParam(initial = 0) {
  return {
   value: initial,
   setValueAtTime(v) { assert.ok(Number.isFinite(v)); this.value = v; },
   linearRampToValueAtTime(v, t) { assert.ok(Number.isFinite(v) && Number.isFinite(t)); this.value = v; },
   exponentialRampToValueAtTime(v, t) { assert.ok(Number.isFinite(v) && v > 0 && Number.isFinite(t)); this.value = v; },
   cancelScheduledValues(t) { assert.ok(Number.isFinite(t)); },
   setValueCurveAtTime(curve, start, dur) {
    assert.ok(curve instanceof Float32Array && curve.length >= 8);
    assert.ok(Number.isFinite(start) && Number.isFinite(dur) && dur > 0);
    for (const v of curve) assert.ok(Number.isFinite(v));
    stats.equalPowerCurves++;
    this.value = curve[curve.length - 1];
   }
  };
 }

 const mockCtx = {
  state: 'running',
  sampleRate: 44100,
  currentTime: 0,
  destination: { connect() {} },
  resume() { this.state = 'running'; return Promise.resolve(); },
  createGain() {
   stats.gains++;
   return { gain: makeParam(1), connect() {}, disconnect() {} };
  },
  createOscillator() {
   stats.oscillators++;
   return {
    type: 'sine',
    frequency: makeParam(440),
    detune: makeParam(0),
    connect() {},
    start(t) { assert.ok(Number.isFinite(t) && t >= 0); },
    stop(t) { assert.ok(Number.isFinite(t) && t >= 0); }
   };
  },
  createBiquadFilter() {
   stats.filters++;
   return {
    type: 'lowpass',
    frequency: makeParam(1000),
    Q: makeParam(1),
    gain: makeParam(0),
    connect() {}
   };
  },
  createStereoPanner() {
   stats.panners++;
   return { pan: makeParam(0), connect() {} };
  },
  createConvolver() {
   stats.convolvers++;
   return { buffer: null, connect() {} };
  },
  createDynamicsCompressor() {
   stats.compressors++;
   return {
    threshold: makeParam(-24),
    knee: makeParam(30),
    ratio: makeParam(12),
    attack: makeParam(0.003),
    release: makeParam(0.25),
    connect() {}
   };
  },
  createBuffer(channels, length, sampleRate) {
   const chData = Array.from({ length: channels }, () => new Float32Array(length));
   const buf = {
    numberOfChannels: channels,
    length,
    sampleRate,
    getChannelData: (c) => chData[c]
   };
   stats.buffers.push(buf);
   return buf;
  },
  createBufferSource() {
   stats.bufferSources++;
   return {
    buffer: null,
    loop: false,
    connect() {},
    start(t) { assert.ok(Number.isFinite(t) && t >= 0); },
    stop(t) { assert.ok(Number.isFinite(t) && t >= 0); }
   };
  }
 };

 const engine = createScoreEngine({ getContext: () => mockCtx });
 assert.equal(engine.unlock(), true);
 assert.equal(stats.convolvers, 1, 'procedural ConvolverNode created');
 assert.equal(stats.compressors, 1, 'master DynamicsCompressorNode created');

 // Inspect procedural stereo hall IR buffer
 const hallIr = stats.buffers.find(b => b.numberOfChannels === 2);
 assert.ok(hallIr, 'stereo hall impulse response buffer generated');
 let peak = 0;
 for (let c = 0; c < 2; c++) {
  const arr = hallIr.getChannelData(c);
  for (let i = 0; i < arr.length; i++) {
   assert.ok(Number.isFinite(arr[i]));
   if (Math.abs(arr[i]) > peak) peak = Math.abs(arr[i]);
  }
 }
 assert.ok(peak > 0.05 && peak <= 1.2, `reverb IR peak ${peak} should be healthy`);

 // Play and crossfade across every theme & verify zero WebAudio errors
 engine.play('tyto_home', { fadeMs: 1400 });
 assert.ok(stats.equalPowerCurves >= 2, 'fade-in uses equal-power curve');

 const prevCurves = stats.equalPowerCurves;
 engine.play('canyon_stand', { fadeMs: 1250 });
 assert.ok(stats.equalPowerCurves >= prevCurves + 4, 'crossfade ramps outgoing + incoming dry/wet curves');

 for (const id of REQUIRED_THEMES) {
  mockCtx.currentTime += 1.5;
  engine.play(id, { fadeMs: 1200, restart: true });
 }

 // Trigger all 5 stingers (covers harp, strings, horn, celesta, flute, cello, perc)
 const prevOsc = stats.oscillators;
 for (const st of MUSIC_STINGERS) {
  engine.playStinger(st);
 }
 assert.ok(stats.oscillators > prevOsc + 30, 'stingers synthesize multi-voice instruments');
 assert.ok(stats.panners > 10, 'voices are stereo panned');
 assert.ok(stats.bufferSources > 0, 'noise buffer used for breath/pluck/mallet transients');

 // Clean immediate stop clears every timer so Node exits naturally
 engine.stop(0);
 assert.equal(engine.isPlaying(), false);
 assert.equal(engine.currentTheme(), null);
});

test('music.mjs is cleanly bundleable by build.mjs strip regex', () => {
 const dir = path.dirname(fileURLToPath(import.meta.url));
 const src = fs.readFileSync(path.join(dir, 'music.mjs'), 'utf8');
 assert.ok(!/^import /m.test(src), 'music.mjs must have zero external imports');
 assert.ok(!src.includes('</script'), 'music.mjs must not contain closing script tags');
 const stripped = src.replace(/^export /gm, '');
 // Verify stripped IIFE compiles cleanly via Function constructor
 const factory = new Function(`${stripped}\nreturn { MUSIC_THEMES, createScoreEngine, resolveThemeId };`);
 const mod = factory();
 assert.ok(mod.MUSIC_THEMES.tyto_home);
 assert.equal(typeof mod.createScoreEngine, 'function');
 assert.equal(mod.resolveThemeId('battle'), 'canyon_stand');
 assert.ok(mod.MUSIC_THEMES.siege_drums && mod.MUSIC_THEMES.metal_beak && mod.MUSIC_THEMES.dawn_over_the_tree);
 assert.ok(mod.MUSIC_THEMES.motif_soren && mod.MUSIC_THEMES.motif_eglantine);
});

test('all 7 owl leitmotifs exist in MUSIC_THEMES and compile cleanly as ~2s stingers', () => {
 const expectedOwls = ['soren', 'gylfie', 'twilight', 'digger', 'otulissa', 'primrose', 'eglantine'];
 assert.deepEqual(MUSIC_MOTIFS, expectedOwls);
 for (const owl of expectedOwls) {
  const key = `motif_${owl}`;
  const meta = MUSIC_THEMES[key];
  assert.ok(meta, `missing motif metadata ${key}`);
  assert.equal(meta.isMotif, true);
  assert.equal(meta.owl, owl);
  assert.ok(Array.isArray(meta.notes) && meta.notes.length >= 6);

  const score = compileMotifScore(owl);
  assert.ok(score, `compileMotifScore(${owl}) failed`);
  assert.equal(score.id, key);
  assert.equal(score.owl, owl);
  assert.ok(score.durationSec >= 1.8 && score.durationSec <= 2.3, `${owl} motif duration ${score.durationSec}s out of ~2s range`);
  assert.ok(score.events.length >= meta.notes.length, `${owl} motif should have at least one event per note`);
  for (const ev of score.events) {
   assert.ok(Number.isFinite(ev.time) && ev.time >= 0 && ev.time <= score.durationSec + 0.05);
   assert.ok(Number.isFinite(ev.dur) && ev.dur > 0);
   assert.ok(Number.isInteger(ev.midi) && ev.midi >= 24 && ev.midi <= 108);
   assert.ok(Number.isFinite(ev.freq) && ev.freq >= 30 && ev.freq <= 4500);
   assert.ok(VALID_INSTRUMENTS.has(ev.inst));
  }
  // compileThemeScore and compileStingerScore also resolve the motif cleanly
  assert.equal(compileThemeScore(key).id, key);
  assert.equal(compileStingerScore(key).kind, key);
 }
 // Verify timbre character: Twilight uses horn + perc, Digger uses low cello, Primrose uses flute
 const tw = compileMotifScore('twilight');
 assert.ok(tw.events.some(e => e.inst === 'horn') && tw.events.some(e => e.inst === 'perc'));
 const dg = compileMotifScore('digger');
 assert.ok(dg.events.some(e => e.inst === 'cello' && e.midi <= 45));
 const pr = compileMotifScore('primrose');
 assert.ok(pr.events.some(e => e.inst === 'flute'));
});

test('stingers and owl motifs never overlap and mute/zero-volume completely silences them', () => {
 let oscCount = 0;
 let bufSrcCount = 0;
 const gainNodes = [];
 function makeParam(initial = 0) {
  return {
   value: initial,
   setValueAtTime(v) { this.value = v; },
   linearRampToValueAtTime(v) { this.value = v; },
   exponentialRampToValueAtTime(v) { this.value = v; },
   cancelScheduledValues() {},
   setValueCurveAtTime(c) { this.value = c[c.length - 1]; }
  };
 }
 const mockCtx = {
  state: 'running',
  sampleRate: 44100,
  currentTime: 10,
  destination: { connect() {} },
  createGain() {
   const node = {
    gain: makeParam(1),
    disconnected: false,
    targets: [],
    connect(t) { this.targets.push(t); },
    disconnect() { this.disconnected = true; }
   };
   gainNodes.push(node);
   return node;
  },
  createOscillator() {
   oscCount++;
   return { type: 'sine', frequency: makeParam(440), detune: makeParam(0), connect() {}, start() {}, stop() {} };
  },
  createBiquadFilter() {
   return { type: 'lowpass', frequency: makeParam(1000), Q: makeParam(1), gain: makeParam(0), connect() {} };
  },
  createStereoPanner() {
   return { pan: makeParam(0), connect() {} };
  },
  createConvolver() {
   return { buffer: null, connect() {} };
  },
  createDynamicsCompressor() {
   return { threshold: makeParam(-24), knee: makeParam(30), ratio: makeParam(12), attack: makeParam(0.003), release: makeParam(0.25), connect() {} };
  },
  createBuffer(ch, len, sr) {
   const data = Array.from({ length: ch }, () => new Float32Array(len));
   return { numberOfChannels: ch, length: len, sampleRate: sr, getChannelData: i => data[i] };
  },
  createBufferSource() {
   bufSrcCount++;
   return { buffer: null, loop: false, connect() {}, start() {}, stop() {} };
  }
 };

 let extMuted = false;
 const engine = createScoreEngine({ getContext: () => mockCtx, getMuted: () => extMuted });
 engine.unlock();

 // Play first motif: creates a dedicated stinger dry/wet bus
 const beforeFirst = gainNodes.length;
 assert.equal(engine.playMotif('soren'), 'motif_soren');
 assert.equal(engine.activeStingerInfo()?.kind, 'motif_soren');
 const firstDry = gainNodes[beforeFirst];
 const firstWet = gainNodes[beforeFirst + 1];
 assert.equal(firstDry.disconnected, false);
 assert.equal(firstWet.disconnected, false);

 // Play second motif immediately: must cut off & disconnect first stinger bus (zero overlap!)
 const beforeSecond = gainNodes.length;
 assert.equal(engine.playMotif('twilight'), 'motif_twilight');
 assert.equal(firstDry.disconnected, true, 'previous stinger dry bus must disconnect before new stinger starts');
 assert.equal(firstWet.disconnected, true, 'previous stinger wet bus must disconnect before new stinger starts');
 assert.equal(firstDry.gain.value, 0, 'previous stinger dry gain must be zeroed');
 assert.equal(firstWet.gain.value, 0, 'previous stinger wet gain must be zeroed');
 assert.equal(engine.activeStingerInfo()?.kind, 'motif_twilight');
 const secondDry = gainNodes[beforeSecond];
 const secondWet = gainNodes[beforeSecond + 1];
 assert.equal(secondDry.disconnected, false);

 // Muting mid-stinger immediately silences and disconnects the active stinger
 engine.setMuted(true);
 assert.equal(secondDry.disconnected, true, 'muting must immediately disconnect active stinger dry bus');
 assert.equal(secondWet.disconnected, true, 'muting must immediately disconnect active stinger wet bus');
 assert.equal(engine.activeStingerInfo(), null);

 // While muted, stingers and motifs schedule ZERO oscillators or buffer sources
 const oscWhileMuted = oscCount;
 const bufWhileMuted = bufSrcCount;
 engine.playMotif('gylfie');
 engine.playStinger('victory');
 assert.equal(oscCount, oscWhileMuted, 'muted playMotif/playStinger must schedule zero oscillators');
 assert.equal(bufSrcCount, bufWhileMuted, 'muted playMotif/playStinger must schedule zero buffer sources');
 assert.equal(engine.activeStingerInfo(), null);

 // External getMuted hook also silences stingers completely
 engine.setMuted(false);
 extMuted = true;
 engine.playMotif('primrose');
 engine.playStinger('folio');
 assert.equal(oscCount, oscWhileMuted, 'external muted hook must silence stingers/motifs');

 // Zero volume also silences stingers completely
 extMuted = false;
 engine.setVolume(0);
 engine.playMotif('digger');
 assert.equal(oscCount, oscWhileMuted, 'volume 0 must silence stingers/motifs');

 // Restoring volume allows motif to sound again
 engine.setVolume(0.75);
 engine.playMotif('eglantine');
 assert.ok(oscCount > oscWhileMuted, 'unmuted non-zero volume plays motif');
 assert.equal(engine.activeStingerInfo()?.kind, 'motif_eglantine');

 engine.stop(0);
 assert.equal(engine.activeStingerInfo(), null);
});

console.log(`All ${passed} music.test.mjs checks passed!`);
