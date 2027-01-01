"""The steel plant behind its wall, and its main gate. Everything here is a general steel works of the 1960s and our own design: no outline, size or place inside
the real plant is copied. Also bicycles, because the town goes to work on them."""
import math, numpy as np
from mk import M, rotm
PI = math.pi; RUST, DARKR, STEEL, CON, TIN = '8a5238', '5d3a2b', '8b9196', 'bdb5a8', 'a86a48'
def bars(m, L, r, n=5, col=STEEL, lay='rust'):
    for a, b in L: m.tube([a, b], r, n, col, lay, caps=False)
def ringrail(m, r, y, k=20, col='d9b23a'):
    P = lambda i, h: (r * math.cos(2 * PI * i / k), y + h, r * math.sin(2 * PI * i / k)); m.tube([P(i, 1.05) for i in range(k + 1)], .05, 4, col, 'paint', caps=False)
    for i in range(k): m.tube([P(i, 0), P(i, 1.05)], .035, 3, col, 'paint', caps=False)
def furnace(far=False):
    m = M(); n = 10 if far else 28
    m.box((0, 7, 4), (30, 14, 24), TIN, 'corrugated', skip='b'); m.box((0, 14.5, 4), (31, .5, 25.4), '6b5a50', 'corrugated'); m.box((0, 16.2, 9), (22, 3, 5), TIN, 'corrugated', skip='b'); m.box((0, 17.9, 9), (23, .3, 6.2), '6b5a50', 'corrugated')
    for x in (-10, 0, 10):                                                       # openings of the cast house: the light of the metal
        m.face([(x - 3, .2, 16.06), (x + 3, .2, 16.06), (x + 3, 6, 16.06), (x - 3, 6, 16.06)], '1a1210', 'paint'); m.face([(x - 2.2, .2, 16.1), (x + 2.2, .2, 16.1), (x + 1.7, 2.4, 16.1), (x - 1.7, 2.4, 16.1)], 'ff8a2a', 'light')
    m.lathe([(5.4, 8), (6.6, 15), (6.6, 19), (4.8, 32), (3.5, 38), (3.5, 41)], n, (0, 0, 0), DARKR, 'rust')
    for y, r in ((19, 8.6), (25, 7.8), (31, 7.0), (37, 6.4), (42, 6.0)):
        m.lathe([(r - 2.6, y - .25), (r, y - .25), (r, y), (r - 2.6, y)], n, (0, 0, 0), '6f6258', 'rust')
        if not far: ringrail(m, r - .1, y)
    c = 7.4; cor = [(-c, -c), (c, -c), (c, c), (-c, c)]
    for x, z in cor: m.box((x, 29, z), (.9, 30, .9), DARKR, 'rust', skip='tb')
    for y in (20, 28, 36, 44):
        for (x0, z0), (x1, z1) in zip(cor, cor[1:] + cor[:1]): m.box(((x0 + x1) / 2, y, (z0 + z1) / 2), (abs(x1 - x0) + .5, .6, abs(z1 - z0) + .5), DARKR, 'rust')
    if not far:
        for y in (20, 28, 36):
            for (x0, z0), (x1, z1) in zip(cor, cor[1:] + cor[:1]): bars(m, [((x0, y, z0), (x1, y + 8, z1)), ((x1, y, z1), (x0, y + 8, z0))], .2, 4, DARKR)
    m.box((0, 46.5, 0), (9, 4.4, 8), TIN, 'corrugated'); m.box((0, 49, 0), (10, .4, 9), '6b5a50', 'corrugated')
    for sx, sz in ((1, 1), (1, -1), (-1, 1), (-1, -1)): m.tube([(sx * 2.6, 40, sz * 2.6), (sx * 3.6, 48, sz * 3.6), (0, 57, 0)], .85, 6 if far else 12, '7c4a34', 'rust')
    m.tube([(0, 57, 0), (4, 60, 0), (22, 34, -4)], 1.25, 6 if far else 14, '7c4a34', 'rust')                         # the gas main down to the dust catcher
    m.lathe([(.8, 10), (4.4, 17), (4.4, 30), (1.3, 35)], n, (22, 0, -4), '8a5a40', 'rust')
    for a in range(4): m.box((22 + 3.6 * math.cos(a * PI / 2 + .78), 8.5, -4 + 3.6 * math.sin(a * PI / 2 + .78)), (.6, 17, .6), DARKR, 'rust')
    d = np.array([-34., 1.5, 0]), np.array([-4., 45., 0]); v = d[1] - d[0]; L = np.linalg.norm(v); an = math.atan2(v[1], v[0]); R = rotm(0, 0, an); mid = (d[0] + d[1]) / 2     # the inclined bridge for ore and coke
    for z in (-2.2, 2.2):
        for h in (-1.4, 1.4): m.box(mid + R @ np.array([0, h, z]), (L, .45, .45), DARKR, 'rust', r=R)
        for k in range(0, 14): a, b = -L / 2 + L * k / 14, -L / 2 + L * (k + 1) / 14; (k % 2 == 0 or not far) and bars(m, [(mid + R @ np.array([a, -1.4 if k % 2 else 1.4, z]), mid + R @ np.array([b, 1.4 if k % 2 else -1.4, z]))], .17, 4, DARKR)
    m.box(mid + R @ np.array([0, -1.5, 0]), (L, .15, 4.6), '4f3a30', 'rust', r=R); m.box(mid + R @ np.array([4, -.4, 0]), (3.4, 1.8, 2.6), '9a4a30', 'rust', r=R)
    for t in (.33, .62): p = d[0] + v * t; m.box((p[0], p[1] / 2 - 1, -2), (.8, p[1] - 2, .8), DARKR, 'rust'); m.box((p[0], p[1] / 2 - 1, 2), (.8, p[1] - 2, .8), DARKR, 'rust')
    for i, x in enumerate((-12, -2.5, 7)):                                       # hot blast stoves with round tops
        m.lathe([(4.1, 0), (4.1, 32), (3.7, 34.4), (2.6, 36.3), (1.2, 37.3), (0, 37.5)], n, (x, 0, -22), 'b9ab94', 'rust')
        for y in (6, 14, 22, 30): m.lathe([(4.16, y), (4.3, y + .15), (4.16, y + .3)], n, (x, 0, -22), '7a6a58', 'rust')
        if not far: m.lathe([(4.1, 31.8), (5.3, 31.8), (5.3, 32), (4.1, 32)], n, (x, 0, -22), '6f6258', 'rust'); M_ = M(); ringrail(M_, 5.2, 32, 14); m.add(M_, (x, 0, -22)); m.tube([(x + 4.3, 3, -22), (x + 5, 5, -19), (x + 5, 11, -15), (x + 3, 11.5, -6)], .7, 9, '7c4a34', 'rust')
    m.tube([(-16, 9, -17.3), (13, 9, -17.3), (13, 11, -6)], 1.1, 6 if far else 12, '9a6a50', 'rust'); m.lathe([(2.3, 0), (1.5, 62), (1.3, 62)], n, (18, 0, -23), 'b5aa9c', 'concrete'); return m
