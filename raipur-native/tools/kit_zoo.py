"""Maitri Bagh, the garden and zoo of Bhilai: gate, station and toy train, railings, rocks and houses for the animals, a great wheel on a pillar, a cage for birds,
play things. What stands there in truth was not seen on any free photo, so all pieces are our own design; the wheel has the 24 spokes of the Ashoka Chakra."""
import math, random, numpy as np
from mk import M, rotm
PI = math.pi; RED, CREAM, GRN, STEEL, DARK, WOOD, ROCK = 'a5523a', 'efe6d2', '1f6b4a', 'b9bfc2', '2b2d2f', '7a5738', '9a8c78'
def ring(m, c, r, t, n, col, lay='paint', R=None, k=5): # a hoop
    R = np.eye(3) if R is None else R; m.tube([np.asarray(c) + R @ np.array([math.cos(a) * r, math.sin(a) * r, 0]) for a in np.linspace(0, 2 * PI, n + 1)], t, k, col, lay, caps=False)
def gate(far=False):
    """a wide garden gate, 22 m; two towers with lattice, a leaf-shaped arch between them; the way through is 2 x 1.5 m at the sides of the big closed leaf"""
    m = M()
    for s in (-1, 1):
        x = s * 7.2; m.box((x, .45, 0), (3.0, .9, 3.0), '8f4630', 'stone', skip='b', bev=0 if far else .05); m.box((x, 3.6, 0), (2.4, 5.4, 2.4), RED, 'stone', skip='b', bev=0 if far else .04); m.box((x, 6.42, 0), (3.1, .24, 3.1), CREAM, 'stone', bev=0 if far else .05); m.box((x, 7.0, 0), (1.9, .95, 1.9), RED, 'stone')
        m.box((x, 7.55, 0), (2.5, .18, 2.5), CREAM, 'stone', bev=0 if far else .04); m.lathe([(1.05, 7.64), (1.12, 7.8), (1.08, 8.2), (.78, 8.65), (.3, 8.95), (.1, 9.1), (.16, 9.25), (.04, 9.45), (0, 9.8)], 10 if far else 24, (x, 0, 0), CREAM, 'plaster')
        for z in (1.21, -1.21):
            m.box((x, 3.6, z), (1.5, 3.9, .05), CREAM, 'plaster', skip='k' if z > 0 else 'f')
            if not far:
                for i in range(5): # stone lattice: stars in a panel
                    for j in range(2): c = (x - .36 + j * .72, 2.1 + i * .74, z + math.copysign(.04, z)); [m.box(c, (.62, .07, .05), RED, 'stone', 0, rotm(0, 0, a)) for a in (0, PI / 3, 2 * PI / 3)]; ring(m, c, .31, .028, 12, RED, 'stone', k=4)
        m.box((s * 10.3, 1.35, 0), (3.8, 2.7, .5), CREAM, 'plaster', skip='b'); m.box((s * 10.3, 2.78, 0), (4.0, .18, .7), RED, 'stone'); m.box((s * 10.3, .35, 0), (3.84, .7, .56), '8f4630', 'stone', skip='b')
        if not far: # ticket window
            m.box((s * 10.3, 1.55, .262), (1.5, 1.0, .02), '3a2c22', 'paint'); [m.tube([(s * 10.3 + d, 1.05, .30), (s * 10.3 + d, 2.05, .30)], .012, 4, STEEL, 'chrome') for d in np.linspace(-.6, .6, 9)]; m.box((s * 10.3, 1.0, .40), (1.8, .07, .36), 'd8cdb8', 'stone', bev=.01); P = [[(s * 10.3 + u, 2.30 - v * .28, .26 + v) for u in np.linspace(-1.15, 1.15, 9)] for v in (0, .5, 1.0)]; m.grid(P, GRN, 'cloth', 0, True)
    n = 12 if far else 36; A = [(6.1 * math.cos(t), 4.6 + 3.3 * math.sin(t) ** .8 if math.sin(t) > 0 else 4.6) for t in np.linspace(PI, 0, n + 1)]      # the arch
    for (x0, y0), (x1, y1) in zip(A, A[1:]):
        for z, e in ((.55, 1), (-.55, -1)): q = [(x0, y0 - .5, z), (x1, y1 - .5, z), (x1, y1 + .5, z), (x0, y0 + .5, z)]; m.face(q if e > 0 else q[::-1], CREAM, 'plaster')
        m.face([(x0, y0 + .5, .55), (x1, y1 + .5, .55), (x1, y1 + .5, -.55), (x0, y0 + .5, -.55)], RED, 'stone'); m.face([(x0, y0 - .5, -.55), (x1, y1 - .5, -.55), (x1, y1 - .5, .55), (x0, y0 - .5, .55)], RED, 'stone')
    if not far:
        for i, (x, y) in enumerate(A[2:-1:2]): # leaves and flowers in relief on the arch
            for z in (.57, -.57): m.lathe([(0, 0), (.20, .01), (.12, .05), (0, .06)], 8, (x, y, z), ['d8402a', 'e8b02a', '2f7fb0'][i % 3], 'paint', R=rotm(PI / 2 if z > 0 else -PI / 2)); [m.lathe([(0, 0), (.09, .01), (0, .04)], 6, (x + math.cos(a) * .27, y + math.sin(a) * .27, z), '2f8a4a', 'paint', R=rotm(PI / 2 if z > 0 else -PI / 2)) for a in np.arange(.3, 6.2, 2 * PI / 5)]
        for s in (-1, 1): # two deer on the arch ends
            m.tube([(s * 3.4, 7.55, 0), (s * 2.6, 8.0, 0), (s * 2.5, 8.5, 0), (s * 2.1, 8.75, 0)], [.22, .17, .10, .07], 8, 'd8a520', 'chrome'); m.tube([(s * 3.4, 7.55, 0), (s * 3.9, 7.6, 0)], [.22, .16], 8, 'd8a520', 'chrome'); [m.tube([(s * x, 7.55, z), (s * (x - .1), 6.9, z)], .045, 5, 'd8a520', 'chrome') for x in (2.9, 3.8) for z in (-.1, .1)]; [m.tube([(s * 2.4, 8.65, z), (s * 2.6, 9.0, z * 2.5), (s * 2.4, 9.25, z * 3)], .025, 4, 'd8a520', 'chrome') for z in (-.06, .06)]
    # the leaves: one wide closed pair, a small open one on either side
    for s in (-1, 1):
        x0, x1 = .05 * s, 3.6 * s; m.tube([(x1, 0, 0), (x1, 3.3, 0)], .09, 8, DARK, 'paint'); m.tube([(x1, 0, 0), (x1 + s * 0, 3.3, 0)], .09, 6, DARK, 'paint')
        for y in (.25, 1.3, 2.5): m.box(((x0 + x1) / 2, y, 0), (abs(x1 - x0), .07, .05), GRN, 'paint')
        for k in range(8 if far else 20): x = x0 + (x1 - x0) * (k + .5) / (8 if far else 20); h = 2.5 + .5 * math.sin(PI * (k + .5) / (16 if far else 40)); m.tube([(x, .1, 0), (x, h, 0)], .018, 4, GRN, 'paint', caps=False)
        m.tube([(s * 5.75, 0, 0), (s * 5.75, 2.7, 0)], .08, 8, DARK, 'paint'); m.tube([(s * 3.6, 2.7, 0), (s * 5.95, 2.7, 0)], .05, 6, GRN, 'paint')
    return m
