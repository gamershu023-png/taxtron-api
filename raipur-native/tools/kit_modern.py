"""VIP Road, Raipur: a large marble temple with its gate, and the parts of glass fronts for malls, hotels, offices and showrooms.
No free photo of the Ram Mandir with a usable licence was found: the temple is our own drawing in the general nagara manner of the region (curved spire with smaller ones round it, open pillared hall with a stepped roof, porch). No deity is shown.
Front parts have their wall plane at z = 0 and are 4 m wide and 4 m high (mg_store 4.5 m); bake_modern.py stretches them to the real length of a front."""
import math, numpy as np
from mk import M, rotm
from kit_temple import spire, flag, GOLD
PI = math.pi; MAR, MAR2, ROSE, GREY = 'f3efe6', 'e6dfd0', 'd9b79a', 'cfc8ba'
PLAN = [(1, .42), (.90, .42), (.90, .70), (.72, .70), (.72, .72)]; HALF = PLAN + [(b, a) for a, b in PLAN[::-1][1:]]
RING = [p for k in range(4) for p in [(x * math.cos(k * PI / 2) - z * math.sin(k * PI / 2), x * math.sin(k * PI / 2) + z * math.cos(k * PI / 2)) for x, z in HALF]]
def course(m, cx, cz, prof, col, lay='paint', top=False): # a wall on the stepped plan; prof = [(half width, height)...]
    for (ra, ya), (rb, yb) in zip(prof, prof[1:]):
        for a, b in zip(RING, RING[1:] + RING[:1]): m.face([(cx + b[0] * ra, ya, cz + b[1] * ra), (cx + a[0] * ra, ya, cz + a[1] * ra), (cx + a[0] * rb, yb, cz + a[1] * rb), (cx + b[0] * rb, yb, cz + b[1] * rb)], col, lay)
def pillar(m, x, z, h, far, w=.62):
    if far: m.box((x, h / 2, z), (w * .8, h, w * .8), MAR, 'paint', skip='tb'); m.box((x, h - .2, z), (w * 1.6, .4, w * 1.6), MAR2, 'paint'); return
    m.box((x, .25, z), (w * 1.35, .5, w * 1.35), MAR2, 'paint', skip='b', bev=.04); m.box((x, .62, z), (w * 1.1, .24, w * 1.1), ROSE, 'stone', skip='b')
    r = w / 2; m.lathe([(r * 1.05, .74), (r * .86, .95), (r * .86, 1.5), (r * 1.08, 1.56), (r * 1.08, 1.7), (r * .8, 1.78), (r * .78, h - 1.5), (r * 1.0, h - 1.42), (r * 1.0, h - 1.25), (r * .74, h - 1.15), (r * 1.15, h - .75), (r * 1.2, h - .62)], 12, (x, 0, z), MAR, 'paint')
    m.box((x, h - .5, z), (w * 1.3, .24, w * 1.3), ROSE, 'stone'); m.box((x, h - .25, z), (w * 1.75, .3, w * 1.75), MAR, 'paint', bev=.05)
    for a in range(4): s, c = math.sin(a * PI / 2), math.cos(a * PI / 2); m.box((x + s * w * 1.0, h - .22, z + c * w * 1.0), (.3, .26, .3), MAR2, 'paint', 0, rotm(0, a * PI / 2), bev=.06)
