"""Country buses as they stand in every bus stand of the region: a long one and a short one, painted steel, open windows with bars, a carrier on the roof. No operator's name."""
import math
import numpy as np
from mk import M, hx, rotm
from kit_living import loft, subd, wheel, with_wheels, plate
PI = math.pi
WH = {'bus': (.50, .28, [(-1.08, 2.95), (1.08, 2.95), (-1.05, -2.35), (1.05, -2.35)]), 'minibus': (.41, .24, [(-.94, 2.0), (.94, 2.0), (-.92, -1.55), (.92, -1.55)])}
def bus(L, W, H, kind, lod=0):
    """L long, W wide, roof at H; z = forward, wheels on y = 0"""
    m = M(); w, h = W / 2, L / 2
    if lod: full = m.tube; m.tube = lambda pts, r, n=6, *a, **k: full(pts, r, 3, *a, **{**k, 'caps': False}) if len(pts) < 3 and abs(pts[0][2] - pts[1][2]) > 1 else m   # far away only the long rails of the carrier
    B, R, D = ('body', 'ffffff', 1), ('body', 'f1eee4', 0), ('paint', '232426', 0); y0 = .42; belt = y0 + (H - y0) * .40; top = y0 + (H - y0) * .80; r, _, at = WH[kind]
    P = lambda k, d=0: [(w * k * .90, y0 + d), (w * k * .985, y0 + .14 + d * .6), (w * k, belt), (w * k * .975, top), (w * k * .88, H - .10 - d * .4), (0, H - d * .3)]
    rows = [(-h, P(.94, .10)), (-h + .10, P(.985, .03)), (-h + .45, P(1)), (-h * .33, P(1)), (h * .33, P(1)), (h - .75, P(1)), (h - .22, P(.985, .02)), (h - .02, P(.93, .10))]
    vs, fs, n = loft([[(x, y, z) for x, y in s] for z, s in rows]); lay = []
    for i in range(len(rows) - 1):
        for j in range(n - 1): lay.append(B if j < 2 else R)
    e = (len(rows) - 1) * n
    for o, back in ((0, True), (e, False)):                                       # both ends: a plain wall, closed along the middle
        b = len(vs); dz = -.03 if back else .05; vs += [(0, vs[o + j][1], vs[o][2] + dz) for j in range(n - 1)]
        for j in range(n - 1):
            q = (o + j, o + j + 1, b + j + 1, b + j) if j < n - 2 else (o + j, o + j + 1, b + j); fs.append(q[::-1] if back else q); lay.append(B if j < 2 else R)
    subd(m, vs, fs, lay, 1 if lod == 0 else 0, [(i * n + 2, (i + 1) * n + 2, .9) for i in range(len(rows) - 1)] + [(i * n + 3, (i + 1) * n + 3, .5) for i in range(len(rows) - 1)] + [(o + j, o + j + 1, .75) for o in (0, e) for j in range(n - 2)])
    hh = top - belt - .16; my = (top + belt) / 2; nb = round((L - 2.3) / 1.12); z1 = h - 1.55; bay = (L - 2.3) / nb; lean = math.atan2(w * .025, top - belt)
    for s in (-1, 1):
        Q = lambda x, y, z: (s * x, y, z); tilt = rotm(0, 0, s * lean)
        m.box(Q(w * 1.003, belt + .02, -.3), (.03, .10, L - 1.5), 'd9a514', 'body', 0, bev=.01); m.box(Q(w * .998, y0 + .34, -.2), (.03, .07, L - 1.7), 'f1eee4', 'body', 0, bev=.01)   # bands of colour
        for k in range(nb):
            z = z1 - bay * (k + .5); door = s < 0 and k == 0
            if door: m.box(Q(w * 1.0, (y0 + top) / 2 + .02, z), (.05, top - y0 - .1, bay * .82), '14181b', 'carglass'); m.box(Q(w * 1.02, (y0 + belt) / 2, z), (.03, belt - y0 - .12, bay * .74), 'ffffff', 'body', 1, bev=.01); m.tube([Q(w + .07, y0 + .35, z + bay * .46), Q(w + .07, top - .3, z + bay * .46)], .016, 5, 'c9ccce', 'chrome'); m.box(Q(w * .97, y0 - .13, z), (.32, .04, bay * .7), '3a3b3c', 'paint'); continue
            m.box(Q(w * .982, my, z), (.05, hh, bay - .15), '161b1e', 'carglass', 0, tilt)
            if lod == 0:
                f = 'b9bcbd'; m.box(Q(w * .992, my + hh / 2, z), (.05, .035, bay - .12), f, 'chrome', 0, tilt); m.box(Q(w * .998, my - hh / 2, z), (.05, .035, bay - .12), f, 'chrome', 0, tilt); m.box(Q(w * .995, my, z), (.05, hh, .025), f, 'chrome', 0, tilt)
                for q in (-.28, -.10, .08): m.tube([Q(w * 1.0 + .012, my + hh * q, z - bay / 2 + .08), Q(w * 1.0 + .012, my + hh * q, z + bay / 2 - .08)], .009, 3, f, 'chrome', caps=False)
        m.box(Q(w * .985, my + .05, h - 1.05), (.05, hh, .72), '161b1e', 'carglass', 0, tilt)                 # the driver's side window
        m.tube([Q(w * .97, top - .15, h - .25), Q(w + .22, top - .1, h + .12), Q(w + .24, top - .45, h + .12)], .016, 4, '1c1d1e', 'paint', caps=False); m.box(Q(w + .24, top - .55, h + .12), (.18, .34, .05), '1c1d1e', 'paint', 0, bev=.02); m.box(Q(w + .24, top - .55, h + .091), (.15, .30, .008), '9fb0ba', 'chrome')
        m.lathe([(.15, 0), (.13, .02), (.07, .05), (0, .05)], 10, Q(w * .64, y0 + .37, h + .07), 'f4f0e2', 'light', R=rotm(PI / 2)); m.lathe([(.15, 0), (.17, .03), (.15, .05)], 12, Q(w * .64, y0 + .37, h + .055), 'c9ccce', 'chrome', R=rotm(PI / 2)); m.box(Q(w * .82, y0 + .37, h - .02), (.10, .14, .08), 'e08a1a', 'light', 0, rotm(0, s * .4), bev=.02)
        m.box(Q(w * .78, y0 + .55, -h - .0), (.14, .42, .10), 'b01818', 'light', 2, bev=.02); m.box(Q(w * .78, y0 + .22, -h - .0), (.14, .12, .10), 'e08a1a', 'light', 0, bev=.02)
        for _, z in at[::2]: # dark housings and arches, mud flaps
            a = np.linspace(-.10, PI + .10, 12 if lod == 0 else 7); rr = r + .13; x = w + .012
            m.grid([[Q(x + .02 * k_, r + (rr - .05 * k_) * math.sin(t), z + (rr - .05 * k_) * math.cos(t)) for t in (a if s < 0 else a[::-1])] for k_ in (1, 0)], '1c1d1e', 'rubber', 0, True); m.grid([[Q(x, r + q * math.sin(t), z + q * math.cos(t)) for t in (a if s > 0 else a[::-1])] for q in (.0, rr - .02)], '0c0c0c', 'rubber', 0, True, smooth=False)
            m.box(Q(w - .17, .36, z - r - .16), (.34, .42, .02), '191919', 'rubber')
    # front: split windscreen, board for the route, grille, bumper
    f = rotm(-.07)
    for s in (-1, 1): m.box((s * w * .44, my + .03, h + .03), (w * .84, hh + .12, .05), '161b1e', 'carglass', 0, rotm(-.07, s * .07), bev=.02); m.tube([(s * .1, my - hh / 2, h + .06), (s * .62, my - .05, h + .03)], .012, 4, '151515', 'rubber')
    m.box((0, top + .13, h + .0), (w * 1.35, .28, .16), '2a2c2e', 'paint', 0, f, bev=.02); m.box((0, top + .13, h + .084), (w * 1.27, .22, .01), 'f2c230', 'light', 0, f)
    m.box((0, y0 + .36, h + .05), (w * .82, .30, .07), '1a1b1c', 'rubber', 0, bev=.02); [m.box((0, y0 + .26 + .07 * i, h + .09), (w * .78, .022, .02), 'c9ccce', 'chrome') for i in range(4)]
    m.box((0, y0 - .02, h + .05), (W * .96, .22, .16), 'e7e4da', 'paint', 0, bev=.04); m.box((0, y0 - .02, -h - .03), (W * .92, .20, .12), '2a2c2e', 'paint', 0, bev=.03); plate(m, (0, y0 - .01, h + .135), yellow=True); plate(m, (0, y0 + .30, -h - .05), rotm(0, PI), yellow=True)
    m.box((0, my + .02, -h - .02), (w * 1.3, hh * .9, .08), '161b1e', 'carglass', 0, bev=.02); m.box((0, .36, 0), (W * .74, .16, L * .9), '151515', 'rubber')
    # the carrier, its ladder and what travels on top
    ry = H + .20; x0 = w * .78; za, zb = -h + .5, h - 2.1
    for s in (-1, 1): m.tube([(s * x0, ry, za), (s * x0, ry, zb)], .018, 5, 'd7d9da', 'chrome'); m.tube([(s * x0, ry - .12, za), (s * x0, ry - .12, zb)], .014, 4, 'd7d9da', 'chrome')
    for z in np.linspace(za, zb, 7 if lod == 0 else 4): m.tube([(-x0, H - .12, z), (-x0, ry, z)], .014, 4, 'd7d9da', 'chrome'); m.tube([(x0, H - .12, z), (x0, ry, z)], .014, 4, 'd7d9da', 'chrome'); m.tube([(-x0, H + .03, z), (x0, H + .03, z)], .014, 4, 'd7d9da', 'chrome')
    for z in (za, zb): m.tube([(-x0, ry, z), (x0, ry, z)], .018, 5, 'd7d9da', 'chrome')
    for s in (-1, 1): m.tube([(w * .30 + s * .17, y0 + .2, -h - .10), (w * .30 + s * .17, H - .05, -h - .08), (w * .30 + s * .17, ry, za)], .016, 4, 'd7d9da', 'chrome')
    if lod == 0: [m.box((w * .30, y0 + .35 + .32 * i, -h - .10), (.34, .025, .025), 'd7d9da', 'chrome') for i in range(int((H - y0 - .4) / .32))]
    for x, z, a, d, c, l in ((-.45, -1.0, .2, (.7, .34, .5), '7c2d2d', 'cloth'), (.35, -1.25, -.1, (.55, .30, .8), '2d4d7c', 'cloth'), (-.2, -2.0, .05, (.9, .28, .6), '9a7b4f', 'goods'), (.42, -.3, .3, (.5, .36, .45), 'b9a06a', 'goods')): m.box((x, H + .05 + d[1] / 2, z * L / 10), d, c, l, 0, rotm(0, a), bev=.08)
    return m
def build(piece, K):
    for k, L, W, H in (('bus', 9.9, 2.44, 3.02), ('minibus', 7.0, 2.10, 2.62)):
        r, w, at = WH[k]; hub = 'd9a514'; piece(k, [with_wheels(bus(L, W, H, k), r, w, at, hub=hub), with_wheels(bus(L, W, H, k, 1), r, w, at, n=10, spokes=0, hub=hub)], reach=.8); piece(k + '_body', bus(L, W, H, k), reach=.8, hero=1); piece(k + '_wheel', wheel(r, w, n=24, hub=hub), ground=0, ao=0, hero=1)
    b = M(); b.face([(-.72, -.105, 0), (.72, -.105, 0), (.72, .105, 0), (-.72, .105, 0)], 'ffffff', 'sign', 0, uv=[(0, 1), (1, 1), (1, 0), (0, 0)]); piece('busboard', b, ground=0, ao=0)   # the name of the town it goes to
    t = M(); t.box((0, 0, 0), (1.25, .05, .09), 'f7f4e6', 'light', 2); t.box((0, .03, 0), (1.3, .03, .05), 'd7d9da', 'paint'); piece('tube', t, ground=0, ao=0)   # a tube light under the roof