def words(text, size): from kit_lake import letters; return letters(text, size, .16)
def wheel(far=False):
    """the wheel with 24 spokes on a pillar with lions' feet and a round of lotus leaves, 9 m"""
    m = M(); n = 20 if far else 48
    for k in range(4): r = 4.6 - k * .7; m.lathe([(r, k * .18), (r, k * .18 + .18), (0, k * .18 + .18)], n, (0, 0, 0), ('b46a4c', 'a5523a')[k % 2], 'stone')
    m.lathe([(1.5, .72), (1.5, 1.1), (1.3, 1.2), (1.3, 2.3), (1.5, 2.4), (1.5, 2.62), (.9, 2.7)], 8, (0, 0, 0), CREAM, 'stone'); m.lathe([(.62, 2.7), (.5, 3.0), (.44, 4.3), (.62, 4.5), (.8, 4.56), (.8, 4.72), (0, 4.74)], 12 if far else 24, (0, 0, 0), RED, 'stone')
    if not far:
        for k in range(16): a = k * PI / 8; m.lathe([(0, -.05), (.17, .12), (.13, .34), (0, .5)], 6, (math.sin(a) * .78, 4.16, math.cos(a) * .78), 'e9d9bd', 'stone', R=rotm(.5 * math.cos(a), 0, -.5 * math.sin(a)))
    c = np.array([0, 6.75, 0]); G = '1d3f8a'
    for r, t in ((1.95, .15), (1.62, .05), (.42, .12)): ring(m, c, r, t, 24 if far else 60, G, 'paint', k=4 if far else 8)
    for k in range(24): a = k * PI / 12; d = np.array([math.cos(a), math.sin(a), 0]); m.tube([c + d * .4, c + d * 1.0, c + d * 1.86], [.03, .065, .02], 4 if far else 6, G, 'paint', caps=False); far or m.lathe([(0, -.05), (.05, 0), (0, .05)], 6, c + np.array([math.cos(a + PI / 24), math.sin(a + PI / 24), 0]) * 1.74, G, 'paint')
    m.lathe([(.3, -.2), (.34, 0), (.3, .2), (0, .22)], 14, c, G, 'paint', R=rotm(PI / 2)); m.lathe([(.3, -.2), (0, -.22)][::-1], 14, c, G, 'paint', R=rotm(PI / 2)); return m
