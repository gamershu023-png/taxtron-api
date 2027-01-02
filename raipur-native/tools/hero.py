"""The close-up version of a person, used only while two talk: real strands of hair, brows, lashes and moustache, a finer skin, lids that blink and lips that move."""
import math, gzip, numpy as np
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
PI = math.pi; A = np.array
unit = lambda v: v / (np.linalg.norm(v) or 1)
smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def face_unit(B, root, name):
    """a movement of the face (CC0 shapes made for the same base body), metres"""
    d = np.zeros_like(B.V)
    for l in open(Path(root) / (name + '.target')):
        p = l.split()
        if len(p) == 4 and p[0] != '#': d[int(p[0])] = [float(x) for x in p[1:]]
    return d * .1
class Strands:
    """thin tapering ribbons, all in one mesh; layer 4 = hair in the shader"""
    def __init__(s): s.v, s.n, s.u, s.c, s.ao, s.f, s.m, s.w = [], [], [], [], [], [], [], []
    def add(s, pts, nor, width, col, ao0=.45, ao1=1., morph=None, tip=.15, bw=None, root=.6):
        k, b = len(pts), len(s.v); pts, nor = A(pts), A(nor); t = np.gradient(pts, axis=0); L = np.linspace(0, 1, k); u0 = (b * .6180339) % 1
        for i in range(k):
            side = unit(np.cross(nor[i], t[i])); w = width * (root + (1 - root) * min(1, L[i] * 4)) * (1 - (1 - tip) * max(0, (L[i] - .45) / .55) ** 1.5) / 2
            for sg in (-1, 1):
                s.v.append(pts[i] + side * w * sg); s.n.append(unit(nor[i] + side * sg * .55)); s.u.append((u0 + sg * .012, L[i])); s.c.append(col); s.ao.append(ao0 + (ao1 - ao0) * min(1, L[i] * 2.2)); s.m.append(morph if morph is not None else (0, 0, 0)); s.w.append(0 if bw is None else bw[i])
        for i in range(k - 1): a = b + 2 * i; s.f += [[a, a + 1, a + 3], [a, a + 3, a + 2]]
def tube(S, P, R, col, sides=7, flat=1., uv=1.):
    """a closed strand of a braid or bun"""
    P = A(P); b = len(S.v); t = np.gradient(P, axis=0); up = A([0, 0, 1.]); n = len(P); u0 = b * .37 % 1
    for i in range(n):
        d = unit(t[i]); x = unit(np.cross(d, up if abs(d @ up) < .9 else A([1., 0, 0]))); y = np.cross(d, x)
        for k in range(sides + 1):
            a = 2 * PI * k / sides; q = x * math.cos(a) + y * math.sin(a) * flat; S.v.append(P[i] + q * R[i]); S.n.append(unit(q)); S.u.append((u0 + k / sides * .22, i / n * uv)); S.c.append(col); S.ao.append(.9); S.m.append((0, 0, 0)); S.w.append(0)
    for i in range(n - 1):
        for k in range(sides): a = b + i * (sides + 1) + k; S.f += [[a, a + sides + 1, a + 1], [a + 1, a + sides + 1, a + sides + 2]]
class Head:
    """measures of one head, its skull without ears, and the hairline"""
    def __init__(s, o, B, sex, style):
        s.o, s.sex, s.style, V, J = o, sex, style, o.V, o.J; hy = J['head'][1]; P = o.part('body', V[:, 1] > hy - .075); p = P.v; eye = np.concatenate([o.part(e).v for e in ('helper-l-eye', 'helper-r-eye')]); s.ey, s.ez = eye[:, 1].mean(), eye[:, 2].mean(); s.top = p[:, 1].max(); s.fh = s.top - s.ey; s.bk = p[:, 2].min(); s.fz = p[:, 2].max(); s.hy = hy; s.cz = (s.bk + s.ez) / 2 + .004
        az = np.degrees(np.arctan2(np.abs(p[:, 0]), p[:, 2] - s.cz)); ear = smooth(50, 62, az) * smooth(128, 116, az) * (p[:, 1] < s.ey + s.fh * .34) * (p[:, 1] > s.ey - s.fh * .85); s.skin = P.v.copy(); P.relax(60, .6, 1 - ear); s.v = P.v; s.f = P.f; s.n = P.normals(); s.t = BVHTree.FromPolygons([Vector(x) for x in s.v], s.f); s.raw = BVHTree.FromPolygons([Vector(x) for x in s.skin], s.f)
    def line(s, p):
        """height of the hairline at p"""
        az = np.degrees(np.arctan2(np.abs(p[..., 0]), p[..., 2] - s.cz)); K = ([0, 18, 34, 48, 60, 70, 76, 84, 112, 126, 150, 180], [.60, .59, .53, .40, .22, -.02, -.10, .30, .30, -.10, -.52, -.58]) if s.sex == 'female' else ([0, 16, 30, 42, 54, 66, 76, 84, 112, 126, 150, 180], [.60, .61, .66, .52, .34, .02, -.16, .30, .30, -.05, -.38, -.44])
        h = np.interp(az, *K)
        if s.style == 'old': h = h + np.interp(az, [0, 30, 55, 75, 90], [.34, .36, .22, .02, 0])
        return s.ey + s.fh * h
    def near(s, q):
        r = s.t.find_nearest(Vector(q)); n = A(r[1]); c = A([0, s.ey + s.fh * .2, s.cz]); n = n if n @ (A(r[0]) - c) > 0 else -n; return A(r[0]), n
