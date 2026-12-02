#!/usr/bin/env python3
"""
Deterministic tactile audio & restrained ambient bed generator for Screeny Demo (24.0s @ 30fps, 48kHz stereo).
Produces:
 - Subtle warm Rhodes-like ambient chord bed (low volume, editorial calm)
 - 2-stage mechanical Leica shutter clicks synced to exact shutter frames
 - Crisp tactile UI micro-taps synced to cursor clicks
 - Soft low-pass air swooshes synced to directional Whip cuts
"""

import math
import random
import struct
import wave
from pathlib import Path

SR = 48000
DURATION = 24.0
FPS = 30.0
N = int(SR * DURATION)

buf_l = [0.0] * N
buf_r = [0.0] * N


def add_sample(idx: int, l: float, r: float):
    if 0 <= idx < N:
        buf_l[idx] += l
        buf_r[idx] += r


def add_ambient_bed():
    # Warm editorial progression: Cmaj9 -> Fmaj7 -> Am9 -> G6 (each 6s)
    chords = [
        [261.63, 329.63, 392.00, 493.88, 587.33],  # Cmaj9
        [174.61, 261.63, 329.63, 440.00, 523.25],  # Fmaj7
        [220.00, 261.63, 329.63, 392.00, 493.88],  # Am9
        [196.00, 293.66, 329.63, 392.00, 493.88],  # G6
    ]
    for c_idx, freqs in enumerate(chords):
        t0 = c_idx * 6.0
        t1 = min(DURATION, t0 + 6.4)
        i0 = int(t0 * SR)
        i1 = int(t1 * SR)
        for i in range(i0, i1):
            local_t = (i - i0) / SR
            # Soft attack & release envelope
            att = min(1.0, local_t / 0.85)
            rel = min(1.0, max(0.0, (t1 - t0 - local_t) / 1.1))
            # Master fade in/out at film boundaries
            t_glob = i / SR
            m_in = min(1.0, t_glob / 0.6)
            m_out = min(1.0, max(0.0, (DURATION - t_glob) / 1.4))
            env = att * rel * m_in * m_out * 0.042

            val_l = 0.0
            val_r = 0.0
            for k, f in enumerate(freqs):
                # Soft warm sine + tiny 2nd harmonic
                w = 2.0 * math.pi * f * t_glob
                tone = math.sin(w) + 0.14 * math.sin(2.0 * w) * math.exp(-local_t * 0.5)
                pan = (k / (len(freqs) - 1)) * 0.6 - 0.3
                val_l += tone * (0.5 - pan * 0.5)
                val_r += tone * (0.5 + pan * 0.5)
            add_sample(i, val_l * env, val_r * env)


def add_shutter_click(frame: float, gain: float = 0.42):
    """Crisp 2-stage mechanical leaf-shutter click (pre-click + crisp snap + metallic body)."""
    rng = random.Random(int(frame * 100))
    t0 = frame / FPS

    def burst(offset_s: float, dur_s: float, tone_hz: float, amp: float):
        start = int((t0 + offset_s) * SR)
        length = int(dur_s * SR)
        lp = 0.0
        for j in range(length):
            t = j / SR
            env = math.exp(-t / (dur_s * 0.22))
            noise = rng.uniform(-1.0, 1.0)
            lp = lp * 0.55 + noise * 0.45
            click_body = math.sin(2 * math.pi * tone_hz * t) * 0.55 + lp * 0.75
            s = click_body * env * amp * gain
            add_sample(start + j, s, s * 0.96)

    # Pre-latch tick + main curtain snap
    burst(0.0, 0.018, 1680.0, 0.55)
    burst(0.026, 0.036, 940.0, 0.95)
    burst(0.030, 0.055, 420.0, 0.45)


