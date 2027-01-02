#!/usr/bin/env python3
"""What stands in front of Indian houses: tulsi planter, water pots, washing place, clay stove, drying chillies, clothes line, slippers, rangoli.
Run with a Python that has bpy:  python kit_yard.py      Writes game/data/kit/yard.bin + yard.json. Where they stand: yards.py. x = along the wall, z = away from it."""
import math, random, numpy as np
from mk import M, hx, rotm
from kit_living import LM, card, bush
PI = math.pi; V = np.array
def mug(m, x, y, z, c, r=.05, h=.1): m.lathe([(0, .004), (r * .85, .004), (r, h), (r * .9, h), (r * .78, .015), (0, .015)], 9, (x, y, z), c)
def bucket(m, x, z, c, water=True):
    m.lathe([(0, .0), (.115, 0), (.15, .27), (.162, .275), (.162, .295), (.145, .295), (.118, .02)], 14, (x, 0, z), c)
    m.tube([(x + .155 * math.cos(t), .28 - .1 * math.sin(t) * .9, z + .155 + .02 * math.sin(t)) for t in np.linspace(0, PI, 7)], .005, 4, 'b9bdbf', 'chrome', caps=False)
    if water: m.lathe([(.14, .235), (0, .235)], 14, (x, 0, z), '5f7681', 'glass')
def pot(m, x, y, z, s, c, lid=True):
    m.lathe([(0, 0), (.09, .01), (.185, .12), (.2, .2), (.15, .31), (.085, .345), (.08, .37), (.115, .4), (.105, .41), (.07, .38)], 16, (x, y, z), c, 'plaster') if s == 1 else m.lathe([(r * s, h * s) for r, h in ((0, 0), (.09, .01), (.185, .12), (.2, .2), (.15, .31), (.085, .345), (.08, .37), (.115, .4), (.105, .41), (.07, .38))], 14, (x, y, z), c, 'plaster')
    if lid: m.lathe([(.12 * s, .41 * s), (.11 * s, .425 * s), (.02, .43 * s), (.02, .45 * s), (0, .455 * s)], 12, (x, y, z), 'c9ccd0', 'chrome')
def tulsi(a, b):        # square altar with a niche for the lamp, painted by hand, the plant on top
    m = M(); m.box((0, .06, 0), (.74, .12, .74), 'd9d2c2', 'plaster'); m.box((0, .17, 0), (.58, .1, .58), b, 'plaster'); m.box((0, .52, 0), (.4, .47, .4), a, 'plaster')
    for y, w, c in ((.25, .46, b), (.79, .47, b), (.86, .55, 'efe9db')): m.box((0, y, 0), (w, .06, w), c, 'plaster')
    for s in (-1, 1): m.box((s * .2, .93, 0), (.05, .1, .45), 'efe9db', 'plaster'); m.box((0, .93, s * .2), (.35, .1, .05), 'efe9db', 'plaster')
    m.face([(-.175, .91, .175), (.175, .91, .175), (.175, .91, -.175), (-.175, .91, -.175)], '4a3524', 'grass')
    n = 7; arc = [(-.075, .36), (.075, .36)] + [(.075 * math.cos(t), .5 + .085 * math.sin(t)) for t in np.linspace(0, PI, n)]; m.face([(x, y, .204) for x, y in arc], '2a211b'); m.lathe([(0, 0), (.03, .005), (.04, .02), (.02, .016)], 8, (0, .362, .225), 'a8522a', 'plaster'); m.box((0, .35, .225), (.19, .02, .06), 'efe9db', 'plaster')
    for s in (-1, 1):            # lines of white lime on the sides
        for k in range(3): t = k * 2 * PI / 3; m.lathe([(.022, 0), (.014, .004), (0, .005)], 7, (s * .204, .5 + .07 * math.cos(t), .07 * math.sin(t)), 'f4f0e4', R=rotm(0, 0, -s * PI / 2))
    lf = LM(); R = random.Random(3); c0 = V([0, 1.2, 0])
    for i in range(5): t = i * 1.26; m.tube([(0, .9, 0), (.07 * math.cos(t), 1.08, .07 * math.sin(t)), (.15 * math.cos(t), 1.3, .15 * math.sin(t))], [.011, .008, .005], 4, '5d4a35', 'bark', caps=False)
    for i in range(20): t = i * 2.4; r = .2 * math.sqrt((i + .4) / 20); y = 1.14 + .26 * (1 - (r / .2) ** 2) * R.uniform(.5, 1); o = V([math.cos(t), 0, math.sin(t)]); card(lf, o * r + V([0, y, 0]), V([0, 1, 0]) + o * .7, np.cross((0, 1, 0), o), .2, .2, 'round', c0, .3, .15, .8)
    return {'g': m, 'leaf': lf}