def stack(far=False, h=92):
    m = M(); n = 9 if far else 26; r0, r1 = 4.3, 2.2; rr = lambda y: r0 + (r1 - r0) * y / h; m.lathe([(rr(0), 0), (rr(h * .6), h * .6)], n, (0, 0, 0), 'cbc2b4', 'concrete'); k = 8; y = h * .6
    for i in range(k): y1 = y + h * .4 / k; m.lathe([(rr(y), y), (rr(y1), y1)], n, (0, 0, 0), 'b23a2a' if i % 2 else 'e9e4da', 'paint'); y = y1
    m.lathe([(r1, h), (r1 + .25, h), (r1 + .25, h + .6), (r1 - .5, h + .6), (r1 - .5, h - 3)], n, (0, 0, 0), '4a4440', 'concrete'); m.lathe([(r1 - .45, h - 2), (0, h - 2)], n, (0, 0, 0), '100e0d', 'paint')
    for yy in (h * .6, h - 1.5):
        for a in range(4): m.box(((rr(yy) + .3) * math.cos(a * PI / 2), yy, (rr(yy) + .3) * math.sin(a * PI / 2)), (.45, .45, .45), 'ff3020', 'light')
        if not far: m.lathe([(rr(yy), yy - 1), (rr(yy) + 1, yy - 1), (rr(yy) + 1, yy - .85), (rr(yy), yy - .85)], n, (0, 0, 0), '55504a', 'rust'); ringrail(m, rr(yy) + .95, yy - .85, 14, '8b9196')
    return m
