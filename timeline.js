// Single source of truth for 'Misi Senyap: Masak Tengah Malam'
// Locked to the exact acoustic timestamps of audio/voice_raw.wav (+0.30s lead-in, +0.80s silent beat at raw 31.70s)
import { clamp, lerp, seg, ss, eo, back } from '/core/lib.js';

export const DUR = 59.40;
export const FPS = 24;

export const SPEAKERS = {
  BIMA: { name: 'BIMA', color: '#1fb6aa', dark: '#0e6962' },
  NADI: { name: 'NADI', color: '#f59e0b', dark: '#8d5604' },
  IBU:  { name: 'IBU',  color: '#ef4444', dark: '#8d1e1e' },
};

// Pop-in 1-3 word captions locked tightly to exact speech bursts in audio/voice_raw.wav
export const POP_CAPTIONS = [
  // L01 BIMA (0.30 - 2.98)
  { t0: 0.28, t1: 1.18, speaker: 'BIMA', text: 'Tahan napas!', hi: 'napas!' },
  { t0: 1.32, t1: 2.34, speaker: 'BIMA', text: 'Satu bunyi aja...', hi: 'Satu' },
  { t0: 2.46, t1: 3.30, speaker: 'BIMA', text: 'tamat kita.', hi: 'tamat', punch: true },

  // L02 NADI (3.60 - 6.08)
  { t0: 3.56, t1: 4.54, speaker: 'NADI', text: 'Siap, Kapten!', hi: 'Kapten!' },
  { t0: 4.66, t1: 5.74, speaker: 'NADI', text: 'Dua mi kuah...', hi: 'mi kuah...' },
  { t0: 5.76, t1: 6.38, speaker: 'NADI', text: 'aman!', hi: 'aman!', punch: true },

  // L03 BIMA (6.68 - 9.10)
  { t0: 6.64, t1: 7.50, speaker: 'BIMA', text: 'Sssst!', hi: 'Sssst!', punch: true },
  { t0: 7.62, t1: 8.38, speaker: 'BIMA', text: 'Pelan dikit,', hi: 'Pelan' },
  { t0: 8.44, t1: 9.28, speaker: 'BIMA', text: 'jangan teriak!', hi: 'teriak!', punch: true },

  // L04 NADI (9.58 - 12.28)
  { t0: 10.22, t1: 11.14, speaker: 'NADI', text: 'Ups...', hi: 'Ups...' },
  { t0: 11.18, t1: 12.52, speaker: 'NADI', text: 'pintu kulkasnya bunyi, Kak.', hi: 'bunyi,' },

  // L05 BIMA (13.00 - 16.26)
  { t0: 12.96, t1: 13.72, speaker: 'BIMA', text: 'Diam.', hi: 'Diam.', punch: true },
  { t0: 13.82, t1: 15.10, speaker: 'BIMA', text: 'Jangan bergerak.', hi: 'bergerak.' },
  { t0: 15.70, t1: 16.58, speaker: 'BIMA', text: 'Cek situasi.', hi: 'situasi.' },

  // L06 NADI (16.96 - 18.88)
  { t0: 16.92, t1: 17.64, speaker: 'NADI', text: 'Aman!', hi: 'Aman!' },
  { t0: 17.72, t1: 18.96, speaker: 'NADI', text: 'Aku buka bungkusnya ya.', hi: 'bungkusnya' },

  // L07 BIMA (19.38 - 21.70)
  { t0: 19.34, t1: 20.06, speaker: 'BIMA', text: 'Woi!', hi: 'Woi!', punch: true },
  { t0: 20.16, t1: 21.02, speaker: 'BIMA', text: 'Itu mah kedengeran', hi: 'kedengeran' },
  { t0: 21.02, t1: 22.02, speaker: 'BIMA', text: 'sampai rumah sebelah!', hi: 'sebelah!', punch: true },

  // L08 NADI (22.46 - 24.38)
  { t0: 22.42, t1: 23.38, speaker: 'NADI', text: 'Ya maaf,', hi: 'maaf,' },
  { t0: 23.42, t1: 24.64, speaker: 'NADI', text: 'plastiknya bandel banget.', hi: 'bandel' },

  // L09 BIMA (25.10 - 27.72)
  { t0: 25.06, t1: 25.64, speaker: 'BIMA', text: 'Oke,', hi: 'Oke,' },
  { t0: 25.72, t1: 26.80, speaker: 'BIMA', text: 'air udah panas.', hi: 'panas.' },
  { t0: 26.98, t1: 28.04, speaker: 'BIMA', text: 'Kita berhasil, Dek.', hi: 'berhasil,' },

  // L10 NADI (28.50 - 30.16)
  { t0: 28.46, t1: 29.58, speaker: 'NADI', text: 'Pake tutup panci ini ya?', hi: 'tutup panci' },
  { t0: 29.66, t1: 30.42, speaker: 'NADI', text: 'Aman, Kak!', hi: 'Aman,' },

  // L11 BIMA (30.62 - 31.74)
  { t0: 30.58, t1: 31.38, speaker: 'BIMA', text: 'Eh, jangan di pinggir—', hi: 'pinggir—' },
  { t0: 31.44, t1: 32.16, speaker: 'BIMA', text: 'AWAS!', hi: 'AWAS!', punch: true },

  // L12 NADI (34.10 - 34.74) — right after PRANG + Silent Beat #1 + CETEK!
  { t0: 34.04, t1: 35.15, speaker: 'NADI', text: 'Mati kita...', hi: 'Mati' },

  // L13 IBU (35.46 - 38.98) — SPEAKER-TAG FLIP!
  { t0: 35.42, t1: 37.55, speaker: 'IBU', text: 'Jam dua pagi...', hi: 'dua pagi...', punch: true },
  { t0: 38.22, t1: 39.26, speaker: 'IBU', text: 'Masak apa?', hi: 'Masak apa?', punch: true },

  // L14 BIMA (39.46 - 42.96)
  { t0: 39.42, t1: 41.28, speaker: 'BIMA', text: 'E-eh... anu, Bu...', hi: 'anu, Bu...' },
  { t0: 41.36, t1: 43.22, speaker: 'BIMA', text: 'cuma ngecek kompor kok...', hi: 'kompor' },

  // L15 NADI (43.64 - 46.52)
  { t0: 43.60, t1: 44.65, speaker: 'NADI', text: 'Iya, Bu...', hi: 'Iya,' },
  { t0: 44.65, t1: 46.02, speaker: 'NADI', text: 'bukan mi kuah kok...', hi: 'mi kuah' },
  { t0: 46.28, t1: 46.88, speaker: 'NADI', text: 'eh...', hi: 'eh...', punch: true },

  // L16 IBU (47.08 - 50.08)
  { t0: 47.04, t1: 48.54, speaker: 'IBU', text: 'Kalian tuh ya...', hi: 'Kalian' },
  { t0: 48.66, t1: 50.32, speaker: 'IBU', text: 'masak mi jam segini...', hi: 'jam segini...' },

  // Silent Beat #2 (50.32 - 51.44), sigh at 51.44

  // L17 IBU (51.88 - 55.62) — WARM TWIST!
  { t0: 51.84, t1: 53.54, speaker: 'IBU', text: 'Kok nggak pakai telor?', hi: 'telor?', punch: true },
  { t0: 53.76, t1: 54.68, speaker: 'IBU', text: 'Tambahin satu,', hi: 'satu,' },
  { t0: 54.78, t1: 55.94, speaker: 'IBU', text: 'punya Ibu juga.', hi: 'Ibu juga.', punch: true },

  // L18 BIMA (56.30 - 58.26) — SIGNATURE ECHO!
  { t0: 56.26, t1: 57.34, speaker: 'BIMA', text: 'Misi...', hi: 'Misi...' },
  { t0: 57.48, t1: 59.10, speaker: 'BIMA', text: 'di-upgrade.', hi: 'di-upgrade.', punch: true },
];

