"""Audio engine for 'Misi Senyap: Masak Tengah Malam'
Combines user-supplied voice recording + 116 BPM sneak pizzicato/marimba score + Indonesian kitchen foley.
Reads event timestamps directly from events.json exported by core/render/events.mjs.
"""
import json
import os
import sys
import wave
import numpy as np
from scipy.signal import resample_poly, sosfilt, butter

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get("LIB", os.path.expanduser("~/lemo-opuscar"))
sys.path.insert(0, os.path.join(LIB, "core", "audio"))
import sfx  # noqa: E402

SR = sfx.SR  # 48000 Hz
RNG = np.random.default_rng(42)

LEAD_IN = 0.30
SPLIT_RAW = 31.70
GAP_ADD = 0.80


def load_voice_warped(dur):
    """Load 24kHz mono WAV, resample to 48kHz, apply +0.30s lead-in and +0.80s silent beat at raw 31.70s."""
    wav_path = os.path.join(HERE, "audio", "voice_raw.wav")
    with wave.open(wav_path, "rb") as w:
        sr_in = w.getframerate()
        nch = w.getnchannels()
        nf = w.getnframes()
        raw = np.frombuffer(w.readframes(nf), dtype=np.int16).astype(np.float32) / 32768.0
    if nch > 1:
        raw = raw.reshape(-1, nch).mean(axis=1)

    if sr_in != SR:
        g = np.gcd(SR, sr_in)
        raw = resample_poly(raw, SR // g, sr_in // g).astype(np.float32)

    # Clean high-pass at 80Hz to remove rumble + gentle vocal compression
    raw = sfx.hp(raw, 80, o=2)
    raw = sfx.compress(raw, thr=0.22, ratio=3.0, att=0.004, rel=0.075)
    raw = sfx.norm(raw, 0.86)

    n_total = int(round(dur * SR))
    out = np.zeros(n_total, dtype=np.float32)
    i_split = int(round(SPLIT_RAW * SR))
    fade = int(0.008 * SR)

    part1 = raw[:i_split].copy()
    part2 = raw[i_split:].copy()
    if len(part1) > fade:
        part1[-fade:] *= np.linspace(1.0, 0.0, fade)
    if len(part2) > fade:
        part2[:fade] *= np.linspace(0.0, 1.0, fade)

    s1 = int(round(LEAD_IN * SR))
    e1 = min(n_total, s1 + len(part1))
    out[s1:e1] += part1[:e1 - s1]

    s2 = int(round((LEAD_IN + SPLIT_RAW + GAP_ADD) * SR))
    e2 = min(n_total, s2 + len(part2))
    if s2 < n_total:
        out[s2:e2] += part2[:e2 - s2]

    return out


# ---------------- PROCEDURAL KITCHEN & COMIC FOLEY ----------------

def sfx_fridge_creak():
    """Squeaky midnight refrigerator door hinge (NGIIIIK!)."""
    d = 0.62
    tt = sfx.t_(d)
    f0 = 320 + 210 * np.sin(np.pi * tt / d) + 35 * np.sin(2 * np.pi * 14 * tt)
    phase = 2 * np.pi * np.cumsum(f0) / SR
    # Harmonic stick-slip resonance
    sig = (0.55 * np.sin(phase) + 0.35 * np.sin(2 * phase) + 0.25 * np.sin(3 * phase) + 0.15 * np.sin(5 * phase))
    chatter = 0.65 + 0.35 * np.abs(np.sin(2 * np.pi * 24 * tt))
    env = np.sin(np.pi * tt / d) ** 0.7
    out = sfx.bp(sig * chatter, 300, 3400) * env
    # Soft rubber seal pull at start
    seal = sfx.bp(sfx.noise(0.14), 500, 1800) * sfx.env_exp(0.14, 0.03) * 0.45
    out[:len(seal)] += seal
    return sfx.norm(out)


def sfx_wrapper_tear():
    """Loud, painfully crisp plastic noodle wrapper rip (KRESS!!)."""
    d = 0.44
    tt = sfx.t_(d)
    n = sfx.noise(d)
    # Multi-burst crackling high-frequency plastic rip
    env = np.zeros_like(tt)
    for t0, w, amp in [(0.02, 0.05, 0.7), (0.09, 0.08, 1.0), (0.18, 0.09, 0.95), (0.28, 0.07, 0.65)]:
        env += amp * np.exp(-0.5 * ((tt - t0) / w) ** 2)
    crisp = sfx.bp(n, 2400, 9500, o=3) * env
    crackle = sfx.hp(n, 4500) * (RNG.random(len(tt)) > 0.96) * env * 2.2
    mid = sfx.bp(n, 900, 2600) * env * 0.45
    return sfx.norm(crisp + crackle + mid)


def sfx_stove_ignite():
    """Indonesian gas stove piezo click-click-fush!"""
    d = 0.72
    out = np.zeros(int(d * SR))
    # Two sharp metallic piezo clicks
    for at in [0.02, 0.16]:
        c = sfx.click(1.35, 0.85)
        idx = int(at * SR)
        out[idx:idx + len(c)] += c[:len(out) - idx]
    # Soft gas ignition WHOOF-fush!
    wf_d = 0.48
    tt = sfx.t_(wf_d)
    whoof = (sfx.bp(sfx.noise(wf_d), 180, 1400) * np.exp(-tt / 0.11) +
             sfx.bp(sfx.noise(wf_d), 1400, 4200) * np.exp(-tt / 0.07) * 0.45)
    whoof *= np.minimum(1.0, tt / 0.015)
    idx = int(0.20 * SR)
    out[idx:idx + len(whoof)] += whoof[:len(out) - idx]
    return sfx.norm(out)


def sfx_lid_wobble():
    """Aluminum pot lid rattling nervously on ceramic counter edge."""
    d = 0.22
    tt = sfx.t_(d)
    modes = [(920, 0.5, 0.06), (1780, 0.7, 0.05), (2940, 0.45, 0.04), (4410, 0.3, 0.03)]
    x = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / tau) for f, a, tau in modes)
    x += sfx.bp(sfx.noise(d), 1200, 5000) * sfx.env_exp(d, 0.015) * 0.35
    return sfx.norm(x)


