"""Trees, parked and driven vehicles, animals."""
import math, random
import bpy, numpy as np
from mk import M, L, hx, rotm
PI = math.pi; V = np.array
LEAF = {k: i for i, k in enumerate(['neem', 'peepal', 'ashoka', 'gulmohar', 'round', 'shrub', 'palm', 'grass'])}

# ================================================================== trees
def card(m, c, up, side, w, h, kind, centre, rad, bend=.18, col=1.0, full=None):
    """one foliage card, folded along its middle; normals point away from the crown's centre, so the crown is lit as one body"""
    c, up, side = V(c, float), V(up, float), V(side, float); up /= np.linalg.norm(up) or 1; side = side - up * (side @ up); side /= np.linalg.norm(side) or 1; f = np.cross(side, up); i = LEAF[kind]; u0, v0 = i % 4 / 4, i // 4 / 2; e = .004
    P = lambda a, b: c + side * a * w / 2 + up * b * h / 2 + f * bend * w * (abs(a) ** 2) * -1
    for a0, a1 in ((-1, 0), (0, 1)):
        q = [P(a0, -1), P(a1, -1), P(a1, 1), P(a0, 1)]; n = [(x - centre) / (np.linalg.norm(x - centre) or 1) for x in q]; uv = [(u0 + e + (.25 - 2 * e) * (a + 1) / 2, v0 + e + (.5 - 2 * e) * (1 - (b + 1) / 2)) for a, b in ((a0, -1), (a1, -1), (a1, 1), (a0, 1))]
        sh = np.clip(np.linalg.norm(c - centre) / rad, .35, 1); m.face(q, V([col, col, col]), 0, 0, n, uv); m.sh += [sh] * 4
class LM(M):
    def __init__(s): super().__init__(); s.sh = []
    def arrays(s, **k):
        n = len(s.f); v = np.concatenate([f[0] for f in s.f]); i = np.arange(n * 4).reshape(-1, 4); sw = np.zeros((n * 4, 2)); sw[:, 0] = v[:, 1]
        return dict(v=v, n=np.concatenate([f[1] for f in s.f]), uv=np.concatenate([f[2] for f in s.f]), e=sw, c=np.c_[np.concatenate([np.tile(f[3], (4, 1)) for f in s.f]), s.sh], i=np.concatenate([i[:, [0, 2, 1]], i[:, [0, 3, 2]]]))
def grow(seed, H, trunk, spread, kind, cards, size, r0, crown, bark='8a7a66', levels=3, forks=(3, 4), droop=0., lod=0):
    R = random.Random(seed); m, lf = M(), LM(); tips = []
    def branch(p, d, l, r, lev):
        n = 3 if lev else 4; pts = [V(p, float)]; d = V(d, float)
        for i in range(n): d = d + V([R.gauss(0, .13), R.gauss(0, .06) + .05 - droop * lev * .1, R.gauss(0, .13)]); d /= np.linalg.norm(d); pts.append(pts[-1] + d * l / n)
        rr = [r * (1 - .45 * i / n) for i in range(n + 1)]
        if lev == 0: rr[0] *= 1.5
        if lod == 0 or lev < 2: m.tube(pts, rr, max(3, (9 if lod == 0 else 5) - 2 * lev), bark, 'bark', caps=False)
        if lev >= levels - 1: tips.append((pts[-1], d)); tips.append((pts[-2], d)); return
        k = R.randint(*forks); a0 = R.uniform(0, 6.28)
        for i in range(k):
            a = a0 + 6.283 * i / k + R.uniform(-.4, .4); el = R.uniform(.5, .95) * spread; nd = d * math.cos(el) + V([math.cos(a), .12, math.sin(a)]) * math.sin(el); branch(pts[-1] if R.random() < .7 else pts[-2], nd, l * R.uniform(.62, .85), rr[-1] * .78, lev + 1)
    branch((0, -.1, 0), (0, 1, 0), trunk, r0, 0); T = V([t[0] for t in tips]); k = H / (T[:, 1].max() + size * .35); ctr = T.mean(0); ctr[1] -= .12 * H; rad = np.linalg.norm(T - ctr, axis=1).max() + size * .3
    for j in range(cards):
        p, d = tips[j % len(tips)]; o = p - ctr; o = o / (np.linalg.norm(o) or 1); up = d * .5 + o * .6 + V([R.gauss(0, .45), .25 - droop, R.gauss(0, .45)]); c = p + V([R.gauss(0, .3), R.gauss(0, .22), R.gauss(0, .3)]) * size; side = np.cross(up, o + V([R.gauss(0, .5), R.gauss(0, .5), R.gauss(0, .5)])); s = size * R.uniform(.85, 1.25); card(lf, c, up, side, s, s, kind, ctr, rad, col=R.uniform(.62, 1.22) ** 1.0)
    for f in m.f: f[0][:] *= k
    for f in lf.f: f[0][:] *= k
    return {'g': m, 'leaf': lf}
def mast(seed, H, n, w): # Polyalthia, the tall thin "ashoka" of Indian streets
    R = random.Random(seed); m, lf = M(), LM(); m.tube([(0, -.1, 0), (.03, H * .5, 0), (0, H * .97, 0)], [.13, .08, .02], 7, '857868', 'bark', caps=False)
    for i in range(n): t = (i + .5) / n; y = H * (.14 + .82 * t); r = w * (1 - t) ** .55 * (.55 + .45 * min(1, t * 6)); a = i * 2.4; o = V([math.cos(a), 0, math.sin(a)]); s = 1.25 * (1 - .45 * t) * (1 if n > 30 else 1.5); card(lf, o * r * .55 + V([0, y, 0]), V([0, 1, 0]) - o * .28, np.cross((0, 1, 0), o), s, s * 1.25, 'ashoka', V([0, y - .5, 0]), w, .25, R.uniform(.85, 1.1))
    return {'g': m, 'leaf': lf}