// Full-line SRT subtitles (all >= 1.8s readable hold per DIRECTOR.md §7)
export const SRT_LINES = [
  { t0: 0.28, t1: 3.25, text: 'BIMA: Tahan napas! Satu bunyi aja... tamat kita.' },
  { t0: 3.55, t1: 6.35, text: 'NADI: Siap, Kapten! Dua mi kuah aman!' },
  { t0: 6.62, t1: 9.28, text: 'BIMA: Sssst! Pelan dikit, jangan teriak!' },
  { t0: 9.55, t1: 12.55, text: 'NADI: Ups... pintu kulkasnya bunyi, Kak.' },
  { t0: 12.95, t1: 16.58, text: 'BIMA: Diam. Jangan bergerak. Cek situasi.' },
  { t0: 16.92, t1: 19.05, text: 'NADI: Aman! Aku buka bungkusnya sekarang ya.' },
  { t0: 19.34, t1: 22.05, text: 'BIMA: Woi! Itu mah kedengeran sampai rumah sebelah!' },
  { t0: 22.42, t1: 24.70, text: 'NADI: Ya maaf, plastiknya bandel banget.' },
  { t0: 25.06, t1: 28.05, text: 'BIMA: Oke, air udah panas. Kita berhasil, Dek.' },
  { t0: 28.46, t1: 30.45, text: 'NADI: Pake tutup panci ini ya? Aman, Kak!' },
  { t0: 30.58, t1: 32.38, text: 'BIMA: Eh, jangan di pinggir— AWAS!' },
  { t0: 33.40, t1: 35.25, text: 'NADI: Mati kita...' },
  { t0: 35.42, t1: 39.25, text: 'IBU: Jam dua pagi... Masak apa?' },
  { t0: 39.42, t1: 43.25, text: 'BIMA: E-eh... anu, Bu... cuma ngecek kompor kok...' },
  { t0: 43.60, t1: 46.88, text: 'NADI: Iya, Bu... bukan mi kuah kok... eh...' },
  { t0: 47.04, t1: 50.35, text: 'IBU: Kalian tuh ya... masak mi jam segini...' },
  { t0: 51.84, t1: 55.95, text: 'IBU: Kok nggak pakai telor? Tambahin satu, punya Ibu juga.' },
  { t0: 56.26, t1: 59.10, text: 'BIMA: Misi... di-upgrade.' },
];

// Sound & visual cue events exported to events.json -> read directly by mix.py!
export const EV = [
  { t: 0.20, type: 'whoosh_soft', gain: 0.45 },
  { t: 3.35, type: 'whoosh_soft', gain: 0.42 },
  { t: 3.70, type: 'footstep', gain: 0.55 },
  { t: 4.20, type: 'footstep', gain: 0.45 },
  { t: 6.45, type: 'whoosh', gain: 0.55 },
  { t: 6.72, type: 'sweat_pop', gain: 0.55 },
  { t: 8.95, type: 'fridge_creak', gain: 0.95 },
  { t: 10.35, type: 'sweat_pop', gain: 0.55 },
  { t: 12.68, type: 'whoosh', gain: 0.85 },        // Panic zoom-in!
  { t: 13.02, type: 'sweat_pop', gain: 0.70 },
  { t: 16.68, type: 'whoosh_soft', gain: 0.45 },
  { t: 18.88, type: 'wrapper_tear', gain: 1.00 },  // KRESS!! loud plastic tear
  { t: 19.28, type: 'whoosh', gain: 0.82 },        // Whip cut to Bima panic
  { t: 19.45, type: 'sweat_pop', gain: 0.65 },
  { t: 24.48, type: 'stove_ignite', gain: 0.85 },  // klik-tek-fush!
  { t: 29.85, type: 'lid_wobble', gain: 0.65 },
  { t: 30.32, type: 'lid_wobble', gain: 0.78 },
  { t: 30.78, type: 'lid_wobble', gain: 0.92 },
  { t: 31.18, type: 'whoosh', gain: 0.75 },        // Dive / whip-tilt down
  { t: 31.78, type: 'lid_crash', gain: 1.00 },     // PRANG!! huge metallic crash
  // Silent Beat #1: 32.30 - 32.98 (DEAD SILENCE!)
  { t: 32.98, type: 'light_switch', gain: 1.00 },  // CETEK!! kitchen light snaps ON
  { t: 33.10, type: 'bass_thud', gain: 0.82 },
  { t: 34.80, type: 'clock_tick', gain: 0.50 },
  { t: 35.15, type: 'clock_tick', gain: 0.45 },
  { t: 35.42, type: 'speaker_flip', gain: 0.90 },  // IBU speaker-tag flip!
  { t: 35.55, type: 'whoosh', gain: 0.70 },        // Head-snap whip pan to Ibu
  { t: 39.32, type: 'sweat_pop', gain: 0.60 },
  { t: 43.55, type: 'sweat_pop', gain: 0.62 },
  { t: 46.30, type: 'sweat_pop', gain: 0.70 },
  // Silent Beat #2: 50.10 - 51.40 (DEAD SILENCE + slow wall clock)
  { t: 50.30, type: 'clock_tick', gain: 0.65 },
  { t: 50.85, type: 'clock_tick', gain: 0.65 },
  { t: 51.85, type: 'sparkle_chime', gain: 0.75 }, // Egg & sawi twist bloom!
  { t: 56.10, type: 'whoosh_soft', gain: 0.55 },   // Echo punch-in!
  { t: 56.18, type: 'sparkle_chime', gain: 0.68 },
  { t: 58.32, type: 'ding', gain: 0.92 },          // Cozy mission-complete ding!
];

