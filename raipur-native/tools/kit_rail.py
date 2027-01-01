"""Pieces for a railway station: track, platform shed, footbridge, overhead line, station building, engines, coaches, wagons.
Sizes follow Indian broad gauge (1,676 mm) and common stock; the station building and all liveries are our own simple drawings, without logos."""
import math, random
import numpy as np
from mk import M, rotm
PI = math.pi
STEEL, DARK, CREAM, TERRA, WHITE = 'a9aeb2', '26282b', 'ead9b4', 'a4512f', 'f1ece0'
def track(far=False):
    """3 m of track along z; y = 0 is the ballast, the rail top is at .20"""
    m = M()
    if far:
        for k in range(5): z = -1.2 + .6 * k; m.face([(-1.35, .07, z + .13), (1.35, .07, z + .13), (1.35, .07, z - .13), (-1.35, .07, z - .13)], 'a59d90', 'concrete')
    else:
        for k in range(5): m.box((0, .03, -1.2 + .6 * k), (2.7, .10, .24), 'a59d90', 'concrete', skip='b')
    for s in (-1, 1):
        x = s * .872
        if far: m.face([(x - .05, .2, 1.5), (x + .05, .2, 1.5), (x + .05, .2, -1.5), (x - .05, .2, -1.5)], 'b9bcbe', 'chrome'); m.face([(x + .05, .02, 1.5), (x + .05, .02, -1.5), (x + .05, .2, -1.5), (x + .05, .2, 1.5)], '6d4a34', 'rust'); m.face([(x - .05, .02, -1.5), (x - .05, .02, 1.5), (x - .05, .2, 1.5), (x - .05, .2, -1.5)], '6d4a34', 'rust')
        else:
            m.box((x, .09, 0), (.14, .03, 3), '6d4a34', 'rust', skip='fkb'); m.box((x, .135, 0), (.03, .08, 3), '6d4a34', 'rust', skip='fkbt'); m.box((x, .1835, 0), (.07, .033, 3), '7a5a44', 'rust', skip='fkt'); m.face([(x - .035, .2, 1.5), (x + .035, .2, 1.5), (x + .035, .2, -1.5), (x - .035, .2, -1.5)], 'c3c6c8', 'chrome')
    return m
def shed(far=False, W=8.0, n=6.0):
    """6 m of platform roof along z: a steel column with two arms and a shallow butterfly roof"""
    m = M(); m.lathe([(.28, 0), (.28, .9), (.16, .95), (.14, 4.0)], 6 if far else 12, (0, 0, 0), '9c3b2c' if False else 'd9d2c2', 'paint')
    if not far: m.lathe([(.285, .0), (.285, .45)], 12, (0, 0, 0), '8a3a2c', 'paint')
    for s in (-1, 1):
        R = rotm(0, 0, s * .10); m.box((s * W / 4, 4.28, 0), (W / 2 + .1, .16, .14), '5d6a72', 'paint', 0, R)
        if not far: m.tube([(0, 3.2, 0), (s * W * .26, 4.2, 0)], .045, 5, '5d6a72', 'paint', caps=False); [m.box((s * x, 4.36 + .1 * (x - W / 4), 0), (.08, .1, n), '5d6a72', 'paint', skip='fk') for x in (.5, W * .2, W * .33, W * .48)]
        a, b = (0, 4.38, 0), (s * W / 2, 4.38 + .1 * W / 2, 0); q = [(a[0], a[1], n / 2), (b[0], b[1], n / 2), (b[0], b[1], -n / 2), (a[0], a[1], -n / 2)]; q = q if s > 0 else q[::-1]
        m.face([(x, y + .05, z) for x, y, z in q], 'b9c3c6', 'corrugated'); m.face([(x, y, z) for x, y, z in q][::-1], 'dfe3e2', 'corrugated'); m.box((s * W / 2, 4.38 + .05 * W, 0), (.05, .32, n), '2b5f8a', 'paint', skip='fk')
    for z in ((0,) if far else (-1.5, 1.5)): m.box((-1.3, 4.18, z), (.12, .06, 1.2), 'f7f4e6', 'light', 2); m.box((1.3, 4.18, z), (.12, .06, 1.2), 'f7f4e6', 'light', 2)
    return m
def fobside(far=False, n=1.5):
    """1.5 m of footbridge side (front = outside): girder, sheet panel, hand rail, roof post"""
    m = M(); m.box((0, -.28, 0), (n, .5, .14), '4f6f86', 'paint', skip='rl'); m.box((0, .55, 0), (n, 1.05, .04), 'c6d2d8', 'corrugated', skip='rlb'); m.box((0, 1.12, 0), (n, .07, .08), '4f6f86', 'paint', skip='rl'); m.box((-n / 2, 1.2, 0), (.09, 2.6, .09), '4f6f86', 'paint', skip='b')
    if not far: m.tube([(-n / 2, 1.5, 0), (n / 2, 1.5, 0)], .02, 5, STEEL, 'chrome', caps=False); m.tube([(-n / 2, 1.8, 0), (n / 2, 1.8, 0)], .02, 5, STEEL, 'chrome', caps=False)
    return m
