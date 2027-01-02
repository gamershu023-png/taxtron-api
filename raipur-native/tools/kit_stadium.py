"""Parts of an open stadium: the outside of the stands in bays of 5 m, a roof for the main stand, floodlight towers, pavilion, score board, goals.
No free photo of Jayanti Stadium with a usable licence was found: ground plan from the map, looks our own."""
import math, numpy as np
from mk import M, rotm
PI = math.pi; W, B, BL, DK, CO, ST = 'efe9da', 'd9cfb8', '2f78b0', '33383c', 'c4bdaf', '8f979c'
def back(far=False):
    """5 m wide, the outer face at z = 0 looking to +z, 9.2 m to the top of the stand and a parapet over it"""
    m = M(); m.face([(-2.5, 0, -.5), (2.5, 0, -.5), (2.5, 9.2, -.5), (-2.5, 9.2, -.5)], DK, 'plaster')
    for s in (-1,): m.box((s * 2.5, 5.1, .05), (.55, 10.2, 1.1), W, 'plaster', skip='b'); m.box((s * 2.5, .5, .08), (.65, 1.0, 1.2), BL, 'paint', skip='b')
    m.box((0, 4.55, -.1), (5, .9, .8), W, 'plaster', skip='lr'); m.box((0, 4.55, .32), (5, .5, .06), BL, 'paint', skip='lrk'); m.box((0, 9.75, -.1), (5, 1.2, .8), W, 'plaster', skip='lr'); m.box((0, 9.75, .32), (5, .5, .06), BL, 'paint', skip='lrk'); m.box((0, 10.4, -.1), (5, .12, 1.0), B, 'concrete', skip='lr')
    if far: m.face([(-2.2, 5, -.3), (2.5, 5, -.3), (2.5, 9.2, -.3), (-2.2, 9.2, -.3)], CO, 'concrete'); return m
    n = 10; P = [(-1.75 + 3.5 * k / n, 2.6 + 1.3 * math.sin(PI * k / n) ** .7) for k in range(n + 1)]       # the arch below
    for s in (-1, 1): m.box((s * 2.1, 2.05, -.15), (.75, 4.1, .6), B, 'plaster', skip='tb')
    for a, b in zip(P, P[1:]): m.face([(a[0], a[1], .15), (b[0], b[1], .15), (b[0], 4.1, .15), (a[0], 4.1, .15)], B, 'plaster'); m.face([(a[0], a[1], -.5), (b[0], b[1], -.5), (b[0], b[1], .15), (a[0], a[1], .15)], W, 'plaster')
    m.box((0, 1.25, -.35), (3.4, 2.5, .08), '5f7f96', 'shutter', skip='k'); m.box((0, .06, .6), (4.4, .12, 1.3), CO, 'concrete', skip='b')
    for x in np.arange(-1.9, 2.3, .6): m.box((x, 7.1, -.2), (.1, 4.2, .3), W, 'concrete', skip='tb')          # blocks with holes, so that air comes through
    for y in np.arange(5.5, 9.0, .6): m.box((.12, y, -.2), (4.6, .1, .28), W, 'concrete', skip='lr')
    return m
def roof(far=False):
    """5 m of the roof over the main stand: y = 0 is the top of the stand, +z looks to the field, the sheet hangs out 15 m"""
    m = M(); f = lambda z: 5.6 + 1.5 * (max(z, 0) / 15) ** 1.5; n = 3 if far else 8; Z = np.linspace(-2.6, 15, n + 1)
    for a, b in zip(Z, Z[1:]):
        ya, yb = f(max(a, 0)) - .1 * (a < 0), f(max(b, 0)); q = [(-2.5, ya, a), (-2.5, yb, b), (2.5, yb, b), (2.5, ya, a)]; m.face(q, 'c9d3d8', 'corrugated'); m.face([(x, y - .05, z) for x, y, z in q[::-1]], 'e4e8ea', 'corrugated')
    m.box((0, f(15) - .1, 15), (5, .5, .12), BL, 'paint', skip='lr'); m.tube([(-2.5, 0, 0), (-2.5, f(0) - .3, 0)], .2, 6 if far else 10, ST, 'paint'); T = [(-2.5, f(z) - .25, z) for z in (-2.4, 0, 5, 10, 14.8)]; U = [(-2.5, f(z) - h, z) for z, h in ((0, 2.0), (5, 1.3), (10, .8))]
    for a, b in zip(T, T[1:]): m.tube([a, b], .08, 4 if far else 6, ST, 'paint')
    if far: m.tube([U[0], T[-1]], .08, 4, ST, 'paint'); return m
    for a, b in zip(U, U[1:] + [T[-1]]): m.tube([a, b], .07, 6, ST, 'paint')
    for a, b in ((U[1], T[1]), (U[1], T[2]), (U[2], T[2]), (U[2], T[3]), (T[0], (-2.5, 0, -2.0))): m.tube([a, b], .05, 5, ST, 'paint')
    for z in (3, 8, 13): m.box((0, f(z) - .14, z), (5, .12, .08), ST, 'paint', skip='lr')
    for z in (4, 10): m.box((0, f(z) - .28, z), (1.3, .08, .22), 'fff4d8', 'light')
    return m
