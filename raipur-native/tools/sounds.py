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
# the town clock: a short tune of our own (flute over a small drum, folk-like five-note scale), then the bell
N = int(13 * SR); ch = np.zeros(N); beat = .36; tune = [(0, 1), (2, .5), (3, .5), (5, 1), (3, 1), (2, .5), (3, .5), (2, .5), (0, .5), (-2, 1), (0, 1), (5, 1), (7, .5), (5, .5), (3, 1), (2, .5), (0, .5), (2, 1), (-2, .5), (0, .5), (0, 2)]; at = .05
for st, ln in tune:
    u = T(ln * beat * 1.12); f = 587.3 * 2 ** (st / 12); ph = 2 * np.pi * np.cumsum(f * (1 + .006 * np.sin(2 * np.pi * 5.2 * u) * np.minimum(1, u * 4))) / SR; e_ = np.minimum(1, u * 28) * np.minimum(1, (u[-1] - u) * 18); k = int(at * SR); ch[k:k + len(u)] += (np.sin(ph) + .28 * np.sin(2 * ph) + .1 * np.sin(3 * ph) + .03 * R.normal(0, 1, len(u))) * e_ * .5; at += ln * beat
for i in range(int(at / (beat / 2))):
    hit = [1, 0, .5, .7, 0, .8, .5, .4][i % 8]
    if hit: u = T(.22); k = int(i * beat / 2 * SR) + 400; lo = i % 8 in (0, 5); ch[k:k + len(u)] += np.sin(2 * np.pi * ((95 if lo else 210) * u + 6 * np.exp(-u * 30))) * np.exp(-u * (14 if lo else 26)) * hit * .55
u = T(N / SR - at - .15); b_ = sum(a * np.sin(2 * np.pi * f * u) * np.exp(-u * d) for f, a, d in ((262, .8, .7), (523, 1, .9), (629, .5, 1.3), (785, .4, 1.6), (1046, .35, 2.2), (1410, .2, 3.2))); ch[-len(b_):] += b_ * .55
ch = ch + .22 * np.roll(ch, int(.19 * SR)) + .12 * np.roll(ch, int(.41 * SR)); raw('chime', ch, .7)
# railway: rolling over rail joints, a two-tone engine horn, the four notes before an announcement
n = int(3.2 * SR); tr_ = lp(R.normal(0, 1, n), 180) * 2.6 + bp(R.normal(0, 1, n), 300, 1600) * .25
for a_ in (0, .17, .8, .97, 1.6, 1.77, 2.4, 2.57): u = T(.16); k = int(a_ * SR); tr_[k:k + len(u)] += (np.sin(2 * np.pi * 74 * u) * np.exp(-u * 26) + .35 * bp(R.normal(0, 1, len(u)), 500, 2600) * np.exp(-u * 40)) * 2.2
raw('train', tr_, .7); t = T(2.6); env = np.minimum(1, t * 9) * np.minimum(1, (t[-1] - t) * 5); raw('trainhorn', (lp(saw(311, t) + .8 * saw(370, t) + .5 * saw(466, t), 1900) + .1 * bp(R.normal(0, 1, len(t)), 800, 3000)) * env, .65)
N = int(3.4 * SR); dd = np.zeros(N)
for i_, f_ in enumerate((784, 659, 587, 440)): u = T(1.5); k = int(i_ * .5 * SR); dd[k:k + len(u)] += (np.sin(2 * np.pi * f_ * u) + .35 * np.sin(4 * np.pi * f_ * u) + .12 * np.sin(6 * np.pi * f_ * u)) * np.exp(-u * 2.6) * np.minimum(1, u * 200)
raw('dingdong', dd + .25 * np.roll(dd, int(.21 * SR)), .55)
x_ = engine(74, [(148, 1, 26), (296, .8, 38), (592, .4, 60), (900, .2, 90)], .05); raw('plane', x_ + .10 * bp(R.normal(0, 1, len(x_)), 250, 1800), .7)      # a small aeroplane
# the garden: a big cat, a peacock, the whistle of the toy train
t = T(2.6); f_ = 62 + 46 * np.exp(-((t - .7) / .55) ** 2) + 5 * np.sin(2 * np.pi * 23 * t); g_ = saw(1, np.cumsum(f_) / SR) * (1 + .7 * np.sin(2 * np.pi * np.cumsum(25 + 6 * np.sin(2 * np.pi * 1.3 * t)) / SR)) + .7 * R.normal(0, 1, len(t)); e_ = np.minimum(1, t * 5) * np.exp(-np.maximum(0, t - .9) * 1.9); raw('roar', (bp(g_, 90, 520) * 1.6 + .7 * bp(g_, 520, 1500)) * e_, .75)
N = int(3.2 * SR); m_ = np.zeros(N)
for a_, d_ in ((.05, .62), (.95, .62), (1.85, .9)): u = T(d_); x_ = u / d_; f_ = 620 + 520 * np.sin(np.pi * np.minimum(1, x_ * 1.25)) ** .8 - 160 * x_; y = saw(1, np.cumsum(f_) / SR) * np.minimum(1, u * 25) * np.minimum(1, (d_ - u) * 9); k = int(a_ * SR); m_[k:k + len(u)] += bp(y, 700, 4200)
raw('mor', m_ + .25 * np.roll(m_, int(.16 * SR)), .55)
t = T(1.5); e_ = np.minimum(1, t * 14) * np.minimum(1, (t[-1] - t) * 7); w_ = sum(np.sin(2 * np.pi * f * (t + .0006 * np.sin(2 * np.pi * 6 * t))) for f in (698, 880, 1046)) / 3; raw('whistle', (w_ + .3 * bp(R.normal(0, 1, len(t)), 900, 4000)) * e_ * ((t < .45) | (t > .6)), .5)
t = T(.16); raw('crack', (bp(R.normal(0, 1, len(t)), 700, 4200) * np.exp(-t * 90) + .8 * np.sin(2 * np.pi * 620 * t) * np.exp(-t * 55) + .5 * np.sin(2 * np.pi * 1240 * t) * np.exp(-t * 80)), .8)      # bat on ball
t = T(3.2); cheer = sum(bp(R.normal(0, 1, len(t)), f, f * 1.5) * (.6 + .4 * np.sin(2 * np.pi * (2.1 + .7 * k) * t + k)) for k, f in enumerate((420, 640, 900, 1300))); claps = np.zeros(len(t)); [claps.__setitem__(slice(p_, p_ + 300), claps[p_:p_ + 300] + R.uniform(.3, 1) * R.normal(0, 1, 300) * np.exp(-np.arange(300) / 45)) for p_ in R.integers(0, len(t) - 300, 420)]; raw('cheer', (cheer + 1.1 * bp(claps, 900, 5000)) * np.minimum(1, t * 3.5) * np.minimum(1, (t[-1] - t) * .9), .5)
print(sorted(p.name for p in OUT.glob('*.wav')))