def water():            # clay pots on a stand, a blue drum, a bucket
    m = M(); W = '6b4a30'
    for x in (-.5, .28):
        for z in (-.17, .17): m.box((x, .2, z), (.05, .4, .05), W, 'wood')
    for z in (-.17, .17): m.box((-.11, .4, z), (.86, .05, .06), W, 'wood')
    for x in (-.45, -.28, -.1, .08, .24): m.box((x, .43, 0), (.1, .02, .42), '7d5c3c', 'wood')
    pot(m, -.3, .44, 0, 1, 'a5522f'); pot(m, .1, .44, .01, .85, 'b0603a'); mug(m, .1, .825, .01, 'c9ccd0', .038, .08)
    m.lathe([(0, 0), (.25, 0), (.27, .05), (.27, .28), (.285, .3), (.27, .32), (.27, .58), (.285, .6), (.27, .62), (.27, .82), (.25, .86), (.25, .9), (.235, .9), (.235, .78)], 18, (.68, 0, .02), '2c5f9a'); m.lathe([(.24, .79), (0, .79)], 16, (.68, 0, .02), '4b626c', 'glass')
    bucket(m, .25, .5, 'b8352c'); mug(m, .47, 0, .55, '3a8a4a', .055, .11); return m
def wash():             # washing stone with soap, basin, brush; the ground is wet round it
    m = M(); m.box((0, .07, 0), (.85, .14, .6), 'a39c8f', 'stone', bev=.02, r=rotm(.04)); m.box((-.24, .155, .08), (.085, .03, .055), '5fa3c9', bev=.008); m.box((.26, .165, -.1), (.05, .03, .15), 'b98a4e', 'wood'); m.box((.26, .187, -.1), (.04, .02, .14), 'e9e2d0', 'cloth')
    m.lathe([(0, 0), (.2, 0), (.29, .13), (.305, .135), (.29, .145), (.2, .02), (0, .02)], 18, (.78, 0, .18), 'b9bdbf', 'chrome'); m.lathe([(.27, .1), (0, .1)], 18, (.78, 0, .18), '7f97a0', 'glass'); bucket(m, -.66, .12, '2f7f6a')
    R = random.Random(4); P = [[(.78 + .17 * (i - 2) / 2 * (1 - .1 * j), .115 + .07 * math.sin(i * 1.3 + j) * (1 - abs(i - 2) / 3) + .02, .18 + .15 * (j - 2) / 2) for i in range(5)] for j in range(5)]; m.grid(P, 'c94f6a', 'cloth', 0, True, .3); return m
def stove():            # chulha of clay, a black pan, wood, blowpipe, a low stool
    m = M(); C = '9c6b48'; n = 9; A = [(.2 * math.cos(t), .2 * math.sin(t)) for t in np.linspace(-.25 * PI, 1.25 * PI, n)]
    for (x0, z0), (x1, z1) in zip(A, A[1:]):        # horseshoe, open to the front
        k = .09 / .2; a, b, c, d = V([x0, 0, -z0]), V([x1, 0, -z1]), V([x1 * (1 + k), 0, -z1 * (1 + k)]), V([x0 * (1 + k), 0, -z0 * (1 + k)]); u = V([0, .24, 0])
        m.face([a + u, b + u, c + u, d + u][::-1], C, 'plaster'); m.face([a + u, b + u, c + u, d + u], C, 'plaster'); m.face([d, c, c * 1.0 + u, d + u], C, 'plaster'); m.face([c, d, d + u, c + u], C, 'plaster'); m.face([a, b, b + u, a + u], '2c2522', 'plaster'); m.face([b, a, a + u, b + u], '2c2522', 'plaster')
    for s in (A[0], A[-1]): x, z = s; m.box((x * 1.22, .12, -z * 1.22), (.1, .24, .1), C, 'plaster', r=rotm(0, .5))
    m.lathe([(0, .24), (.14, .26), (.22, .33), (.235, .335), (.225, .345), (.14, .275), (0, .255)], 16, (0, 0, 0), '23211f', 'paint'); m.lathe([(.19, .31), (0, .31)], 14, (0, 0, 0), 'c8902e', 'plaster')
    for s in (-1, 1): m.tube([(s * .225, .335, -.05), (s * .28, .36, 0), (s * .225, .335, .05)], .008, 4, '23211f')
    for x, a in ((-.05, .1), (.03, -.12), (.07, .22)): m.tube([(x, .04, .05), (x + a, .05, .62)], .022, 5, '7d6146', 'wood')
    m.lathe([(.2, .008), (.1, .018), (0, .02)], 9, (0, 0, .02), '4a4643', 'plaster'); m.tube([(.42, .012, -.15), (.5, .012, .35)], .012, 5, '8f9496', 'chrome')
    m.box((-.6, .11, .35), (.34, .03, .26), '8a5a3a', 'wood'); [m.box((-.6 + s * .13, .05, .35), (.03, .1, .24), '7a4c2e', 'wood') for s in (-1, 1)]; m.lathe([(0, 0), (.13, .0), (.15, .03), (.14, .03), (.12, .01)], 14, (.55, 0, .5), 'c9ccd0', 'chrome')
    for k in range(4): m.lathe([(0, 0), (.055, .008), (0, .016)], 10, (.55 + .05 * math.cos(k * 2), .012 + .012 * k, .5 + .05 * math.sin(k * 2)), 'd9b46a', 'plaster')
    return m
