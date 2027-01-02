"""City centre pieces: the town clock, the unfinished skywalk, traffic signals, name boards.
The clock follows what is written about it (about 50 feet, four six-foot dials, white cement and marble, bell turret, music before the hour). Its mouldings are our own drawing."""
import math, random
from mk import M, rotm
PI = math.pi
MAR, GRA, BAND, GOLD = 'f3efe6', '7c3f36', 'd9d0be', 'c9a23a'
CLOCK_Y, CLOCK_Z = 10.35, 1.24                    # middle of a dial; world.gd hangs the hands here
def ring4(f):
    for k in range(4): f(rotm(0, k * PI / 2))
def dial(m, r=.915):
    d = M(); d.lathe([(r + .09, 0), (r + .09, .07), (r, .09), (r, .03)], 40, (0, 0, 0), GOLD, 'chrome', R=rotm(PI / 2)); d.lathe([(r + .005, .03), (0, .03)], 40, (0, 0, 0), 'fdf8ea', 'light', 2, R=rotm(PI / 2))
    for i in range(60):
        a = i * PI / 30; big = i % 5 == 0; l = (.20 if i % 15 == 0 else .15) if big else .045; w = (.055 if i % 15 == 0 else .038) if big else .012; c = r - .05 - l / 2
        d.box((math.sin(a) * c, math.cos(a) * c, .038), (w, l, .008), '141414', 'paint', 0, rotm(0, 0, -a), skip='k')
    d.lathe([(.055, .03), (.055, .10), (0, .11)], 12, (0, 0, 0), '141414', 'paint', R=rotm(PI / 2)); return d