def fobroof(W=4.6, n=1.5):
    m = M(); P = [(-W / 2, 2.45), (-W / 4, 2.78), (0, 2.88), (W / 4, 2.78), (W / 2, 2.45)]
    for (x0, y0), (x1, y1) in zip(P, P[1:]): m.face([(x0, y0 + .03, n / 2), (x1, y1 + .03, n / 2), (x1, y1 + .03, -n / 2), (x0, y0 + .03, -n / 2)], '7f9fb4', 'corrugated'); m.face([(x0, y0, -n / 2), (x1, y1, -n / 2), (x1, y1, n / 2), (x0, y0, n / 2)], 'c9d3d6', 'corrugated')
    m.box((0, 2.74, 0), (.14, .05, .9), 'f7f4e6', 'light', 2); return m
def fobcol(h=6.3):
    m = M()
    for s in (-1, 1): m.box((s * 1.5, h / 2, 0), (.34, h, .34), '4f6f86', 'paint', skip='bt', bev=.02); m.box((s * 1.5, .5, 0), (.5, 1.0, .5), 'b5aea2', 'concrete', skip='b')
    for y in (2.9, 4.6): m.box((0, y, 0), (2.8, .14, .14), '4f6f86', 'paint')
    m.box((0, h - .12, 0), (3.9, .24, .4), '4f6f86', 'paint'); return m
def mast(far=False):
    """post of the overhead line, 8.2 m"""
    m = M(); m.box((0, .25, 0), (.7, .5, .7), 'b5aea2', 'concrete', skip='b')
    if far: m.box((0, 4.1, 0), (.26, 8.2, .26), '8f979b', 'paint', skip='b'); return m
    for a in (-1, 1):
        for b in (-1, 1): m.box((a * .13, 4.3, b * .13), (.05, 7.8, .05), '8f979b', 'paint', skip='b')
    for k in range(13):
        y = .7 + .58 * k
        for s in (-1, 1): m.tube([(-.13, y, s * .13), (.13, y + .58, s * .13)], .014, 3, '8f979b', caps=False); m.tube([(s * .13, y, .13), (s * .13, y + .58, -.13)], .014, 3, '8f979b', caps=False)
    m.box((0, 1.9, .17), (.42, .3, .02), 'c8282d', 'paint'); m.box((0, 1.9, .182), (.3, .05, .01), 'f4f0e6', 'paint'); return m
def truss(far=False, n=3.0):
    """3 m of the lattice beam between two posts, along x, at its own height"""
    m = M()
    for y in (0, .62):
        for z in (-.2, .2): m.box((0, y, z), (n, .06, .06), '8f979b', 'paint', skip='rl')
    if not far:
        for k in range(4):
            x0, x1 = -n / 2 + n * k / 4, -n / 2 + n * (k + 1) / 4
            for z in (-.2, .2): m.tube([(x0, 0 if k % 2 else .62, z), (x1, .62 if k % 2 else 0, z)], .018, 3, '8f979b', caps=False)
    return m
def dropper(): # carries the wire over one track; y = 0 is the beam
    m = M(); m.box((0, -.5, 0), (.07, 1.0, .07), '8f979b', 'paint'); m.lathe([(.03, -1.3), (.07, -1.26), (.03, -1.22), (.07, -1.18), (.03, -1.14), (.07, -1.1), (.03, -1.0)], 8, (0, 0, 0), '7b3a26', 'paint'); m.tube([(0, -1.3, 0), (.0, -2.3, 0)], .018, 4, STEEL, 'chrome'); m.tube([(-.7, -2.25, 0), (.7, -2.25, 0)], .02, 4, STEEL, 'chrome'); return m
def pboard(): # yellow station name board on two posts, readable from both sides
    m = M()
    for x in (-1.75, 1.75): m.box((x, 1.3, 0), (.12, 2.6, .12), 'd9d2c2', 'concrete', skip='b')
    m.box((0, 2.0, 0), (3.7, 1.12, .07), '1f1f1f', 'paint')
    for s in (1, -1): R = rotm(0, 0 if s > 0 else PI); m.face([R @ np.array(p) for p in ((-1.8, 1.49, .045), (1.8, 1.49, .045), (1.8, 2.51, .045), (-1.8, 2.51, .045))], 'ffffff', 'sign', 0, uv=[(0, 1), (1, 1), (1, 0), (0, 0)])
    return m