def add_ui_tap(frame: float, pitch: float = 1150.0, gain: float = 0.24):
    """Subtle rounded tactile UI tap (Apple/Family style)."""
    t0 = frame / FPS
    start = int(t0 * SR)
    length = int(0.032 * SR)
    for j in range(length):
        t = j / SR
        env = math.exp(-t / 0.0055)
        f = pitch * (1.0 - t * 9.0)
        s = (math.sin(2 * math.pi * max(200.0, f) * t) + 0.35 * math.sin(2 * math.pi * max(300.0, f * 1.5) * t)) * env * gain
        add_sample(start + j, s, s)


def add_confirm_chime(frame: float, gain: float = 0.14):
    """Two-note gentle ascending confirmation chime (Copy -> Copied)."""
    t0 = frame / FPS
    for idx, (off, freq) in enumerate([(0.0, 659.25), (0.065, 987.77)]):
        start = int((t0 + off) * SR)
        length = int(0.28 * SR)
        for j in range(length):
            t = j / SR
            env = min(1.0, t / 0.006) * math.exp(-t / 0.085)
            s = math.sin(2 * math.pi * freq * t) * env * gain
            pan = -0.15 if idx == 0 else 0.15
            add_sample(start + j, s * (1 - pan), s * (1 + pan))


def add_whip_air(frame: float, dur_frames: float = 12.0, gain: float = 0.14):
    """Soft filtered air movement for Whip cut transitions."""
    rng = random.Random(int(frame * 17))
    t0 = frame / FPS
    dur_s = dur_frames / FPS
    start = int(t0 * SR)
    length = int(dur_s * SR)
    lp1 = 0.0
    lp2 = 0.0
    for j in range(length):
        p = j / max(1, length - 1)
        env = (math.sin(p * math.pi) ** 1.8) * gain
        n = rng.uniform(-1.0, 1.0)
        cutoff = 0.06 + 0.18 * math.sin(p * math.pi)
        lp1 += cutoff * (n - lp1)
        lp2 += cutoff * (lp1 - lp2)
        add_sample(start + j, lp2 * env, lp2 * env)


def main():
    add_ambient_bed()

    # Shot 1: Pocket Camera shutter snap (frame 28)
    add_shutter_click(28, gain=0.45)

    # Cut 1 -> 2 Whip (frame 102)
    add_whip_air(102, 12, gain=0.14)

    # Shot 2: Click "Full page" (frame 152) + slice ticks + stitch confirm
    add_ui_tap(152, pitch=1180, gain=0.25)
    add_ui_tap(188, pitch=920, gain=0.11)
    add_ui_tap(216, pitch=980, gain=0.11)
    add_confirm_chime(242, gain=0.13)

    # Cut 2 -> 3 Whip (frame 270)
    add_whip_air(270, 12, gain=0.14)

    # Shot 3: Click "Copy PNG" (frame 356) -> Copied toast chime
    add_ui_tap(356, pitch=1220, gain=0.24)
    add_confirm_chime(362, gain=0.15)

    # Cut 3 -> 4 Whip (frame 420)
    add_whip_air(420, 12, gain=0.14)

    # Shot 4: Flow Board layout switches (Flow Strip @ 488, Fanned Cover @ 544)
    add_ui_tap(488, pitch=1100, gain=0.22)
    add_ui_tap(544, pitch=1260, gain=0.24)

    # Shot 5: Closing gentle shutter settle (frame 630)
    add_shutter_click(630, gain=0.30)

    # Soft limiter & 16-bit PCM WAV export
    out_path = Path(__file__).resolve().parent.parent / 'public' / 'audio' / 'screeny-sfx.wav'
    out_path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out_path), 'wb') as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        raw = bytearray(N * 4)
        for i in range(N):
            l = math.tanh(buf_l[i] * 1.15) * 0.88
            r = math.tanh(buf_r[i] * 1.15) * 0.88
            struct.pack_into('<hh', raw, i * 4, int(l * 32767), int(r * 32767))
        wf.writeframes(raw)
    print(f'Wrote {out_path} ({DURATION}s stereo 48kHz)')


if __name__ == '__main__':
    main()