def scatter(H, n, rng, mask):
    """random points on the skull where mask(points) says so"""
    T = A([t for f in H.f for t in ((f[0], f[1], f[2]), (f[0], f[2], f[-1]))]); a, b, c = H.v[T[:, 0]], H.v[T[:, 1]], H.v[T[:, 2]]; ar = np.linalg.norm(np.cross(b - a, c - a), axis=1); m = mask((a + b + c) / 3); ar = ar * m; i = rng.choice(len(T), n, p=ar / ar.sum()); u, v = rng.random(n), rng.random(n); k = u + v > 1; u[k], v[k] = 1 - u[k], 1 - v[k]; return a[i] + (b[i] - a[i]) * u[:, None] + (c[i] - a[i]) * v[:, None]
def grow(H, S, root, way, length, lift, width, col, steps=7, **k):
    """one lock: walks over the skull along way(p, t), lift(t) above it"""
    p = A(root); pts, nor = [], []; ds = length / (steps - 1)
    for i in range(steps):
        t = i / (steps - 1); q, n = H.near(p); pts.append(q + n * lift(t)); nor.append(n); d = way(q, t)
        if d is None: break
        d = d - n * (d @ n); p = q + unit(d) * ds
    if len(pts) > 2: S.add(pts, nor, width, col, **k)
