"""Pieces for a city lake: promenade lamps with an egg-shaped lantern, railing, pedal boats, jetty, food stalls, big letters, a gurudwara dome.
No free photo with a usable licence was found, so these are our own drawings after written descriptions."""
import math
from pathlib import Path
import bpy
from mk import M, rotm
PI = math.pi
WHITE, STEEL, NAVY = 'f2efe8', 'aab0b4', '23384d'
def lamp_egg(far=False):
    m = M(); n = 8 if far else 14; m.lathe([(.20, 0), (.20, .10), (.12, .16), (.075, .5), (.05, 3.3)], 6 if far else 12, (0, 0, 0), NAVY, 'paint')
    P = [(0, 3.28 + .55 * math.sin(t), .55 - .55 * math.cos(t)) for t in [PI * .5 * i / 6 for i in range(7)]]; m.tube(P, .035, 4 if far else 7, NAVY, 'paint')
    egg = [(.0, 2.86), (.13, 2.89), (.22, 3.0), (.255, 3.14), (.24, 3.32), (.19, 3.49), (.11, 3.63), (.05, 3.69)]; m.lathe(egg, n, (0, 0, .58), 'fff4dc', 'light', 2)
    if not far: m.lathe([(.06, 3.68), (.085, 3.72), (.04, 3.79), (.03, 3.85)], 10, (0, 0, .58), NAVY, 'paint'); m.lathe([(.262, 3.11), (.268, 3.14), (.262, 3.17)], n, (0, 0, .58), NAVY, 'paint'); m.lathe([(.27, 0), (.27, .05), (.20, .07)], 12, (0, 0, 0), 'b7ae9f', 'concrete')
    return m
def rail(far=False):
    """3 m of promenade railing: stone posts, steel tubes"""
    m = M(); m.box((-1.5, .55, 0), (.26, 1.1, .26), WHITE, 'stone', skip='b', bev=0 if far else .02); m.box((-1.5, 1.13, 0), (.34, .08, .34), 'd8cdbb', 'stone')
    if not far: m.lathe([(.07, 1.17), (.11, 1.24), (.11, 1.31), (.05, 1.38), (0, 1.39)], 10, (-1.5, 0, 0), WHITE, 'stone')
    for y, r in ((1.0, .032), (.72, .02), (.46, .02), (.2, .02)): m.tube([(-1.38, y, 0), (1.38, y, 0)], r, 4 if far else 7, STEEL, 'chrome', caps=False)
    if not far: [m.tube([(x, .1, 0), (x, 1.0, 0)], .018, 6, STEEL, 'chrome', caps=False) for x in (-.5, .5)]
    return m
def boat(col='e0662a', seat='f5f1e6'):
    """a pedal boat with a canopy, about 2.6 m; y = 0 is the water"""
    m = M()
    for s in (-1, 1):
        x = s * .55; R = [(.0, -.05), (.17, .02), (.22, .16), (.20, .30), (0, .33)]; zs = [(-1.25, .55), (-1.1, .9), (-.3, 1), (.7, 1), (1.1, .8), (1.38, .2)]
        sec = [[(x + k * sx * r, y * (.7 + .3 * k) + (.12 if z > 1 else 0), z) for sx, pts in ((1, R), (-1, R[::-1][1:])) for r, y in pts] for z, k in zs]; m.grid(sec, col, 'paint', 0, True)
    m.box((0, .33, -.05), (1.5, .08, 2.0), col, 'paint', bev=.02); m.box((0, .46, 1.0), (1.3, .28, .25), seat, 'paint', bev=.04)
    for s in (-1, 1): m.box((s * .36, .52, -.1), (.58, .12, .5), seat, 'paint', bev=.04); m.box((s * .36, .80, -.38), (.58, .55, .10), seat, 'paint', 0, rotm(-.18), bev=.04); m.tube([(s * .72, .36, -.75), (s * .72, 1.72, -.72)], .022, 5, STEEL, 'chrome'); m.tube([(s * .72, .36, .75), (s * .72, 1.72, .68)], .022, 5, STEEL, 'chrome')
    P = [[(x, 1.72 + .16 * math.cos(x / .85 * PI / 2), z) for x in (-.85, -.55, -.2, .2, .55, .85)] for z in (.9, -.95)]; m.grid(P, 'e8c12e' if col != 'e8c12e' else 'c83a2a', 'cloth', 0, True); m.tube([(0, .5, .55), (0, .78, .45)], .02, 5, '1c1d1f'); m.box((0, .78, .45), (.34, .03, .03), '1c1d1f', 'paint'); return m
