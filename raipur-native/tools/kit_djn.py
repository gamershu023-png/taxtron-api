"""A second railway station building, for Durg: flat roofs, square openings, a strip of windows behind upright fins, a glass hall with a folded roof.
No free photo with a usable licence was found, so this is our own drawing. It stands on the same plan as the arches of kit_rail.py: bays of 4 m, 16 m deep, a middle of 20 m."""
import math, numpy as np
from mk import M, rotm
PI = math.pi; WALL, BAND, FIN, WHITE, DARK, GLASS, STONE, SLAB = 'efe5cf', '8a3a33', 'c98a5a', 'f4efe4', '3a4046', '3b5058', '6f6a66', 'd9d1c2'
def front(w, W, kind, far): # one bay seen from outside, its wall face at z = 0
    a = 1.5; h = 3.7; t = .4
    for s in (-1, 1): w.box((s * (W / 2 + a) / 2, h / 2, -t / 2), (W / 2 - a, h, t), WALL, 'plaster', skip='tb' + 'lr'[s > 0])
    w.box((0, (h + 5) / 2, -t / 2), (W, 5 - h, t), WALL, 'plaster', skip='rlt')
    for s in (-1, 1): w.box((s * W / 2, .55, .05), (.9, 1.1, .1), STONE, 'stone', skip='bk' + 'lr'[s > 0]); w.box((s * W / 2, 3.05, .09), (.36, 3.9, .18), BAND, 'paint', skip='kb' + 'lr'[s > 0])
    w.box((0, 5.02, .65), (W, .16, 1.5), SLAB, 'concrete', skip='rl'); w.box((0, 5.02, 1.41), (W, .24, .05), BAND, 'paint', skip='rl')      # a long sun shade
    w.face([(-W / 2, 5, 0), (W / 2, 5, 0), (W / 2, 6, 0), (-W / 2, 6, 0)], WALL, 'plaster'); w.face([(-W / 2, 6, -.12), (W / 2, 6, -.12), (W / 2, 8.5, -.12), (-W / 2, 8.5, -.12)], GLASS, 'glass'); w.face([(-W / 2, 8.5, 0), (W / 2, 8.5, 0), (W / 2, 9.5, 0), (-W / 2, 9.5, 0)], WALL, 'plaster')
    w.box((0, 5.98, .03), (W, .1, .34), WHITE, 'paint', skip='rl')
    for k in range(4 if far else 8): n = 4 if far else 8; w.box((-W / 2 + (k + .5) * W / n, 7.3, .16), (.1 if not far else .14, 2.8, .5), FIN, 'paint', skip='k' if not far else 'ktb')
    if not far:
        for y in (6.85, 7.7): w.box((0, y, -.1), (W, .05, .05), WHITE, 'paint', skip='rlk')
    w.box((0, 9.3, .5), (W, .2, 1.3), SLAB, 'concrete', skip='rl'); w.box((0, 9.3, 1.16), (W, .3, .05), BAND, 'paint', skip='rl')
    if far: w.box((0, 9.95, -.1), (W, 1.0, .1), WALL, 'plaster', skip='rlb')
    else:                                                                       # a parapet of concrete blocks with holes
        w.box((0, 9.5, -.08), (W, .2, .16), WALL, 'plaster', skip='rlb'); w.box((0, 10.4, -.08), (W, .12, .24), WHITE, 'paint', skip='rl')
        for k in range(10): w.box((-W / 2 + (k + .5) * .4, 9.97, -.08), (.07, .76, .12), WALL, 'plaster', skip='tb')
        w.box((0, 9.97, -.08), (W, .07, .1), WALL, 'plaster', skip='rl')
    if kind == 'shut':
        w.box((0, .55, -.2), (2.98, 1.1, .2), WALL, 'plaster', skip='b'); w.box((0, 1.12, -.1), (2.98, .08, .5), '5c4a40', 'stone')
        for s in (1, -1): w.face([(-s * 1.5, 1.1, -.2), (s * 1.5, 1.1, -.2), (s * 1.5, 3.7, -.2), (-s * 1.5, 3.7, -.2)], '2f3d46', 'glass')
        if not far: [w.box((x, 2.4, -.17), (.05, 2.6, .05), 'b9c0c4', 'chrome') for x in (-.75, 0, .75)]; w.box((0, 2.9, -.17), (2.98, .05, .05), 'b9c0c4', 'chrome'); w.box((0, 3.45, -.14), (2.9, .42, .06), '1f4e79', 'paint')