def rock(seed, n=3, size=1.6, far=False):
    """boulders: round shapes cut by planes and roughened"""
    m = M(); R = random.Random(seed)
    for i in range(n):
        s = size * R.uniform(.55, 1) if i else size; c = np.array([R.uniform(-1, 1) * size * .9, 0, R.uniform(-1, 1) * size * .7]) * (i > 0); planes = [(lambda v: v / np.linalg.norm(v))(np.array([R.gauss(0, 1), R.gauss(.2, .8), R.gauss(0, 1)])) for _ in range(11)]; cut = [R.uniform(.62, .92) for _ in planes]; A, B = (5, 8) if far else (10, 18); P = []
        for a in np.linspace(0.02, PI * .62, A):
            q = []
            for b in np.linspace(0, 2 * PI, B + 1):
                b_ = b % (2 * PI); d = np.array([math.sin(a) * math.cos(b_), math.cos(a), math.sin(a) * math.sin(b_)]); r = min([1.] + [k / max(1e-3, d @ p) for p, k in zip(planes, cut) if d @ p > .05]) * (1 + .05 * math.sin(d[0] * 9 + seed) * math.sin(d[1] * 8 + i) * math.sin(d[2] * 10)); q.append(c + d * r * s * np.array([1.15, .85, 1]))
            P.append(q)
        m.grid(P[::1], ['8f8270', 'a1917a', '86796a'][i % 3], 'stone', uvs=3, smooth=False) if not far else m.grid(P, '8f8270', 'stone', uvs=3)
    return m
def den(far=False):
    """a cave of piled rock, 7 m, where the big cats sleep; open towards +z"""
    m = M(); k = far
    for c, s, sd in (((-2.6, 0, 0), 2.1, 3), ((2.7, 0, -.2), 2.2, 5), ((0, 0, -2.2), 2.4, 7)): m.add(rock(sd, 2, s, k), c)
    q = M(); q.box((0, 0, 0), (5.6, .9, 4.6), '8f8270', 'stone', bev=.25); m.add(q, (0, 2.15, -.3), rotm(.05, .1, .03)); m.add(rock(11, 2, 1.5, k), (-.6, 2.3, -.7)); m.face([(-1.7, 0, -.3), (1.7, 0, -.3), (1.7, 2, -.3), (-1.7, 2, -.3)], '0c0a09', 'rubber'); return m
def rail(far=False):
    """3 m of the visitors' railing before an enclosure: low rough wall, two steel bars"""
    m = M(); m.box((0, .28, 0), (3.02, .56, .32), 'a89a84', 'stone', skip='b'); m.box((0, .59, 0), (3.02, .07, .40), 'cfc4ae', 'concrete')
    for x in (-1.5,) if far else (-1.5, 0): m.tube([(x, .6, 0), (x, 1.15, .04)], .028, 4 if far else 6, GRN, 'paint', caps=False)
    for y, z in ((1.15, .04), (.88, .02)): m.tube([(-1.5, y, z), (1.5, y, z)], .026, 4 if far else 6, GRN, 'paint', caps=False)
    return m