def tiers(m, cx, cz, y, w, d, n, step, far): # the stepped roof of a hall, with a row of small bells on every step
    for k in range(n):
        f = 1 - k / n * .82; W, D = w * f, d * f; m.box((cx, y + step * .33, cz), (W, step * .66, D), MAR if k % 2 == 0 else MAR2, 'paint', skip='b'); m.box((cx, y + step * .8, cz), (W + .3, step * .22, D + .3), ROSE if k % 3 == 0 else MAR, 'paint')
        if not far:
            for s in (-1, 1):
                for i in np.linspace(-.5, .5, max(3, int(W / 1.7))): m.lathe([(.17, 0), (.2, .12), (.1, .3), (.04, .36), (0, .5)], 6, (cx + i * W, y + step * .9, cz + s * D / 2), MAR, 'paint')
                for i in np.linspace(-.5, .5, max(3, int(D / 1.7)))[1:-1]: m.lathe([(.17, 0), (.2, .12), (.1, .3), (.04, .36), (0, .5)], 6, (cx + s * W / 2, y + step * .9, cz + i * D), MAR, 'paint')
        y += step
    r = w * .13; m.lathe([(r * .9, y - .05), (r * 1.15, y + r * .3), (r * 1.05, y + r * .6), (r * .5, y + r * .85), (r * .62, y + r * 1.0), (r * .3, y + r * 1.25)], 10 if far else 24, (cx, 0, cz), MAR, 'paint'); y += r * 1.2
    m.lathe([(r * .22, y), (r * .42, y + r * .25), (r * .4, y + r * .45), (r * .12, y + r * .7), (r * .2, y + r * .8), (0, y + r * 1.3)], 8 if far else 16, (cx, 0, cz), GOLD, 'chrome')
def niche(m, x, z, yaw, y, w=.9, h=2.0): # a framed empty niche with a small pointed roof
    n = M(); n.box((0, h / 2, .03), (w, h, .06), GREY, 'stone', skip='k')
    for s in (-1, 1): n.box((s * w * .5, h / 2, .12), (.13, h, .24), MAR, 'paint', skip='k')
    n.box((0, -.06, .16), (w + .4, .14, .34), ROSE, 'stone', skip='k'); n.box((0, h + .05, .18), (w + .45, .12, .4), ROSE, 'stone', skip='k')
    for k in range(4): n.box((0, h + .22 + k * .2, .12), ((w + .1) * (1 - k * .24), .2, .26 - k * .04), MAR if k % 2 == 0 else MAR2, 'paint', skip='kb')
    m.add(n, (x, y, z), rotm(0, yaw))