def bay(kind, far=False, W=4.0):
    m = M()
    for z, f in ((8, 1), (-8, -1)): w = M(); front(w, W, kind, far); m.add(w, (0, 0, z), rotm(0, 0 if f > 0 else PI))
    m.face([(-W / 2, 4.94, 7.6), (-W / 2, 4.94, -7.6), (W / 2, 4.94, -7.6), (W / 2, 4.94, 7.6)], 'f3efe6', 'plaster'); m.face([(-W / 2, 9.45, 8), (W / 2, 9.45, 8), (W / 2, 9.45, -8), (-W / 2, 9.45, -8)], 'a79f92', 'concrete')
    for z in (-3, 3):
        if not far: m.box((-W / 2, 2.5, z), (.5, 5, .5), 'e3ded3', 'tile' if False else 'stone', skip='tb', bev=.04); m.box((-W / 2, .7, z), (.56, 1.4, .56), BAND, 'stone', skip='b')
        m.box((0, 4.9, z), (1.3, .05, .3), 'f7f4e6', 'light', 2)
    return m
def end():
    m = M(); m.face([(0, 0, 8), (0, 0, -8), (0, 10.4, -8), (0, 10.4, 8)], WALL, 'plaster'); m.face([(-.3, 0, -8), (-.3, 0, 8), (-.3, 4.95, 8), (-.3, 4.95, -8)], WALL, 'plaster'); m.box((.06, .55, 0), (.12, 1.1, 16.2), STONE, 'stone', skip='lb')
    for z in np.linspace(-6, 6, 9): m.box((.2, 7.2, z), (.4, 2.9, .12), FIN, 'paint', skip='l')
    m.box((.03, 7.2, 0), (.06, 2.4, 12.6), GLASS, 'glass', skip='l'); m.box((.3, 5.02, 0), (.6, .2, 17.4), BAND, 'paint', skip='l'); m.box((.3, 9.3, 0), (.6, .26, 17.4), BAND, 'paint', skip='l'); m.box((0, 10.4, 0), (.24, .12, 16.2), WHITE, 'paint')
    return m