def palm(n):
    m, lf = M(), LM(); R = random.Random(2); H = 7.5; m.tube([(0, -.1, 0), (.15, 2.5, 0), (.5, 5.2, 0), (.95, H, 0)], [.24, .17, .14, .12], 8, '9a8f80', 'bark'); top = V([.95, H, 0])
    for i in range(n):
        a = i * 2.4; el = 1.0 - 1.5 * i / n; o = V([math.cos(a), 0, math.sin(a)]); pts = [top + o * 3.2 * t * math.cos(el * (1 - .3 * t)) + V([0, 3.2 * (t * math.sin(el) - .55 * t * t), 0]) for t in (0, .33, .66, 1)]; s = np.cross((0, 1, 0), o); u0, v0 = 2 / 4, .5
        for k in range(3):
            for sd in (-1, 1): # two drooping halves
                w = .55; q = [pts[k], pts[k + 1], pts[k + 1] + s * sd * w - V([0, .18, 0]), pts[k] + s * sd * w - V([0, .18, 0])]; f = lambda a_, t: (u0 + .125 + sd * a_ * .12, v0 + .495 * (1 - t)); uv = [f(0, k / 3), f(0, (k + 1) / 3), f(1, (k + 1) / 3), f(1, k / 3)]; nr = V([0, 1, 0]) * .8 + o * .3 + s * sd * .3; lf.face(q, (1, 1, 1), 0, 0, [nr / np.linalg.norm(nr)] * 4, uv); lf.sh += [.8] * 4
    [m.lathe([(0, -.13), (.11, -.05), (.11, .05), (0, .13)], 7, top + V([.22 * math.cos(a), -.25, .22 * math.sin(a)]), '7c8a35') for a in (0, 1.3, 2.9, 4.4)]; return {'g': m, 'leaf': lf}
def bush(kind, n, r, h, seed):
    lf = LM(); R = random.Random(seed)
    for i in range(n): a = i * 2.4; o = V([math.cos(a), 0, math.sin(a)]); q = r * math.sqrt((i + .3) / n); card(lf, o * q * .75 + V([0, h * (.36 + .14 * R.random()) * (1 - .35 * q / r), 0]), V([0, 1, 0]) + o * .55 * q / r, np.cross((0, 1, 0), o + V([R.gauss(0, .4), 0, R.gauss(0, .4)])), h * R.uniform(.9, 1.2), h * R.uniform(.85, 1.05), kind, V([0, -.15, 0]), r * 1.1, .12, R.uniform(.85, 1.1))
    return {'leaf': lf}
def weeds(n, h):
    lf = LM(); R = random.Random(5)
    for i in range(n): a = R.uniform(0, 6.28); q = .5 * math.sqrt(R.random()); w = h * R.uniform(.8, 1.3); card(lf, (q * math.cos(a), w * .46, q * math.sin(a)), (R.gauss(0, .1), 1, R.gauss(0, .1)), (math.cos(i * 1.9), 0, math.sin(i * 1.9)), w * 1.2, w, 'grass', V([0, -2., 0]), 2.0, .05, R.uniform(.85, 1.15))
    return {'leaf': lf}

# ================================================================== vehicles: z = forward, wheels on y = 0
def subd(m, vs, fs, lay, lv=2, crease=(), mirror=True, pos=(0, 0, 0)):
    """smooths a hand-set cage with Blender's subdivision and adds it; lay = list of (layer, colour, tint) per face"""
    me = bpy.data.meshes.new('c'); me.from_pydata([tuple(v) for v in vs], [], fs); mats = sorted(set(lay), key=str)
    for a in mats: me.materials.append(bpy.data.materials.new(str(a)[:50]))
    for p, a in zip(me.polygons, lay): p.material_index = mats.index(a); p.use_smooth = True
    o = bpy.data.objects.new('c', me); bpy.context.scene.collection.objects.link(o)
    if crease:
        at = me.attributes.new('crease_edge', 'FLOAT', 'EDGE'); ek = {tuple(sorted(e.vertices)): e.index for e in me.edges}
        for a, b, c in crease:
            k = ek.get(tuple(sorted((a, b))))
            if k is not None: at.data[k].value = c
    if mirror: md = o.modifiers.new('m', 'MIRROR'); md.use_axis = (True, False, False); md.use_clip = True; md.merge_threshold = .004
    s = o.modifiers.new('s', 'SUBSURF'); s.levels = lv; s.render_levels = lv
    ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); r = ev.to_mesh(); N = V([n.vector[:] for n in r.corner_normals])
    ctr = V([v.co[:] for v in r.vertices]).mean(0); out = sum(float(V(p.normal[:]) @ (V(p.center[:]) - ctr)) * p.area for p in r.polygons) >= 0
    for p in r.polygons: a = mats[p.material_index]; q, nn = V([r.vertices[i].co[:] for i in p.vertices]) + V(pos, float), N[list(p.loop_indices)]; m.face(q if out else q[::-1], hx(a[1]), a[0], a[2], nn if out else -nn[::-1])
    ev.to_mesh_clear(); bpy.data.objects.remove(o); bpy.data.meshes.remove(me)
def loft(rows, closed_ends=True):
    """cage from cross-sections: rows of (x, y, z) from sill to roof's middle, back to front"""
    n = len(rows[0]); vs = [p for r in rows for p in r]; fs = [(i * n + j, i * n + j + 1, (i + 1) * n + j + 1, (i + 1) * n + j) for i in range(len(rows) - 1) for j in range(n - 1)]; return vs, fs, n