# ------------------------------------------------------------------ the station building, 16 m deep: front at z = +8, platform side at z = -8
def archwall(m, W, H, a, s, z, t, col, trim=None, n=10, both=True, y0=0):
    """a wall W wide and H high with an arched opening 2a wide whose arch starts at height s; the front looks to +z"""
    arc = [(-a * math.cos(PI * k / n), s + a * .92 * math.sin(PI * k / n)) for k in range(n + 1)]
    for zz, f in ((z + t / 2, 1), (z - t / 2, -1)) if both else ((z + t / 2, 1),):
        def q(p): m.face(p if f > 0 else p[::-1], col, 'plaster')
        for sd in (-1, 1): x0, x1 = sorted((sd * W / 2, sd * a)); q([(x0, y0, zz), (x1, y0, zz), (x1, H, zz), (x0, H, zz)])
        for (xa, ya), (xb, yb) in zip(arc, arc[1:]): q([(xa, ya, zz), (xb, yb, zz), (xb, H, zz), (xa, H, zz)])
    for (xa, ya), (xb, yb) in zip([(-a, y0)] + arc, arc + [(a, y0)]): m.face([(xa, ya, z + t / 2), (xa, ya, z - t / 2), (xb, yb, z - t / 2), (xb, yb, z + t / 2)], col, 'plaster')
    if trim:
        o = [(-(a + .2) * math.cos(PI * k / n), s + (a * .92 + .2) * math.sin(PI * k / n)) for k in range(n + 1)]; zz = z + t / 2 + .05
        for k in range(n): m.face([(*arc[k], zz), (*arc[k + 1], zz), (*o[k + 1], zz), (*o[k], zz)], trim, 'paint'); m.face([(*o[k], zz), (*o[k + 1], zz), (*o[k + 1], zz - .05), (*o[k], zz - .05)], trim, 'paint')
        for sd in (-1, 1): m.box((sd * (a + .1), (y0 + s) / 2, z + t / 2 + .025), (.2, s - y0, .05), trim, 'paint', skip='bk')
def motif(m, W, y, z, h=.5, seed=0): # a painted band of triangles and dancing figures in the manner of village wall art
    m.box((0, y, z), (W, h, .03), TERRA, 'paint', skip='rlk'); R = random.Random(seed); z += .02; n = round(W / .5)
    def tri(a, b, c): m.face([(*a, z), (*b, z), (*c, z)], WHITE, 'paint')
    for k in range(n):
        x = -W / 2 + (k + .5) * W / n
        if k % 4 == 3: tri((x - .1, y - .12), (x, y - .22), (x + .1, y - .12)); tri((x - .1, y - .12), (x + .1, y - .12), (x, y - .02)); continue
        tri((x - .07, y + .08), (x, y - .03), (x + .07, y + .08)); tri((x - .08, y - .15), (x + .08, y - .15), (x, y - .01)); m.box((x, y + .13, z), (.05, .06, .004), WHITE, 'paint', skip='rltbk')
        for s in (-1, 1): m.face([(x + s * .07, y + .08, z), (x + s * .17, y + .02, z), (x + s * .17, y + .045, z), (x + s * .07, y + .1, z)][::s], WHITE, 'paint'); m.face([(x + s * .03, y - .22, z), (x + s * .05, y - .22, z), (x + s * .05, y - .15, z), (x + s * .03, y - .15, z)][::1], WHITE, 'paint')
def upper(m, W, z, f, far): # first floor: wall with a pair of windows
    R = rotm(0, 0 if f > 0 else PI); w = M(); w.face([(-W / 2, 5.0, 0), (W / 2, 5.0, 0), (W / 2, 9.3, 0), (-W / 2, 9.3, 0)], CREAM, 'plaster')
    for x in (-.85, .85):
        w.box((x, 7.2, .03), (1.35, 1.9, .08), WHITE, 'paint', skip='k'); w.box((x, 7.2, .075), (1.13, 1.68, .02), '34424c', 'glass', skip='k')
        if not far: [w.box((x + d, 7.2, .09), (.04, 1.68, .03), WHITE, 'paint', skip='k') for d in (-.28, 0, .28)]; w.box((x, 7.2, .09), (1.13, .05, .03), WHITE, 'paint', skip='k')
        w.box((x, 8.3, .3), (1.6, .09, .6), TERRA, 'concrete')
    w.box((0, 5.05, .12), (W, .3, .24), TERRA, 'paint', skip='rlk'); w.box((0, 9.35, .2), (W, .22, .45), TERRA, 'paint', skip='rlk'); w.box((0, 9.95, .02), (W, 1.0, .16), CREAM, 'plaster', skip='rlb'); w.box((0, 10.5, .02), (W, .12, .26), TERRA, 'paint', skip='rl')
    for s in (-1, 1): w.box((s * W / 2, 7.2, .08), (.35, 4.1, .18), WHITE, 'plaster', skip='k' + 'lr'[s > 0])
    m.add(w, (0, 0, z), R)