def sfx_lid_crash():
    """ICONIC PRANG!! Heavy aluminum pot lid slamming ceramic tile + 2 ringing bounces."""
    d = 0.92
    out = np.zeros(int(d * SR))

    def clang_hit(dur_h, amp, pitch=1.0):
        tt = sfx.t_(dur_h)
        # Inharmonic aluminum plate partials
        partials = [
            (415, 0.75, 0.22), (790, 0.95, 0.20), (1245, 1.00, 0.18),
            (1890, 0.80, 0.14), (2710, 0.65, 0.11), (3820, 0.45, 0.08),
            (5340, 0.30, 0.05),
        ]
        ring = sum(a * np.sin(2 * np.pi * f * pitch * tt + RNG.random() * 6.2) * np.exp(-tt / tau)
                   for f, a, tau in partials)
        # Sharp tile impact transient + low tile thump
        tr = sfx.bp(sfx.noise(dur_h), 1800, 9000) * np.exp(-tt / 0.014) * 1.1
        low = np.sin(2 * np.pi * 135 * tt * (1 - 0.35 * tt)) * np.exp(-tt / 0.045) * 0.75
        return sfx.norm(ring + tr + low) * amp

    # Main PRANG slam + bounce 1 + bounce 2 + tiny spin settle
    for at, dur_h, amp, p in [
        (0.00, 0.68, 1.00, 1.00),
        (0.21, 0.44, 0.56, 1.06),
        (0.36, 0.32, 0.32, 1.11),
        (0.47, 0.22, 0.18, 1.15),
    ]:
        h = clang_hit(dur_h, amp, p)
        idx = int(at * SR)
        out[idx:idx + len(h)] += h[:len(out) - idx]
    # Hard fade out by 0.58s so Silent Beat #1 (32.35-32.98s) hits razor-clean!
    d_cut = int(0.58 * SR)
    out = out[:d_cut]
    fade = int(0.10 * SR)
    out[-fade:] *= np.linspace(1.0, 0.0, fade)
    return sfx.norm(out)


