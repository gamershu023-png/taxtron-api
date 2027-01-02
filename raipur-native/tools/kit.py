#!/usr/bin/env python3
"""Models the kit: everything the map places, in metres. Run with a Python that has bpy:  python kit.py <poly haven folder> [names...]
Writes game/data/kit/kit.bin + kit.json. Surfaces: g = shared street material, leaf = foliage cards, or the name of a scanned prop."""
import json, math, random, struct, sys
from pathlib import Path
import numpy as np
from mk import M, L, hx, rotm
HERE = Path(__file__).resolve().parent; OUT = HERE.parent / 'game/data/kit'; PI = math.pi
K = {}                                   # name -> [lod0, lod1...], each a dict surface -> M or arrays
ONWALL = set()
def piece(name, lods, wall=False, **k): K[name] = dict(lods=lods if isinstance(lods, list) else [lods], wall=wall, **k)
DARK, STEEL, CON = '2b2a29', '8d9094', 'b9b2a5'

# ------------------------------------------------------------------ fronts of houses (wall plane z = 0)
def frame(m, w, h, t=.07, d=.06, y0=0, col='ffffff', lay='paint', tint=1, band=True):
    if band: # plaster band round the opening
        for x in (-1, 1): m.box((x * (w / 2 + .05), y0 + h / 2, .018), (.1, h + .2, .036), 'f0ece2', 'plaster', 0, skip='k')
        m.box((0, y0 + h + .05, .018), (w, .1, .036), 'f0ece2', 'plaster', 0, skip='klr')
    for x in (-1, 1): m.box((x * (w / 2 - t / 2), y0 + h / 2, d / 2), (t, h, d), col, lay, tint, skip='k')
    for y in (0, 1): m.box((0, y0 + t / 2 + y * (h - t), d / 2), (w - 2 * t, t, d), col, lay, tint, skip='klr')
def pane(m, w, h, y0=0, z=.008): m.face([(-w / 2, y0, z), (w / 2, y0, z), (w / 2, y0 + h, z), (-w / 2, y0 + h, z)], (1, 1, 1), 'glass', 0, uv=[(0, 0), (1, 0), (1, 1), (0, 1)])
def chh(m, w, y, d=.48, tint=1):
    P = [(-w / 2, y + .07, 0), (w / 2, y + .07, 0), (w / 2, y, d), (-w / 2, y, d)]; q = [(x, a - .07, z) for x, a, z in P]
    m.face(P[::-1] if False else [P[3], P[2], P[1], P[0]], 'ffffff', 'concrete', tint); m.face([q[0], q[1], q[2], q[3]], 'cfcac0', 'concrete', tint); m.face([q[3], q[2], P[2], P[3]], 'ffffff', 'concrete', tint)
    m.face([q[2], q[1], P[1], P[2]], 'ffffff', 'concrete', tint); m.face([q[0], q[3], P[3], P[0]], 'ffffff', 'concrete', tint)
def sill(m, w): m.box((0, -.04, .05), (w + .24, .07, .11), 'd8d2c6', 'concrete', 0, skip='k')
def win_grille(c):
    m = M(); w, h = 1.15, 1.25; pane(m, w, h); frame(m, w, h); sill(m, w); m.box((0, h / 2, .03), (.05, h, .05), 'ffffff', 'paint', 1, skip='k')
    for i in range(9): x = -w / 2 + w * (i + .5) / 9; m.box((x, h / 2, .085), (.014, h, .014), '3a3835', 'paint', 0, skip='ktb')
    for y in (.06, .42, .80, h - .06): m.box((0, y, .085), (w, .018, .018), '3a3835', 'paint', 0, skip='klr')
    if c: chh(m, 1.6, 1.4)
    return m
def win_slide(c):
    m = M(); w, h = 1.7, 1.2; pane(m, w, h); frame(m, w, h, .055, .05); sill(m, w); m.box((-.02, h / 2, .03), (.06, h, .04), 'ffffff', 'paint', 1, skip='k'); m.box((.45, h / 2, .02), (.035, h, .03), 'ffffff', 'paint', 1, skip='k')
    if c: chh(m, 2.1, 1.4)
    return m
def win_wood(c):
    m = M(); w, h = 1.05, 1.25; pane(m, w, h); frame(m, w, h, .08, .07, lay='wood', col='8a5a3a', tint=0); sill(m, w)
    for s in (-1, 1): # open leaves
        R = rotm(0, s * 1.15); p = np.array([s * w / 2, h / 2, .07]) + R @ np.array([s * .25, 0, 0]) * 1.0; q = M(); q.box((0, 0, 0), (.5, h - .1, .035), '7a4c2e', 'wood'); q.box((0, .28, .0), (.34, .46, .05), '93623f', 'wood'); q.box((0, -.28, .0), (.34, .46, .05), '93623f', 'wood'); m.add(q, p, R)
    for y in (.25, .5, .75, 1.0): m.box((0, y, .03), (w, .016, .016), DARK, 'paint', 0, skip='klr')
    if c: chh(m, 1.5, 1.4)
    return m
def winfar(w, h, c): 
    m = M(); pane(m, w, h, 0, .02)
    if c: chh(m, w + .42, 1.4)
    return m
for n, f, w, h in (('win_grille', win_grille, 1.15, 1.25), ('win_slide', win_slide, 1.7, 1.2), ('win_wood', win_wood, 1.05, 1.25)):
    for c in (0, 1): piece(n + ('_c' if c else ''), [f(c), winfar(w, h, c)], True)
m = M(); pane(m, .6, .42); frame(m, .6, .42, .05, .05); [m.box((0, y, .05), (.5, .05, .03), 'd8d4ca', 'paint', 0, rotm(.5), skip='lr') for y in (.1, .2, .3)]; piece('vent', m, True)
m = M(); w, h = 1.0, 2.15 # door with frame, two panelled leaves
frame(m, w + .12, h + .06, .06, .1, lay='wood', col='5b3a24', tint=0)
for s in (-1, 1):
    m.box((s * w / 4, h / 2, .03), (w / 2 - .01, h, .05), 'ffffff', 'wood', 1, skip='k')
    for y, k in ((.42, .6), (1.15, .6), (1.8, .42)): m.box((s * w / 4, y, .06), (w / 2 - .16, k, .025), 'e6e6e6', 'wood', 1, skip='k', bev=.01)