def flood(far=False):
    """floodlight tower, 33 m; the lamps look to +z"""
    m = M(); H = 29; w = lambda y: 1.6 - 1.05 * y / H; L = [-1, 1]
    m.box((0, .3, 0), (4.4, .6, 4.4), CO, 'concrete', skip='b')
    for a in L:
        for b in L: m.tube([(a * w(0), .5, b * w(0)), (a * w(H), H, b * w(H))], .1, 4 if far else 6, ST, 'chrome')
    N = 5 if far else 11
    for k in range(N):
        y0, y1 = .6 + (H - .6) * k / N, .6 + (H - .6) * (k + 1) / N; r0, r1 = w(y0), w(y1)
        for c in range(4):
            p = [(-1, -1), (1, -1), (1, 1), (-1, 1)]; a, b = p[c], p[(c + 1) % 4]; m.tube([(a[0] * r0, y0, a[1] * r0), (b[0] * r1, y1, b[1] * r1)], .045, 3 if far else 4, ST, 'chrome', caps=False)
            if not far: m.tube([(a[0] * r1, y1, a[1] * r1), (b[0] * r1, y1, b[1] * r1)], .045, 4, ST, 'chrome', caps=False)
    R = rotm(.35); h = M(); h.box((0, 0, -.1), (7.4, 4.4, .16), DK, 'paint')
    for i in range(6):
        for j in range(4): h.box((-3.05 + i * 1.22, -1.6 + j * 1.07, .12), (.9, .8, .3), 'd9dde0', 'chrome', skip='f') if not far else None; h.face([(-3.05 + i * 1.22 + x, -1.6 + j * 1.07 + y, .28) for x, y in ((-.42, -.37), (.42, -.37), (.42, .37), (-.42, .37))], 'f4f8ff', 'light')
    m.add(h, (0, H + 2, .5), R); m.box((0, H + .1, 0), (3.0, .14, 2.4), ST, 'rust'); return m
SEG = {'0': 'abcdef', '1': 'bc', '2': 'abged', '4': 'fgbc', '6': 'afgedc', '8': 'abcdefg'}
def score(far=False):
    m = M(); [m.box((s * 4.6, 2.6, 0), (.5, 5.2, .5), CO, 'concrete', skip='b') for s in (-1, 1)]; m.box((0, 8, 0), (13, 6.4, .5), '20262b', 'paint'); m.box((0, 11.4, .0), (13.4, .5, .7), BL, 'paint')
    if far: return m
    def digit(c, x, y, h):
        w, t = h * .5, h * .12; P = dict(a=(0, h / 2, w, t), g=(0, 0, w, t), d=(0, -h / 2, w, t), b=(w / 2, h / 4, t, h / 2), c=(w / 2, -h / 4, t, h / 2), f=(-w / 2, h / 4, t, h / 2), e=(-w / 2, -h / 4, t, h / 2)); [m.box((x + P[k][0], y + P[k][1], .28), (P[k][2], P[k][3], .04), 'ffb020', 'light', 2) for k in SEG[c]]
    for i, c in enumerate('20'): digit(c, -4.6 + i * 1.5, 9.1, 2.0)
    for i, c in enumerate('18'): digit(c, 3.1 + i * 1.5, 9.1, 2.0)
    for i, c in enumerate('4206'): digit(c, -2.0 + i * 1.2 + (i > 1) * .4, 6.2, 1.3)
    return m
