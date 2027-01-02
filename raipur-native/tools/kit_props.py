"""Scanned props from Poly Haven (CC0), made light enough for phones. Their textures go to data/kit/<name>.webp."""
import glob, io, math
from pathlib import Path
import bpy, numpy as np
from PIL import Image
from mk import M, hx, rotm
OUT = Path(__file__).resolve().parent.parent / 'game/data/kit'
def load(src, name, tris, part=None, px=512, scale=1, rot=0, at=(0, 0, 0)):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=str(src / name / f'{name}.gltf')); obs = [o for o in bpy.context.scene.objects if o.type == 'MESH' and (part is None or o.name == part)]
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active = obs[0]
    if len(obs) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active; n = sum(len(p.vertices) - 2 for p in o.data.polygons)
    if n > tris: d = o.modifiers.new('d', 'DECIMATE'); d.ratio = tris / n
    ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = ev.to_mesh(); me.calc_loop_triangles(); W = np.array(o.matrix_world); uv = me.uv_layers.active.data; N = me.corner_normals; mats = [s.material.name for s in o.material_slots]; cols = max(1, len(mats))
    V, NN, U, I, seen = [], [], [], [], {}
    for t in me.loop_triangles:
        q = []
        for li, vi in zip(t.loops, t.vertices):
            c = W @ np.array([*me.vertices[vi].co, 1]); nr = W[:3, :3] @ np.array(N[li].vector); nr /= np.linalg.norm(nr) or 1; u = uv[li].uv; k = (vi, round(u[0], 4), round(u[1], 4), *np.round(nr, 1), t.material_index)
            if k not in seen: seen[k] = len(V); V.append((c[0], c[2], -c[1])); NN.append((nr[0], nr[2], -nr[1])); U.append(((u[0] % 1.0001 + t.material_index) / cols, 1 - u[1]))
            q.append(seen[k])
        I.append((q[0], q[2], q[1]))
    V, NN = np.array(V) * scale, np.array(NN); R = rotm(0, rot); V = V @ R.T; NN = NN @ R.T; V[:, 1] -= V[:, 1].min(); V += np.array(at); im = Image.new('RGB', (px * cols, px))
    for i, mt in enumerate(mats):
        f = [p for p in glob.glob(str(src / name / 'textures' / '*_diff_*')) if Path(p).name.startswith(mt)] or glob.glob(str(src / name / 'textures' / '*_diff_*')); im.paste(Image.open(f[0]).convert('RGB').resize((px, px), Image.LANCZOS), (i * px, 0))
    im.save(OUT / f'{name}.webp', quality=88); ev.to_mesh_clear(); y = V[:, 1]; a = np.clip(.55 + .45 * (y - y.min()) / max(1e-3, (y.max() - y.min()) * .5), 0, 1); return dict(v=V, n=NN, uv=np.array(U), e=np.zeros((len(V), 2)), c=np.c_[np.ones((len(V), 3)), a], i=np.array(I))
def many(a, places):
    """several copies of one prop in one piece: (x, y, z, turn, scale)"""
    out = {k: [] for k in a}; b = 0
    for x, y, z, t, s in places: R = rotm(0, t); out['v'].append(a['v'] * s @ R.T + np.array([x, y, z])); out['n'].append(a['n'] @ R.T); out['i'].append(a['i'] + b); b += len(a['v']); [out[k].append(a[k]) for k in ('uv', 'e', 'c')]
    return {k: np.concatenate(v) for k, v in out.items()}