m.tube([(.05, 1.0, .075), (.05, 1.0, .11), (.05, 1.16, .11), (.05, 1.16, .075)], .009, 5, 'c9a24a', 'chrome'); chh(m, 1.7, 2.42, .6, 0)
far = M(); far.box((0, h / 2, .02), (w + .1, h, .05), 'ffffff', 'wood', 1, skip='kb'); piece('door', [m, far], True)
m = M(); [m.box((0, .075 + .15 * i, .5 - .16 * i), (1.5, .15, .96 - .3 * i), 'ffffff', 'concrete', 1, skip='bk') for i in range(3)]; piece('steps', m)
m = M() # steel balcony rail, 1.5 m unit
m.box((0, .98, 0), (1.5, .05, .06), 'ffffff', 'paint', 1); m.box((0, .12, 0), (1.5, .035, .035), 'ffffff', 'paint', 1)
for i in range(12): m.box((-.75 + .125 * (i + .5), .55, 0), (.016, .84, .016), 'ffffff', 'paint', 1, skip='tb')
for i in range(3): m.add(M().lathe([(.05, -.012), (.05, .012)], 10, lay='paint', tint=1, R=rotm(PI / 2)), (-.5 + .5 * i, .55, 0))
far = M(); far.box((0, .98, 0), (1.5, .05, .05), 'ffffff', 'paint', 1, skip='lr'); [far.box((-.6 + .3 * i, .5, 0), (.02, .95, .02), 'ffffff', 'paint', 1, skip='tb') for i in range(5)]; piece('rail_steel', [m, far])
m = M() # pierced concrete screen
m.box((0, .96, 0), (1.5, .08, .14), 'ffffff', 'concrete', 1); m.box((0, .05, 0), (1.5, .1, .1), 'ffffff', 'concrete', 1)
for i in range(6):
    for j in range(3): m.box((-.625 + .25 * i, .24 + .26 * j, 0), (.045, .345, .06), 'ffffff', 'plaster', 1, rotm(0, 0, PI / 4)); m.box((-.625 + .25 * i, .24 + .26 * j, 0), (.045, .345, .06), 'ffffff', 'plaster', 1, rotm(0, 0, -PI / 4))
far = M(); far.box((0, .5, 0), (1.5, 1, .1), 'ffffff', 'plaster', 1); piece('rail_jali', [m, far])
CLOTH = ['c8453a', 'e9e2d0', '2d5f9e', 'd9a92e', '3a7d5a', '8e3f7c', 'd7dde2', 'c96a8a']
def clothes(h0, w):
    m = M(); R = random.Random(4); x = -w / 2
    while x < w / 2 - .2:
        a = R.uniform(.3, .75); hh = R.uniform(.45, .95); P = [[(x + a * i / 4, h0 - hh * j / 3, .03 * math.sin(i * 2.1 + x * 9) * (j / 3 + .3)) for i in range(5)] for j in range(4)]; m.grid(P, R.choice(CLOTH), 'cloth', 0, True); x += a + R.uniform(.03, .12)
    m.tube([(-w / 2, h0, 0), (w / 2, h0, 0)], .006, 3, 'dddddd', caps=False); return m
piece('clothes', clothes(.12, 2.3)); m = clothes(1.75, 3.2); [m.tube([(x, 0, 0), (x, 1.9, 0)], .025, 5, '7c7a75', 'rust') for x in (-1.65, 1.65)]; piece('clothes_roof', m)
def leafball(m, c, r, n, col, seed=1, size=.16):
    R = random.Random(seed)
    for _ in range(n):
        d = np.array([R.gauss(0, 1), R.gauss(0, 1) * .8 + .35, R.gauss(0, 1)]); d /= np.linalg.norm(d); p = np.asarray(c) + d * r * R.uniform(.55, 1); t = np.cross(d, (R.gauss(0, 1), R.gauss(0, 1), R.gauss(0, 1))); t /= np.linalg.norm(t) or 1; b = np.cross(d, t) * .5 + d * .8; b /= np.linalg.norm(b); s = size * R.uniform(.7, 1.3); k = R.uniform(.75, 1.2); cc = np.clip(hx(col) * k, 0, 1)
        q = [p - t * s * .28, p + b * s * .45 - t * 0, p + t * s * .28, p + b * s]; q = [p, p + t * s * .3 + b * s * .5, p + b * s, p - t * s * .3 + b * s * .5]
        m.face(q, cc, 'paint', 0, [d] * 4); m.face(q[::-1], cc * .8, 'paint', 0, [d] * 4)
m = M()
for i, x in enumerate((-.42, 0, .4)): m.lathe([(.09, 0), (.12, .2), (.13, .2), (.13, .23), (.1, .22)], 9, (x, 0, 0), ['a5512f', 'b9b2a5', 'a5512f'][i], 'concrete'); leafball(m, (x, .36, 0), .17, 34, ['4f7d33', '3f6b2c', '5d8a3a'][i], i)
piece('pots', m); m = M(); m.box((0, .16, .05), (.3, .4, .1), 'd9d6cc', 'paint', 0, skip='k', bev=.01); m.box((0, .2, .105), (.18, .14, .01), '222222', 'glass'); m.tube([(0, -.05, .04), (0, -1.0, .04)], .014, 5, '555555'); m.tube([(.08, .36, .04), (.08, 1.5, .04)], .012, 5, '222222', 'rubber'); piece('meter', m, True)
m = M(); m.tube([(0, 0, .05), (0, 3, .05)], .045, 7, 'ffffff', 'paint', 1, False); [m.box((0, y, .03), (.13, .03, .07), '6b6a66', 'rust', 0, skip='k') for y in (.5, 1.6, 2.7)]; piece('pipe', m, True)
m = M() # steel gate, two leaves, 2.6 m
for s in (-1, 1):
    q = M(); q.box((0, .95, 0), (1.27, .05, .05), 'ffffff', 'paint', 1); q.box((0, .1, 0), (1.27, .05, .05), 'ffffff', 'paint', 1); q.box((0, .55, 0), (1.22, .035, .03), 'ffffff', 'paint', 1); [q.box((x, .68, 0), (.045, 1.3, .045), 'ffffff', 'paint', 1) for x in (-.61, .61)]
    q.box((0, .32, 0), (1.2, .42, .012), 'dcdcdc', 'paint', 1)
    for i in range(10): x = -.54 + .12 * i; t = 1.18 + .14 * math.sin(PI * (i + .5) / 10); q.box((x, (t + .55) / 2, 0), (.018, t - .55, .018), 'ffffff', 'paint', 1, skip='b'); q.lathe([(.0, 0), (.02, .03), (0, .1)], 4, (x, t, 0), 'c9a24a', 'chrome')
    m.add(q, (s * .655, 0, 0), rotm(0, 0 if s < 0 else 0))
m.box((0, .75, .04), (.2, .05, .04), '333333'); piece('gate', m)