def clock():
    m = M(); sq = lambda y0, y1, w, col, lay='stone', bev=.03: m.box((0, (y0 + y1) / 2, 0), (w, y1 - y0, w), col, lay, 0, bev=bev)
    for i, (w, h) in enumerate(((4.3, .18), (3.8, .18), (3.3, .18))): sq(.02 + .18 * i, .02 + .18 * (i + 1), w, 'c9c2b4' if i % 2 else 'b5ad9f')
    sq(.56, .74, 2.9, GRA); sq(.74, 2.55, 2.6, MAR); sq(2.55, 2.72, 2.86, GRA); sq(2.72, 2.84, 2.7, BAND)
    def base(R):
        b = M(); b.box((0, 1.64, 1.31), (1.8, 1.3, .05), 'e2d9c6', 'stone', bev=.015); b.box((0, 1.64, 1.338), (1.66, .62, .02), '5a2a24', 'stone', bev=.008); b.face([(-.78, 1.41, 1.353), (.78, 1.41, 1.353), (.78, 1.87, 1.353), (-.78, 1.87, 1.353)], 'ffffff', 'sign', 0, uv=[(0, 1), (1, 1), (1, 0), (0, 0)])
        for s in (-1, 1): b.box((s * 1.12, 1.64, 1.31), (.14, 1.6, .05), BAND, 'stone', bev=.015)
        m.add(b, (0, 0, 0), R)
    ring4(base)
    # the shaft: four corner piers, panels between them, thin bands
    y0, y1 = 2.84, 8.75; w0, w1 = 1.12, .98
    def shaft(R):
        s = M(); c = [(-w0, y0), (w0, y0), (w1, y1), (-w1, y1)]; s.face([(x * .999, y, (w0 if y == y0 else w1) - .10) for x, y in c], 'f7f2e8', 'plaster')
        for sg in (-1, 1):
            a = [(sg * (w0 - .42), y0, w0), (sg * w0, y0, w0), (sg * w1, y1, w1), (sg * (w1 - .40), y1, w1)]; s.face(a if sg > 0 else a[::-1], MAR, 'stone')
            q = [(sg * (w0 - .42), y0, w0 - .1), (sg * (w0 - .42), y0, w0), (sg * (w1 - .40), y1, w1), (sg * (w1 - .40), y1, w1 - .1)]; s.face(q if sg < 0 else q[::-1], 'd8cfbd', 'stone')
        for k in range(3):
            x = (k - 1) * .36; s.box((x, (y0 + y1) / 2, (w0 + w1) / 2 - .085), (.09, y1 - y0 - .5, .09), MAR, 'stone', 0, rotm(-math.atan((w0 - w1) / (y1 - y0))), skip='k')
        for y in (4.7, 6.7): w = w0 + (w1 - w0) * (y - y0) / (y1 - y0); s.box((0, y, w - .01), (2 * w + .05, .16, .07), GRA, 'stone', bev=.015)
        for k in range(2): s.box((0, 3.75 + k * 2.0, .99), (.34, .7, .06), '5d5a55', 'paint'); [s.box((0, 3.52 + k * 2.0 + j * .15, 1.03), (.36, .03, .05), 'b9b2a4', 'paint', 0, rotm(.5)) for j in range(4)]
        m.add(s, (0, 0, 0), R)
    ring4(shaft)
    for y, w, h, c in ((8.75, 2.16, .12, GRA), (8.87, 2.34, .14, MAR), (9.01, 2.56, .12, BAND)): m.box((0, y + h / 2, 0), (w, h, w), c, 'stone', bev=.025)
    m.box((0, 10.36, 0), (2.36, 2.5, 2.36), MAR, 'stone', bev=.05)
    def head(R):
        h = M(); [h.box((s * 1.10, 10.36, 1.19), (.17, 2.46, .08), BAND, 'stone', bev=.02) for s in (-1, 1)]; h.add(dial(h), (0, CLOCK_Y, 1.185))
        for sx in (-1, 1):
            for sy in (-1, 1): h.lathe([(.07, 0), (.05, .03), (0, .04)], 8, (sx * .88, CLOCK_Y + sy * .88, 1.185), GOLD, 'chrome', R=rotm(PI / 2))
        m.add(h, (0, 0, 0), R)
    ring4(head)
    for y, w, h, c in ((11.58, 2.56, .12, GRA), (11.70, 2.86, .13, MAR), (11.83, 3.06, .09, BAND)): m.box((0, y + h / 2, 0), (w, h, w), c, 'stone', bev=.025)
    # bell turret: four pillars with arches, a dome, a finial
    for sx in (-1, 1):
        for sz in (-1, 1): m.lathe([(.2, 0), (.2, .12), (.13, .18), (.12, 1.35), (.18, 1.42), (.18, 1.5)], 12, (sx * .82, 11.92, sz * .82), MAR, 'stone'); m.lathe([(.13, 0), (.15, .1), (.05, .22), (.07, .30), (0, .42)], 10, (sx * 1.33, 11.92, sz * 1.33), MAR, 'stone')
    def arch(R):
        a = M(); P = [(.70 * math.cos(t), .46 * math.sin(t)) for t in [PI * i / 10 for i in range(11)]]
        for (x0, v0), (x1, v1) in zip(P, P[1:]):
            a.face([(x1, 12.95 + v1, .95), (x0, 12.95 + v0, .95), (x0, 13.5, .95), (x1, 13.5, .95)], MAR, 'stone'); a.face([(x0, 12.95 + v0, .70), (x1, 12.95 + v1, .70), (x1, 13.5, .70), (x0, 13.5, .70)], MAR, 'stone'); a.face([(x0, 12.95 + v0, .95), (x1, 12.95 + v1, .95), (x1, 12.95 + v1, .70), (x0, 12.95 + v0, .70)], BAND, 'stone')
        m.add(a, (0, 0, 0), R)
    ring4(arch); m.box((0, 13.57, 0), (2.3, .15, 2.3), BAND, 'stone', bev=.03)
    m.lathe([(1.0, 13.64), (1.0, 13.74), (.98, 13.9), (.90, 14.2), (.74, 14.5), (.5, 14.74), (.2, 14.88), (.12, 14.95), (.2, 15.02), (.05, 15.12), (.09, 15.2), (.02, 15.3), (.012, 15.7), (0, 15.72)], 28, (0, 0, 0), MAR, 'plaster')
    m.lathe([(.05, 13.35), (.10, 13.3), (.17, 13.15), (.20, 12.9), (.30, 12.68), (.27, 12.66), (0, 13.1)], 18, (0, 0, 0), 'a47a33', 'chrome'); m.tube([(0, 13.3, 0), (0, 13.5, 0)], .03, 6, '4a4036'); m.lathe([(.05, 12.55), (.06, 12.62), (.02, 12.7)], 8, (0, 0, 0), '4a4036')
    for k in range(4): h = M(); h.lathe([(.05, 0), (.06, .12), (.20, .42), (.21, .43)], 14, (0, 12.15, 1.05), 'd9dcd8', 'paint', R=rotm(PI / 2 - .15)); m.add(h, (0, 0, 0), rotm(0, k * PI / 2))          # loudspeakers for the music
    for k in range(4): h = M(); h.box((0, .28, 2.5), (.3, .2, .12), '3a3c3e', 'paint', 0, rotm(-.7), bev=.02); h.box((0, .31, 2.44), (.24, .14, .02), 'fff0cc', 'light', 0, rotm(-.7)); m.add(h, (0, 0, 0), rotm(0, k * PI / 2 + PI / 4))
    return m
