"""The animals of the garden: smooth bodies from rounded bones (a distance field cut into triangles), fur, feathers and antlers on top.
Everything is our own drawing after the animals' known proportions. python beasts.py [--look name,...]
Writes game/data/beasts.bin and beasts.json. z = forward, feet on y = 0. Needs scikit-image (pip install scikit-image).
A point carries: colour and shade (4 bytes); uv = weight of shoulder or hip (minus = hind leg), weight of elbow or knee; uv2 = weight of wrist or hock, neck (+) or tail (-)."""
import math, sys, json, struct, random
from pathlib import Path
import numpy as np, bpy
from skimage.measure import marching_cubes
HERE = Path(__file__).parent; V = lambda *a: np.array(a, float)
hx = lambda s: np.array([int(s[i:i + 2], 16) for i in (0, 2, 4)]) / 255
step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
mix = lambda a, b, t: a + (b - a) * np.asarray(t)[..., None]

def cone(p, a, b, ra, rb, s=(1, 1, 1)):
    """distance to a bone from a (radius ra) to b (rb); s squeezes it: .7 in x makes it flat"""
    s = np.asarray(s, float); p, a, b = p / s, V(*a) / s, V(*b) / s; d = b - a; l = d @ d or 1e-9; h = np.clip(((p - a) @ d) / l, 0, 1); return (np.linalg.norm(p - a - h[..., None] * d, axis=-1) - (ra + (rb - ra) * h)) * s.min()
def smin(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
class Beast:
    def __init__(s, name, h, **k): s.name, s.h = name, h; s.bones, s.cuts, s.extra = [], [], []; s.__dict__.update(k)
    def bone(s, part, *pts, k=.05, f=(1, 1, 1)): # pts = (x, y, z, radius)...
        for a, b in zip(pts, pts[1:] if len(pts) > 1 else pts): s.bones.append((part, a[:3], b[:3], a[3], b[3], k, f))
        return s
    def cut(s, a, b, ra, rb, k=.01, f=(1, 1, 1)): s.cuts.append((a, b, ra, rb, k, f)); return s
    def field(s, p):
        q = p.copy(); q[..., 0] = np.abs(q[..., 0]); d = None
        for part, a, b, ra, rb, k, f in s.bones: e = cone(q, a, b, ra, rb, f); d = e if d is None else smin(d, e, k)
        for a, b, ra, rb, k, f in s.cuts: d = -smin(-d, cone(q, a, b, ra, rb, f), k)
        return d
    def part(s, p, names):
        q = p.copy(); q[..., 0] = np.abs(q[..., 0]); return np.min([cone(q, a, b, ra, rb, f) for part, a, b, ra, rb, k, f in s.bones if part in names] or [np.full(len(p), 9.)], axis=0)
    def skin(s, h):
        pts = np.array([b[1] for b in s.bones] + [b[2] for b in s.bones]); r = max(max(b[3], b[4]) for b in s.bones); lo, hi = pts.min(0) - .12, pts.max(0) + .12; lo[1] = min(lo[1], -.05); m = max(hi[0], .1) + r * .5; lo[0], hi[0] = -m, m
        # coarse first, then only the cells near the skin
        n = np.ceil((hi - lo) / h).astype(int) + 1; ax = [lo[i] + np.arange(n[i]) * h for i in range(3)]; G = np.stack(np.meshgrid(*ax, indexing='ij'), -1).reshape(-1, 3); c = np.empty(len(G))
        for i in range(0, len(G), 400000): c[i:i + 400000] = s.field(G[i:i + 400000])
        v, f, _, _ = marching_cubes(c.reshape(n), 0, spacing=(h, h, h)); v = v + lo; v[:, 1] = np.maximum(v[:, 1], 0); return v, f[:, ::-1]
    def grad(s, v, e=.004):
        g = np.stack([s.field(v + d) - s.field(v - d) for d in np.eye(3) * e], -1); return g / np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-9)

def thin(v, f, goal):
    me = bpy.data.meshes.new('m'); me.from_pydata(v.tolist(), [], f.tolist()); o = bpy.data.objects.new('m', me); bpy.context.collection.objects.link(o); d = o.modifiers.new('d', 'DECIMATE'); d.ratio = min(1, goal / len(f)); d.use_collapse_triangulate = True; d.use_symmetry = True; d.symmetry_axis = 'X'
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); a = np.empty(len(e.vertices) * 3); e.vertices.foreach_get('co', a); t = np.array([p.vertices[:] for p in e.polygons]); bpy.data.objects.remove(o); return a.reshape(-1, 3), t
class Part: # loose pieces: blades of fur, antlers, eyes, feathers
    def __init__(s): s.v, s.n, s.c, s.w, s.f = [], [], [], [], []; s.k = 0
    def add(s, v, n, c, w, f): s.v.append(v); s.n.append(n); s.c.append(np.broadcast_to(c, (len(v), 4))); s.w.append(w); s.f.append(np.asarray(f) + s.k); s.k += len(v)
def ball(c, r, n=7): # eyes, noses
    a, b = np.meshgrid(np.linspace(0, math.pi, n), np.linspace(0, 2 * math.pi, 2 * n), indexing='ij'); d = np.stack([np.sin(a) * np.cos(b), np.cos(a), np.sin(a) * np.sin(b)], -1).reshape(-1, 3); m = 2 * n; f = []
    for i in range(n - 1):
        for j in range(m - 1): p = i * m + j; f += [[p, p + m, p + 1], [p + 1, p + m, p + m + 1]]
    return V(*c) + d * np.asarray(r), d, np.array(f)
def rod(pts, rr, n=6):
    pts = np.array(pts, float); v, d_, f = [], [], []; up = V(.3, .2, .9)
    for i, p in enumerate(pts):
        d = pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]; d /= np.linalg.norm(d) or 1; a = np.cross(up, d); a /= np.linalg.norm(a) or 1; b = np.cross(d, a); t = np.linspace(0, 2 * math.pi, n, endpoint=False); o = np.outer(np.cos(t), a) + np.outer(np.sin(t), b); v.append(p + o * rr[i]); d_.append(o)
    for i in range(len(pts) - 1):
        for k in range(n): a, b = i * n + k, i * n + (k + 1) % n; f += [[a, a + n, b], [b, a + n, b + n]]
    return np.concatenate(v), np.concatenate(d_), np.array(f)