def rammandir(far=False):
    """12.5 m wide in the hall, 28 m deep, about 27 m high over its plinth; the shrine is at the back (z = -8.5)"""
    m = M(); cz = -8.5; r = 4.8; H = 7.0; c2 = (MAR, ROSE, 'stone')
    if far: course(m, 0, cz, [(r * 1.12, 0), (r * 1.06, 1.1), (r, 1.2), (r, H - .7), (r * 1.1, H - .5), (r * 1.1, H), (r * .9, H + .2)], MAR)
    else:
        course(m, 0, cz, [(r * 1.16, 0), (r * 1.16, .3), (r * 1.10, .34), (r * 1.13, .6), (r * 1.06, .8), (r * 1.06, 1.0), (r * 1.1, 1.04), (r * 1.1, 1.2), (r, 1.3)], MAR2); course(m, 0, cz, [(r, 1.3), (r, 2.0)], MAR); course(m, 0, cz, [(r, 2.0), (r * 1.03, 2.04), (r * 1.03, 2.18), (r, 2.22)], ROSE, 'stone'); course(m, 0, cz, [(r, 2.22), (r, H - 1.5)], MAR); course(m, 0, cz, [(r, H - 1.5), (r * 1.03, H - 1.45), (r * 1.03, H - 1.25), (r, H - 1.2), (r, H - .75)], ROSE, 'stone'); course(m, 0, cz, [(r, H - .75), (r * 1.13, H - .55), (r * 1.13, H - .38), (r * 1.04, H - .3), (r * 1.08, H - .05), (r * .9, H + .2)], MAR2)
        for k in range(4):
            a = k * PI / 2; s, c = math.sin(a), math.cos(a)
            if k: niche(m, s * r, cz + c * r, a, 2.5, 1.7, 2.2)
            for e in (-1, 1): x, z = e * r * .56, r * .9; niche(m, c * x + s * z, cz - s * x + c * z, a, 2.5, .8, 1.9)
    y = H + .1; top = spire(m, 0, cz, y, 15.8, r * .86, c2, far, 14)               # the great spire and the smaller ones leaning on it
    for k in range(4):
        a = k * PI / 2; s, c = math.sin(a), math.cos(a); spire(m, s * 3.15, cz + c * 3.15, y, 9.4, 2.2, c2, far, 9); b = a + PI / 4; spire(m, math.sin(b) * 4.9, cz + math.cos(b) * 4.9, y, 5.8, 1.1, c2, far, 7)
    flag(m, .3, top - .3, cz, 3.6, 2.0)
    zb, zf = -3.6, 7.0; W = 6.0; h = 5.4                                          # the hall: open between its pillars, a low wall with a bench round it
    m.box((0, H / 2, -3.7), (6.4, H, 1.6), MAR, 'paint', skip='b')                # the neck between shrine and hall
    d, dh = 1.1, 3.2; z1 = -2.88; m.box((0, dh / 2, z1), (2 * d, dh, .06), 'd8541a', 'cloth', skip='b'); [m.box((s_ * (d + .2), dh / 2, z1 + .1), (.4, dh, .3), ROSE, 'stone', skip='b') for s_ in (-1, 1)]; m.box((0, dh + .25, z1 + .14), (3.4, .5, .4), ROSE, 'stone'); m.box((0, dh + .6, z1 + .1), (2.4, .24, .3), GOLD, 'chrome')
    X, Z_ = (-5.4, -1.9, 1.9, 5.4), (-2.9, .4, 3.6, 6.6)
    for x in X:
        for z in Z_:
            if abs(x) > 2 or z in (Z_[-1],): pillar(m, x, z, h, far)
    m.box((0, h + .22, (zb + zf) / 2), (2 * W + .2, .5, zf - zb + .2), MAR, 'paint'); m.box((0, h + .56, (zb + zf) / 2), (2 * W + 1.5, .18, zf - zb + 1.5), ROSE, 'stone'); m.box((0, h + .8, (zb + zf) / 2), (2 * W + .8, .34, zf - zb + .8), MAR2, 'paint', skip='b'); tiers(m, 0, (zb + zf) / 2, h + .95, 2 * W, zf - zb, 5 if far else 8, 1.0 if far else .62, far)
    for s_ in (-1, 1):
        m.box((s_ * 5.4, .5, 1.85), (.3, 1.0, 9.0), MAR, 'paint', skip='b'); m.box((s_ * 5.25, .98, 1.85), (.9, .12, 9.2), ROSE, 'stone')
        for x0 in (3.65,): m.box((s_ * x0, .5, 6.6), (3.0, 1.0, .3), MAR, 'paint', skip='b'); m.box((s_ * x0, .98, 6.5), (3.1, .12, .8), ROSE, 'stone')
        if not far: [m.box((s_ * 5.57, .5, z), (.05, .6, .7), GREY, 'stone') for z in np.arange(-2.1, 6.2, 1.1)]
    for x in (-2.2, 2.2): [pillar(m, x, z, 4.8, far, .56) for z in (9.0, 11.4)]   # the porch
    m.box((0, 5.0, 9.3), (5.9, .44, 5.2), MAR, 'paint'); m.box((0, 5.3, 9.3), (7.0, .16, 6.2), ROSE, 'stone'); tiers(m, 0, 9.3, 5.38, 5.6, 5.0, 3 if far else 5, .8 if far else .5, far)
    for z in (-.8, 2.2, 5.2): m.box((0, h - .08, z), (.9, .06, .9), 'ffe7b0', 'light', 2)
    m.box((0, 4.72, 9.3), (.8, .06, .8), 'ffe7b0', 'light', 2)
    for w_, d_, y_, z_ in ((2 * W + 1.52, zf - zb + 1.52, h + .5, (zb + zf) / 2), (7.02, 6.22, 5.24, 9.3)): # a line of lamps under the eaves
        for s_ in (-1, 1): m.box((0, y_, z_ + s_ * d_ / 2), (w_, .05, .05), 'ffc46a', 'light'); m.box((s_ * w_ / 2, y_, z_), (.05, .05, d_), 'ffc46a', 'light')
    if far: return m
    for x, z, hh in ((0, 7.6, 4.9), (-3.4, 2, h), (3.4, 2, h)): m.lathe([(.015, hh - .1), (.015, 2.75)], 4, (x, 0, z), '6a5a3a', 'chrome'); m.lathe([(.05, 2.76), (.17, 2.7), (.22, 2.42), (.32, 2.24), (.27, 2.24), (0, 2.5)], 16, (x, 0, z), 'c9962a', 'chrome')     # bells
    for z, w_, hh in ((11.72, 2.0, 4.2), (6.95, 1.6, 4.7)):                        # marigold strings across the way in
        for x in np.arange(-w_, w_ + .01, .2): m.lathe([(0, 0), (.08, .07), (0, .14)], 5, (x, hh - .42 * abs(math.sin(x * PI / 2 * (1.5 / w_) + PI / 2)), z), 'f29a12' if round(x / .2) % 2 else 'f6c81e', 'cloth')
    for a in np.linspace(0, 2 * PI, 9)[:-1]: m.box((math.sin(a) * 2.2, .012, 1.9 + math.cos(a) * 2.2), (.5, .02, 1.5), ROSE, 'stone', 0, rotm(0, a), skip='b')      # a flower of stone in the floor
    return m