def cooling(far=False):
    m = M(); n = 18 if far else 44; h = 66; f = lambda y: 14.5 * math.sqrt(1 + ((y - 48) / 42) ** 2); Y = np.linspace(6, h, 7 if far else 16); k = 12 if far else 26
    m.lathe([(f(y), y) for y in Y], n, (0, 0, 0), 'c9c1b4', 'concrete'); m.lathe([(f(y) - .5, y) for y in Y[::-1]], n, (0, 0, 0), '8f877c', 'concrete'); m.lathe([(f(h) - .5, h), (f(h), h)][::-1], n, (0, 0, 0), 'd5cdc0', 'concrete')
    P = lambda i, y: (f(y) * math.cos(2 * PI * i / k), y, f(y) * math.sin(2 * PI * i / k)); B = f(6) + 2.6
    for i in range(k): q = lambda j: (B * math.cos(2 * PI * j / k), 0, B * math.sin(2 * PI * j / k)); bars(m, [(q(i + .5), P(i, 6.2)), (q(i + .5), P(i + 1, 6.2))], .38, 4 if far else 6, 'b8b0a3', 'concrete')
    m.lathe([(B + 1.5, 0), (B + 1.5, 1.2), (B + 1, 1.2), (B + 1, .3), (0, .3)], n, (0, 0, 0), '8f887c', 'concrete'); return m
def mill(far=False):
    """a bay 48 m long of a rolling mill: brick foot, tin walls, glass band, raised roof along the ridge"""
    m = M(); W, D, h = 48, 32, 13; hw, hd = W / 2, D / 2
    for s in (-1, 1):
        z = s * hd; f = lambda x0, x1, y0, y1, c, l, o=0: m.face([(x0, y0, z + s * o), (x1, y0, z + s * o), (x1, y1, z + s * o), (x0, y1, z + s * o)][::s], c, l)
        f(-hw, hw, 0, 2, 'a5543c', 'brick'); f(-hw, hw, 2, 9.4, TIN, 'corrugated'); f(-hw, hw, 9.4, 11.4, '5d6a70', 'glass'); f(-hw, hw, 11.4, h, TIN, 'corrugated')
        if not far:
            for x in np.arange(-hw, hw + .1, 6): m.box((x, h / 2, z + s * .18), (.45, h, .36), DARKR, 'rust', skip='b')
            f(-21, -15, 0, 6.5, '5b6f7c', 'shutter', .05); f(9, 15, 0, 6.5, '5b6f7c', 'shutter', .05); m.box((0, 9.3, z + s * .1), (W, .2, .25), DARKR, 'rust')
            for x in (-18, 12): m.box((x, 7.2, z + s * .35), (.8, .3, .5), 'fff0c8', 'light')
        y1, zm = h + 4.2, 4; m.face([(-hw - .4, h - .25, s * (hd + .8)), (hw + .4, h - .25, s * (hd + .8)), (hw + .4, y1, s * zm), (-hw - .4, y1, s * zm)][::s], '8f7c70', 'corrugated')
        m.face([(-hw, y1 - .2, s * zm), (hw, y1 - .2, s * zm), (hw, y1 + 2, s * zm), (-hw, y1 + 2, s * zm)][::s], '4c585e', 'glass'); m.face([(-hw - .4, y1 + 1.9, s * (zm + .8)), (hw + .4, y1 + 1.9, s * (zm + .8)), (hw + .4, y1 + 3.3, 0), (-hw - .4, y1 + 3.3, 0)][::s], '8f7c70', 'corrugated')
        x = s * hw; q = [(x, 0, hd), (x, 0, -hd), (x, h, -hd), (x, y1, -zm), (x, y1 + 2, -zm), (x, y1 + 3.3, 0), (x, y1 + 2, zm), (x, y1, zm), (x, h, hd)]; c0 = (x, 6, 0)
        for a, b in zip(q, q[1:] + q[:1]): m.face([c0, a, b][::s], TIN, 'corrugated')
        m.face([(x + s * .06, 0, 5), (x + s * .06, 0, -5), (x + s * .06, 8.5, -5), (x + s * .06, 8.5, 5)][::s], '221a17', 'paint')
    for x in ((-12, 12) if far else (-18, -6, 6, 18)): m.lathe([(.8, h + 7), (.8, h + 8.3), (1.3, h + 8.3), (1.3, h + 9), (0, h + 9.5)], 6 if far else 12, (x, 0, 0), '9aa0a3', 'rust')
    return m
