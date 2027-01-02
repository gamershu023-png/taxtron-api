"""Bhilai: the globe of Globe Chowk with seven rings of railway rail round it. Seven rings are told by travel pages, the sizes are estimates.
globe.txt: land and sea in squares of 4.5 degrees, from Natural Earth (public domain)."""
import math, numpy as np
from pathlib import Path
from mk import M, rotm
PI = math.pi; GRID = (Path(__file__).resolve().parent / 'globe.txt').read_text().split()
def globe(far=False):
    m = M(); R, cy = 2.5, 5.6; n = 2 if far else 1; tilt = math.radians(23.4)
    for r0, r1, y0, y1, c in ((3.4, 3.3, 0, .45, 'b9a890'), (2.6, 2.5, .45, .9, '8d4a38'), (1.8, 1.7, .9, 1.35, 'b9a890')): m.lathe([(r0, y0), (r1, y1), (0, y1)], 16 if far else 40, (0, 0, 0), c, 'stone')
    T = rotm(0, 0, tilt); w = M(); P = lambda la, lo, r=R: (r * math.cos(la) * math.sin(lo), r * math.sin(la), r * math.cos(la) * math.cos(lo))
    for j in range(0, 40, n):
        for i in range(0, 80, n):
            la0, la1 = PI / 2 - j * PI / 40, PI / 2 - (j + n) * PI / 40; lo0, lo1 = -PI + i * PI / 40, -PI + (i + n) * PI / 40; land = GRID[j][i] == '1'; q = [P(la1, lo0), P(la1, lo1), P(la0, lo1), P(la0, lo0)]
            if j == 0: q = q[:3]
            if j + n >= 40: q = [q[0], q[2], q[3]]
            m_ = [tuple(v / R for v in p) for p in q]; w.face(q, '4f8f45' if land else '2f6fa8', 'paint', n=m_)
    if not far:
        for k in range(12): a = k * PI / 6; w.tube([P(-PI / 2 + PI * t / 24, a, R + .015) for t in range(25)], .012, 4, 'd8dde0', 'chrome')
    for k in range(7):                                                           # seven rings of rail: head, web and foot
        r = R + .38 + .24 * k; S = 24 if far else 72; y = (k - 3) * .0
        for a, b, h, c in ((r - .035, r + .035, .035, 'c9ced2'), (r - .012, r + .012, .075, '8c5a3c'), (r - .07, r + .07, .0, '7a4c34')):
            if far and h: continue
            yb = {.035: .05, .075: 0, .0: -.06}[h]; hh = {.035: .03, .075: .05, .0: .015}[h]; w.lathe([(a, yb - hh), (b, yb - hh), (b, yb + hh), (a, yb + hh), (a, yb - hh)], S, (0, y, 0), c, 'chrome' if h == .035 else 'rust')
    for k in range(6):                                                           # spokes that carry the rings
        a = k * PI / 3; d = np.array([math.sin(a), 0, math.cos(a)]); w.tube([tuple(d * R * .98), tuple(d * (R + 1.95))], .035, 5, '9aa1a6', 'chrome')
    m.add(w, (0, cy, 0), T)
    for k in range(3): # three curved legs of steel
        a = k * 2 * PI / 3 + .4; L = []
        for t in np.linspace(0, 1, 5 if far else 11): r = 1.35 + .55 * math.sin(t * PI) - .1 * t; L.append((math.sin(a) * r, 1.3 + t * (cy - R * .72 - 1.3), math.cos(a) * r))
        m.tube(L, .11, 5 if far else 10, 'b4babf', 'chrome')
    m.lathe([(.3, 1.3), (.22, cy - R + .1)], 8 if far else 16, (0, 0, 0), 'b4babf', 'chrome'); return m
def build(piece, K): piece('globe', [globe(), globe(True)], ground=0, soft=.5)