def hair(o, B, c, cover, lite=False):
    """the hair of one person -> Strands; lite = few broad locks, for people on the street"""
    less, wide = (.15, 2.5) if lite else (1, 1)
    rng = np.random.default_rng(c['seed'] + 40); S = Strands(); H = Head(o, B, c['sex'], c['hair']); base = A([int(c.get('haircol', '17110d')[i:i + 2], 16) for i in (0, 2, 4)]) / 255; old = c['hair'] == 'old' or c.get('haircol', '1')[0] in '89abcdef'
    def tint(k=.22):
        if old: g = rng.random(); q = base * (.55 if g < .18 else .80 + .30 * rng.random()); return np.clip(q, 0, 1)
        return np.clip(base * (1 + k * rng.normal()) + A([.012, .006, .0]) * rng.random(), .02, 1)
    # the scalp under the strands
    sg = (H.v[:, 1] - H.line(H.v)) / .012; keep = np.clip(sg, 0, 1); b = len(S.v)
    for v, n, k in zip(H.v, H.n, keep): S.v.append(v + n * (.0035 * k - .003 * (1 - k))); S.n.append(n); S.u.append((v[0] * 3, v[1] * 3 + v[2] * 2)); S.c.append(base * .8); S.ao.append(.55); S.m.append((0, 0, 0)); S.w.append(0)
    S.f += [[b + t for t in q] for f in H.f if all(keep[i] > .55 for i in f) for q in ((f[0], f[1], f[2]), (f[0], f[2], f[-1]))]
    inside = lambda m=.0: (lambda p: p[:, 1] > H.line(p) + m)
    fem = c['sex'] == 'female'
    if fem:
        bun = c.get('bun'); T = A([0, H.ey + H.fh * (.02 if bun else -.34), H.bk - (.004 if bun else -.006)]); n = int(2100 * less); R = scatter(H, n, rng, inside())
        edge = [r for r in scatter(H, 9000, rng, lambda p: np.abs(p[:, 1] - H.line(p) - .005) < .011)][:int(520 * less * 1.6)]; pr = scatter(H, int(360 * less), rng, lambda p: (np.abs(p[:, 0]) < .014) & (p[:, 2] > H.cz + .01) & (p[:, 1] > H.line(p))); R = np.r_[R, A(edge), pr]
        for i, r in enumerate(R):
            if abs(r[0]) < .0015: r[0] = .002 * (1 if rng.random() < .5 else -1)
            sd = 1 if r[0] > 0 else -1; fr = r[2] > H.cz - .01; vol = .0045 + .0065 * rng.random(); L = np.linalg.norm(T - r) * 1.45 + .012; low = smooth(H.ey + H.fh * .2, H.ey + H.fh * .7, r[1])
            def way(p, t, sd=sd):
                v = T - p; l = np.linalg.norm(v)
                if l < .012: return None
                part = smooth(.060, .0, abs(p[0])) * smooth(H.cz - .05, H.cz + .01, p[2]) * smooth(H.ey + H.fh * .3, H.ey + H.fh * .75, p[1]); return unit(v) + A([sd * 2.4, -.25, -.2]) * part
            e = i >= n; grow(H, S, r, way, min(L, .26), lambda t, v=vol, e=e: (.0015 if e else .003) + v * math.sin(min(1, t * 2.2) * PI / 2) * (1 - .55 * max(0, t - .7) / .3), (.0026 if e else .0044) * wide * (.8 + .5 * rng.random()), tint(), steps=6 if lite else 10, tip=.5, ao0=.5)
        for i in range(0 if lite else 34 if c['seed'] != 6 else 20): # short fine hair at the forehead and the temples
            r = edge[int(rng.integers(len(edge)))]; sd = 1 if r[0] > 0 else -1; grow(H, S, r, lambda p, t, sd=sd: A([sd * .9, .35 - t * 1.5, -.25 + .4 * rng.normal()]), .018 + .02 * rng.random(), lambda t: .002 + .006 * t, .0011, tint(), steps=5, tip=.2)
        if c.get('wisps') and not lite:
            for sd in (-1, 1): # loose locks beside the face
                for i in range(9):
                    az = math.radians(50 + 9 * rng.random()); x0, z0 = sd * .070 * math.sin(az), H.cz + .088 * math.cos(az); q, _ = H.near((x0, H.ey + H.fh * .45, z0)); L = .125 + .05 * rng.random(); j = rng.normal(size=2) * .003; pts = []
                    for t in np.linspace(0, 1, 9): y = q[1] - L * t; s_, sn = H.near((q[0], y, q[2] + .004)); k = s_ + sn * (.004 + .006 * t) ; z = max(k[2], q[2] - .012) + .006 * math.sin(t * 5) ; pts.append((sd * max(abs(k[0]), abs(q[0]) * (1 - .1 * t)) + sd * (.004 * math.sin(t * 6 + i * .2) + .003) + j[0] * t, y, z - .012 * t + j[1] * t))
                    S.add(pts, [unit(A([sd * .7, .1, .7]))] * 9, .0014, tint(), tip=.2, ao0=.7)
        if bun:
            C = T + A([0, .004, -.020]); k = 3
            for j in range(4 if lite else 9):
                f = j / (4 if lite else 9) * 2 * PI; th = np.linspace(0, 2 * PI * 1.15, 14 if lite else 40); pts = [C + A([math.cos(a + f) * (.027 + .007 * math.cos(3 * a + f * 2)), math.sin(a + f) * (.030 + .007 * math.cos(3 * a + f * 2)), -.006 + .013 * math.sin(3 * a + f * 2) ]) for a in th]; tube(S, pts, [(.0150 if lite else .0100) * (.35 + .65 * math.sin(PI * i / (len(pts) - 1))) for i in range(len(pts))], tint(), 4 if lite else 7, 1, 2)
            pts = [C + A([math.cos(a) * r_, math.sin(a) * r_, -.012]) for a, r_ in zip(np.linspace(0, 4 * PI, 12 if lite else 40), np.linspace(.020, .003, 12 if lite else 40))]; tube(S, pts, [.0110] * len(pts), tint(), 4 if lite else 7, 1, 2)
        if c.get('braid'):
            vs, fs = [], []
            for P in cover: q = len(vs); vs += [Vector(v) for v in P.v]; fs += [[i + q for i in f] for f in P.f]
            bt = BVHTree.FromPolygons(vs, fs); nk = o.J['neck_01']; ch = o.J['spine_03'][1]; end = ch - .14; ctl = [T + A([0, .012, .006]), T + A([0, -.020, -.010])]; front = c.get('front', 0)
            if front: # over the shoulder to the front
                sh = o.J['upperarm_l'][1]; path = [(.030, nk[1] + .035, nk[2] - .055), (.062, sh + .065, nk[2] - .030), (.082, sh + .050, nk[2] + .015), (.088, sh + .0, 1), (.086, sh - .07, 1), (.080, ch - .02, 1), (.076, ch - .09, 1), (.074, ch - .16, 1)]
                for x, y, z in path:
                    x *= front
                    if z == 1: h = bt.ray_cast(Vector((x, y, 1)), Vector((0, 0, -1)), 2); z = (h[0].z if h[0] else .1) + .017
                    ctl.append(A([x, y, z]))
                for i in range(2, 5):
                    h = bt.find_nearest(Vector(ctl[i])); d = A(ctl[i]) - A(h[0])
                    if h[0] is not None and h[3] < .045: h2 = bt.ray_cast(Vector((ctl[i][0], ctl[i][1] + .3, ctl[i][2])), Vector((0, -1, 0)), .6); ctl[i] = A([ctl[i][0], max(ctl[i][1], (h2[0].y + .017) if h2[0] else ctl[i][1]), ctl[i][2]])
            else:
                for y in np.linspace(nk[1] + .02, end, 6): h = bt.ray_cast(Vector((0, y, -1)), Vector((0, 0, 1)), 2); ctl.append(A([0, y, min((h[0].z if h[0] else H.bk), H.bk + .05) - .018]))
            ctl = A(ctl); m = 34 if lite else 90; s_ = np.linspace(0, len(ctl) - 1, m); path = np.c_[[np.interp(s_, range(len(ctl)), ctl[:, i]) for i in range(3)]].T
            for _ in range(14): path[1:-1] = path[1:-1] * .5 + (path[:-2] + path[2:]) * .25
            L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(path, axis=0), axis=1))]; tan = np.gradient(path, axis=0); r0 = np.interp(L / L[-1], [0, .08, .6, .9, 1], [.013, .0150, .0125, .0080, .0065]); col3 = [tint(.1) for _ in range(3)]; nrm = []
            for i in range(m): near_ = bt.find_nearest(Vector(path[i])); d = unit(tan[i]); w = unit(path[i] - A(near_[0])) if near_[0] else A([0, 0, 1.]); w = unit(w - d * (w @ d)); nrm.append(w)
            nrm = A(nrm)
            for _ in range(12): nrm[1:-1] = nrm[1:-1] * .5 + (nrm[:-2] + nrm[2:]) * .25
            for j in range(3):
                for sub in ([1] if lite else range(3)): # every strand of the braid is itself three locks
                    pts = []
                    for i in range(m): a = L[i] / .060 * 2 * PI + j * 2 * PI / 3; d = unit(tan[i]); w = unit(nrm[i]); x = np.cross(d, w); off = (sub - 1) * .30; pts.append(path[i] + x * r0[i] * (.80 * math.sin(a) + off * math.cos(a)) + w * r0[i] * (.42 * math.sin(2 * a) + .15 * (sub == 1)))
                    tube(S, pts, r0 * (.72 if lite else .50), tint(.12), 4 if lite else 6, 1, L[-1] * 12)
            e = path[-1]; d = unit(tan[-1]); S.tie = (path[-4], e, d)
            for i in range(10 if lite else 60): a = rng.random() * 2 * PI; w = nrm[-1]; x = np.cross(d, w); q = x * math.cos(a) + w * math.sin(a); k = .3 + .7 * rng.random(); S.add([e + q * .004 * k, e + d * .018 + q * .008 * k, e + d * .038 + q * .009 * k, e + d * (.055 + .012 * rng.random()) + q * .004 * k], [unit(q + w * .5)] * 4, .0032 * wide, tint(), tip=.15)
    else:
        px = {'side': .030, 'short': .034, 'old': .040}[c['hair']]; kid = c['hair'] == 'short'; n = int((3000 if c['hair'] != 'old' else 2200) * less); long_ = {'side': .062, 'short': .036, 'old': .040}[c['hair']]; rise = {'side': .015, 'short': .008, 'old': .006}[c['hair']]; R = np.r_[scatter(H, n, rng, inside()), scatter(H, int(420 * less), rng, lambda p: np.abs(p[:, 1] - H.line(p) - .004) < .008)]
        for i, r in enumerate(R):
            topk = smooth(H.ey + H.fh * .42, H.ey + H.fh * .68, r[1]); fr = smooth(H.cz + .0, H.cz + .07, r[2]); sd = 1 if r[0] > px + .003 * rng.normal() else -1; jit = rng.normal(size=3) * .16
            def way(p, t, sd=sd, topk=topk, fr=fr, jit=jit):
                side = A([0, -1, -.45]) + A([0, 0, .30]) * (p[2] > H.cz + .03); up = A([sd * 1.0, -.15, -.15 - .35 * fr]) if sd < 0 else A([.9, -.5, -.3]); return up * topk + side * (1 - topk) + jit
            L = (.014 + (long_ - .014) * topk) * (.75 + .5 * rng.random()); e = i >= n; z0 = .0022 + .002 * rng.random() * (.4 + topk); q = rise * topk * (.55 + .75 * fr * (sd < 0)) * (.65 + .5 * rng.random())
            grow(H, S, r, way, L, lambda t, z0=z0, q=q: z0 + q * math.sin(min(1, t * 1.25) * PI / 2) * (1 - .35 * max(0, t - .6) / .4), (.0022 if topk < .5 else .0032) * wide * (.7 + .6 * rng.random()) * (.75 if e else 1), tint(), steps=(3 if topk < .4 else 5) if lite else (5 if topk < .4 else 8), tip=.12)
    return S, H