def holder(far=False):
    m = M(); n = 20 if far else 48; m.lathe([(15, 0), (15, 27), (14.6, 28), (8, 30.5), (0, 31.5)], n, (0, 0, 0), 'c8cfd0', 'paint')
    for y in (9, 18, 27): m.lathe([(15, y), (16, y), (16, y + .2), (15, y + .2)], n, (0, 0, 0), '8b9196', 'rust'); far or ringrail(m, 15.9, y + .2, 30, '8b9196')
    for i in range(12): a = i * PI / 6; m.box((15.5 * math.cos(a), 15, 15.5 * math.sin(a)), (.5, 30, .5), STEEL, 'paint', r=rotm(0, -a), skip='b')
    return m
def gallery(far=False):
    m = M(); a, b = np.array([-28., 4, 0]), np.array([28., 27, 0]); v = b - a; L = np.linalg.norm(v); R = rotm(0, 0, math.atan2(v[1], v[0])); m.box((a + b) / 2, (L, 3.2, 3.4), TIN, 'corrugated', r=R); m.box((a + b) / 2 + R @ np.array([0, .3, 0]), (L - 1, .8, 3.46), '59666c', 'glass', r=R)
    for t in (.12, .42, .72):
        p = a + v * t
        for z in (-1.9, 1.9): m.box((p[0], p[1] / 2 - .8, z * 1.3), (.5, p[1] - 1.6, .5), DARKR, 'rust', skip='b')
        if not far:
            for y in np.arange(2, p[1] - 4, 5): bars(m, [((p[0], y, -2.4), (p[0], y + 4.5, 2.4)), ((p[0], y, 2.4), (p[0], y + 4.5, -2.4))], .1, 4, DARKR)
    m.box((31, 25, 0), (9, 11, 9), TIN, 'corrugated'); m.box((31, 30.7, 0), (10, .4, 10), '6b5a50', 'corrugated')
    for x in (27.5, 34.5):
        for z in (-3.5, 3.5): m.box((x, 9.8, z), (.7, 19.6, .7), DARKR, 'rust', skip='b')
    m.box((-30, 4, 0), (7, 8, 7), TIN, 'corrugated', skip='b'); return m
def pwall(far=False):
    """3 m of the long boundary wall: concrete slabs between posts, three wires above"""
    m = M(); m.box((0, 1.2, 0), (3, 2.4, .12), 'c3bbac', 'concrete', skip='b'); m.box((0, .2, 0), (3, .4, .2), '9c8a78', 'concrete', skip='b'); m.box((-1.5, 1.3, 0), (.24, 2.6, .26), 'aea698', 'concrete', skip='b')
    if not far:
        for y in (.9, 1.65): m.box((0, y, 0), (2.8, .03, .135), '8f877a', 'concrete', skip='lrb')
        m.tube([(-1.5, 2.5, 0), (-1.5, 3.05, .32)], .025, 4, '6f7478')
        for t in (.3, .65, 1): m.tube([(-1.5, 2.5 + .55 * t, .32 * t), (1.5, 2.5 + .55 * t, .32 * t)], .008, 3, '8b9196', caps=False)
    return m
