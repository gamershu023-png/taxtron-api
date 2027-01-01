"""Temples of three kinds and an overhead water tank. y = 0 is the top of the plinth (bake_map.py builds plinth and steps), the front looks along +z.
The forms are general ones of the region (curved spire, pillared porch, saffron flag), not copies of a certain temple. No deity is shown."""
import math, numpy as np
from mk import M, rotm
PI = math.pi; GOLD = 'd8a520'
def spire(m, cx, cz, y0, h, r, cols, far=False, n=9):
    """curved spire with a stepped plan, in storeys"""
    if far: n = 5
    plan = [(1, .42), (.90, .42), (.90, .70), (.72, .70), (.72, .72)]; q = plan + [(b, a) for a, b in plan[::-1][1:]] if not far else [(1, .42), (.8, .8), (.42, 1)]
    ring = [p for k in range(4) for p in [(x * math.cos(k * PI / 2) - z * math.sin(k * PI / 2), x * math.sin(k * PI / 2) + z * math.cos(k * PI / 2)) for x, z in q]]; f = lambda t: r * (1 - .70 * t ** 1.9); N = len(ring)
    def band(ra, ya, rb, yb, col, lay='plaster'):
        for i in range(N): a, b = ring[i], ring[(i + 1) % N]; m.face([(cx + b[0] * ra, ya, cz + b[1] * ra), (cx + a[0] * ra, ya, cz + a[1] * ra), (cx + a[0] * rb, yb, cz + a[1] * rb), (cx + b[0] * rb, yb, cz + b[1] * rb)], col, lay)
    for k in range(n):
        ya, yb = y0 + h * k / n, y0 + h * (k + 1) / n; ra, rb = f(k / n), f((k + 1) / n); e = h / n
        band(ra, ya, rb * 1.03, yb - e * .22, cols[0]); band(rb * 1.03, yb - e * .22, rb * 1.09, yb - e * .17, cols[1], 'paint'); band(rb * 1.09, yb - e * .17, rb * 1.09, yb - e * .04, cols[1], 'paint'); band(rb * 1.09, yb - e * .04, rb, yb, cols[1], 'paint')
    t = y0 + h; u = f(1); S = 10 if far else 28
    m.lathe([(u * 1.05, t - .02), (u * .75, t + .05), (u * .75, t + .15)], S, (cx, 0, cz), cols[0], 'plaster')
    for i in range(1 if far else 14): a = i * PI / 7; m.lathe([(0, 0), (u * .34, u * .12), (u * .4, u * .3), (u * .34, u * .48), (0, u * .6)], 8, (cx + math.sin(a) * u * (.0 if far else .85), t + .12, cz + math.cos(a) * u * (.0 if far else .85)), cols[1], 'paint')
    m.lathe([(u * 1.1, t + .12), (u * 1.22, t + .12 + u * .3), (u * 1.0, t + .12 + u * .6), (0, t + .12 + u * .66)], S, (cx, 0, cz), cols[1], 'paint'); y = t + .1 + u * .66
    m.lathe([(u * .3, y), (u * .5, y + u * .25), (u * .5, y + u * .5), (u * .18, y + u * .8), (u * .3, y + u * .9), (u * .05, y + u * 1.25), (0, y + u * 1.5)], 8 if far else 16, (cx, 0, cz), GOLD, 'chrome'); return y + u * .6
def flag(m, x, y, z, h, s=1.0):
    m.lathe([(.03, y), (.02, y + h), (0, y + h + .02)], 6, (x, 0, z), 'b9a070', 'chrome'); a, b, c = (x, y + h, z), (x, y + h - .75 * s, z), (x + 1.25 * s, y + h - .5 * s, z + .12)
    m.face([a, b, c], 'f07814', 'cloth'); m.face([a, c, b], 'f07814', 'cloth')
def pillar(m, x, z, h, cols, far):
    m.box((x, .2, z), (.5, .4, .5), cols[1], 'paint', skip='b'); m.lathe([(.19, .4), (.15, .7), (.19, 1.0), (.15, 1.15), (.14, h - .6), (.2, h - .45), (.14, h - .35), (.24, h - .2)], 6 if far else 12, (x, 0, z), cols[0], 'stone'); m.box((x, h - .1, z), (.62, .2, .62), cols[1], 'paint')
def _box(w, h, d, col, lay, skip):
    q = M(); q.box((0, 0, 0), (w, h, d), col, lay, skip=skip); return q