def wheel(r, w, hub='c3c6c8', n=18, spokes=5, rim=.62, spoked=False):
    q = M(); R = rotm(0, 0, PI / 2); W = w / 2; q.add(M().lathe([(r * rim, -W * .9), (r * .9, -W), (r * .985, -W * .7), (r, -W * .3), (r, W * .3), (r * .985, W * .7), (r * .9, W), (r * rim, W * .9)], n, col='232323', lay='rubber'), r=R)
    if spoked: q.add(M().lathe([(r * rim, -W * .8), (r * (rim - .1), -W * .5), (r * (rim - .1), W * .5), (r * rim, W * .8)], n, col=hub, lay='chrome'), r=R); q.add(M().lathe([(0, -W), (r * .16, -W), (r * .16, W), (0, W)], 8, col='55585a', lay='chrome'), r=R); [q.tube([(sd * W * .5, .0, 0), (0, r * rim * math.sin(a), r * rim * math.cos(a))], .004, 3, 'b9bcbe', 'chrome', caps=False) for i, a in enumerate(np.linspace(0, 2 * PI, 18, False)) for sd in ((-1) ** i,)]
    else:
        q.add(M().lathe([(r * rim, W * .9), (r * (rim - .04), W * .5), (r * (rim - .1), W * .2), (0, W * .15)], n, col='3a3b3c'), r=R); q.add(M().lathe([(r * rim, W * .9), (r * (rim - .05), W * .95), (r * (rim - .1), W * .55)], n, col=hub, lay='chrome'), r=R); q.add(M().lathe([(r * .17, W * .2), (r * .15, W * .8), (0, W * .85)], 10, col=hub, lay='chrome'), r=R)
        for i in range(spokes): a = 2 * PI * i / spokes; q.box((W * .62 * -1, r * (rim - .04) / 2 * math.cos(a), r * (rim - .04) / 2 * math.sin(a)), (W * .35, r * rim * .92, r * .17), hub, 'chrome', 0, rotm(a), bev=.008)
        q.add(M().lathe([(0, -W * .6), (r * rim, -W * .8)], n, col='1b1b1b', lay='rubber'), r=R)
    return q                                                           # the outer side looks to -x