def mesh(h=2.6, far=False):
    """3 m of fence with wide wire mesh; taller ones are made by stretching"""
    m = M(); m.tube([(-1.5, 0, 0), (-1.5, h, 0), (-1.5, h + .3, -.25)], .04, 4 if far else 7, '5d6b62', 'paint')
    for y in (.1, h * .5, h): m.tube([(-1.5, y, 0), (1.5, y, 0)], .02, 3 if far else 5, '5d6b62', 'paint', caps=False)
    if not far:
        N = 15
        for k in range(N): x = -1.5 + 3 * (k + .5) / N; m.box((x, h / 2, 0), (.007, h, .007), '7d8a84', 'chrome', skip='tb')
        for k in range(13): m.box((0, .1 + (h - .1) * (k + .5) / 13, 0), (3, .007, .007), '7d8a84', 'chrome', skip='lr')
    return m
def shelter(far=False):
    """thatched shade for the deer, 6 x 4 m, with a feeding trough"""
    m = M(); R = random.Random(3)
    for x in (-2.6, 2.6):
        for z in (-1.6, 1.6): m.tube([(x, 0, z), (x * .98, 2.1, z)], [.09, .07], 6, WOOD, 'bark')
    T = '9a8256'
    for s in (-1, 1):
        q = [(-3.3, 2.0, s * 2.3), (3.3, 2.0, s * 2.3), (2.7, 3.3, 0), (-2.7, 3.3, 0)]; m.face(q if s > 0 else q[::-1], T, 'cloth'); m.face(q[::-1] if s > 0 else q, '5d4c30', 'cloth')
        if not far:
            for k in range(66): x = -3.3 + 6.6 * k / 65; t = R.uniform(0, .9); m.box((x * (1 - .18 * t), 2.0 + 1.3 * t, s * 2.3 * (1 - t) + s * .03), (.10, .035, .62), R.choice(['a88f60', '8d7548', 'b59c6c', '7d6840']), 'cloth', 0, rotm(s * .51, 0, R.uniform(-.06, .06)), skip='b')
    for s in (-1, 1): q = [(s * 3.3, 2.0, s * 2.3), (s * 3.3, 2.0, -s * 2.3), (s * 2.7, 3.3, 0)]; m.face(q, T, 'cloth'); m.face(q[::-1], '5d4c30', 'cloth')
    m.box((0, .35, 0), (3, .12, .7), 'a89a84', 'concrete'); [m.box((0, .5, z), (3, .3, .09), 'a89a84', 'concrete') for z in (-.33, .33)]; m.box((0, .56, 0), (2.8, .12, .55), '5c7a2e', 'cloth'); [m.box((x, .15, 0), (.3, .3, .6), 'a89a84', 'concrete') for x in (-1.1, 1.1)]; return m
def aviary(far=False):
    """a big cage for birds, 18 m across: ribs, hoops and wire"""
    m = M(); r, n = 9.0, 12 if far else 24
    for k in range(n): a = 2 * PI * k / n; d = np.array([math.sin(a), 0, math.cos(a)]); m.tube([d * r] + [d * r * math.cos(t) + np.array([0, 2.6 + 4.2 * math.sin(t), 0]) for t in np.linspace(0, PI / 2 * .97, 4 if far else 9)], .05, 3 if far else 6, GRN, 'paint', caps=False)
    for t in (0, .35, .7, 1.05): ring(m, (0, 2.6 + 4.2 * math.sin(t), 0), r * math.cos(t), .035, n, GRN, 'paint', rotm(PI / 2), 3 if far else 5)
    ring(m, (0, 1.3, 0), r, .03, n, GRN, 'paint', rotm(PI / 2), 3 if far else 5)
    if not far:
        for k in range(96):
            if k % 4: a = 2 * PI * k / 96; m.box((math.sin(a) * r, 1.3, math.cos(a) * r), (.008, 2.6, .008), '8b9791', 'chrome', skip='tb')
        for y in np.arange(.3, 2.6, .26): ring(m, (0, y, 0), r, .005, 48, '8b9791', 'chrome', rotm(PI / 2), 3)
        for t in np.arange(.1, 1.45, .11): ring(m, (0, 2.6 + 4.2 * math.sin(t), 0), r * math.cos(t), .005, 48, '8b9791', 'chrome', rotm(PI / 2), 3)
    m.lathe([(r + .25, 0), (r + .25, .4), (r - .2, .4), (r - .2, 0)], n, (0, 0, 0), 'a89a84', 'stone'); m.lathe([(.3, 6.7), (.5, 6.9), (.1, 7.3), (.18, 7.5), (0, 8.1)], 8, (0, 0, 0), 'd8a520', 'chrome')
    for p, q in (((-3, 0, 1), (-2.6, 2.6, 1.2)), ((2.5, 0, -2), (2.2, 3.0, -2.2))): m.tube([p, q], .08, 6, WOOD, 'bark'); m.tube([(q[0] - 1.6, q[1] - .1, q[2]), (q[0] + 1.6, q[1] + .1, q[2] + .3)], .05, 6, WOOD, 'bark')
    return m
