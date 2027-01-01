"""Fields: a patch of wheat, a patch of a low crop, a stack of paddy straw, a pump hut, a scarecrow."""
import math, random, numpy as np
from mk import M, hx, rotm
from kit_living import LM, card
PI = math.pi; V = np.array
def rows(kind, n, per, w, h, size, seed, turn=0.): # cards in straight rows along x
    lf = LM(); R = random.Random(seed)
    for r in range(n):
        for i in range(per):
            x = -w / 2 + w * (i + .5) / per + R.uniform(-.06, .06); z = -h / 2 + h * (r + .5) / n + R.uniform(-.03, .03); a = R.uniform(-.25, .25) + turn * (i % 2); s = size[1] * R.uniform(.88, 1.1); card(lf, (x, s * .47, z), (R.gauss(0, .05), 1, R.gauss(0, .08)), (math.cos(a), 0, math.sin(a)), size[0], s, kind, V([x, -2., z]), 2.0, .04, R.uniform(.88, 1.12))
    return {'leaf': lf}
def paira(): # round stack on a low platform of sticks, thatched to a point: a smooth body under layers of hanging straw
    m = M(); R = random.Random(2); lf = LM(); prof = [(1.2, .28), (1.42, .7), (1.5, 1.4), (1.34, 2.0), (.95, 2.6), (.42, 3.1), (.0, 3.35)]; m.lathe(prof, 16, col='b8954c', lay='plaster')
    for k in range(8): t = 2 * PI * k / 8; m.box((1.1 * math.cos(t), .13, 1.1 * math.sin(t)), (.1, .26, .1), '6b5234', 'wood')
    m.tube([(0, 3.1, 0), (.03, 3.8, 0)], .025, 5, '6b5234', 'wood'); ys = [p[1] for p in prof]; rs = [p[0] for p in prof]
    for lv, y in enumerate(np.arange(.35, 3.2, .3)):
        r = float(np.interp(y, ys, rs)); n = max(5, round(2 * PI * r / .42))
        for k in range(n):
            t = 2 * PI * (k + .5 * (lv % 2)) / n + R.uniform(-.08, .08); r2 = float(np.interp(y + .3, ys, rs)); up = V([(r2 - r) * math.cos(t), .3, (r2 - r) * math.sin(t)]); up = -up / np.linalg.norm(up); side = (-math.sin(t), 0, math.cos(t)); card(lf, ((r + .07) * math.cos(t), y, (r + .07) * math.sin(t)), tuple(up), side, .68, .62, 'grass', V([0, 1.2, 0]), 1.0, .05, R.uniform(1.0, 1.3))
    return {'g': m, 'leaf': lf}
def pump(): # brick hut of a tube well, pipe and basin
    m = M(); m.box((0, 1.15, 0), (2.4, 2.3, 2.2), 'b9785a', 'brick', skip='b'); m.box((0, 2.36, 0), (2.9, .12, 2.7), 'b9b2a5', 'concrete'); m.box((0, .95, 1.11), (.85, 1.85, .05), '5b6b4a', 'paint'); m.box((.8, 1.5, 1.11), (.35, .35, .05), '26282a', 'paint')
    m.tube([(1.2, .6, .4), (1.9, .6, .4), (2.1, .55, .4), (2.15, .4, .4)], .06, 7, '4f7d9b', 'paint'); [m.box(c, d, 'aaa496', 'concrete') for c, d in (((2.3, .22, -.3), (1.5, .44, .12)), ((2.3, .22, 1.1), (1.5, .44, .12)), ((3.0, .22, .4), (.12, .44, 1.5)), ((1.6, .16, .4), (.12, .32, 1.3)))]; m.face([(1.65, .34, 1.05), (2.95, .34, 1.05), (2.95, .34, -.25), (1.65, .34, -.25)], '3f6f78', 'chrome')
    m.tube([(-1.1, 2.4, -.9), (-1.1, 3.6, -.9)], .03, 5, '8a8d90', 'rust'); return m
def scare():
    m = M(); m.tube([(0, 0, 0), (0, 1.9, 0)], .03, 5, '6b5234', 'wood'); m.tube([(-.75, 1.4, 0), (.75, 1.42, 0)], .025, 5, '6b5234', 'wood'); m.lathe([(0, 1.62), (.13, 1.68), (.16, 1.8), (.13, 1.93), (0, 1.98)], 9, col='2b2522', lay='paint')
    m.grid([[(x, y, .06 * math.sin(4 * x)) for y in (1.47, 1.1, .7)] for x in (-.62, -.3, 0, .3, .62)], 'b8433a', 'cloth', 0, True, 1); [m.box((s * .05, 1.83, .15), (.03, .03, .01), 'f2efe6') for s in (-1, 1)]; return m
def build(piece, K):
    piece('crop_wheat', [rows('grass', 4, 4, 3.0, 2.0, (.95, .72), 1), rows('grass', 2, 3, 3.0, 2.0, (1.3, .74), 2)]); piece('crop_veg', [rows('round', 3, 5, 3.0, 2.1, (.62, .55), 3, .9), rows('round', 2, 3, 3.0, 2.1, (1.05, .55), 4)])
    piece('paira', paira(), reach=.6); piece('pumphut', pump()); piece('scarecrow', scare())
