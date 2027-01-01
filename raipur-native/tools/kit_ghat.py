"""Pieces for a river ghat: towers of the hanging footbridge, wooden boats, domed pavilions, umbrellas of the priests, brass lamps, floating lamps.
No free photo with a usable licence was found, so these are our own drawings. No deity is shown."""
import math, numpy as np
from mk import M, rotm
PI = math.pi; WHITE, SAFF, RED, WOOD, BRASS = 'f3ead6', 'e8862a', 'a7402f', '7a5636', 'd2a03c'
def jtower(far=False):
    """a gate of two legs over the deck, 10.4 m high; y = 0 is the deck, the walk runs along z, 2.9 m wide"""
    m = M(); n = 8 if far else 18; b = 0 if far else .03
    for s in (-1, 1):
        x = s * 2.05; m.box((x, -2.6, 0), (1.5, 5.4, 1.9), 'b9b1a3', 'concrete', skip='b'); m.box((x, .45, 0), (1.25, .9, 1.5), RED, 'stone', bev=b); m.box((x, 5.0, 0), (.85, 8.3, 1.05), WHITE, 'plaster', bev=b)
        for y in (2.9, 6.1, 9.0): m.box((x, y, 0), (1.05, .2, 1.25), SAFF, 'paint', bev=b)
        if not far:
            for z in (-.54, .54): m.box((x, 4.5, z), (.45, 2.2, .04), SAFF, 'paint'); m.box((x, 7.55, z), (.45, 1.8, .04), SAFF, 'paint')
        m.lathe([(.62, 9.3), (.62, 9.45), (.5, 9.5), (.58, 9.8), (.46, 10.15), (.2, 10.4), (.05, 10.55), (.1, 10.7), (.02, 11.1), (0, 11.15)], n, (x, 0, 0), SAFF, 'paint')
    for y, h in ((5.6, .5), (8.7, .6)): m.box((0, y, 0), (4.1, h, .7), WHITE, 'plaster', bev=b); m.box((0, y + h / 2 + .05, 0), (4.1, .1, .84), SAFF, 'paint')
    P = [(1.64 * math.cos(a), 3.72 + 1.62 * math.sin(a)) for a in np.linspace(0, PI, 7 if far else 15)]                  # round arch under the lower beam
    for (x0, y0), (x1, y1) in zip(P, P[1:]):
        for z, f in ((.3, 1), (-.3, -1)): q = [(x0, y0, z), (x0, 5.4, z), (x1, 5.4, z), (x1, y1, z)]; m.face(q if f > 0 else q[::-1], WHITE, 'plaster')
        m.face([(x0, y0, -.3), (x0, y0, .3), (x1, y1, .3), (x1, y1, -.3)], SAFF, 'paint')
    if not far:
        for s in (-1, 1): m.lathe([(.05, 2.55), (.09, 2.62), (.09, 2.85), (.04, 2.95)], 8, (s * 1.5, 0, .62), 'fff0cc', 'light', 2)
    return m