def clock_far():
    m = M(); m.box((0, .28, 0), (4.1, .56, 4.1), 'bfb7a9', 'stone', skip='b'); m.box((0, 1.7, 0), (2.7, 2.3, 2.7), MAR, 'stone', skip='b'); m.box((0, 5.8, 0), (2.1, 5.95, 2.1), MAR, 'stone', skip='bt'); m.box((0, 10.4, 0), (2.5, 3.0, 2.5), MAR, 'stone'); m.box((0, 12.7, 0), (1.9, 1.8, 1.9), 'cfc8ba', 'stone'); m.box((0, 2.63, 0), (2.9, .2, 2.9), GRA, 'stone'); m.box((0, 11.75, 0), (3.0, .25, 3.0), GRA, 'stone')
    for k in range(4): d = M(); d.lathe([(.95, .03), (0, .03)], 16, (0, CLOCK_Y, 1.25), 'fdf8ea', 'light', 2, R=rotm(PI / 2)); m.add(d, (0, 0, 0), rotm(0, k * PI / 2))
    m.lathe([(1.0, 13.6), (.98, 13.9), (.74, 14.5), (.2, 14.88), (.03, 15.3), (0, 15.7)], 10, (0, 0, 0), MAR, 'plaster'); return m

RUST, RED, SHEET = '8a5a42', '7d6f68', '9fb0b8'
def sky_bay(n=6.0, w=3.6):
    """one 6 m bay along z; y = 0 is the walking deck. Primed steel, side trusses, arched ribs"""
    m = M(); h = 2.5
    for s in (-1, 1):
        x = s * w / 2; m.box((x, -.22, 0), (.22, .5, n), RED, 'rust', skip='fk'); m.box((x, 1.15, 0), (.12, .12, n), RED, 'rust', skip='fk'); m.box((x, h, 0), (.14, .16, n), RED, 'rust', skip='fk')
        for z in (-n / 2 + .06, 0): m.box((x, h / 2, z), (.13, h, .13), RED, 'rust', skip='tb')
        for z, d in ((-n / 4, 1), (n / 4, -1)): m.tube([(x, 0, z - d * n / 4), (x, h, z + d * n / 4)], .045, 4, RUST, 'rust', caps=False)
    for z in (-n / 2 + .06, 0): m.box((0, -.25, z), (w, .24, .14), RUST, 'rust', skip='lr'); m.tube([(w / 2 * math.cos(t), h + .75 * math.sin(t), z) for t in [PI * i / 8 for i in range(9)]], .05, 5, RED, 'rust', caps=False)
    for x in (-.6, .6): m.box((x, h + .72, 0), (.06, .06, n), RUST, 'rust', skip='fk')
    return m
