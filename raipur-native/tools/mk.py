"""Small mesh builder for the kit: every face carries a colour, a texture layer, and whether the instance colour tints it.
x = right, y = up, z = out of the wall. Faces are built counter-clockwise and written clockwise (Godot's front)."""
import math, bpy, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
L = dict(plaster=0, worn=1, concrete=2, brick=3, paver=4, stone=5, grass=6, paint=7, rust=8, wood=9, corrugated=10, bark=11, shutter=12, cloth=13, glass=14, sign=15, light=16, goods=17, chrome=18, rubber=19, body=20, carglass=21, skin=22)
hx = lambda s: np.array([int(s[i:i + 2], 16) for i in (0, 2, 4)]) / 255
def rotm(rx=0, ry=0, rz=0):
    a, b, c = (np.array([[1, 0, 0], [0, math.cos(rx), -math.sin(rx)], [0, math.sin(rx), math.cos(rx)]]), np.array([[math.cos(ry), 0, math.sin(ry)], [0, 1, 0], [-math.sin(ry), 0, math.cos(ry)]]), np.array([[math.cos(rz), -math.sin(rz), 0], [math.sin(rz), math.cos(rz), 0], [0, 0, 1]]))
    return b @ a @ c
class M:
    def __init__(s): s.f = []                                   # (points n*3, normals n*3, uv n*2, colour, layer, tint)
    def face(s, p, col=(1, 1, 1), lay='paint', tint=0, n=None, uv=None):
        p = np.asarray(p, float)
        if n is None:
            k = np.zeros(3)
            for i in range(len(p)): k += np.cross(p[i], p[(i + 1) % len(p)])
            l = np.linalg.norm(k)
            if l < 1e-10: return s
            n = np.tile(k / l, (len(p), 1))
        n = np.asarray(n, float)
        if uv is None:
            m = n.mean(0); a = np.abs(m); ax = int(a.argmax()) if a.max() > .05 else 1
            if a[1] > .7: uv = p[:, [0, 2]]
            else: t = np.array([m[2], 0, -m[0]]); t /= np.linalg.norm(t) or 1; uv = np.c_[p @ t, p[:, 1]]
        s.f.append((p, n, np.asarray(uv, float), np.asarray(col, float) if not isinstance(col, str) else hx(col), L[lay] if isinstance(lay, str) else lay, tint)); return s
    def box(s, c, d, col='ffffff', lay='paint', tint=0, r=None, skip='', bev=0):
        c, h = np.asarray(c, float), np.asarray(d, float) / 2; R = r if r is not None else np.eye(3)
        if bev:
            b = min(bev, h.min() * .9); P = []
            for ax in range(3):
                for sg in (-1, 1):
                    u, v = (ax + 1) % 3, (ax + 2) % 3; q = []
                    for a, e in ((-1, -1), (1, -1), (1, 1), (-1, 1)): w = np.zeros(3); w[ax] = sg * h[ax]; w[u] = a * (h[u] - b); w[v] = e * (h[v] - b); q.append(w)
                    s.face([R @ w + c for w in (q if sg > 0 else q[::-1])], col, lay, tint)
            for ax in range(3):
                u, v = (ax + 1) % 3, (ax + 2) % 3
                for a in (-1, 1):
                    for e in (-1, 1):
                        q = []
                        for t, k in ((-1, 0), (1, 0), (1, 1), (-1, 1)): w = np.zeros(3); w[ax] = t * (h[ax] - b); w[u] = a * (h[u] - (b if k else 0)); w[v] = e * (h[v] - (0 if k else b)); q.append(w)
                        s.face([R @ w + c for w in (q if a * e > 0 else q[::-1])], col, lay, tint)
            for a in (-1, 1):
                for b_ in (-1, 1):
                    for e in (-1, 1):
                        q = [np.array([a * h[0], b_ * (h[1] - b), e * (h[2] - b)]), np.array([a * (h[0] - b), b_ * h[1], e * (h[2] - b)]), np.array([a * (h[0] - b), b_ * (h[1] - b), e * h[2]])]
                        s.face([R @ w + c for w in (q if a * b_ * e > 0 else q[::-1])], col, lay, tint)
            return s
        V = lambda x, y, z: R @ (np.array([x, y, z]) * h) + c
        for k, q in dict(r=[(1, -1, 1), (1, -1, -1), (1, 1, -1), (1, 1, 1)], l=[(-1, -1, -1), (-1, -1, 1), (-1, 1, 1), (-1, 1, -1)], t=[(-1, 1, 1), (1, 1, 1), (1, 1, -1), (-1, 1, -1)], b=[(-1, -1, -1), (1, -1, -1), (1, -1, 1), (-1, -1, 1)], f=[(-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1)], k=[(1, -1, -1), (-1, -1, -1), (-1, 1, -1), (1, 1, -1)]).items():
            if k not in skip: s.face([V(*v) for v in q], col, lay, tint)
        return s
    def tube(s, pts, r, n=6, col='ffffff', lay='paint', tint=0, caps=True):
        """round bar along points; r one number or one per point"""
        pts = [np.asarray(p, float) for p in pts]; rr = r if np.ndim(r) else [r] * len(pts); rings = []; up = None
        for i, p in enumerate(pts):
            d = pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]; d = d / (np.linalg.norm(d) or 1)
            if up is None: up = np.array([0, 1., 0]) if abs(d[1]) < .9 else np.array([1., 0, 0])
            a = np.cross(up, d); a /= np.linalg.norm(a) or 1; b = np.cross(d, a); up = b
            rings.append([(p + (a * math.cos(t) + b * math.sin(t)) * rr[i], a * math.cos(t) + b * math.sin(t)) for t in np.linspace(0, 2 * math.pi, n + 1)])
        u = 0; ru = float(np.mean(rr))
        for i in range(len(pts) - 1):
            l = np.linalg.norm(pts[i + 1] - pts[i])
            for k in range(n):
                A, B, C, D = rings[i][k], rings[i][k + 1], rings[i + 1][k + 1], rings[i + 1][k]; c0, c1 = 2 * math.pi * ru * k / n, 2 * math.pi * ru * (k + 1) / n
                s.face([A[0], B[0], C[0], D[0]], col, lay, tint, [A[1], B[1], C[1], D[1]], [(c0, u), (c1, u), (c1, u + l), (c0, u + l)])
            u += l
        if caps and n > 2:
            s.face([q[0] for q in rings[0][:-1]][::-1], col, lay, tint); s.face([q[0] for q in rings[-1][:-1]], col, lay, tint)
        return s
    def lathe(s, prof, n=12, c=(0, 0, 0), col='ffffff', lay='paint', tint=0, R=None):
        """turned shape; prof = [(radius, y)] from the bottom up"""
        R = np.eye(3) if R is None else R; c = np.asarray(c, float)
        nn = []
        for i in range(len(prof)):
            a, b = prof[max(i - 1, 0)], prof[min(i + 1, len(prof) - 1)]; d = np.array([b[1] - a[1], a[0] - b[0]]); nn.append(d / (np.linalg.norm(d) or 1))
        for i in range(len(prof) - 1):
            (r0, y0), (r1, y1) = prof[i], prof[i + 1]
            for k in range(n):
                t0, t1 = 2 * math.pi * k / n, 2 * math.pi * (k + 1) / n; P, N_, U = [], [], []
                for r, y, t, m in ((r0, y0, t1, nn[i]), (r0, y0, t0, nn[i]), (r1, y1, t0, nn[i + 1]), (r1, y1, t1, nn[i + 1])):
                    P.append(R @ np.array([r * math.cos(t), y, r * math.sin(t)]) + c); N_.append(R @ np.array([m[0] * math.cos(t), m[1], m[0] * math.sin(t)])); U.append((t * max(r0, r1), y))
                if r0 < 1e-6: P, N_, U = P[1:], N_[1:], U[1:]
                elif r1 < 1e-6: P, N_, U = P[:3], N_[:3], U[:3]
                s.face(P, col, lay, tint, N_, U)
        return s
    def grid(s, P, col='ffffff', lay='paint', tint=0, double=False, uvs=1, smooth=True):
        """smooth sheet through an array of points [i][j]; the front is the side where i x j points"""
        P = np.asarray(P, float); du = np.gradient(P, axis=0) if P.shape[0] > 1 else 0; dv = np.gradient(P, axis=1); N_ = np.cross(du, dv); l_ = np.linalg.norm(N_, axis=2, keepdims=True); N_ = np.where(l_ > 1e-9, N_ / np.maximum(l_, 1e-9), [0, 1, 0])
        for i in range(P.shape[0] - 1):
            for j in range(P.shape[1] - 1):
                ix = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]; p = [P[a] for a in ix]; n = [N_[a] for a in ix] if smooth else None; uv = [(a * uvs / (P.shape[0] - 1), b * uvs / (P.shape[1] - 1)) for a, b in ix]
                s.face(p, col, lay, tint, n, uv)
                if double: s.face(p[::-1], col, lay, tint, [-q for q in n[::-1]] if n else None, uv[::-1])
        return s
    def add(s, o, c=(0, 0, 0), r=None, k=1, col=None):
        R = np.eye(3) if r is None else r; K = np.ones(3) * k
        for p, n, uv, c_, l, t in o.f: m = (n / K) @ R.T; s.f.append(((p * K) @ R.T + np.asarray(c, float), m / np.maximum(np.linalg.norm(m, axis=1, keepdims=True), 1e-9), uv, c_ if col is None else (hx(col) if isinstance(col, str) else np.asarray(col)), l, t))
        return s
    def mirror(s):
        o = M(); F = np.array([-1, 1, 1.])
        for p, n, uv, c, l, t in s.f: o.f.append(((p * F)[::-1], (n * F)[::-1], uv[::-1], c, l, t))
        return o
    def thin(s, cell):
        """a light copy for far away: points that share a small cube become one, faces that collapse are left out"""
        q = {}; key = lambda a: tuple(np.floor(a / cell + .5).astype(int)); o = M(); seen = set()
        for f in s.f:
            for a in f[0]: q.setdefault(key(a), []).append(a)
        at = {k: np.mean(v, 0) for k, v in q.items()}
        for p, n, uv, c, l, t in s.f:
            ks = [key(a) for a in p]
            for j in range(1, len(ks) - 1):
                ix = (0, j, j + 1); w = [ks[i] for i in ix]
                if len(set(w)) < 3: continue
                P = np.array([at[k] for k in w]); m = np.cross(P[1] - P[0], P[2] - P[0]); a = np.linalg.norm(m); d = (frozenset(w), bool(m @ n.mean(0) > 0))
                if a < cell * cell * .15 or d in seen: continue
                seen.add(d); m /= a; m = m if m @ n.mean(0) > -.2 else -m; N_ = m + n[list(ix)] * .8; o.f.append((P, N_ / np.linalg.norm(N_, axis=1, keepdims=True), uv[list(ix)], c, l, t))
        return o
    def tris(s): return sum(len(f[0]) - 2 for f in s.f)
    def arrays(s, ao=48, reach=1.2, ground=True, ext=None, soft=1):
        """merged arrays with ambient shade in the colour's alpha"""
        V, N_, U, C, E, I, seen = [], [], [], [], [], [], {}
        for p, n, uv, c, l, t in s.f:
            ix = []
            for a, b, u in zip(p, n, uv):
                k = (*np.round(a, 4), *np.round(b, 2), *np.round(u, 3), *np.round(c, 2), l, t)
                if k not in seen: seen[k] = len(V); V.append(a); N_.append(b); U.append(u); C.append(c); E.append((l, t))
                ix.append(seen[k])
            for j in range(1, len(ix) - 1): I.append((ix[0], ix[j + 1], ix[j]))
        V, N_, U, C, E, I = (np.array(x, float) for x in (V, N_, U, C, E, I)); A = np.ones(len(V))
        if ao:
            vs, fs = [Vector(v) for v in V], [tuple(int(k) for k in t) for t in I]
            if ground is not False: b = len(vs); y = V[:, 1].min() if ground is True else ground; vs += [Vector(v) for v in ((-20, y, -20), (20, y, -20), (20, y, 20), (-20, y, 20))]; fs += [(b, b + 2, b + 1), (b, b + 3, b + 2)]
            if ext: # a wall behind the piece
                b = len(vs); vs += [Vector(v) for v in ((-9, -9, -.001), (9, -9, -.001), (9, 9, -.001), (-9, 9, -.001))]; fs += [(b, b + 1, b + 2), (b, b + 2, b + 3)]
            T = BVHTree.FromPolygons(vs, fs); g = (1 + 5 ** .5) / 2
            D = np.array([(math.sqrt(1 - ((i + .5) / ao) ** 2) * math.cos(2 * math.pi * i / g), (i + .5) / ao, math.sqrt(1 - ((i + .5) / ao) ** 2) * math.sin(2 * math.pi * i / g)) for i in range(ao)]); W = D[:, 1]
            cache = {}
            for i in range(len(V)):
                n = N_[i]; kk = (*np.round(V[i], 3), *np.round(n, 1))
                if kk not in cache:
                    t = np.cross(n, (1, 0, 0) if abs(n[0]) < .8 else (0, 1, 0)); t /= np.linalg.norm(t); b = np.cross(n, t); dirs = D[:, :1] * t + D[:, 1:2] * n + D[:, 2:] * b; o = Vector(V[i] + n * .012); h = 0
                    for d, w in zip(dirs, W):
                        r = T.ray_cast(o, Vector(d), reach)
                        if r[0] is not None: h += w * (1 - (r[3] / reach) ** 1.0 * .8)
                    cache[kk] = 1 - soft * h / W.sum()
                A[i] = cache[kk]
        return dict(v=V, n=N_, uv=U, c=np.c_[C, A], e=E, i=I.astype(int))