def chilli():           # red chillies and papad on old saris, a winnowing basket
    m = M(); R = random.Random(9); m.grid([[(-.85 + .34 * j, .012 + .01 * ((i + j) % 2), -.55 + .275 * i) for j in range(6)] for i in range(5)], 'd9c79a', 'cloth', 0, False, 2)
    for i in range(150):
        r = math.sqrt(R.random()); t = R.uniform(0, 6.283); x, z = -.3 + .46 * r * math.cos(t), .42 * r * math.sin(t); a = R.uniform(0, 6.283); l = R.uniform(.035, .055); d = V([math.cos(a), R.uniform(-.1, .25), math.sin(a)]); y = .03 + .035 * (1 - r) + R.uniform(0, .012); p = V([x, y, z])
        m.tube([p - d * l, p + V([0, .006, 0]), p + d * l], [.004, .0095, .002], 3, R.choice(['a3161a', 'b81f1c', '8a1216', 'c23a1e']), 'paint', caps=False)
    for i in range(3):
        for j in range(5): m.lathe([(.082, 0), (.07, .006), (0, .004)], 9, (.38 + .18 * i, .024, -.42 + .2 * j), R.choice(['e3cf94', 'd9c184', 'ead8a4']), 'plaster')
    m.lathe([(0, .0), (.2, .005), (.27, .06), (.28, .06), (.2, .015), (0, .012)], 16, (.95, 0, .72), 'b98f54', 'cloth'); return m
def line():             # clothes line between two bamboo poles
    m = M(); H = 1.95; R = random.Random(6)
    for s in (-1, 1): m.tube([(s * 1.9, -.05, 0), (s * 1.95, H + .12, 0)], .024, 6, 'a88b52', 'wood'); m.tube([(s * 1.94, H, 0), (s * 2.45, 0, .0)], .006, 3, 'c9b98a', 'cloth', caps=False)
    Y = lambda x: H - .16 * (1 - (x / 1.94) ** 2); m.tube([(x, Y(x), 0) for x in np.linspace(-1.94, 1.94, 9)], .006, 3, 'c9b98a', 'cloth', caps=False)
    def sheet(x0, w, h, c, border=None, n=7):
        for z0, k in ((.0, 1), (-.014, .8)):
            P = [[(x0 + w * i / n, Y(x0 + w * i / n) - h * k * j / 4, z0 + (1 if z0 == 0 else -1) * .035 * j / 4 * (1 + math.sin(i * 2.1 + j * .5))) for j in range(5)] for i in range(n + 1)]; m.grid(P, c, 'cloth', 0, True, 1.5)
        if border: m.grid([[(x0 + w * i / n, Y(x0 + w * i / n) - h * t, .012 + .035 * (1 + math.sin(i * 2.1 + 2))) for t in (.88, .99)] for i in range(n + 1)], border, 'cloth', 0, True)
    def shirt(x0, c):
        y = Y(x0) + .0; w = .24; B = [(-w, .0), (-.09, .02), (.09, .02), (w, .0), (w + .17, -.2), (w + .05, -.27), (w - .03, -.16), (w - .02, -.68), (-w + .02, -.68), (-w + .03, -.16), (-w - .05, -.27), (-w - .17, -.2)]
        for z, s in ((.02, 1), (-.02, -1)):
            for tri in ((0, 1, 2, 3, 6, 9), (9, 6, 7, 8), (3, 4, 5, 6), (0, 9, 10, 11)): q = [(x0 + B[i][0], y + B[i][1], z + .02 * math.sin(6 * B[i][0])) for i in tri]; m.face(q[::-1], c, 'cloth'); m.face(q, c, 'cloth')
    sheet(-1.72, .95, 1.35, 'b3315a', 'd9a92e'); shirt(-.38, 'e6e3da'); shirt(.28, '5d86a8'); sheet(.68, .34, .6, 'e0b64a', None, 4); sheet(1.1, .6, 1.0, '3f7f6a', 'e9e2d0', 5); return m
