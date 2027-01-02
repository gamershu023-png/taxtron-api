"""An airfield: a small passenger hall, control tower, hangar, aircraft, ground vehicles, lights. All of it is our own design; the real strip at Nandini has runway,
aprons and taxiways (map data), but nothing here copies a building, an aircraft type or an airline. Aircraft stand with the nose towards +z, y = 0 is the ground."""
import math, numpy as np
from mk import M, rotm
PI = math.pi; WH, GR, DK, OR, GN, CON, TER = 'f4f4f1', 'c4c9cc', '33383c', 'e07a1e', '1f7a52', 'cfcabf', 'b5623c'
# ------------------------------------------------------------------ aircraft
def hull(m, S, rx, ry, L, H, n, cols, p=2.2): # body from rings [part of the length, size, lift]; p = how square the section is
    R = []
    for t, k, y in S:
        q = []
        for i in range(n + 1):
            a = 2 * PI * i / n; s, c = math.sin(a), math.cos(a); q.append((math.copysign(abs(s) ** (2 / p), s) * rx * k, H + y * ry + math.copysign(abs(c) ** (2 / p), c) * ry * k, (t - .5) * L))
        R.append(q)
    R = np.array(R); du, dv = np.gradient(R, axis=0), np.gradient(R, axis=1); dv[:, 0] = dv[:, -1] = (R[:, 1] - R[:, -2]) / 2; N = np.cross(du, dv); N /= np.maximum(np.linalg.norm(N, axis=2, keepdims=True), 1e-9); sg = np.sign((N[len(S) // 2, 0] @ np.array([0, 1, 0])) or 1)
    for i in range(len(S) - 1):
        for j in range(n):
            ix = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]; ix = ix if sg > 0 else ix[::-1]; c, lay = cols(i, 2 * PI * (j + .5) / n); m.face([R[a] for a in ix], c, lay, 0, [N[a] * sg for a in ix])
    for i, e in ((0, 1), (-1, -1)): q = [tuple(v) for v in R[i][:-1]]; k = np.cross(np.subtract(q[n // 3], q[0]), np.subtract(q[2 * n // 3], q[0])); m.face(q if k[2] * e < 0 else q[::-1], cols(0 if i == 0 else len(S) - 2, PI / 2)[0], 'body')
def foil(m, A, B, col, far=False, up=False, both=True, tip=None): # a wing between two profiles [out, height, leading edge, chord, thickness]; up: a fin
    P = [(0, 0), (.06, .42), (.3, .55), (.7, .28), (1, 0), (.6, -.22), (.25, -.36), (.05, -.28)] if not far else [(0, 0), (.3, .55), (1, 0), (.3, -.4)]
    for s in (1, -1) if both else (1,):
        pr = lambda q: [np.array((t * q[4] * s, q[1], q[2] - c * q[3]) if up else (q[0] * s, q[1] + t * q[4], q[2] - c * q[3])) for c, t in P]; a, b = pr(A), pr(B); mid = (sum(a) + sum(b)) / (2 * len(P)); k = len(P)
        for i in range(k):
            q = [a[i], a[(i + 1) % k], b[(i + 1) % k], b[i]]; nn = np.cross(q[2] - q[0], q[3] - q[1]); m.face(q if nn @ (sum(q) / 4 - mid) > 0 else q[::-1], col, 'body')
        for e, o in ((b, a),): nn = np.cross(e[2] - e[0], e[4 % k] - e[0]); m.face(e if nn @ (e[0] - o[0]) > 0 else e[::-1], tip or col, 'body')
def wheel(m, x, z, r, w=.12, far=False): q = M(); q.lathe([(0, -w / 2), (r * .55, -w / 2), (r * .95, -w / 2), (r, -w / 4), (r, w / 4), (r * .95, w / 2), (r * .55, w / 2), (0, w / 2)], 8 if far else 16, (0, 0, 0), '2a2b2c', 'rubber'); q.lathe([(0, w / 2 + .005), (r * .5, w / 2 + .005)][::-1], 8, (0, 0, 0), GR, 'chrome'); m.add(q, (x, r, z), rotm(0, 0, PI / 2))
def blades(m, c, r, n, col=DK, a0=.3, far=False):
    for k in range(n):
        a = a0 + 2 * PI * k / n; q = M(); q.grid([[(-.045 * r ** .5, .12 * r, .03), (.045 * r ** .5, .12 * r, -.03)], [(-.085 * r ** .5, .55 * r, .03), (.085 * r ** .5, .55 * r, -.03)], [(-.05 * r ** .5, r, .01), (.05 * r ** .5, r, -.01)]], col, 'paint', 0, True); m.add(q, c, rotm(0, 0, a))
        if not far: m.box((c[0] - math.sin(a) * r * .95, c[1] + math.cos(a) * r * .95, c[2]), (.09 * r ** .5, .07 * r, .02), 'f2c21a', 'paint', 0, rotm(0, 0, a))
def trainer(far=False, prop=True):
    """a four-seat aeroplane with a high wing, 8.3 m long, 11 m wide"""
    m = M(); L, H, n = 8.0, 1.22, 12 if far else 24
    S = [(0, .10, .55), (.10, .24, .42), (.25, .50, .22), (.40, .82, .06), (.50, 1.0, .03), (.60, 1.0, .03), (.68, .98, .0), (.755, .80, -.16), (.80, .74, -.20), (.90, .70, -.22), (.95, .58, -.20), (.975, .40, -.18)]
    def cols(i, a): # a: 0 on top
        t = abs(math.atan2(math.sin(a), math.cos(a)))
        if i in (3, 4, 5) and .62 < t < 1.28 or i == 6 and t < 1.3 or i == 2 and t < .5: return 'ffffff', 'carglass'
        if 1.5 < t < 1.95: return OR, 'body'
        return (WH, 'body') if t < 2.2 else (GN, 'body')
    hull(m, S, .60, .68, L, H, n, cols, 3.0)
    y = H + .70; z = .72; foil(m, (0, y, z, 1.62, .24), (2.9, y + .06, z, 1.62, .24), WH, far); foil(m, (2.9, y + .06, z, 1.62, .24), (5.4, y + .16, z - .12, 1.12, .14), WH, far, tip=OR)
    foil(m, (.1, H + .28, -3.05, .95, .09), (1.72, H + .28, -3.2, .62, .06), WH, far, tip=OR); foil(m, (0, H + .30, -2.55, 1.35, .10), (0, H + 1.62, -3.42, .62, .06), OR, far, True, False, GN)
    for s in (-1, 1):
        m.tube([(s * .52, H - .38, .42), (s * 2.6, y - .02, .30)], .035, 5 if far else 8, WH, 'body'); m.tube([(s * .35, H - .58, -.35), (s * 1.12, .24, -.42)], [.06, .045], 5 if far else 8, GR, 'body'); wheel(m, s * 1.15, -.42, .21, .15, far)
        if not far: m.lathe([(0, -.42), (.11, -.25), (.17, 0), (.12, .3), (0, .5)], 10, (s * 1.15, .33, -.42), WH, 'body', R=rotm(PI / 2)); m.box((s * 5.4, y + .17, .25), (.06, .06, .14), 'd02a20' if s < 0 else '20b050', 'light'); m.box((s * .61, H + .0, .12), (.02, .9, .02), GR, 'body'); m.box((s * .61, H + .05, .95), (.02, .8, .02), GR, 'body')
    m.tube([(0, H - .6, 2.5), (0, .22, 2.62)], .05, 8, GR, 'chrome'); wheel(m, 0, 2.62, .19, .14, far)
    m.lathe([(0, 0), (.17, .02), (.16, .18), (.1, .34), (0, .42)], 8 if far else 18, (0, H - .12, 3.80), OR, 'body', R=rotm(PI / 2))
    if not far:
        [m.box((s * .27, H - .05, 3.66), (.2, .16, .04), DK, 'paint') for s in (-1, 1)]; m.tube([(.2, H - .5, 3.1), (.25, H - .72, 2.95)], .035, 8, DK, 'rust'); m.box((0, H + .80, -.9), (.05, .28, .22), WH, 'body'); m.box((0, H + 1.66, -3.75), (.06, .07, .1), 'ff3a28', 'light')
    if prop: blades(m, (0, H - .12, 3.98), .95, 2, far=far)
    return m
def prop(far=False): m = M(); blades(m, (0, 0, 0), .95, 2, far=far); return m
def turbo(far=False, prop=True):
    """a turboprop for about seventy people, 27 m long and wide"""
    m = M(); L, H, n = 26.0, 2.55, 12 if far else 28
    S = [(0, .06, .92), (.04, .25, .80), (.14, .60, .42), (.25, .90, .10), (.33, 1, 0), (.60, 1, 0), (.84, 1, 0), (.895, .94, -.05), (.93, .82, -.10), (.962, .60, -.20), (.985, .34, -.28), (1, .10, -.33)]
    def cols(i, a):
        t = abs(math.atan2(math.sin(a), math.cos(a)))
        if i == 8 and .25 < t < 1.2: return 'ffffff', 'carglass'
        if i < 3: return (OR if t < 1.9 else GN), 'body'
        return (OR if 1.68 < t < 1.9 else GN if 1.9 <= t < 2.05 else WH if t < 1.7 else GR), 'body'
    hull(m, S, 1.42, 1.42, L, H, n, cols)
    y = H + 1.5; foil(m, (0, y, 2.1, 2.7, .42), (4.6, y, 2.1, 2.7, .42), WH, far); foil(m, (4.6, y, 2.1, 2.7, .42), (13.4, y + .22, 1.6, 1.5, .20), WH, far, tip=OR); m.box((0, H + 1.28, .9), (1.9, .5, 4.2), WH, 'body', bev=.2)
    foil(m, (0, H + .7, -7.6, 5.0, .34), (0, H + 5.2, -10.9, 2.3, .22), OR, far, True, False); foil(m, (0, H + 5.25, -10.8, 2.0, .2), (3.7, H + 5.25, -11.1, 1.2, .12), WH, far, tip=OR)
    for s in (-1, 1):
        x = s * 4.05; q = M(); q.lathe([(.12, -2.2), (.42, -1.5), (.60, -.2), (.62, 1.1), (.52, 2.0), (.36, 2.3)], 10 if far else 20, (0, 0, 0), WH, 'body'); q.lathe([(.34, 2.25), (.3, 2.5), (.16, 2.8), (0, 2.95)], 10 if far else 18, (0, 0, 0), DK, 'body'); m.add(q, (x, y - .28, 1.3), rotm(PI / 2)); prop and blades(m, (x, y - .28, 3.72), 1.95, 6, '4a4e52', .2, far); m.box((x, y - .78, 3.35), (.5, .22, .3), DK, 'paint')
        m.box((s * 1.45, H - 1.1, .2), (1.0, .8, 3.6), WH, 'body', bev=.3); [wheel(m, s * 1.95 + d, -.1, .45, .26, far) for d in (-.17, .17)]; m.tube([(s * 1.6, H - 1.1, -.1), (s * 1.95, .45, -.1)], .1, 8, GR, 'chrome')
        for i in range(0 if far else 18):
            z = -5.6 + i * .78; m.box((s * 1.395, H + .32, z), (.05, .40, .27), DK, 'carglass', bev=.02)
        if far: m.box((s * 1.395, H + .32, 1.0), (.05, .34, 13.4), '7d878e', 'body')
        m.box((s * 1.40, H - .05, 7.6 if s > 0 else -7.1), (.05, 1.7, .78), 'e6e7e6', 'body', bev=.02)
    wheel(m, -.16, 9.4, .33, .2, far); wheel(m, .16, 9.4, .33, .2, far); m.tube([(0, H - 1, 9.4), (0, .33, 9.4)], .08, 8, GR, 'chrome'); return m
def jet(far=False):
    """a small business jet, 15 m long"""
    m = M(); L, H, n = 15.0, 1.55, 12 if far else 26; S = [(0, .08, .55), (.1, .34, .42), (.25, .72, .18), (.36, .96, .03), (.45, 1, 0), (.74, 1, 0), (.80, .97, -.02), (.87, .74, -.16), (.94, .50, -.28), (1, .08, -.42)]
    def cols(i, a): t = abs(math.atan2(math.sin(a), math.cos(a))); return ('ffffff', 'carglass') if i == 6 and .35 < t < 1.25 else ('1d3f66' if 1.75 < t < 1.95 else 'c9a24a' if 1.95 <= t < 2.05 else WH, 'body')
    hull(m, S, .95, .98, L, H, n, cols); foil(m, (.5, H - .7, 2.0, 3.2, .36), (7.4, H - .2, -1.3, 1.1, .14), WH, far, tip='1d3f66'); foil(m, (0, H + .7, -4.0, 3.0, .24), (0, H + 3.0, -6.2, 1.6, .14), '1d3f66', far, True, False); foil(m, (0, H + 3.05, -5.9, 1.5, .14), (2.5, H + 3.1, -6.7, .9, .08), WH, far)
    for s in (-1, 1):
        q = M(); q.lathe([(.26, -1.4), (.42, -.7), (.50, .4), (.46, 1.2), (.40, 1.25), (.36, .9), (0, .85)], 10 if far else 20, (0, 0, 0), WH, 'body'); m.add(q, (s * 1.5, H + .45, -3.3), rotm(PI / 2)); m.box((s * 1.0, H + .42, -3.3), (.6, .14, 1.3), WH, 'body'); wheel(m, s * 1.4, -.4, .32, .22, far); m.tube([(s * 1.3, H - .6, -.4), (s * 1.4, .3, -.4)], .07, 8, GR, 'chrome')
        for i in range(0 if far else 6): m.box((s * .945, H + .24, 2.5 - i * .85), (.04, .36, .42), DK, 'carglass', bev=.1)
    wheel(m, 0, 5.1, .26, .2, far); m.tube([(0, H - .6, 5.1), (0, .26, 5.1)], .06, 8, GR, 'chrome'); return m
# ------------------------------------------------------------------ buildings
ROOF = lambda z: 7.3 + 4.6 * ((z + 17) / 39) ** 1.35 - .55 * math.sin((z + 17) / 39 * PI * 2)
GAPF, GAPB = (-18, 0, 18), (-15, 15)
def mural(m, x0, x1, y0, h, z, s): # wall art in the manner of Bastar: zigzags, diamonds, a row of dancers
    w = x1 - x0; m.box(((x0 + x1) / 2, y0 + h / 2, z), (w, h, .06), 'a4512f', 'plaster', skip='k' if s > 0 else 'f'); z += .045 * s; T = lambda p, c: m.face([(x, y, z) for x, y in (p if s > 0 else p[::-1])], c, 'paint'); n = max(2, int(w / .6)); e = w / n
    for i in range(n):
        x = x0 + i * e
        for yy, c in ((y0 + .12, 'f0e2c4'), (y0 + h - .62, 'f0e2c4')): T([(x + .04, yy), (x + e - .04, yy), (x + e / 2, yy + .5)], c)
        T([(x + e / 2, y0 + .85), (x + e * .9, y0 + 1.15), (x + e / 2, y0 + 1.45), (x + e * .1, y0 + 1.15)], 'e2a33a' if i % 2 else '2d6a5c')
    k = max(1, int(w / 1.25)); e = w / k; b = y0 + 1.75; f = (h - 2.6) / 2.2
    for i in range(k): # dancers hand in hand
        x = x0 + (i + .5) * e; c = 'f4ead2'
        T([(x - .3 * f, b + .45 * f), (x + .3 * f, b + .45 * f), (x, b + 1.25 * f)], c); T([(x, b + 1.05 * f), (x + .26 * f, b + 1.6 * f), (x - .26 * f, b + 1.6 * f)], c); T([(x + .13 * f * math.cos(a), b + 1.82 * f + .13 * f * math.sin(a)) for a in np.linspace(0, 2 * PI, 9)[:-1]], c)
        for q in (-1, 1): p = [(x + q * .2 * f, b + 1.56 * f), (x + q * e / 2, b + 1.12 * f), (x + q * e / 2, b + 1.02 * f), (x + q * .2 * f, b + 1.44 * f)]; T(p if q < 0 else p[::-1], c); T([(x + q * .17 * f - .04, b), (x + q * .17 * f + .04, b), (x + q * .12 * f + .04, b + .5 * f), (x + q * .12 * f - .04, b + .5 * f)], c)
def glasswall(m, z, gaps, far, s): # a wall of glass between steel posts, open doorways 6 m wide
    H = ROOF(z) - .2; X = np.arange(-30, 30.1, 3); rows = [.15, 3.6, 3.6 + (H - 3.6) / 2, H] if H > 8 else [.15, 3.6, H]
    for a, b in zip(X, X[1:]):
        for y0, y1 in zip(rows, rows[1:]):
            if y0 < 1 and any(g - 3.1 < a and b < g + 3.1 for g in gaps): continue
            for e in (1, -1):
                q = [(a, y0, z + .02 * e), (b, y0, z + .02 * e), (b, y1, z + .02 * e), (a, y1, z + .02 * e)]; uv = [(0, 0), (1, 0), (1, 1), (0, 1)]
                if e == s: m.face(q if e > 0 else q[::-1], '4f7288' if y0 < 1 else '5d8299', 'carglass')
                elif not far: m.face(q if e > 0 else q[::-1], 'c4dbe6', 'carglass')      # from inside one looks out into the light
    for x in X:
        door = any(abs(x - g) < .1 for g in gaps); y0 = 3.6 if door else 0; m.box((x, (H + y0) / 2, z), (.14, H - y0, .3), WH, 'paint', skip='tb')
    for y in rows[1:]: m.box((0, y, z), (60, .12, .24), WH, 'paint', skip='lr')
    for g in gaps: m.box((g, 3.75, z + .5 * s), (7, .22, 2.4), OR, 'paint'); m.box((g, 3.62, z + .5 * s), (5.6, .05, .3), 'fff4dc', 'light'); [m.box((g + d * 2.1, 1.9, z + .1 * s), (1.7, 3.3, .05), '9fb8c0', 'carglass') for d in (-1, 1)] if not far else None
def hall(far=False):
    """the passenger hall: 72 m wide, 26 m deep, a white roof that rises towards the town and stands on branching columns; one can walk through it"""
    m = M(); m.box((0, .075, 1.5), (72, .15, 33), 'dcd7cc', 'stone', skip='b'); Z = np.linspace(-17, 22, 9 if far else 25); X = np.linspace(-39, 39, 3 if far else 14)
    top = [[(x, ROOF(z) + .28, z) for z in Z] for x in X]; m.grid([r[::-1] for r in top], WH, 'paint'); m.grid([[(x, y - .5, z) for x, y, z in r] for r in top], 'efeae0', 'wood' if False else 'paint')
    for x, e in ((X[0], -1), (X[-1], 1)): # the edges of the roof
        for a, b in zip(Z, Z[1:]): q = [(x, ROOF(a) - .22, a), (x, ROOF(a) + .28, a), (x, ROOF(b) + .28, b), (x, ROOF(b) - .22, b)]; m.face(q if e < 0 else q[::-1], OR, 'paint')
    for z, e in ((Z[0], -1), (Z[-1], 1)): m.box((0, ROOF(z) + .03, z), (78, .5, .1), OR if e > 0 else GR, 'paint')
    glasswall(m, 13, GAPF, far, 1); glasswall(m, -13, GAPB, far, -1)
    for s in (-1, 1): # closed ends with painted walls
        m.box((s * 33, ROOF(13) / 2, 13), (6, ROOF(13) - .2, .4), 'e9e1d0', 'plaster', skip='tb'); m.box((s * 33, ROOF(-13) / 2, -13), (6, ROOF(-13) - .2, .4), 'e9e1d0', 'plaster', skip='tb')
        for a, b in zip(Z, Z[1:]):
            lo, hi = max(a, -13.2), min(b, 13.2)
            if hi <= lo: continue
            for e in (1, -1): x = s * 36 + .2 * e; q = [(x, 0, hi), (x, 0, lo), (x, ROOF(lo) - .2, lo), (x, ROOF(hi) - .2, hi)]; m.face(q if e > 0 else q[::-1], 'e9e1d0', 'plaster')
        if not far: mural(m, s * 33 - 2.7, s * 33 + 2.7, .9, 5.4, 13.23, 1); mural(m, s * 33 - 2.7, s * 33 + 2.7, .9, 4.6, -13.23, -1)
    for x in np.arange(-30, 31, 12): # branching columns
        for z, k in ((18.5, 1), (-15.6, .5)) + (((3.5, .8),) if not far else ()):
            if z == 3.5 and abs(x) > 24: continue
            h = ROOF(z) * .52; m.lathe([(.42, .15), (.36, .5), (.27, h)], 6 if far else 14, (x, 0, z), WH, 'paint')
            for dx, dz in ((-3, -2 * k), (3, -2 * k), (-3, 2 * k), (3, 2 * k)): m.tube([(x, h - .1, z), (x + dx, ROOF(z + dz) - .2, z + dz)], [.2, .13], 5 if far else 8, WH, 'paint', caps=False)
    m.box((0, ROOF(13) + .15, 13.35), (30, .1, .2), GR, 'paint')
    if far: m.box((0, 2.0, 0), (58, 3.6, 2), 'b9b3a6', 'paint', skip='b'); return m
    for z in np.arange(-10, 20, 5): m.box((0, ROOF(z) - .3, z), (66, .05, .22), 'fff2d6', 'light')
    for x in (-24, -18, -12, -6): # check-in desks with their screens and scales
        m.box((x, .7, -1), (3.6, 1.1, .7), 'f0ede5', 'paint', skip='b', bev=.04); m.box((x, 1.27, -1), (3.8, .06, .85), '5a3a26', 'wood'); m.box((x, .5, -.62), (3.4, .5, .04), TER, 'paint'); m.box((x + 1.1, .3, .0), (1.0, .3, 1.5), '4b5054', 'chrome', skip='b'); m.box((x, 2.9, -2.2), (3.6, .7, .1), '17324a', 'paint'); m.box((x, 2.9, -2.13), (3.2, .45, .02), 'bfe0ff', 'light')
        [m.tube([(x + d, .15, -2.2), (x + d, 3.2, -2.2)], .05, 6, GR, 'chrome') for d in (-1.7, 1.7)]; m.box((x - .6, 1.5, -1), (.5, .36, .05), DK, 'paint', 0, rotm(-.2)); m.box((x, .55, -3.6), (3.8, .5, 1.0), '3a3d40', 'rubber', skip='b')
    for x in (7.0, 9.6): # security frames and the X-ray belt
        [m.box((x + d, 1.25, -4), (.16, 2.2, .6), 'dfe3e4', 'paint') for d in (-.5, .5)]; m.box((x, 2.4, -4), (1.16, .2, .6), 'dfe3e4', 'paint'); m.box((x, 2.4, -3.68), (.5, .1, .02), '60ff80', 'light')
    m.box((13, .6, -4), (1.0, .9, 4.2), '9aa2a6', 'chrome', skip='b'); m.box((13, 1.3, -4), (1.3, 1.1, 1.7), 'd8dcdc', 'paint', bev=.08); m.box((13, 1.07, -4), (.85, .03, 4.3), DK, 'rubber')
    m.box((-31, .45, -6), (6, .6, 2.4), 'b9bec0', 'chrome', skip='b'); m.box((-31, .78, -6), (5.6, .06, 2.0), DK, 'rubber'); [m.box((-33 + i * 1.3, 1.05, -6 + (.4 if i % 2 else -.35)), (.75, .5, .42), c, 'paint', bev=.06) for i, c in enumerate(('7a1f2b', '1d3f66', '3a3d40', '2d6a5c'))]
    m.box((0, 5.4, 1.5), (7.2, 1.9, .25), '101820', 'paint'); [m.tube([(d, 6.3, 1.5), (d, ROOF(1.5) - .2, 1.5)], .03, 5, GR, 'chrome') for d in (-3, 3)]
    for i in range(5): m.box((-1.9, 6.05 - i * .33, 1.64), (2.8, .13, .02), 'ffc84a', 'light'); m.box((1.0, 6.05 - i * .33, 1.64), (1.2, .13, .02), 'ffc84a', 'light'); m.box((2.7, 6.05 - i * .33, 1.64), (1.0, .13, .02), '7dff9a' if i % 3 else 'ff8a5a', 'light')
    k = (27, 5); m.box((k[0], .7, k[1]), (5.4, 1.1, .8), TER, 'paint', skip='b', bev=.05); m.box((k[0], 1.28, k[1]), (5.6, .07, 1.0), 'e9dcc2', 'stone'); m.box((k[0], 1.6, k[1] - 2.2), (5.4, 2.9, .5), '6b4630', 'wood', skip='b'); [m.box((k[0], y, k[1] - 1.9), (5.0, .05, .3), 'e9dcc2', 'wood') for y in (1.3, 1.9, 2.5)]; m.box((k[0], 3.3, k[1]), (5.8, .5, .12), GN, 'paint')
    for i in range(12): m.lathe([(.07, 0), (.08, .1), (.05, .2), (0, .22)], 7, (k[0] - 2.2 + i * .4, 1.33 + .6 * (i % 3), k[1] - 1.88), ('d9902f', 'b83a2a', 'e8e0d0')[i % 3], 'paint')
    for x in (-27, 21.5): # planters with leaves
        m.lathe([(.5, .15), (.62, .8), (.55, .85), (0, .8)], 14, (x, 0, 10.5), WH, 'paint')
        for i in range(9): a = i * .7; m.grid([[(x, .8, 10.5 - .05), (x, .8, 10.55)], [(x + math.cos(a) * .4, 1.7, 10.5 + math.sin(a) * .4 - .1), (x + math.cos(a) * .4, 1.7, 10.5 + math.sin(a) * .4 + .1)], [(x + math.cos(a) * .95, 1.9, 10.5 + math.sin(a) * .95), (x + math.cos(a) * .95, 1.88, 10.5 + math.sin(a) * .95)]], '3f7a3a', 'paint', 0, True)
    return m
def seats(far=False): # four linked steel seats
    m = M(); m.box((0, .36, 0), (2.5, .07, .1), DK, 'paint'); [m.box((d, .18, 0), (.07, .36, .5), DK, 'paint') for d in (-.9, .9)]
    for i in range(4):
        x = -.93 + .62 * i; m.box((x, .43, .04), (.54, .05, .5), 'aeb5b9', 'chrome', bev=.02); m.box((x, .74, -.24), (.54, .55, .05), 'aeb5b9', 'chrome', 0, rotm(-.22), bev=.02)
    return m
def tower(far=False):
    """control tower, 21 m to the roof of the cab"""
    m = M(); n = 8; oct_ = lambda r, y: [(r * math.cos(PI / 8 + k * PI / 4), y, r * math.sin(PI / 8 + k * PI / 4)) for k in range(n)]
    def ring(r0, y0, r1, y1, col, lay='paint', uv=False):
        a, b = oct_(r0, y0), oct_(r1, y1)
        for k in range(n): j = (k + 1) % n; m.face([a[j], a[k], b[k], b[j]], col, lay, uv=[(0, 0), (1, 0), (1, 1), (0, 1)] if uv else None)
    m.box((0, 1.9, 3.4), (9, 3.8, 6), 'e9e1d0', 'plaster', skip='b'); m.box((0, 3.95, 3.4), (9.6, .3, 6.6), OR, 'paint'); m.box((0, 1.25, 6.42), (1.3, 2.3, .08), '4a2f20', 'wood'); m.box((0, 2.75, 6.9), (2.4, .12, 1.1), GR, 'paint')
    for s in (-1, 1): m.face([(s * 2.8 - .9, 1.1, 6.43), (s * 2.8 + .9, 1.1, 6.43), (s * 2.8 + .9, 2.5, 6.43), (s * 2.8 - .9, 2.5, 6.43)], (1, 1, 1), 'glass', uv=[(0, 0), (1, 0), (1, 1), (0, 1)])
    ring(2.5, 0, 2.3, 14.6, 'f0ece2', 'plaster'); [ring(r + .05, y, r + .05, y + .5, OR if i % 2 else GN) for i, (y, r) in enumerate(((5.2, 2.44), (8.2, 2.4), (11.2, 2.36)))]; ring(2.3, 14.6, 3.7, 16.0, CON, 'concrete'); ring(3.7, 16.0, 3.7, 16.3, WH); m.face(oct_(3.7, 16.3)[::-1], CON, 'concrete')
    ring(2.75, 16.3, 2.85, 17.2, WH); ring(2.85, 17.2, 3.35, 19.4, (1, 1, 1), 'glass', True); ring(3.35, 19.4, 3.9, 19.5, WH); ring(3.9, 19.5, 3.9, 19.85, OR); m.face(oct_(3.9, 19.85)[::-1], GR, 'paint')
    for a, b in zip(oct_(2.88, 17.2), oct_(3.38, 19.4)): m.tube([a, b], .05, 4, WH, 'paint', caps=False)
    if not far:
        P = oct_(3.6, 17.3); [m.tube([P[k], P[(k + 1) % n]], .03, 5, GR, 'chrome', caps=False) for k in range(n)]; [m.tube([(x, 16.3, z), (x, 17.3, z)], .03, 5, GR, 'chrome', caps=False) for x, _, z in P]
        for y in (4.6, 7.4, 10.2, 13.0): m.face([(-.5, y, 2.36), (.5, y, 2.36), (.5, y + 1.3, 2.34), (-.5, y + 1.3, 2.34)], (1, 1, 1), 'glass', uv=[(0, 0), (1, 0), (1, 1), (0, 1)])
        m.lathe([(.06, 19.85), (.05, 24), (0, 24.1)], 6, (.8, 0, 0), WH, 'paint'); m.box((-.9, 20.4, 0), (1.8, .18, .3), WH, 'paint', 0, rotm(0, .5)); m.tube([(-.9, 19.85, 0), (-.9, 20.4, 0)], .08, 8, GR, 'paint'); m.box((.8, 24.15, 0), (.16, .16, .16), 'ff3020', 'light'); m.lathe([(0, 20.2), (.45, 20.35), (.5, 20.6), (0, 21)], 12, (1.2, 0, 1.5), WH, 'paint')
    return m
def hangar(far=False):
    """24 m wide, 26 m deep (z = -13 to 13), open towards +z"""
    m = M(); n = 8 if far else 18; W = 12; A = [(W * math.cos(PI * k / n), 4.2 + 5.2 * math.sin(PI * k / n)) for k in range(n + 1)]; A = [(W, 0)] + A + [(-W, 0)]
    m.box((0, .04, 0), (24, .08, 26), 'b6b1a6', 'concrete', skip='b')
    for (x0, y0), (x1, y1) in zip(A, A[1:]):
        q = [(x0, y0, 13), (x0, y0, -13), (x1, y1, -13), (x1, y1, 13)]; m.face(q, '9fb0b8', 'corrugated'); m.face(q[::-1], '8d979b', 'corrugated')
    back = [(x, y, -13) for x, y in A]; m.face(back, '9fb0b8', 'corrugated'); m.face(back[::-1], '8d979b', 'corrugated')
    for s in (-1, 1): # the doors, pushed to the sides
        for k in range(2): m.box((s * (9.9 - k * .5), 3.3, 13.2 + .22 * k), (4.2, 6.6, .14), OR if k else 'd9dcda', 'corrugated', skip='b')
    F = [(x, max(y, 6.7), 13) for x, y in A if y > 6.7]; m.face([(F[0][0], 6.7, 13)] + F + [(F[-1][0], 6.7, 13)], GN, 'corrugated'); m.box((0, 6.7, 13.25), (23, .25, .7), DK, 'paint')
    for z in np.arange(-12, 13, 4.8) if not far else ():
        R = [(x * .975, y * .985 if y > 1 else 0, z) for x, y in A]; m.tube(R, .11, 5, 'c9ced0', 'paint', caps=False)
    if not far:
        for x in (-6, 0, 6): m.box((x, 8.3, 0), (.3, .1, 1.6), 'fff2d6', 'light')
        m.box((-10.4, .55, -8), (1.4, 1.0, 5), 'a5342a', 'paint', skip='b', bev=.03); m.box((-10.4, 1.1, -8), (1.5, .08, 5.1), '6b4630', 'wood'); [m.lathe([(.29, .08), (.31, .5), (.29, .95), (0, .97)], 12, (10.2, 0, -10 + i * .75), ('1d5fa0', 'c23a2a', '3a3d40')[i % 3], 'paint') for i in range(5)]
    return m
# ------------------------------------------------------------------ small things
def sock(far=False):
    m = M(); m.lathe([(.07, 0), (.05, 6), (0, 6.05)], 8, (0, 0, 0), WH, 'paint'); m.box((0, .1, 0), (.7, .2, .7), CON, 'concrete', skip='b'); P = [(0, 5.8), (.55, 5.72), (1.15, 5.55), (1.8, 5.3), (2.5, 5.0), (3.0, 4.72)]; n = 6 if far else 12
    for i in range(5):
        r0, r1 = .46 - .055 * i, .46 - .055 * (i + 1); (x0, y0), (x1, y1) = P[i], P[i + 1]; G = [[(x + .1, y + r * math.cos(a), r * math.sin(a)) for a in np.linspace(0, 2 * PI, n + 1)] for x, y, r in ((x0, y0, r0), (x1, y1, r1))]; m.grid(G, OR if i % 2 == 0 else WH, 'cloth', 0, True)
    return m
def edge(far=False): m = M(); m.lathe([(.13, 0), (.13, .05), (.05, .07), (.05, .28), (.09, .3), (.09, .36)], 6 if far else 10, (0, 0, 0), 'e6a51e', 'paint'); m.lathe([(.085, .36), (.085, .46), (.04, .52), (0, .53)], 6 if far else 10, (0, 0, 0), 'fff3d0', 'light', 2); return m
def papi(far=False): # four boxes that show the glide path: two white, two red
    m = M()
    for i in range(4): x = i * 3.0; m.box((x, .42, 0), (.9, .34, .6), OR, 'paint', bev=.04); [m.box((x + d, .15, 0), (.06, .3, .06), GR, 'paint') for d in (-.3, .3)]; m.box((x, .42, .31), (.62, .17, .02), 'fffdf2' if i < 2 else 'ff2a1a', 'light')
    return m
def mast(far=False):
    m = M(); m.lathe([(.26, 0), (.13, 16), (0, 16.05)], 6 if far else 12, (0, 0, 0), GR, 'paint'); m.box((0, .3, 0), (1, .6, 1), CON, 'concrete', skip='b'); m.box((0, 15.9, .2), (3.4, .16, .3), GR, 'paint')
    for x in (-1.3, -.45, .45, 1.3): m.box((x, 15.75, .45), (.7, .5, .22), DK, 'paint', 0, rotm(.7)); m.box((x, 15.66, .55), (.6, .42, .02), 'fff4d8', 'light', 0, rotm(.7))
    return m
def stairs(far=False): # a stair on wheels; the top step is at +z
    m = M(); k = 9
    for i in range(k): m.box((0, .35 + i * .16, -1.6 + i * .28), (1.2, .05, .3), 'b9bec0', 'chrome')
    m.box((0, 1.8, 1.25), (1.3, .08, 1.0), 'b9bec0', 'chrome'); m.box((0, .35, .1), (1.5, .18, 3.6), OR, 'paint', bev=.04); [m.tube([(s * .6, .4, 1.5), (s * .6, 1.8, 1.5)], .05, 6, OR, 'paint') for s in (-1, 1)]; [m.tube([(s * .6, .4, .5), (s * .6, 1.4, .4)], .04, 6, OR, 'paint') for s in (-1, 1)]
    for s in (-1, 1): m.tube([(s * .64, .4, -1.7), (s * .64, 1.3, -1.7), (s * .64, 2.8, .8), (s * .64, 2.8, 1.7), (s * .64, 1.8, 1.7)], .03, 6, WH, 'paint'); wheel(m, s * .78, -1.1, .2, .12, far); wheel(m, s * .78, 1.3, .2, .12, far)
    return m
def carts(far=False): # a small tractor with two carts of luggage
    m = M(); m.box((0, .55, 3.2), (1.3, .6, 2.3), 'e6a51e', 'paint', skip='b', bev=.06); m.box((0, .95, 2.6), (1.2, .5, .7), 'e6a51e', 'paint', skip='b', bev=.05); m.box((0, .92, 3.15), (.9, .1, .5), DK, 'rubber'); [m.tube([(s * .55, .8, z), (s * .55, 2.0, z)], .03, 5, DK, 'paint') for s in (-1, 1) for z in (2.5, 3.9)]; m.box((0, 2.0, 3.2), (1.3, .06, 1.7), 'e6a51e', 'paint')
    for s in (-1, 1): wheel(m, s * .62, 2.5, .28, .2, far); wheel(m, s * .62, 3.9, .28, .2, far)
    R = np.random.RandomState(3)
    for z in (0, -3.0):
        m.box((0, .5, z), (1.5, .1, 2.4), '6d7478', 'paint'); m.box((0, 1.0, z - 1.17), (1.5, 1.0, .05), '6d7478', 'paint'); m.tube([(0, .42, z + 1.2), (0, .42, z + 1.9)], .03, 5, DK, 'paint'); [wheel(m, s * .68, z + d, .2, .12, far) for s in (-1, 1) for d in (-.8, .8)]
        for i in range(4 if far else 8): m.box((-.38 + .76 * (i % 2), .78 + .44 * (i // 6), z - .75 + .62 * ((i // 2) % 3)), (.66, .42, .5), ('7a1f2b', '1d3f66', '3a3d40', '2d6a5c', 'b5823a', '55304a')[R.randint(6)], 'paint', 0, rotm(0, R.uniform(-.15, .15)), bev=.05)
    return m
def fuel(far=False): # fuel truck, 7.5 m
    m = M(); m.box((0, .75, -.2), (1.0, .25, 7.2), DK, 'paint'); m.box((0, 1.5, 2.9), (2.2, 1.7, 1.6), WH, 'body', bev=.12); m.face([(-.95, 1.55, 3.71), (.95, 1.55, 3.71), (.95, 2.2, 3.71), (-.95, 2.2, 3.71)], (1, 1, 1), 'carglass'); [m.box((s * 1.1, 1.85, 3.0), (.03, .6, .9), (1, 1, 1), 'carglass') for s in (-1, 1)]
    q = M(); q.lathe([(0, -2.7), (.9, -2.62), (1.08, -2.45), (1.08, 2.1), (.9, 2.25), (0, 2.3)], 10 if far else 22, (0, 0, 0), WH, 'body'); m.add(q, (0, 1.95, -.9), rotm(PI / 2)); m.box((0, 1.95, -.9), (2.19, .3, 4.5), GN, 'body', skip='tb'); m.box((0, 3.05, -.9), (.5, .1, 4.2), GR, 'chrome'); m.box((0, .85, -3.7), (2.1, .5, .3), 'c23a2a', 'paint')
    for s in (-1, 1): [wheel(m, s * .95, z, .46, .28, far) for z in (2.8, -1.9, -2.9)]; m.box((s * .7, 1.1, 3.72), (.3, .2, .04), 'fff4d8', 'light')
    return m
def gate(far=False): # entry to the airport: two pylons with a beam, cabin, two lifting barriers
    m = M()
    for s in (-1, 1): m.box((s * 7.4, 3.1, 0), (1.5, 6.2, 1.5), 'e9e1d0', 'plaster', skip='b'); m.box((s * 7.4, .5, 0), (1.7, 1.0, 1.7), TER, 'stone', skip='b'); [m.box((s * 7.4, y, 0), (1.56, .25, 1.56), OR if i else GN, 'paint') for i, y in enumerate((4.6, 5.1))]
    G = np.linspace(-9.4, 9.4, 5 if far else 17); H = lambda x: 6.3 + 1.3 * (1 - (x / 9.4) ** 2); top = [[(x, H(x) + .5, z) for z in (1.3, -1.3)] for x in G]; m.grid([r for r in top], WH, 'paint'); m.grid([[(x, y - .5, z) for x, y, z in r][::-1] for r in top], 'efeae0', 'paint')
    for a, b in zip(G, G[1:]):
        for z, e in ((1.3, 1), (-1.3, -1)): q = [(a, H(a), z), (b, H(b), z), (b, H(b) + .5, z), (a, H(a) + .5, z)]; m.face(q if e > 0 else q[::-1], OR, 'paint')
    m.box((5.3, 1.5, -2.5), (1.8, 2.9, 2.4), WH, 'paint', skip='b'); m.box((5.3, 3.05, -2.5), (2.3, .16, 2.9), GN, 'paint')
    for s in (-1, 1):
        m.box((5.3 + s * .92, 1.8, -2.5), (.03, 1.1, 1.6), (1, 1, 1), 'carglass'); m.box((s * 4.3, .55, -.4), (.35, 1.1, .35), OR, 'paint', skip='b')
        for i in range(8): a = (i + .5) * .62; m.box((s * (4.3 - a * .2), 1.0 + a * .98, -.4), (.1, .6, .08), 'd02a20' if i % 2 else WH, 'paint', 0, rotm(0, 0, s * .2))     # lifted: the way is open
    return m
def cone(far=False): m = M(); m.box((0, .02, 0), (.36, .04, .36), DK, 'rubber', skip='b'); m.lathe([(.14, .04), (.1, .24), (.065, .44), (.03, .6), (0, .61)], 10, (0, 0, 0), 'f0641e', 'paint'); m.lathe([(.112, .22), (.078, .40)], 10, (0, 0, 0), 'f6f4ee', 'paint'); return m
def trolley(far=False):
    m = M(); m.box((0, .2, .05), (.55, .04, .85), GR, 'chrome'); m.box((0, .55, -.38), (.55, .5, .03), GR, 'chrome'); [m.tube([(s * .25, .2, -.38), (s * .25, 1.0, -.5)], .018, 5, GR, 'chrome') for s in (-1, 1)]; m.tube([(-.27, 1.0, -.5), (.27, 1.0, -.5)], .022, 6, OR, 'paint'); [wheel(m, x, z, .07, .04, True) for x, z in ((-.2, -.3), (.2, -.3), (0, .4))]; return m
def build(piece, K):
    from kit_rail import words
    for n, f, a, far in (('air_hall', hall, 22, 1), ('air_tower', tower, 16, 1), ('air_hangar', hangar, 18, 1), ('air_turbo', turbo, 14, 1), ('air_jet', jet, 12, 1), ('air_plane', trainer, 16, 1), ('air_gate', gate, 12, 1), ('air_mast', mast, 0, 1), ('air_sock', sock, 0, 1), ('air_edge', edge, 0, 1), ('air_papi', papi, 0, 0), ('air_stairs', stairs, 10, 0), ('air_carts', carts, 12, 1), ('air_fuel', fuel, 12, 1), ('air_seats', seats, 8, 0), ('air_trolley', trolley, 0, 0), ('air_cone', cone, 0, 0)):
        piece(n, [f(), f(True)] if far else [f()], ao=a, soft=.6)
    def tprop(): m = M(); blades(m, (0, 0, 0), 1.95, 6, '4a4e52', .2); return m
    piece('turbo', [turbo(False, False), turbo(True, False)], ao=14, soft=.6, ground=0); piece('turbo_prop', [tprop()], ground=0, ao=0)
    piece('plane', [trainer(False, False)], ao=16, soft=.6, ground=0); piece('plane_prop', [prop()], ground=0, ao=0); piece('air_name', words('BHILAI AIRPORT', 1.7), ground=0, ao=0)