# ------------------------------------------------------------------ the toy train, gauge 0.61 m
def track(far=False):
    """3 m of track, along z"""
    m = M()
    if not far: [m.box((0, .035, -1.5 + .25 + .5 * k), (1.15, .07, .17), ('6b5440', '5e4936', '75604a')[k % 3], 'wood', skip='b') for k in range(6)]
    else: m.box((0, .03, 0), (1.15, .06, 3), '6b5440', 'wood', skip='b')
    for s in (-1, 1): m.box((s * .305, .105, 0), (.045, .07, 3.04), '8d8781', 'chrome' if not far else 'rust', skip='b')
    return m
def truck(m, z, far): # wheels
    for s in (-1, 1):
        q = M(); q.lathe([(0, -.03), (.17, -.03), (.17, .03), (.06, .05), (0, .05)], 8 if far else 16, (0, 0, 0), '3a3c3e', 'chrome'); m.add(q, (s * .31, .17, z), rotm(0, 0, -PI / 2 * s))
def engine(far=False):
    m = M(); n = 10 if far else 24; G, Y = '1c6a3c', 'e2b32a'; [truck(m, z, far) for z in (-1.1, -.45, .2, 1.1)]; m.box((0, .38, 0), (1.0, .16, 3.7), DARK, 'paint', bev=.02); m.box((0, .30, 1.9), (1.15, .30, .10), 'c8281f', 'paint', bev=.02)
    q = M(); q.lathe([(0, -.05), (.34, -.04), (.36, 0), (.36, 1.9), (.34, 1.94), (.05, 2.0), (0, 2.0)], n, (0, 0, 0), G, 'body'); [q.lathe([(.365, y), (.375, y + .02), (.375, y + .05), (.365, y + .07)], n, (0, 0, 0), Y, 'chrome') for y in (.15, .8, 1.5, 1.85)]; m.add(q, (0, .88, -.25), rotm(PI / 2))
    m.lathe([(.12, 1.18), (.10, 1.25), (.09, 1.6), (.19, 1.85), (.20, 1.9), (.13, 1.9), (.1, 1.7)], n, (0, 0, 1.35), DARK, 'paint'); m.lathe([(.16, 1.2), (.17, 1.35), (.10, 1.46), (0, 1.48)], n, (0, 0, .7), Y, 'chrome'); m.lathe([(0, 0), (.13, .0), (.15, .08), (.12, .1)], n, (0, 1.15, 1.74), Y, 'chrome', R=rotm(PI / 2)); m.lathe([(0, .09), (.11, .09)][::-1], 12, (0, 1.15, 1.74), 'fff3c8', 'light', 2, R=rotm(PI / 2))
    for s in (-1, 1): # cab, side tanks, rods
        m.box((s * .40, .72, .35), (.24, .46, 1.3), G, 'body', bev=.03); far or m.box((s * .525, .72, .35), (.012, .30, 1.1), Y, 'paint'); m.box((s * .52, .95, -1.15), (.05, 1.0, 1.1), G, 'body', bev=.01); far or m.box((s * .36, .17, -.45), (.03, .05, 1.4), STEEL, 'chrome'); [m.box((s * .50, 1.83, z), (.05, .80, .05), G, 'body') for z in (-1.66, -.64)]
    m.box((0, .95, -.62), (1.05, 1.0, .05), G, 'body'); m.box((0, .88, -1.45), (.9, .1, .4), '5a3a24', 'wood', bev=.02); m.grid([[(x, 2.25 + .12 * math.cos(x / .68 * PI / 2), z) for x in np.linspace(.68, -.68, 7)] for z in (-1.85, -.45)], 'c8281f', 'paint', 0, True); m.box((0, .5, 2.02), (.5, .16, .12), DARK, 'rubber', bev=.03)
    q = M(); [q.box((s * .24, 0, 0), (.48, .05, .34), 'c8281f', 'paint', 0, rotm(.5, s * .5)) for s in (-1, 1)]; m.add(q, (0, .18, 2.0)); return m