def sky_far(n=6.0, w=3.6):
    m = M()
    for s in (-1, 1): x = s * w / 2; m.box((x, -.22, 0), (.22, .5, n), RED, 'rust', skip='fk'); m.box((x, 2.5, 0), (.14, .16, n), RED, 'rust', skip='fk'); m.box((x, 1.2, -n / 2 + .06), (.13, 2.5, .13), RED, 'rust', skip='tb')
    return m
def sky_deck(n=6.0, w=3.6): m = M(); m.box((0, -.04, 0), (w - .2, .08, n), 'a39c90', 'concrete', skip='fk'); return m
def sky_roof(n=6.0, w=3.6):
    m = M(); P = [[((w / 2 + .1) * math.cos(t), 2.55 + .8 * math.sin(t), z) for t in [PI * i / 8 for i in range(9)]] for z in (n / 2, -n / 2)]; m.grid(P, SHEET, 'corrugated', 0, True, uvs=6)
    for s in (-1, 1): m.face([(s * (w / 2 + .08), .1, -s * -n / 2), (s * (w / 2 + .08), .1, s * -n / 2), (s * (w / 2 + .08), 1.1, s * -n / 2), (s * (w / 2 + .08), 1.1, -s * -n / 2)], SHEET, 'corrugated')
    return m
def sky_col(h=6.4):
    m = M(); m.lathe([(.75, 0), (.75, .5), (.50, .62), (.48, h - 1.35), (.62, h - 1.1)], 18, (0, 0, 0), 'a9a296', 'concrete'); m.lathe([(.755, .05), (.755, .45)], 18, (0, 0, 0), 'e0b020', 'paint'); m.box((0, h - .8, 0), (4.1, .62, .7), RED, 'rust', bev=.03)
    for s in (-1, 1): m.tube([(s * .4, h - 2.2, 0), (s * 1.7, h - 1.05, 0)], .11, 6, RED, 'rust')
    return m
def signal():
    m = M(); m.lathe([(.16, 0), (.16, .3), (.075, .36), (.06, 5.6), (0, 5.62)], 10, (0, 0, 0), 'e0b020', 'paint'); m.tube([(0, 5.3, 0), (0, 5.62, .8), (0, 5.7, 3.6)], .045, 7, '6f7478')
    def head(c, r=None):
        h = M(); h.box((0, 0, 0), (.36, 1.05, .2), '1c1d1f', 'paint', bev=.03); h.box((0, 0, -.11), (.56, 1.25, .02), '232527', 'paint')
        for i, col in enumerate(('3a0d0a', '3a280a', '0a3018')): h.lathe([(.125, .105), (0, .12)], 12, (0, .33 - .33 * i, 0), col, 'paint', R=rotm(PI / 2)); h.lathe([(.145, .1), (.145, .24)], 12, (0, .33 - .33 * i, 0), '1c1d1f', 'paint', R=rotm(PI / 2))
        m.add(h, c, r)
    head((0, 5.1, 3.5), rotm(0, -PI / 2)); head((0, 3.1, .15), rotm(0, -PI / 2)); return m
def nameboard():
    m = M(); [m.tube([(s * 1.25, 0, 0), (s * 1.25, 2.75, 0)], .045, 7, '8b9094') for s in (-1, 1)]; W, y0, y1 = 2.9, 1.85, 2.66
    m.box((0, (y0 + y1) / 2, .055), (W + .08, y1 - y0 + .08, .05), '3a3c3e', 'paint'); m.face([(-W / 2, y0, .085), (W / 2, y0, .085), (W / 2, y1, .085), (-W / 2, y1, .085)], 'ffffff', 'sign', 0, uv=[(0, 1), (1, 1), (1, 0), (0, 0)]); return m
def signal_far():
    m = M(); m.box((0, 2.8, 0), (.13, 5.6, .13), 'e0b020', 'paint', skip='b'); m.box((0, 5.66, 1.8), (.07, .07, 3.6), '6f7478', 'paint'); m.box((0, 5.1, 3.5), (.2, 1.1, .4), '1c1d1f', 'paint'); return m