# ------------------------------------------------------------------ shops, 3.05 m bay, interior behind z = 0
def shell(m, w=3.05, h=2.95, d=2.6, back=True):
    c = 'ffffff'; W = w / 2
    m.face([(-W, 0, 0), (W, 0, 0), (W, 0, -d), (-W, 0, -d)], 'b9b0a2', 'stone'); m.face([(-W, h, -d), (W, h, -d), (W, h, 0), (-W, h, 0)], 'd9d5cb', 'plaster')
    m.face([(-W, 0, 0), (-W, 0, -d), (-W, h, -d), (-W, h, 0)], c, 'plaster', 1); m.face([(W, 0, -d), (W, 0, 0), (W, h, 0), (W, h, -d)], c, 'plaster', 1)
    if back: m.face([(-W, 0, -d), (W, 0, -d), (W, h, -d), (-W, h, -d)], c, 'plaster', 1)
    for x in (-1, 1): m.box((x * (W - .09), h / 2, .03), (.18, h, .1), 'ffffff', 'plaster', 1, skip='k')
    m.box((0, h - .14, -.05), (w - .36, .28, .3), '9a9b98', 'shutter', 0, skip='k')        # the rolled-up shutter's box
    for x in (-1, 1): m.box((x * (W - .2), h / 2, .0), (.05, h, .06), '5b5d5e', 'paint')
def goods(m, x0, x1, y0, y1, z, k=0, n=(0, 0, 1)): 
    w = x1 - x0; m.face([(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)], 'ffffff', 'goods', 0, uv=[(k, 0), (k + w / 2.6, 0), (k + w / 2.6, 1), (k, 1)])
def shelves(m, x, z, w, r, k, h=2.1):
    q = M()
    for i in range(6): q.box((0, .1 + i * h / 5, 0), (w, .025, .3), 'd8d3c6', 'paint', 0, skip='k')
    for s in (-1, 1): q.box((s * w / 2, h / 2 + .1, 0), (.03, h, .3), '8a8378', 'paint')
    for i in range(5): y = .115 + i * h / 5; q.face([(-w / 2, y, .07), (w / 2, y, .07), (w / 2, y + h / 5 - .07, .07), (-w / 2, y + h / 5 - .07, .07)], 'ffffff', 'goods', 0, uv=[(k, i / 5), (k + w / 2.6, i / 5), (k + w / 2.6, i / 5 + .2), (k, i / 5 + .2)])
    m.add(q, (x, 0, z), rotm(0, r))
def lampin(m, z=-1.2): m.box((0, 2.72, z), (1.2, .05, .06), 'fff6e0', 'light')
def person_behind(m, x, z): pass
def shop_a():
    m = M(); shell(m); shelves(m, 0, -2.42, 2.7, 0, 0); shelves(m, -1.33, -1.35, 1.7, PI / 2, 1); shelves(m, 1.33, -1.35, 1.7, -PI / 2, 2); lampin(m)
    m.box((.25, .48, -.62), (2.0, .96, .55), 'c9b58e', 'wood'); m.box((.25, .99, -.62), (2.1, .05, .62), 'e8e4da', 'stone'); m.box((.25, .5, -.335), (1.8, .7, .012), 'ffffff', 'goods')
    R = random.Random(2); [m.lathe([(.07, 0), (.075, .18), (.06, .2), (.06, .24), (0, .24)], 8, (-.6 + .17 * i, 1.015, -.52), R.choice(['c8453a', 'd9a92e', 'a8c9d8', 'e9e2d0', '8fbf5a']), 'paint') for i in range(8)]
    for i in range(7): m.grid([[(-1.1 + i * .36, 2.5, -.2), (-.9 + i * .36, 2.5, -.2)], [(-1.1 + i * .36, 1.85, -.2), (-.9 + i * .36, 1.85, -.2)]], R.choice(CLOTH), 'goods', 0, True, smooth=False)   # strips of packets hanging in the opening
    return m
def shop_b(): # cloth, tailor
    m = M(); shell(m); lampin(m); R = random.Random(5)
    for side in (-1, 1):
        for i in range(9): m.grid([[(side * 1.38, 2.3 - j * .45, -.3 - .24 * i - .2 * k_) for k_ in (0, 1)] for j in range(4)], R.choice(CLOTH), 'cloth', 0, True, smooth=False)
    for i in range(6):
        for j in range(8): m.box((-1.1 + .44 * i, .35 + .2 * j, -2.4), (.4, .17, .32), R.choice(CLOTH + ['f0e6d0', '5a7fae', 'b85c38']), 'cloth', bev=.03)
    m.box((0, .42, -1.3), (2.2, .1, .9), 'e8e0cc', 'cloth', bev=.03); m.box((0, .2, -1.3), (2.1, .36, .8), '8a6a48', 'wood')
    for x in (-.95, 1.0): m.lathe([(.11, .9), (.15, 1.15), (.11, 1.3), (.17, 1.55), (.05, 1.64), (.05, 1.72)], 10, (x, 0, -.35), R.choice(CLOTH), 'cloth'); m.tube([(x, 0, -.35), (x, .9, -.35)], .02, 5, STEEL, 'chrome')
    return m
def shop_c(): # sweets and snacks with a glass counter
    m = M(); shell(m); lampin(m); shelves(m, -.5, -2.42, 1.7, 0, 3, 1.9); R = random.Random(8)
    m.box((-.1, .5, -.5), (2.3, 1.0, .6), 'b5362b', 'paint', 0, bev=.02); m.box((-.1, .62, -.19), (2.1, .62, .01), 'ffffff', 'goods'); m.box((-.1, 1.02, -.5), (2.4, .04, .66), 'd9dde0', 'chrome')
    for i in range(4):
        for j in range(2): m.lathe([(.14, 0), (.2, .05), (.19, .05), (0, .13)], 9, (-.9 + .46 * i, 1.04, -.35 - .3 * j), R.choice(['d98a2b', 'e8c25a', 'f0e2c0', 'a8522a', 'c96a2a']), 'paint')
    m.lathe([(.0, .8), (.2, .8), (.32, .98), (.33, 1.0)], 12, (1.2, 0, .1), '3a3a3a', 'rust'); m.box((1.2, .4, .1), (.6, .8, .6), '6e6a64', 'rust') # kadhai on a stove
    for x in (.7, 1.1): m.box((x, 1.4, -2.3), (.32, 1.9, .5), 'd8dde0', 'paint', bev=.03)
    return m
def shutter(m, y0, z=-.02): 
    w = 2.6; h = 2.7; P = []
    m.face([(-w / 2, y0, z), (w / 2, y0, z), (w / 2, h, z), (-w / 2, h, z)], 'ffffff', 'shutter', 1); m.box((0, y0 + .03, z + .02), (w, .07, .05), '55585a', 'paint'); [m.box((x, y0 + .2, z + .02), (.12, .03, .03), 'b9bcbd', 'chrome') for x in (-.7, .7)]