def coach(far=False):
    m = M(); C, Y = 'c8281f', 'e8c23a'; [truck(m, z, far) for z in (-1.35, 1.35)]; m.box((0, .36, 0), (1.25, .10, 4.1), DARK, 'paint', bev=.02)
    for s in (-1, 1): m.box((s * .64, .60, 0), (.05, .40, 4.1), C, 'body', bev=0 if far else .015); far or m.box((s * .668, .62, 0), (.012, .10, 4.0), Y, 'paint'); [m.tube([(s * .62, .8, z), (s * .62, 2.1, z)], .022, 4 if far else 6, Y, 'paint', caps=False) for z in (-2.0, -.67, .67, 2.0)]
    for z in (-2.03, 2.03): m.box((0, .62, z), (1.25, .46, .05), C, 'body')
    for z in (-1.35, 0, 1.35): m.box((0, .84, z), (1.16, .07, .42), 'b98a55', 'wood', bev=0 if far else .02); m.box((0, 1.13, z - .24), (1.16, .45, .05), 'b98a55', 'wood', 0, rotm(-.12), bev=0 if far else .02)
    m.grid([[(x, 2.10 + .22 * math.cos(x / .80 * PI / 2), z) for x in np.linspace(.80, -.80, 9)] for z in (-2.2, 2.2)], '1f6fb0', 'paint', 0, True)
    if not far:
        for s in (-1, 1): m.grid([[(s * .80, 2.10, z), (s * .80, 1.98 + .05 * (k % 2), z)] for k, z in enumerate(np.linspace(-2.2, 2.2, 23))], Y, 'cloth', 0, True)
    m.box((0, .34, 2.2), (.12, .07, .35), DARK, 'rubber'); return m
def station(far=False):
    """the little station, 15 m: green iron posts, roof with a cut edge, benches, a bell; the platform lies towards -z (the track), y = 0 is its floor"""
    m = M(); L = 7.5
    for x in np.linspace(-6.6, 6.6, 5):
        for z in (-1.5, 1.5):
            m.lathe([(.16, 0), (.16, .25), (.08, .32), (.065, 2.5), (.11, 2.6), (.11, 2.68)], 6 if far else 12, (x, 0, z), GRN, 'paint')
            if not far: [m.tube([(x, 2.2, z), (x + d * .25, 2.5, z), (x + d * .6, 2.68, z)], .025, 5, GRN, 'paint') for d in (-1, 1)]; [m.tube([(x, 2.2, z), (x, 2.5, z + d * .25), (x, 2.68, z + d * .6)], .025, 5, GRN, 'paint') for d in (-1, 1)]
    for s in (-1, 1):
        q = [(-L - .4, 2.7, s * 2.6), (L + .4, 2.7, s * 2.6), (L + .4, 3.9, 0), (-L - .4, 3.9, 0)]; m.face(q if s > 0 else q[::-1], 'a8402c', 'corrugated'); m.face(q[::-1] if s > 0 else q, 'd8d2c0', 'paint')
        N = 16 if far else 52
        for k in range(N): x0, x1 = (-L - .4 + (2 * L + .8) * k / N), (-L - .4 + (2 * L + .8) * (k + 1) / N); q = [(x0, 2.72, s * 2.61), (x0, 2.5, s * 2.61), ((x0 + x1) / 2, 2.38, s * 2.61), (x1, 2.5, s * 2.61), (x1, 2.72, s * 2.61)]; q = q if s > 0 else q[::-1]; m.face(q, CREAM, 'paint'); m.face(q[::-1], CREAM, 'paint')
    for s in (-1, 1): q = [(s * (L + .4), 2.7, s * 2.6), (s * (L + .4), 2.7, -s * 2.6), (s * (L + .4), 3.9, 0)]; m.face(q, CREAM, 'plaster'); m.face(q[::-1], CREAM, 'plaster'); ring(m, (s * (L + .42), 3.15, 0), .3, .05, 16, RED, 'paint', rotm(0, PI / 2), 5)
    m.box((0, 3.95, 0), (2 * L + .9, .12, .3), RED, 'paint')
    for x in (-5, 5): m.box((x, .45, .9), (1.9, .07, .45), WOOD, 'wood', bev=.01); m.box((x, .8, 1.13), (1.9, .4, .05), WOOD, 'wood', bev=.01); [m.box((x + d, .22, .9), (.07, .44, .42), DARK, 'paint') for d in (-.8, .8)]
    m.box((0, 1.15, 1.0), (2.4, 2.3, 1.4), CREAM, 'plaster', skip='b'); m.box((0, 2.35, 1.0), (2.6, .1, 1.6), RED, 'stone'); m.box((0, 1.35, .29), (1.1, .8, .03), '3a2c22', 'paint'); m.box((0, .9, .18), (1.4, .06, .3), 'd8cdb8', 'stone'); m.lathe([(.14, 0), (.11, .08), (.06, .16), (0, .18)], 12, (2.2, 2.1, -1.5), 'd8a520', 'chrome'); m.tube([(2.2, 2.28, -1.5), (2.2, 2.68, -1.5)], .012, 4, DARK); return m
