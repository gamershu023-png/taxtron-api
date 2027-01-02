"""Raipur's airport at Mana: the passenger hall, jet bridges, an airliner, tall iron figures. The outline of the hall, its three bridges and the aprons are map data.
The form follows the architects' published words ("The Avian": a sliced dome in the middle, several wings that lift the roof upward, daylight through the slices);
no free photo was used, every detail is our own. No airline names or colours. z = towards the town, y = 0 is the ground."""
import math, numpy as np
from mk import M, rotm
from kit_air import hull, foil, wheel, mural, WH, GR, DK, OR, GN, TER
PI = math.pi; ZF, ZB, ZM, XE = 24, -40, 6, 94           # front wall, back wall, wall between the two rooms, ends
DOORF, DOORB, DOORM = (-66, -40, -14, 14, 40, 66), (-53, 53), (-27, 27)
def roof(x, z): # wings: each begins low and lifts its outer edge; the front sweeps up over the road
    a = max(0., abs(x) - 16); i = min(2, int(a // 26.001)); t = (a - 26 * i) / 26
    return 11.2 - 1.3 * i + 4.6 * t ** 1.7 + 3.4 * max(0, (z - 8) / 40) ** 1.5 + 1.6 * max(0, (-z - 18) / 30) ** 1.5
def dome(a, z, d): e = math.sqrt(max(0, 1 - ((z - 2) / 58) ** 2)); return (17.5 * math.cos(a) * (.55 + .45 * e), 10.4 + (11.5 + d) * math.sin(a) * e, z)
def quad(m, q, c, lay, want): n = np.cross(np.subtract(q[1], q[0]), np.subtract(q[2], q[0])); m.face(q if n @ np.array(want) > 0 else q[::-1], c, lay)
def wall(m, z, doors, far, s, step=6.5): # glass between posts under the roof's line, doors 6 m wide
    X = np.arange(-XE + 3, XE - 2.9, step / (1 if far else 2)); solid = lambda x: abs(x) > 80
    for a, b in zip(X, X[1:]):
        c = (a + b) / 2; ha, hb = (roof(v, z) - .25 if abs(v) > 16 else dome(math.acos(max(-1, min(1, v / 17.5))), z, 0)[1] + .3 for v in (a, b)); door = any(abs(c - g) < 3.1 for g in doors)
        if solid(c): quad(m, [(a, 0, z), (b, 0, z), (b, hb, z), (a, ha, z)], 'e9e1d0', 'plaster', (0, 0, s)); quad(m, [(a, 0, z - .3 * s), (b, 0, z - .3 * s), (b, hb, z - .3 * s), (a, ha, z - .3 * s)], 'e9e1d0', 'plaster', (0, 0, -s)); continue
        rows = [(3.7, 3.7)] + [(3.7 + (ha - 3.7) * k, 3.7 + (hb - 3.7) * k) for k in ((.5, 1) if far else (1 / 3, 2 / 3, 1))]; rows = rows if door else [(.1, .1)] + rows
        for (a0, b0), (a1, b1) in zip(rows, rows[1:]):
            quad(m, [(a, a0, z), (b, b0, z), (b, b1, z), (a, a1, z)], '5d8299', 'carglass', (0, 0, s))
            if not far: quad(m, [(a, a0, z - .03 * s), (b, b0, z - .03 * s), (b, b1, z - .03 * s), (a, a1, z - .03 * s)], 'c4dbe6', 'carglass', (0, 0, -s)); m.tube([(a, a1, z), (b, b1, z)], .05, 4, WH, 'paint', caps=False)
        if not far or round((a + XE) / step) % 2: y0 = 3.7 if any(abs(a - g) < 2.9 for g in doors) else 0; m.box((a, (y0 + ha) / 2, z), (.13, ha - y0, .32), WH, 'paint', skip='tb')
    for g in doors:
        m.box((g, 3.8, z + .9 * s), (7.4, .24, 3), OR if s > 0 else GR, 'paint')
        if not far: m.box((g, 3.66, z + .9 * s), (6, .05, .3), 'fff4dc', 'light'); [m.box((g + d * 2.2, 1.85, z + .1 * s), (1.7, 3.4, .05), '9fb8c0', 'carglass') for d in (-1, 1)]
def hall(far=False):
    m = M(); m.box((0, .075, (ZF + ZB) / 2 + 2), (2 * XE + 2, .15, ZF - ZB + 6), 'f6e6cc', 'stone', skip='b')
    Z = np.linspace(-47, 46, 7 if far else 20)
    for s in (-1, 1): # three wings on each side, glass where one rises over the next
        for i in range(3):
            X = [16 + 26 * i + 26 * t + (1e-3 if t == 0 else -1e-3) for t in np.linspace(0, 1, 4 if far else 9)]; P = [[(s * x, roof(x, z), z) for z in Z] for x in X]; up = P if s < 0 else P[::-1]
            m.grid([[(x, y + .4, z) for x, y, z in r] for r in (up[::-1])], WH, 'paint'); m.grid([[(x, y - .1, z) for x, y, z in r] for r in up], 'c39a6e', 'wood')
            for x, e in ((X[0], -s), (X[-1], s)):
                for a, b in zip(Z, Z[1:]): quad(m, [(s * x, roof(x, a) - .1, a), (s * x, roof(x, a) + .4, a), (s * x, roof(x, b) + .4, b), (s * x, roof(x, b) - .1, b)], OR, 'paint', (e, 0, 0))
            for z, e in ((Z[0], -1), (Z[-1], 1)):
                for a, b in zip(X, X[1:]): quad(m, [(s * a, roof(a, z) - .1, z), (s * b, roof(b, z) - .1, z), (s * b, roof(b, z) + .4, z), (s * a, roof(a, z) + .4, z)], OR if e > 0 else GR, 'paint', (0, 0, e))
            if i < 2: # the step between two wings: light falls in, at night it shines out
                x = X[-1]; ZZ = [z for z in Z if ZB - 1 <= z <= ZF + 1]
                for a, b in zip(ZZ, ZZ[1:]): q = [(s * x, roof(x + .01, a) + .4, a), (s * x, roof(x + .01, b) + .4, b), (s * x, roof(x, b) - .1, b), (s * x, roof(x, a) - .1, a)]; quad(m, q, 'ffe9c0', 'light', (s, 0, 0)); quad(m, q, 'cfe2ea', 'carglass', (-s, 0, 0))
    cut = np.linspace(-44, 48, 6); A = np.linspace(0, PI, 9 if far else 25) # the dome in five slices, every other one higher
    for k, (a, b) in enumerate(zip(cut, cut[1:])):
        d = (0, 2.0, 3.4, 2.0, 0)[k]; zz = np.linspace(a + .35, b - .35, 2 if far else 5); m.grid([[dome(t, z, d) for z in zz] for t in A], WH, 'paint'); m.grid([[(x * .985, y - .3, z) for x, y, z in (dome(t, z, d) for z in zz)] for t in A[::-1]], 'c39a6e', 'wood')
        for z, e in ((zz[0], -1), (zz[-1], 1)):
            for t, u in zip(A, A[1:]): p, q = dome(t, z, d), dome(u, z, d); quad(m, [p, q, (q[0] * .94, q[1] - .9, z), (p[0] * .94, p[1] - .9, z)], OR if (k, e) in ((0, -1), (4, 1)) else 'fff0cc', 'paint' if (k, e) in ((0, -1), (4, 1)) else 'light', (0, 0, e))
    for z, e in ((ZF + .1, 1), (ZB - .1, -1)): # glass under the dome's open ends
        for t, u in zip(A, A[1:]): p, q = dome(t, z, 0), dome(u, z, 0); quad(m, [(p[0], 10.2, z), (q[0], 10.2, z), q, p], '5d8299', 'carglass', (0, 0, e)); quad(m, [(p[0], 10.2, z - .05 * e), (q[0], 10.2, z - .05 * e), (q[0], q[1], z - .05 * e), (p[0], p[1], z - .05 * e)], 'c4dbe6', 'carglass', (0, 0, -e))
    wall(m, ZF, DOORF, far, 1); wall(m, ZB, DOORB, far, -1)
    for s in (-1, 1): # closed ends
        for a, b in zip(Z, Z[1:]):
            lo, hi = max(a, ZB), min(b, ZF)
            if hi > lo: [quad(m, [(s * XE + .2 * e, 0, lo), (s * XE + .2 * e, 0, hi), (s * XE + .2 * e, roof(XE, hi), hi), (s * XE + .2 * e, roof(XE, lo), lo)], 'e9e1d0', 'plaster', (e, 0, 0)) for e in (1, -1)]
        x0, x1 = sorted((s * 81.5, s * 90.5)); mural(m, x0, x1, 1.0, 8.2, ZF + .12, 1); far or mural(m, x0, x1, 1.0, 7.4, ZB - .12, -1)
    for x in [s * (16 + 13 * k) for s in (-1, 1) for k in range(7)]: # leaning columns in pairs carry the sweep of the roof
        if abs(x) > 95: continue
        for d in (-1, 1): m.tube([(x, 0, 37), (x + d * 3.4, roof(x + d * 3.4 if abs(x + d * 3.4) > 16.2 else 16.2 * np.sign(x), 41) - .1, 41)], [.34, .2], 6 if far else 12, WH, 'paint', caps=False)
        m.box((x, .25, 37), (1.3, .5, 1.3), TER, 'stone', skip='b')
    if far: m.box((0, 2, ZM), (186, 3.9, .5), 'b9b3a6', 'paint', skip='b'); return m
    return inside(m)
def inside(m):
    # wall between the two rooms, with two ways through; painted
    X = [-XE + .2, -30, -24, 24, 30, XE - .2]
    for a, b in ((X[0], X[1]), (X[2], X[3]), (X[4], X[5])): m.box(((a + b) / 2, 2.6, ZM), (b - a, 5.2, .5), 'efe6d6', 'plaster', skip='b')
    for g in DOORM: m.box((g, 4.5, ZM), (6, 1.4, .5), OR, 'paint'); m.box((g, 4.5, ZM + .27), (3.6, .5, .02), 'fff4dc', 'light')
    for x in (-62, -44, -14, 0, 14, 44, 62): mural(m, x - 6, x + 6, .6, 4.2, ZM + .28, 1)
    for x in range(-60, 61, 30): mural(m, x - 6, x + 6, .6, 4.2, ZM - .28, -1) if abs(x) not in (30,) else None
    for x in [s * (8 + 12 * k) for s in (-1, 1) for k in range(7)]: # round columns
        for z in (-17, 15):
            h = roof(max(16.1, abs(x)), z) if abs(x) > 16 else 14.5; m.lathe([(.5, .15), (.42, .6), (.34, h)], 14, (x, 0, z), WH, 'paint')
    for z in np.arange(-34, 22, 8):
        for s in (-1, 1):
            for i in range(3): x = s * (29 + 26 * i); m.box((x, roof(x, z) - .45, z), (16, .05, .22), 'fff2d6', 'light')
    for x in [s * (34 + 5.2 * k) for s in (-1, 1) for k in range(9)]: # counters along the wall, scales, screens
        m.box((x, .7, ZM + 4.4), (3.6, 1.1, .7), 'f0ede5', 'paint', skip='b', bev=.04); m.box((x, 1.27, ZM + 4.4), (3.8, .06, .85), '5a3a26', 'wood'); m.box((x, .5, ZM + 4.78), (3.4, .5, .04), TER, 'paint'); m.box((x + 1.1, .3, ZM + 5.4), (1, .3, 1.5), '4b5054', 'chrome', skip='b'); m.box((x - .6, 1.5, ZM + 4.4), (.5, .36, .05), DK, 'paint', 0, rotm(-.2))
        m.box((x, 2.9, ZM + 2.4), (3.6, .7, .1), '17324a', 'paint'); m.box((x, 2.9, ZM + 2.47), (3.2, .45, .02), 'bfe0ff', 'light'); m.box((x, .5, ZM + 2), (5.0, .5, 1), '3a3d40', 'rubber', skip='b'); [m.tube([(x + d, .15, ZM + 2.4), (x + d, 3.2, ZM + 2.4)], .05, 6, GR, 'chrome') for d in (-1.7, 1.7)]
    for s in (-1, 1): # security behind each way through
        for d in (-1.7, .9): x = s * 27 + d; [m.box((x + e, 1.25, ZM - 4), (.16, 2.2, .6), 'dfe3e4', 'paint') for e in (-.5, .5)]; m.box((x, 2.4, ZM - 4), (1.16, .2, .6), 'dfe3e4', 'paint'); m.box((x, 2.4, ZM - 3.68), (.5, .1, .02), '60ff80', 'light')
        x = s * 27 + 3.4; m.box((x, .6, ZM - 4), (1, .9, 4.2), '9aa2a6', 'chrome', skip='b'); m.box((x, 1.3, ZM - 4), (1.3, 1.1, 1.7), 'd8dcdc', 'paint', bev=.08)
    m.box((0, 7.4, 14), (9, 2.6, .3), '101820', 'paint'); [m.tube([(d, 8.6, 14), (d, 15, 14)], .035, 5, GR, 'chrome') for d in (-4, 4)]
    for i in range(7): y = 8.35 - i * .33; m.box((-2.3, y, 14.17), (3.4, .14, .02), 'ffc84a', 'light'); m.box((1.2, y, 14.17), (1.5, .14, .02), 'ffc84a', 'light'); m.box((3.3, y, 14.17), (1.3, .14, .02), '7dff9a' if i % 3 else 'ff8a5a', 'light')
    # a garden under the dome, seen from both rooms: a low rim, grass, iron figures
    m.box((0, .35, -12), (26, .5, 17), '8a6a4a', 'stone', skip='b'); m.box((0, .62, -12), (25, .06, 16), 'e2f5a8', 'grass')
    for x, z, k in ((-7, -13, 1.1), (-4.6, -12, .9), (6, -14, 1.2), (8.2, -11, .95)): figure(m, x, z, k)
    for s in (-1, 1): # kiosks
        x = s * 78; m.box((x, .7, -26), (9, 1.1, .9), TER, 'paint', skip='b', bev=.05); m.box((x, 1.28, -26), (9.2, .07, 1.1), 'e9dcc2', 'stone'); m.box((x, 1.7, -29), (9, 3.1, .5), '6b4630', 'wood', skip='b'); [m.box((x, y, -28.6), (8.6, .05, .4), 'e9dcc2', 'wood') for y in (1.3, 1.9, 2.5)]; m.box((x, 3.5, -26.4), (9.6, .6, .14), GN if s > 0 else OR, 'paint')
        for i in range(26): m.lathe([(.07, 0), (.08, .1), (.05, .2), (0, .22)], 7, (x - 4 + i * .32, 1.33 + .6 * (i % 3), -28.55), ('d9902f', 'b83a2a', 'e8e0d0')[i % 3], 'paint')
    return m
def figure(m, x, z, k, y=.6): # a thin iron figure as Bastar's smiths forge them: long legs, a drum, horns
    I = '2b2624'; P = lambda *q: [(x + a * k, y + b * k, z + c * k) for a, b, c in q]
    for s in (-1, 1): m.tube(P((s * .28, 0, 0), (s * .2, 1.1, .08), (0, 2.1, 0)), .05 * k, 6, I, 'rust'); m.tube(P((0, 3.1, 0), (s * .5, 2.7, .25), (s * .28, 2.35, .6)), .04 * k, 6, I, 'rust'); m.tube(P((s * .1, 3.75, 0), (s * .42, 4.05, 0), (s * .36, 4.5, 0)), [.05 * k, .04 * k, .015 * k], 6, I, 'rust')
    m.tube(P((0, 2.05, 0), (0, 3.2, 0)), [.13 * k, .1 * k], 8, I, 'rust'); m.lathe([(0, 0), (.15, .08), (.19, .28), (.12, .5), (0, .56)], 10, (x, y + 3.25 * k, z), I, 'rust'); m.lathe([(0, -.3), (.2, -.3), (.27, 0), (.2, .3), (0, .3)], 12, (x, y + 2.35 * k, z + .62 * k), '5a3326', 'rust', R=rotm(0, 0, PI / 2))
def art(far=False): # three figures on a round base for the garden before the hall
    m = M(); m.lathe([(3.4, 0), (3.4, .35), (3.0, .5), (0, .5)], 14 if far else 28, (0, 0, 0), TER, 'stone'); [figure(m, x, z, k, .5) for x, z, k in ((-1.4, 0, 1.25), (1.3, .5, 1.05), (.2, -1.3, 1.5))]; return m
def bridge(far=False): # a jet bridge: round head at the hall, two tubes that slide into each other, a cabin for the aircraft's door at z = +30
    m = M(); m.lathe([(2.4, 0), (2.2, 3.2)], 8 if far else 18, (0, 0, 1.5), GR, 'paint'); m.lathe([(0, 3.2), (3.0, 3.2), (3.0, 6.6), (2.6, 6.9), (0, 6.9)], 10 if far else 24, (0, 0, 1.5), WH, 'paint')
    Y = lambda z: 4.9 - .45 * (z / 30); tilt = rotm(math.atan(.45 / 30))
    for z0, z1, w, h, c in ((3.5, 17.5, 2.7, 2.7, WH), (15, 27.5, 3.1, 3.0, 'e9ece9')):
        m.box((0, Y((z0 + z1) / 2), (z0 + z1) / 2), (w, h, z1 - z0), c, 'paint', 0, tilt)
        if not far:
            for s in (-1, 1): m.box((s * (w / 2 + .01), Y((z0 + z1) / 2) + .25, (z0 + z1) / 2), (.03, 1.1, z1 - z0 - .8), '46606f', 'carglass', 0, tilt); m.box((s * (w / 2 + .02), Y((z0 + z1) / 2) - 1.0, (z0 + z1) / 2), (.03, .28, z1 - z0), OR, 'paint', 0, tilt)
    m.box((0, 4.45, 28.6), (3.9, 3.2, 3.2), WH, 'paint', bev=0 if far else .15); m.box((1.3, 4.3, 30.5), (3.0, 2.9, 1.0), DK, 'rubber')
    for s in (-1, 1): m.box((s * 1.9, 2.2, 21.5), (.35, 3.4, .5), GR, 'paint'); wheel(m, s * 1.9, 21.5, .55, .4, far)
    m.box((0, 1.0, 21.5), (3.9, .3, .5), GR, 'paint')
    if not far:
        for i in range(12): m.box((-2.6, .3 + i * .3, 27.2 - i * .28), (1.1, .05, .3), GR, 'chrome')
        m.tube([(-3.1, .3, 27.4), (-3.1, 4.7, 23.9)], .03, 5, OR, 'paint')
    return m
def liner(far=False):
    """a twin-jet for about 180 people, 37.5 m long, 35 m wide; the door is 13.6 m before the middle on the left"""
    m = M(); L, H, n = 37.5, 3.45, 14 if far else 30
    S = [(0, .06, 1.0), (.05, .22, .86), (.14, .52, .52), (.24, .84, .18), (.32, 1, 0), (.60, 1, 0), (.88, 1, 0), (.918, .96, -.03), (.945, .85, -.10), (.968, .68, -.20), (.985, .46, -.28), (1, .10, -.36)]
    def cols(i, a):
        t = abs(math.atan2(math.sin(a), math.cos(a)))
        if i == 8 and .35 < t < 1.25: return 'ffffff', 'carglass'
        if i < 4: return (GN if t < 2.1 else WH), 'body'
        return (OR if 1.95 < t < 2.1 else WH if t <= 1.95 else GR), 'body'
    hull(m, S, 1.98, 2.02, L, H, n, cols)
    foil(m, (1.0, H - 1.15, 4.6, 7.4, .9), (6.0, H - .75, 1.6, 4.0, .5), WH, far); foil(m, (6.0, H - .75, 1.6, 4.0, .5), (16.8, H + .25, -4.6, 1.5, .18), WH, far); foil(m, (16.8, H + .25, -4.6, 1.5, .18), (17.4, H + 2.3, -6.1, .7, .07), OR, far, tip=OR)
    foil(m, (0, H + 1.7, -11.6, 6.2, .46), (0, H + 8.0, -16.9, 2.4, .24), GN, far, True, False, OR); foil(m, (.6, H + .9, -14.0, 3.4, .30), (6.2, H + 1.4, -16.9, 1.4, .13), WH, far)
    for s in (-1, 1):
        q = M(); q.lathe([(.35, -2.6), (.75, -1.6), (1.06, .2), (1.10, 1.5), (1.02, 1.95), (.92, 1.98), (.88, 1.5), (0, 1.3)], 12 if far else 26, (0, 0, 0), WH, 'body'); q.lathe([(.28, 1.3), (.14, 1.65), (0, 1.8)], 8 if far else 14, (0, 0, 0), GR, 'chrome'); m.add(q, (s * 5.6, H - 2.0, 3.0), rotm(PI / 2)); m.box((s * 5.6, H - .95, 1.6), (.28, .9, 3.2), WH, 'body')
        [wheel(m, s * 3.6 + d, -1.2, .56, .36, far) for d in (-.42, .42)]; m.tube([(s * 3.3, H - .9, -1.1), (s * 3.6, .56, -1.2)], .14, 8, GR, 'chrome')
        if far: m.box((s * 1.955, H + .42, 1.5), (.05, .32, 24), '7d878e', 'body')
        else:
            for i in range(44): m.box((s * 1.945, H + .42, -10.3 + i * .53), (.05, .36, .24), DK, 'carglass')
        for z in (13.6, -12.6): m.box((s * (1.96 if z > 0 else 1.90), H + .05, z), (.05, 1.95, .86), 'd9dcdc', 'body', bev=0 if far else .03)
    [wheel(m, d, 12.6, .38, .24, far) for d in (-.26, .26)]; m.tube([(0, H - 1.6, 12.6), (0, .38, 12.6)], .1, 8, GR, 'chrome'); return m
def build(piece, K):
    from kit_rail import words
    for n, f, a in (('mana_hall', hall, 20), ('mana_bridge', bridge, 12), ('mana_liner', liner, 14), ('mana_art', art, 12)): piece(n, [f(), f(True)], ao=a, soft=.6)
    piece('mana_name', words('SWAMI VIVEKANANDA AIRPORT', 1.9, 'ff8a3c', 'light'), ground=0, ao=0)