def sfx_light_switch():
    """Crisp, loud Indonesian wall light toggle snap (CETEK!!)."""
    d = 0.14
    tt = sfx.t_(d)
    snap1 = sfx.hp(sfx.noise(d), 2200) * np.exp(-tt / 0.004) * 0.9
    snap2 = np.roll(sfx.bp(sfx.noise(d), 1400, 6200) * np.exp(-tt / 0.008), int(0.018 * SR))
    body = np.sin(2 * np.pi * 420 * tt) * np.exp(-tt / 0.016) * 0.7
    high = np.sin(2 * np.pi * 2650 * tt) * np.exp(-tt / 0.010) * 0.6
    return sfx.norm(snap1 + snap2 + body + high)


def sfx_clock_tick(hi=True):
    """Crisp wooden kitchen wall clock tick-tock."""
    d = 0.08
    tt = sfx.t_(d)
    f = 2250 if hi else 1780
    x = np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.008) + sfx.bp(sfx.noise(d), 1800, 5000) * np.exp(-tt / 0.004) * 0.5
    return sfx.norm(x)


def sfx_sweat_pop():
    """Bouncy cartoon water-drop bloop for sweat pop-in."""
    d = 0.15
    tt = sfx.t_(d)
    f = 420 * np.exp(tt * 8.5)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.045) * np.minimum(1.0, tt / 0.006)
    return sfx.norm(x)


def sfx_speaker_flip():
    """Dramatic comedic sting when coral IBU pill snaps on screen."""
    d = 0.45
    tt = sfx.t_(d)
    sub = np.sin(2 * np.pi * (88 * np.exp(-tt * 2.2)) * tt) * np.exp(-tt / 0.14)
    slap = sfx.bp(sfx.noise(d), 700, 3200) * np.exp(-tt / 0.025) * 0.6
    return sfx.norm(sub + slap)


def sfx_sparkle_chime():
    """Warm magical 4-note glockenspiel chime for Egg & Sawi twist / happy relief."""
    d = 0.95
    out = np.zeros(int(d * SR))
    notes = [1046.5, 1318.5, 1568.0, 2093.0]  # C6 E6 G6 C7
    for i, f in enumerate(notes):
        nd = 0.55
        tt = sfx.t_(nd)
        tone = (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt / 0.09)) * np.exp(-tt / 0.22)
        idx = int(i * 0.075 * SR)
        out[idx:idx + len(tone)] += tone[:len(out) - idx] * 0.6
    return sfx.norm(out)


# ---------------- ORIGINAL 116 BPM SNEAK PIZZICATO & MARIMBA SCORE ----------------

def midi_to_hz(m):
    return 440.0 * (2.0 ** ((m - 69) / 12.0))


def synth_pizz(midi, dur=0.28, vel=0.8):
    """Warm plucked cello/pizzicato string with rich 2nd & 3rd harmonics (phone-speaker friendly)."""
    f = midi_to_hz(midi)
    tt = sfx.t_(dur)
    sig = (
        0.55 * np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.14)
        + 0.48 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt / 0.10)
        + 0.26 * np.sin(2 * np.pi * 3 * f * tt) * np.exp(-tt / 0.065)
        + 0.12 * np.sin(2 * np.pi * 4 * f * tt) * np.exp(-tt / 0.04)
    )
    pluck = sfx.bp(sfx.noise(dur), max(200, f * 1.5), min(6000, f * 6)) * np.exp(-tt / 0.008) * 0.22
    env = np.minimum(1.0, tt / 0.004)
    return sfx.norm(sig + pluck) * vel * env