def bay(kind, far=False, W=4.0):
    """4 m of the building; kind: open = people walk through, shut = ticket window or grille in the arch"""
    m = M(); nn = 6 if far else 12
    archwall(m, W, 5.0, 1.45, 2.7, 7.8, .4, CREAM, TERRA, nn); b = M(); archwall(b, W, 5.0, 1.45, 2.7, 7.8, .4, CREAM, TERRA, nn); m.add(b, (0, 0, 0), rotm(0, PI))
    upper(m, W, 8.0, 1, far); upper(m, W, -8.0, -1, far)
    for s in (-1, 1): m.box((s * (W / 2), .5, 8.0), (.9, 1.0, .12), '8d5a44', 'stone', skip='bk' + 'lr'[s > 0]); m.box((s * (W / 2), .5, -8.0), (.9, 1.0, .12), '8d5a44', 'stone', skip='bf' + 'lr'[s > 0])
    m.face([(-W / 2, 4.95, 7.6), (-W / 2, 4.95, -7.6), (W / 2, 4.95, -7.6), (W / 2, 4.95, 7.6)], 'f3efe6', 'plaster')
    m.face([(-W / 2, 9.45, 8), (W / 2, 9.45, 8), (W / 2, 9.45, -8), (-W / 2, 9.45, -8)], 'a79f92', 'concrete')
    for z in (-3, 3):
        if not far: m.box((-W / 2, 2.5, z), (.45, 5, .45), WHITE, 'stone', skip='tb', bev=.04); m.box((-W / 2, .55, z), (.52, 1.1, .52), '8d5a44', 'stone', skip='b'); m.box((-W / 2, 4.8, z), (.7, .3, .7), TERRA, 'paint')
        m.box((0, 4.9, z), (1.3, .05, .3), 'f7f4e6', 'light', 2)
    if kind == 'shut':
        for z, f in ((7.8, 1), (-7.8, -1)):
            R = rotm(0, 0 if f > 0 else PI); w = M(); w.box((0, .55, 0), (2.9, 1.1, .2), CREAM, 'plaster', skip='b'); w.box((0, 1.12, .1), (2.9, .08, .5), '5c4a40', 'stone')
            w.face([(-1.45, 1.1, 0), (1.45, 1.1, 0), (1.45, 4.1, 0), (-1.45, 4.1, 0)], '2f3d46', 'glass'); w.face([(1.45, 1.1, -.01), (-1.45, 1.1, -.01), (-1.45, 4.1, -.01), (1.45, 4.1, -.01)], '2f3d46', 'glass')
            if not far: [w.box((x, 2.6, .03), (.05, 3.0, .05), WHITE, 'paint') for x in (-.95, -.48, 0, .48, .95)]; [w.box((0, y, .03), (2.9, .05, .05), WHITE, 'paint') for y in (1.9, 2.7)]
            m.add(w, (0, 0, z), R)
    return m
def bayend(): # the end wall, seen from +x
    m = M(); c = CREAM
    m.face([(0, 0, 8), (0, 0, -8), (0, 10.5, -8), (0, 10.5, 8)], c, 'plaster'); m.face([(-.3, 0, -8), (-.3, 0, 8), (-.3, 4.95, 8), (-.3, 4.95, -8)], c, 'plaster'); m.box((.06, .5, 0), (.12, 1.0, 16.2), '8d5a44', 'stone', skip='lb')
    for y in (5.05, 9.35): m.box((.12, y, 0), (.28, .26, 16.4), TERRA, 'paint', skip='l')
    m.box((0, 10.5, 0), (.28, .12, 16.2), TERRA, 'paint')
    for z in (-5, 0, 5):
        for y in (2.6, 7.2): m.box((.03, y, z), (.08, 1.9, 1.5), WHITE, 'paint', skip='l'); m.box((.075, y, z), (.02, 1.7, 1.3), '34424c', 'glass', skip='l'); m.box((.3, y + 1.1, z), (.6, .09, 1.8), TERRA, 'concrete')
    return m