def chhat(m, x, y, z, r, far): # small domed pavilion on a roof
    for a in range(4): m.box((x + r * .7 * (1 if a % 2 else -1), y + r * .7, z + r * .7 * (1 if a > 1 else -1)), (r * .2, r * 1.4, r * .2), MAR, 'paint', skip='tb')
    m.box((x, y + r * 1.45, z), (r * 2.3, r * .16, r * 2.3), ROSE, 'stone'); m.lathe([(r * .9, y + r * 1.5), (r * .98, y + r * 1.75), (r * .8, y + r * 2.15), (r * .4, y + r * 2.45), (0, y + r * 2.6)], 8 if far else 20, (x, 0, z), MAR, 'paint'); m.lathe([(r * .1, y + r * 2.5), (r * .16, y + r * 2.75), (0, y + r * 3.1)], 8, (x, 0, z), GOLD, 'chrome')
def gate(far=False):
    """gateway of 15 m with a middle opening of 5 m and two side ones of 2 m"""
    m = M(); n = 6 if far else 16; T = 1.5
    for x, w, h in ((-6.9, 1.3, 6.0), (-3.3, 1.5, 7.2), (3.3, 1.5, 7.2), (6.9, 1.3, 6.0)):
        m.box((x, h / 2, 0), (w, h, T), MAR, 'paint', skip='b', bev=0 if far else .05); m.box((x, .45, 0), (w + .25, .9, T + .25), MAR2, 'paint', skip='b'); m.box((x, .95, 0), (w + .3, .12, T + .3), ROSE, 'stone')
        if not far:
            for s in (1, -1): niche(m, x, s * T / 2, 0 if s > 0 else PI, 1.6, w * .5, 1.9)
    def arch(x0, x1, y0, rise, top):
        P = [(x0 + (x1 - x0) * k / n, y0 + rise * (1 - abs(2 * k / n - 1) ** 2.2) ** .62) for k in range(n + 1)]
        for a, b in zip(P, P[1:]):
            m.face([(a[0], a[1], T / 2), (b[0], b[1], T / 2), (b[0], top, T / 2), (a[0], top, T / 2)], MAR, 'paint'); m.face([(b[0], b[1], -T / 2), (a[0], a[1], -T / 2), (a[0], top, -T / 2), (b[0], top, -T / 2)], MAR, 'paint'); m.face([(a[0], a[1], -T / 2), (b[0], b[1], -T / 2), (b[0], b[1], T / 2), (a[0], a[1], T / 2)], ROSE, 'stone')
    arch(-2.55, 2.55, 4.2, 1.7, 7.2); [arch(min(s * 4.05, s * 6.25), max(s * 4.05, s * 6.25), 3.2, 1.1, 6.0) for s in (-1, 1)]
    m.box((0, 7.36, 0), (8.9, .32, T + .7), ROSE, 'stone'); m.box((0, 7.85, 0), (8.2, .7, T), MAR, 'paint', skip='b'); m.box((0, 8.28, 0), (8.6, .16, T + .4), ROSE, 'stone')
    for s in (-1, 1): m.box((s * 5.95, 6.12, 0), (3.5, .26, T + .6), ROSE, 'stone'); chhat(m, s * 6.6, 6.25, 0, .62, far); chhat(m, s * 3.3, 8.36, 0, .7, far); m.box((0, 7.15, s * (T / 2 + .36)), (8.9, .05, .05), 'ffc46a', 'light')
    chhat(m, 0, 8.36, 0, 1.15, far); flag(m, .1, 11.6, 0, 1.6, 1.1); return m