def synth_marimba(midi, dur=0.32, vel=0.75):
    """Woody warm marimba bar hit (fundamental + 4th harmonic overtone)."""
    f = midi_to_hz(midi)
    tt = sfx.t_(dur)
    sig = (
        0.80 * np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.12)
        + 0.26 * np.sin(2 * np.pi * 3.98 * f * tt) * np.exp(-tt / 0.025)
        + 0.10 * np.sin(2 * np.pi * 2.0 * f * tt) * np.exp(-tt / 0.06)
    )
    mallet = sfx.bp(sfx.noise(dur), 900, 3200) * np.exp(-tt / 0.005) * 0.18
    env = np.minimum(1.0, tt / 0.003)
    return sfx.norm(sig + mallet) * vel * env


def synth_woodblock(hi=True, vel=0.45):
    d = 0.07
    tt = sfx.t_(d)
    f = 920 if hi else 680
    x = (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(2 * np.pi * f * 1.48 * tt)) * np.exp(-tt / 0.015)
    return sfx.norm(x) * vel


def build_score(dur):
    """Build original 116 BPM sneak-pizzicato / marimba / warm-resolution stereo score with 2 real dead silences."""
    buf = np.zeros((int(round(dur * SR)), 2), dtype=np.float32)
    beat = 60.0 / 116.0  # 0.51724s

    # Section A: Midnight Stealth (0.25s - 24.45s) — D minor sneaky pizzicato walk + playful marimba replies
    bass_pat = [50, 53, 57, 55, 50, 53, 58, 57]  # D3 F3 A3 G3 D3 F3 Bb3 A3 (above MIDI 48!)
    mel_pat  = [None, 74, None, 72, 70, None, 69, 72]  # D5 C5 Bb4 A4 C5
    t = 0.28
    step = 0
    while t < 24.40:
        b_note = bass_pat[step % len(bass_pat)]
        sfx.add(buf, synth_pizz(b_note, 0.28, 0.65), t, gain=0.48, pan=-0.18)
        if step % 2 == 1:
            sfx.add(buf, synth_woodblock(step % 4 == 1, 0.35), t, gain=0.22, pan=0.28)
        m_note = mel_pat[step % len(mel_pat)]
        if m_note is not None:
            sfx.add(buf, synth_marimba(m_note, 0.30, 0.58), t + beat * 0.5, gain=0.34, pan=0.22)
        t += beat
        step += 1

    # Section B1: Warm Relief at Stove (24.75s - 29.70s) — brighter F major / D minor lift
    rel_bass = [53, 57, 60, 57, 55, 58, 62, 57]
    rel_mel  = [69, 72, 74, 72, 70, 74, 77, 76]
    t = 24.78
    step = 0
    while t < 29.70:
        sfx.add(buf, synth_pizz(rel_bass[step % len(rel_bass)], 0.30, 0.62), t, gain=0.44, pan=-0.15)
        sfx.add(buf, synth_marimba(rel_mel[step % len(rel_mel)], 0.32, 0.55), t, gain=0.34, pan=0.20)
        t += beat
        step += 1

    # Section B2: Lid Wobble Panic Escalation (29.75s - 31.72s) — accelerating staccato climb -> HARD CUT ON PRANG!
    t = 29.78
    climb = [64, 65, 67, 68, 70, 72, 74, 75, 77, 79]
    idx = 0
    while t < 31.70:
        dt = max(0.14, 0.28 - idx * 0.016)
        n = climb[min(idx, len(climb) - 1)]
        sfx.add(buf, synth_pizz(n - 12, 0.16, 0.78), t, gain=0.52, pan=-0.1)
        sfx.add(buf, synth_marimba(n, 0.16, 0.72), t, gain=0.44, pan=0.15)
        t += dt
        idx += 1

    # SILENT BEAT #1 (31.75s - 33.00s): ZERO MUSIC!

    # Section C: Caught Tension (33.50s - 50.00s) — very sparse quiet nervous pizzicato tiptoe
    nervous_times = [33.6, 36.2, 37.8, 39.6, 41.2, 42.8, 44.4, 46.0, 47.4, 48.8]
    nervous_notes = [50, 49, 50, 52, 50, 49, 50, 53, 52, 50]
    for nt, nn in zip(nervous_times, nervous_notes):
        sfx.add(buf, synth_pizz(nn, 0.34, 0.44), nt, gain=0.26, pan=-0.08)

    # SILENT BEAT #2 (50.00s - 51.80s): ZERO MUSIC!

    # Section D: Warm Cozy Egg & Sawi Twist Resolution (51.85s - 58.90s) — bright sunny F major marimba & pizz!
    cozy_chords = [
        (51.88, [53, 60, 65, 69]),
        (52.88, [55, 62, 67, 70]),
        (53.88, [57, 64, 69, 72]),
        (54.88, [58, 65, 70, 74]),
        (55.88, [60, 67, 72, 76]),
        (56.88, [53, 60, 65, 69, 77]),
    ]
    for ct, chord in cozy_chords:
        sfx.add(buf, synth_pizz(chord[0], 0.48, 0.65), ct, gain=0.45, pan=-0.16)
        for j, m in enumerate(chord[1:]):
            sfx.add(buf, synth_marimba(m, 0.52, 0.56), ct + j * 0.055, gain=0.32, pan=0.15 * (1 if j % 2 else -1))

    # Cheerful bouncy arpeggio tail up to the echo punchline
    arp = [(52.40, 72), (53.40, 74), (54.40, 76), (55.40, 77), (56.40, 79), (57.35, 81), (57.85, 84)]
    for at, an in arp:
        sfx.add(buf, synth_marimba(an, 0.36, 0.62), at, gain=0.35, pan=0.18)

    # Clean high-pass above 55Hz so score stays light & balanced
    buf[:, 0] = sfx.hp(buf[:, 0], 55, o=2)
    buf[:, 1] = sfx.hp(buf[:, 1], 55, o=2)
    return buf