def middle(far=False, W=20.0):
    """the raised middle, 20 m wide: three tall arches, painted band, round window for the clock, stepped gable, two small domes, porch"""
    m = M(); nn = 8 if far else 18
    for z, f in ((8.4, 1), (-8.0, -1)):
        w = M()
        for x in (-6.2, 0, 6.2): a = M(); archwall(a, 6.2, 8.6, 2.3, 4.6, 0, .6, CREAM, TERRA, nn); w.add(a, (x, 0, 0))
        for s in (-1, 1): w.box((s * 9.65, 7.5, 0), (.7, 15, .9), WHITE, 'plaster', skip='b'); w.box((s * 9.65, .6, 0), (.9, 1.2, 1.1), '8d5a44', 'stone', skip='b'); w.box((s * 9.65, 15.05, 0), (1.0, .2, 1.2), TERRA, 'paint')
        for x in (-3.1, 3.1): w.box((x, 4.3, .36), (.5, 8.6, .14), WHITE, 'plaster', skip='bk'); w.box((x, .6, .4), (.7, 1.2, .24), '8d5a44', 'stone', skip='bk')
        w.box((0, 8.75, .2), (18.7, .3, .9), TERRA, 'paint', skip='rlk'); w.face([(-9.3, 8.6, .3), (9.3, 8.6, .3), (9.3, 13.2, .3), (-9.3, 13.2, .3)], CREAM, 'plaster')
        if f > 0 and not far: motif(w, 18.4, 9.35, .32, .62)
        for x0, x1, y in ((-9.3, 9.3, 13.2), (-6, 6, 14.3), (-3.4, 3.4, 15.4)): w.box(((x0 + x1) / 2, y, .05), (x1 - x0 + .3, .26, .75), TERRA, 'paint')
        for x0, x1, y0, y1 in ((-6, 6, 13.2, 14.3), (-3.4, 3.4, 14.3, 15.4)): w.box(((x0 + x1) / 2, (y0 + y1) / 2, 0), (x1 - x0, y1 - y0, .6), CREAM, 'plaster', skip='b')
        if f > 0:
            d = M(); d.lathe([(1.3, -.1), (1.3, .02), (1.22, .1), (1.05, .06), (1.05, 0), (0, 0)], 16 if far else 32, (0, 0, 0), 'f7f4ea', 'paint'); [d.box((1.13 * math.sin(a), .1, 1.13 * math.cos(a)), (.08, .03, .08), DARK, 'paint') for a in np.arange(0, 2 * PI, PI / 6)]; w.add(d, (0, 13.55, .55), rotm(PI / 2))
        m.add(w, (0, 0, z), rotm(0, 0 if f > 0 else PI))
    m.face([(-10, 8.55, 8.1), (-10, 8.55, -7.7), (10, 8.55, -7.7), (10, 8.55, 8.1)], 'f3efe6', 'plaster'); m.face([(-10, 13.1, 8.4), (10, 13.1, 8.4), (10, 13.1, -8), (-10, 13.1, -8)], 'a79f92', 'concrete')
    for s in (-1, 1):
        q = [(s * 10, 4.95, 8.4), (s * 10, 4.95, -8), (s * 10, 13.2, -8), (s * 10, 13.2, 8.4)]; m.face(q if s > 0 else q[::-1], CREAM, 'plaster'); i = [(s * 9.7, 4.9, 8.1), (s * 9.7, 4.9, -7.7), (s * 9.7, 8.55, -7.7), (s * 9.7, 8.55, 8.1)]; m.face(i[::-1] if s > 0 else i, CREAM, 'plaster')
        for z in (-3, 3): m.box((s * 3.1, 4.3, z), (.7, 8.6, .7), WHITE, 'stone', skip='tb', bev=.05); m.box((s * 3.1, .6, z), (.85, 1.2, .85), '8d5a44', 'stone', skip='b')
        m.lathe([(1.5, 13.1), (1.5, 14.6), (1.65, 14.7), (1.55, 15.0), (1.6, 15.6), (1.2, 16.5), (.5, 17.1), (.1, 17.3), (.12, 17.6), (0, 18.1)], 10 if far else 20, (s * 8.1, 0, 5.8), CREAM, 'plaster')
        m.box((s * 6, 8.5, 0), (2.4, .05, .4), 'f7f4e6', 'light', 2)
    # the porch for cars and autos
    m.box((0, 4.35, 13.3), (19, .35, 9.2), WHITE, 'concrete'); m.box((0, 4.35, 17.95), (19.2, .6, .14), TERRA, 'paint')
    for x in (-9, -3.1, 3.1, 9): m.lathe([(.34, 0), (.34, 1.0), (.24, 1.05), (.22, 4.2)], 7 if far else 14, (x, 0, 17.2), WHITE, 'stone')
    for x in (-6, 0, 6): m.box((x, 4.15, 13.3), (1.3, .05, .3), 'f7f4e6', 'light', 2)
    return m
def words(text, size):
    import bpy; from pathlib import Path
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.object.text_add(); o = bpy.context.object; d = o.data; d.body = text; d.font = bpy.data.fonts.load(str(Path(__file__).resolve().parent.parent / 'game/data/font/baloo.ttf')); d.size = size; d.extrude = .09; d.resolution_u = 2; d.align_x = 'CENTER'; d.space_character = 1.1
    me = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); me.calc_loop_triangles(); m = M(); V = [tuple(v.co) for v in me.vertices]
    for t in me.loop_triangles: m.face([(V[i][0], V[i][1], V[i][2]) for i in t.vertices], 'c8282d', 'paint', 2 if False else 0)
    return m