EYE, HORN, NOSE = .02, .06, .04   # the fourth number of a colour below .1 says: wet eye, horn, wet nose; else it is the shade
def weights(B, v):
    n = len(v); J = B.joints; x = np.abs(v[:, 0]); body = B.part(v, ('torso', 'head', 'neck')); fr, hi = B.part(v, ('front',)), B.part(v, ('hind',)); tl = B.part(v, ('tail',))
    W = np.zeros((n, 4))
    for sg, d, o, js in ((1, fr, hi, J['front']), (-1, hi, fr, J['hind'])):
        if d.min() > 5: continue
        on = step(-.02, .05, np.minimum(body, o) - d) if len(js) else 0; y0, y1, y2 = js[0][1], js[1][1], js[2][1]; L = max(.05, y0 - y1)
        w0 = np.maximum(on, step(y0 - L * .55, y0 - L * 1.05, v[:, 1]) * (d < body + .01)) * step(.02, .05, x) * step(y0 + L * .15, y0 - L * .55, v[:, 1]) * (d < np.minimum(o, tl) + .002); w1 = (w0 > 0) * step(y1 + L * .16, y1 - L * .16, v[:, 1]); l2 = max(.02, (y1 - y2) * .2); w2 = (w0 > 0) * step(y2 + l2, y2 - l2, v[:, 1])
        m = (d < o); W[m, 0] = (sg * w0)[m]; W[m, 1] = w1[m]; W[m, 2] = w2[m]
    a, b = V(*J['neck'][0]), V(*J['neck'][1]); d = b - a; t = ((v - a) @ d) / (d @ d); nk = B.part(v, ('neck', 'head')); ok = nk < np.minimum(np.minimum(fr, B.part(v, ('torso',)) + .03), hi); W[:, 3] = step(-.1, .9, t) * np.maximum(ok, t > .95) * (np.abs(W[:, 0]) < .05)
    if tl.min() < 5: z0, z1 = J['tail']; tt = (tl < body) & (tl < hi); W[tt, 3] = -step(z0, z1, v[:, 2])[tt]; W[tt, :3] = 0
    return W
def shade(B, v, n): # how open to the sky: a few steps outward through the field
    a = np.ones(len(v))
    for d, k in ((.03, .3), (.08, .25), (.18, .2)): a -= k * np.clip(1 - B.field(v + (n * .7 + V(0, .3, 0)) * d) / (d * .85), 0, 1)
    return np.clip(a * (.72 + .28 * step(-.8, .5, n[:, 1])), .25, 1)
def build(B, goals):
    v0, f0 = B.skin(B.h); out = []
    for l, goal in enumerate(goals):
        v, f = thin(v0, f0, goal)
        for _ in range(2): v = v - B.grad(v) * B.field(v)[:, None] * .9
        v[:, 1] = np.maximum(v[:, 1], 0); n = B.grad(v, .006); w = weights(B, v); ao = shade(B, v, n); c = np.c_[B.paint(v, n), np.clip(ao, .11, 1)]; P = Part(); B.more(P, l) if hasattr(B, 'more') else None
        vs, ns, cs, ws, fs = [v], [n], [c], [w], [f]
        if P.k: vs += P.v; ns += P.n; cs += P.c; ws += P.w; fs += [q + len(v) for q in P.f]
        out.append([np.concatenate(q) for q in (vs, ns, cs, ws, fs)])
    return out
def fur(B, P, where, count, size, flow, col, seed=1, wide=.18, lift=.35, droop=0., keep=None):
    """tapered blades that lie along the body; where(v) gives the chance, flow(v) the direction they are combed in"""
    R = np.random.default_rng(seed); v, f = B._fine; t = R.integers(0, len(f), count * 12); a = R.random((len(t), 2)); a = np.where(a.sum(1, keepdims=True) > 1, 1 - a, a); tri = v[f[t]]; p = tri[:, 0] + (tri[:, 1] - tri[:, 0]) * a[:, :1] + (tri[:, 2] - tri[:, 0]) * a[:, 1:]; ar = np.linalg.norm(np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]), axis=1); g = R.random(len(t)) < where(p) * ar / ar.max(); p = p[g][:count]; n = B.grad(p); w = weights(B, p)
    d = flow(p, n); d = d - n * (d * n).sum(1, keepdims=True); d /= np.maximum(np.linalg.norm(d, axis=1, keepdims=True), 1e-6); s = np.cross(d, n); k = len(p); l = size(p) * R.uniform(.7, 1.25, k); s = s * np.cos(a0 := R.normal(0, .5, k))[:, None] + n * np.sin(a0)[:, None]
    q0 = p - n * .006; q1 = p + (d * .55 + n * lift * .6) * l[:, None] + V(0, -droop * .3, 0) * l[:, None]; q2 = p + (d + n * lift * .5) * l[:, None] + V(0, -droop, 0) * l[:, None]; W_ = (l * wide)[:, None]; c = col(p, R)
    vs = np.stack([q0 - s * W_ * .5, q0 + s * W_ * .5, q1 + s * W_ * .5, q1 - s * W_ * .5, q2], 1).reshape(-1, 3); ns = np.repeat(n * .8 + d * .2, 5, 0); ns /= np.linalg.norm(ns, axis=1, keepdims=True); i = np.arange(k)[:, None, None] * 5 + np.array([[0, 1, 2], [0, 2, 3], [3, 2, 4]])[None]
    sh = np.tile([.45, .45, .8, .8, 1.], k); P.add(vs, ns, np.c_[np.repeat(c, 5, 0) * np.tile([.6, .6, .9, .9, 1.1], k)[:, None], sh], np.repeat(w, 5, 0), i.reshape(-1, 3))