def middle(far=False):
    """20 m wide: four tall slabs, glass between them, a wide board for the name, a slab with the clock, a folded roof, a flat porch"""
    m = M()
    for z, f in ((8.4, 1), (-8.0, -1)):
        w = M()
        for x, l in ((-9.3, 1.3), (-3.1, .9), (3.1, .9), (9.3, 1.3)): w.box((x, 6.2 if l > 1 else 4.9, .1), (l, 12.4 if l > 1 else 9.8, 1.1), BAND if l > 1 else WALL, 'plaster', skip='b'); w.box((x, .6, .14), (l + .12, 1.2, 1.2), STONE, 'stone', skip='b')
        for x in (-6.2, 0, 6.2):
            l = 5.1 if x else 5.3
            for s in (1, -1): w.face([(x - s * l / 2, 4.9, 0), (x + s * l / 2, 4.9, 0), (x + s * l / 2, 9.8, 0), (x - s * l / 2, 9.8, 0)], GLASS, 'glass')
            w.box((x, 4.8, 0), (l, .3, .5), WHITE, 'paint', skip='rl')
            if not far: [w.box((x + d, 7.35, .05), (.07, 4.9, .1), 'dfe3e5', 'chrome', skip='tb') for d in np.linspace(-l / 2 + .05, l / 2 - .05, 6)]; [w.box((x, y, .05), (l, .07, .1), 'dfe3e5', 'chrome', skip='rl') for y in (6.1, 7.3, 8.5)]
        w.box((0, 11.1, .0), (17.4, 2.6, .6), WALL, 'plaster', skip='rl'); w.box((0, 9.85, .12), (17.4, .16, .8), FIN, 'paint', skip='rl')
        if f > 0:
            w.box((0, 14.1, .1), (4.4, 3.9, .8), BAND, 'plaster', skip='b'); w.box((0, 16.1, .1), (4.9, .16, 1.2), WHITE, 'paint'); d = M(); d.lathe([(1.3, -.1), (1.3, .02), (1.22, .1), (1.05, .06), (1.05, 0), (0, 0)], 16 if far else 32, (0, 0, 0), 'f7f4ea', 'paint'); [d.box((1.13 * math.sin(a), .1, 1.13 * math.cos(a)), (.08, .03, .08), DARK, 'paint') for a in np.arange(0, 2 * PI, PI / 6)]; w.add(d, (0, 13.55, .55), rotm(PI / 2))
        m.add(w, (0, 0, z), rotm(0, 0 if f > 0 else PI))
    m.face([(-10, 9.75, 8.1), (-10, 9.75, -7.7), (10, 9.75, -7.7), (10, 9.75, 8.1)], 'f3efe6', 'plaster'); n = 8; X = np.linspace(-10.6, 10.6, n + 1); Y = [13.3 if k % 2 else 12.45 for k in range(n + 1)]
    for a, b, ya, yb in zip(X, X[1:], Y, Y[1:]):                                # the folded roof, with an edge in front and behind
        m.face([(a, ya, 10.4), (b, yb, 10.4), (b, yb, -9.8), (a, ya, -9.8)], 'c9c2b4', 'concrete'); m.face([(a, ya - .22, -9.8), (b, yb - .22, -9.8), (b, yb - .22, 10.4), (a, ya - .22, 10.4)], WHITE, 'plaster'); m.face([(a, ya - .22, 10.4), (b, yb - .22, 10.4), (b, yb, 10.4), (a, ya, 10.4)], WHITE, 'paint'); m.face([(b, yb - .22, -9.8), (a, ya - .22, -9.8), (a, ya, -9.8), (b, yb, -9.8)], WHITE, 'paint')
    for s in (-1, 1):
        q = [(s * 9.95, 4.95, 8.4), (s * 9.95, 4.95, -8), (s * 9.95, 12.5, -8), (s * 9.95, 12.5, 8.4)]; m.face(q if s > 0 else q[::-1], WALL, 'plaster'); i = [(s * 9.7, 4.9, 8.1), (s * 9.7, 4.9, -7.7), (s * 9.7, 9.75, -7.7), (s * 9.7, 9.75, 8.1)]; m.face(i[::-1] if s > 0 else i, WALL, 'plaster')
        for z in (-3, 3): m.box((s * 3.1, 4.9, z), (.75, 9.8, .75), 'e3ded3', 'stone', skip='tb', bev=.05); m.box((s * 3.1, .7, z), (.85, 1.4, .85), BAND, 'stone', skip='b')
        m.box((s * 6, 9.7, 0), (2.4, .05, .4), 'f7f4e6', 'light', 2)
    m.box((0, 4.35, 13.3), (20.4, .3, 9.4), WHITE, 'concrete'); m.box((0, 4.35, 18.0), (20.6, .7, .14), BAND, 'paint')
    for x in (-9.3, -3.1, 3.1, 9.3): m.box((x, 2.1, 17.2), (.5, 4.2, .5), 'e3ded3', 'stone', skip='tb', bev=0 if far else .04); m.box((x, .5, 17.2), (.58, 1.0, .58), BAND, 'stone', skip='b'); far or [m.tube([(x, 3.1, 17.2), (x + d * 1.2, 4.2, 17.2)], .06, 6, DARK, 'paint') for d in (-1, 1)]
    for x in (-6, 0, 6): m.box((x, 4.17, 13.3), (1.3, .05, .3), 'f7f4e6', 'light', 2)
    return m
def build(piece, K):
    from kit_rail import words
    for k in ('open', 'shut'): piece('dj_' + k, [bay(k), bay(k, True)], ao=24, reach=2.2, soft=.5)
    piece('dj_end', end(), ao=24, soft=.4); piece('dj_mid', [middle(), middle(True)], ao=24, reach=2.5, soft=.5); piece('dj_name', words('DURG JUNCTION', 1.25), ground=0, ao=0)