def park_bay(w=4.0, h=3.0):
    """open front of a parking house: slab edge, low wall, railing, dark inside with a car"""
    m = M(); W = w / 2; d = 3.6
    m.face([(-W, 0, 0), (W, 0, 0), (W, 0, -d), (-W, 0, -d)], '8f8a82', 'concrete'); m.face([(-W, h, -d), (W, h, -d), (W, h, 0), (-W, h, 0)], '8f8a82', 'concrete'); m.face([(-W, 0, -d), (W, 0, -d), (W, h, -d), (-W, h, -d)], '4b4946', 'concrete')
    m.face([(-W, 0, 0), (-W, 0, -d), (-W, h, -d), (-W, h, 0)], '77736c', 'concrete'); m.face([(W, 0, -d), (W, 0, 0), (W, h, 0), (W, h, -d)], '77736c', 'concrete')
    m.box((0, .45, .02), (w, .9, .12), 'e6e0d2', 'plaster', 0); m.box((0, .95, .02), (w, .1, .16), 'b5452c', 'paint'); m.box((0, h - .12, .03), (w, .24, .14), 'e6e0d2', 'plaster'); [m.box((s * (W - .12), h / 2, .04), (.24, h, .18), 'e6e0d2', 'plaster') for s in (-1, 1)]; m.box((0, h - .3, -1.8), (1.2, .05, .08), 'f4f6ff', 'light'); return m
def cwall(style, far=False):
    """3 m of an office compound wall: painted wall with a band, steel grille or jali above, one pillar"""
    m = M(); wc, bc = (('f2d9a0', '9c4a34'), ('efe8da', '7a8f9c'), ('e6c9a8', 'b5452c'))[style]; h = (.95, 1.55, 1.15)[style]
    m.box((0, h / 2, 0), (3, h, .16), wc, 'worn' if style == 1 else 'plaster', skip='b'); m.box((0, .16, 0), (3, .32, .2), bc, 'paint', skip='b'); m.box((0, h + .03, 0), (3, .07, .24), bc, 'concrete')
    m.box((-1.5, .95 if style != 1 else .9, 0), (.32, 1.9 if style != 1 else 1.8, .32), wc, 'plaster', skip='b'); m.box((-1.5, 1.93 if style != 1 else 1.83, 0), (.4, .08, .4), bc, 'concrete')
    if style == 0:
        for y in (1.12, 1.68): m.box((.16, y, 0), (2.68, .035, .03), '3a4a44', 'paint', skip='lr')
        if far: return m
        for k in range(17): x = -1.24 + k * .164; m.box((x, 1.38, 0), (.018, .86, .018), '3a4a44', 'paint', skip='b'); m.lathe([(.02, 0), (0, .07)], 4, (x, 1.81, 0), 'b08a3a', 'paint')
    if style == 2:
        m.box((.16, 1.85, 0), (2.68, .08, .12), wc, 'plaster')
        if far: return m
        for k in range(9): x = -1.18 + k * .335; [m.box((x + .0, 1.51, 0), (.47, .05, .08), wc, 'plaster', 0, rotm(0, 0, s * 1.05), skip='lr') for s in (-1, 1)]
    return m
