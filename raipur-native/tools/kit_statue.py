"""Budha Talab: the seated Swami Vivekananda in robe and turban, 37 ft (told by Chhattisgarh's tourism pages), hands in the lap, eyes of bronze.
Body from MakeHuman (CC0) in a sitting pose, robe and turban are our own drawing; it is a general figure and not a copy of the sculptor's face."""
import math, bpy, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mk import M
PI = math.pi; BRONZE, DARK, LIGHT = '7d5730', '61431f', '906837'; TALL = 11.28
def smooth2(H, k):
    for _ in range(k): P = np.pad(H, 1, mode='edge'); H = H * .4 + (P[:-2, 1:-1] + P[2:, 1:-1] + P[1:-1, :-2] + P[1:-1, 2:]) * .15
    return H
def figure(src, want, n, seg):
    import people as P
    A = np.array; B = P.Base(src.parent / 'anny/x/anny/data/mpfb2' if (src.parent / 'anny').exists() else src / 'mpfb2')
    c = dict(name='statue', sex='male', age={'young': .8, 'old': .2}, fat=.28, mus=.15, tall=0, seed=4, hair='short', collar=0, shoes='000000', wear=dict(shirt=(1.85, .78, .017, 'cloth', 1, dict(collar=True)), legs=(.05, .09, 'plain', 2)), extra=P.MEN)
    o, parts = P.dress(B, c); J = o.J; hip = .13; ax, tx = J['thigh_l'][0], J['foot_l'][1]
    p = {'at': (0, hip - J['thigh_l'][1], -J['pelvis'][2]), 'pelvis': (-.03, 0, 0), 'spine': (-.02, 0, 0), 'head': (.07, 0, 0)}
    for s, g in (('_l', 1), ('_r', -1)): p['foot' + s] = (-g * .17, .085 if g > 0 else .13, .29 if g > 0 else .25, .9, 0, -g * 1.2); p['knee' + s] = (g * 1.0, .18, .55); p['hand' + s] = (g * .075, .255 if g > 0 else .285, .215); p['elbow' + s] = (g * 1.0, -.55, -.35); p['palm' + s] = 1.5
    R = P.pose(J, p); q = []                                                    # the same skinning as in the game
    for part, v, nn, u, w, i in P.cook(parts, want):
        T = np.einsum('vb,bij->vij', w / np.maximum(w.sum(1, keepdims=True), 1e-6), R); q.append((part, np.einsum('vij,vj->vi', T[:, :, :3], v) + T[:, :, 3], np.einsum('vij,vj->vi', T[:, :, :3], nn), w, i))
    m = M(); vs, fs = [], []; legs = [P.IX[b + s] for b in ('thigh', 'calf', 'foot', 'ball') for s in ('_l', '_r')]; hands = [P.IX['hand' + s] for s in ('_l', '_r')]
    for part, v, nn, w, i in q:
        lw = w[:, legs].sum(1); b = len(vs); vs += [Vector(x) for x in v]; fs += [[int(a) + b for a in t] for t in i if lw[t].max() > .3]
        for t in i:
            if lw[t].min() > .55 or part.lay == 'hair': continue
            k = nn[t[[0, 2, 1]]]; m.face(v[t[[0, 2, 1]]], LIGHT if part.lay == 'skin' else BRONZE, 'chrome', 0, k / np.maximum(np.linalg.norm(k, axis=1, keepdims=True), 1e-6))
    T = BVHTree.FromPolygons(vs, fs); all_ = A([v[:] for v in vs]); W, D0, D1 = .62, -.30, .52                       # robe over the crossed legs: a cloth laid over them from above
    X, Z = np.linspace(-W, W, n * 2 + 1), np.linspace(D0, D1, int(n * 1.4)); H = np.zeros((len(Z), len(X)))
    for a, z in enumerate(Z):
        for b, x in enumerate(X): h = T.ray_cast(Vector((x, 1.2, z)), Vector((0, -1, 0))); H[a, b] = h[0].y if h[0] else 0
    xx, zz = np.meshgrid(X, Z); r = (np.abs(xx / .56) ** 2.6 + np.abs((zz - .07) / .40) ** 2.6) ** (1 / 2.6); H = np.minimum(H, .205 * np.clip(1.05 - r ** 3, 0, 1) ** .6); H = np.maximum(smooth2(H, n // 9), smooth2(H, 2) * .96); th = np.arctan2(xx, zz + .1)
    H = H + .012 + .010 * np.sin(th * 13 + 3 * r) * np.clip(r - .25, 0, .6) * 1.6 + .006 * np.sin(xx * 46 + 9 * zz) * np.clip(1 - r, 0, 1); nr, na = n // 2, n * 3; G = np.zeros((nr + 1, na + 1, 3))   # cut round, so that the hem is clean
    for a in range(nr + 1):
        for b in range(na + 1):
            f = 2 * PI * b / na; e = 1 / (abs(math.sin(f)) ** 2.6 + abs(math.cos(f)) ** 2.6) ** (1 / 2.6); k = (a / nr) ** .8 * e * (1.03 + .012 * math.sin(f * 17) * (a / nr) ** 3); x, z = math.sin(f) * .475 * k, .085 + math.cos(f) * .345 * k; u, v = np.clip((x + W) / (2 * W) * (len(X) - 1), 0, len(X) - 1.001), np.clip((z - D0) / (D1 - D0) * (len(Z) - 1), 0, len(Z) - 1.001); iu, iv = int(u), int(v); fu, fv = u - iu, v - iv
            G[a, b] = x, 0 if a == nr else max(.02, (H[iv, iu] * (1 - fu) + H[iv, iu + 1] * fu) * (1 - fv) + (H[iv + 1, iu] * (1 - fu) + H[iv + 1, iu + 1] * fu) * fv), z
    m.grid(G[1:], BRONZE, 'chrome', 0)
    m.box((0, .07, .07), (.3, .1, .2), BRONZE, 'chrome', skip='b')
    hd = np.concatenate([v[w[:, P.IX['head']] > .9] for part, v, nn, w, i in q if part.lay == 'skin' and not getattr(part, 'eye', 0)]); top = hd[:, 1].max(); base = top - .088; up = hd[np.abs(hd[:, 1] - base) < .014]; cx, cz = 0., (up[:, 2].min() + up[:, 2].max()) / 2; rx, rz = np.ptp(up[:, 0]) / 2, np.ptp(up[:, 2]) / 2
    rows = []                                                                    # turban: a full round cap with wound bands that cross over the forehead
    for a in range(seg // 2 + 1):
        t = a / (seg // 2); row = []; gr = 1 - (1 - min(1, t * 2.6)) ** 2; end = 1 if t < .5 else max(0, 1 - ((t - .5) / .5) ** 2.6)
        for b in range(seg + 1):
            f = 2 * PI * b / seg; fr = math.cos(f); wound = .006 * abs(math.sin(PI * (t * 4.5 + .6 * math.sin(f) * (1 - t)))) * gr; y = base + .012 * fr - .014 * max(0, -fr) + t ** .8 * (top + .052 - base - .012 * fr)
            row.append((math.sin(f) * (rx - .004 + .021 * gr + wound) * end, y, cz + fr * (rz - .002 + .020 * gr + wound) * end))
        rows.append(row)
    m.grid(np.array(rows)[::-1], BRONZE, 'chrome', 0, True)
    neck = J['neck_01'] + A([0, p['at'][1], p['at'][2]])                         # end of the cloth on the left shoulder, sash round the waist
    bod = BVHTree.FromPolygons([Vector(x) for part, v, nn, w, i in q for x in v], [[int(a) + o_ for a in t] for (part, v, nn, w, i), o_ in zip(q, np.cumsum([0] + [len(e[1]) for e in q])) for t in i])
    def skin_(x, y, out, back=1): h = bod.ray_cast(Vector((x, y, back * 1.)), Vector((0, 0, -back))); return (h[0].z if h[0] else 0) + back * out
    f0 = [(x, y, skin_(x, y, .006)) for x, y in zip(np.linspace(.050, -.115, 14), np.linspace(neck[1] - .030, .36, 14))]; m.tube(f0, .0055, 6, BRONZE, 'chrome'); f1 = [(x, y, skin_(x, y, .006)) for x, y in zip(np.linspace(-.050, .010, 6), np.linspace(neck[1] - .030, neck[1] - .105, 6))]; m.tube(f1, .0055, 6, BRONZE, 'chrome')
    L = [(rx * .80, base + .04, cz - .075), (rx * .92, top - .16, cz - .095), (rx * .95, neck[1] + .02, cz - .09)] + [(x, y, skin_(x, y, .010, -1)) for x, y in ((.085, neck[1] - .07), (.10, neck[1] - .17), (.11, neck[1] - .27))]
    m.grid([[(x + u * .034, y, z + .005 * math.sin(u * 7 + i * .4)) for u in np.linspace(1, -1, 7)] for i, (x, y, z) in enumerate(L)], BRONZE, 'chrome', 0, True)
    wa = np.concatenate([v[(np.abs(v[:, 1] - .315) < .03) & (np.abs(v[:, 0]) < .2) & (w[:, hands].sum(1) < .05) & (w[:, [P.IX[b + s] for b in ('lowerarm', 'upperarm') for s in ('_l', '_r')]].sum(1) < .1)] for part, v, nn, w, i in q if part.lay != 'skin'])
    if len(wa) > 8:
        a, b_, z = np.abs(wa[:, 0]).max() + .006, np.ptp(wa[:, 2]) / 2 + .006, (wa[:, 2].min() + wa[:, 2].max()) / 2
        for y, r_ in ((.302, .016), (.326, .017), (.349, .015)): m.tube([(math.sin(f) * a, y + .008 * math.sin(f * 2), z + math.cos(f) * b_) for f in np.linspace(0, 2 * PI, seg + 1)], r_, 6 if seg < 30 else 8, DARK, 'chrome', caps=False)
    k = TALL / max(f[0][:, 1].max() for f in m.f); o = M(); o.add(m, (0, 0, 0), None, k); print('statue', o.tris(), 'triangles, size', np.round(np.ptp(np.concatenate([f[0] for f in o.f]), axis=0), 2)); return o
def gate(far=False):
    """the gate of the causeway: two round-cornered pillars, a flat beam with a saffron band, a small lotus on top"""
    m = M()
    for s in (-1, 1):
        m.box((s * 3.4, .35, 0), (1.5, .7, 1.5), 'b9a890', 'stone', bev=.03); m.box((s * 3.4, 2.6, 0), (1.05, 3.9, 1.05), 'e2d2b4', 'stone', bev=.05); m.box((s * 3.4, 4.62, 0), (1.35, .22, 1.35), 'c9783f', 'stone', bev=.03)
        if not far:
            for z in (-1, 1): m.box((s * 3.4, 2.5, z * .54), (.6, 2.7, .03), 'c9783f', 'stone'); m.box((s * 3.4, 2.5, z * .56), (.42, 2.45, .03), 'efe3c8', 'stone')
    m.box((0, 5.05, 0), (8.6, .66, .9), 'e2d2b4', 'stone', bev=.04); m.box((0, 5.46, 0), (9.0, .16, 1.15), 'c9783f', 'stone', bev=.02)
    for k in range(7 if not far else 0): a = (k - 3) * .36; m.grid([[(math.sin(a) * r + u * w * math.cos(a), 5.54 + math.cos(a) * r - u * w * math.sin(a), .10 * (1 - t) * (1 - u * u)) for u in (-1, 0, 1)] for t, r, w in ((0, .05, .05), (.3, .4, .17), (.65, .75, .14), (1, 1.05, .01))], 'f0dcc0', 'stone', 0, True)
    return m
def build(piece, K, src): piece('vivek', [figure(src, 15000, 44, 48), figure(src, 2600, 16, 20)], soft=.7, reach=2.2); piece('gate_talab', [gate(), gate(True)])
if __name__ == '__main__':                                                        # python kit_statue.py <poly haven folder> <picture>
    import sys, bpy; from pathlib import Path
    m = figure(Path(sys.argv[1]), *((15000, 44, 48) if len(sys.argv) < 4 else (2600, 16, 20))); bpy.ops.wm.read_factory_settings(use_empty=True); V, F = [], []
    for f in m.f: b = len(V); V += [(x, -z, y) for x, y, z in f[0]]; F.append(tuple(range(b, b + len(f[0]))))
    me = bpy.data.meshes.new('s'); me.from_pydata(V, [], F); [setattr(p, 'use_smooth', True) for p in me.polygons]; me.normals_split_custom_set([(n[0], -n[2], n[1]) for f in m.f for n in f[1]]); sc = bpy.context.scene; ob = bpy.data.objects.new('s', me); sc.collection.objects.link(ob)
    mt = bpy.data.materials.new('b'); mt.use_nodes = True; bs = mt.node_tree.nodes['Principled BSDF']; bs.inputs['Base Color'].default_value = (.25, .13, .05, 1); bs.inputs['Roughness'].default_value = .5; bs.inputs['Metallic'].default_value = .2; me.materials.append(mt)
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.7, .8, 1, 1); l = bpy.data.lights.new('l', 'SUN'); l.energy = 3.5; lo = bpy.data.objects.new('l', l); lo.rotation_euler = (.9, .2, -.6); sc.collection.objects.link(lo)
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 24; sc.render.resolution_x, sc.render.resolution_y = 700, 700; cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co
    for i, (x, y, z, ty) in enumerate(((0, -27, 5, 5.4), (17, -20, 2, 5.4), (4, -9, 8, 9), (-16, 20, 9, 5))): co.location = (x, y, z); co.rotation_euler = (Vector((0, 0, ty)) - co.location).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = f'{sys.argv[2]}{i}.png'; bpy.ops.render.render(write_still=True)
