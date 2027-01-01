#!/usr/bin/env python3
"""All sounds, made from sums and noise. python sounds.py -> game/data/snd/*.wav (16 bit, 22 kHz)"""
import numpy as np, wave
from pathlib import Path
from scipy.signal import butter, lfilter, fftconvolve
SR = 22050; OUT = Path(__file__).resolve().parent.parent / 'game/data/snd'; R = np.random.default_rng(7); T = lambda s: np.arange(int(s * SR)) / SR
def bp(x, lo, hi, o=2): b, a = butter(o, [lo / SR * 2, min(hi / SR * 2, .99)], 'band'); return lfilter(b, a, x)
def lp(x, f, o=2): b, a = butter(o, f / SR * 2); return lfilter(b, a, x)
def save(n, x, loop=False, peak=.8):
    if loop: k = int(.08 * SR); w = np.linspace(0, 1, k); x = x.copy(); x[:k] = x[:k] * w ** .5 + x[-k:] * (1 - w) ** .5; x = x[:-k]
    x = np.tanh(x / np.abs(x).max() * 1.3) / np.tanh(1.3) * peak
    with wave.open(str(OUT / (n + '.wav')), 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x * 32767).astype('<i2').tobytes())
def engine(rate, res, rough, dur=2., body=.5):
    """a string of firing pulses through the pipe's own tones; the loop holds a whole number of firings"""
    n = int(dur * rate); N = int(dur * SR); x = np.zeros(N)
    for i in range(n): p = int((i + R.normal(0, rough * .02)) * N / n) % N; x[p] += 1 + R.normal(0, rough) + (.35 if i % 2 else 0)
    t = T(.12); h = sum(a * np.exp(-t * d) * np.sin(2 * np.pi * f * t) for f, a, d in res) + body * np.exp(-t * 90) * R.normal(0, .5, len(t)); X = np.fft.rfft(x) * np.fft.rfft(h, N); y = np.fft.irfft(X, N); return y / np.abs(y).max() + .05 * bp(R.normal(0, 1, N), 800, 4000)
def raw(n, x, peak=.8): save(n, x, False, peak)
raw('auto', engine(26, [(95, 1, 30), (210, .8, 45), (460, .5, 60), (980, .25, 90)], .16)); raw('bike', engine(30, [(80, 1, 28), (170, .7, 40), (340, .4, 60)], .08)); raw('scooter', engine(34, [(140, 1, 50), (300, .6, 70), (700, .3, 90)], .05, body=.3)); raw('car', engine(54, [(70, 1, 20), (130, .6, 30), (260, .25, 50)], .04, body=.25))
t = T(.55); env = np.minimum(1, t * 60) * np.minimum(1, (t[-1] - t) * 30); saw = lambda f, t: 2 * ((f * t) % 1) - 1
raw('horn', bp(saw(412, t) + .9 * saw(518, t), 350, 3800) * env, .7); raw('horn2', bp(saw(335, t) + .6 * np.sin(2 * np.pi * 335 * t), 300, 2600) * env, .6); t2 = T(.42); raw('bulb', bp(saw(240 + 60 * np.exp(-t2 * 9), t2), 250, 1900) * np.exp(-t2 * 6) * np.minimum(1, t2 * 90), .7)
def bird(t0, f, n, d, N): # a few chirps
    x = np.zeros(N)
    for i in range(n): a = int((t0 + i * d) * SR); u = T(.07 + .03 * R.random()); g = f * (1 + .25 * np.sin(u * 60 + R.random())); s = np.sin(2 * np.pi * np.cumsum(g) / SR) * np.sin(np.pi * u / u[-1]) ** 2; x[a:a + len(s)] += s[:max(0, N - a)]
    return x
N = int(14 * SR); hum = lp(R.normal(0, 1, N), 260) * 2.2; day = hum * (1 + .5 * np.sin(2 * np.pi * T(14) / 14)); 
for _ in range(11): day += bird(R.uniform(0, 12.5), R.choice([2600, 3400, 4200]), R.integers(2, 6), R.uniform(.09, .2), N) * R.uniform(.05, .22)
for a in (3.1, 3.5, 9.2): u = T(.28); k = int(a * SR); day[k:k + len(u)] += bp(saw(520 - 130 * u, u), 700, 2200) * np.sin(np.pi * u / u[-1]) * .5   # a crow
save('day', day, True, .5)
ti = T(14); night = lp(R.normal(0, 1, N), 200) * 1.2 + .12 * np.sin(2 * np.pi * 4300 * ti) * (np.sin(2 * np.pi * 17 * ti) > .2) * (np.sin(2 * np.pi * .55 * ti) > -.2) + .07 * np.sin(2 * np.pi * 3600 * ti) * (np.sin(2 * np.pi * 23 * ti) > .1) * (np.sin(2 * np.pi * .31 * ti + 1) > 0); save('night', night, True, .4)
n = int(8 * SR); rain = bp(R.normal(0, 1, n), 500, 7000) * .7 + lp(R.normal(0, 1, n), 400); [rain.__setitem__(slice(p, p + 60), rain[p:p + 60] + R.uniform(1, 4) * np.exp(-np.arange(60) / 9) * np.sin(np.arange(60) * R.uniform(.4, 1.2))) for p in R.integers(0, n - 80, 1600)]; save('rain', rain, True, .5)
t = T(.5); raw('coin', (np.sin(2 * np.pi * 1318 * t) * np.exp(-t * 12) + np.where(t > .08, np.sin(2 * np.pi * 1976 * t) * np.exp(-(t - .08) * 9), 0)), .5); t = T(.05); raw('tap', np.sin(2 * np.pi * 700 * t) * np.exp(-t * 90), .35)
t = T(3.); raw('bell', sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in ((880, 1, 1.6), (1770, .6, 2.4), (2420, .5, 3.2), (3550, .3, 5))), .5); t = T(.35); raw('crash', (bp(R.normal(0, 1, len(t)), 200, 3000) + .8 * np.sin(2 * np.pi * 90 * t)) * np.exp(-t * 14), .8); raw('skid', bp(R.normal(0, 1, SR * 2), 900, 2200) * (1 + .3 * np.sin(2 * np.pi * 31 * T(2))), .5); t = T(.12); raw('step', bp(R.normal(0, 1, len(t)), 200, 1800) * np.exp(-t * 45), .4)
n = int(4 * SR); raw('wind', lp(R.normal(0, 1, n), 500, 1), .5)
print(sorted(p.name for p in OUT.glob('*.wav')))