def mwall(far=False): # 3 m of the garden wall: marble posts, a jali between them
    m = M(); m.box((0, .25, 0), (3, .5, .3), MAR2, 'paint', skip='b'); m.box((0, 1.32, 0), (3, .12, .36), ROSE, 'stone'); m.box((-1.5, .8, 0), (.36, 1.6, .42), MAR, 'paint', skip='b', bev=0 if far else .03); m.lathe([(.2, 1.6), (.24, 1.7), (.12, 1.92), (0, 2.0)], 6 if far else 10, (-1.5, 0, 0), MAR, 'paint')
    if far: m.box((0, .88, 0), (3, .76, .06), GREY, 'stone', skip='tb'); return m
    for x in np.arange(-1.2, 1.5, .3): m.box((x, .88, 0), (.07, .78, .1), MAR, 'paint', skip='tb')
    for s in (-1, 1): [m.box((x, .88, 0), (.05, .86, .06), MAR2, 'paint', 0, rotm(0, 0, s * .37), skip='tb') for x in np.arange(-1.05, 1.3, .3)]
    return m
def deep(far=False): # a tower of lamps, 7 m
    m = M(); m.lathe([(1.0, 0), (1.0, .3), (.8, .35), (.8, .8), (.45, .95), (.42, 1.2), (.24, 5.9), (.4, 6.05), (.42, 6.2), (.1, 6.3), (.2, 6.5), (0, 6.95)], 8 if far else 20, (0, 0, 0), MAR, 'paint')
    for k in range(6):
        y = 1.6 + k * .72; r = .95 - k * .1; n = 8
        m.lathe([(.3, y - .1), (r, y), (r, y + .05), (.3, y + .05)], 8 if far else 20, (0, 0, 0), ROSE, 'stone')
        for i in range(0 if far else n): a = i * 2 * PI / n + k * .4; m.lathe([(.05, y + .05), (.08, y + .1), (.02, y + .12), (0, y + .24)], 6, (math.sin(a) * (r - .1), 0, math.cos(a) * (r - .1)), 'ffb040', 'light', 2)
    return m
# ---------------------------------------------------------------- fronts of glass and panels
MUL = '4a5158'
def pane(m, x, w, y, h, z=.03): m.face([(x - w / 2, y, z), (x + w / 2, y, z), (x + w / 2, y + h, z), (x - w / 2, y + h, z)], (1, 1, 1), 'glass', 0, uv=[(0, 0), (1, 0), (1, 1), (0, 1)])
def panel(m, x, y, w, h, far): # a metal panel with a dark joint round it
    if far: m.face([(x - w / 2, y, .05), (x + w / 2, y, .05), (x + w / 2, y + h, .05), (x - w / 2, y + h, .05)], 'ffffff', 'paint', 1); return
    m.box((x, y + h / 2, .035), (w - .03, h - .03, .07), 'ffffff', 'paint', 1, skip='k')
def back(m, h=4): m.face([(-2, 0, .01), (2, 0, .01), (2, h, .01), (-2, h, .01)], '2a2d30', 'paint')
def curtain(far=False):
    m = M(); back(m); m.face([(-2, 0, .05), (2, 0, .05), (2, .8, .05), (-2, .8, .05)], '33454f', 'body'); [pane(m, x, 2, .8, 3.2) for x in (-1, 1)]
    for x in (-2, 0): m.box((x, 2, .09), (.07, 4, .18), 'c8cdd2', 'paint', 1, skip='tbk')
    if not far: [m.box((0, y, .07), (4, .06, .13), MUL, 'paint', skip='lrk') for y in (.03, .8, 3.0)]; [m.box((x, 2, .05), (.04, 4, .07), MUL, 'paint', skip='tbk') for x in (-1, 1)]
    return m
