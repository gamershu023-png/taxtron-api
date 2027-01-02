#!/usr/bin/env python3
"""Draws the foliage atlas: real leaf shapes on twigs, rendered flat with Blender. python leaves.py"""
import bpy, math, random, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt
OUT = Path(__file__).resolve().parent.parent / 'game/data/tex'; PX = 512; V3 = np.array
def leaf(c, d, l, w, shape, col, tilt, rnd):
    """list of (points, colour) halves of one leaf from c along d (2-D), with a midrib and a soft fold"""
    d = V3(d) / np.linalg.norm(d); s = V3([d[1], -d[0]]); n = 9; out = []
    def prof(t):
        if shape == 'heart': return (math.sin(math.pi * min(1, t * 1.25)) ** .55 * (1 - t) ** .55 * 1.5 if t < .8 else .55 * (1 - t) ** 1.0 * 1.2)
        if shape == 'lance': return math.sin(math.pi * t ** .75) ** .9 * (1 + .10 * math.sin(t * 46))
        if shape == 'wavy': return math.sin(math.pi * t ** .7) ** .7 * (1 + .09 * math.sin(t * 22 + rnd))
        return math.sin(math.pi * t ** .85) ** .8
    bend = (rnd % 1 - .5) * .5
    for side in (1, -1):
        for i in range(n):
            t0, t1 = i / n, (i + 1) / n; mid = lambda t: c + d * l * t + s * bend * l * t * t; k = .80 + .22 * tilt * side + .12 * (rnd % .7)
            q = [mid(t0), mid(t1), mid(t1) + s * side * w / 2 * prof(t1), mid(t0) + s * side * w / 2 * prof(t0)]; out.append((q, V3(col) * (k + .10 * math.sin(i * 2.9)), (s * side * .45 + d * .1)))
    out.append(([c, c + d * l * .96 + s * bend * l * .92, c + d * l * .96 + s * bend * l * .92 + s * w * .02, c + s * w * .05], V3(col) * 1.35, V3([0, 0])))
    return out
def stem(a, b, w, col=(.20, .15, .07)): a, b = V3(a), V3(b); d = b - a; s = V3([d[1], -d[0]]) / (np.linalg.norm(d) or 1) * w; return [([a - s, b - s * .5, b + s * .5, a + s], V3(col), V3([0, 0]))]
def tile(kind):
    R = random.Random(kind); F = []; lay = []
    def add(f, z): lay.append((z, f))
    G = {'neem': (.17, .27, .055), 'peepal': (.15, .29, .06), 'ashoka': (.10, .215, .045), 'gulmohar': (.19, .30, .06), 'round': (.14, .25, .06), 'shrub': (.16, .27, .07)}
    def vary(c, a=.25): k = R.uniform(1 - a, 1 + a); return V3([c[0] * k * R.uniform(.9, 1.25), c[1] * k, c[2] * k * R.uniform(.8, 1.2)])
    if kind in ('neem', 'gulmohar'):
        for b in range(52 if kind == 'neem' else 46): # compound leaves out of the twig
            a = R.uniform(-2.2, 2.2); o = V3([R.uniform(-.5, .5), R.uniform(-.6, .5)]); L = R.uniform(.34, .5); d = V3([math.sin(a), math.cos(a)]); n = 9 if kind == 'neem' else 15; z = R.random(); curve = R.uniform(-.5, .5); c0 = vary(G[kind]); p = o
            for i in range(n):
                t = i / n; dd = V3([math.sin(a + curve * t), math.cos(a + curve * t)]); q = p + dd * L / n; add(stem(p, q, .005), z); s = V3([dd[1], -dd[0]])
                for sd in (-1, 1):
                    ld = dd * .55 + s * sd; l = (.125 if kind == 'neem' else .07) * (1 - .35 * abs(t - .5)); add(leaf(q, ld, l, l * (.30 if kind == 'neem' else .30), 'lance' if kind == 'neem' else 'oval', c0 * R.uniform(.85, 1.15), R.uniform(-1, 1), R.uniform(0, 9)), z + .001 * i)
                p = q
        if kind == 'gulmohar':
            for _ in range(22):
                c = V3([R.uniform(-.55, .55), R.uniform(-.2, .75)]); z = 1.2 + R.random()
                for k in range(5): a = k * 1.257 + R.random(); add(leaf(c, (math.sin(a), math.cos(a)), R.uniform(.07, .1), .06, 'oval', V3([.62, .07, .02]) * R.uniform(.7, 1.15), R.uniform(-1, 1), R.uniform(0, 9)), z)
    elif kind in ('peepal', 'round', 'shrub'):
        n, l, w, sh = {'peepal': (150, .22, .17, 'heart'), 'round': (300, .14, .075, 'oval'), 'shrub': (300, .12, .07, 'oval')}[kind]
        for _ in range(9): a = R.uniform(-1.7, 1.7); add(stem((0, -.7), (math.sin(a) * .8, math.cos(a) * .75), .011), -1)
        for _ in range(n): r = R.random() ** .55 * .72; a = R.uniform(0, 6.283); c = V3([math.sin(a) * r, math.cos(a) * r]); d = V3([math.sin(a), math.cos(a) * .6 - (.75 if kind == 'peepal' else -.1)]) + V3([R.gauss(0, .5), R.gauss(0, .5)]); k = R.uniform(.75, 1.25); add(leaf(c, d, l * k, w * k, sh, vary(G[kind]), R.uniform(-1, 1), R.uniform(0, 9)), R.random())
        if kind == 'shrub':
            for _ in range(46): c = V3([R.uniform(-.7, .7), R.uniform(-.6, .8)]); z = 1.1 + R.random(); hue = V3([.62, .05, .27]); [add(leaf(c, (math.sin(k * 2.09 + R.random()), math.cos(k * 2.09 + R.random())), .09, .09, 'heart', hue * R.uniform(.75, 1.2), R.uniform(-1, 1), R.uniform(0, 9)), z) for k in range(3)]
    elif kind == 'ashoka':
        for _ in range(9): x = R.uniform(-.6, .6); add(stem((x * .4, .9), (x, -.5), .01), -1)
        for _ in range(240): c = V3([R.uniform(-.75, .75), R.uniform(-.4, .95)]); add(leaf(c, (R.gauss(0, .28) + c[0] * .3, -1), R.uniform(.3, .46), .06, 'wavy', vary(G[kind]), R.uniform(-1, 1), R.uniform(0, 9)), R.random())
    elif kind == 'palm':
        add(stem((0, -1), (0, .95), .022, (.33, .33, .10)), 5)
        for i in range(46): t = i / 46; [add(leaf((0, -.9 + 1.75 * t), (sd, .62 + .5 * t), .95 * math.sin(math.pi * (.14 + .8 * t)) ** .7, .045, 'lance', vary((.19, .29, .06), .2), R.uniform(-1, 1), R.uniform(0, 9)), R.random()) for sd in (-1, 1)]
    elif kind == 'grass':
        for _ in range(260): x = R.gauss(0, .36); h = R.uniform(.5, 1.75) * (1 - abs(x) * .6); add(leaf((x, -1.0), (R.gauss(0, .32) + x * .5, 1), h, .045, 'lance', V3([.40, .33, .13]) * R.uniform(.6, 1.15) if R.random() < .55 else vary((.20, .27, .07)), R.uniform(-1, 1), R.uniform(0, 9)), R.random())
    lay.sort(key=lambda e: e[0]); vs, fs, cs, ns = [], [], [], []
    for z, (_, f) in enumerate(lay):
        for q, c, n in f:
            b = len(vs); dz = z / len(lay); vs += [(p[0], p[1], dz) for p in q]; fs.append((b, b + 1, b + 2, b + 3)); shade = .45 + .55 * dz; cs += [(*np.clip(c * shade, 0, 1), 1)] * 4; ns += [(n[0] * .5 + .5, n[1] * .5 + .5, 1, 1)] * 4
    return vs, fs, cs, ns