// Active speaker helper for lip sync
export function getActiveCaption(t) {
  for (let i = 0; i < POP_CAPTIONS.length; i++) {
    const c = POP_CAPTIONS[i];
    if (t >= c.t0 && t <= c.t1) return c;
  }
  return null;
}

// Deterministic blink helper (natural cartoon blinks every ~3.2s, suppressed during freezes/shock)
function isBlinking(t, offset = 0, suppress = false) {
  if (suppress) return false;
  const period = 3.25;
  const p = (t + offset) % period;
  return p > period - 0.13;
}

// Evaluate complete deterministic world, camera, character poses, props, and comic FX at time `t`
export function evaluateScene(t, voiceEnv = 0) {
  const cap = getActiveCaption(t);
  const spk = cap ? cap.speaker : null;

  // Acoustic lip-sync openness routed ONLY to active speaker
  const talkBima = spk === 'BIMA' ? voiceEnv : 0;
  const talkNadi = spk === 'NADI' ? voiceEnv : 0;
  const talkIbu  = spk === 'IBU'  ? voiceEnv : 0;

  // Lights snap ON instantaneously at CETEK (t = 32.98s)
  const lightsOn = t >= 32.98 ? 1.0 : 0.0;
  const flash =
    (t >= 32.98 && t < 33.24) ? (1.0 - eo((t - 32.98) / 0.26)) * 0.95 :
    (t >= 31.78 && t < 31.96) ? (1.0 - (t - 31.78) / 0.18) * 0.55 : 0.0;

  // Fridge open/close curve (Nadi opens fridge 8.85 -> 12.60)
  const fridgeOpen =
    t < 8.80 ? 0 :
    t < 9.55 ? eo(seg(t, 8.80, 9.55)) :
    t < 12.10 ? 1.0 :
    t < 12.70 ? 1.0 - eo(seg(t, 12.10, 12.70)) : 0;

  // Stove ignites at 24.48s; steam rises from 24.9s onward
  const stoveOn = t < 24.48 ? 0 : eo(seg(t, 24.48, 24.75));
  const steam = t < 24.90 ? 0 : eo(seg(t, 24.90, 26.20));

  // Pot lid trajectory: resting on counter back -> Nadi picks up (28.1-29.5) -> counter edge wobble (29.5-31.1) -> tumbles -> PRANG floor (31.78+)
  let lid = { visible: true, pos: [0.58, 0.92, -1.32], rot: [0, 0, 0] };
  if (t >= 28.05 && t < 29.45) {
    // Nadi lifting & setting the lid toward the front edge of the counter
    const u = ss(seg(t, 28.05, 29.45));
    const arc = Math.sin(u * Math.PI) * 0.26;
    lid.pos = [lerp(0.58, 0.66, u), lerp(0.92, 0.925, u) + arc, lerp(-1.32, -0.84, u)];
    lid.rot = [Math.sin(u * Math.PI) * 0.35, u * 0.6, Math.sin(u * Math.PI) * -0.25];
  } else if (t >= 29.45 && t < 31.12) {
    // Precariously perched on front edge, wobbling faster and faster!
    const u = seg(t, 29.45, 31.12);
    const wob = Math.sin(u * u * 34.0) * (0.04 + u * 0.26);
    lid.pos = [0.66 + u * 0.04, 0.925 + Math.abs(wob) * 0.05, -0.84 + u * 0.06];
    lid.rot = [0.10 + u * 0.45 + wob, 0.6 + u * 0.4, wob * 0.8];
  } else if (t >= 31.12 && t < 31.78) {
    // Tipping & plummeting off the counter toward tile floor!
    const u = seg(t, 31.12, 31.78);
    const fallY = 0.925 - 0.895 * (u * u);
    lid.pos = [lerp(0.70, 0.76, u), fallY, lerp(-0.78, -0.45, u)];
    lid.rot = [0.55 + u * 4.8, 1.0 + u * 2.2, u * 3.1];
  } else if (t >= 31.78) {
    // PRANG!! Bounces twice on the ceramic floor, then settles with resonant shimmy
    const dt = t - 31.78;
    const bounce =
      dt < 0.22 ? Math.sin((dt / 0.22) * Math.PI) * 0.16 :
      dt < 0.38 ? Math.sin(((dt - 0.22) / 0.16) * Math.PI) * 0.055 : 0;
    const wobble = dt < 0.55 ? Math.sin(dt * 42) * Math.exp(-dt * 5.0) * 0.24 : 0;
    lid.pos = [0.76 + clamp(dt * 0.18, 0, 0.09), 0.025 + bounce, -0.45 + clamp(dt * 0.22, 0, 0.14)];
    lid.rot = [Math.PI + wobble, 3.2, wobble * 0.7];
  }

  // Subtle idle breathing & scale pulse on key speaking pops
  const breath = Math.sin(t * 2.6) * 0.012;
  const speakPulse = (who) => {
    if (!cap || cap.speaker !== who) return 1.0;
    const dt = t - cap.t0;
    if (dt < 0.18) return 1.0 + Math.sin((dt / 0.18) * Math.PI) * (cap.punch ? 0.075 : 0.035);
    return 1.0;
  };

  // --- DEFAULT CHARACTER STATES ---
  const bima = {
    pos: [-0.30, 0, -0.10],
    rotY: 0.16,
    bob: breath,
    crouch: 0.0,
    scalePulse: speakPulse('BIMA'),
    torsoX: 0.05, torsoY: 0, torsoZ: 0,
    headX: 0, headY: 0, headZ: 0,
    armLX: -0.15, armLY: 0, armLZ: 0.16,
    armRX: -0.15, armRY: 0, armRZ: -0.16,
    expr: 'tense',
    talk: talkBima,
    blink: isBlinking(t, 0.4, (t >= 31.75 && t <= 35.6)),
    lookX: 0, lookY: 0, dread: 0, blush: 0, sparkle: false,
  };

  const nadi = {
    pos: [0.46, 0, -0.08],
    rotY: -0.20,
    bob: Math.sin(t * 2.9 + 1.1) * 0.014,
    crouch: 0.0,
    scalePulse: speakPulse('NADI'),
    torsoX: 0.04, torsoY: 0, torsoZ: 0,
    headX: 0, headY: 0, headZ: 0,
    armLX: -0.18, armLY: 0, armLZ: 0.16,
    armRX: -0.18, armRY: 0, armRZ: -0.16,
    expr: 'excited',
    talk: talkNadi,
    blink: isBlinking(t, 1.8, (t >= 31.75 && t <= 35.6)),
    lookX: 0, lookY: 0, dread: 0, blush: 0, sparkle: false,
  };

  // Ibu hidden in dark hallway until light snap reveal!
  const ibu = {
    pos: [-2.18, 0, -2.55],
    rotY: 0.42,
    bob: Math.sin(t * 2.1 + 0.5) * 0.008,
    crouch: 0,
    scalePulse: speakPulse('IBU'),
    torsoX: 0, torsoY: 0, torsoZ: 0,
    headX: 0, headY: 0, headZ: 0,
    armLX: -0.68, armLY: 0.52, armLZ: -0.18, // arms calmly crossed!
    armRX: -0.68, armRY: -0.52, armRZ: 0.18,
    expr: 'stern',
    talk: talkIbu,
    blink: isBlinking(t, 0.9, false),
    lookX: 0, lookY: 0, dread: 0, blush: 0, sparkle: false,
  };

  // Prop visibility defaults
  const propsVis = {
    nadiPackL: false,
    nadiPackR: false,
    bimaLadle: false,
    ibuEgg: false,
    ibuSawi: false,
  };

  // Comic FX descriptors (projected world->screen by overlay.js!)
  const fx = [];

  // =========================================================================
  // BEAT-BY-BEAT CHARACTER ACTING & PROP CHOREOGRAPHY
  // =========================================================================
  if (t < 3.35) {
    // S01 HOOK: Bima whispers intently to camera, stealth crouch
    bima.pos = [-0.24, 0, 0.18];
    bima.rotY = 0.04;
    bima.crouch = 0.35;
    bima.torsoX = 0.14;
    bima.armRX = -1.05; bima.armRY = -0.22; bima.armRZ = -0.18; // tense warning hand raised
    bima.armLX = -0.55; bima.armLZ = 0.25;
    bima.expr = t > 2.42 ? 'panic' : 'tense';
    bima.lookX = t > 1.3 && t < 2.2 ? -0.35 : 0;
    nadi.pos = [0.68, 0, -0.25];
    nadi.crouch = 0.45;
    nadi.expr = 'excited';
    propsVis.nadiPackL = true;
    propsVis.nadiPackR = true;
    if (t > 2.48) fx.push({ type: 'sweat', who: 'bima', t0: 2.48 });
  } else if (t < 6.45) {
    // S02 REVEAL TWO-SHOT: Nadi triumphantly holds up TWO noodle packs!
    const u = eo(seg(t, 3.35, 3.85));
    bima.pos = [-0.36, 0, 0.05];
    bima.rotY = 0.38;
    bima.crouch = 0.28;
    bima.headY = 0.22;
    bima.expr = t > 5.4 ? 'panic' : 'tense';
    bima.lookX = 0.45;

    nadi.pos = [0.38, 0, 0.08];
    nadi.rotY = -0.28;
    nadi.bob += Math.sin(t * 9) * 0.025 * u;
    nadi.armLX = -1.35 * u; nadi.armLZ = 0.32;
    nadi.armRX = -1.35 * u; nadi.armRZ = -0.32;
    nadi.expr = 'excited';
    nadi.sparkle = t > 4.65;
    propsVis.nadiPackL = true;
    propsVis.nadiPackR = true;
    if (t > 5.75) fx.push({ type: 'sparkles', who: 'nadi', t0: 5.75 });
  } else if (t < 9.30) {
    // S03 BIMA SHUSHING: finger up shushing Nadi!
    bima.pos = [-0.32, 0, 0.14];
    bima.rotY = 0.22;
    bima.torsoX = 0.12;
    bima.armRX = -1.45; bima.armRY = -0.42; bima.armRZ = -0.05; // shushing finger near lips!
    bima.armLX = -0.75; bima.armLZ = 0.42;
    bima.headZ = -0.06;
    bima.expr = t < 7.55 ? 'shush' : 'panic';
    nadi.pos = [lerp(0.42, 1.32, ss(seg(t, 7.6, 9.1))), 0, lerp(0.05, -0.32, ss(seg(t, 7.6, 9.1)))];
    nadi.rotY = lerp(-0.25, 0.65, ss(seg(t, 7.6, 9.1)));
    nadi.expr = 'guilty';
    propsVis.nadiPackL = true;
    if (t > 6.72) fx.push({ type: 'sweat', who: 'bima', t0: 6.72 });
  } else if (t < 12.65) {
    // S04 FRIDGE CREAK: Nadi opens cream fridge, warm spill light hits guilty face!
    bima.pos = [-0.42, 0, -0.05];
    bima.rotY = 0.68;
    bima.expr = 'panic';
    bima.lookX = 0.55;

    nadi.pos = [1.28, 0, -0.26];
    nadi.rotY = lerp(0.52, -0.25, ss(seg(t, 9.65, 10.60))); // looks back sheepishly at Bima & camera!
    nadi.armRX = -1.05; nadi.armRY = -0.28; nadi.armRZ = -0.22; // hand pulling fridge handle
    nadi.armLX = -0.45; nadi.armLZ = 0.22;
    nadi.headZ = 0.12;
    nadi.expr = 'guilty';
    nadi.blush = 0.9;
    if (t > 10.25) fx.push({ type: 'sweat', who: 'nadi', t0: 10.25 });
  } else if (t < 16.65) {
    // S05 PANIC ZOOM-IN BIMA (Native Move #1!): frozen, glancing warily at dark hallway behind!
    bima.pos = [-0.30, 0, 0.22];
    bima.rotY = 0.08;
    bima.crouch = 0.22;
    bima.torsoX = 0.08;
    bima.armLX = -0.78; bima.armLZ = 0.48; // "HOLD IT!" freeze gesture
    bima.armRX = -0.82; bima.armRZ = -0.42;
    bima.headY = t > 14.35 && t < 16.15 ? -0.34 : 0.0; // glances back toward dark hallway!
    bima.lookX = t > 14.35 && t < 16.15 ? -0.65 : (t < 13.8 ? 0.25 : 0);
    bima.expr = t < 14.4 ? 'panic' : 'tense';
    bima.dread = t < 14.6 ? 0.55 : 0.25;

    nadi.pos = [0.72, 0, -0.22];
    nadi.rotY = -0.35;
    nadi.expr = 'guilty';
    fx.push({ type: 'sweat', who: 'bima', t0: 12.95 });
    if (t < 13.85) fx.push({ type: 'shock_lines', who: 'bima', t0: 12.68 });
  } else if (t < 19.25) {
    // S06 NOODLE PACK TEAR: Nadi at stove counter rips wrapper loudly (KRESS! at 18.88s)
    bima.pos = [-0.45, 0, -0.15];
    bima.rotY = 0.55;
    bima.expr = t > 18.88 ? 'shock' : 'tense';

    nadi.pos = [0.42, 0, -0.22];
    nadi.rotY = -0.16;
    const tearPull = eo(seg(t, 18.72, 19.02));
    nadi.armLX = -1.05; nadi.armLY = 0.25 - tearPull * 0.45; nadi.armLZ = 0.14 + tearPull * 0.45;
    nadi.armRX = -1.05; nadi.armRY = -0.25 + tearPull * 0.45; nadi.armRZ = -0.14 - tearPull * 0.45;
    nadi.expr = t > 18.88 ? 'panic' : 'excited';
    propsVis.nadiPackL = true;
    if (t >= 18.85) fx.push({ type: 'kress', who: 'nadi', t0: 18.85 });
  } else if (t < 22.15) {
    // S07 BIMA PANIC SHOUT: "Woi! Itu mah kedengeran sampai rumah sebelah!"
    bima.pos = [-0.32, 0, 0.16];
    bima.rotY = 0.26;
    const wave = Math.sin(t * 22) * 0.35;
    bima.armLX = -1.55 + wave; bima.armLZ = 0.48;
    bima.armRX = -1.55 - wave; bima.armRZ = -0.48;
    bima.headZ = Math.sin(t * 18) * 0.08;
    bima.expr = 'panic';
    bima.dread = 0.45;
    nadi.pos = [0.54, 0, -0.24];
    nadi.rotY = -0.45;
    nadi.expr = 'guilty';
    fx.push({ type: 'shock_lines', who: 'bima', t0: 19.28 });
    fx.push({ type: 'sweat', who: 'bima', t0: 19.45 });
  } else if (t < 24.85) {
    // S08 NADI POUTING DEFENSIVELY: "Ya maaf, plastiknya bandel banget."
    bima.pos = [-0.46, 0, -0.20];
    bima.rotY = 0.55;
    bima.expr = 'shush';
    propsVis.bimaLadle = true;

    nadi.pos = [0.40, 0, -0.14];
    nadi.rotY = -0.24;
    nadi.headZ = 0.12;
    nadi.armLX = -0.82; nadi.armLZ = 0.32;
    nadi.armRX = -0.78; nadi.armRZ = -0.32;
    nadi.expr = 'pout';
    propsVis.nadiPackL = true;
  } else if (t < 28.15) {
    // S09 STOVE RELIEF TWO-SHOT: warm blue-orange flame & steam rising! Proud smirks!
    bima.pos = [-0.32, 0, -0.18];
    bima.rotY = 0.26;
    bima.armRX = -0.92; bima.armRY = -0.18; bima.armRZ = -0.15; // stirring/holding ladle proudly
    bima.armLX = -0.25; bima.armLZ = 0.32; // proud hand on hip
    bima.expr = t > 26.8 ? 'proud' : 'smug';
    propsVis.bimaLadle = true;

    nadi.pos = [0.42, 0, -0.18];
    nadi.rotY = -0.28;
    nadi.armLX = -0.42; nadi.armLZ = 0.22;
    nadi.armRX = -0.65; nadi.armRZ = -0.25;
    nadi.expr = 'excited';
  } else if (t < 30.52) {
    // S10 NADI SETS POT LID ON PRECARIOUS EDGE: "Pake tutup panci ini ya? Aman, Kak!"
    bima.pos = [-0.36, 0, -0.18];
    bima.rotY = 0.45;
    bima.expr = t > 29.95 ? 'panic' : 'proud';
    bima.lookX = 0.4;
    propsVis.bimaLadle = true;

    nadi.pos = [0.44, 0, -0.20];
    nadi.rotY = -0.22;
    const reach = 1.0 - ss(seg(t, 29.2, 29.8));
    nadi.armRX = -0.95 * reach - 0.35 * (1 - reach);
    nadi.armRZ = -0.24;
    nadi.armLX = -0.45; nadi.armLZ = 0.22;
    nadi.expr = t > 30.15 ? 'guilty' : 'excited';
  } else if (t < 31.78) {
    // S11 DISASTER LUNGE: "Eh, jangan di pinggir— AWAS!"
    const lunge = eo(seg(t, 30.65, 31.55));
    bima.pos = [lerp(-0.34, 0.18, lunge), 0, lerp(-0.18, -0.12, lunge)];
    bima.rotY = 0.65;
    bima.torsoX = 0.34 * lunge;
    bima.armRX = -1.68; bima.armRZ = -0.25;
    bima.armLX = -1.45; bima.armLZ = 0.30;
    bima.expr = 'panic';
    bima.lookX = 0.5;

    nadi.pos = [lerp(0.46, 0.66, lunge), 0, lerp(-0.20, -0.10, lunge)];
    nadi.rotY = -0.55;
    nadi.torsoX = 0.28 * lunge;
    nadi.armLX = -1.55; nadi.armLZ = 0.35;
    nadi.armRX = -1.45; nadi.armRZ = -0.35;
    nadi.expr = 'panic';
    fx.push({ type: 'shock_lines', who: 'bima', t0: 31.35 });
  } else if (t < 32.98) {
    // S12 PRANG!! + SILENT BEAT #1 (0.70s DEAD SILENCE!): Both frozen solid in extreme shock!
    bima.pos = [-0.24, 0, 0.14];
    bima.rotY = 0.06;
    bima.bob = 0; // FROZEN SOLID!
    bima.torsoX = 0.06;
    bima.armLX = -0.95; bima.armLZ = 0.55;
    bima.armRX = -0.95; bima.armRZ = -0.55;
    bima.expr = 'shock';
    bima.dread = 1.0;

    nadi.pos = [0.28, 0, 0.14];
    nadi.rotY = -0.06;
    nadi.bob = 0; // FROZEN SOLID!
    nadi.torsoX = 0.06;
    nadi.armLX = -1.05; nadi.armLZ = 0.52;
    nadi.armRX = -1.05; nadi.armRZ = -0.52;
    nadi.expr = 'shock';
    nadi.dread = 1.0;

    if (t < 32.32) fx.push({ type: 'prang', who: 'bima', t0: 31.78 });
    if (t >= 32.28) {
      fx.push({ type: 'sweat', who: 'bima', t0: 32.28 });
      fx.push({ type: 'sweat', who: 'nadi', t0: 32.34 });
    }
  } else if (t < 35.42) {
    // S13 CETEK!! LIGHTS SNAP ON! Wide kitchen reveal catching them like guilty statues!
    bima.pos = [-0.28, 0, 0.04];
    bima.rotY = 0.08;
    bima.bob = 0;
    bima.armRX = -0.95; bima.armRZ = -0.25; // still awkwardly holding ladle!
    bima.armLX = -0.75; bima.armLZ = 0.45;
    bima.expr = 'shock';
    bima.dread = 0.85;
    propsVis.bimaLadle = true;

    nadi.pos = [0.36, 0, 0.06];
    nadi.rotY = -0.10;
    nadi.bob = Math.sin(t * 36) * 0.005; // tiny terrified shiver!
    nadi.armLX = -0.82; nadi.armLZ = 0.35;
    nadi.armRX = -0.82; nadi.armRZ = -0.35;
    nadi.expr = t > 34.0 ? 'guilty' : 'shock';
    nadi.dread = 0.85;
    propsVis.nadiPackL = true;

    // Ibu steps into the lit hallway threshold!
    ibu.pos = [-1.92, 0, -1.25];
    ibu.rotY = 0.65;
    ibu.expr = 'stern';

    if (t < 33.48) fx.push({ type: 'cetek', who: 'bima', t0: 32.98 });
    fx.push({ type: 'sweat', who: 'nadi', t0: 33.95 });
  } else if (t < 39.32) {
    // S14 SPEAKER-TAG FLIP (Native Move #2): "Jam dua pagi... Masak apa?"
    // Instant 1-frame head-snap toward Ibu at doorway!
    const snap = t >= 35.46 ? 1 : 0;
    bima.pos = [-0.28, 0, 0.04];
    bima.rotY = snap ? -0.62 : 0.08;
    bima.headY = snap ? -0.35 : 0;
    bima.expr = 'shock';
    bima.dread = 0.85;
    propsVis.bimaLadle = true;

    nadi.pos = [0.36, 0, 0.06];
    nadi.rotY = snap ? -0.68 : -0.10;
    nadi.headY = snap ? -0.32 : 0;
    nadi.expr = 'shock';
    nadi.dread = 0.85;
    propsVis.nadiPackL = true;

    // Ibu standing powerfully in doorway frame, arms crossed, deadpan eyes
    ibu.pos = [-1.72, 0, -0.92];
    ibu.rotY = 0.52;
    ibu.headX = 0.06;
    ibu.expr = 'stern';
    ibu.lookX = 0.15;
    if (t < 36.20) fx.push({ type: 'shock_lines', who: 'bima', t0: 35.46 });
  } else if (t < 43.40) {
    // S15 BIMA GUILTY STAMMER: "E-eh... anu, Bu... cuma ngecek kompor kok..."
    bima.pos = [-0.28, 0, 0.02];
    bima.rotY = -0.32;
    const flap = Math.sin(t * 14) * 0.25;
    bima.armLX = -1.05 + flap; bima.armLZ = 0.42;
    bima.armRX = -1.15 - flap; bima.armRZ = -0.32;
    bima.headZ = Math.sin(t * 8) * 0.07;
    bima.expr = 'stammer';
    bima.dread = 0.45;
    propsVis.bimaLadle = true;

    nadi.pos = [0.42, 0, -0.02];
    nadi.rotY = -0.45;
    nadi.expr = 'guilty';
    ibu.pos = [-1.35, 0, -0.52];
    ibu.rotY = 0.62;
    ibu.expr = 'stern';
    fx.push({ type: 'sweat', who: 'bima', t0: 39.42 });
  } else if (t < 46.95) {
    // S16 NADI PANIC BLURT: "Iya, Bu... bukan mi kuah kok... eh..." (hiding noodle pack clumsily!)
    bima.pos = [-0.36, 0, -0.04];
    bima.rotY = 0.42;
    bima.expr = t > 45.2 ? 'shock' : 'stammer';

    nadi.pos = [0.36, 0, 0.06];
    nadi.rotY = -0.26;
    // Frantically stashing noodle pack behind back — then realizing she just said "mi kuah"!
    nadi.armLX = 0.55; nadi.armLZ = 0.32; // awkwardly behind back!
    nadi.armRX = -1.15 + Math.sin(t * 16) * 0.2; nadi.armRZ = -0.38;
    nadi.expr = t > 46.15 ? 'shock' : 'stammer';
    nadi.dread = t > 46.15 ? 0.90 : 0.40;
    propsVis.nadiPackL = true;

    ibu.pos = [-1.18, 0, -0.34];
    ibu.rotY = 0.68;
    ibu.expr = 'stern';
    fx.push({ type: 'sweat', who: 'nadi', t0: 43.60 });
    if (t > 46.20) fx.push({ type: 'shock_lines', who: 'nadi', t0: 46.22 });
  } else if (t < 51.75) {
    // S17 IBU STEPS FORWARD + SILENT BEAT #2 (50.08 - 51.44): "Kalian tuh ya... masak mi jam segini..."
    const stepU = ss(seg(t, 47.0, 48.3));
    ibu.pos = [lerp(-1.18, -0.82, stepU), 0, lerp(-0.34, 0.04, stepU)];
    ibu.rotY = lerp(0.68, 0.34, stepU);
    ibu.expr = t > 51.35 ? 'warm' : 'stern';
    // Slowly uncrosses arms right as she sighs at 51.40s
    const uncross = ss(seg(t, 51.10, 51.75));
    ibu.armLX = lerp(-0.68, -0.45, uncross);
    ibu.armLY = lerp(0.52, 0.12, uncross);
    ibu.armLZ = lerp(-0.18, 0.16, uncross);
    ibu.armRX = lerp(-0.68, -0.45, uncross);
    ibu.armRY = lerp(-0.52, -0.12, uncross);
    ibu.armRZ = lerp(0.18, -0.16, uncross);

    // Brothers scrunching their eyes shut bracing for lecture during Silent Beat #2!
    bima.pos = [-0.14, 0, 0.06];
    bima.rotY = -0.36;
    bima.crouch = t > 49.95 ? 0.30 : 0.12;
    bima.armLX = -1.05; bima.armLZ = 0.25;
    bima.armRX = -1.05; bima.armRZ = -0.25;
    bima.expr = t > 49.95 ? 'brace' : 'guilty';
    bima.dread = t > 49.95 ? 0.70 : 0.35;

    nadi.pos = [0.40, 0, 0.06];
    nadi.rotY = -0.44;
    nadi.crouch = t > 49.95 ? 0.35 : 0.14;
    nadi.armLX = -1.08; nadi.armLZ = 0.25;
    nadi.armRX = -1.08; nadi.armRZ = -0.25;
    nadi.expr = t > 49.95 ? 'brace' : 'guilty';
    nadi.dread = t > 49.95 ? 0.70 : 0.35;

    if (t > 50.10 && t < 51.45) {
      fx.push({ type: 'sweat', who: 'bima', t0: 50.15 });
      fx.push({ type: 'sweat', who: 'nadi', t0: 50.25 });
    }
  } else if (t < 56.10) {
    // S18 THE WARM TWIST: Ibu smiles warmly and lifts EGG + SAWI!
    const lift = back(seg(t, 51.80, 52.55), 1.4);
    ibu.pos = [-0.74, 0, 0.12];
    ibu.rotY = 0.22;
    ibu.headZ = -0.05;
    ibu.armRX = lerp(-0.45, -1.25, lift); ibu.armRY = -0.15; ibu.armRZ = -0.26; // raises brown egg!
    ibu.armLX = lerp(-0.45, -1.22, lift); ibu.armLY = 0.15; ibu.armLZ = 0.28;   // raises green sawi!
    ibu.expr = 'warm';
    ibu.blush = 0.55;
    propsVis.ibuEgg = true;
    propsVis.ibuSawi = true;

    // Brothers open eyes -> massive sparkle joy!
    bima.pos = [-0.08, 0, -0.06];
    bima.rotY = -0.35;
    bima.expr = t > 52.3 ? 'sparkle' : 'shock';
    bima.sparkle = t > 52.3;

    nadi.pos = [0.46, 0, -0.04];
    nadi.rotY = -0.45;
    nadi.expr = t > 52.3 ? 'sparkle' : 'shock';
    nadi.sparkle = t > 52.3;
    fx.push({ type: 'sparkles', who: 'ibu', t0: 51.90 });
  } else {
    // S19 SIGNATURE ECHO ENDING: Punch-in on Bima echoing S01 ("Misi... di-upgrade.")!
    const u = eo(seg(t, 56.10, 56.55));
    bima.pos = [-0.22, 0, 0.26];
    bima.rotY = 0.05;
    bima.torsoX = 0.06;
    bima.armRX = -1.28 * u; bima.armRY = -0.18; bima.armRZ = -0.22; // triumphant cool salute/thumbs-up!
    bima.armLX = -0.35; bima.armLZ = 0.22;
    bima.headZ = -0.05;
    bima.expr = t > 57.45 ? 'smug' : 'sparkle';
    bima.sparkle = t <= 57.45;

    // Nadi & Ibu happily celebrating in warm bokeh behind!
    nadi.pos = [0.48, 0, -0.24];
    nadi.rotY = -0.18;
    nadi.bob += Math.sin(t * 8) * 0.025;
    nadi.armLX = -1.55; nadi.armLZ = 0.35;
    nadi.armRX = -1.55; nadi.armRZ = -0.35;
    nadi.expr = 'sparkle';
    nadi.sparkle = true;

    ibu.pos = [-0.95, 0, -0.36];
    ibu.rotY = 0.36;
    ibu.armRX = -1.10; ibu.armRZ = -0.20;
    ibu.armLX = -1.05; ibu.armLZ = 0.22;
    ibu.expr = 'warm';
    propsVis.ibuEgg = true;
    propsVis.ibuSawi = true;

    fx.push({ type: 'sparkles', who: 'bima', t0: 56.20 });
  }

  // =========================================================================
  // CAMERA CHOREOGRAPHY (19 SHOTS, 6+ DISTINCT MOVES, SHALLOW MOBILE DoF)
  // Remember: aim lookAt.y around 1.18-1.26 so faces sit cleanly at y=28-54% above captions!
  // =========================================================================
  let camPos = [0, 1.38, 2.2];
  let camLook = [0, 1.22, 0];
  let focus = 2.0;
  let aper = 7.5;
  let shake = 0;

  if (t < 3.35) {
    // S01: Tight Hook Close-Up Bima with tense micro push-in
    const u = seg(t, 0, 3.35);
    camPos = [-0.18, 1.36, lerp(1.92, 1.66, ss(u))];
    camLook = [-0.24, 1.22, 0.18];
    focus = lerp(1.74, 1.48, ss(u));
    aper = 8.2;
    shake = t > 2.48 && t < 2.85 ? 0.012 : 0.002;
  } else if (t < 6.45) {
    // S02: Medium Two-Shot Pull-Back reveal
    const u = eo(seg(t, 3.35, 5.20));
    camPos = [0.02, 1.38, lerp(2.65, 3.12, u)];
    camLook = [0.02, 1.18, 0.05];
    focus = lerp(2.60, 3.06, u);
    aper = 5.5;
  } else if (t < 9.30) {
    // S03: Crisp Close-Up Bima Shushing
    const u = eo(seg(t, 6.45, 6.72));
    camPos = [-0.26, 1.36, lerp(2.10, 1.72, u)];
    camLook = [-0.32, 1.22, 0.14];
    focus = lerp(1.95, 1.58, u);
    aper = 8.5;
  } else if (t < 12.65) {
    // S04: Medium Close Pan to Nadi + Opening Fridge
    const u = ss(seg(t, 9.30, 10.20));
    camPos = [lerp(0.85, 1.12, u), 1.32, 1.98];
    camLook = [lerp(1.45, 1.34, u), 1.16, -0.28];
    focus = 2.26;
    aper = 6.8;
  } else if (t < 16.65) {
    // S05: NATIVE MOVE #1 — PANIC ZOOM-IN Bima (0.22s snappy ease-out -> tense hold!)
    const u = eo(seg(t, 12.65, 12.88));
    camPos = [-0.22, 1.36, lerp(2.28, 1.52, u)];
    camLook = [-0.30, 1.22, 0.22];
    focus = lerp(2.06, 1.30, u);
    aper = 9.5; // deep smooth background bokeh!
    shake = t < 13.30 ? 0.015 * (1 - seg(t, 12.65, 13.30)) : 0;
  } else if (t < 19.25) {
    // S06: Counter Track onto Nadi tearing wrapper
    const u = ss(seg(t, 16.65, 18.60));
    camPos = [lerp(0.55, 0.36, u), 1.34, 1.72];
    camLook = [0.40, 1.16, -0.22];
    focus = 1.94;
    aper = 7.6;
    shake = t >= 18.85 ? 0.028 * (1 - seg(t, 18.85, 19.22)) : 0;
  } else if (t < 22.15) {
    // S07: Whip Close-Up Bima Panic Shout!
    const u = eo(seg(t, 19.25, 19.45));
    camPos = [-0.24, 1.36, lerp(1.98, 1.56, u)];
    camLook = [-0.32, 1.23, 0.16];
    focus = lerp(1.82, 1.40, u);
    aper = 9.0;
    shake = t < 20.10 ? 0.022 : 0.008;
  } else if (t < 24.85) {
    // S08: Medium Close Nadi Pouting
    camPos = [0.34, 1.30, 1.66];
    camLook = [0.40, 1.14, -0.14];
    focus = 1.80;
    aper = 8.0;
  } else if (t < 28.15) {
    // S09: Warm Medium Two-Shot at Stove (pot + rising steam in frame!)
    const u = ss(seg(t, 24.85, 28.15));
    camPos = [0.06, 1.40, lerp(2.96, 2.74, u)];
    camLook = [0.05, 1.18, -0.26];
    focus = lerp(3.05, 2.86, u);
    aper = 5.4;
  } else if (t < 30.52) {
    // S10: Medium Close Nadi + Counter Edge Pot Lid
    const u = ss(seg(t, 28.15, 30.20));
    camPos = [0.50, lerp(1.36, 1.24, u), 1.76];
    camLook = [lerp(0.46, 0.56, u), lerp(1.14, 1.02, u), -0.35];
    focus = 2.02;
    aper = 7.0;
  } else if (t < 31.78) {
    // S11: Disaster Whip-Tilt following colliding reach & tumbling lid!
    const u = eo(seg(t, 31.05, 31.75));
    camPos = [0.42, lerp(1.34, 1.05, u), 2.15];
    camLook = [lerp(0.48, 0.65, u), lerp(1.12, 0.52, u), -0.35];
    focus = 2.45;
    aper = 5.2;
    shake = 0.020;
  } else if (t < 32.98) {
    // S12: PRANG!! Impact + SILENT BEAT #1 Extreme Tight Two-Shot Freeze!
    const impact = t < 32.22 ? (1 - seg(t, 31.78, 32.22)) : 0;
    camPos = [0.02, 1.34, 2.04 - impact * 0.14];
    camLook = [0.02, 1.20, 0.14];
    focus = 1.90;
    aper = 8.6;
    shake = impact * 0.045;
  } else if (t < 35.42) {
    // S13: CETEK!! Wide Bright Kitchen Pull-Back Reveal!
    const u = eo(seg(t, 32.98, 33.48));
    camPos = [0.02, 1.44, lerp(2.55, 3.45, u)];
    camLook = [-0.08, 1.12, -0.18];
    focus = lerp(2.60, 3.55, u);
    aper = 4.2;
    shake = t < 33.18 ? 0.022 : 0;
  } else if (t < 39.32) {
    // S14: NATIVE MOVE #2 — SPEAKER-TAG FLIP! 0.35s on brothers' head-snap -> whip-pan low-angle to IBU!
    if (t < 35.85) {
      camPos = [0.02, 1.38, 2.80];
      camLook = [0.02, 1.20, 0.05];
      focus = 2.75;
      aper = 6.0;
      shake = 0.018;
    } else {
      const u = eo(seg(t, 35.85, 36.18));
      // Authoritative slight low-angle on Ibu in doorway!
      camPos = [lerp(-0.45, -1.20, u), lerp(1.32, 1.18, u), lerp(2.10, 0.78, u)];
      camLook = [lerp(-1.10, -1.72, u), 1.22, -0.92];
      focus = 1.78;
      aper = 7.8;
    }
  } else if (t < 43.40) {
    // S15: Slight High-Angle Bima Guilty Stammer (makes him feel small!)
    camPos = [-0.52, 1.66, 1.72];
    camLook = [-0.28, 1.20, 0.02];
    focus = 1.76;
    aper = 8.4;
  } else if (t < 46.95) {
    // S16: Medium Close Nadi Panicking & Blurt!
    const punch = t > 46.22 ? eo(seg(t, 46.22, 46.42)) * 0.24 : 0;
    camPos = [0.22, 1.38, 1.74 - punch];
    camLook = [0.36, 1.18, 0.06];
    focus = 1.68 - punch;
    aper = 8.4;
    shake = t > 46.22 && t < 46.60 ? 0.016 : 0;
  } else if (t < 51.75) {
    // S17: Ibu stepping into light -> quick Silent Beat #2 cut to brothers bracing at 50.05-51.35!
    if (t >= 50.05 && t < 51.35) {
      // Silent Beat #2: brothers squeezing eyes shut bracing for lecture!
      const u = seg(t, 50.05, 51.35);
      camPos = [0.14, 1.38, lerp(2.55, 2.38, u)];
      camLook = [0.14, 1.16, 0.06];
      focus = lerp(2.49, 2.32, u);
      aper = 7.2;
    } else {
      const u = ss(seg(t, 47.0, 49.5));
      camPos = [lerp(-0.48, -0.42, u), 1.32, lerp(1.75, 1.66, u)];
      camLook = [ibu.pos[0], 1.22, ibu.pos[2]];
      focus = Math.hypot(camPos[0] - ibu.pos[0], camPos[2] - ibu.pos[2]);
      aper = 8.2;
    }
  } else if (t < 56.10) {
    // S18: WARM TWIST! Medium close-up Ibu smiling warmly & raising EGG + SAWI!
    const u = ss(seg(t, 51.75, 55.60));
    camPos = [-0.52, 1.34, lerp(1.94, 1.76, u)];
    camLook = [-0.74, 1.20, 0.12];
    focus = Math.hypot(camPos[0] - (-0.74), camPos[2] - 0.12);
    aper = 8.2;
  } else {
    // S19: SIGNATURE ECHO ENDING! Snappy punch-in echoing S01 onto Bima's triumphant smirk!
    const u = eo(seg(t, 56.10, 56.42));
    camPos = [-0.14, 1.36, lerp(2.26, 1.66, u)];
    camLook = [-0.22, 1.22, 0.26];
    focus = lerp(2.00, 1.40, u);
    aper = 8.6;
  }

  // Deterministic micro camera shake (zero Math.random!)
  if (shake > 0) {
    camPos[0] += Math.sin(t * 73.1) * shake;
    camPos[1] += Math.cos(t * 89.7) * shake * 0.8;
  }

  return {
    bima,
    nadi,
    ibu,
    propsVis,
    kitchen: { fridgeOpen, stoveOn, steam, lid, lightsOn },
    camera: { pos: camPos, look: camLook, focus, aper },
    grade: {
      nightMix: 1.0 - lightsOn,
      vigAmt: lerp(0.32, 0.16, lightsOn),
      flash,
      sat: lerp(1.02, 1.07, lightsOn),
    },
    caption: cap,
    fx,
  };
}