def mandir(cols, far=False):
    """6 m wide, 9 m deep: shrine with spire behind, pillared porch in front"""
    wall_, trim, band_ = cols; m = M(); H = 3.3; c2 = (wall_, trim); z0, z1 = -4.4, -.2; w = 2.1; cz = (z0 + z1) / 2
    m.face([(w, 0, z0), (-w, 0, z0), (-w, H, z0), (w, H, z0)], wall_, 'plaster')
    for s in (-1, 1): q = [(s * w, 0, z1), (s * w, 0, z0), (s * w, H, z0), (s * w, H, z1)]; m.face(q if s > 0 else q[::-1], wall_, 'plaster')
    d, dh = .62, 2.2                                                             # the doorway, with a lit room behind
    for a, b, y0, y1 in ((-w, -d, 0, H), (d, w, 0, H), (-d, d, dh, H)): m.face([(a, y0, z1), (b, y0, z1), (b, y1, z1), (a, y1, z1)], wall_, 'plaster')
    i = z1 - 1.5; m.face([(-d, 0, i), (d, 0, i), (d, dh, i), (-d, dh, i)], 'd8541a', 'cloth'); m.face([(-d, 0, z1), (-d, 0, i), (-d, dh, i), (-d, dh, z1)][::-1], 'e9d9b0', 'plaster'); m.face([(d, 0, z1), (d, 0, i), (d, dh, i), (d, dh, z1)], 'e9d9b0', 'plaster'); m.face([(-d, dh, z1), (-d, dh, i), (d, dh, i), (d, dh, z1)], 'e9d9b0', 'plaster'); m.face([(-d, .02, z1), (d, .02, z1), (d, .02, i), (-d, .02, i)], 'e6e2da', 'stone')
    m.box((0, .35, i + .35), (1.0, .7, .5), 'f0ece2', 'stone', skip='b'); m.box((0, dh - .06, i + .6), (.5, .05, .12), 'ffe7b0', 'light', 2)
    if not far:
        for x in (-.3, 0, .3): m.lathe([(.05, .7), (.08, .76), (.02, .77), (.015, .86), (0, .9)], 8, (x, 0, i + .45), 'ffb040', 'light', 2)
        for s in (-1, 1): m.box((s * (d + .09), dh / 2, z1 + .05), (.18, dh, .12), trim, 'paint', skip='kb')
        m.box((0, dh + .1, z1 + .07), (1.75, .2, .18), trim, 'paint', skip='k')
        D = z1 - z0; faces = [(lambda u, y, o: (w + o, y, cz - u), D, PI / 2), (lambda u, y, o: (-w - o, y, cz + u), D, -PI / 2), (lambda u, y, o: (-u, y, z0 - o), 2 * w, PI)]
        for F, L_, yw in faces: # carved walls: mouldings at the foot, pilasters, an arched niche under a stepped gable, a frieze of teeth
            R_ = rotm(0, yw); bx = lambda u, y, o, W_, h, dep, col, lay='plaster', sk='k': m.add(_box(W_, h, dep, col, lay, sk), F(u, y, o), R_)
            for y, o, h, c in ((.44, .13, .14, wall_), (.58, .09, .1, trim), (.72, .05, .12, wall_)): bx(0, y, o / 2, L_ + 2 * o, h, o, c)
            for u in (-L_ / 2 + .14, -L_ / 6 - .18, L_ / 6 + .18, L_ / 2 - .14):
                bx(u, 1.85, .05, .24, 2.15, .1, wall_); bx(u, .9, .07, .32, .14, .14, trim, 'paint'); bx(u, 2.62, .07, .32, .1, .14, trim, 'paint'); bx(u, 2.76, .09, .4, .12, .18, wall_); bx(u, 1.8, .105, .1, 1.3, .03, band_, 'paint')
            bx(0, 1.62, .012, .62, 1.05, .024, 'b5532a', 'paint'); n = 8; ar = [(.31 * math.cos(PI * k / n), 2.14 + .34 * math.sin(PI * k / n) ** .8) for k in range(n + 1)]
            m.face([F(x, y, .024) for x, y in ar], 'b5532a', 'paint')
            for (x0, y0_), (x1, y1_) in zip(ar, ar[1:]): L2 = math.hypot(x1 - x0, y1_ - y0_); q = _box(L2 + .02, .09, .1, trim, 'paint', 'k'); m.add(q, F((x0 + x1) / 2, (y0_ + y1_) / 2, .05), R_ @ rotm(0, 0, math.atan2(y1_ - y0_, x1 - x0)))
            for s in (-1, 1): bx(s * .36, 1.62, .06, .1, 1.06, .12, trim, 'paint')
            bx(0, 1.05, .11, .95, .1, .22, trim, 'paint')
            for W_, y in ((.9, 2.62), (.62, 2.74), (.34, 2.86)): bx(0, y, .06, W_, .1, .12, wall_)
            m.lathe([(.13, 1.1), (.17, 1.2), (.1, 1.36), (.14, 1.42), (0, 1.56)], 10, (F(0, 0, .1)[0], 0, F(0, 0, .1)[2]), GOLD, 'chrome')      # a brass pot stands in it
            for u in np.arange(-L_ / 2 + .1, L_ / 2, .24): bx(u, H - .2, .06, .13, .13, .12, trim if round(u / .24) % 2 else wall_, 'paint')
    for y, e, t in ((.16, .16, .32), (H - .05, .28, .14), (H + .1, .18, .18)): m.box((0, y, cz), (2 * w + 2 * e, t, z1 - z0 + 2 * e), trim if y < 1 or y > H else band_, 'paint', skip='b' if y < 1 else '')
    for sx in (-1, 1) if not far else (): # small spires lean on the large one
        for sz in (-1, 1): spire(m, sx * 1.62, cz + sz * 1.62, H + .18, 1.5, .46, c2, True)
        spire(m, sx * 1.72, cz, H + .18, 2.5, .62, c2, True); spire(m, 0, cz + sx * 1.72, H + .18, 2.5, .62, c2, True)
    top = spire(m, 0, cz, H + .18, 5.4, 1.98, c2, far); flag(m, .35, top - .5, cz, 2.6, 1.25)
    P = 2.45
    for x in (-P, P):
        for z in (.45, 4.2): pillar(m, x, z, H - .15, c2, far)
    for x in (-.95, .95): pillar(m, x, 4.2, H - .15, c2, far)
    m.box((0, H - .03, 2.25), (6.0, .24, 4.9), wall_, 'plaster'); m.box((0, H + .14, 2.25), (6.5, .1, 5.3), trim, 'paint')
    for k, (a, h) in enumerate(((2.5, .42), (1.95, .42), (1.4, .42), (.85, .4))): m.box((0, H + .19 + .42 * k + h / 2, 2.25), (2 * a, h, 1.7 * a), wall_ if k % 2 == 0 else band_, 'plaster', skip='b'); m.box((0, H + .19 + .42 * (k + 1) - .05, 2.25), (2 * a + .16, .08, 1.7 * a + .16), trim, 'paint')
    m.lathe([(.5, 0), (.62, .2), (.2, .45), (.28, .55), (.04, .85), (0, 1.0)], 8 if far else 16, (0, H + 1.87, 2.25), GOLD, 'chrome')
    if not far:
        m.lathe([(.012, H - .15), (.012, 2.35)], 4, (0, 0, 3.4), '6a5a3a', 'chrome'); m.lathe([(.03, 2.36), (.11, 2.3), (.14, 2.12), (.2, 2.02), (.17, 2.02), (.0, 2.2)], 14, (0, 0, 3.4), 'c9962a', 'chrome')      # the bell
        for s in (-1, 1): m.box((s * P, .5, 2.35), (.12, .1, 3.3), trim, 'paint'); [m.box((s * P, .25, z), (.08, .5, .08), wall_, 'paint', skip='tb') for z in np.arange(1, 4, .45)]
        for x in np.arange(-2.2, 2.3, .22): m.lathe([(0, 0), (.055, .05), (.0, .1)], 5, (x, H - .28 - .16 * abs(math.sin(x * 1.65 + 1.57)) - .05, 4.62), 'f29a12' if round(x / .22) % 2 else 'f6c81e', 'cloth')          # marigold string
    m.box((0, H - .17, 2.2), (1.2, .04, .14), 'fff0cc', 'light', 2); return m