def nao(col='2c6f8f', trim='e8b02c', roof=None, far=False):
    """a wooden river boat, 6.4 m; y = 0 is the water"""
    m = M(); Z_ = np.linspace(-3.2, 3.2, 7 if far else 15); w = lambda z: .78 * max(0, 1 - abs(z / 3.25) ** 2.6) ** .7 + .03; top = lambda z: .42 + .42 * abs(z / 3.2) ** 2.4
    for a, b, c, lay in ((0, .62, WOOD, 'wood'), (.62, .9, col, 'paint'), (.9, 1, trim, 'paint')):
        for s in (-1, 1):
            P = [[(s * w(z) * (.45 + .55 * t ** .6), -.22 + (top(z) + .22) * t, z) for t in ((a, (a + b) / 2, b) if b < .7 else (a, b))] for z in Z_]; m.grid(P, c, lay, 0, True)
    m.grid([[(u * w(z) * .68, -.02 + .2 * abs(z / 3.2) ** 3, z) for u in (-1, 1)] for z in Z_], '8d6a46', 'wood', 0, True)
    for z in (-1.9, -.75, .45, 1.6): m.box((0, .27, z), (1.9 * w(z), .05, .28), '9a7550', 'wood')
    if not far:
        for s in (-1, 1): m.tube([(s * .5, .5, -1.2), (s * 1.5, .1, -2.0)], .022, 5, 'b08a5c', 'wood'); m.box((s * 1.62, .05, -2.1), (.34, .03, .2), 'b08a5c', 'wood', r=rotm(0, s * .7, 0))
    if roof:
        for s in (-1, 1):
            for z in (-1.3, 1.1): m.tube([(s * .68, .3, z), (s * .66, 1.95, z)], .025, 5, 'd8d2c6')
        m.grid([[(x, 2.12 - .28 * (x / .85) ** 2, z) for x in (-.85, -.5, 0, .5, .85)] for z in (-1.55, -.1, 1.35)], roof, 'cloth', 0, True)
    return m
def chhatri(far=False):
    """a domed pavilion on eight posts, 4.2 m wide"""
    m = M(); n = 10 if far else 28
    for r, y0, y1, c in ((2.35, 0, .18, 'c9b89a'), (2.1, .18, .4, RED)): m.lathe([(r, y0), (r, y1), (0, y1)], n, (0, 0, 0), c, 'stone')
    for k in range(8): a = k * PI / 4 + PI / 8; m.lathe([(.15, .4), (.11, .62), (.1, 2.3), (.17, 2.5), (.17, 2.62)], 5 if far else 10, (1.72 * math.sin(a), 0, 1.72 * math.cos(a)), WHITE, 'stone')
    m.lathe([(1.5, 2.6), (1.95, 2.6), (1.95, 2.82), (2.4, 2.84), (2.4, 2.92), (1.75, 3.06), (1.75, 3.2), (1.82, 3.45), (1.7, 3.95), (1.3, 4.45), (.7, 4.8), (.2, 4.95)], n, (0, 0, 0), WHITE, 'plaster'); m.lathe([(1.5, 2.6), (.9, 3.5), (0, 3.9)][::-1], n, (0, 0, 0), 'e9dcc0', 'plaster')
    m.lathe([(1.84, 3.2), (1.9, 3.28), (1.84, 3.36)], n, (0, 0, 0), SAFF, 'paint'); m.lathe([(.3, 4.9), (.38, 5.0), (.1, 5.1), (.2, 5.3), (.03, 5.5), (0, 5.8)], 10, (0, 0, 0), BRASS, 'chrome')
    m.lathe([(.16, 2.95), (.2, 3.0), (.16, 3.1), (0, 3.12)], 8, (0, 0, 0), 'fff0cc', 'light', 2); return m
def chhata(far=False):
    """a priest's low platform under a big cane umbrella, with brass pots, flowers and a small lamp"""
    m = M(); m.box((0, .3, 0), (1.9, .07, 1.5), '8a6540', 'wood'); m.box((0, .345, 0), (1.5, .02, 1.2), 'c8402c', 'cloth')
    for x in (-.85, .85):
        for z in (-.65, .65): m.box((x, .14, z), (.08, .28, .08), '6b4c30', 'wood')
    c = (-.75, 0, -.45); m.tube([(c[0], 0, c[2]), (c[0], 2.5, c[2])], .03, 5, '9b7a4c', 'wood'); N = 8 if far else 16
    for k in range(N): # straw and cloth panels in turn
        a, b = 2 * PI * k / N, 2 * PI * (k + 1) / N; p = lambda q, r, y: (c[0] + r * math.sin(q), y, c[2] + r * math.cos(q)); col = 'e8862a' if k % 2 else 'e9d6a2'
        for r0, y0, r1, y1 in ((1.55, 2.02, .85, 2.38), (.85, 2.38, 0.01, 2.56)): q = [p(a, r0, y0), p(b, r0, y0), p(b, r1, y1), p(a, r1, y1)]; m.face(q, col, 'cloth'); m.face(q[::-1], 'b89a68', 'cloth')
    if not far:
        for x, z, s in ((.3, .2, 1), (.55, -.1, .8), (.1, -.3, .7)): m.lathe([(.05 * s, .35), (.1 * s, .4), (.11 * s, .47), (.06 * s, .53), (.09 * s, .57), (.05 * s, .57)], 10, (x, 0, z), BRASS, 'chrome')
        m.lathe([(.17, .355), (.2, .39), (0, .4)], 12, (.6, 0, .35), BRASS, 'chrome'); [m.lathe([(.05, .39), (.03, .44), (0, .45)], 6, (.6 + .09 * math.sin(i * 1.3), 0, .35 + .09 * math.cos(i * 1.3)), 'f29a12' if i % 2 else 'd8342a', 'cloth') for i in range(6)]
    return m