# ------------------------------------------------------------------ trains; z = along the train, y = 0 is the rail top
def bogie(m, z, far, wb=2.6, r=.46, col='3a3b3c'):
    if far: m.box((0, .55, z), (2.3, .7, wb + 1.0), col, 'paint', skip='t'); return
    for s in (-1, 1):
        m.box((s * 1.02, .62, z), (.14, .34, wb + .7), col, 'paint', bev=.03); m.box((s * 1.04, .86, z), (.2, .3, .6), '55585a', 'paint')
        for d in (-wb / 2, wb / 2): w = M(); w.lathe([(0, -.06), (r - .08, -.06), (r - .06, .04), (r, .05), (r, .07), (r - .12, .09), (.12, .1), (.1, .16), (0, .16)], 14, (0, 0, 0), '6b5a4e', 'rust'); m.add(w, (s * .87, r, z + d), rotm(0, 0, -s * PI / 2)); m.box((s * 1.08, .5, z + d), (.16, .26, .3), '2d2e2f', 'paint')
    m.box((0, .7, z), (1.9, .25, .5), col, 'paint')
def ends(m, L, far):
    for s in (-1, 1):
        if far: continue
        for x in (-.95, .95): b = M(); b.lathe([(.07, 0), (.07, .35), (.22, .36), (.22, .42), (0, .43)], 10, (0, 0, 0), DARK, 'paint'); m.add(b, (x, 1.02, s * (L / 2 - .05)), rotm(s * PI / 2))
        m.box((0, .95, s * (L / 2 + .18)), (.16, .28, .5), DARK, 'rust')
def body(m, L, col, band, far, windows):
    """straight sides, rounded roof"""
    W = 1.62; S = [(W - .06, 1.0), (W, 1.25), (W, 3.15), (W - .07, 3.45), (W - .32, 3.78), (W - .8, 3.98), (0, 4.06)] if not far else [(W, 1.05), (W, 3.3), (W - .5, 3.9), (0, 4.06)]
    for s in (-1, 1):
        for i, ((x0, y0), (x1, y1)) in enumerate(zip(S, S[1:])):
            c = col if y1 < 3.5 else 'b6babb'
            def nrm(k):
                a, b = S[max(k - 1, 0)], S[min(k + 1, len(S) - 1)]; v = np.array([b[1] - a[1], -(b[0] - a[0]), 0]); v = np.array([0, 1., 0]) if k == len(S) - 1 else v / np.linalg.norm(v); return v * [s, 1, 1]
            p = [(s * x0, y0, L / 2), (s * x0, y0, -L / 2), (s * x1, y1, -L / 2), (s * x1, y1, L / 2)]; n = [nrm(i), nrm(i), nrm(i + 1), nrm(i + 1)]; m.face(p if s > 0 else p[::-1], c, 'body', 0, n if s > 0 else n[::-1])
        m.box((s * (W + .004), 2.45, 0), (.012, 1.12, L - .3), band, 'body', skip='fkb' if s > 0 else 'fkb')
        for z, w in windows(s): m.box((s * (W + .012), 2.5, z), (.02, .78, w), '1d262c', 'carglass'); None if far else [m.box((s * (W + .03), 2.5 + d, z), (.012, .018, w), 'c8cccd', 'chrome') for d in (-.22, 0, .22)]
    for e in (-1, 1):
        P = [(-x, y) for x, y in S] + [(x, y) for x, y in S[::-1][1:]]
        for a, b in zip(P, P[1:]): q = [(0, 1.0, e * L / 2), (*a, e * L / 2), (*b, e * L / 2)]; m.face(q[::-1] if e > 0 else q, '4a4d50', 'body')
    m.box((0, .98, 0), (3.1, .12, L), DARK, 'paint', skip='t')
def coach(col, band, far=False, L=23.5, ac=False):
    m = M(); win = lambda s: [(z, 1.25 if ac else .78) for z in np.linspace(-8.3, 8.3, 8 if ac else 13)] + [(-9.55, .35), (9.55, .35)]; body(m, L, col, band, far, win)
    for s in (-1, 1):
        for z in (-10.75, 10.75):
            m.box((s * 1.628, 2.2, z), (.03, 2.1, .95), '8c8f91' if ac else band, 'body'); m.box((s * 1.645, 2.62, z), (.02, .7, .5), '1d262c', 'carglass')
            if not far: [m.tube([(s * 1.69, 1.35, z + d), (s * 1.69, 2.6, z + d)], .018, 5, 'e0b21a', 'chrome') for d in (-.6, .6)]; [m.box((s * 1.45, .95 - .28 * k, z), (.28, .03, .8), '55585a', 'paint') for k in range(3)]
    for z in (-7.4, 7.4): bogie(m, z, far)
    for z, l in ((-2.6, 2.6), (1.2, 3.2), (3.9, 1.2)): m.box((0, .68, z), (2.3, .6, l), '35383a', 'paint', bev=0 if far else .03)
    if not far:
        for z in np.arange(-9, 9.1, 3): m.lathe([(.16, 0), (.2, .05), (.12, .13), (0, .14)], 8, (.0, 4.05, z), '9ea3a5', 'paint')
        for e in (-1, 1): m.box((0, 2.35, e * (L / 2 + .14)), (1.3, 2.3, .28), '242628', 'rubber', bev=.05)
    ends(m, L, far); return m