def jetty():
    """a landing stage 9 m long into the lake (+z), 2.2 m wide; y = 0 is the promenade"""
    m = M(); [m.box((0, -.02, .28 + .3 * k), (2.2, .07, .27), ('8f6a45', '9a7550', '84603d')[k % 3], 'wood', bev=.008) for k in range(30)]
    for z in (.4, 3.2, 6.0, 8.8):
        for s in (-1, 1): m.lathe([(.09, -2.0), (.09, 1.0), (.11, 1.02), (.11, 1.08), (0, 1.1)], 8, (s * 1.02, 0, z), '6b4c30', 'wood')
    for s in (-1, 1): m.tube([(s * 1.02, .92, .4), (s * 1.02, .78, 1.8), (s * 1.02, .92, 3.2), (s * 1.02, .78, 4.6), (s * 1.02, .92, 6.0), (s * 1.02, .78, 7.4), (s * 1.02, .92, 8.8)], .025, 5, 'd9c9a0', 'cloth'); m.box((s * .9, -.16, 4.6), (.12, .2, 9), '6b4c30', 'wood')
    return m
def stall(c1, c2, kind):
    """a food stall of the evening market: counter, canopy in two colours, back shelf, string of bulbs"""
    m = M(); W, D = 2.5, 2.0
    for x in (-W / 2, W / 2):
        for z in (-D / 2, D / 2): m.tube([(x, 0, z), (x, 2.35, z)], .025, 6, STEEL, 'chrome')
    for k in range(10):
        x0, x1 = (-W / 2 - .1 + (W + .2) * k / 10), (-W / 2 - .1 + (W + .2) * (k + 1) / 10); c = c1 if k % 2 else c2
        m.face([(x0, 2.72, 0), (x0, 2.35, D / 2 + .25), (x1, 2.35, D / 2 + .25), (x1, 2.72, 0)], c, 'cloth'); m.face([(x1, 2.72, 0), (x1, 2.35, -D / 2 - .1), (x0, 2.35, -D / 2 - .1), (x0, 2.72, 0)], c, 'cloth')
        m.face([(x0, 2.71, 0), (x1, 2.71, 0), (x1, 2.34, D / 2 + .25), (x0, 2.34, D / 2 + .25)], c, 'cloth'); m.face([(x0, 2.12, D / 2 + .25), (x1, 2.12, D / 2 + .25), (x1, 2.35, D / 2 + .25), (x0, 2.35, D / 2 + .25)], c, 'cloth')
    m.box((0, .45, .62), (W - .1, .9, .6), c1, 'paint', bev=.02, skip='b'); m.box((0, .93, .62), (W + .05, .05, .72), 'cfd4d6', 'chrome', bev=.01); m.box((0, .5, .93), (W - .5, .5, .02), c2, 'paint')
    m.box((0, 1.15, -.85), (W - .2, .04, .32), '8a6a48', 'wood'); m.box((0, 1.55, -.85), (W - .2, .04, .32), '8a6a48', 'wood'); m.box((0, .6, -.85), (W - .2, 1.1, .36), '6f5640', 'wood', skip='b')
    for k in range(9): x = -1.05 + k * .26; m.lathe([(.07, 0), (.07, .2), (.05, .24), (0, .25)], 8, (x, 1.17 + .4 * (k % 2), -.85), ('c8282d', 'e8b923', '2f8a46', 'd9662a', 'f0f0ea')[k % 5], 'paint')
    for k in range(7): m.lathe([(0, -.05), (.035, -.03), (.04, .01), (.015, .05)], 6, (-1.2 + k * .4, 2.08 - .05 * (k % 2), D / 2 + .2), 'ffe2a0', 'light', 2)
    if kind == 0: m.lathe([(.05, 0), (.34, .08), (.38, .16), (.36, .16), (.05, .04)], 16, (-.6, .96, .62), '4a4a4c', 'chrome'); m.lathe([(.16, 0), (.17, .3), (.15, .32), (0, .33)], 14, (.35, .96, .6), 'c7cbce', 'chrome'); m.lathe([(.16, 0), (.17, .3), (.15, .32), (0, .33)], 14, (.78, .96, .6), 'c7cbce', 'chrome')
    else:
        for k in range(12): m.lathe([(0, 0), (.06, .02), (.07, .07), (.04, .12), (0, .13)], 7, (-.9 + (k % 6) * .15, .96 + .1 * (k // 6), .55), ('ef8a1c', '4c9a3a', 'f0c52e')[k % 3], 'paint')
        m.box((.6, 1.1, .6), (.5, .3, .4), 'dfe8ea', 'chrome', bev=.02)
    return m
def table():
    m = M(); m.lathe([(.22, 0), (.20, .03), (.03, .06), (.03, .7)], 12, (0, 0, 0), '3a3d42', 'paint'); m.lathe([(.03, .70), (.42, .71), (.42, .74), (0, .745)], 18, (0, 0, 0), 'f4f1ea', 'paint')
    for a in (.3, 2.4, 4.5): c = M(); c.lathe([(.16, 0), (.13, .42), (.18, .44), (.18, .47), (0, .48)], 10, (0, 0, .72), 'c8371b', 'paint'); m.add(c, (0, 0, 0), rotm(0, a))
    return m
def letters(text, size=1.5, deep=.34):
    """standing letters one can walk round"""
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.object.text_add(); o = bpy.context.object; d = o.data; d.body = text; d.font = bpy.data.fonts.load(str(Path(__file__).resolve().parent.parent / 'game/data/font/baloo.ttf')); d.size = size; d.extrude = deep / 2; d.bevel_depth = .02; d.bevel_resolution = 0; d.resolution_u = 3; d.align_x = 'CENTER'; d.space_character = 1.08
    me = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); me.calc_loop_triangles(); m = M(); V = [tuple(v.co) for v in me.vertices]; y0 = min(v[1] for v in V); xs = sorted(v[0] for v in V); w = xs[-1] - xs[0]
    for t in me.loop_triangles:
        p = [V[i] for i in t.vertices]; cx = (sum(q[0] for q in p) / 3 - xs[0]) / w; c = WHITE if t.normal[2] > .9 or t.normal[2] < -.9 else ('d8421f' if cx < .36 else '1f6fb0'); m.face([(q[0], q[1] - y0 + .5, q[2]) for q in p], ('e2461c' if cx < .36 else 'f2efe8') if abs(t.normal[2]) > .9 else c if c != WHITE else '8a8d90', 'paint')
    m.box((0, .25, 0), (w + .8, .5, 1.1), 'b9a890', 'stone', bev=.03, skip='b'); m.box((0, .49, 0), (w + .95, .06, 1.25), 'e9e2d4', 'stone', bev=.01); print('letters', text, 'width', round(w, 1)); return m
def gdome(far=False):
    """a white ribbed dome with a golden finial, 4 m across"""
    m = M(); n = 14 if far else 32; m.lathe([(2.0, 0), (2.0, .5), (2.12, .56), (2.12, .7), (1.85, .75), (1.86, 1.0), (2.08, 1.5), (2.05, 2.1), (1.72, 2.75), (1.15, 3.25), (.5, 3.55), (.28, 3.62)], n, (0, 0, 0), 'f6f3ea', 'plaster')
    m.lathe([(.55, 3.5), (.62, 3.6), (.3, 3.7), (.12, 3.78), (.26, 3.95), (.26, 4.08), (.08, 4.2), (.16, 4.32), (.03, 4.45), (.02, 4.9), (0, 4.92)], 8 if far else 16, (0, 0, 0), 'd8a520', 'chrome')
    if not far:
        for k in range(16): a = k * PI / 8; m.lathe([(0, 0), (.13, .05), (.10, .28), (0, .42)], 6, (math.sin(a) * 1.96, .72, math.cos(a) * 1.96), 'f0ead8', 'plaster')
    return m
def nishan():
    """the tall saffron flag post of a gurudwara"""
    m = M(); m.box((0, .3, 0), (1.3, .6, 1.3), WHITE, 'stone', bev=.03, skip='b'); m.lathe([(.11, .6), (.09, 11.5), (0, 11.55)], 10, (0, 0, 0), 'ee8a1a', 'cloth'); m.lathe([(.05, 11.5), (.2, 11.8), (.02, 12.2), (0, 12.6)], 8, (0, 0, 0), STEEL, 'chrome'); m.face([(0, 11.2, 0), (0, 9.9, 0), (2.1, 10.4, .2)], 'ee8a1a', 'cloth'); m.face([(0, 11.2, 0), (2.1, 10.4, .2), (0, 9.9, 0)], 'ee8a1a', 'cloth'); return m
def build(piece, K):
    piece('lamp_egg', [lamp_egg(), lamp_egg(True)], soft=.5); piece('prail', [rail(), rail(True)], soft=.5); piece('boat_a', boat()); piece('boat_b', boat('2a7fb0')); piece('boat_c', boat('e8c12e')); piece('jetty', jetty(), ground=0); piece('stall_a', stall('c8371b', 'f5f1e6', 0)); piece('stall_b', stall('1f7a4a', 'f5e9c0', 1)); piece('stall_c', stall('1f5fa8', 'f5f1e6', 0)); piece('table', table())
    piece('letters', letters('Mor Raipur', 2.4), soft=.6); piece('gdome', [gdome(), gdome(True)], ground=0, soft=.5); piece('nishan', nishan(), soft=.5)