def render(data, which):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; vs, fs, cs, ns = data; me = bpy.data.meshes.new('m'); me.from_pydata(vs, [], fs); at = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', np.array(cs if which == 0 else ns, np.float32).ravel())
    o = bpy.data.objects.new('m', me); sc.collection.objects.link(o); mt = bpy.data.materials.new('x'); mt.use_nodes = True; nt = mt.node_tree; nt.nodes.clear(); a = nt.nodes.new('ShaderNodeAttribute'); a.attribute_name = 'c'; e = nt.nodes.new('ShaderNodeEmission'); u = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(a.outputs['Color'], e.inputs['Color']); nt.links.new(e.outputs[0], u.inputs[0]); me.materials.append(mt)
    cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; cam.ortho_scale = 2; co = bpy.data.objects.new('c', cam); co.location = (0, 0, 5); sc.collection.objects.link(co); sc.camera = co
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 24; sc.cycles.use_denoising = False; sc.render.film_transparent = True; sc.render.resolution_x = sc.render.resolution_y = PX; sc.view_settings.view_transform = 'Raw' if which else 'Standard'; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.filepath = '/tmp/leaf.png'; bpy.ops.render.render(write_still=True); return np.asarray(Image.open('/tmp/leaf.png').convert('RGBA'), np.float32) / 255
def bleed(a): # colour runs on under the cut-out, so that small mip levels don't go dark
    m = a[..., 3] > .5; i = distance_transform_edt(~m, return_distances=False, return_indices=True); a[..., :3] = a[i[0], i[1], :3]; return a
KINDS = ['neem', 'peepal', 'ashoka', 'gulmohar', 'round', 'shrub', 'palm', 'grass']
if __name__ == '__main__':
    A, N = np.zeros((2 * PX, 4 * PX, 4), np.float32), np.zeros((2 * PX, 4 * PX, 4), np.float32)
    for i, k in enumerate(KINDS): d = tile(k); y, x = i // 4 * PX, i % 4 * PX; A[y:y + PX, x:x + PX] = bleed(render(d, 0)); N[y:y + PX, x:x + PX] = bleed(render(d, 1))
    N[..., 2] = 1; Image.fromarray((A * 255).astype('u1')).save(OUT / 'leaf.png', optimize=True); Image.fromarray((N[..., :3] * 255).astype('u1')).save(OUT / 'leaf_n.webp', quality=90)
    bg = Image.new('RGB', (4 * PX, 2 * PX), '#8fa9c4'); im = Image.fromarray((A * 255).astype('u1')); bg.paste(im, (0, 0), im); bg.save('/home/user/w/t.jpg')