STEP = 2 * PI / 14
def jaistambh():
    """the victory pillar: a low marble drum with a yellow and black edge, railing and panels, an eight-sided stair, a white tapering pillar.
    Shape and colours follow an openly licensed photo from above; sizes are judged against the cars in it, mouldings are our own drawing"""
    m = M(); PINK, DARK, WH, BLK = 'c49379', '8f5843', 'f5f1e9', '17181a'
    for k in range(40): # edge of the drum
        a0, a1 = k * PI / 20, (k + 1) * PI / 20; c = 'eab21c' if k % 2 else BLK; P = lambda a, r, y: (math.sin(a) * r, y, math.cos(a) * r)
        m.face([P(a0, 5.05, 0), P(a1, 5.05, 0), P(a1, 5.05, .40), P(a0, 5.05, .40)], c, 'paint'); m.face([P(a0, 5.05, .40), P(a1, 5.05, .40), P(a1, 4.86, .43), P(a0, 4.86, .43)], c, 'paint')
    m.lathe([(4.9, .40), (4.9, .52), (4.84, .55), (4.0, .55)], 56, (0, 0, 0), PINK, 'stone'); m.lathe([(4.02, .55), (4.02, .60), (2.35, .60)], 48, (0, 0, 0), 'b59a5c', 'paver')
    for r, y, h, c in ((2.42, .58, .2, PINK), (1.98, .78, .2, DARK), (1.55, .98, .2, PINK)): m.lathe([(r, y), (r, y + h - .03), (r - .03, y + h), (0, y + h)], 8, (0, 0, 0), c, 'stone', R=rotm(0, PI / 8))
    def side(R):
        s = M(); w = 4.55 * math.tan(STEP / 2); s.box((0, 1.0, 4.52), (2 * w - .3, .78, .10), WH, 'plaster', bev=.015); s.box((0, 1.0, 4.575), (2 * w - .62, .5, .02), 'd6b09c', 'stone'); s.box((0, 1.0, 4.59), (.26, .26, .02), 'f0e6da', 'stone', 0, rotm(0, 0, PI / 4))
        s.box((0, 1.0, 4.465), (2 * w - .62, .5, .02), 'd6b09c', 'stone'); s.box((0, 1.41, 4.52), (2 * w - .24, .05, .17), 'e3dccd', 'stone')
        for y in (1.62, 1.84): s.tube([(-w, y, 4.55), (w, y, 4.55)], .022, 6, BLK, 'paint', caps=False)
        s.lathe([(.075, 0), (.075, 1.36), (.05, 1.40), (.05, 1.47), (.085, 1.53), (.05, 1.61), (0, 1.63)], 10, (w, .55, 4.55), BLK, 'paint'); m.add(s, (0, 0, 0), R)
    for k in range(14): side(rotm(0, k * STEP))
    y0, y1, w0, w1 = 1.18, 6.9, 1.02, .66 # the pillar
    for y, w, h, c in ((1.18, 2.3, .16, DARK), (1.34, 2.16, .10, WH)): m.box((0, y + h / 2, 0), (w, h, w), c, 'stone', bev=.02)
    def face(R):
        s = M(); q = lambda y: w0 + (w1 - w0) * (y - y0) / (y1 - y0); an = -math.atan((w0 - w1) / (y1 - y0))
        s.face([(-q(1.44), 1.44, q(1.44)), (q(1.44), 1.44, q(1.44)), (w1, y1, w1), (-w1, y1, w1)], WH, 'plaster')
        for sg in (-1, 1): s.box((sg * .80 * (q(3.9) / .85), 3.95, q(3.95) + .0), (.10, 4.7, .05), 'e6dfd0', 'stone', 0, rotm(an, 0, sg * math.atan((w0 - w1) / (y1 - y0))), skip='k')
        s.box((0, 2.05, q(2.05) + .02), (1.12, .80, .06), 'b9a98f', 'stone', 0, rotm(an), bev=.02); s.box((0, 2.05, q(2.05) + .052), (1.0, .68, .02), '2b2524', 'stone', 0, rotm(an), skip='k')
        for j, l in enumerate((.50, .78, .70, .78, .42)): s.box((0, 2.30 - j * .12, q(2.30 - j * .12) + .066), (l, .032, .006), 'c9a95e', 'chrome', 0, rotm(an), skip='k') # lines of writing, not readable
        s.lathe([(.30, 0), (.30, .05), (.25, .07), (.24, .04), (0, .04)], 24, (0, 5.35, q(5.35) - .005), 'dcd2c0', 'stone', R=rotm(PI / 2 + an)); s.lathe([(.05, .03), (.05, .07), (0, .08)], 10, (0, 5.35, q(5.35)), GOLD, 'chrome', R=rotm(PI / 2 + an))
        for k in range(12): a = k * PI / 6; s.box((math.sin(a) * .135, 5.35 + math.cos(a) * .135, q(5.35) + .045), (.016, .15, .012), GOLD, 'chrome', 0, rotm(0, 0, -a), skip='k')
        m.add(s, (0, 0, 0), R)
    ring4(face)
    for y, w, h, c in ((6.86, 1.46, .09, 'e6dfd0'), (6.95, 1.62, .10, WH), (7.05, 1.3, .12, WH), (7.17, .96, .30, WH), (7.47, 1.1, .07, 'e6dfd0')): m.box((0, y + h / 2, 0), (w, h, w), c, 'stone', bev=.02)
    m.lathe([(.32, 7.54), (.26, 7.64), (.11, 7.72), (.13, 7.76), (.21, 7.86), (.22, 7.94), (.16, 8.04), (.05, 8.1), (.035, 8.2), (0, 8.34)], 16, (0, 0, 0), WH, 'plaster')
    for k in range(4): h = M(); h.box((0, .76, 3.3), (.3, .2, .14), '3a3c3e', 'paint', 0, rotm(-.9), bev=.02); h.box((0, .80, 3.23), (.24, .14, .02), 'fff0cc', 'light', 0, rotm(-.9)); m.add(h, (0, 0, 0), rotm(0, k * PI / 2 + PI / 4))
    return m