HEADW = np.array([0, 0, 0, 1.])
def eyes(P, c, r, iris, l=0):
    for sg in (-1, 1): v, n, f = ball((c[0] * sg, c[1], c[2]), r, 7 if l == 0 else 4); P.add(v, n, np.r_[iris, EYE], np.tile(HEADW, (len(v), 1)), f)
ALL = {}
def beast(*goals):
    def w(fn): ALL[fn.__name__] = (fn, goals); return fn
    return w

# ================================================================== the big cats
def cat(name, **k):
    B = Beast(name, .0105, joints=dict(front=[(.12, .70, .36), (.13, .47, .27), (.135, .17, .33)], hind=[(.11, .74, -.56), (.14, .47, -.43), (.13, .26, -.73)], neck=[(0, .80, .48), (0, .97, .84)], tail=(-.80, -1.2)), **k)
    B.bone('torso', (0, .775, -.64, .165), (0, .765, -.35, .165), (0, .735, -.05, .195), (0, .73, .22, .215), (0, .75, .42, .195), k=.10, f=(.86, 1, 1)); B.bone('torso', (0, .87, .33, .08), (0, .86, .05, .06), k=.12); B.bone('torso', (0, .60, -.2, .10), (0, .58, .15, .12), k=.1, f=(.8, 1, 1))
    B.bone('neck', (0, .80, .46, .175), (0, .90, .70, .145), (0, .955, .84, .125), k=.09, f=(.9, 1, 1))
    B.bone('head', (0, .985, .90, .118), k=.05); B.bone('head', (0, .995, .955, .085), (0, .962, 1.055, .050), k=.045); B.bone('head', (.030, .935, 1.045, .046), (.022, .935, 1.085, .036), k=.022); B.bone('head', (.075, .945, .925, .070), k=.05); B.bone('head', (.045, .895, .945, .052), (.012, .885, 1.045, .032), k=.03); B.bone('head', (.050, 1.022, .985, .030), k=.03)
    B.bone('head', (.088, 1.065, .885, .036), (.103, 1.105, .872, .020), k=.02, f=(1, 1, .5)); B.cut((.100, 1.10, .905), (.088, 1.06, .915), .018, .02, .01)
    B.cut((.046, 1.002, 1.018), (.056, 1.004, 1.012), .012, .012, .012); B.cut((.0, .911, 1.14), (.040, .908, 1.03), .004, .003, .008); B.cut((0, .905, 1.12), (0, .942, 1.13), .003, .003, .006)
    B.bone('front', (.115, .74, .36, .125), (.135, .50, .275, .088), k=.07, f=(.75, 1, 1)); B.bone('front', (.135, .50, .275, .078), (.138, .20, .33, .052), (.138, .075, .345, .050), k=.03); B.bone('front', (.138, .048, .36, .050), (.138, .040, .41, .046), k=.03)
    B.bone('hind', (.105, .75, -.60, .155), (.142, .48, -.44, .095), k=.08, f=(.72, 1, 1)); B.bone('hind', (.142, .48, -.45, .082), (.13, .275, -.735, .044), k=.04); B.bone('hind', (.13, .275, -.735, .043), (.13, .065, -.665, .040), k=.02); B.bone('hind', (.13, .044, -.65, .045), (.13, .038, -.585, .043), k=.03)
    for dx in (-.030, -.010, .010, .030): B.bone('front', (.138 + dx, .030, .435 - abs(dx) * .5, .021), k=.012); B.bone('hind', (.13 + dx, .028, -.56 - abs(dx) * .5, .019), k=.012)
    B.bone('tail', (0, .80, -.76, .050), (0, .70, -.90, .036), (0, .48, -1.0, .032), (0, .30, -1.07, .031), (0, .22, -1.20, .030), (0, .235, -1.32, .024), k=.03)
    q = lambda a: tuple(HC_ + (V(*a) - HC_) * HS_); B.bones = [(n, q(a), q(b), ra * HS_, rb * HS_, k_, f) if n == 'head' else (n, a, b, ra, rb, k_, f) for n, a, b, ra, rb, k_, f in B.bones]; B.cuts = [(q(a), q(b), ra * HS_, rb * HS_, k_, f) for a, b, ra, rb, k_, f in B.cuts]; return B
HC_, HS_ = V(0, .955, .80), 1.24      # the head is built small and then made larger round the top of the neck
head = lambda *a: HC_ + (V(*a) - HC_) * HS_
def whisk(P, c=head(.034, .935, 1.075)):
    R = random.Random(4)
    for sg in (-1, 1):
        for i in range(7): a = V((c[0] + .012) * sg, c[1] + R.uniform(-.012, .012), c[2] - R.uniform(0, .03)); b = a + V(sg * R.uniform(.09, .14), R.uniform(-.05, .02), R.uniform(-.04, .02)); v, n, f = rod([a, (a + b) / 2 + V(0, .008, 0), b], [.0012, .001, .0003], 3); P.add(v, n, np.r_[.95, .95, .92, .9], np.tile(HEADW, (len(v), 1)), f)
def catface(P, l, iris):
    eyes(P, head(.050, 1.000, 1.007), .0165, hx(iris), l); v, n, f = ball(head(0, .960, 1.108), (.029, .017, .018), 6); P.add(v, n, np.r_[hx('b0675c'), NOSE], np.tile(HEADW, (len(v), 1)), f); l == 0 and whisk(P)
@beast(9000, 2000)
def tiger(): # the white tiger the garden is known for
    def paint(v, n): c = np.tile(hx('bdb3a2'), (len(v), 1)); return mix(c, hx('d6d0c4'), np.maximum(step(.66, .55, v[:, 1]) * .8, step(.0, -.5, n[:, 1]))) 
    B = cat('tiger', paint=paint, kind=1); B.more = lambda P, l: catface(P, l, '9fc3d8'); return B