def side2(w): o = w.mirror(); return o
def plate(m, c, r=None, yellow=False): m.box(c, (.44, .11, .012), 'e3b51e' if yellow else 'f2f2ee', 'paint', 0, r); [m.box(V(c) + (r if r is not None else np.eye(3)) @ V([-.15 + .042 * i, 0, .007]), (.024, .06, .004), '1a1a1a', 'rubber', 0, r, skip='klrtb') for i in range(8) if i != 2]
def car(lod=0):
    """a small Indian hatchback, 3.7 m, no make"""
    m = M(); B, G, K = ('body', 'ffffff', 1), ('carglass', '11161a', 0), ('paint', '232426', 0)
    # sections: sill, lower side, mid side, shoulder, top edge, top middle (x, y)
    Z = [(-1.84, [(.52, .42), (.66, .46), (.72, .70), (.70, .92), (.60, .97), (0, .99)]), (-1.72, [(.60, .25), (.76, .34), (.81, .66), (.79, .93), (.66, 1.02), (0, 1.04)]), (-1.30, [(.66, .20), (.80, .30), (.835, .62), (.82, .90), (.72, .99), (0, 1.0)]),
         (-.45, [(.68, .18), (.80, .28), (.83, .60), (.82, .87), (.72, .95), (0, .96)]), (.35, [(.68, .18), (.80, .28), (.83, .60), (.82, .86), (.72, .93), (0, .94)]), (.95, [(.68, .18), (.80, .28), (.835, .60), (.81, .84), (.68, .92), (0, .955)]), (1.45, [(.64, .20), (.78, .30), (.81, .58), (.76, .78), (.60, .85), (0, .88)]), (1.74, [(.58, .22), (.70, .34), (.73, .56), (.67, .70), (.52, .76), (0, .79)]), (1.86, [(.42, .30), (.54, .38), (.58, .54), (.52, .64), (.40, .68), (0, .70)])]
    vs, fs, n = loft([[(x, y, z) for x, y in s] for z, s in Z]); lay = [B] * len(fs); e = len(Z) - 1; b = len(vs); vs += [(0, .42, -1.86), (0, .30, 1.88)]
    for j in range(n - 1): fs += [(j + 1, j, b), (e * n + j, e * n + j + 1, b + 1)] if j else [(1, 0, b), (e * n, e * n + 1, b + 1)]; lay += [B, B]
    cr = [(i * n + 3, (i + 1) * n + 3, .45) for i in range(e)]; lv = 2 if lod == 0 else 1; subd(m, vs, fs, lay, lv, cr)
    # greenhouse: belt, mid, roof edge, roof middle
    g = [(-1.74, [(.66, .96), (.62, 1.06), (.52, 1.16), (0, 1.18)]), (-1.50, [(.73, .95), (.67, 1.18), (.56, 1.40), (0, 1.43)]), (-1.20, [(.745, .94), (.69, 1.19), (.585, 1.455), (0, 1.49)]), (-.35, [(.75, .92), (.70, 1.19), (.60, 1.49), (0, 1.53)]), (.22, [(.75, .91), (.695, 1.17), (.59, 1.455), (0, 1.50)]), (.42, [(.745, .905), (.685, 1.13), (.565, 1.37), (0, 1.43)]), (1.06, [(.70, .88), (.62, .92), (.50, .945), (0, .97)])]
    vs, fs, n = loft([[(x, y, z) for x, y in s] for z, s in g]); lay = []; cr = []
    for i in range(len(g) - 1):
        for j in range(n - 1): lay.append(B if j == 2 and 1 <= i <= 4 else G if (j < 2 and 1 <= i <= 4) or i in (0, 5) else B)
    for i in range(len(g) - 1): cr += [(i * n + 2, i * n + 2 + n, .6)]
    for i in (1, 5): cr += [(i * n + j, i * n + j + 1, .8) for j in range(n - 1)]
    subd(m, vs, fs, lay, lv, cr)
    for s in (-1, 1): # pillars and window lines
        P = lambda x, y, z: (s * x, y, z)
        for a in ([P(.70, .905, 1.0), P(.63, 1.16, .70), P(.575, 1.40, .40)], [P(.755, .93, -.38), P(.71, 1.19, -.36), P(.61, 1.47, -.34)], [P(.735, .95, -1.50), P(.67, 1.18, -1.42), P(.575, 1.42, -1.32)]): m.tube(a, .034 if a[0][2] != -.38 else .028, 5, 'ffffff' if a[0][2] != -.38 else '1a1b1c', 'body' if a[0][2] != -.38 else 'paint', 1 if a[0][2] != -.38 else 0, False)
        m.tube([P(.755, .925, .9), P(.775, .925, .2), P(.78, .935, -.6), P(.765, .955, -1.5)], .012, 4, '18191a', 'rubber', caps=False)
        if lod == 0:
            for z0, z1 in ((.60, -.40), (-.40, -1.12)): # door gaps, handles
                m.tube([P(.832, .30, z0 - .02), P(.838, .60, z0), P(.822, .87, z0 + .02)], .006, 3, '121212', 'rubber', caps=False); m.tube([P(.832, .30, z1), P(.838, .60, z1), P(.822, .87, z1)], .006, 3, '121212', 'rubber', caps=False); m.tube([P(.828, .30, z0 - .02), P(.828, .295, z1)], .006, 3, '121212', 'rubber', caps=False); m.box(P(.835, .77, z1 + .16), (.035, .03, .17), 'ffffff', 'body', 1, bev=.01)
            m.box(P(.90, .98, .78), (.17, .12, .09), 'ffffff', 'body', 1, bev=.03); m.box(P(.90, .98, .732), (.14, .09, .004), '9fb0ba', 'chrome'); m.box(P(.825, .46, 0), (.02, .07, 1.5), '232426', 'paint', bev=.008)
        m.box(P(.55, .635, 1.735), (.26, .14, .16), 'e9eef0', 'carglass', 0, rotm(-.5, s * .55), bev=.03); m.box(P(.54, .64, 1.79), (.15, .09, .07), 'fff8e6', 'light', 0, rotm(-.5, s * .55), bev=.02); m.box(P(.67, .80, -1.785), (.14, .26, .10), 'b01818', 'light', 2, rotm(.08, -s * .35), bev=.02); m.lathe([(0, 0), (.05, 0)], 8, P(.50, .36, 1.84), 'fff4da', 'light', R=rotm(PI / 2))
        for z in (-1.13, 1.17): # dark wheel housings and arches, then the wheels
            a = np.linspace(-.12, PI + .12, 12); m.grid([[P(.845 + .012 * k_, .30 + (.335 - .03 * k_) * math.sin(t), z + (.335 - .03 * k_) * math.cos(t)) for t in (a if s < 0 else a[::-1])] for k_ in (1, 0)], '1c1d1e', 'rubber', 0, True); m.grid([[P(.847, .30 + r_ * math.sin(t), z + r_ * math.cos(t)) for t in (a if s > 0 else a[::-1])] for r_ in (.0, .31)], '0c0c0c', 'rubber', 0, True, smooth=False)
    m.box((0, .47, 1.83), (.84, .16, .09), '141516', 'rubber', 0, rotm(-.1), bev=.02); [m.box((0, .43 + .045 * i, 1.872), (.78, .012, .02), '8b9093', 'chrome') for i in range(3)]; m.box((0, .28, 1.80), (1.1, .10, .14), '202122', 'paint', bev=.02); m.box((0, .33, -1.82), (1.2, .18, .10), '202122', 'paint', bev=.02); m.box((0, .665, 1.845), (.1, .035, .02), 'd5d8da', 'chrome', bev=.008)
    plate(m, (0, .36, 1.895)); plate(m, (0, .60, -1.875), rotm(0, PI)); m.box((0, .2, 0), (1.3, .08, 3.3), '151515', 'rubber')
    if lod == 0: m.tube([(-.55, .945, 1.0), (-.1, 1.02, .88)], .008, 4, '151515', 'rubber'); m.tube([(.1, .945, 1.0), (.5, 1.0, .85)], .008, 4, '151515', 'rubber')
    return m
WH = {'car': (.295, .18, [(-.755, 1.17), (.755, 1.17), (-.755, -1.13), (.755, -1.13)])}
def with_wheels(body, r, w, at, **k):
    m = M(); m.add(body); q = wheel(r, w, **k); qq = q.mirror()
    for x, z in at: m.add(q if x <= 0 else qq, (x, r, z))
    return m