def jaistambh_far():
    m = M(); m.lathe([(5.05, 0), (5.05, .4)], 20, (0, 0, 0), '8a6a1c', 'paint'); m.lathe([(4.9, .4), (4.9, .55), (2.4, .58), (2.4, .78), (1.98, .78), (1.98, .98), (1.55, .98), (1.55, 1.18), (0, 1.18)], 16, (0, 0, 0), 'c49379', 'stone'); m.lathe([(4.57, .55), (4.57, 1.42), (4.47, 1.42), (4.47, .55)], 14, (0, 0, 0), 'e6d6ca', 'plaster')
    def f(R): s = M(); s.face([(-1.02, 1.18, 1.02), (1.02, 1.18, 1.02), (.66, 6.9, .66), (-.66, 6.9, .66)], 'f5f1e9', 'plaster'); s.box((0, 2.05, .99), (1.0, .68, .03), '2b2524', 'stone'); m.add(s, (0, 0, 0), R)
    ring4(f); m.box((0, 7.0, 0), (1.55, .2, 1.55), 'f5f1e9', 'stone'); m.box((0, 7.3, 0), (1.0, .45, 1.0), 'f5f1e9', 'stone'); m.lathe([(.24, 7.5), (.2, 7.9), (0, 8.3)], 8, (0, 0, 0), 'f5f1e9', 'plaster'); return m
def chowkframe():
    m = M(); Y = 'e8ae1a'; m.box((0, .35, 0), (.8, .7, .8), '1c1d1f', 'concrete', bev=.03, skip='b'); [m.box((x, 3.1, z), (.07, 5.9, .07), Y, 'paint', skip='b') for x in (-.2, .2) for z in (-.2, .2)]
    for k in range(9):
        for s in (-1, 1): m.box((0, 1.1 + k * .55, s * .2), (.66, .035, .035), Y, 'paint', 0, rotm(0, 0, .95 * (1 if k % 2 else -1)), skip='lr'); m.box((s * .2, 1.1 + k * .55, 0), (.035, .035, .66), Y, 'paint', 0, rotm(.95 * (1 if k % 2 else -1)), skip='fk')
    for y in (4.9, 6.1): m.box((0, y, 0), (8.2, .09, .09), Y, 'paint')
    for x in (-4.05, -2.1, 2.1, 4.05): m.box((x, 5.5, 0), (.06, 1.2, .06), Y, 'paint', skip='tb')
    return m
def frameboard():
    m = M(); W, h = 3.5, .98; m.box((0, h / 2, -.03), (W + .08, h + .08, .05), '7d8286', 'paint'); m.face([(-W / 2, 0, 0), (W / 2, 0, 0), (W / 2, h, 0), (-W / 2, h, 0)], 'ffffff', 'sign', 0, uv=[(0, 1), (1, 1), (1, 0), (0, 0)]); return m