def lionpaint(v, n): c = np.tile(hx('a47b4b'), (len(v), 1)); c = mix(c, hx('c4a67a'), np.maximum(step(.60, .48, v[:, 1]) * .5, step(-.1, -.8, n[:, 1]))); c = mix(c, hx('e0cba6'), step(.055, .02, np.hypot(np.hypot(np.abs(v[:, 0]) - .02, v[:, 1] - .90), v[:, 2] - 1.14)) * .8); return mix(c, hx('4a3222'), step(-1.24, -1.30, v[:, 2]))
@beast(9000, 2000)
def lioness(): B = cat('lioness', paint=lionpaint, kind=2); B.more = lambda P, l: (catface(P, l, 'c08a2e'), tuft(B, P)); return B
def tuft(B, P): fur(B, P, lambda p: (p[:, 2] < -1.24) * 30., 60, lambda p: np.full(len(p), .11), lambda p, n: np.tile(V(0, -.2, -1), (len(p), 1)), lambda p, R: hx('3a2619') * R.uniform(.7, 1.3, (len(p), 1)), wide=.2)
@beast(9500, 2400)
def lion():
    B = cat('lion', paint=lionpaint, kind=2)
    def more(P, l):
        catface(P, l, 'c08a2e'); tuft(B, P); k = 1 if l == 0 else .28
        on = lambda p: step(1.00, .94, p[:, 2] + np.abs(p[:, 1] - 1.0) * .15) * step(.30, .50, p[:, 2] + (p[:, 1] < .7) * .05) * (p[:, 1] > .50) * (1 - step(.055, .03, np.hypot(np.abs(p[:, 0]) - .12, p[:, 1] - 1.13))) * (np.abs(weights(B, p)[:, 0]) < .25)
        def col(p, R): t = np.clip((p[:, 2] - .45) / .5, 0, 1); c = mix(mix(np.tile(hx('3b2416'), (len(p), 1)), hx('7a4a22'), t), hx('b57a3c'), step(.75, 1, t)); return c * R.uniform(.7, 1.3, (len(p), 1))
        flow = lambda p, n: np.c_[p[:, 0] * 3, (p[:, 1] - .93) * 2.2 - .55, np.full(len(p), -.8)]
        fur(B, P, on, int(1500 * k), lambda p: np.full(len(p), .20), flow, col, 3, wide=.11 if l == 0 else .3, lift=.75, droop=.25); fur(B, P, on, int(900 * k), lambda p: np.full(len(p), .26), flow, col, 5, wide=.10 if l == 0 else .3, lift=.35, droop=.35)
    B.more = more; return B

# ================================================================== deer
def deer(name, k=1, male=False, **kw):
    B = Beast(name, .0085, joints=dict(front=[(.07, .62, .30), (.075, .46, .25), (.075, .25, .27)], hind=[(.07, .68, -.36), (.085, .50, -.27), (.08, .32, -.46)], neck=[(0, .74, .34), (0, 1.08, .56)], tail=(-.46, -.62)), **kw)
    B.bone('torso', (0, .70, -.36, .135), (0, .69, -.12, .135), (0, .68, .10, .150), (0, .68, .28, .135), k=.08, f=(.80, 1, 1)); B.bone('torso', (0, .60, -.10, .09), (0, .58, .12, .10), k=.08, f=(.8, 1, 1)); B.bone('torso', (0, .81, .20, .035), (0, .80, -.2, .03), k=.08)
    B.bone('neck', (0, .72, .32, .115), (0, .88, .45, .078), (0, 1.03, .535, .058), k=.06, f=(.8, 1, 1)); B.bone('head', (0, 1.075, .575, .060), (0, 1.055, .655, .045), (0, 1.015, .765, .028), k=.03, f=(.82, 1, 1)); B.bone('head', (.024, 1.045, .615, .032), k=.02); B.bone('head', (.033, 1.088, .622, .018), k=.02)
    B.bone('head', (.050, 1.105, .552, .018), (.095, 1.135, .535, .032), (.145, 1.160, .520, .012), k=.012, f=(1, 1, .55)); B.cut((.095, 1.145, .562), (.13, 1.158, .548), .018, .008, .008)
    B.cut((.036, 1.078, .645), (.05, 1.078, .64), .010, .010, .008); B.cut((0, 1.000, .80), (.022, 1.012, .73), .0025, .002, .005)
    B.bone('front', (.065, .68, .29, .095), (.078, .48, .25, .055), k=.05, f=(.62, 1, 1)); B.bone('front', (.078, .48, .25, .046), (.076, .27, .275, .026), (.076, .11, .27, .018), (.076, .06, .285, .021), k=.02); B.bone('front', (.076, .045, .29, .021), (.076, .012, .312, .025), k=.01)
    B.bone('hind', (.065, .69, -.34, .125), (.085, .51, -.285, .070), k=.06, f=(.62, 1, 1)); B.bone('hind', (.085, .51, -.285, .060), (.08, .335, -.455, .028), k=.03); B.bone('hind', (.08, .335, -.455, .028), (.08, .11, -.41, .019), (.08, .06, -.395, .021), k=.02); B.bone('hind', (.08, .045, -.39, .021), (.08, .012, -.368, .025), k=.01)
    B.bone('tail', (0, .76, -.47, .030), (0, .66, -.55, .034), (0, .56, -.575, .016), k=.03); return B
def antlers(P, l, size, col, tines):
    for sg in (-1, 1):
        C = lambda *q: V(q[0] * sg, q[1], q[2]); base = C(.028, 1.125, .575); pts = [base + C(*q) * size for q in ((0, 0, 0), (.07, .10, -.09), (.16, .25, -.15), (.20, .42, -.10), (.17, .58, .0), (.14, .68, .07))]
        W = lambda v: np.tile(HEADW, (len(v), 1)); cc = lambda v: np.r_[hx(col), HORN]; v, n, f = rod(pts, np.array([.017, .015, .0135, .012, .009, .003]) * size ** .5, 7 if l == 0 else 4); P.add(v, n, cc(v), W(v), f)
        for i, d in tines: a = pts[i]; d = C(*d) * size; v, n, f = rod([a, a + d * .5 + V(0, .015, 0), a + d + V(0, .05, 0) * size], np.array([.012, .009, .002]) * size ** .5, 6 if l == 0 else 3); P.add(v, n, cc(v), W(v), f)