def auto(lod=0):
    """three-wheeled auto-rickshaw: yellow over green, black hood"""
    m = M(); Y = ('body', 'ffffff', 1)
    # nose: a shield that curves from the front wheel up to the windscreen
    P = [[(x * w, y, z - .22 * (abs(x) ** 2.2) * d) for x in np.linspace(1, -1, 9)] for y, z, w, d in ((.34, 1.16, .20, .3), (.50, 1.24, .30, .5), (.70, 1.25, .40, .8), (.90, 1.20, .50, 1.1), (1.02, 1.13, .58, 1.3))]; m.grid(P[::-1], 'ffffff', 'body', 1, True)
    m.grid([[(x * w, y, z - .22 * (abs(x) ** 2.2) * d) for x in np.linspace(1, -1, 9)] for y, z, w, d in ((1.62, .84, .56, .9), (1.02, 1.13, .58, 1.3))], '1a2226', 'carglass', 0, True); m.tube([(x * .57, 1.64, .85 - .22 * abs(x) ** 2.2 * .9) for x in np.linspace(1, -1, 9)], .022, 5, '1d1d1d')
    for s in (-1, 1):
        m.tube([(s * .585, .98, .86), (s * .565, 1.64, .64)], .022, 5, '1d1d1d'); m.tube([(s * .60, .40, .74), (s * .60, 1.0, .84)], .02, 5, 'ffffff', 'body', 1); m.tube([(s * .60, .42, -.05), (s * .60, 1.66, -.18)], .02, 5, '1d1d1d')
        m.box((s * .655, .60, -.66), (.05, .46, 1.20), 'ffffff', 'body', 1, bev=.02); m.grid([[(s * (.68 + .0 * k_), .36 + .22 * math.sin(t), -.74 + .30 * math.cos(t)) if k_ else (s * .76, .36 + .24 * math.sin(t), -.74 + .33 * math.cos(t)) for t in (np.linspace(0, PI, 9) if s < 0 else np.linspace(PI, 0, 9))] for k_ in (0, 1)], 'ffffff', 'body', 1, True)
        m.box((s * .625, .36, .34), (.05, .06, .9), '252525'); m.box((s * .52, .76, 1.17), (.10, .05, .06), 'e08a1a', 'light', 1, bev=.015); m.box((s * .56, .66, -1.28), (.10, .18, .03), 'b01818', 'light', 2, bev=.01); m.box((s * .70, 1.16, .92), (.02, .13, .10), '15181a', 'chrome', bev=.008); m.tube([(s * .59, 1.1, .86), (s * .70, 1.16, .9)], .01, 4, '222222')
    # hood: canvas over hoops, sides closed behind the seat
    for k in range(1):
        hoop = lambda z, h, w: [(w * math.cos(t) * (1 if abs(math.cos(t)) > .9 else 1), .0, 0) for t in (0,)]
        prof = [(-.64, .86), (-.64, 1.40), (-.60, 1.60), (-.44, 1.71), (0, 1.755), (.44, 1.71), (.60, 1.60), (.64, 1.40), (.64, .86)]
        rows = [(.84, 0, .96, 1.58), (.45, .015, .99, 1.50), (-.1, .02, 1, 1.45), (-.62, .02, 1, .80), (-1.12, -.04, .97, .82), (-1.28, -.16, .90, .84)]
        m.grid([[(x * sx, max(y + dy, lo + dy) if y < lo else y + dy, z) for x, y in prof] for z, dy, sx, lo in rows], '1b1c1e', 'cloth', 0, True, 4)
        m.grid([[(x * .90, max(y - .16, .84), -1.28) if r_ else (x * .1, 1.2, -1.30) for x, y in prof] for r_ in (1, 0)], '1b1c1e', 'cloth', 0, True); m.box((0, 1.34, -1.295), (.62, .24, .012), '39464d', 'carglass')
    m.box((0, .58, -1.14), (1.26, .48, .30), 'ffffff', 'body', 1, bev=.04); [m.box((0, .48 + .05 * i, -1.295), (.62, .018, .012), '151515', 'rubber') for i in range(5)]; plate(m, (0, .78, -1.30), rotm(0, PI), True); plate(m, (0, .58, 1.262), None, True); m.box((0, .34, -.2), (1.24, .05, 1.9), '3b3c3c', 'rubber')
    m.box((0, .62, -.66), (1.16, .16, .52), '5b2328', 'cloth', bev=.04); m.box((0, 1.0, -.96), (1.16, .62, .12), '5b2328', 'cloth', 0, rotm(-.16), bev=.04); m.box((0, .44, -.60), (1.16, .22, .44), 'ffffff', 'body', 1); m.box((0, .66, .20), (.62, .11, .34), '2a2a2c', 'cloth', bev=.03); m.box((0, .46, .2), (.5, .3, .3), '3a3b3c'); m.box((0, .92, -.02), (.9, .36, .05), '2a2a2c', 'cloth', bev=.02); [m.tube([(x, .5, -.02), (x, 1.5, -.05)], .014, 5, 'b9bcbe', 'chrome') for x in (-.56, .56)]
    m.tube([(0, .52, 1.0), (0, 1.02, .78)], .03, 6, '2b2b2b'); m.tube([(-.34, 1.02, .66), (-.14, 1.05, .78), (.14, 1.05, .78), (.34, 1.02, .66)], .016, 6, '2b2b2b'); [m.tube([(s * .25, 1.03, .715), (s * .36, 1.018, .65)], .024, 6, '151515', 'rubber') for s in (-1, 1)]; m.box((0, .98, .93), (.9, .1, .22), '2b2b2b', bev=.02); m.box((.44, 1.12, .74), (.13, .15, .10), 'd8b21c', 'paint', bev=.01)
    m.add(M().lathe([(.095, -.06), (.11, 0), (.10, .02), (0, .035)], 14, col='fff8e6', lay='light'), (0, .83, 1.235), rotm(PI / 2 - .08)); m.add(M().lathe([(.10, -.06), (.125, .0), (.12, .018), (.10, .02)], 14, col='c9cccd', lay='chrome'), (0, .83, 1.23), rotm(PI / 2 - .08))
    m.grid([[(x, .24 + .27 * math.sin(t), 1.02 + .29 * math.cos(t)) for x in (.10, .05, -.05, -.10)] for t in np.linspace(.1, 2.7, 9)], 'ffffff', 'body', 1, True); m.tube([(0, .23, 1.02), (.08, .42, .98), (0, .55, .97)], .025, 5, '444444'); return m