def shrine(far=False):
    """a wayside shrine, 2.2 m square"""
    m = M(); W_, T = 'f4ead2', 'd9481c'; w, H = 1.0, 2.1; m.face([(w, 0, -w), (-w, 0, -w), (-w, H, -w), (w, H, -w)], W_, 'plaster')
    for s in (-1, 1): q = [(s * w, 0, w), (s * w, 0, -w), (s * w, H, -w), (s * w, H, w)]; m.face(q if s > 0 else q[::-1], W_, 'plaster')
    d, h0, h1 = .62, .55, 1.75
    for a, b, y0, y1 in ((-w, -d, 0, H), (d, w, 0, H), (-d, d, h1, H), (-d, d, 0, h0)): m.face([(a, y0, w), (b, y0, w), (b, y1, w), (a, y1, w)], W_, 'plaster')
    i = w - 1.1; m.face([(-d, h0, i), (d, h0, i), (d, h1, i), (-d, h1, i)], 'e0641c', 'cloth'); m.face([(-d, h0, w), (-d, h1, w), (-d, h1, i), (-d, h0, i)], W_, 'plaster'); m.face([(d, h0, w), (d, h0, i), (d, h1, i), (d, h1, w)], W_, 'plaster'); m.face([(-d, h0, w), (d, h0, w), (d, h0, i), (-d, h0, i)], 'e6e2da', 'stone'); m.face([(-d, h1, w), (-d, h1, i), (d, h1, i), (d, h1, w)], W_, 'plaster')
    m.box((0, h1 - .05, i + .5), (.3, .04, .08), 'ffe7b0', 'light', 2)
    if not far: [m.lathe([(.05, h0), (.08, h0 + .05), (.02, h0 + .06), (.012, h0 + .14), (0, h0 + .17)], 8, (x, 0, w - .35), 'ffb040', 'light', 2) for x in (-.25, .25)]; m.box((0, h1 + .07, w + .03), (1.5, .14, .08), T, 'paint', skip='k')
    m.box((0, .12, 0), (2.25, .24, 2.25), T, 'paint', skip='b'); m.box((0, H + .04, 0), (2.5, .12, 2.5), T, 'paint'); t = spire(m, 0, 0, H + .1, 2.3, .95, (W_, T), far, 6); flag(m, .15, t - .25, 0, 1.5, .8); return m