def deerface(P, l):
    eyes(P, (.0385, 1.077, .641), .0135, hx('1d120c'), l); v, n, f = ball((0, 1.018, .788), (.018, .012, .010), 6); P.add(v, n, np.r_[hx('1a1514'), NOSE], np.tile(HEADW, (len(v), 1)), f)
def chitalpaint(v, n):
    c = np.tile(hx('93603a'), (len(v), 1)); c = mix(c, hx('7c4a2a'), step(.78, .83, v[:, 1]) * (v[:, 2] < .35)); white = np.maximum(step(-.35, -.75, n[:, 1]) * (v[:, 1] > .4), step(.05, .02, np.abs(v[:, 0]) + np.abs(v[:, 1] - .95) * .6) * (v[:, 2] > .55) * (v[:, 1] < 1.01)); white = np.maximum(white, (v[:, 2] < -.43) * step(.72, .55, v[:, 1]) * (np.abs(v[:, 0]) < .05)); c = mix(c, hx('cfc5b2'), white)
    c = mix(c, hx('c8a27c'), step(.42, .2, v[:, 1]) * .6); c = mix(c, hx('3a2518'), np.maximum(step(1.04, 1.0, v[:, 1] + (v[:, 2] < .72) * 9) * .6, 0)); return mix(c, hx('1c1613'), step(.05, .035, v[:, 1]))
@beast(7000, 1500)
def chital(): B = deer('chital', paint=chitalpaint, kind=3); B.more = lambda P, l: (deerface(P, l), antlers(P, l, 1, 'a8906c', ((1, (.02, .08, .15)), (3, (.03, .1, -.12))))); return B
@beast(6500, 1400)
def doe(): B = deer('doe', paint=chitalpaint, kind=3); B.more = lambda P, l: deerface(P, l); return B
def sambarpaint(v, n): c = np.tile(hx('57412f'), (len(v), 1)); c = mix(c, hx('8a7257'), np.maximum(step(-.3, -.8, n[:, 1]) * .7, step(.5, .15, v[:, 1]) * .35)); return mix(c, hx('171210'), step(.05, .035, v[:, 1]))
@beast(7500, 1700)
def sambar(): # bigger and darker, with a shaggy neck; the game draws it 1.5 times as large
    B = deer('sambar', paint=sambarpaint, kind=4); B.bone('neck', (0, .70, .40, .07), (0, .86, .50, .055), k=.05, f=(.7, 1, 1))
    B.more = lambda P, l: (deerface(P, l), antlers(P, l, 1.05, '7d6a52', ((1, (.02, .10, .14)), (4, (.05, .08, -.08)))), fur(B, P, lambda p: step(.3, .4, p[:, 2]) * (p[:, 2] < .6) * step(1.02, .95, p[:, 1]) * (p[:, 1] > .6) * (np.abs(weights(B, p)[:, 0]) < .2), 420 if l == 0 else 110, lambda p: np.full(len(p), .075), lambda p, n: np.c_[p[:, 0], np.full(len(p), -1.), p[:, 2] * 0 - .15], lambda p, R: hx('4a3626') * R.uniform(.7, 1.3, (len(p), 1)), wide=.16 if l == 0 else .34, lift=.5, droop=.2)); return B

# ================================================================== sloth bear
@beast(9000, 2400)
def bear():
    def paint(v, n): c = np.tile(hx('17130f'), (len(v), 1)); c = mix(c, hx('a99b86'), step(.90, .97, v[:, 2])); t = np.abs(v[:, 1] - (.60 + np.abs(v[:, 0]) * .9)); return mix(c, hx('d9cba8'), step(.03, .018, t) * (v[:, 2] > .55) * (n[:, 2] > .3) * (v[:, 1] < .75))
    B = Beast('bear', .0105, paint=paint, kind=5, joints=dict(front=[(.15, .62, .36), (.16, .44, .30), (.16, .17, .34)], hind=[(.13, .62, -.42), (.16, .40, -.34), (.15, .17, -.46)], neck=[(0, .72, .46), (0, .74, .78)], tail=(-.7, -.8)))
    B.bone('torso', (0, .62, -.42, .225), (0, .64, -.1, .24), (0, .66, .22, .245), (0, .68, .42, .21), k=.12, f=(.88, 1, 1)); B.bone('torso', (0, .84, .34, .09), k=.14); B.bone('neck', (0, .70, .46, .19), (0, .745, .70, .145), k=.1)
    B.bone('head', (0, .76, .80, .125), k=.06); B.bone('head', (0, .755, .87, .075), (0, .715, 1.06, .048), k=.05); B.bone('head', (0, .695, .9, .045), (0, .685, 1.03, .028), k=.03); B.bone('head', (.105, .86, .76, .032), (.135, .885, .75, .026), k=.02, f=(1, 1, .5)); B.cut((.0, .692, 1.12), (.045, .695, .97), .003, .003, .008)
    B.bone('front', (.15, .66, .36, .155), (.165, .44, .30, .10), (.165, .18, .34, .075), k=.06, f=(.85, 1, 1)); B.bone('front', (.165, .06, .36, .068), (.16, .045, .42, .058), k=.04)
    B.bone('hind', (.13, .62, -.42, .19), (.17, .40, -.34, .115), (.16, .18, -.45, .075), k=.07, f=(.85, 1, 1)); B.bone('hind', (.16, .055, -.44, .062), (.16, .04, -.34, .055), k=.05); B.bone('tail', (0, .68, -.66, .03), (0, .62, -.72, .025), k=.03)
    def more(P, l):
        eyes(P, (.048, .785, .935), .0115, hx('1a0f08'), l); v, n, f = ball((0, .728, 1.108), (.026, .020, .018), 6); P.add(v, n, np.r_[hx('1b1818'), NOSE], np.tile(HEADW, (len(v), 1)), f)
        for sg in (-1, 1):
            for dx in np.linspace(-.045, .045, 5): a = V(.16 * sg + dx, .05, .465 - abs(dx) * .4); v, n, f = rod([a, a + V(0, .005, .05), a + V(0, -.04, .09)], [.008, .007, .001], 4); P.add(v, n, np.r_[hx('8d8068'), HORN], np.tile([1., 1, 1, 0], (len(v), 1)), f)
        k = 1 if l == 0 else .3; on = lambda p: step(.93, .84, p[:, 2]) * step(.10, .2, p[:, 1]); fl = lambda p, n: np.c_[p[:, 0] * 1.2, np.full(len(p), -.55), np.full(len(p), -.8)]; co = lambda p, R: mix(np.tile(hx('14100d'), (len(p), 1)), hx('4a3a2a'), R.random(len(p)) ** 3)
        fur(B, P, on, int(2200 * k), lambda p: .09 + .10 * step(.55, .8, p[:, 1]), fl, co, 8, wide=.13 if l == 0 else .34, lift=.55, droop=.25)
    B.more = more; return B