def face_hair(B, c, V, blink, S, H):
    """brows, lashes and moustache: rooted on the base face, so they fit every face"""
    rng = np.random.default_rng(c['seed'] + 7); V0 = B.body('male', 'young'); fq = [B.F[i] for i in np.where(B.G == 'body')[0] if V0[B.F[i][0]][1] > 1.3 and V0[B.F[i][0]][2] > .05]; T = A([t for f in fq for t in ((f[0], f[1], f[2]), (f[0], f[2], f[-1]))]); a, b, d = V0[T[:, 0]], V0[T[:, 1]], V0[T[:, 2]]; nn = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); nn /= np.linalg.norm(nn, axis=1, keepdims=True) + 1e-12; ec = V0[np.unique(np.concatenate([B.F[i] for i in np.where(B.G == 'helper-l-eye')[0]]))].mean(0); ex = ec[0]; fem = c['sex'] == 'female'; grey = c.get('haircol', '1')[0] in '89abcdef'; base = A([.085, .062, .050]) if not grey else A([.62, .60, .57])
    def at(x, y):
        """front point of the base face at x, y (from the eye line) -> the same spot on this face"""
        px, py = x, y + ec[1]; w1 = (b[:, 0] - a[:, 0]) * (d[:, 1] - a[:, 1]) - (d[:, 0] - a[:, 0]) * (b[:, 1] - a[:, 1]); u = ((px - a[:, 0]) * (d[:, 1] - a[:, 1]) - (py - a[:, 1]) * (d[:, 0] - a[:, 0])) / np.where(abs(w1) < 1e-12, 1, w1); v = ((py - a[:, 1]) * (b[:, 0] - a[:, 0]) - (px - a[:, 0]) * (b[:, 1] - a[:, 1])) / np.where(abs(w1) < 1e-12, 1, w1); ok = np.where((u >= -1e-6) & (v >= -1e-6) & (u + v <= 1 + 1e-6) & (abs(w1) > 1e-12))[0]
        if not len(ok): return None
        z = a[ok, 2] * (1 - u[ok] - v[ok]) + b[ok, 2] * u[ok] + d[ok, 2] * v[ok]; i = ok[z.argmax()]; k = A([1 - u[i] - v[i], u[i], v[i]]); return k @ V[T[i]], nn[i] * (1 if nn[i][2] > 0 else -1)
    col = lambda: np.clip(base * (1 + .25 * rng.normal()), .01, 1)
    for sd in (-1, 1):
        for i in range(170 if not fem else 120): # brows
            t = rng.random(); x = ex + .004 + (-.0215 + .044 * t); w = (.0036 if not fem else .0019) * (1.05 - .75 * t ** 2) * (.75 + .25 * min(1, t * 6)); y = .0185 + .0042 * math.cos((x - ex - .004) / .020) - .0050 * smooth(ex + .008, ex + .030, x) + w * (rng.random() * 2 - 1) + (.0008 if fem else 0); q = at(sd * x, y)
            if q is None: continue
            p, n = q; ang = 1.15 * (1 - t) ** 1.6 + .10 - .35 * t; dr = A([sd * math.cos(ang), math.sin(ang) * (1 if y < .0185 + .004 else .35), 0]); dr = unit(dr - n * (dr @ n)); L = (.0062 + .003 * rng.random()) * (1 - .25 * t); S.add([p + n * .0002, p + dr * L * .5 + n * .0011, p + dr * L + n * .0006], [n] * 3, .0007 if not fem else .00055, col(), ao0=.9, tip=.2)
        for g, cnt, ln, upr in (('helper-%s-eyelashes-2', 46, (.0085 if fem else .0058), 1), ('helper-%s-eyelashes-1', 26, .0035, -1)):
            g = g % ('l' if sd > 0 else 'r'); ids = np.unique(np.concatenate([B.F[i] for i in np.where(B.G == g)[0]])); q = V[ids]; e = V[np.unique(np.concatenate([B.F[i] for i in np.where(B.G == ('helper-l-eye' if sd > 0 else 'helper-r-eye'))[0]]))].mean(0); dist = np.linalg.norm(q - e, axis=1); xs = np.abs(q[:, 0]); lo, hi = xs.min() + .0012, xs.max() - .0015; roots = []
            for x in np.linspace(lo, hi, 9): m = np.argsort(np.abs(xs - x))[:10]; j = m[dist[m].argmin()]; roots.append((q[j], blink[ids[j]]))
            rp, rm = A([r[0] for r in roots]), A([r[1] for r in roots]); rp[1:-1] = rp[1:-1] * .5 + (rp[:-2] + rp[2:]) * .25; rm[1:-1] = rm[1:-1] * .5 + (rm[:-2] + rm[2:]) * .25
            for i in range(cnt):
                t = (i + .5 + .5 * rng.random()) / (cnt + .5); k = t * 8; p = A([np.interp(k, range(9), rp[:, z]) for z in range(3)]); mo = A([np.interp(k, range(9), rm[:, z]) for z in range(3)]); fan = (t - .42) * 1.1; l = ln * (.65 + .35 * math.sin(PI * min(1, t * .9 + .1))) * (.85 + .3 * rng.random()); d0 = unit(A([sd * fan, .12 * upr, 1.])); d1 = unit(A([sd * fan * 1.2, .95 * upr, .75])); S.add([p, p + d0 * l * .5, p + d0 * l * .5 + d1 * l * .5], [unit(A([0, upr * .8, .6]))] * 3, .00075, A([.03, .024, .02]) if not grey else base * .5, ao0=1, morph=mo, tip=.2)
    if c.get('stache'):
        big = c['stache'] == 2
        for i in range(620 if big else 420):
            x = rng.normal() * .012; 
            if abs(x) > (.0300 if big else .026): continue
            y = -.0725 + .0135 - .010 * (abs(x) / .029) ** 2 + (.0050 if big else .0035) * (rng.random() * 2 - 1.); q = at(x, y)
            if q is None: continue
            p, n = q; s_ = 1 if x > 0 else -1; dr = unit(A([s_ * (.35 + abs(x) * 40), -.9, .15])); dr = unit(dr - n * (dr @ n)); l = (.011 if big else .0075) * (.7 + .5 * rng.random()); S.add([p, p + dr * l * .5 + n * .0022, p + dr * l + n * .0012], [n, n, n], .0011, col() if rng.random() > .25 or not grey else base * .45, ao0=.6, tip=.2)
    return at
def ball(S, p, r, col, lay=9, flat=1.):
    b = len(S.v)
    for i in range(6):
        for k in range(9): t, f = PI * i / 5, 2 * PI * k / 8; n = A([math.sin(t) * math.cos(f), math.cos(t), math.sin(t) * math.sin(f)]); S.v.append(p + n * r * A([1, 1, flat])); S.n.append(n); S.u.append((0, 0)); S.c.append(col); S.ao.append(1); S.m.append((0, 0, 0)); S.w.append(0)
    for i in range(5):
        for k in range(8): a = b + i * 9 + k; S.f += [[a, a + 1, a + 10], [a, a + 10, a + 9]]