def build_ambience(dur):
    """Quiet Indonesian midnight kitchen ambience (soft fridge hum + faint night crickets + pot simmer).
    Drops completely to ZERO during both Silent Beats (#1: 32.30-32.97s, #2: 50.15-51.42s).
    """
    n = int(round(dur * SR))
    tt = np.arange(n) / SR
    buf = np.zeros((n, 2), dtype=np.float32)

    # Gentle fridge hum (100Hz + 200Hz soft room tone)
    hum = (0.65 * np.sin(2 * np.pi * 100 * tt) + 0.35 * np.sin(2 * np.pi * 200 * tt)) * 0.012
    # Distant midnight crickets through window (before lights snap on at 32.98s)
    chirp = np.sin(2 * np.pi * 4350 * tt) * (np.maximum(0, np.sin(2 * np.pi * 2.8 * tt)) ** 8) * (np.sin(2 * np.pi * 28 * tt) > 0)
    crickets = chirp * np.where(tt < 32.25, 0.0055, 0.0)
    # Soft simmering water hiss after stove ignites at 24.75s
    simmer = sfx.bp(sfx.noise(dur), 1600, 5200) * np.clip((tt - 24.75) / 1.2, 0.0, 1.0) * 0.014

    mono = (hum + crickets + simmer).astype(np.float32)
    # Carve two true dead silences (with 35ms smooth ramps so zero clicks)
    mask = np.ones(n, dtype=np.float32)
    for a, b in [(32.28, 32.97), (50.12, 51.40)]:
        ia, ib = int(a * SR), int(b * SR)
        r = int(0.035 * SR)
        mask[max(0, ia - r):ia] = np.linspace(1.0, 0.0, ia - max(0, ia - r))
        mask[ia:ib] = 0.0
        mask[ib:min(n, ib + r)] = np.linspace(0.0, 1.0, min(n, ib + r) - ib)

    mono *= mask
    buf[:, 0] = mono
    buf[:, 1] = mono * 0.96
    return buf