# ================================================================== crocodile (mugger)
@beast(9000, 1800)
def croc():
    def paint(v, n): c = np.tile(hx('5d5a42'), (len(v), 1)); c = mix(c, hx('3a3a2c'), step(.3, .9, n[:, 1]) * .7); return mix(c, hx('b6ab84'), step(-.1, -.7, n[:, 1]))
    B = Beast('croc', .012, paint=paint, kind=6, joints=dict(front=[(.20, .20, .62), (.30, .14, .58), (.32, .06, .64)], hind=[(.18, .20, -.42), (.30, .15, -.36), (.31, .06, -.48)], neck=[(0, .2, .85), (0, .2, 1.15)], tail=(-.55, -2.0)))
    B.bone('torso', (0, .19, -.48, .15), (0, .20, -.1, .195), (0, .20, .35, .19), (0, .20, .72, .145), k=.1, f=(1.25, .85, 1)); B.bone('neck', (0, .20, .72, .145), (0, .21, 1.0, .125), k=.08, f=(1.15, .9, 1))
    B.bone('head', (0, .215, 1.06, .115), (0, .185, 1.30, .072), (0, .155, 1.58, .050), (0, .160, 1.68, .052), k=.05, f=(1.35, .8, 1)); B.bone('head', (.06, .285, 1.17, .034), k=.03); B.bone('head', (0, .125, 1.1, .07), (0, .12, 1.62, .038), k=.03, f=(1.5, .7, 1)); B.bone('head', (.02, .215, 1.69, .02), k=.02); B.cut((.20, .155, 1.18), (.0, .147, 1.80), .005, .004, .008)
    B.bone('front', (.17, .18, .60, .075), (.31, .14, .57, .055), (.33, .055, .64, .038), (.34, .028, .72, .032), k=.05); B.bone('hind', (.16, .18, -.42, .095), (.31, .16, -.35, .07), (.32, .065, -.49, .042), (.34, .03, -.38, .036), k=.05)
    for a, d in ((-.3, .1), (0, .12), (.3, .1)): B.bone('front', (.34, .025, .72, .02), (.34 + math.sin(a) * d, .012, .72 + math.cos(a) * d, .011), k=.015); B.bone('hind', (.34, .025, -.38, .02), (.34 + math.sin(a) * d, .012, -.38 + math.cos(a) * d, .011), k=.015)
    B.bone('tail', (0, .18, -.5, .14), (0, .155, -1.0, .105), (0, .12, -1.5, .07), (0, .08, -2.0, .035), (0, .06, -2.25, .015), k=.06, f=(.9, 1, 1))
    def more(P, l):
        eyes(P, (.073, .300, 1.185), .016, hx('b59a3a'), l); W = lambda p: weights(B, p)
        rows = [(0.035, .95), (.10, .9)] if l == 0 else [(.05, 1.3)]; st = .075 if l == 0 else .16      # the plates along the back, two rows that join on the tail
        for off, k in rows:
            for z in np.arange(-2.15, .92, st):
                for sg in (-1, 1):
                    o = off * (1 - .75 * step(-.9, -1.6, z)); o = float(o)
                    if off > .05 and l == 0 and z < -1.3: continue
                    ys = np.linspace(.05, .5, 60); q = np.c_[np.full(60, o * sg), ys, np.full(60, z)]; ins = B.field(q) < 0
                    if not ins.any(): continue
                    y = ys[ins].max(); h = (.022 + .035 * step(-.4, -1.3, z)) * k; w = .016; p = np.array([[o * sg - w, y - .01, z - st * .4], [o * sg + w, y - .01, z - st * .4], [o * sg + w, y - .01, z + st * .4], [o * sg - w, y - .01, z + st * .4], [o * sg, y + h, z - st * .25]]); f = np.array([[0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]])[:, ::-1]
                    vv = p[f].reshape(-1, 3); nn = np.cross(vv[1::3] - vv[::3], vv[2::3] - vv[::3]); nn /= np.linalg.norm(nn, axis=1, keepdims=True); m = nn[:, 1] < 0; nn[m] *= -1; P.add(vv, np.repeat(nn, 3, 0), np.r_[hx('45432f'), .9], np.repeat(W(p[:1]), 12, 0), np.arange(12).reshape(-1, 3))
        if l == 0:
            for sg in (-1, 1):
                for i, t in enumerate(np.linspace(.1, .95, 15)): z = 1.18 + .5 * t; x = (.135 - .068 * t ** .7); a = V(x * sg, .163 if i % 2 else .140, z); v, n, f = rod([a, a + V(.004 * sg, -.026 if i % 2 else .024, 0)], [.0065, .001], 4); P.add(v, n, np.r_[hx('e2d9bd'), HORN], np.tile(HEADW, (len(v), 1)), f)
    B.more = more; return B