# ------------------------------------------------------------------ for children, and small things
def swing():
    m = M(); cs = ('d8402a', 'e8b02a', '1f6fb0')
    for s in (-1, 1): [m.tube([(s * 2.2, 2.5, 0), (s * 2.3, 0, z)], .04, 7, cs[0]) for z in (-.9, .9)]
    m.tube([(-2.3, 2.5, 0), (2.3, 2.5, 0)], .045, 7, cs[2])
    for x, a in ((-1.2, .18), (0, -.1), (1.2, .03)): R = rotm(a); q = M(); [q.tube([(d, 0, 0), (d, -1.95, 0)], .012, 4, '8a8f92', 'chrome', caps=False) for d in (-.22, .22)]; q.box((0, -1.97, 0), (.52, .04, .2), cs[1], 'paint', bev=.01); m.add(q, (x, 2.48, 0), R)
    return m
def slide():
    m = M(); m.box((0, 1.85, -1.6), (.9, .06, .9), '1f6fb0', 'paint'); [m.tube([(x, 0, z), (x, 2.6, z)], .035, 6, 'e8b02a') for x in (-.45, .45) for z in (-2.05, -1.15)]; [m.tube([(x, 2.6, -2.05), (x, 2.6, -1.15)], .03, 6, 'e8b02a') for x in (-.45, .45)]; [m.box((0, .25 * k + .2, -2.1 - .55 * (1 - k / 7)), (.7, .04, .14), 'd8402a', 'paint') for k in range(7)]; [m.tube([(x, 0, -2.7), (x, 1.85, -2.08)], .03, 6, 'd8402a') for x in (-.37, .37)]
    P = [[(x, 1.9 - 1.62 * (3 * t * t - 2 * t ** 3) + (.18 if abs(x) > .3 else 0), -1.15 + 3.1 * t) for x in (.36, .31, 0, -.31, -.36)] for t in np.linspace(0, 1, 12)]; m.grid(P, 'd8402a', 'body', 0, True); [m.tube([(x, 0, 1.0), (x, .6, 1.0)], .03, 5, 'e8b02a') for x in (-.3, .3)]; return m
def merry():
    m = M(); m.lathe([(.12, 0), (.12, .3), (1.5, .32), (1.5, .38), (0, .385)], 20, (0, 0, 0), '1f6fb0', 'paint'); m.lathe([(.06, .38), (.06, 1.1), (0, 1.12)], 8, (0, 0, 0), 'e8b02a'); [m.tube([(0, 1.05, 0), (math.sin(a) * .9, 1.0, math.cos(a) * .9), (math.sin(a) * 1.4, .4, math.cos(a) * 1.4)], .025, 6, ('d8402a', 'e8b02a')[k % 2]) for k, a in enumerate(np.arange(0, 6.2, PI / 3))]; return m