def aarti(far=False):
    """a low wooden stage with a brass lamp of many flames"""
    m = M(); m.box((0, .25, 0), (2.2, .5, 1.5), 'b0562a', 'wood', skip='b'); m.box((0, .52, 0), (2.3, .05, 1.6), 'e0a02c', 'cloth'); m.box((0, .42, .76), (2.2, .14, .02), 'f2c63a', 'cloth')
    n = 8 if far else 14; m.lathe([(.26, .55), (.26, .6), (.08, .68), (.05, .9), (.09, 1.0), (.04, 1.1), (.04, 1.95), (.08, 2.05), (0, 2.15)], n, (0, 0, .1), BRASS, 'chrome')
    for y, r, k in ((1.1, .42, 11), (1.4, .33, 9), (1.66, .24, 7), (1.88, .15, 5)):
        m.lathe([(.03, y - .05), (r, y), (r + .02, y + .03), (r - .03, y + .02), (0, y)], n, (0, 0, .1), BRASS, 'chrome')
        for i in range(k if not far else 4): a = 2 * PI * i / (k if not far else 4); m.lathe([(.022, y + .02), (.032, y + .06), (.012, y + .13), (0, y + .16)], 5, (r * math.sin(a), 0, .1 + r * math.cos(a)), 'ffb040', 'light', 2)
    return m
def diyas(far=False):
    """leaf bowls with a flame that drift on the water, about 5 m round"""
    import random; R = random.Random(4); m = M()
    for i in range(14 if not far else 9):
        a, r = i * 2.4, .55 * math.sqrt(i * 1.6 + .4); x, z = r * math.sin(a) + R.uniform(-.2, .2), r * math.cos(a) + R.uniform(-.2, .2)
        far or m.lathe([(.05, 0), (.13, .03), (.15, .07), (.09, .04), (0, .03)], 8, (x, 0, z), '5f7a34', 'cloth'); m.lathe([(.035, .04), (.05, .09), (.018, .17), (0, .2)], 5, (x, 0, z), 'ffae3c', 'light', 2)
    return m
def jbulb(far=False):
    """a small lamp on the cable of the footbridge"""
    m = M(); m.lathe([(0, -.16), (.07, -.1), (.07, -.02), (.03, .03), (0, .04)], 5 if far else 8, (0, 0, 0), 'ffe2a0', 'light', 2); return m
def build(piece, K):
    for k, f, kw in (('jtower', lambda q=False: jtower(q), dict(ground=0, soft=.6)), ('nao_a', lambda q=False: nao(far=q), {}), ('nao_b', lambda q=False: nao('b8401f', 'f3ead6', 'e8c12e', q), {}), ('nao_c', lambda q=False: nao('2f7a46', 'e8862a', None, q), {}),
                     ('chhatri', chhatri, dict(ground=0, soft=.7)), ('chhata', chhata, {}), ('aarti', aarti, {}), ('diyas', diyas, {}), ('jbulb', jbulb, {})): piece(k, [f(), f(True)], **kw)