# ================================================================== grey langur, sitting and watching
@beast(7000, 1500)
def langur():
    def paint(v, n):
        c = np.tile(hx('7f7668'), (len(v), 1)); c = mix(c, hx('a79c86'), np.maximum(step(0, .7, n[:, 2]) * (v[:, 1] < .52) * (v[:, 1] > .12), 0)); face = step(.075, .060, np.hypot(np.abs(v[:, 0]) * .95, v[:, 1] - .655)) * step(.145, .165, v[:, 2]); c = mix(c, hx('1b1716'), face); ear = (np.abs(v[:, 0]) > .078) * (v[:, 1] > .6); c = mix(c, hx('1b1716'), ear); ends = np.minimum(np.hypot(v[:, 1], (v[:, 2] - .27)), 9); return mix(c, hx('1b1716'), np.maximum(step(.10, .07, B.part(v, ('hand',)) * 3 + .05), 0))
    B = Beast('langur', .0075, kind=7, joints=dict(front=[(.1, .48, .05), (.1, .3, .1), (.1, .2, .2)], hind=[(.09, .12, 0), (.1, .3, .15), (.1, .05, .2)], neck=[(0, .50, .03), (0, .58, .06)], tail=(-.16, -.5))); B.paint = paint
    B.bone('torso', (0, .13, -.06, .115), (0, .26, -.05, .105), (0, .41, -.01, .098), (0, .49, .01, .075), k=.06, f=(.95, 1, 1)); B.bone('torso', (0, .22, .03, .08), k=.06); B.bone('neck', (0, .50, .015, .055), (0, .59, .045, .05), k=.05)
    B.bone('head', (0, .665, .065, .075), k=.03); B.bone('head', (0, .635, .125, .036), (0, .628, .150, .028), k=.025); B.bone('head', (.030, .69, .130, .016), (0, .692, .136, .016), k=.018); B.bone('head', (.050, .64, .085, .032), k=.03); B.bone('head', (.078, .665, .06, .020), (.088, .672, .055, .018), k=.008, f=(1, 1, .5)); B.cut((.024, .671, .148), (.028, .671, .148), .008, .008, .008); B.cut((0, .617, .19), (.022, .621, .155), .002, .002, .004)
    B.bone('limb', (.095, .47, .0, .042), (.135, .33, .05, .032), (.110, .30, .21, .022), k=.03); B.bone('limb', (.085, .13, -.02, .062), (.125, .33, .15, .042), (.085, .07, .17, .024), k=.03)
    B.bone('hand', (.108, .295, .225, .019), (.085, .285, .27, .013), k=.012); B.bone('hand', (.085, .035, .185, .022), (.090, .018, .29, .016), k=.015); B.bone('tail', (0, .07, -.15, .028), (0, .03, -.28, .020), (.0, .022, -.50, .016), (.0, .022, -.78, .016), (0, .03, -.9, .02), k=.02)
    def more(P, l):
        eyes(P, (.026, .671, .1385), .0095, hx('6b3d16'), l); k = 1 if l == 0 else .3; on = lambda p: ((np.hypot(p[:, 0], p[:, 1] - .655) > .066) | (p[:, 2] < .10)) * (p[:, 1] > .55) * (np.abs(p[:, 0]) < .08) * 1.
        fur(B, P, on, int(420 * k), lambda p: np.full(len(p), .05), lambda p, n: np.c_[p[:, 0] * 6, (p[:, 1] - .62) * 6, np.full(len(p), -.1)], lambda p, R: hx('a89f8c') * R.uniform(.8, 1.1, (len(p), 1)), 2, wide=.14 if l == 0 else .35, lift=1.1); fur(B, P, lambda p: (p[:, 1] < .55) * (p[:, 1] > .1) * (B.part(p, ('hand', 'tail')) > .03) * 1., int(700 * k), lambda p: np.full(len(p), .045), lambda p, n: np.c_[p[:, 0], np.full(len(p), -1.), p[:, 2] * 0 - .2], lambda p, R: paint(p, B.grad(p)) * R.uniform(.8, 1.15, (len(p), 1)), 3, wide=.16 if l == 0 else .35, lift=.45)
    B.more = more; return B

# ================================================================== peacock
def fowl(B):
    B.bone('torso', (0, .46, -.16, .075), (0, .47, 0, .105), (0, .50, .12, .085), k=.05, f=(.85, 1, 1)); B.bone('neck', (0, .53, .15, .065), (0, .66, .225, .036), (0, .80, .215, .025), (0, .90, .235, .023), k=.04); B.bone('head', (0, .925, .255, .028), (0, .918, .285, .018), k=.012); B.bone('head', (0, .915, .300, .010), (0, .902, .335, .004), k=.006)
    B.bone('hind', (.045, .42, .0, .05), (.055, .31, .03, .028), k=.03); B.bone('hind', (.055, .31, .03, .016), (.055, .20, -.03, .009), (.055, .02, .0, .008), k=.01)
    for a, d in ((-.45, .07), (0, .085), (.45, .07), (math.pi, .04)): B.bone('hind', (.055, .014, .0, .008), (.055 + math.sin(a) * d, .008, math.cos(a) * d, .005), k=.006)
def crest(P, l):
    eyes(P, (.020, .929, .272), .0062, hx('1a100a'), l)
    for i in range(9 if l == 0 else 4): a = (i / (8 if l == 0 else 3) - .5) * 1.5; d = V(0, math.cos(a), math.sin(a) - .25) * .075; b = V(0, .948, .250); v, n, f = rod([b, b + d], [.0012, .0009], 3); P.add(v, n, np.r_[hx('1c3a5a'), .8], np.tile(HEADW, (len(v), 1)), f); v, n, f = ball(b + d, (.002, .009, .007), 4); P.add(v, n, np.r_[hx('1f5f9f'), .9], np.tile(HEADW, (len(v), 1)), f)