def slippers():
    m = M(); R = random.Random(8)
    for x, z, a, c, c2 in ((-.3, .0, .15, '2f5f9a', 'f0ece2'), (.02, .08, -.2, '7a3b22', '4a2415'), (.36, -.02, .5, 'c23a4a', 'e9c94a')):
        for s in (-1, 1):
            Q = rotm(0, a + R.uniform(-.2, .2) + s * .05); o = V([x + s * .055, 0, z]) + V([0, 0, R.uniform(-.03, .03)]); n = 12; sole = [V([(.042 if math.sin(t) > 0 else .034) * math.cos(t), .018, .125 * math.sin(t)]) for t in np.linspace(0, 2 * PI, n + 1)[:-1]]
            top = [Q @ p + o for p in sole]; m.face(top[::-1], c2 if c2 != '4a2415' else '8a5234', 'rubber'); low = [p - V([0, .016, 0]) for p in top]; [m.face([low[(i + 1) % n], low[i], top[i], top[(i + 1) % n]], c, 'rubber') for i in range(n)]
            for e in (-1, 1): m.tube([Q @ V([0, .02, .06]) + o, Q @ V([e * .022, .05, .03]) + o, Q @ V([e * .038, .02, -.015]) + o], .006, 4, c, 'rubber', caps=False)
    return m
def rangoli():          # chowk of rice flour: lines and petals a few millimetres above the ground
    m = M(); y = .014; W = 'f3efe6'
    def ring(r, w, c, n=40): [m.face([(a * math.cos(t), y, a * math.sin(t)) for a, t in ((r, t0), (r, t1), (r + w, t1), (r + w, t0))], c, 'plaster') for t0, t1 in ((2 * PI * k / n, 2 * PI * (k + 1) / n) for k in range(n))]
    def petal(t, r0, r1, w, c, h=0.): p = lambda r, s: (r * math.cos(t) - s * math.sin(t), y + h, r * math.sin(t) + s * math.cos(t)); q = [p(r0, 0), p((r0 * 2 + r1) / 3, w), p((r0 + 2 * r1) / 3, w * .8), p(r1, 0), p((r0 + 2 * r1) / 3, -w * .8), p((r0 * 2 + r1) / 3, -w)]; m.face(q[::-1], c, 'plaster')
    for k in range(8): t = k * PI / 4; petal(t, .1, .4, .085, W); petal(t, .14, .35, .055, ('c8385a', 'e0a52c')[k % 2], .003); petal(t + PI / 8, .42, .56, .035, ('e0a52c', '3f8a5a')[k % 2])
    ring(.05, .03, W, 16); ring(.405, .014, W); ring(.57, .016, W); ring(.6, .03, 'c8385a'); ring(.64, .012, W)
    for k in range(16): t = k * PI / 8; m.face([(.69 * math.cos(t) + .022 * math.cos(a), y, .69 * math.sin(t) + .022 * math.sin(a)) for a in np.linspace(2 * PI, 0, 8)[:-1]], W, 'plaster')
    for f in m.f:
        if f[1][0][1] < 0: f[0][:] = f[0][::-1].copy(); f[1][:] *= -1
    return m
def bench():            # stone slab on two brick piers along the wall: 0.5 m high, two sit on it
    m = M(); m.box((0, .47, 0), (1.5, .06, .42), 'b3aa9a', 'stone'); R = random.Random(2)
    for s in (-1, 1):
        for k in range(5): m.box((s * .55, .044 + .088 * k, 0), (.24, .08, .34), R.choice(['a5502f', 'b05a36', '94452a']), 'concrete', r=rotm(0, R.uniform(-.04, .04)))
        m.box((s * .55, .22, 0), (.2, .44, .3), '9c9484', 'plaster')
    m.lathe([(0, .5), (.035, .5), (.042, .57), (.036, .57), (.03, .51), (0, .51)], 9, (.05, 0, .08), 'c9ccd0', 'chrome'); m.lathe([(0, .5), (.028, .5), (.032, .56), (.027, .56), (0, .515)], 8, (-.06, 0, .03), 'e6e0d2'); return m
def build(piece):
    piece('yard_tulsi', tulsi('e8ddc4', 'b5532f')); piece('yard_tulsi_b', tulsi('7fb0b8', 'f0ece2')); piece('yard_water', water()); piece('yard_wash', wash()); piece('yard_stove', stove()); piece('yard_chilli', chilli()); piece('yard_line', line(), reach=.3); piece('yard_slippers', slippers()); piece('yard_rangoli', rangoli(), flat=True); piece('yard_bench', bench())
if __name__ == '__main__':
    import kit
    kit.K.clear(); build(kit.piece); kit.write('yard')