def build_foley(dur, events):
    """Synthesize frame-locked foley driven directly from window.EV in events.json."""
    buf = np.zeros((int(round(dur * SR)), 2), dtype=np.float32)
    tick_hi = True
    for ev in events:
        t = float(ev["t"])
        kind = ev["type"]
        g = float(ev.get("gain", 0.7))
        if kind == "whoosh":
            sfx.add(buf, sfx.whoosh(0.24, 0.75), t, gain=0.38 * g, pan=0.0)
        elif kind == "whoosh_soft":
            sfx.add(buf, sfx.whoosh(0.28, 0.55), t, gain=0.26 * g, pan=0.0)
        elif kind == "footstep":
            sfx.add(buf, sfx.thump(0.55, 95), t, gain=0.22 * g, pan=-0.12)
        elif kind == "sweat_pop":
            sfx.add(buf, sfx_sweat_pop(), t, gain=0.38 * g, pan=0.18)
        elif kind == "fridge_creak":
            sfx.add(buf, sfx_fridge_creak(), t, gain=0.52 * g, pan=0.28)
        elif kind == "wrapper_tear":
            sfx.add(buf, sfx_wrapper_tear(), t, gain=0.92 * g, pan=0.12)
        elif kind == "stove_ignite":
            sfx.add(buf, sfx_stove_ignite(), t, gain=0.62 * g, pan=-0.05)
        elif kind == "lid_wobble":
            sfx.add(buf, sfx_lid_wobble(), t, gain=0.48 * g, pan=0.20)
        elif kind == "lid_crash":
            sfx.add(buf, sfx_lid_crash(), t, gain=1.08 * g, pan=0.10)
        elif kind == "light_switch":
            sfx.add(buf, sfx_light_switch(), t, gain=0.82 * g, pan=-0.25)
        elif kind == "bass_thud":
            sfx.add(buf, sfx.thump(0.85, 64), t, gain=0.56 * g, pan=0.0)
        elif kind == "speaker_flip":
            sfx.add(buf, sfx_speaker_flip(), t, gain=0.62 * g, pan=-0.20)
        elif kind == "clock_tick":
            sfx.add(buf, sfx_clock_tick(tick_hi), t, gain=0.36 * g, pan=0.25)
            tick_hi = not tick_hi
        elif kind == "sparkle_chime":
            sfx.add(buf, sfx_sparkle_chime(), t, gain=0.45 * g, pan=0.10)
        elif kind == "ding":
            sfx.add(buf, sfx.ding(0.85), t, gain=0.52 * g, pan=0.0)
    return buf


def main():
    ev_path = os.path.join(HERE, "events.json")
    with open(ev_path, "r", encoding="utf-8") as fp:
        meta = json.load(fp)
    dur = float(meta["dur"])
    events = meta.get("ev", [])

    voice = load_voice_warped(dur)
    music = build_score(dur)
    amb = build_ambience(dur)
    foley = build_foley(dur, events)

    # Dynamic sidechain ducking: tuck music -12 dB (gain ~0.26) whenever characters speak!
    win = int(0.08 * SR)
    abs_v = np.abs(voice)
    # Smooth speech detector envelope
    sos_env = butter(2, 6.0, "low", fs=SR, output="sos")
    v_env = np.clip(sosfilt(sos_env, abs_v) * 6.5, 0.0, 1.0)
    duck = (1.0 - 0.72 * v_env).astype(np.float32)

    mix = np.zeros((len(voice), 2), dtype=np.float32)
    # Center voice prominently (~10-12 dB over ducked bed)
    mix[:, 0] += voice * 0.96
    mix[:, 1] += voice * 0.96
    # Ducked original music bed
    mix[:, 0] += music[:, 0] * duck * 0.34
    mix[:, 1] += music[:, 1] * duck * 0.34
    # Kitchen ambience + sync foley
    mix += amb
    mix += foley * 0.78

    # Gentle look-ahead peak safety before mux.sh two-pass -14 LUFS loudnorm
    mix[:, 0] = sfx.limit(mix[:, 0], ceil=0.92)
    mix[:, 1] = sfx.limit(mix[:, 1], ceil=0.92)

    out_dir = os.path.join(HERE, "out")
    os.makedirs(out_dir, exist_ok=True)
    out_wav = os.path.join(out_dir, "mix.wav")
    pcm = np.clip(mix * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(out_wav, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print(f"Wrote {out_wav} ({dur:.2f}s, 48kHz stereo, {len(events)} foley cues)")


if __name__ == "__main__":
    main()