def loco(kind, far=False, L=19.6):
    """electric engine with a cab at each end"""
    c1, c2, c3 = dict(wap=('efece4', 'b3232b', 'efece4'), wag=('2f6b45', 'e6c94a', '2f6b45'))[kind]; m = M(); W = 1.55; y0, y1 = 1.0, 3.95; B = L / 2 - .35; N = L / 2 - 1.05
    for s in (-1, 1):
        q = lambda p: m.face(p if s > 0 else p[::-1], c1, 'body')
        q([(s * W, y0, N), (s * W, y0, -N), (s * W, 3.5, -N), (s * W, 3.5, N)]); m.face([(s * W, 3.5, N), (s * W, 3.5, -N), (s * (W - .35), y1, -N), (s * (W - .35), y1, N)][::s], 'a9adaf', 'body')
        m.box((s * (W + .006), 1.75, 0), (.014, .5, 2 * N), c2, 'body', skip='fk')
        for e in (-1, 1):
            p = [(s * W, y0, e * N), (s * (W - .22), y0, e * L / 2), (s * (W - .22), 2.2, e * L / 2), (s * W, 2.2, e * N)]; m.face(p if s * e < 0 else p[::-1], c1, 'body'); p = [(s * W, 2.2, e * N), (s * (W - .22), 2.2, e * L / 2), (s * (W - .3), 3.5, e * (N + .25)), (s * W, 3.5, e * N)]; m.face(p if s * e < 0 else p[::-1], c1, 'body')
            m.box((s * (W + .01), 2.75, e * (N - .7)), (.02, .75, .75), '1d262c', 'carglass'); m.box((s * (W + .012), 2.1, e * (N - 1.75)), (.02, 2.0, .62), c2 if kind == 'wap' else '255a39', 'body')
            if not far: m.tube([(s * (W + .07), 1.3, e * (N - 1.38)), (s * (W + .07), 2.6, e * (N - 1.38))], .016, 5, 'd8dadb', 'chrome')
        for z in np.linspace(-4.6, 4.6, 4 if far else 7): m.box((s * (W + .01), 2.85, z), (.02, .62, 1.0), '4c5255', 'paint'); None if far else [m.box((s * (W + .024), 2.62 + .11 * k, z), (.012, .03, .94), '8b9194', 'paint') for k in range(5)]
    for e in (-1, 1):
        x = W - .22; z = e * L / 2; f = lambda p, c, l='body': m.face(p if e > 0 else p[::-1], c, l)
        f([(-x, y0, z), (x, y0, z), (x, 2.2, z), (-x, 2.2, z)], c1); f([(-x, 2.2, z), (x, 2.2, z), (W - .3, 3.5, e * (N + .25)), (-W + .3, 3.5, e * (N + .25))], c3); f([(-W + .3, 3.5, e * (N + .25)), (W - .3, 3.5, e * (N + .25)), (W - .35, y1, e * N), (-W + .35, y1, e * N)], 'a9adaf'); m.box((0, 1.75, z), (2 * x + .02, .5, .03), c2, 'body')
        for s in (-1, 1):
            p = [(s * .08, 2.4, z), (s * 1.18, 2.4, z), (s * 1.1, 3.25, z), (s * .08, 3.25, z)]; p = [(a, b, e * (L / 2 - (b - 2.2) / 1.3 * (L / 2 - N - .25) + .015)) for a, b, _ in p]; p = p if s > 0 else p[::-1]; f(p, '1d262c', 'carglass')
            m.box((s * .95, 1.3, z + e * .02), (.34, .22, .06), 'fff6d8', 'light', 1); m.box((s * 1.02, 1.55, z + e * .02), (.14, .1, .05), 'c8282d', 'paint')
        m.box((0, 3.68, e * (N + .12)), (.5, .26, .3), 'fff6d8', 'light', 1); m.box((0, .62, e * (L / 2 - .25)), (2.7, .55, .2), 'e0b21a' if kind == 'wap' else 'c8a82a', 'paint')
    m.face([(-W + .35, y1, N), (W - .35, y1, N), (W - .35, y1, -N), (-W + .35, y1, -N)], '8f9496', 'paint'); m.box((0, .98, 0), (2.9, .12, 2 * B), DARK, 'paint', skip='t')
    for z in (-5.6, 5.6): bogie(m, z, far, 3.9, .54)
    m.box((0, .62, 0), (2.5, .7, 4.6), '35383a', 'paint', bev=0 if far else .04); m.box((0, 4.08, 0), (1.6, .28, 5), '7d8386', 'paint')
    for z, up in ((-5.9, 1), (5.9, 0)):
        h = 1.05 if up else .22; m.box((0, 4.05, z), (1.5, .12, 1.5), '55585a', 'paint')
        for x in (-.45, .45): m.tube([(x, 4.1, z - .6), (x * .8, 4.1 + h * .5, z + .55), (x * .9, 4.1 + h, z - .2)], .025, 4, 'b5382c', 'paint')
        m.box((0, 4.13 + h, z - .2), (1.8, .05, .3), '3a3c3e', 'paint')
    ends(m, L, far); return m
