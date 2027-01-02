"""The round cricket stadium of Nava Raipur, one bay of 6 degrees at a time: lower seats, frame, upper seats, roof; a ramp tower, the main front, the name.
The round plan, the eleven ramp towers and the field are map data (OpenStreetMap through Overture). No free photo was found, heights and looks are our own.
Every bay: origin on the ground at 121 m from the middle, +z looks outward. r below = distance from the middle."""
import math, numpy as np
from mk import M, rotm
from ramp import R0, R1, END, TOP, height, helix, open_
PI = math.pi; RO = 121.; TAN = math.tan(math.radians(3)); DK, CO, W, BL, SF, GR = '33383c', 'c9c4b8', 'f1eee6', '1f5fa8', 'e8862e', '8f979c'
LOW = lambda i: (84.0 + .9 * i, 1.2 + .38 * i)          # one step of the lower stand: front edge, height
UPP = lambda i: (106.0 + .88 * i, 12.0 + .5 * i)
def q(m, pts, c, lay, want): n = np.cross(np.subtract(pts[1], pts[0]), np.subtract(pts[2], pts[0])); m.face(pts if n @ np.array(want) > 0 else pts[::-1], c, lay)
def at(t, r, y): return (t * r * TAN, y, r - RO)        # t = -1..1 across the bay
def tint(c, k): return ''.join('%02x' % int(max(0, min(255, int(c[i:i + 2], 16) * k))) for i in (0, 2, 4))
def seats(step, n, cols, far, aisle, off=0):
    m = M(); rng = np.random.default_rng(7 + off)
    for i in range(n):
        r, y = step(i); hw = r * TAN - aisle; c = cols[i % len(cols)] if len(cols) < 4 else cols[i * len(cols) // n]; z = r + .62 - RO
        if far: q(m, [(-hw, y + .1, z - .25), (hw, y + .1, z - .25), (hw, y + .72, z + .14), (-hw, y + .72, z + .14)], tint(c, .92), 'paint', (0, .5, -1)); continue
        k = int(2 * hw / .56)
        for j in range(k):
            x = -hw + 2 * hw * (j + .5) / k; cc = tint(c, .9 + .16 * rng.random()); a = .23; f = lambda x0, x1, *p: [(x0, p[0], p[1]), (x1, p[0], p[1]), (x1, p[2], p[3]), (x0, p[2], p[3])]
            q(m, f(x - a, x + a, y + .42, z - .28, y + .40, z + .12), cc, 'paint', (0, 1, 0)); q(m, f(x - a, x + a, y + .42, z - .28, y + .1, z - .2), tint(cc, .7), 'paint', (0, 0, -1))
            q(m, f(x - a, x + a, y + .40, z + .1, y + .82, z + .2), cc, 'paint', (0, 0, -1)); q(m, f(x - a, x + a, y + .1, z + .14, y + .82, z + .24), tint(cc, .75), 'paint', (0, 0, 1))
    return m
def frame(far=False, gate=False):
    m = M(); n = 17; T = (-1, 1)
    bar = lambda r0, r1, y0, y1, c, lay, want: q(m, [at(-1, r0, y0), at(1, r0, y0), at(1, r1, y1), at(-1, r1, y1)], c, lay, want)
    if not gate: # rooms on the ground floor: plastered wall with shutters
        bar(118, 118, 0, 7.6, 'e6dcc8', 'plaster', (0, 0, 1)); bar(118.02, 118.02, 0, .9, 'b5623c', 'stone', (0, 0, 1))
        if not far:
            for x in (-3.9, 0, 3.9): m.box((x, 1.75, -2.96), (2.7, 2.9, .1), ('5f7f96', '7c8f6a', '5f7f96')[int(x / 3.9) + 1], 'shutter', skip='k'); m.box((x, 3.35, -2.6), (3.1, .12, .9), CO, 'concrete'); m.box((x, 5.5, -2.97), (2.4, 1.0, .1), '4a6474', 'carglass', skip='k')
    bar(121.3, 121.3, 7.45, 8.05, W, 'concrete', (0, 0, 1)); bar(118, 121.3, 7.55, 7.55, CO, 'concrete', (0, -1, 0))
    # the upper stand: steps, soffit, faces
    if far: bar(106, 121, 12.0, 20.3, 'bdb7a9', 'concrete', (0, 1, -.5))
    else:
        for i in range(n): r, y = UPP(i); bar(r, r, y - .5, y, CO, 'concrete', (0, 0, -1)); bar(r, r + .88, y, y, 'd4cfc2', 'concrete', (0, 1, 0))
    bar(105.6, 122, 10.9, 19.2, 'd8d2c4', 'plaster', (0, -1, .4)); bar(105.6, 105.6, 10.9, 13.0, W, 'paint', (0, 0, -1)); bar(105.58, 105.58, 11.3, 11.75, SF, 'paint', (0, 0, -1)); bar(105.58, 105.58, 11.95, 12.1, BL, 'paint', (0, 0, -1)); bar(105.6, 105.8, 13, 13, W, 'paint', (0, 1, 0)); bar(105.8, 105.8, 12, 13, W, 'paint', (0, 0, 1))
    bar(122, 122, 16.6, 21.6, W, 'paint', (0, 0, 1)); bar(121, 121, 20, 21.6, W, 'paint', (0, 0, -1)); bar(121, 122, 21.6, 21.6, W, 'paint', (0, 1, 0)); bar(122, 122, 16.6, 16.6, W, 'paint', (0, -1, 0))
    if not far:
        for y in np.arange(17.3, 21.2, .62): m.box((0, y, 1.16), (2 * 122 * TAN, .22, .3), (BL if y > 20.4 else 'd8dcdc'), 'paint', skip='lr')
    # columns and the raking beam on the left edge
    x = -1; c = lambda r, y: np.array(at(x, r, y)); m.tube([c(120, 0), c(120, 7.5)], .42, 6 if far else 12, W, 'plaster', caps=False); m.tube([c(119.6, 8), c(121.2, 17.5)], .36, 6 if far else 10, W, 'plaster', caps=False); m.tube([c(106.8, 8), c(106.8, 11.4)], .3, 6 if far else 10, W, 'plaster', caps=False)
    if not far:
        a, b = c(106, 10.9), c(122, 19.0)
        for s in (-1, 1): q(m, [a + [s * .22, 0, 0], b + [s * .22, 0, 0], b + [s * .22, -1.1, 0], a + [s * .22, -.5, 0]], W, 'concrete', (s, 0, 0))
        q(m, [a + [-.22, -.5, 0], a + [.22, -.5, 0], b + [.22, -1.1, 0], b + [-.22, -1.1, 0]], W, 'concrete', (0, -1, .5))
        m.box((0, 10.6, -7), (3.2, .07, .3), 'fff2d6', 'light'); m.box((0, 7.4, -1.4), (2.4, .07, .3), 'fff2d6', 'light')
    return m
def roof(far=False): # white skin on steel arms, open to the field; a row of lamps along the inner edge
    m = M(); R = np.linspace(124.5, 98, 4 if far else 10); Y = lambda r: 25.2 + 5.2 * math.sin(min(1, (124.5 - r) / 26.5) * PI * .5) ** .8
    for a, b in zip(R, R[1:]):
        for dy, c, w in ((.14, 'f4f4f0', 1), (0, 'e9e4d8', -1)): mid = .55 if not far else 0; A, B, C, D = at(-1, a, Y(a) + dy), at(0, a, Y(a) + dy + mid), at(0, b, Y(b) + dy + mid), at(-1, b, Y(b) + dy); q(m, [A, B, C, D], c, 'cloth', (0, w, 0)); A, D = at(1, a, Y(a) + dy), at(1, b, Y(b) + dy); q(m, [B, A, D, C], c, 'cloth', (0, w, 0))
    for s in (-1, 1): q(m, [at(0, 98, Y(98) + .7), at(s, 98, Y(98) + .2), at(s, 98, Y(98) - .3), at(0, 98, Y(98) + .1)], BL, 'paint', (0, 0, -1)); q(m, [at(0, 124.5, 25.9), at(s, 124.5, 25.4), at(s, 124.5, 25.0), at(0, 124.5, 25.5)], BL, 'paint', (0, 0, 1))
    p = lambda r, y: np.array(at(-1, r, y)); n = 4 if far else 8; m.tube([p(121.6, 19), p(122.6, 24), p(122.0, Y(122) - .25)], .24, n, W, 'paint', caps=False)
    arm = [p(r, Y(r) - .2) for r in (124.3, 118, 110, 103, 98.2)]; m.tube(arm, .14, n, W, 'paint'); low = [p(122.4, 23), p(116, Y(116) - 1.9), p(108, Y(108) - 1.5), p(98.4, Y(98) - .3)]; m.tube(low, .1, n, W, 'paint')
    if not far:
        for a, b in ((low[1], arm[1]), (low[1], arm[2]), (low[2], arm[2]), (low[2], arm[3])): m.tube([a, b], .06, 6, W, 'paint')
        for t in (-.66, -.33, 0, .33, .66): x, y, z = at(t, 98.5, Y(98) - .1); m.box((x, y, z), (1.2, .5, .25), DK, 'paint', r=rotm(.5)); m.box((x, y - .1, z - .17), (1.0, .36, .06), 'fffbe8', 'light', r=rotm(.5))
    else: x, y, z = at(0, 98.5, Y(98) - .2); m.box((x, y, z - .1), (7, .36, .1), 'fffbe8', 'light')
    return m
def tower(far=False):
    m = M(); m.lathe([(R0 - .1, 0), (R0 - .1, 12.2)], 10 if far else 20, (0, 0, 0), 'e9e0ce', 'plaster'); A = helix(8 if far else 24); c = lambda r, a, y: (r * math.sin(a), y, r * math.cos(a))
    for a, b in zip(A, A[1:]):
        ya, yb = height(a), height(b); mid = (a + b) / 2; out = (math.sin(mid), 0, math.cos(mid)); inn = tuple(-v for v in out)
        if ya > .25: q(m, [c(R0, a, ya - .28), c(R1, a, ya - .28), c(R1, b, yb - .28), c(R0, b, yb - .28)], CO, 'concrete', (0, -1, 0))
        lift = 0 if open_(mid) else 1.1; q(m, [c(R1 + .12, a, max(0, ya - .3)), c(R1 + .12, b, max(0, yb - .3)), c(R1 + .12, b, yb + lift), c(R1 + .12, a, ya + lift)], W, 'paint', out)
        if lift:
            q(m, [c(R1, a, ya), c(R1, b, yb), c(R1, b, yb + lift), c(R1, a, ya + lift)], W, 'paint', inn); q(m, [c(R1, a, ya + lift), c(R1 + .12, a, ya + lift), c(R1 + .12, b, yb + lift), c(R1, b, yb + lift)], BL, 'paint', (0, 1, 0))
            q(m, [c(R1 + .13, a, ya + .7), c(R1 + .13, b, yb + .7), c(R1 + .13, b, yb + .98), c(R1 + .13, a, ya + .98)], SF, 'paint', out)
    for k in range(7): a = .35 + k * 4.75 / 6; m.tube([c(R1 + .3, a, 0), c(R1 + .3, a, 12.0)], .24, 6 if far else 10, W, 'concrete', caps=False)
    n = 12 if far else 32; m.lathe([(R1 + .9, 11.9), (R1 + .9, 12.3), (R1 - 1, 12.9), (R0, 14.0), (1.2, 14.7), (0, 14.9)], n, (0, 0, 0), 'e9e6dc', 'paint'); m.lathe([(0, 11.88), (R1 + .9, 11.9)], n, (0, 0, 0), 'd8d2c4', 'paint')
    for g in ([(1.2, 14.7), (1.0, 15.9), (.1, 16.6)],): m.lathe(g, 8 if far else 14, (0, 0, 0), SF, 'paint')
    return m
def front(far=False): # the main building on the south side: three floors of glass between white fins, a canopy
    m = M(); w, d, h = 44, 13, 15.5; m.box((0, h / 2, d / 2), (w, h, d), '557a90', 'carglass', skip='btk'); m.box((0, h + .35, d / 2), (w + 2.4, .7, d + 2.4), W, 'paint')
    for y in (.25, 5.1, 10.2): m.box((0, y, d / 2), (w + .3, .5, d + .3), W, 'paint', skip='b' if y < 1 else '')
    for x in np.arange(-w / 2, w / 2 + .1, 11 if far else 2.75):
        if y and abs(x) < 3.5 and not far: m.box((x, 10.2, d + .2), (.28, h - 4.9, .9), W, 'paint'); continue
        m.box((x, h / 2, d + .2), (.28, h, .9), W, 'paint', skip='b')
    for s in (-1, 1): m.box((s * (w / 2 - 3), h / 2, d + .1), (6, h, 1.2), 'b5623c', 'stone', skip='b')
    m.box((0, 4.9, d + 4.5), (20, .5, 9), SF, 'paint'); [m.tube([(x, 0, d + 8), (x, 4.7, d + 8)], .26, 8, W, 'paint', caps=False) for x in (-9, -3, 3, 9)]
    if far: return m
    m.box((0, 4.62, d + 4.5), (16, .05, .5), 'fff2d6', 'light'); m.box((0, 1.7, d + .06), (7, 3.3, .1), '1d2b33', 'carglass'); [m.box((x, 1.7, d + .16), (.1, 3.3, .1), 'd9dde0', 'chrome') for x in (-3.4, -1.7, 0, 1.7, 3.4)]; m.box((0, .15, d + 5), (22, .3, 10), CO, 'stone', skip='b')
    from kit_air import mural
    for s in (-1, 1): x = s * (w / 2 - 3); mural(m, x - 2.6, x + 2.6, 1.2, 11.5, d + .78, 1)
    return m
def build(piece, K):
    from kit_rail import words
    for n, f, a in (('bw_low', lambda far: seats(LOW, 19, [BL, BL, BL, BL, 'e9e9e4', 'e9e9e4', BL, BL, BL], far, .8), 0), ('bw_up_a', lambda far: seats(UPP, 17, [SF], far, .5, 1), 0), ('bw_up_b', lambda far: seats(UPP, 17, ['ecebe4'], far, .5, 2), 0), ('bw_up_c', lambda far: seats(UPP, 17, ['2c8a48'], far, .5, 3), 0), ('bw_frame', frame, 12), ('bw_gate', lambda far: frame(far, True), 12), ('bw_roof', roof, 0), ('bw_tower', tower, 16), ('bw_front', front, 16)): piece(n, [f(False), f(True)], ao=a, soft=.6)
    piece('bw_name', words('SHAHEED VEER NARAYAN SINGH STADIUM', 1.55, 'ffe9c0', 'light'), ground=0, ao=0)