def birdpaint(v, n): c = np.tile(hx('0b3f8a'), (len(v), 1)); c = mix(c, hx('0e5a6a'), step(.56, .46, v[:, 1])); c = mix(c, hx('6a5a3a'), step(.02, -.06, v[:, 2]) * (v[:, 1] > .38)); c = mix(c, hx('6f6658'), step(.34, .30, v[:, 1])); return mix(c, hx('d9d4c4'), (step(.006, .003, np.abs(v[:, 1] - .944)) + step(.006, .003, np.abs(v[:, 1] - .912))) * (v[:, 2] > .262) * (v[:, 2] < .292))
JF = dict(front=[(.1, .3, 0), (.1, .2, 0), (.1, .1, 0)], hind=[(.045, .42, 0), (.055, .31, .03), (.055, .2, -.03)], neck=[(0, .52, .13), (0, .80, .215)], tail=(-.2, -.9))
def plume(P, pts, w, lay, l): # one long feather as a narrow strip; kind and place on it are told in the colour: r = 1 marks a feather, g = along, b = across
    pts = np.array(pts, float); k = len(pts); d = np.gradient(pts, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); s = np.cross(d, lay); s /= np.maximum(np.linalg.norm(s, axis=1, keepdims=True), 1e-6); n = np.cross(s, d); t = np.linspace(0, 1, k); v = np.stack([pts - s * w[:, None], pts + s * w[:, None]], 1).reshape(-1, 3); c = np.c_[np.ones(2 * k), np.repeat(t, 2), np.tile([0., 1], k), np.full(2 * k, 1.)]; f = []
    for i in range(k - 1): a = 2 * i; f += [[a, a + 1, a + 2], [a + 1, a + 3, a + 2]]
    P.add(v, np.repeat(n, 2, 0), c, np.tile([0, 0, 0, -.02], (2 * k, 1)), f)
@beast(4500, 1100)
def peacock(): # walking, the long train behind
    B = Beast('peacock', .0062, paint=birdpaint, kind=8, joints=JF); fowl(B)
    def more(P, l):
        crest(P, l); R = random.Random(5); N = 64 if l == 0 else 18
        for i in range(N):
            L = R.uniform(.45, 1.25) if i % 3 else 1.3; a = R.gauss(0, .55); x = math.sin(a) * .075; y = .47 + math.cos(a) * .055; e = R.uniform(-1, 1) * .16 * L; t = np.linspace(0, 1, 7 if l == 0 else 4); y1 = .07 + .05 * math.cos(a) + R.uniform(0, .05); pts = np.c_[x + (e - x) * t, y + (y1 - y) * (1 - (1 - t) ** 1.7), -.10 - L * t]; plume(P, pts, np.interp(t, [0, .55, .85, 1], [.012, .018, .034, .012]) * (1 if l == 0 else 1.9), V(math.sin(a) * .8, 1, 0), l)
    B.more = more; return B
@beast(4500, 1100)
def peafan(): # the train raised to a wheel
    B = Beast('peafan', .0062, paint=birdpaint, kind=8, joints=JF); fowl(B)
    def more(P, l):
        crest(P, l); R = random.Random(6)
        for row, (L, N, z) in enumerate(((1.22, 38, -.02), (1.0, 32, .0), (.78, 27, .02), (.56, 20, .04))):
            N = N if l == 0 else max(8, N // 2)
            for i in range(N):
                a = (i / (N - 1) - .5) * 2 * 1.75; t = np.linspace(.06, 1, 6 if l == 0 else 4); r = L * t * R.uniform(.97, 1.03); pts = np.c_[np.sin(a) * r, .50 + np.cos(a) * r, -.14 - .10 * np.sin(t * 2.2) + z * t + .10 * t ** 2]; plume(P, pts, np.interp(t, [0, .5, .88, 1], [.008, .022, .046, .02]) * (1 if l == 0 else 1.9), V(0, 0, 1), l)
        for i in range(16 if l == 0 else 6): a = (i / (15 if l == 0 else 5) - .5) * 2.6; t = np.linspace(0, 1, 3); plume(P, np.c_[np.sin(a) * t * .36, .48 + np.cos(a) * t * .36, -.20 - .05 * t], np.array([.02, .035, .03]), V(0, 0, -1), l)
    B.more = more; return B

def rest(B): return dict(j=[[round(float(c), 4) for c in q] for g in ('front', 'hind') for q in B.joints[g]], neck=[round(float(c), 4) for c in B.joints['neck'][0]], kind=B.kind)
if __name__ == '__main__':
    want = sys.argv[sys.argv.index('--look') + 1].split(',') if '--look' in sys.argv else list(ALL); blob, ix = b'', {}; O = HERE.parent / 'game/data'
    if '--look' in sys.argv and (O / 'beasts.json').exists(): ix = json.loads((O / 'beasts.json').read_text()); blob = (O / 'beasts.bin').read_bytes()
    old = {k: [(blob[o:o + n * 44 + c * 4], n, c) for o, n, c in v['lods']] for k, v in ix.items()}
    for k in want:
        fn, goals = ALL[k]; B = fn(); B._fine = B.skin(B.h * 1.6); ms = build(B, goals); L = []
        for v, n, c, w, f in ms:
            assert np.isfinite(v).all() and np.isfinite(n).all(); a, b, d = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]; fl = (np.cross(b - a, d - a) * (n[f[:, 0]] + n[f[:, 1]] + n[f[:, 2]])).sum(1) > 0; f = f.copy(); f[fl] = f[fl][:, ::-1]      # clockwise = front in Godot
            L.append((v.astype('<f4').tobytes() + n.astype('<f4').tobytes() + w[:, :2].astype('<f4').tobytes() + w[:, 2:].astype('<f4').tobytes() + (np.clip(c, 0, 1) * 255).round().astype('u1').tobytes() + f.astype('<i4').tobytes(), len(v), f.size)); 
        old[k] = L; ix[k] = rest(B); print(k, [(q[1], q[2] // 3) for q in L], 'size', (ms[0][0].max(0) - ms[0][0].min(0)).round(2))
    blob = b''
    for k in old:
        ix[k]['lods'] = []
        for b, n, c in old[k]: ix[k]['lods'].append([len(blob), n, c]); blob += b
    (O / 'beasts.bin').write_bytes(blob); (O / 'beasts.json').write_text(json.dumps(ix, separators=(',', ':'))); print(len(blob) // 1024, 'KB')