def build(piece, K, src):
    OUT.mkdir(parents=True, exist_ok=True)
    a = load(src, 'exterior_aircon_unit', 420, 'exterior_aircon_unit'); d = a['v']; w = np.ptp(d, 0); s = .82 / w[0]; a['v'] = (d - [d[:, 0].mean(), 0, d[:, 2].min()]) * s + [0, .02, .06]; m = M(); [m.box((x, 0, .2), (.03, .03, .42), '8a8d90', 'rust') for x in (-.28, .28)]; far = M(); far.box((0, .3, .2), (.8, .55, .28), 'dcdcd6', 'paint'); piece('ac', [{'exterior_aircon_unit': a, 'g': m}, far], True)
    c = load(src, 'plastic_monobloc_chair_01', 700); piece('chairs', {'plastic_monobloc_chair_01': many(c, [(-.35, 0, 0, .3, 1), (.35, 0, .1, -.4, 1), (.0, 0, -.55, 2.9, 1), (.0, .09, -.55, 2.9, 1)])}, ao=0)
    c = load(src, 'plastic_crate_02', 420); h = np.ptp(c['v'][:, 1]); s = .28 / h; piece('crates', {'plastic_crate_02': many(c, [(0, i * .27, 0, .05 * i, s) for i in range(3)] + [(.52, i * .27, .03, .1, s) for i in range(2)])}, ao=0)
    c = load(src, 'small_lpg_tank', 500); h = np.ptp(c['v'][:, 1]); piece('lpg', {'small_lpg_tank': many(c, [(0, 0, 0, 0, .62 / h), (.38, 0, .05, 1, .62 / h)])}, ao=0)
    c = load(src, 'cardboard_box_01', 260); h = np.ptp(c['v'][:, 1]); s = .36 / h; piece('cartons', {'cardboard_box_01': many(c, [(0, 0, 0, .1, s), (.55, 0, .04, -.2, s), (.1, .36, 0, .4, s * .9)])}, ao=0)
    piece('board', {'standing_chalkboard_01': load(src, 'standing_chalkboard_01', 300)}, ao=0)
    K['bust'] = dict(lods=[{'g': bust(src)}], wall=False, ground=0)

def bust(src):
    """the chowk's bust: an elderly man with round glasses, moustache and a shawl, in bronze on a stone block. Body from MakeHuman (CC0), not a likeness of a photo"""
    import people as P
    B = P.Base(src.parent / 'anny/x/anny/data/mpfb2' if (src.parent / 'anny').exists() else src / 'mpfb2')
    c = dict(name='bust', sex='male', age={'young': .45, 'old': .55}, fat=.15, mus=-.1, tall=0, seed=9, hair='short', glasses=1, collar=1, shoes='000000', wear=dict(shirt=(1.6, .5, .022, 'cloth', 1), legs=(.05, .09, 'plain', 2), gamcha=1), extra=P.MEN)
    o, parts = P.dress(B, c); cut = o.J['spine_03'][1] - .02; m = M(); S = 1.55; Y = .95
    for p, v, n, u, w, i in P.cook(parts, 9500):
        arm = w[:, [P.IX[b + s] for b in ('lowerarm', 'hand') for s in ('_l', '_r')]].sum(1)
        for t in i:
            q = v[t[[0, 2, 1]]]; k = n[t[[0, 2, 1]]]
            if q[:, 1].max() < cut or arm[t].max() > .2 or np.abs(q[:, 0]).max() > .27: continue
            q = q.copy(); q[:, 1] = np.maximum(q[:, 1], cut); m.face((q - [0, cut, o.J['spine_03'][2]]) * S + [0, Y, 0], {'hair': '5f4020'}.get(p.lay, '8f6434'), 'chrome', 0, k)
    e = np.concatenate([p.v for p in parts if getattr(p, 'eye', 0)]); ey = e[:, 1].mean(); z = e[:, 2].max()
    for s in (-1, 1): m.tube([(np.array((s * x, ey - .0605 - d, z + zz)) - [0, cut, o.J['spine_03'][2]]) * S + [0, Y, 0] for x, d, zz in ((.002, 0, .030), (.014, .002, .027), (.027, .008, .016))], [.011, .012, .003], 7, '5f4020', 'chrome')
    m.box((0, Y * .5, 0), (.86, Y, .62), 'cbbfa9', 'stone', bev=.02); m.box((0, Y + .0, 0), (.80, .06, .56), '8f6434', 'chrome', bev=.02); m.box((0, .5, .315), (.60, .34, .012), '1d1b19', 'chrome'); return m