def small_clock(far=False):
    """the clock of Supela's Ghadi Chowk, our own drawing: a slim pillar 8.6 m high with four dials of the town clock's size, so that world.gd hangs its hands here too (dials 5.9 m up)"""
    m = M(); T, W, B = '8f2f24', 'efe8da', '2f4a63'; sq = lambda y0, y1, w, col, lay='stone', bev=.03: m.box((0, (y0 + y1) / 2, 0), (w, y1 - y0, w), col, lay, 0, bev=0 if far else bev)
    sq(0, .22, 3.0, 'b5ad9f'); sq(.22, .44, 2.5, 'c9c2b4'); sq(.44, 1.5, 1.7, T); sq(1.5, 1.62, 1.84, W); sq(1.62, 4.25, 1.25, W, 'plaster'); sq(4.25, 4.42, 1.6, T); sq(4.42, 4.66, 2.0, W); sq(4.66, 7.14, 2.42, W, 'plaster', .05); sq(7.14, 7.3, 2.75, T); sq(7.3, 7.42, 2.5, W)
    for k in range(4):
        R = rotm(0, k * PI / 2); d = M()
        if far: d.lathe([(.915, .03), (0, .03)], 16, (0, 0, 0), 'fdf8ea', 'light', 2, R=rotm(PI / 2))
        else: d = dial(d)
        m.add(d, tuple(R @ __import__('numpy').array([0, 5.9, 1.21])), R)
        if far: continue
        b = M(); [b.box((x, 2.93, .635), (.10, 2.4, .03), T, 'plaster') for x in (-.45, .45)]; b.box((0, .97, .86), (1.1, .66, .03), 'd9d0be', 'stone', bev=.01); [b.box((x, 4.52, 1.02), (.14, .2, .1), T, 'stone') for x in (-.7, 0, .7)]; m.add(b, (0, 0, 0), R)
    q = M(); q.lathe([(1.5, 0), (.75, .55), (.18, .95), (.10, 1.05), (.12, 1.15), (.03, 1.45), (0, 1.47)], 4, (0, 0, 0), T, 'plaster'); m.add(q, (0, 7.42, 0), rotm(0, PI / 4)); return m
def hbar():
    """the bar before a low bridge: two posts and a beam in yellow and black, 7.6 m wide, 3.1 m high"""
    m = M(); Y, K_ = 'e0ac18', '1f1f1f'
    for s in (-1, 1):
        for i in range(6): m.box((s * 3.8, .27 + i * .54, 0), (.16, .54, .16), Y if i % 2 else K_, 'paint')
        m.box((s * 3.8, .05, 0), (.45, .1, .45), 'a8a195', 'stone')
    for i in range(12): m.box((-3.8 + .317 + i * .633, 3.24, 0), (.633, .28, .12), Y if i % 2 else K_, 'paint')
    for i in range(7): m.box((-3.3 + i * 1.1, 2.98, 0), (.03, .24, .03), '8d979d', 'chrome'); m.box((-3.3 + i * 1.1, 2.84, 0), (.10, .06, .02), 'c8281f', 'paint')
    return m
def build(piece, K):
    piece('jaistambh', [jaistambh(), jaistambh_far()], reach=.5, soft=.5); piece('chowkframe', chowkframe(), soft=.5); piece('frameboard', frameboard(), ground=0, soft=.4)
    for i, n in enumerate(('cwall_a', 'cwall_b', 'cwall_c')): piece(n, [cwall(i), cwall(i, True)], soft=.4)
   
    piece('clock', [clock(), clock_far()], reach=.5); piece('clock_small', [small_clock(), small_clock(True)], reach=.5); piece('hbar', hbar(), soft=.4); piece('sky_bay', [sky_bay(), sky_far()], ground=0); piece('sky_deck', sky_deck(), ground=0, ao=0); piece('sky_roof', sky_roof(), ground=0); piece('sky_col', sky_col()); piece('signal', [signal(), signal_far()]); piece('nameboard', nameboard(), soft=.4); piece('park_bay', park_bay(), 'in')