WH['auto'] = (.225, .10, [(0, 1.02), (-.66, -.74), (.66, -.74)])
def ell(m, c, r, col, lay, tint=0, R=None, n=10, k=7, p=1.0): m.add(M().lathe([(abs(math.cos(t)) ** p * 1., math.sin(t)) for t in np.linspace(-PI / 2, PI / 2, k)], n, col=col, lay=lay, tint=tint), c, R, r)
def bike(lod=0):
    """commuter motorcycle, 125 class"""
    m = M(); F = '1d1e20'; r = .30
    m.add(wheel(r, .085, spoked=True, n=20, rim=.82), (0, r, .64)); m.add(wheel(r, .10, spoked=True, n=20, rim=.80), (0, r, -.62))
    for s in (-1, 1): m.tube([(s * .085, r, .64), (s * .085, .62, .53), (s * .075, .92, .42)], [.022, .026, .022], 6, 'b9bcbe', 'chrome'); m.tube([(s * .10, r, -.62), (s * .09, .40, -.1)], .022, 5, F); m.tube([(s * .12, .36, -.60), (s * .11, .66, -.45)], [.03, .024], 6, 'a22222' if s else F)
    m.tube([(0, .90, .40), (0, .72, .15), (0, .70, -.25), (0, .78, -.62)], .024, 6, F); m.tube([(0, .88, .40), (0, .42, .26), (0, .30, .05), (0, .36, -.18), (0, .70, -.25)], .022, 6, F)
    m.box((0, .38, .03), (.20, .20, .32), '5a5d60', 'chrome', bev=.04); m.box((0, .56, .10), (.15, .24, .15), '4a4d50', 'chrome', 0, rotm(.25), bev=.01); [m.box((0, .47 + .03 * i, .08 + .008 * i), (.20, .008, .19), '6a6d70', 'chrome', 0, rotm(.25)) for i in range(7)]; m.tube([(.05, .55, .2), (.10, .36, .26), (.12, .22, .05), (.13, .25, -.35)], .02, 6, 'b9bcbe', 'chrome'); m.tube([(.13, .25, -.30), (.14, .32, -.82)], [.03, .045], 8, 'a5a8aa', 'chrome')
    ell(m, (0, .84, .16), (.145, .12, .27), 'ffffff', 'body', 1, rotm(.12), 12, 8, .8); ell(m, (0, .87, -.34), (.13, .055, .43), '18181a', 'cloth', 0, rotm(-.05), 10, 7, .6); ell(m, (0, .74, -.55), (.10, .08, .33), 'ffffff', 'body', 1, rotm(.18), 10, 7, .8); [ell(m, (s * .11, .62, -.12), (.035, .10, .14), 'ffffff', 'body', 1, None, 8, 6, .8) for s in (-1, 1)]
    m.grid([[(x, r + (r + .035) * math.sin(t), .64 + (r + .035) * math.cos(t)) for x in (.055, .03, -.03, -.055)] for t in np.linspace(.35, 2.5, 8)], 'ffffff', 'body', 1, True); m.grid([[(x, r + (r + .05) * math.sin(t), -.62 + (r + .05) * math.cos(t)) for x in (.07, -.07)] for t in np.linspace(1.3, 3.2, 7)], F, 'paint', 0, True)
    m.tube([(-.36, 1.04, .22), (-.16, 1.06, .36), (.16, 1.06, .36), (.36, 1.04, .22)], .012, 6, 'b9bcbe', 'chrome'); [m.tube([(s * .24, 1.05, .30), (s * .37, 1.038, .21)], .018, 6, '151515', 'rubber') for s in (-1, 1)]; [m.tube([(s * .2, 1.06, .34), (s * .27, 1.2, .33)], .006, 4, '222222') for s in (-1, 1)]; [ell(m, (s * .29, 1.23, .33), (.055, .035, .015), '20262a', 'chrome', 0, None, 8, 5) for s in (-1, 1)]
    m.box((0, .96, .47), (.20, .19, .10), 'ffffff', 'body', 1, rotm(-.15), bev=.04); ell(m, (0, .95, .52), (.075, .07, .035), 'fff8e6', 'light', 0, None, 10, 6); m.box((0, .78, -.90), (.13, .06, .03), 'b01818', 'light', 2, bev=.01); m.box((0, 1.05, .40), (.18, .06, .09), '18191a', bev=.015); [ell(m, (s * .14, .87, .46), (.03, .02, .03), 'e08a1a', 'light', 1, None, 6, 5) for s in (-1, 1)]
    m.box((0, .60, -.96), (.22, .09, .008), 'f2f2ee', 'paint', 0, rotm(.3)); m.tube([(-.1, .3, -.1), (-.22, .03, -.14)], .012, 4, '55585a'); [m.tube([(s * .1, .30, .0), (s * .24, .29, .02)], .016, 5, '151515', 'rubber') for s in (-1, 1)]; return m