def shop_shut():
    m = M(); W = 3.05 / 2; shutter(m, 0); [m.box((x * (W - .1), 1.47, .03), (.2, 2.95, .1), 'f0ece2', 'plaster', 1, skip='k') for x in (-1, 1)]; m.box((0, 2.83, .02), (2.66, .25, .09), '9a9b98', 'paint', 0, skip='k'); return m
def shopfar(k): # a real recess with a few big shapes, so a far shop reads as a shop and not as a picture
    m = M(); W = 1.525; d = 2.0
    if k == 3: m.face([(-1.52, 0, -.02), (1.52, 0, -.02), (1.52, 2.95, -.02), (-1.52, 2.95, -.02)], 'ffffff', 'shutter', 1); return m
    m.face([(-W, 0, 0), (W, 0, 0), (W, 0, -d), (-W, 0, -d)], '8f887c', 'stone'); m.face([(-W, 2.95, -d), (W, 2.95, -d), (W, 2.95, 0), (-W, 2.95, 0)], '8d8a82', 'plaster')
    m.face([(-W, 0, 0), (-W, 0, -d), (-W, 2.95, -d), (-W, 2.95, 0)], 'b0aca4', 'plaster', 1); m.face([(W, 0, -d), (W, 0, 0), (W, 2.95, 0), (W, 2.95, -d)], 'b0aca4', 'plaster', 1); m.face([(-W, 0, -d), (W, 0, -d), (W, 2.95, -d), (-W, 2.95, -d)], 'a09c94', 'plaster', 1)
    for x in (-1, 1): m.face([(x * (W - .09) - .09, 0, .08), (x * (W - .09) + .09, 0, .08), (x * (W - .09) + .09, 2.95, .08), (x * (W - .09) - .09, 2.95, .08)], 'ffffff', 'plaster', 1)
    m.face([(-1.35, 2.67, .06), (1.35, 2.67, .06), (1.35, 2.95, .06), (-1.35, 2.95, .06)], '9a9b98', 'shutter'); R = random.Random(k)
    if k == 1:
        for i in range(5): m.face([(-1.1 + .44 * i, .3, -1.9), (-.7 + .44 * i, .3, -1.9), (-.7 + .44 * i, 1.9, -1.9), (-1.1 + .44 * i, 1.9, -1.9)], R.choice(CLOTH), 'cloth')
        m.box((0, .22, -1.2), (2.2, .44, .8), 'c9c0ac', 'cloth', skip='k')
    else:
        m.face([(-1.3, .2, -1.9), (1.3, .2, -1.9), (1.3, 2.2, -1.9), (-1.3, 2.2, -1.9)], '8c8780', 'goods', 0, uv=[(k * .37, 0), (k * .37 + 1, 0), (k * .37 + 1, 1), (k * .37, 1)])
        m.box((.1, .5, -.6), (2.1, 1.0, .55), 'c9b58e' if k == 0 else 'b5362b', 'wood' if k == 0 else 'paint', skip='k')
    return m
for k, (n, f) in enumerate((('shop_a', shop_a), ('shop_b', shop_b), ('shop_c', shop_c), ('shop_shut', shop_shut))): piece(n, [f(), shopfar(k)], 'in')
m = M(); W, H_ = 2.95, .82; z = .1; T = lambda y: z + .1 * y # the board leans out a little
m.face([(-W / 2, 0, T(0)), (W / 2, 0, T(0)), (W / 2, H_, T(1)), (-W / 2, H_, T(1))], 'ffffff', 'sign', 0, uv=[(0, 1), (1, 1), (1, 0), (0, 0)]); fr = M(); fr.box((0, -.02, .05), (W + .06, .05, .14), DARK); fr.box((0, H_ + .02, .1), (W + .06, .05, .24), DARK); [fr.box((s * (W / 2 + .015), H_ / 2, .075), (.035, H_, .19), DARK) for s in (-1, 1)]; far = M(); far.f = list(m.f); m.add(fr)
for x in (-.9, 0, .9): m.tube([(x, H_ + .03, .1), (x, H_ + .2, .25), (x, H_ + .17, .5)], .012, 4, DARK); m.lathe([(.07, -.05), (.03, .03)], 7, (x, H_ + .16, .5), '30302f'); m.lathe([(0, -.045), (.05, -.045)], 7, (x, H_ + .16, .5), 'fff0c8', 'light')
piece('sign', [m, far], True)
m = M(); d = 1.35 # cloth awning
P = [[(-1.5 + 3 * i / 10, .06 - .5 * (j / 5) - .05 * math.sin(PI * j / 5) * (1 + .4 * math.sin(i * 1.7)), d * j / 5) for i in range(11)] for j in range(6)]; m.grid(P, 'ffffff', 'cloth', 1, True, 3); m.grid([[(-1.5 + 3 * i / 20, -.44 - k_ * (.16 + .05 * (i % 2)), d + .005) for i in range(21)] for k_ in (0, 1)], 'e4e4e4', 'cloth', 1, True, 3); [m.tube([(x, -2.72, d - .05), (x, -.46, d - .05)], .022, 5, '8a8d90', 'rust') for x in (-1.42, 1.42)]
piece('awning', m)
def sacks():
    m = M(); R = random.Random(3)
    for i, c in enumerate(('d9c39a', 'c9ab73', 'e0d2b0')): x = -.5 + .5 * i; m.lathe([(.16, 0), (.23, .08), (.24, .3), (.21, .46), (.24, .52), (.2, .5)], 10, (x, 0, R.uniform(-.08, .08)), c, 'cloth'); m.lathe([(.2, .47), (.1, .54), (0, .57)], 10, (x, 0, 0), ['c8a03a', 'efe6d2', 'a5522a'][i], 'paint')
    return m
piece('sacks', sacks())