def goal(far=False):
    m = M(); [m.tube([(s * 3.66, 0, 0), (s * 3.66, 2.44, 0)], .06, 8, 'f6f6f2', 'paint') for s in (-1, 1)]; m.tube([(-3.66, 2.44, 0), (3.66, 2.44, 0)], .06, 8, 'f6f6f2', 'paint')
    for s in (-1, 1): m.tube([(s * 3.66, 2.44, 0), (s * 3.66, 0, -2)], .03, 5, 'e4e4de', 'paint'); m.tube([(s * 3.66, 0, 0), (s * 3.66, 0, -2)], .03, 5, 'e4e4de', 'paint')
    if not far:
        for x in np.arange(-3.6, 3.7, .36): m.tube([(x, 2.44, 0), (x, 0, -2)], .008, 3, 'ffffff', 'paint', caps=False)
        for k in np.arange(.1, 1, .14): m.tube([(-3.66, 2.44 * (1 - k), -2 * k), (3.66, 2.44 * (1 - k), -2 * k)], .008, 3, 'ffffff', 'paint', caps=False)
    return m
def pavilion(far=False):
    """40 m wide, 12 m deep: changing rooms below, seats over them, a glass box, a flat roof that reaches out; +z looks to the field"""
    m = M(); m.box((0, 1.5, -1), (40, 3, 10), W, 'plaster', skip='b'); m.box((0, 2.75, 4.05), (40, .5, .1), BL, 'paint'); m.box((0, .4, 4.03), (40, .8, .08), BL, 'paint')
    for k in range(6): m.box((0, 3 + .2 + .2 * k, 3.4 - k * .85), (39, .4 + .4 * k, .85), 'e9e6dc' if k % 2 else '4f9fd0', 'concrete', skip='b')
    m.box((0, 6.2, -4.2), (40, 6.4, 3.6), W, 'plaster', skip='b'); m.box((0, 9.9, 0), (42, .4, 15), 'f1eee6', 'concrete'); m.box((0, 9.9, 7.55), (42.2, .7, .12), BL, 'paint')
    for x in np.arange(-18, 19, 6.0):
        m.box((x, 7, -2.36), (5.2, 3.0, .05), '3b5058', 'glass', skip='k'); m.box((x - 3, 5.4, -2.3), (.4, 9, .4), B, 'concrete', skip='b')
        for z in (-6.03,): m.box((x, 7, z), (3.4, 1.6, .08), '3b5058', 'glass'); m.box((x, 7.95, z - .25), (3.8, .12, .6), B, 'concrete')
    m.box((21 - 3, 5.4, -2.3), (.4, 9, .4), B, 'concrete', skip='b')
    for x in (-12, 0, 12): m.box((x, 1.25, 4.06), (2.2, 2.5, .08), '2a3a44', 'paint'); m.box((x, 1.25, -6.05), (2.6, 2.5, .1), '5b3a26', 'wood'); m.box((x, 2.8, -6.5), (3.6, .14, 1.1), B, 'concrete')
    if not far:
        for x in np.arange(-19.5, 19.6, 1.5): m.tube([(x, 3, 4.0), (x, 4.0, 4.0)], .025, 5, ST, 'paint')
        for y in (3.5, 4.0): m.tube([(-19.5, y, 4.0), (19.5, y, 4.0)], .03, 5, ST, 'paint')
        for x in (-15, -5, 5, 15): m.box((x, 9.66, 3), (1.4, .06, .3), 'fff4d8', 'light')
    return m
def net(far=False):
    m = M(); [m.tube([(s * 6.4, 0, 0), (s * 6.4, 1.07, 0)], .05, 8, '2c4a3a', 'paint') for s in (-1, 1)]; Y = lambda x: .92 + .15 * (abs(x) / 6.4) ** 2; X = np.linspace(-6.4, 6.4, 9)
    for a, b in zip(X, X[1:]): m.box(((a + b) / 2, (Y(a) + Y(b)) / 2, 0), (b - a + .02, .06, .02), 'f4f4ee', 'paint')
    for x in np.arange(-6.3, 6.4, .9 if far else .3): m.tube([(x, .05, 0), (x, Y(x), 0)], .006, 3, '2a2c2c', 'paint', caps=False)
    for y in (.25, .5, .75) if not far else (.5,): m.tube([(-6.4, y, 0), (6.4, y, 0)], .006, 3, '2a2c2c', 'paint', caps=False)
    return m
def build(piece, K):
    from kit_rail import words
    for n, f, a in (('sd_back', back, 24), ('sd_roof', roof, 16), ('sd_flood', flood, 12), ('sd_score', score, 16), ('sd_goal', goal, 0), ('sd_pav', pavilion, 24), ('sd_net', net, 0)): piece(n, [f(), f(True)], ao=a, soft=.5)
    piece('sd_name', words('JAYANTI STADIUM', 1.9), ground=0, ao=0)