def maingate(far=False):
    """gate over two carriageways, 34 m wide, its front towards +z; a flat roof on tapered piers, cabins, barriers that stand open, lanes for bicycles"""
    m = M(); W = 17
    for x in (-W, -12.3, -2.5, 2.5, 12.3, W):                                      # the lanes run from 3.8 to 11 m on both sides
        m.box((x, 1, 0), (1.5, 2, 2.2), '8d4a38', 'stone', skip='b', bev=0 if far else .04); m.box((x, 4.3, 0), (1.0, 4.8, 1.5), 'efe8da', 'plaster', skip='tb', bev=0 if far else .04)
    m.box((0, 7.15, 0), (38, .9, 8), 'efe9dc', 'plaster', bev=0 if far else .05); m.box((0, 7.7, 0), (38.3, .2, 8.3), 'a7402f', 'paint'); m.box((0, 6.66, 0), (36, .08, 6.6), 'd8d2c6', 'plaster'); m.box((0, 9.0, 3.4), (20, 2.4, .35), '1d3f6e', 'paint'); [m.box((x, 8.3, 3.2), (.3, 1.2, .3), STEEL, 'paint') for x in (-8, 0, 8)]
    for x in (-9.2, -5.6, 5.6, 9.2): m.box((x, 6.58, 1), (1.6, .07, .3), 'fff4d8', 'light')
    for s in (-1, 1):                                                            # cabins of the guards
        m.box((s * 20.6, 1.5, 0), (4.4, 3, 4.6), 'efe8da', 'plaster', skip='b'); m.box((s * 20.6, 3.1, 0), (5.2, .22, 5.6), 'a7402f', 'concrete'); m.box((s * 20.6, 1.8, 2.32), (3, 1.1, .06), '5d6a70', 'glass'); m.box((s * 18.37, 1.7, .6), (.06, 1.0, 1.8), '5d6a70', 'glass')
        if far: continue
        for x, up in ((s * 3.3, 1), (s * 13.2, 1)): # barriers: open on the roadway, half down on the lanes for cycles
            m.box((x, .55, 1.6), (.4, 1.1, .5), 'e0b020', 'paint', bev=.02); an = 1.25 if abs(x) < 5 else .0
            for k in range(8): a = np.array([math.cos(an), math.sin(an)]) * s; l = (.8 if abs(x) < 5 else .36); c = [x + math.cos(an) * s * l * (k + .5), 1.0 + math.sin(an) * l * (k + .5), 1.6]; m.box(c, (l, .09, .06), 'd6402c' if k % 2 else 'f4f0e6', 'paint', r=rotm(0, 0, an * s))
        for z in (-3, -1, 1, 3): m.tube([(s * 14.7, 0, z), (s * 14.7, 1, z), (s * 14.7, 1, z + 1.6), (s * 14.7, 0, z + 1.6)], .03, 6, STEEL, 'chrome')
    return m
def ladle(far=False):
    """our own monument for the roundabout: a ladle on a stepped foot, pouring steel"""
    m = M(); n = 14 if far else 36
    for r0, r1, y0, y1, c in ((4.4, 4.2, 0, .5, 'b9a890'), (3.5, 3.3, .5, 1.1, '8d4a38'), (2.6, 2.4, 1.1, 1.7, 'b9a890')): m.lathe([(r0, y0), (r1, y1), (0, y1)], n, (0, 0, 0), c, 'stone')
    for s in (-1, 1): m.box((0, 4.2, s * 2.35), (.8, 5.2, .5), DARKR, 'rust', bev=.05); m.lathe([(.55, -.3), (.55, .3), (0, .3)], 12, (0, 6.4, s * 2.35), 'b4babf', 'chrome', R=rotm(s * PI / 2))
    b = M(); b.lathe([(0, -2.2), (1.45, -2.2), (1.9, 1.5), (2.1, 1.5), (2.1, 1.8), (1.72, 1.8), (1.66, 1.2)], n, (0, 0, 0), '5c4a42', 'rust'); b.lathe([(1.7, 1.25), (0, 1.25)], n, (0, 0, 0), 'ff8a24', 'light')
    for y in (-1.3, .1): b.lathe([(1.45 + .45 * (y + 2.2) / 3.7, y), (1.66 + .45 * (y + 2.2) / 3.7, y + .05), (1.66 + .45 * (y + 2.2) / 3.7, y + .3), (1.47 + .45 * (y + 2.2) / 3.7, y + .35)], n, (0, 0, 0), '7a5a48', 'rust')
    b.box((2.05, 1.55, 0), (.9, .18, .7), '5c4a42', 'rust'); m.add(b, (0, 6.4, 0), rotm(0, 0, -.5))
    m.tube([(2.6, 6.75, 0), (3.0, 6.3, 0), (3.15, 5.2, 0), (3.2, 2.5, 0), (3.2, 1.2, 0)], [.24, .2, .15, .13, .2], 5 if far else 9, 'ff9a30', 'light'); m.box((3.3, .95, 0), (1.5, .8, 1.3), '4a3a33', 'rust'); m.box((3.3, 1.36, 0), (1.2, .04, 1.0), 'ff8a24', 'light'); return m