def pavilion(far=False):
    """a small white pavilion with eight posts and a dome, on the island"""
    m = M(); n = 16 if far else 32; m.lathe([(3.4, 0), (3.4, .3), (3.0, .3), (3.0, .55), (0, .56)], n, (0, 0, 0), RED, 'stone')
    for k in range(8): a = k * PI / 4; m.lathe([(.2, .55), (.2, .8), (.12, .9), (.11, 2.9), (.2, 3.05), (.2, 3.2)], 6 if far else 12, (math.sin(a) * 2.5, 0, math.cos(a) * 2.5), CREAM, 'stone')
    m.lathe([(2.3, 3.2), (3.3, 3.2), (3.3, 3.36), (2.7, 3.5), (2.7, 3.8), (2.75, 3.9), (2.6, 4.6), (2.0, 5.3), (1.0, 5.85), (.25, 6.05), (.1, 6.2), (.2, 6.4), (.05, 6.6), (0, 7.0)], n, (0, 0, 0), CREAM, 'plaster'); m.lathe([(2.7, 3.2), (0, 3.7)][::-1], n, (0, 0, 0), 'd8cdb8', 'plaster'); return m
def notice():
    """a board with the animal's name before an enclosure; the picture comes from the sheet of signs"""
    m = M(); [m.tube([(s * .85, 0, 0), (s * .85, 1.7, -.1)], .05, 6, WOOD, 'bark') for s in (-1, 1)]; R = rotm(-.25); q = M(); q.box((0, 0, -.03), (1.95, .62, .05), '5a3f28', 'wood', bev=.01); q.face([(-.9, -.26, 0), (.9, -.26, 0), (.9, .26, 0), (-.9, .26, 0)], 'ffffff', 'sign', 0, uv=[(0, 1), (1, 1), (1, 0), (0, 0)]); m.add(q, (0, 1.35, 0), R); return m
def balloons():
    """the balloon seller's stand: a pole full of balloons"""
    m = M(); R = random.Random(8); m.tube([(0, 0, 0), (0, 2.3, 0)], .025, 6, WOOD, 'wood'); m.lathe([(.25, 0), (.2, .06), (0, .08)], 10, (0, 0, 0), DARK)
    for i in range(22): a, h = i * 2.4, 1.5 + 1.3 * i / 22; r = .22 + .25 * math.sin(i / 22 * PI); m.lathe([(0, -.15), (.03, -.13), (.11, -.04), (.13, .05), (.09, .13), (0, .17)], 9, (math.sin(a) * r, h, math.cos(a) * r), R.choice(['e0352a', 'f2c21a', '2a8fd0', '35a845', 'e35aa0', 'f2802a']), 'body')
    return m
def pipe(): # edge of a flower bed: bricks set on their corners
    m = M(); [m.box((-.75 + .125 * k + .06, .06, 0), (.10, .16, .10), ('b5583a', 'e9e2d2')[k % 2], 'brick', 0, rotm(0, 0, .6), skip='b') for k in range(12)]; return m
def build(piece, K):
    two = lambda n, f, **k: piece(n, [f(), f(far=True)], **k)
    two('zoo_gate', gate, soft=.6); piece('zoo_name', words('MAITRI BAGH', 1.15), ground=0, ao=0); two('zoo_wheel', wheel, soft=.6); two('zoo_den', den, soft=.7); two('zoo_rail', rail, soft=.5); two('zoo_mesh', mesh, ao=0); two('zoo_shelter', shelter, soft=.6); two('zoo_aviary', aviary, ao=0)
    for i, (sd, n, s) in enumerate(((2, 3, 1.3), (9, 2, .9), (14, 4, 1.7))): piece('zoo_rock_' + 'abc'[i], [rock(sd, n, s), rock(sd, n, s, True)], soft=.6)
    two('zoo_track', track, ao=0); two('zoo_engine', engine, soft=.6); two('zoo_coach', coach, soft=.6); two('zoo_station', station, soft=.6); two('zoo_pavilion', pavilion, soft=.6); piece('zoo_swing', swing(), soft=.5); piece('zoo_slide', slide(), soft=.5); piece('zoo_merry', merry(), soft=.5); piece('zoo_notice', notice(), soft=.5); piece('zoo_balloons', balloons(), soft=.5); piece('zoo_edge', pipe(), ao=0)