def scooter(lod=0):
    m = M(); r = .23; m.add(wheel(r, .10, n=16, rim=.6), (0, r, .62)); m.add(wheel(r, .10, n=16, rim=.6), (0, r, -.56))
    def sec(z, w, y0, y1, e=2.6, n=14, dz=0.): # one rounded-box section across the body
        o = []
        for k in range(n + 1):
            t = 2 * PI * k / n - PI / 2; c, q = math.cos(t), math.sin(t); o.append((w * math.copysign(abs(c) ** (2 / e), c), (y0 + y1) / 2 + (y1 - y0) / 2 * math.copysign(abs(q) ** (2 / e), q), z + dz * abs(q)))
        return o
    m.grid([sec(*a) for a in ((-.955, .02, .60, .64), (-.945, .075, .56, .685), (-.90, .115, .49, .725), (-.78, .155, .415, .75), (-.60, .178, .36, .755), (-.42, .182, .335, .745), (-.28, .172, .33, .735), (-.16, .155, .33, .715), (-.11, .135, .34, .70), (-.108, .01, .5, .55))], 'ffffff', 'body', 1, True)
    [m.tube([(q * .158, .60, -.88), (q * .186, .575, -.62), (q * .184, .565, -.34)], .007, 5, 'd6d8da', 'chrome') for q in (-1, 1)]   # bright strip along the side
    m.grid([sec(*a, 2.4) for a in ((-.80, .07, .755, .80), (-.72, .125, .75, .835), (-.50, .15, .745, .845), (-.30, .148, .735, .815), (-.12, .13, .715, .79), (-.04, .085, .70, .765), (-.02, .01, .72, .74))], '1a1a1c', 'cloth', 0, True)
    m.box((0, .285, .10), (.34, .07, .46), '26272a', 'rubber', bev=.02); [m.box((q * .175, .29, .10), (.018, .095, .48), 'ffffff', 'body', 1, bev=.006) for q in (-1, 1)]
    P = [[(x * w, y, z - .13 * abs(x) ** 2.2 * d) for x in np.linspace(1, -1, 9)] for y, z, w, d in ((.97, .385, .085, .3), (.92, .425, .15, .7), (.80, .462, .205, 1.0), (.64, .482, .215, 1.1), (.48, .472, .20, 1.0), (.36, .44, .18, .8), (.27, .36, .165, .4))]; m.grid(P, 'ffffff', 'body', 1, True); m.grid([[(x * w, y, z) for x in np.linspace(-1, 1, 5)] for y, z, w in ((.94, .36, .12), (.80, .365, .185), (.60, .36, .195), (.42, .34, .18), (.30, .30, .165))], '303134', 'paint', 0, True)
    m.grid([sec(*a, 2.2, 10) for a in ((.44, .075, .50, .90), (.485, .07, .54, .875), (.515, .045, .60, .84), (.525, .01, .68, .76))], 'ffffff', 'body', 1, True)   # raised nose on the shield
    m.box((0, .335, .505), (.16, .05, .012), 'f2f2ee', 'paint', 0, rotm(-.1))
    m.grid([[(x, r + (r + .035) * math.sin(t), .62 + (r + .035) * math.cos(t)) for x in (.085, .05, -.05, -.085)] for t in np.linspace(.2, 2.6, 8)], 'ffffff', 'body', 1, True); m.tube([(.07, r, .62), (.07, .45, .52)], .02, 5, '55585a'); m.tube([(-.07, r, .62), (-.07, .45, .52)], .02, 5, '55585a'); m.box((.10, .24, -.5), (.10, .16, .42), '4a4d50', 'paint', bev=.03); m.tube([(.13, .26, -.25), (.145, .25, -.5), (.15, .30, -.82)], [.02, .045, .045], 8, '8d9092', 'chrome')
    m.tube([(0, .9, .42), (0, 1.04, .36)], .03, 6, '2a2b2c'); ell(m, (0, 1.03, .40), (.17, .07, .09), 'ffffff', 'body', 1, None, 10, 7); ell(m, (0, 1.03, .455), (.08, .045, .04), 'fff8e6', 'light', 0, None, 8, 5); m.tube([(-.34, 1.04, .26), (-.12, 1.05, .37), (.12, 1.05, .37), (.34, 1.04, .26)], .013, 6, '2a2b2c'); [m.tube([(s * .23, 1.045, .315), (s * .35, 1.038, .255)], .019, 6, '151515', 'rubber') for s in (-1, 1)]; [m.tube([(s * .18, 1.05, .35), (s * .26, 1.2, .34)], .006, 4, '222222') for s in (-1, 1)]; [ell(m, (s * .28, 1.22, .34), (.05, .035, .015), '20262a', 'chrome', 0, None, 8, 5) for s in (-1, 1)]
    m.box((0, .635, -.945), (.17, .06, .03), 'b01818', 'light', 2, rotm(.3), bev=.012); m.box((0, .44, -.925), (.19, .09, .008), 'f2f2ee', 'paint', 0, rotm(.25)); m.tube([(-.11, .80, -.55), (-.11, .84, -.82), (.11, .84, -.82), (.11, .80, -.55)], .012, 5, 'b9bcbe', 'chrome'); [ell(m, (s * .125, .80, .462), (.035, .022, .02), 'e08a1a', 'light', 1, None, 6, 5) for s in (-1, 1)]; return m

# ================================================================== animals, from a skeleton of thick lines
def skin(nodes, links, lv=2):
    me = bpy.data.meshes.new('a'); me.from_pydata([n[0] for n in nodes], links, []); o = bpy.data.objects.new('a', me); bpy.context.scene.collection.objects.link(o); s = o.modifiers.new('s', 'SKIN'); s.use_smooth_shade = True
    for i, n in enumerate(nodes): v = me.skin_vertices[0].data[i]; v.radius = n[1] if np.ndim(n[1]) else (n[1], n[1]); v.use_root = i == 0
    sb = o.modifiers.new('b', 'SUBSURF'); sb.levels = lv; ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); r = ev.to_mesh(); N = V([n.vector[:] for n in r.corner_normals]); out = [(V([r.vertices[i].co[:] for i in p.vertices]), N[list(p.loop_indices)]) for p in r.polygons]; ev.to_mesh_clear(); bpy.data.objects.remove(o); return out