def cycle(far=False):
    m = M(); r = .33; n = 8 if far else 18; C = ((0, r, .52), (0, r, -.5))
    for c in C:
        m.tube([(0, c[1] + r * math.sin(a), c[2] + r * math.cos(a)) for a in np.linspace(0, 2 * PI, n + 1)], .02, 3 if far else 5, '1c1b1a', 'rubber', caps=False)
        if not far:
            m.tube([(0, c[1] + (r + .035) * math.sin(a), c[2] + (r + .035) * math.cos(a)) for a in np.linspace(.2, 2.7, 8)], .016, 4, 'ffffff', 'paint', 1, caps=False)
            for a in np.arange(0, PI, PI / 6): m.tube([(0, c[1] + r * math.sin(a), c[2] + r * math.cos(a)), (0, c[1] - r * math.sin(a), c[2] - r * math.cos(a))], .003, 3, 'b9bec2', 'chrome', caps=False)
    bb, seat, head = (0, .29, -.06), (0, .80, -.22), (0, .83, .33); t = lambda a, b, w=.016, c='ffffff', l='paint', k=1: m.tube([a, b], w, 3 if far else 6, c, l, k)
    t(bb, seat); t(bb, (0, .72, .36)); t(seat, head); t((0, .93, .30), C[0]); t(seat, C[1], .011); t(bb, C[1], .011); m.tube([(-.27, .93, .12), (-.25, .97, .3), (0, .98, .31), (.25, .97, .3), (.27, .93, .12)], .012, 3 if far else 6, 'c9ced2', 'chrome'); m.box((0, .88, -.24), (.15, .06, .25), '2a2019', 'rubber', bev=0 if far else .02)
    if not far: m.box((0, .74, -.55), (.16, .015, .42), 'b9bec2', 'chrome'); m.lathe([(.09, -.01), (.09, .01), (0, .01)], 12, (.05, .29, -.06), 'b9bec2', 'chrome', R=rotm(0, 0, PI / 2)); t((.05, .29, -.5), (.16, 0, -.55), .009, '4a4a4a', 'chrome', 0)
    return m
def cstand(far=False):
    """6 m of a shed for bicycles"""
    m = M()
    for x in (-2.9, 2.9): m.tube([(x, 0, -.9), (x, 2.5, -.9)], .05, 6, '5b7a5e'); m.tube([(x, 2.3, -.9), (x, 2.75, .9)], .035, 5, '5b7a5e')
    P = [(-3.05, 2.35, -1.3), (3.05, 2.35, -1.3), (3.05, 2.85, 1.2), (-3.05, 2.85, 1.2)]; m.face(P[::-1], 'b9c4c8', 'corrugated'); m.face([(x, y - .03, z) for x, y, z in P], '8c9599', 'corrugated')
    far or [m.tube([(-2.9, .45, z), (2.9, .45, z)], .025, 5, '8b9196') for z in (-.55, .2)]; return m
def build(piece, K):
    for k, f, kw in (('bfurnace', furnace, {}), ('bstack', stack, {}), ('bcool', cooling, {}), ('bmill', mill, {}), ('bholder', holder, {}), ('bgallery', gallery, {}), ('pwall', pwall, {}), ('maingate', maingate, {}), ('ladle', ladle, dict(soft=.5)), ('cycle', cycle, {}), ('cstand', cstand, {})): piece(k, [f(), f(True)], ground=0, **kw)