def ribbon(far=False):
    m = M(); back(m); [panel(m, x, 0, 2, 1.15, far) for x in (-1, 1)]; [panel(m, x, 3.1, 2, .9, far) for x in (-1, 1)]; [pane(m, x, 2, 1.15, 1.95) for x in (-1, 1)]; m.box((0, 3.1, .3), (4, .12, .6), 'f1eee6', 'paint', skip='lrk')
    if not far: m.box((0, 1.15, .1), (4, .08, .2), 'd9d6ce', 'paint', skip='lrk'); [m.box((x, 2.12, .05), (.05, 1.9, .08), MUL, 'paint', skip='tbk') for x in (-2, -1, 0, 1)]
    return m
def blank(far=False):
    m = M(); back(m); [panel(m, x, y, 2, 2, far) for x in (-1, 1) for y in (0, 2)]; return m
def room_(far=False): # a hotel room: panel wall, a tall window and a shallow balcony with glass
    m = M(); back(m); panel(m, -1.35, 0, 1.3, 4, far); panel(m, 1.65, 0, .7, 4, far); panel(m, .3, 3.0, 2, 1, far); pane(m, .3, 2, .1, 2.9); m.box((.3, .05, .5), (2.5, .14, 1.0), 'e9e5db', 'paint', skip='k'); m.box((.3, 3.06, .3), (2.5, .1, .6), 'e9e5db', 'paint', skip='k')
    m.box((.3, 1.1, .98), (2.5, .05, .06), 'b9bec2', 'chrome')
    if far: return m
    m.box((.3, .6, .98), (2.4, .9, .02), '9fb4b8', 'carglass'); [m.box((.3 + s * 1.22, .6, .55), (.03, .95, .85), '9fb4b8', 'carglass') for s in (-1, 1)]; m.box((.3, 1.6, .05), (.06, 2.9, .07), MUL, 'paint', skip='tbk'); m.box((.3, 2.85, .2), (2.2, .05, .05), 'fff0cc', 'light'); return m
def store(far=False):
    m = M(); back(m, 4.5); m.box((0, .1, .08), (4, .2, .16), '4a4643', 'stone', skip='lrkb'); [pane(m, x, 2, .2, 3.1) for x in (-1, 1)]; [panel(m, x, 3.3, 2, 1.2, far) for x in (-1, 1)]
    m.box((-2, 1.75, .1), (.22, 3.1, .2), 'c8cdd2', 'paint', 1, skip='tbk'); m.box((0, 3.3, .45), (4, .1, .9), '3a3f44', 'paint', skip='lrk'); m.box((0, 3.24, .6), (3.4, .03, .1), 'fff0cc', 'light')
    if not far: m.box((0, 1.75, .05), (.06, 3.1, .08), MUL, 'paint', skip='tbk'); m.box((.9, 2.5, .05), (1.9, .05, .07), MUL, 'paint', skip='k'); [m.box((x, 1.25, .1), (.04, .7, .05), 'd6dadd', 'chrome') for x in (.84, .98)]
    return m
def trim(far=False): # the edge of the roof, with a line of light that is on at night
    m = M(); m.box((0, .55, .0), (4, 1.1, .3), 'ffffff', 'paint', 1, skip='lrb'); m.box((0, 1.12, .0), (4, .08, .44), 'd9d6ce', 'paint', skip='lr'); m.box((0, .05, .2), (4, .1, .14), '3a3f44', 'paint', skip='lrk'); m.box((0, .12, .2), (4, .05, .05), 'bfe0ff', 'light'); return m