def wagon(far=False, L=10.7):
    """open coal wagon"""
    m = M(); W, c = 1.55, '7a4630'; R = random.Random(4)
    for s in (-1, 1):
        m.box((s * W, 2.15, 0), (.07, 2.1, L - .5), c, 'rust')
        if not far: [m.box((s * (W + .07), 2.15, z), (.1, 2.1, .12), '6b3c28', 'rust', skip='tb') for z in np.linspace(-L / 2 + .3, L / 2 - .3, 9)]
        m.box((s * W, 3.22, 0), (.14, .12, L - .4), '6b3c28', 'rust'); m.box((0, 2.15, s * (L / 2 - .28)), (2 * W, 2.1, .07), c, 'rust')
    n = 3 if far else 8; P = [[((i / 4 * 2 - 1) * (W - .05), 2.95 + (0 if i in (0, 4) or j in (0, n) else .3 + .35 * (i == 2) + R.uniform(-.1, .1)), (j / n - .5) * (L - .7)) for i in range(5)] for j in range(n + 1)]; m.grid(P, '1c1b1b', 'concrete'); m.box((0, 1.05, 0), (2.9, .2, L - .3), DARK, 'rust')
    for z in (-3.1, 3.1): bogie(m, z, far, 1.9, .44)
    ends(m, L, far); return m
def trolley(): # luggage cart
    m = M(); m.box((0, .55, 0), (1.1, .08, 2.2), '7d5c38', 'wood'); [m.add(M().lathe([(0, -.03), (.24, -.03), (.24, .03), (0, .03)], 12, col='2a2a2a', lay='rubber'), (x, .24, z), rotm(0, 0, PI / 2)) for x in (-.5, .5) for z in (-.7, .7)]; m.tube([(-.45, .6, 1.1), (-.45, 1.1, 1.3), (.45, 1.1, 1.3), (.45, .6, 1.1)], .025, 6, '2b5f8a'); R = random.Random(9)
    for k in range(7): d = (R.uniform(.35, .6), R.uniform(.25, .4), R.uniform(.45, .7)); m.box((R.uniform(-.25, .25), .6 + .17 + .33 * (k // 4), -.75 + .5 * (k % 4)), d, R.choice(['b08a5c', '8b2e2a', '2f4f6f', 'c9b48c', '4a5a3a', '3a3a3d']), 'cloth', 0, rotm(0, R.uniform(-.2, .2)), bev=.05)
    return m
def build(piece, K):
    piece('track', [track(), track(True)], ground=0, ao=0); piece('pshed', [shed(), shed(True)], soft=.4); piece('fobside', [fobside(), fobside(True)], ground=0, ao=0); piece('fobroof', fobroof(), ground=0, ao=0); piece('fobcol', fobcol(), soft=.4); piece('ohe', [mast(), mast(True)], ao=0); piece('truss', [truss(), truss(True)], ground=0, ao=0); piece('dropper', dropper(), ground=0, ao=0); piece('pboard', pboard(), soft=.4)
    piece('stn_open', [bay('open'), bay('open', True)], ao=24, reach=2.2, soft=.5); piece('stn_shut', [bay('shut'), bay('shut', True)], ao=24, reach=2.2, soft=.5); piece('stn_end', bayend(), ao=24, soft=.4); piece('stn_mid', [middle(), middle(True)], ao=24, reach=2.5, soft=.5); piece('stn_name', words('RAIPUR JUNCTION', 1.25), ground=0, ao=0)
    piece('coach_red', [coach('a3262b', 'b9bcbf', ac=True), coach('a3262b', 'b9bcbf', True, ac=True)], ao=0); piece('coach_blue', [coach('26467c', '86b3d6'), coach('26467c', '86b3d6', True)], ao=0); piece('loco_wap', [loco('wap'), loco('wap', True)], ao=0); piece('loco_wag', [loco('wag'), loco('wag', True)], ao=0); piece('wagon', [wagon(), wagon(True)], ao=0); piece('trolley', trolley(), soft=.6)