def watertank(far=False):
    """overhead tank on ten columns, 24 m high"""
    m = M(); C, B, S = 'cfc8b8', '5f9fc4', 12 if far else 36; r = 5.6
    for k in range(10): a = k * PI / 5; x, z = math.sin(a) * r, math.cos(a) * r; m.lathe([(.38, 0), (.34, 16)], 6 if far else 12, (x, 0, z), C, 'concrete')
    for y in (4.2, 8.4, 12.6, 15.9):
        for k in range(10): a, b = k * PI / 5, (k + 1) * PI / 5; p, q = np.array([math.sin(a), 0, math.cos(a)]) * r, np.array([math.sin(b), 0, math.cos(b)]) * r; c = (p + q) / 2; d = q - p; m.box((c[0], y, c[2]), (.3, .5, float(np.linalg.norm(d))), C, 'concrete', 0, rotm(0, math.atan2(d[0], d[2])))
    m.lathe([(0, 15.9), (5.2, 16.0), (6.0, 16.1), (7.9, 18.2), (8.0, 18.3), (8.0, 22.3), (8.15, 22.35), (8.15, 22.6), (7.6, 22.7), (5.5, 23.5), (2.5, 24.1), (0, 24.3)], S, (0, 0, 0), C, 'worn'); m.lathe([(8.03, 19.6), (8.05, 19.62), (8.05, 21.2), (8.03, 21.22)], S, (0, 0, 0), B, 'paint')
    m.lathe([(.7, 24.2), (.7, 24.8), (.85, 24.85), (0, 25.1)], 8 if far else 16, (0, 0, 0), C, 'concrete'); m.lathe([(.28, 0), (.28, 16)], 6 if far else 12, (0, 0, 0), '3f7fa8', 'paint'); m.lathe([(.16, 0), (.16, 16)], 6 if far else 10, (1.2, 0, .4), '3f7fa8', 'paint')
    for a_, y in ((r + .6, 0),):
        if far: break
        for s in (-.25, .25): m.box((s, 11.4, a_ + 2.1), (.06, 22.8, .06), '5b6166', 'rust')
        for y in np.arange(.4, 22.7, .4): m.box((0, y, a_ + 2.1), (.5, .035, .035), '5b6166', 'rust')
        for y in (4.2, 8.4, 12.6, 15.9): m.box((0, y, a_ + .95), (.1, .1, 2.3), '5b6166', 'rust')
        for k in range(36): a, b = k * PI / 18, (k + 1) * PI / 18; m.box((math.sin(a) * 8, 23.05, math.cos(a) * 8), (.05, .9, .05), '5b6166', 'paint'); m.tube([(math.sin(a) * 8, 23.5, math.cos(a) * 8), (math.sin(b) * 8, 23.5, math.cos(b) * 8)], .03, 5, '5b6166', 'paint')
    return m
def build(piece, K):
    A, W, Y = ('f3e3bd', 'd4511d', 'e8b02c'), ('f5f3ee', 'd9d3c6', 'ece6da'), ('f0c9a0', 'b8321e', 'f2e2b0')
    for n, c in (('mandir_a', A), ('mandir_b', W), ('mandir_c', Y)): piece(n, [mandir(c), mandir(c, True)], ground=0, soft=.8)
    piece('shrine', [shrine(), shrine(True)], ground=0, soft=.8); piece('watertank', [watertank(), watertank(True)], soft=.7)