def fin(far=False): m = M(); m.box((0, 2, .45), (.16, 4, .9), 'ffffff', 'paint', 1, skip='ktb'); return m
def entry(far=False):
    """way into a mall or hotel, 11 m wide: stone frame, sliding doors, a flat roof in front on two round columns"""
    m = M(); S_ = '8a7461'
    for s in (-1, 1): m.box((s * 4.9, 3, .4), (1.2, 6, .8), S_, 'stone', skip='bk', bev=0 if far else .04); m.lathe([(.42, .0), (.42, .5), (.3, .55), (.3, 4.6)], 8 if far else 20, (s * 4.6, 0, 6.4), 'e9e5db', 'stone'); m.lathe([(.44, 0), (.44, .48), (.43, .5)], 8 if far else 20, (s * 4.6, 0, 6.4), S_, 'stone')
    m.box((0, 5.6, .4), (8.6, .8, .8), S_, 'stone', skip='lrk'); m.face([(-4.3, 0, .05), (4.3, 0, .05), (4.3, 5.2, .05), (-4.3, 5.2, .05)], '2a2d30', 'paint'); [pane(m, x, 2.12, .1, 2.7, .1) for x in (-3.2, -1.07, 1.07, 3.2)]; [pane(m, x, 2.12, 2.9, 2.2, .1) for x in (-3.2, -1.07, 1.07, 3.2)]
    for x in (-4.26, -2.13, 0, 2.13, 4.26): m.box((x, 2.6, .14), (.08, 5.2, .12), 'd6dadd', 'chrome', skip='tbk')
    m.box((0, 2.85, .14), (8.6, .12, .14), 'd6dadd', 'chrome', skip='lrk')
    if not far: [m.box((x, 1.2, .2), (.05, .9, .05), 'd6dadd', 'chrome') for x in (-.2, .2)]; [m.box((x, 4.53, z), (.35, .05, .35), 'fff0cc', 'light', 2) for x in (-3.4, 0, 3.4) for z in (1.8, 4.6)]
    m.box((0, 4.78, 3.9), (11, .44, 7.0), 'f1eee6', 'paint'); m.box((0, 4.78, 7.44), (11.1, .5, .1), 'c9a24a', 'chrome'); [m.box((s * 5.53, 4.78, 3.9), (.08, .5, 7.1), 'c9a24a', 'chrome') for s in (-1, 1)]; m.box((0, 4.5, 7.3), (10.8, .05, .06), 'ffe0a0', 'light')
    m.box((0, .06, 2.0), (9.8, .12, 4.0), 'bdb2a0', 'stone', skip='b'); return m
def chiller(far=False):
    m = M(); m.box((0, 1.0, 0), (3.4, 1.7, 1.8), 'b9bec0', 'paint', skip='b'); m.box((0, .1, 0), (3.5, .2, 1.9), '5b6166', 'rust', skip='b')
    if not far:
        for s in (-1, 1): m.box((0, 1.0, s * .91), (3.0, 1.2, .02), '5f666b', 'corrugated')
        for x in (-.85, .85): m.lathe([(.68, 1.85), (.68, 2.1), (.6, 2.1), (.58, 1.92), (.1, 1.92), (.1, 2.0), (0, 2.02)], 18, (x, 0, 0), '4a5055', 'paint')
    return m
def build(piece, K):
    piece('rammandir', [rammandir(), rammandir(True)], ao=32, reach=2.2, ground=0, soft=.7); piece('rm_gate', [gate(), gate(True)], ao=32, reach=1.8, soft=.7); piece('rm_wall', [mwall(), mwall(True)], soft=.7); piece('rm_deep', [deep(), deep(True)], soft=.8)
    for n, f in (('mg_curtain', curtain), ('mg_ribbon', ribbon), ('mg_panel', blank), ('mg_room', room_), ('mg_store', store), ('mg_trim', trim), ('mg_fin', fin)): piece(n, [f(), f(True)], True, ao=16, soft=.5)
    piece('mg_entry', [entry(), entry(True)], True, ao=24, reach=2, soft=.5); piece('mg_chiller', [chiller(), chiller(True)], soft=.7)