V3 = np.array
def cow():
    m = M(); n = [((0, 1.02, -.62), (.24, .25)), ((0, 1.00, -.15), (.27, .30)), ((0, 1.04, .35), (.25, .28)), ((0, 1.20, .52), (.15, .17)), ((0, 1.22, .74), (.13, .17)), ((0, 1.38, .98), (.11, .12)), ((0, 1.36, 1.12), (.11, .11)), ((0, 1.20, 1.30), (.065, .06)), ((0, 1.14, 1.37), (.065, .05))]; l = [(0, 1), (1, 2), (2, 3), (2, 4), (4, 5), (5, 6), (6, 7), (7, 8)]
    for s in (-1, 1):
        for z, h in ((-.62, 0), (.36, 2)): b = len(n); n += [((s * .17, .72, z), (.10, .12)), ((s * .17, .42, z - .03), (.055, .06)), ((s * .17, .12, z), (.04, .045)), ((s * .17, .03, z + .02), (.055, .06))]; l += [(h, b), (b, b + 1), (b + 1, b + 2), (b + 2, b + 3)]
    for p, N in skin(n, l): y, z = p[:, 1].mean(), p[:, 2].mean(); c = V3([1., 1, 1]) * (1 - .30 * max(0, .75 - y) * 1.5) if y > .08 else hx('3a322b'); c = hx('5a5048') if z > 1.33 else c; m.face(p, c, 'cloth', int(y > .08 and z <= 1.33), N)
    for s in (-1, 1): m.tube([(s * .07, 1.46, 1.00), (s * .16, 1.58, .98), (s * .16, 1.74, 1.03), (s * .11, 1.82, 1.06)], [.028, .024, .015, .004], 6, '6b5d4c'); m.grid([[(s * (.10 + .22 * t), 1.40 - .05 * t + w * .05 * math.sin(PI * min(1, t + .15)), 1.0 - .03 * t) for w in (-1, 0, 1)] for t in (0, .33, .66, 1)], 'd8c8b4', 'cloth', 1, True); ell(m, (s * .10, 1.34, 1.14), (.018, .022, .025), '0d0a08', 'chrome', 0, None, 6, 5)
    m.tube([(0, 1.18, -.84), (0, .95, -.95), (.02, .55, -.93), (.02, .40, -.92)], [.03, .018, .014, .035], 5, 'ffffff', 'cloth', 1); return m
def dog():
    m = M(); n = [((0, .46, -.22), (.075, .085)), ((0, .46, .08), (.085, .105)), ((0, .54, .24), (.06, .07)), ((0, .64, .34), (.06, .065)), ((0, .61, .47), (.03, .03))]; l = [(0, 1), (1, 2), (2, 3), (3, 4)]
    for s in (-1, 1):
        for z, h in ((-.22, 0), (.12, 1)): b = len(n); n += [((s * .06, .30, z), (.035, .045)), ((s * .06, .15, z - .03), (.02, .022)), ((s * .06, .02, z + .01), (.024, .03))]; l += [(h, b), (b, b + 1), (b + 1, b + 2)]
    for p, N in skin(n, l, 1): y = p[:, 1].mean(); m.face(p, hx('b98d5c') if y > .12 else hx('e0d2bc'), 'paint', 0, N)
    [m.grid([[(s * .04 + s * .012 * w, .69 + .09 * t, .32 - .01 * t) for w in (-1 + t, 1 - t)] for t in (0, .98)], '7a5636', 'paint', 0, True) for s in (-1, 1)]; m.tube([(0, .50, -.30), (0, .62, -.42), (0, .72, -.38)], [.018, .016, .008], 5, 'b98d5c'); ell(m, (0, .615, .505), (.015, .012, .012), '111111', 'chrome', 0, None, 6, 5); return m

def build(piece, K):
    for a, seed, H, tr, sp, kind, n, size, r0, kw in (('tree_neem', 3, 8.5, 2.6, .85, 'neem', 120, 1.75, .20, {}), ('tree_peepal', 8, 11, 2.6, 1.0, 'peepal', 150, 1.9, .34, dict(forks=(4, 5))), ('tree_gulmohar', 5, 7, 2.3, 1.15, 'gulmohar', 110, 1.7, .18, {}), ('tree_small', 6, 4.2, 1.3, .8, 'round', 54, 1.15, .07, dict(levels=3, forks=(2, 3)))):
        piece(a, [grow(seed, H, tr, sp, kind, int(n * 1.45), size * .86, r0, 1, **kw), grow(seed, H, tr, sp, kind, n // 4, size * 1.75, r0, 1, lod=1, **kw)], ground=0, ao=12)
    piece('tree_ashoka', [mast(1, 9, 64, .95), mast(1, 9, 18, .95)], ao=0); piece('palm', [palm(17), palm(9)], ao=0); piece('shrub', [bush('round', 13, .75, 1.0, 1), bush('round', 5, .75, 1.3, 1)]); piece('flowers', [bush('shrub', 13, .75, .95, 2), bush('shrub', 5, .75, 1.2, 2)]); piece('tufts', [weeds(5, .26), weeds(2, .32)]); piece('weeds', [weeds(7, .62), weeds(3, .7)])
    for k, f in (('car', car), ('auto', auto)): r, w, at = WH[k]; piece(k, [with_wheels(f(0), r, w, at), with_wheels(f(1), r, w, at, n=9, spokes=0)], reach=.6); piece(k + '_body', f(0), reach=.6, hero=1); piece(k + '_wheel', wheel(r, w, n=28), ground=0, ao=0, hero=1)
    piece('bike', bike(), reach=.4); piece('scooter', scooter(), reach=.4); piece('cow', cow(), reach=.5); piece('dog', dog(), reach=.3)