# ------------------------------------------------------------------ roofs
m = M(); R = .62; prof = [(R * .97, 0), (R, .03)]
for i in range(6): y = .1 + .15 * i; prof += [(R, y), (R + .025, y + .03), (R + .025, y + .06), (R, y + .09)]
prof += [(R, 1.06), (R * .9, 1.2), (R * .5, 1.36), (.24, 1.4), (.24, 1.47), (.0, 1.49)]
m.lathe(prof, 18, (0, 0, 0), 'ffffff', 'paint', 1); m.tube([(R - .02, .1, 0), (R + .2, .1, 0), (R + .2, -.1, 0)], .03, 5, 'd9d6cf'); far = M(); far.lathe([(R, 0), (R, 1.08), (.24, 1.4), (0, 1.47)], 9, (0, 0, 0), 'ffffff', 'paint', 1); piece('tank', [m, far])
m = M(); Rr = rotm(-.75); m.add(M().lathe([(.0, 0), (.18, .015), (.32, .055), (.42, .11)], 14, lay='paint', col='d5d8da'), (0, .75, 0), Rr @ rotm(PI / 2)); m.add(M().lathe([(.43, .112), (.32, .05), (.18, .01), (0, -.005)], 14, lay='paint', col='9fa3a6'), (0, .75, 0), Rr @ rotm(PI / 2))
m.tube([(0, .55, .1), (0, .9, .5)], .012, 4, STEEL); m.box((0, .93, .5), (.06, .06, .12), 'e5e5e5'); m.tube([(0, 0, -.05), (0, .7, -.05)], .025, 5, STEEL, 'rust'); m.box((0, .01, -.05), (.4, .03, .4), STEEL, 'rust'); piece('dish', m)
m = M(); q = M(); q.box((0, 0, 0), (1.7, .05, 1.5), '20242c', 'glass', bev=.01); [q.tube([(-.8 + .11 * i, .05, -.72), (-.8 + .11 * i, .05, .72)], .028, 5, '1b2340', 'chrome') for i in range(15)]; m.add(q, (0, .75, .1), rotm(.55)); m.add(M().lathe([(0, -.95), (.24, -.95), (.25, -.9), (.25, .9), (.24, .95), (0, .95)], 12, lay='paint', col='dfe2e4'), (0, 1.35, -.72), rotm(0, 0, PI / 2)); [m.tube([(x, 0, z_), (x, h_, z_)], .025, 4, '6d6f72', 'rust') for x in (-.75, .75) for z_, h_ in ((-.72, 1.15), (.7, .35))]; piece('heater', m)
m = M(); R_ = random.Random(9); [m.box((R_.uniform(-.6, .6), .05 + .1 * i, R_.uniform(-.3, .3)), (R_.uniform(.8, 1.7), .06, .12), '8b6a45', 'wood', 0, rotm(0, R_.uniform(-.4, .4))) for i in range(5)]; m.box((.5, .2, .75), (.5, .4, .4), '9a9388', 'rust'); [m.box((-.6 + .24 * (i % 3), .05 + .08 * (i // 3), .8), (.22, .07, .1), 'a5502f', 'brick') for i in range(8)]; piece('junk', m)
m = M() # telephone mast, 15 m lattice
hT = 15
for a in range(4):
    x, z_ = (.9 * (1 if a in (0, 1) else -1), .9 * (1 if a in (1, 2) else -1)); m.tube([(x, 0, z_), (x * .3, hT, z_ * .3)], .045, 4, 'c7442e' if a % 2 else 'e6e3dc')
for i in range(12):
    k0, k1 = 1 - .7 * i / 12, 1 - .7 * (i + 1) / 12; c = [(.9, -.9), (.9, .9), (-.9, .9), (-.9, -.9)]
    for a in range(4): p, q = c[a], c[(a + 1) % 4]; m.tube([(p[0] * k0, hT * i / 12, p[1] * k0), (q[0] * k1, hT * (i + 1) / 12, q[1] * k1)], .02, 3, 'c7442e' if i % 4 < 2 else 'e6e3dc', caps=False); m.tube([(p[0] * k0, hT * i / 12, p[1] * k0), (q[0] * k0, hT * i / 12, q[1] * k0)], .02, 3, 'c7442e' if i % 4 < 2 else 'e6e3dc', caps=False)
for a in range(3): r = rotm(0, a * 2.094); m.box(r @ np.array([0, hT - 1.2, .75]), (.28, 1.9, .12), 'e9eaea', r=r, bev=.02)
m.lathe([(0, 0), (.42, 0), (.42, .22), (0, .22)], 14, (0, hT - 3, .5), 'e9eaea', R=rotm(PI / 2)); piece('tower', m)
m = M(); R_ = random.Random(1); [m.tube([(x, 0, z_), (x + R_.uniform(-.05, .05), R_.uniform(.45, .8), z_ + R_.uniform(-.05, .05))], .009, 4, '7a4630', 'rust') for x in (-.1, .1) for z_ in (-.1, .1)]; piece('rebar', m)

# ------------------------------------------------------------------ street
def pole():
    m = M(); m.box((0, 4.3, 0), (.2, 8.6, .17), 'c2bbae', 'concrete'); [m.box((0, 1.3 + .75 * i, .0), (.09, .42, .176), '8f897e', 'concrete') for i in range(9)]
    m.box((0, 7.95, .0), (1.35, .07, .09), '7d7f80', 'rust'); m.box((0, 7.0, .0), (.5, .06, .24), '7d7f80', 'rust'); m.tube([(0, 8.5, 0), (0, 8.35, 0)], .02, 4, STEEL)
    for x, y in ((-.55, 7.99), (.55, 7.99), (0, 8.6)): m.lathe([(.02, -.05), (.045, 0), (.03, .03), (.05, .05), (.02, .1)], 7, (x, y - .02, 0), '7a3f24', 'paint')
    m.box((.0, 1.9, .1), (.2, .26, .02), 'f3c614', 'paint'); m.box((0, 5.5, .15), (.32, .4, .2), '8a9091', 'rust', bev=.01); R = random.Random(2)
    for i in range(3): m.tube([(.1, 5.7, .1), (.25 + .1 * i, 5.2 - .2 * i, .2), (.1, 6.2, .12), (0, 6.95, .1)], .012, 4, '1a1a1a', 'rubber', caps=False)
    return m
# wires run along local z? the arm must cross the road's line: the map gives yaw along the road, so the arm on x is right
far = M(); far.box((0, 4.3, 0), (.2, 8.6, .17), 'c2bbae', 'concrete', skip='b'); far.box((0, 7.95, 0), (1.35, .08, .09), '7d7f80', 'rust', skip='lr'); piece('pole', [pole(), far])
m = M(); m.tube([(0, 6.3, .08), (0, 6.9, .5), (0, 7.05, 1.3)], .03, 6, 'a9adaf', 'paint'); m.box((0, 7.02, 1.55), (.2, .08, .6), '8e9396', 'paint', 0, rotm(-.12), bev=.02); m.box((0, 6.975, 1.56), (.15, .02, .48), 'fff2d4', 'light', 0, rotm(-.12)); piece('lamp_arm', m)
m = M(); m.lathe([(.16, 0), (.16, .5), (.08, .55), (.05, 8.6)], 9, (0, 0, 0), '9fa4a7', 'paint')
for s in (-1, 1): m.tube([(0, 8.5, 0), (s * .6, 9.0, 0), (s * 1.5, 9.15, 0)], .035, 6, '9fa4a7'); m.box((s * 1.75, 9.13, 0), (.7, .08, .24), '7f8588', 'paint', bev=.02); m.box((s * 1.75, 9.085, 0), (.55, .02, .18), 'fff2d4', 'light')
piece('lamp_tall', m)
m = M() # transformer on two poles
for x in (-1.1, 1.1): m.box((x, 3.6, 0), (.2, 7.2, .2), 'c2bbae', 'concrete')
for y, d_ in ((2.9, .5), (6.9, .1), (5.6, .1)): m.box((0, y, 0), (2.6, .12, d_), '7d7f80', 'rust')
m.box((0, 3.55, 0), (.95, 1.1, .6), '6f7f86', 'paint', bev=.03); [m.box((-.4 + .1 * i, 3.5, .36 * s), (.02, .85, .14), '6f7f86') for i in range(9) for s in (-1, 1)]; m.add(M().lathe([(0, -.35), (.13, -.35), (.13, .35), (0, .35)], 10, col='6f7f86'), (0, 4.35, -.1), rotm(0, 0, PI / 2))
for x in (-.3, 0, .3): m.lathe([(.06, 0), (.03, .05), (.06, .1), (.03, .15), (.05, .2), (.015, .3)], 7, (x, 4.1, .15), '7a3f24'); m.tube([(x, 4.4, .15), (x * 1.6, 5.1, .1), (x * 2, 5.6, 0), (x * 2.4, 6.9, 0)], .01, 3, '1a1a1a', caps=False)
for s in (-1, 1): [m.box((x, .9, s * 1.0), (.05, 1.8, .05), '4d6b58', 'paint') for x in (-1.5, 0, 1.5)]; [m.box((0, y, s * 1.0), (3, .04, .04), '4d6b58') for y in (.3, 1.7)]; [m.box((-1.4 + .2 * i, 1, s * 1.0), (.015, 1.4, .015), '4d6b58', skip='tb') for i in range(15)]
m.box((0, 1.3, 1.03), (.4, .3, .01), 'e8c51d'); piece('transformer', m)
m = M(); m.box((0, .9, 0), (1.5, .04, .04), 'ffffff', tint=1); m.box((0, .15, 0), (1.5, .04, .04), 'ffffff', tint=1); m.box((-.74, .5, 0), (.05, 1.0, .05), 'ffffff', tint=1); [m.box((-.6 + .15 * i, .52, 0), (.018, .92, .018), 'ffffff', tint=1, skip='b') for i in range(9)]; far = M(); [far.box((0, y, 0), (1.5, .05, .04), 'ffffff', tint=1, skip='lr') for y in (.15, .9)]; [far.box((-.6 + .3 * i, .5, 0), (.02, .9, .02), 'ffffff', tint=1, skip='tb') for i in range(5)]; piece('fence', [m, far])
m = M(); [m.box((0, .45, -.16 + .16 * i), (1.6, .05, .13), 'b5ab9a', 'concrete', bev=.01) for i in range(3)]; [m.box((0, .68 + .17 * i, -.27 - .03 * i), (1.6, .13, .05), 'b5ab9a', 'concrete', bev=.01) for i in range(2)]; [m.box((x, .22, 0), (.12, .44, .42), 'a79d8c', 'concrete') for x in (-.6, .6)]; [m.box((x, .62, -.3), (.08, .5, .06), 'a79d8c', 'concrete') for x in (-.6, .6)]; piece('bench', m)
m = M()
for s, c in ((-1, '2f7d46'), (1, '2b5fa3')): m.lathe([(.2, .25), (.24, .75), (.25, .77), (.17, .9), (.0, .95)], 12, (s * .32, 0, 0), c, 'paint'); m.face([(s * .32 - .12, .72, .2), (s * .32 + .12, .72, .2), (s * .32 + .1, .84, .17), (s * .32 - .1, .84, .17)], '101010', 'rubber')
m.tube([(-.62, 0, 0), (-.62, .9, 0), (.62, .9, 0), (.62, 0, 0)], .022, 6, '6d7073', 'rust'); m.tube([(0, 0, 0), (0, .9, 0)], .022, 6, '6d7073', 'rust'); piece('bin', m)
m = M(); [m.box((-.8 + .4 * i + .0, .85, 0), (.4, .3, .03), 'e0b21a' if i % 2 else '1d1d1d') for i in range(5)]; [m.box((-.8 + .4 * i, .42, 0), (.4, .18, .03), '1d1d1d' if i % 2 else 'e0b21a') for i in range(5)]; [m.tube([(x, 1.05, 0), (x, .05, z_)], .022, 5, 'd0a51a') for x in (-.98, .98) for z_ in (-.3, .3)]; piece('barricade', m)
m = M(); m.lathe([(.11, 0), (.11, .75), (.14, .78), (.07, .85), (.05, 1.1), (0, 1.12)], 10, (0, .1, 0), '4c6f52', 'rust'); m.box((0, .05, 0), (1.3, .1, 1.3), CON, 'concrete'); m.tube([(0, .7, .1), (0, .66, .34), (0, .55, .36)], .04, 7, '4c6f52', 'rust'); m.tube([(0, 1.12, 0), (0, 1.3, -.2), (0, .95, -.8)], .02, 5, '5a5a58', 'rust'); piece('handpump', m)
def heap(r, h, col, lay, seed, n=16):
    m = M(); R = np.random.default_rng(seed); ph = R.uniform(0, 6, 4); P = [[((r * i / 6) * (1 + .18 * math.sin(3 * t + ph[0]) + .1 * math.sin(5 * t + ph[1])) * math.cos(t), h * max(0, (1 - (i / 6) ** 1.25)) + (.04 * math.sin(7 * t + i) if 0 < i < 6 else 0) - (.02 if i == 6 else 0), (r * i / 6) * (1 + .18 * math.sin(3 * t + ph[0]) + .1 * math.sin(5 * t + ph[1])) * math.sin(t)) for t in np.linspace(0, 2 * PI, n + 1)] for i in range(7)]; m.grid(P, col, lay); 
    for k in range(len(m.f)):
        p, nn, uv, c, l, t = m.f[k]
        if nn.mean(0)[1] < 0: m.f[k] = (p[::-1], -nn[::-1], uv[::-1], c, l, t)
        m.f[k] = m.f[k][:2] + (m.f[k][0][:, [0, 2]],) + m.f[k][3:]
    return m
piece('sandpile', heap(1.35, .75, 'c9a878', 'concrete', 1)); m = heap(1.1, .35, '9a8c7a', 'concrete', 4); R_ = random.Random(6); [m.box((R_.uniform(-.9, .9), R_.uniform(.05, .3), R_.uniform(-.9, .9)), (R_.uniform(.1, .25), .08, .11), R_.choice(['a5502f', '8f8a80', 'b9b2a5']), 'concrete', 0, rotm(R_.uniform(-1, 1), R_.uniform(0, 3), R_.uniform(-.6, .6))) for _ in range(26)]; piece('rubble', m)
m = M(); R_ = random.Random(3)
for y in range(7):
    for x in range(6 - (y > 4) * 2):
        for z_ in range(2): m.box((-.62 + .24 * x + R_.uniform(-.01, .01), .04 + .08 * y, -.13 + .26 * z_), (.225, .072, .235), R_.choice(['a5502f', 'b05a36', '94452a', 'aa5a3c']), 'concrete', skip='b' if y else '')
piece('bricks', m)
def wheel_spoke(r, w=.03, n=12, col='8a5a34'):
    q = M(); q.add(M().lathe([(r - .05, -w), (r, -w), (r, w), (r - .05, w), (r - .05, -w)], 20, col='242424', lay='rubber'), (0, 0, 0), rotm(0, 0, PI / 2)); q.add(M().lathe([(0, -.07), (.05, -.07), (.05, .07), (0, .07)], 8, col=col), (0, 0, 0), rotm(0, 0, PI / 2)); [q.tube([(0, .04 * math.sin(a), .04 * math.cos(a)), (0, (r - .04) * math.sin(a), (r - .04) * math.cos(a))], .006, 3, 'a9abad', 'chrome', caps=False) for a in np.linspace(0, 2 * PI, n, False)]; return q
def thela(kind): # four-wheeled handcart
    m = M(); m.box((0, .78, 0), (1.9, .05, 1.05), '9a7448', 'wood'); [m.box((0, .84, z_), (1.9, .12, .03), 'b5512a' if kind else '2f6d8f') for z_ in (-.52, .52)]; [m.box((x, .84, 0), (.03, .12, 1.05), 'b5512a' if kind else '2f6d8f') for x in (-.95, .95)]
    for x in (-.62, .62):
        m.tube([(x, .33, -.56), (x, .33, .56)], .018, 5, DARK); [m.add(wheel_spoke(.33), (x, .33, z_), rotm(0, PI / 2)) for z_ in (-.5, .5)]; [m.box((x, .55, z_), (.05, .45, .05), '7d5c38', 'wood') for z_ in (-.38, .38)]
    [m.tube([(.95, .8, z_), (1.4, .88, z_)], .022, 5, '7d5c38', 'wood') for z_ in (-.3, .3)]; m.tube([(1.4, .88, -.3), (1.4, .88, .3)], .022, 5, '7d5c38', 'wood')
    R = random.Random(kind + 3); pal = [['d98a1e', 1, .07], ['c1272d', 1, .05], ['7fa33a', 1, .06], ['e0b92c', 1, .065], ['f0dca0', 1, .05], ['5d1f45', 1, .05]] if kind == 0 else [['6b2a63', 1, .06], ['c1272d', 1, .045], ['4f8a2f', 1, .05], ['d9d2b4', 1, .05], ['d8701f', 1, .035], ['87a83a', 1, .045]]
    for i, (c, _, r) in enumerate(pal): # little heaps
        cx, cz = -.66 + .64 * (i % 3), -.24 + .48 * (i // 3)
        for lv, k in ((0, 3), (1, 2), (2, 1)):
            for a in range(k):
                for b in range(k): m.lathe([(0, -r), (r * .87, -r * .5), (r, 0), (r * .87, r * .5), (0, r)], 6, (cx + (a - (k - 1) / 2) * r * 2.05 + R.uniform(-.008, .008), .81 + r + lv * r * 1.45, cz + (b - (k - 1) / 2) * r * 2.05), np.clip(hx(c) * R.uniform(.82, 1.12), 0, 1))
    if kind == 0: [m.tube([(x, .8, z_), (x, 2.15, z_)], .018, 5, '7d7f80', 'rust') for x in (-.9, .9) for z_ in (-.5, .5)]; m.grid([[(-1.1 + 2.2 * i / 6, 2.18 - .09 * math.sin(PI * i / 6) * math.sin(PI * j / 4) + .1 * math.sin(PI * j / 4), -.75 + 1.5 * j / 4) for i in range(7)] for j in range(5)], '2f6f9f', 'cloth', 0, True, 2)
    m.box((.55, 1.0, .1), (.28, .2, .2), '8f9496', 'chrome', bev=.02) if kind else None
    return m
piece('thela_fruit', thela(0)); piece('thela_veg', thela(1))
m = M(); g1 = '2e6e8e' # gumti: tin tea and pan kiosk on legs
m.box((0, .45, 0), (2.0, .08, 1.5), '7d5c38', 'wood'); [m.box((x, .2, z_), (.08, .42, .08), '555555', 'rust') for x in (-.9, .9) for z_ in (-.65, .65)]
m.box((0, 1.45, -.73), (2, 2, .04), g1, 'corrugated'); [m.box((s * .98, 1.45, 0), (.04, 2, 1.5), g1, 'corrugated') for s in (-1, 1)]; m.box((0, .85, .73), (2, .76, .04), g1, 'corrugated'); m.box((0, 1.26, .8), (2.1, .05, .45), 'c9b58e', 'wood')
m.box((0, 2.5, .25), (2.4, .05, 2.3), '9aa0a2', 'corrugated', 0, rotm(.1)); m.face([(-1, 2.1, .76), (1, 2.1, .76), (1, 2.45, .8), (-1, 2.45, .8)], 'b81f2a'); R_ = random.Random(12)
for i in range(9): m.grid([[(-.9 + i * .2, 2.1, .74), (-.76 + i * .2, 2.1, .74)], [(-.9 + i * .2, 1.6, .76), (-.76 + i * .2, 1.6, .76)]], R_.choice(CLOTH), 'goods', 0, True, smooth=False)
for i in range(7): m.lathe([(.07, 0), (.075, .17), (.06, .2), (.065, .24), (0, .25)], 8, (-.8 + .18 * i, 1.285, .78), R_.choice(['d9a92e', 'a8522a', 'e9e2d0', 'c8453a', 'a8c9d8']))
shelves(m, 0, -.55, 1.8, 0, 2, 1.1); m.f[-1:] = m.f[-1:]; m.lathe([(0, 1.29), (.14, 1.29), (.16, 1.45), (.1, 1.52), (.03, 1.54)], 10, (.75, 0, .8), 'b9bdbf', 'chrome'); m.box((0, 2.3, 0), (.5, .04, .05), 'fff6e0', 'light'); piece('gumti', m)
m = M() # flag mast on the island
m.lathe([(.5, 0), (.5, .25), (.35, .25), (.35, .5), (.09, .52), (.045, 11.5), (.08, 11.52), (0, 11.62)], 12, (0, 0, 0), 'd5d8da', 'paint'); cols = ['f0892b', 'f4f2ec', '1f7a3a']
for b in range(3): m.grid([[(.05 + 2.4 * i / 12, 11.4 - .53 * b - .53 * j / 2 - .12 * (i / 12) ** 2, .16 * math.sin(i * .9 + .4 * b) * i / 12) for i in range(13)] for j in range(3)], cols[b], 'cloth', 0, True)
m.lathe([(0, -.01), (.2, -.01), (.2, .01), (0, .01)], 16, (1.2, 10.55, .05), '1b2f7a', R=rotm(PI / 2)); piece('mast', m)

# small things that lie about on open ground
m = M(); R_ = random.Random(12)
for i in range(11): r = R_.uniform(.035, .11); m.lathe([(0, 0), (r, .1 * r), (r * .8, r * .75), (0, r * .95)], 5, (R_.uniform(-.8, .8), 0, R_.uniform(-.8, .8)), R_.choice(['9d9587', '8a8276', 'a8836a', 'b3ab9c']), 'concrete', 0, rotm(0, R_.uniform(0, 3)))
piece('stones', m); m = M(); R_ = random.Random(21)
for i in range(26): # fallen leaves, a few wrappers and a paper cup
    a, r = R_.uniform(0, 6.28), 1.2 * math.sqrt(R_.random()); x, z = r * math.cos(a), r * math.sin(a); w, l = (.035, .06) if i < 20 else (.07, .1); t = R_.uniform(0, 3.1); c, s_ = math.cos(t), math.sin(t); h = .012 + R_.uniform(0, .012)
    m.grid([[(x + u * w * c - v * l * s_, h + .012 * (v > 0), z + u * w * s_ + v * l * c) for v in (-1, 1)] for u in (1, -1)], R_.choice(['8a6a35', 'a07c3a', '6f5a30', '75703a']) if i < 20 else R_.choice(['c8453a', '2f6fa8', 'e6dfcf', 'd9a92e']), 'paint', 0, False)
m.lathe([(0, .01), (.03, .01), (.04, .085)], 8, (.35, 0, -.2), 'e6e0d2'); piece('litter', m)
m = M(); CO = '7a5330'                                   # charpai: wooden cot with a woven top
for x in (-.42, .42):
    m.tube([(x, .42, -.92), (x, .42, .92)], .028, 6, CO, 'wood')
    for z in (-.92, .92): m.lathe([(.03, 0), (.042, .1), (.03, .2), (.045, .36), (.045, .47), (0, .49)], 8, (x, 0, z), CO, 'wood')
for z in (-.92, .92): m.tube([(-.42, .42, z), (.42, .42, z)], .028, 6, CO, 'wood')
for i in range(17): z = -.84 + i * .105; m.grid([[(-.41, .435, z - .042), (-.41, .435, z + .042)], [(0, .395, z - .042), (0, .395, z + .042)], [(.41, .435, z - .042), (.41, .435, z + .042)]], R_.choice(['d9cba6', 'cfbf96', 'c4b188']), 'cloth', 0, True)
piece('charpai', m); m = M(); R_ = random.Random(5)      # firewood
for i in range(22): y = .05 + .09 * (i // 6); x = -.28 + .11 * (i % 6) + .05 * (i // 6 % 2); m.tube([(x, y, R_.uniform(-.55, -.4)), (x + R_.uniform(-.04, .04), y, R_.uniform(.4, .6))], R_.uniform(.03, .05), 5, R_.choice(['7d6146', '6a5038', '8d7053']), 'wood')
piece('woodpile', m); m = M()                            # gully cricket: stumps of bricks and a bat
for k in range(4): m.box((0, .04 + .08 * k, 0), (.225, .075, .11), R_.choice(['a5502f', 'b05a36', '94452a']), 'concrete', 0, rotm(0, R_.uniform(-.12, .12)))
m.box((.17, .30, .05), (.1, .5, .035), 'd9b980', 'wood', 0, rotm(.06, 0, .22)); m.tube([(.115, .53, .035), (.05, .82, .02)], .016, 6, '2b2a29'); m.lathe([(0, 0), (.025, .007), (.035, .035), (.025, .062), (0, .07)], 8, (-.5, 0, .7), 'c7d23a'); piece('wickets', m)

def write(stem, only=()):
    blob = bytearray(); index = {}
    for name, p in K.items():
        if only and name not in only: continue
        ls = []
        for li, lod in enumerate(p['lods']):
            lod = lod if isinstance(lod, dict) else {'g': lod}; sf = []
            for mat, m in lod.items():
                a = m.arrays(ao=p.get('ao', 40), ground=0. if p['wall'] is False and p.get('ground', 1) else False, ext=p['wall'] is True, reach=p.get('reach', .9), soft=p.get('soft', 1)) if isinstance(m, M) else m
                o = len(blob)
                for k, t in (('v', '<f4'), ('n', '<f4'), ('uv', '<f4'), ('e', '<f4')): blob += a[k].astype(t).tobytes()
                blob += (np.clip(a['c'], 0, 1) * 255).round().astype('u1').tobytes(); blob += a['i'].astype('<i4').tobytes(); sf.append([mat, o, len(a['v']), int(a['i'].size)])
            ls.append(sf)
        index[name] = dict(lods=ls); print(name, [[(s[0], s[3] // 3) for s in l] for l in ls], flush=True)
    (OUT / (stem + '.bin')).write_bytes(blob); (OUT / (stem + '.json')).write_text(json.dumps(index, separators=(',', ':'))); print(len(blob))
if __name__ == '__main__':
    import kit_bowl, kit_zoo, kit_air, kit_mana, kit_modern, kit_stadium, kit_bus, kit_works, kit_city, kit_djn, kit_farm, kit_ghat, kit_lake, kit_living, kit_props, kit_rail, kit_statue, kit_steel, kit_temple            # trees, vehicles, animals; scanned props
    kit_city.build(piece, K); kit_lake.build(piece, K); kit_rail.build(piece, K); kit_djn.build(piece, K); kit_modern.build(piece, K); kit_stadium.build(piece, K); kit_air.build(piece, K); kit_mana.build(piece, K); kit_bowl.build(piece, K); kit_zoo.build(piece, K); kit_temple.build(piece, K); kit_steel.build(piece, K); kit_works.build(piece, K); kit_ghat.build(piece, K); kit_bus.build(piece, K); kit_living.build(piece, K); kit_farm.build(piece, K); kit_props.build(piece, K, Path(sys.argv[1])); kit_statue.build(piece, K, Path(sys.argv[1]))
    only = sys.argv[2:]; OUT.mkdir(parents=True, exist_ok=True)
    for name, cell in dict(cow=.1, dog=.08, bike=.075, scooter=.085, thela_fruit=.1, thela_veg=.1, stall_a=.14, stall_b=.14, stall_c=.14, transformer=.12).items():   # light copies for farther than about 40 m
        l = K[name]['lods']
        if len(l) == 1 and isinstance(l[0], M): l.append(l[0].thin(cell))
        elif len(l) == 1 and all(isinstance(m, M) for m in l[0].values()): l.append({k: m.thin(cell) for k, m in l[0].items()})
        else: print('no light copy for', name)
    write('kit', only)
