#!/usr/bin/env python3
"""Makes the people: Indian bodies from MakeHuman's free base, clothes cut from its helper shapes, hair, faces and all movements.
python people.py <mpfb2 data folder>   writes game/data/people/{people.bin, people.json, poses.bin, skin.webp}"""
import sys, json, math, random
from pathlib import Path
import bpy, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from PIL import Image, ImageFilter
from human import Base
import hero, gzip
OUT = Path(__file__).resolve().parent.parent / 'game/data/people'; OUT.mkdir(parents=True, exist_ok=True); PI = math.pi; A = np.array
hx = lambda s: A([int(s[i:i + 2], 16) for i in (0, 2, 4)]) / 255
LAY = dict(skin=0, cloth=1, check=2, saree=3, hair=4, leather=5, denim=6, plain=7, strands=8, gold=9)        # patterns known to person.gdshader
BONES = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'head'] + [b + s for s in ('_l', '_r') for b in ('clavicle', 'upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot', 'ball')]
IX = {b: i for i, b in enumerate(BONES)}; unit = lambda v: v / (np.linalg.norm(v) or 1)
def rot(ax, a):
    x, y, z = unit(A(ax, float)); c, s = math.cos(a), math.sin(a); K = A([[0, -z, y], [z, 0, -x], [-y, x, 0]]); return np.eye(3) + s * K + (1 - c) * K @ K
smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def noise(p, f, seed=0):
    p = p * f; return (np.sin(p[:, 0] * 1.7 + seed + 1.3 * np.sin(p[:, 1] * 1.1 + seed)) + np.sin(p[:, 1] * 2.1 + 1.7 * np.sin(p[:, 2] * 1.3 + seed * 2)) + np.sin(p[:, 2] * 1.9 + 1.1 * np.sin(p[:, 0] * 1.7 + 3)))/ 3

# ------------------------------------------------------------------ body
class Body:
    def __init__(s, B, V, M=None):
        s.B, s.V, s.M = B, V.copy(), np.zeros_like(V) if M is None else M; s.W = np.zeros((len(V), len(BONES))); s.J = {k: B.joint(V, k) for k in B.parent if k != 'Root'}
        R = {}                                                     # relaxed fingers
        for sd, sg in (('_l', 1), ('_r', -1)):
            h = s.J['hand' + sd]; n = unit(np.cross(s.J['pinky_01' + sd] - h, s.J['index_01' + sd] - h)) * sg
            for f in ('index', 'middle', 'ring', 'pinky', 'thumb'):
                d = unit(s.J[f'{f}_02{sd}'] - s.J[f'{f}_01{sd}']); ax = np.cross(d, n); pR, pp = np.eye(3), s.J[f'{f}_01{sd}']
                for i, a in ((1, .30), (2, .50), (3, .35)):
                    b = f'{f}_0{i}{sd}'; rp = s.J[b]; pos = pp if i == 1 else prevpos + pR @ (rp - prev); pR = pR @ rot(ax, a * (.5 if f == 'thumb' else 1)); R[b] = (pR, rp, pos); prev, prevpos = rp, pos
        new = np.zeros_like(V); tot = np.zeros(len(V))
        for b, l in B.w.items():
            if not l: continue
            i = A([x[0] for x in l]); k = A([x[1] for x in l]); q = V[i]
            if b in R: m, r, p = R[b]; q = (q - r) @ m.T + p
            new[i] += q * k[:, None]; tot[i] += k; t = b if b in IX else ('hand' + b[-2:] if b != 'Root' else 'pelvis'); s.W[i, IX[t]] += k
        ok = tot > 1e-6; s.V[ok] = new[ok] / tot[ok, None]; s.W[ok] /= s.W[ok].sum(1, keepdims=True); s.W[~ok, 0] = 1
        s.g = {g: [i for i in range(len(B.F)) if B.G[i] == g] for g in ('body', 'helper-tights', 'helper-skirt', 'helper-hair', 'helper-l-eye', 'helper-r-eye', 'helper-upper-teeth', 'helper-lower-teeth')}
        s.H = s.V[sorted({v for i in s.g['body'] for v in B.F[i]})][:, 1].max()
    def part(s, g, keep=None, uv=False):
        """faces of one group, as their own small mesh"""
        F = [s.B.F[i] for i in s.g[g]]; FT = [s.B.FT[i] for i in s.g[g]]
        if keep is not None: k = [all(keep[v] for v in f) for f in F]; F = [f for f, a in zip(F, k) if a]; FT = [f for f, a in zip(FT, k) if a]
        ids = sorted({v for f in F for v in f}); m = {v: i for i, v in enumerate(ids)}; P = Part(s.V[ids].copy(), [[m[v] for v in f] for f in F], s.W[ids].copy()); P.m = s.M[ids]
        if uv: P.luv = [[s.B.T[t] for t in f] for f in FT]
        return P
class Part:
    def __init__(s, v, f, w): s.v, s.f, s.w, s.luv, s.lay, s.tint, s.col = v, f, w, None, 'cloth', 1, None
    def normals(s):
        n = np.zeros_like(s.v)
        for f in s.f:
            k = np.cross(s.v[f[2]] - s.v[f[0]], s.v[f[3 if len(f) > 3 else 0]] - s.v[f[1]])
            for i in f: n[i] += k
        return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
    def relax(s, it, k=.5, hold=None):
        nb = [set() for _ in s.v]
        for f in s.f:
            for a, b in zip(f, f[1:] + f[:1]): nb[a].add(b); nb[b].add(a)
        nb = [list(x) or [i] for i, x in enumerate(nb)]; m = np.ones(len(s.v)) if hold is None else 1 - hold
        for _ in range(it): av = A([s.v[x].mean(0) for x in nb]); s.v += (av - s.v) * (k * m)[:, None]
        return s
    def puff(s, d): s.v += s.normals() * (d[:, None] if np.ndim(d) else d); return s
    def set(s, lay, tint=1, col=None): s.lay, s.tint, s.col = lay, tint, col; return s
    def clip(s, g):
        """cuts the mesh exactly where g crosses zero and keeps the side where g > 0"""
        v, w, new, f2 = list(s.v), list(s.w), {}, []
        for f in s.f:
            if all(g[i] <= 0 for i in f): continue
            q = []
            for a, b in zip(f, f[1:] + f[:1]):
                if g[a] > 0: q.append(a)
                if (g[a] > 0) != (g[b] > 0):
                    k = (min(a, b), max(a, b))
                    if k not in new: t = np.clip(g[k[0]] / (g[k[0]] - g[k[1]]), .03, .97); new[k] = len(v); v.append(s.v[k[0]] * (1 - t) + s.v[k[1]] * t); w.append(s.w[k[0]] * (1 - t) + s.w[k[1]] * t)
                    q.append(new[k])
            if len(q) > 2: f2.append(q)
        s.v, s.w, s.f = A(v), A(w), f2; return s
    def rip(s, mask):
        """cuts the faces off where every corner is masked, and straightens the edge"""
        s.f = [f for f in s.f if not all(mask[v] for v in f)]; return s
def outside(S, T, rows, gap):
    """lifts the points of S that `rows` names until they lie `gap` outside of T"""
    t = BVHTree.FromPolygons([Vector(v) for v in T.v], T.f); c = A([T.v[:, 0].mean(), 0, T.v[:, 2].mean()])
    for i in np.where(rows)[0]:
        q = S.v[i]; d = A([q[0] - c[0], 0, q[2] - c[2]]); l = np.linalg.norm(d); d = d / (l or 1); o = A([c[0], q[1], c[2]]); h = t.ray_cast(Vector(o + d * .6), Vector(-d), .6)
        if h[0] is not None and (r := .6 - h[3] + gap) > l: S.v[i] = o + d * r
def join(a, b, r=.012):
    P = Part(np.r_[a.v, b.v], a.f + [[i + len(a.v) for i in f] for f in b.f], np.r_[a.w, b.w]); return P
def sheet(G, w, lay, tint, thick=True):
    """grid of points [i][j] with weights -> two-sided cloth"""
    n, m = G.shape[:2]; f = [[i * m + j, i * m + j + 1, (i + 1) * m + j + 1, (i + 1) * m + j] for i in range(n - 1) for j in range(m - 1)]; v = G.reshape(-1, 3); k = len(v)
    P = Part(np.r_[v, v], f + [[a + k for a in q[::-1]] for q in f], np.r_[w, w]); P.v[k:] -= P.normals()[:k] * .004 * -1 * 0; P.two = k; return P.set(lay, tint)

def dress(B, c):
    """one person -> list of parts"""
    R = random.Random(c['seed']); hi = c.get('_hero'); lite = c.get('_lite'); V_ = B.body(c['sex'], c['age'], c.get('fat', 0), c.get('mus', 0), c.get('tall', 0), c.get('extra', {})); U = lambda *n: sum(hero.face_unit(B, B.src.parent / 'faceunits01/targets/faceunits', x + sd) for x in n for sd in ('Left', 'Right')); V_ += U('eyeBlink') * c.get('lids', .17 if c['sex'] == 'female' else .06) + U('mouthSmile') * c.get('smile', .22); blink = U('eyeBlink') * (1 - c.get('lids', .17 if c['sex'] == 'female' else .06)); jaw = hero.face_unit(B, (B.src.parent / 'faceunits01/targets/faceunits'), 'jawOpen') * .30; o = Body(B, V_, blink + jaw); o.at = None; drop_ = None; V, J, H = o.V, o.J, o.H; parts = []; wear = c['wear']
    arm = lambda P: sum(P.w[:, IX[b + s]] for b in ('upperarm', 'lowerarm', 'hand') for s in ('_l', '_r')); crotch = J['thigh_l'][1] - .075 * H / 1.65; waist = J['spine_01'][1] + .03; neck = J['neck_01'][1]
    def along(P, a, b): # 0..1 along a limb, both sides
        t = np.zeros(len(P.v))
        for s in ('_l', '_r'): q, d = J[a + s], J[b + s] - J[a + s]; k = ((P.v - q) @ d) / (d @ d); m = P.v[:, 0] > 0 if s == '_l' else P.v[:, 0] <= 0; t[m] = k[m]
        return t
    shy = J['upperarm_l'][1]
    def nline(v, more=0.): # height of the neck opening
        az = np.abs(np.arctan2(v[:, 0], v[:, 2] - J['neck_01'][2])); deep = c.get('deep', .070 if c['sex'] == 'female' else (.0 if c.get('collar') else .022)); return neck + (.014 if c.get('collar') else .012 if c['sex'] == 'male' else .002) - deep * smooth(1.35, .15, az) - more
    def edge_(T):
        cnt = {}
        for f in T.f:
            for a, b in zip(f, f[1:] + f[:1]): k = (min(a, b), max(a, b)); cnt[k] = cnt.get(k, 0) + 1
        h = np.zeros(len(T.v)); T.rim = [k for k, n in cnt.items() if n == 1 and T.v[k[0], 1] > neck - .13 and abs(T.v[k[0], 0]) < .125]
        for k in T.rim: h[list(k)] = 1
        return h
    def top(sleeve, hem, loose, lay, tint, collar=True, flare=0., col=None):
        """shirt, kurta or blouse: sleeve 0..2 (1 = elbow), hem = height of its lower edge"""
        S0 = o.part('helper-skirt'); yj = min(S0.v[:, 1].max(), waist) - .02; T = o.part('helper-tights'); up, lo = along(T, 'upperarm', 'lowerarm'), along(T, 'lowerarm', 'hand'); out = arm(T) > .5; far = np.where(out, np.where(up < 1, up, 1 + lo), 0)
        T.rip((far > sleeve) | (T.v[:, 1] < (yj - .05 if hem < yj else hem)) | (T.v[:, 1] > neck + .09)); T.clip(nline(T.v) - T.v[:, 1]); up, lo = along(T, 'upperarm', 'lowerarm'), along(T, 'lowerarm', 'hand'); out = arm(T) > .5; far = np.where(out, np.where(up < 1, up, 1 + lo), 0); T.relax(2 if hi else 4, .5, edge_(T)); d = np.full(len(T.v), loose); d = np.where(out, loose * (.55 + .6 * smooth(.15, .6, far)) + .004, d); d *= (smooth(.0, .09, nline(T.v) - T.v[:, 1]) * .85 + .15) * (1 - .55 * smooth(shy - .07, shy + .0, T.v[:, 1]))
        T.puff(d); T.v += T.normals() * (noise(T.v * A([1, .45, 1]), 24, c['seed']) * .0055 * smooth(neck, neck - .15, T.v[:, 1]))[:, None]
        if hem < yj:
            S = S0; y0 = S.v[:, 1].copy(); S.rip(y0 < hem - .03); S.relax(2); ang = np.arctan2(S.v[:, 0], S.v[:, 2]); drop = np.clip((yj - S.v[:, 1]) / max(yj - hem, .05), 0, 1.1); S.puff(loose + .004 + flare * drop + .010 * drop * np.sin(ang * 7 + 1.5 * np.sin(ang * 2 + c['seed'])) ); S.v[:, 1] = np.maximum(S.v[:, 1], hem)
            t = BVHTree.FromPolygons([Vector(v) for v in T.v], T.f); kk = smooth(yj - .09, yj - .01, S.v[:, 1])
            for i in np.where(kk > 0)[0]:
                p = t.find_nearest(Vector(S.v[i]))
                if p[0]: S.v[i] = S.v[i] * (1 - kk[i]) + (A(p[0]) + A(p[1]) * (.0035 * (1 if p[1].dot(Vector((S.v[i][0], 0, S.v[i][2] - J['spine_01'][2]))) > 0 else -1))) * kk[i]
            outside(S, T, S.v[:, 1] > yj - .10, .0012); low = T.v[:, 1] < yj - .015; T.v[low] -= T.normals()[low] * .004
            k_ = T.rim; T = join(T, S); T.rim = k_
        T.rims = [(T.v[a].copy(), T.v[b].copy()) for a, b in T.rim]
        return T.set(lay, tint, col)
    def legs(hem, cut, lay, tint, top_y=None, col=None, knee=.02):
        T = o.part('helper-tights'); sh_ = wear.get('shirt', (0, 9))[1]; top_y = sh_ + .10 if sh_ < waist else None; T.f = [f for f in T.f if not any(arm(T)[v] > .3 for v in f)] if 0 else T.f; am = arm(T) > .3; T.f = [f for f in T.f if not any(am[v] for v in f)]; T.rip((T.v[:, 1] < hem) | (T.v[:, 1] > (top_y or waist + .04))); T.relax(4); T.puff(.012); leg = T.v[:, 1] < crotch
        for s, sg in (('_l', 1), ('_r', -1)):
            m = leg & (T.v[:, 0] * sg > 0); a, k, f = J['thigh' + s], J['calf' + s], J['foot' + s]; y = T.v[m, 1]; ax = np.where((y > k[1])[:, None], a + (k - a) * ((a[1] - y) / (a[1] - k[1]))[:, None], k + (f - k) * ((k[1] - y) / (k[1] - f[1]))[:, None]); r = T.v[m] - ax; r[:, 1] = 0; l = np.linalg.norm(r, axis=1); q = smooth(crotch, crotch - .25, y)
            r2 = np.maximum(l, l * (1 - q) + q * (cut + .012 * smooth(.35, .05, y) * np.sin(y * 70))); T.v[m] += r * ((r2 / np.maximum(l, 1e-6) - 1))[:, None]; T.v[m, 0] = np.where(T.v[m, 0] * sg < .006, .006 * sg, T.v[m, 0])
        T.v += T.normals() * (noise(T.v * A([1, .5, 1]), 26, c['seed'] + 3) * .005)[:, None]; T.v[:, 1] = np.maximum(T.v[:, 1], hem - .005); return T.set(lay, tint, col)
    cover = []                                                              # cloth that later sheets lie on
    sh = J['upperarm_l'][1]; ch = J['spine_03'][1]
    def drape(pts, width, rows, offs, lay, tint, pleat=.008, hang=True):
        """a strip that lies on body and clothes: pts = (angle, height) along its middle, angle 0 = front, + = the person's left"""
        vs, fs = [], []
        for P in cover: b = len(vs); vs += [Vector(v) for v in P.v]; fs += [[i + b for i in f] for f in P.f]
        t = BVHTree.FromPolygons(vs, fs); pts = A(pts, float); s = np.linspace(0, len(pts) - 1, rows * 2); mid = np.c_[np.interp(s, range(len(pts)), pts[:, 0]), np.interp(s, range(len(pts)), pts[:, 1])]; w_ = np.interp(s, range(len(pts)), width if np.ndim(width) else [width] * len(pts)); G = np.zeros((len(mid), rows, 3)); dirs = {}
        for i, (an, y) in enumerate(mid):
            d = mid[min(i + 1, len(mid) - 1)] - mid[max(i - 1, 0)]; d = unit(d * A([.16, 1])); side = A([-d[1] / .16, d[0]])
            for j in range(rows):
                k = (j / (rows - 1) - .5) * w_[i]; a, yy = an + side[0] * k, min(y + side[1] * k, neck + .02); c0 = A([0, yy, J['spine_02'][2]]); dr = A([math.sin(a), 0, math.cos(a)]); h = t.ray_cast(Vector(c0 + dr * .8), Vector(-dr), .8)
                r = (h[0] - Vector(c0)).length if h[0] else .09; G[i, j] = c0 + dr * (r + offs + pleat * math.sin(j * 2.6)); dirs[i, j] = (c0, dr, r + offs * .7)
        for _ in range(3): G[1:-1] = G[1:-1] * .4 + (G[:-2] + G[2:]) * .3
        for i, j in np.ndindex(G.shape[:2]):
            q = G[i, j]; c0 = A([0, q[1], J['spine_02'][2]]); dr = unit(A([q[0], 0, q[2] - c0[2]])); h = t.ray_cast(Vector(c0 + dr * .8), Vector(-dr), .8)
            if h[0] is not None: G[i, j] = c0 + dr * max(np.linalg.norm(q - c0), (h[0] - Vector(c0)).length + offs * .8 + pleat * .5 * math.sin(j * 2.6))
        for _ in range(3): # never under the cloth below it
            for i, j in np.ndindex(G.shape[:2]):
                h = t.find_nearest(Vector(G[i, j]))
                if h[0] is not None and h[3] < .08 and (d := float((G[i, j] - A(h[0])) @ A(h[1]))) < offs * .75: G[i, j] = G[i, j] + A(h[1]) * (offs * .8 - d)
            G[1:-1, 1:-1] = G[1:-1, 1:-1] * .7 + (G[:-2, 1:-1] + G[2:, 1:-1] + G[1:-1, :-2] + G[1:-1, 2:]) * .075
        return G
    def trimmed(P, room=.030):
        """a draped sheet ends at the side of the body instead of following the arm"""
        cv = np.concatenate([x.v for x in cover]); ca = np.concatenate([arm(x) for x in cover]); ys = np.linspace(.3, H, 60); cv = cv[ca < .35]; lim = A([max([abs(cv[np.abs(cv[:, 1] - y) < .03][:, 0]).max() if (np.abs(cv[:, 1] - y) < .03).any() else .12, .10]) for y in ys]); lim = np.convolve(np.pad(lim, 2, 'edge'), np.ones(5) / 5, 'valid')
        k = P.two; P.v, P.w, P.two = P.v[:k], P.w[:k], 0; P.f = [f for f in P.f if max(f) < k]; P.clip(np.interp(P.v[:, 1], ys, lim) + room - np.abs(P.v[:, 0]))
        a = arm(P); q = a > 0; w = P.w
        for s_ in ('_l', '_r'): x = sum(w[:, IX[b + s_]] for b in ('upperarm', 'lowerarm', 'hand')); k_ = smooth(sh - .14, sh - .02, P.v[:, 1]); w[:, IX['clavicle' + s_]] += x * .8 * k_; w[:, IX['upperarm' + s_]] = x * .2 * k_; w[:, IX['spine_02']] += x * (1 - k_); w[:, IX['lowerarm' + s_]] = w[:, IX['hand' + s_]] = 0
        m = P.v[:, 1] > crotch - .05
        for s_ in ('_l', '_r'): x = sum(w[m, IX[b + s_]] for b in ('calf', 'foot', 'ball')); w[m, IX['calf' + s_]] = w[m, IX['foot' + s_]] = w[m, IX['ball' + s_]] = 0; x = x + w[m, IX['thigh' + s_]]; w[m, IX['thigh' + s_]] = x * .35; w[m, IX['pelvis']] += x * .65
        if not hi: n = len(P.v); P.f = P.f + [[i + n for i in f[::-1]] for f in P.f]; P.v, P.w = np.r_[P.v, P.v], np.r_[P.w, P.w]
        return P
    def near(G, src):
        P = G.reshape(-1, 3); S = np.concatenate([x.v for x in src]); W = np.concatenate([x.w for x in src]); return A([W[np.argsort(((S - p) ** 2).sum(1))[:4]].mean(0) for p in P])
    # ---- clothes
    if 'shirt' in wear: T = top(*wear['shirt'][:3], *wear['shirt'][3:5], **(wear['shirt'][5] if len(wear['shirt']) > 5 else {})); parts.append(T); cover.append(T)
    if 'legs' in wear: T = legs(*wear['legs']); parts.append(T); cover.append(T)
    if 'skirt' in wear:
        hem, flare, lay, tint = wear['skirt']; S = o.part('helper-skirt'); lowest = S.v[:, 1].min(); k = np.clip((waist - S.v[:, 1]) / (waist - lowest), 0, 1); S.v[:, 1] = np.where(S.v[:, 1] < waist, waist - (waist - S.v[:, 1]) * (waist - hem) / (waist - lowest), S.v[:, 1]); S.rip(S.v[:, 1] > waist + .075); S.v[:, 1] = np.minimum(S.v[:, 1], waist + .07); S.relax(3); ang = np.arctan2(S.v[:, 0], S.v[:, 2]); fr = np.exp(-(ang / .5) ** 2)
        S.puff(.014 + flare * k + k ** .6 * (.013 * np.sin(ang * 26) * fr + .010 * np.sin(ang * 9 + 1.2 * np.sin(ang * 3)) * (1 - fr)) + .012 * fr); cover and outside(S, cover[0], S.v[:, 1] > waist - .08, .008); parts.append(S.set(lay, tint)); cover.append(S)
    sh = J['upperarm_l'][1]; ch = J['spine_03'][1]
    if 'pallu' in wear: # from the right hip over the chest, across the left shoulder and down the back
        G = drape([(-1.5, waist - .02), (-.75, waist + .06), (-.15, ch - .02), (.55, sh - .06), (1.05, sh + .05), (2.1, sh + .03), (2.65, ch), (2.75, waist), (2.8, crotch - .05), (2.8, crotch - .28)], [.10, .24, .28, .20, .15, .16, .24, .28, .30, .30], 9 if not hi else 15, .032 if hi else .027, 'saree', 1); parts.append(trimmed(sheet(G, near(G, cover), 'saree', 1))); parts[-1].pallu = True
    if 'dupatta' in wear: # over the left shoulder
        G = drape([(.45, waist - .10), (.42, waist + .04), (.42, ch), (.62, sh - .04), (1.15, sh + .05), (2.1, sh + .04), (2.6, ch), (2.7, waist), (2.72, crotch)], [.26, .24, .20, .16, .13, .14, .20, .26, .28], 7 if not hi else 11, .026 if hi else .021, 'cloth', 2); parts.append(trimmed(sheet(G, near(G, cover), 'saree', 2)))
    if 'scarf' in wear: # both ends down the back
        G = drape([(-2.75, waist + .02), (-2.7, ch), (-2.2, sh + .035), (-1.25, sh + .045), (-.80, sh - .03), (-.34, ch + .035), (0, ch + .012), (.34, ch + .035), (.80, sh - .03), (1.25, sh + .045), (2.2, sh + .035), (2.7, ch), (2.75, waist + .02)], [.20, .18, .13, .11, .11, .12, .125, .12, .11, .11, .13, .18, .20], 13, .024 if hi else .016, 'plain', 2, .007); P = trimmed(sheet(G, near(G, cover), 'cloth', 2)); parts.append(P); P.over = True
    if 'trim' in wear: # a band round the neck and down the front, with small buttons
        t = BVHTree.FromPolygons([Vector(v) for v in cover[0].v], cover[0].f); nk_ = neck - (.074 if c['sex'] == 'female' else .052); rows = []
        for y, x0, x1 in [(nk_ - i * .012, -.0135, .0135) for i in range(12 if c['sex'] == 'female' else 20)]: r_ = [t.ray_cast(Vector((x, y, 1)), Vector((0, 0, -1)), 2)[0] for x in np.linspace(x0, x1, 5)]; rows.append([(q.x, q.y, q.z + .004) for q in r_] if all(r_) else None)
        rows = A([q for q in rows if q is not None]); P = sheet(rows, near(rows, cover), 'plain', 2 if c['sex'] == 'female' else 1); P.raw = True; parts.append(P)
        if hi:
            S = hero.Strands()
            for k in range(1, len(rows) - 1, 5): hero.ball(S, rows[k, 2] + A([0, 0, .0012]), .0042, A([.80, .76, .68]), flat=.4)
            w = np.zeros((len(S.v), len(BONES))); w[:, IX['spine_03']] = 1; P = Part(A(S.v), S.f, w).set('gold', 3, 'ffffff'); P.S = S; parts.append(P)
    if 'gamcha' in wear: G = drape([(-.42, waist + .06), (-.44, ch - .03), (-.62, sh), (-1.1, neck - .005), (-2.2, neck + .01), (-3.14, neck + .01), (-4.08, neck + .01), (-5.18, neck - .005), (-5.66, sh), (-5.84, ch - .03), (-5.86, waist + .02)], [.10, .10, .09, .07, .07, .07, .07, .07, .09, .10, .10], 6 if not hi else 11, .027 if hi else .020, 'check', 2, .009 if hi else .008); parts.append(trimmed(sheet(G, near(G, cover), 'check', 2)))
    if c.get('collar'):
        n_ = 33 if hi else 17; prof = ((lambda fr: -.004, .007), (lambda fr: .038 - .026 * fr, .005), (lambda fr: .042 - .027 * fr, .010), (lambda fr: .004 - .030 * smooth(.80, 1, fr), .017)); G = np.zeros((4, n_, 3)); vs = [Vector(v) for v in V]; t = BVHTree.FromPolygons(vs, [B.F[i] for i in o.g['body']]); cz0 = J['neck_01'][2] + .01
        for j in range(n_):
            a = PI + (j / (n_ - 1) * 2 - 1) * (PI - .14); dr = A([math.sin(a), 0, math.cos(a)]); front = max(0, math.cos(a))
            for i, (fy, off) in enumerate(prof): y = neck + fy(front); k0 = Vector((0, y, cz0)); h = t.ray_cast(k0 + Vector(dr * .3), Vector(-dr), .3); G[i, j] = A([0, y, cz0]) + dr * (((h[0] - k0).length if h[0] else .06) + off + (.004 * front ** 5 if i == 3 else 0))
        w = np.zeros((4 * n_, len(BONES))); w[:, IX['spine_03']] = .6; w[:, IX['neck_01']] = .4; P = sheet(G, w, wear['shirt'][3], wear['shirt'][4]); P.raw = True; parts.append(P)
    # ---- skin that shows
    bare = np.zeros(len(V), bool); hy = J['head'][1]; W = o.W; idx = lambda b: W[:, IX[b + '_l']] + W[:, IX[b + '_r']]; tmp = Part(V, [], W); up, lo = along(tmp, 'upperarm', 'lowerarm'), along(tmp, 'lowerarm', 'hand'); armv = arm(tmp) > .5; far = np.where(armv, np.where(up < 1, up, 1 + lo), 0); sl = wear.get('shirt', (0,))[0]
    bare |= armv & (far > sl - .12); bare |= (V[:, 1] > neck - (.05 if c['sex'] == 'male' else .15)) & ~armv; feet = (idx('foot') + idx('ball')) > .4; low = wear['legs'][0] if 'legs' in wear else wear['skirt'][0]; bare |= (V[:, 1] < low + .06) & ~armv
    if 'pallu' in wear: bare |= (V[:, 1] > waist - .02) & (V[:, 1] < ch) & ~armv
    if c.get('shoes'): bare &= ~feet
    S = o.part('body', bare, uv=True); S.set('skin', 3); parts.append(S); hd = S.w[:, IX['head']] + S.w[:, IX['neck_01']] * .6; S.keep = np.clip(hd + .15 * (S.v[:, 1] > 0), 0, 1)
    for e in ('helper-l-eye', 'helper-r-eye'): E_ = o.part(e, uv=True); E_.set('skin', 3); E_.eye = True; parts.append(E_)
    if c.get('shoes'): F = o.part('helper-tights'); F.rip(F.v[:, 1] > J['foot_l'][1] + .02); F.relax(4); F.puff(.010); F.v[:, 1] = np.maximum(F.v[:, 1], 0); parts.append(F.set('leather', 0, c['shoes']))
    else: # chappals: a sole under each foot and a strap
        for s, sg in (('_l', 1), ('_r', -1)):
            m = feet & (V[:, 0] * sg > 0); q = V[m]; z0, z1 = q[:, 2].min() - .008, q[:, 2].max() + .01; cx = lambda z: np.median(q[np.abs(q[:, 2] - z) < .03][:, 0]); n = 14; ring = []
            for i in range(n): a = 2 * PI * i / n; z = (z0 + z1) / 2 + (z1 - z0) / 2 * math.cos(a); ring.append((cx(np.clip(z, z0 + .03, z1 - .03)) + (.043 if z > (z0 + z1) / 2 else .034) * math.sin(a), z))
            vv = [(x, y, z) for y in (-.012, .004) for x, z in ring]; f = [list(range(n, 2 * n))] + [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)]; w = np.zeros((2 * n, len(BONES))); z_ = A([r[1] for r in ring] * 2); fz = J['ball' + s][2]; k = smooth(fz - .03, fz + .03, z_); w[:, IX['foot' + s]] = 1 - k; w[:, IX['ball' + s]] = k
            P = Part(A(vv), f, w).set('leather', 0, c.get('sole', '3a2418')); P.raw = True; parts.append(P)
            G = np.zeros((2, 7, 3)); yb = J['ball' + s]
            for i, dz in enumerate((-.030, .0)):
                for j in range(7): t = j / 6 * 2 - 1; x = cx(yb[2]) + t * .047; top_ = q[(np.abs(q[:, 2] - yb[2] - dz) < .012) & (np.abs(q[:, 0] - x) < .012)]; G[i, j] = (x, (top_[:, 1].max() if len(top_) else .01) + .004, yb[2] + dz)
            w = np.zeros((14, len(BONES))); w[:, IX['foot' + s]] = 1; P = sheet(G, w, 'leather', 0); P.col = c.get('sole', '3a2418'); P.raw = True; parts.append(P)
        for P in parts: P.v[:, 1] += .012
        V[:, 1] += .012
        o.J = {k: v + A([0, .012, 0]) for k, v in J.items()}; J = o.J
    if hi:
        S_, H_ = hero.hair(o, B, c, cover + [P for P in parts if getattr(P, 'over', 0)]); G_ = hero.Strands(); at = hero.face_hair(B, c, o.V, o.M, S_, H_); ey, fh, cz = H_.ey, H_.fh, H_.cz
        gold = A([.95, .62, .22]); red = A([.55, .02, .04]); jw = c.get('jewels', '')
        if 'bindi' in jw: q = at(0, .0265); hero.ball(G_, q[0], .0042 if 'big' in jw else .0026, red, flat=.25)
        if 'stud' in jw: q = at(.0135, -.041); q and hero.ball(G_, q[0], .0017, gold)
        if 'ears' in jw:
            sk = H_.skin
            for sd in (-1, 1):
                az = np.degrees(np.arctan2(sk[:, 0] * sd, sk[:, 2] - cz)); m = (az > 68) & (az < 118) & (sk[:, 1] < ey + fh * .1) & (sk[:, 1] > ey - fh * .50) & (np.linalg.norm(sk - H_.v, axis=1) > .0045); q = sk[m]; lobe = q[np.argsort(q[:, 1])[:5]].mean(0) + A([sd * .002, .003, .002]); hero.ball(G_, lobe, .0026, gold); th = np.linspace(0, 2 * PI, 15); hero.tube(G_, [lobe + A([0, -.0105 + .0085 * math.cos(t), .0075 * math.sin(t)]) for t in th], [.0011 + .0011 * (1 - math.cos(t)) / 2 for t in th], gold, 6)
        bang = []
        if 'bangles' in jw:
            for s in ('_l', '_r'):
                h, l = J['hand' + s], J['lowerarm' + s]; d = unit(l - h); m = W_arm(o, s, h, d); x = unit(np.cross(d, A([0, 0, 1.]))); y = np.cross(d, x)
                for k in range(6): cen = m[0] + d * (.030 + k * .0058); th = np.linspace(0, 2 * PI, 25); bang.append((s, [cen + (x * math.cos(t) + y * math.sin(t)) * (m[1] + .004) for t in th], [.0022] * 25, gold if k in (0, 5) else A([.05, .32, .12]) if c['seed'] == 6 else A([.55, .03, .08])))
        for S, lay in ((S_, 'strands'), (G_, 'gold')):
            if not S.v: continue
            w = np.zeros((len(S.v), len(BONES))); vv = A(S.v); k = smooth(neck - .05, H_.hy, vv[:, 1]); w[:, IX['head']] = k; w[:, IX['spine_03']] = 1 - k; P = Part(vv, S.f, w).set(lay, 0, 'ffffff'); P.S = S; parts.append(P)
        for s, p_, r_, col in bang: S = hero.Strands(); hero.tube(S, p_, r_, col, 5); w = np.zeros((len(S.v), len(BONES))); w[:, IX['lowerarm' + s]] = 1; P = Part(A(S.v), S.f, w).set('gold', 0, 'ffffff'); P.S = S; parts.append(P)
        if hasattr(S_, 'tie'):
            a, b, d = S_.tie; S = hero.Strands(); hero.tube(S, [a, (a + b) / 2, b, b + d * .004], [.0075, .0085, .0085, .006], hx(c.get('ribbon', 'b01c2e')) ** 1.0, 9); w = np.zeros((len(S.v), len(BONES))); w[:, IX['spine_03']] = 1; P = Part(A(S.v), S.f, w).set('gold', 3, 'ffffff'); P.S = S; parts.append(P)
        for T in parts:
            if getattr(T, 'rims', 0) and not c.get('collar'):
                S = hero.Strands(); cc = hx('ffffff')
                for a, b in T.rims: hero.tube(S, [a, (a + b) / 2, b], [.0026] * 3, cc, 6)
                P = Part(A(S.v), S.f, near(A(S.v), [T])).set('plain', 2 if 'trim' in wear and c['sex'] == 'female' else T.tint); P.S = S; parts.append(P); break
        if c.get('glasses'):
            S = hero.Strands(); th = np.linspace(0, 2 * PI, 33); zz = H_.ez + .034; k = A([.10, .085, .07]); cs = [A([sd * .0335, ey - .004, zz]) for sd in (-1, 1)]
            for sd, e in zip((-1, 1), cs):
                hero.tube(S, [e + A([.0225 * math.cos(t), .0195 * math.sin(t), -.004 * (math.cos(t) * sd) ** 2 * (math.cos(t) * sd > 0)]) for t in th], [.0012] * 33, k, 6); hero.tube(S, [e + A([sd * .0222, .004, -.004]), e + A([sd * .040, .005, -.012]), A([sd * .078, ey + .004, cz + .03]), A([sd * .077, ey + .0, cz - .01])], [.0012] * 4, k, 6)
            hero.tube(S, [cs[0] + A([.0222, .003, 0]), A([0, ey + .003, zz + .003]), cs[1] + A([-.0222, .003, 0])], [.0012] * 3, k, 6); w = np.zeros((len(S.v), len(BONES))); w[:, IX['head']] = 1; P = Part(A(S.v), S.f, w).set('gold', 0, 'ffffff'); P.S = S; parts.append(P)
        for g in ('helper-upper-teeth', 'helper-lower-teeth'): P = o.part(g); P.set('leather', 0, 'd8cfc0'); P.teeth = True; parts.append(P)
    if lite: # from a few steps away: broad locks and the red dot
        S_, H_ = hero.hair(o, B, c, cover + [P for P in parts if getattr(P, 'over', 0)], True); G_ = hero.Strands()
        if 'bindi' in c.get('jewels', ''): f_ = H_.raw.ray_cast(Vector((0, H_.ey + .0285, 1)), Vector((0, 0, -1)), 2); hero.ball(G_, A(f_[0]), .0045 if 'big' in c['jewels'] else .0030, A([.55, .02, .04]), flat=.25)
        if 'ears' in c.get('jewels', ''):
            for sd in (-1, 1): sk = H_.skin; az = np.degrees(np.arctan2(sk[:, 0] * sd, sk[:, 2] - H_.cz)); m = (az > 68) & (az < 118) & (sk[:, 1] < H_.ey + H_.fh * .1) & (sk[:, 1] > H_.ey - H_.fh * .5) & (np.linalg.norm(sk - H_.v, axis=1) > .0045); q = sk[m]; lobe = q[np.argsort(q[:, 1])[:5]].mean(0); hero.tube(G_, [lobe + A([sd * .002, -.008 + .008 * math.cos(t), .007 * math.sin(t)]) for t in np.linspace(0, 2 * PI, 8)], [.0016] * 8, A([.95, .62, .22]), 3)
        if hasattr(S_, 'tie'): a, b, d = S_.tie; hero.tube(G_, [a, b], [.0085, .0085], hx(c.get('ribbon', 'b01c2e')), 5)
        for S, lay in ((S_, 'strands'), (G_, 'gold')):
            if not S.v: continue
            w = np.zeros((len(S.v), len(BONES))); vv = A(S.v); k = smooth(neck - .05, H_.hy, vv[:, 1]); w[:, IX['head']] = k; w[:, IX['spine_03']] = 1 - k; P = Part(vv, S.f, w).set(lay, 0, 'ffffff'); P.S = S; parts.append(P)
    # ---- hair: the scalp, lifted
    hb = o.part('body', V[:, 1] > hy - .02); p = hb.v; top_y = p[:, 1].max(); face = p[:, 2].max(); cz = J['head'][2] + .01; eye = np.concatenate([P.v for P in parts if getattr(P, 'eye', 0)]); ey = eye[:, 1].mean(); ez = eye[:, 2].mean(); fh = top_y - ey; style = c['hair']
    fwd = (p[:, 2] - cz) / (face - cz); line = ey + fh * (np.where(fwd > .15, .56 - (.05 * np.sin(np.abs(p[:, 0]) * 60) if c['sex'] == 'male' else .22 * np.clip(np.abs(p[:, 0]) / .07, 0, 1)), -.05)) ; line = np.where((fwd <= .15) & (fwd > -.05), ey + fh * .02, line); line = np.where(fwd <= -.05, ey - fh * (.42 if c['sex'] == 'male' else .62), line)
    if style == 'old': line = line + fh * .20 * (fwd > .15)
    sg = (p[:, 1] - line) / .016; ear = smooth(.060, .070, np.abs(p[:, 0])) * smooth(ey + fh * .26, ey + fh * .18, p[:, 1]) * smooth(-.34, -.22, fwd) * smooth(.34, .26, fwd); sg = np.clip(sg, -1.5, 1) - ear * 3; near_ = sg > -1.4
    hb.f = [f for f in hb.f if any(near_[v] for v in f)]; n = hb.normals(); lift = {'short': .010, 'side': .015, 'old': .008, 'long': .010}[style]; up_ = smooth(ey + fh * .2, top_y, p[:, 1]); d = lift * (.45 + .9 * up_)
    if style == 'side': d += .016 * up_ * smooth(-.02, .05, p[:, 0]) * smooth(-.4, .7, fwd)
    if style == 'long': d -= .007 * np.exp(-(p[:, 0] / .005) ** 2) * up_
    d += .0020 * np.sin(p[:, 0] * 320 + 4 * np.sin(p[:, 2] * 30)); d = np.where(sg > 0, d * np.clip(sg, .15, 1), .004 * np.clip(sg, -1.5, 0)); hb.v = p + n * d[:, None]; hi or lite or parts.append(hb.set('hair', 0, c.get('haircol', '14100d')))
    def rope(pts, rad, nseg, lay='hair', col=None, bone=None, flat=.8):
        pts = A(pts, float); s = np.linspace(0, len(pts) - 1, nseg); q = np.c_[[np.interp(s, range(len(pts)), pts[:, i]) for i in range(3)]].T; r = np.interp(s, range(len(rad)), rad); vv, f = [], []
        for i, (a, b) in enumerate(zip(q, r)):
            for k in range(8): t = k * PI / 4; vv.append(a + A([math.cos(t) * b * (1 + .12 * math.sin(i * 1.6)), 0, math.sin(t) * b * flat * (1 + .12 * math.cos(i * 1.6))]))
        for i in range(nseg - 1):
            for k in range(8): f.append([i * 8 + (k + 1) % 8, i * 8 + k, (i + 1) * 8 + k, (i + 1) * 8 + (k + 1) % 8][::-1])
        f.append([(nseg - 1) * 8 + k for k in range(8)][::-1]); w = np.zeros((len(vv), len(BONES))); vv = A(vv); k = smooth(neck - .05, hy, vv[:, 1]); w[:, IX['head']] = k; w[:, IX['spine_03']] = 1 - k; P = Part(vv, f, w).set(lay, 0, col or c.get('haircol', '14100d')); P.raw = True; parts.append(P)
    bk = p[:, 2].min()
    if c.get('braid') and not hi and not lite:
        vs, fs = [], []
        for P in cover: b = len(vs); vs += [Vector(v) for v in P.v]; fs += [[i + b for i in f] for f in P.f]
        t = BVHTree.FromPolygons(vs, fs)
        for x in ([0] if c['braid'] == 1 else [-.05, .05]):
            end = ch - (.16 if c['braid'] == 1 else -.03); path = [(x, ey - fh * .25, bk + .005), (x, hy - .05, bk + .012)]
            for y in np.linspace(neck - .03, end, 5): h = t.ray_cast(Vector((x, y, -1)), Vector((0, 0, 1)), 2); path.append((x, y, (h[0].z if h[0] else bk) - .020))
            rope(path, [.026, .024, .021, .019, .017, .013, .006], 26); rope([(path[-1][0], end + .035, path[-1][2]), (path[-1][0], end + .015, path[-1][2])], [.017, .017], 3, 'plain', c.get('ribbon', 'b01c2e'))
    if c.get('bun') and not hi and not lite: y = ey - fh * .05; rope([(0, y + .045, bk + .01), (0, y + .035, bk - .012), (0, y + .0, bk - .022), (0, y - .035, bk - .012), (0, y - .045, bk + .01)], [.012, .036, .045, .036, .012], 9)
    if c.get('glasses') and not hi:
        for s in (-1, 1):
            e = eye[eye[:, 0] * s > 0].mean(0) + A([0, -.002, .020]); q = [e + A([.023 * math.cos(t) * 1.05, .018 * math.sin(t), 0]) for t in np.linspace(0, 2 * PI, 15)]
            for a, b in zip(q, q[1:]): bar(parts, a, b, .0016)
            bar(parts, e + A([s * .023, .004, 0]), A([s * .073, ey + .004, cz + .01]), .0015)
        bar(parts, A([-.010, ey + .002, eye[:, 2].max() + .010]), A([.010, ey + .002, eye[:, 2].max() + .010]), .0015)
    return o, parts
def W_arm(o, s, h, d):
    """middle and radius of the wrist"""
    ids = np.unique(np.concatenate([o.B.F[i] for i in o.g['body']])); q = o.V[ids]; t = (q - h) @ d; m = (t > .030) & (t < .05) & (np.linalg.norm(q - h - np.outer(t, d), axis=1) < .07); k = q[m] - np.outer(t[m], d); cen = k.mean(0); return cen, np.linalg.norm(k - cen, axis=1).max()
def bar(parts, a, b, r, col='16120f', bone='head'):
    d = unit(b - a); u = unit(np.cross(d, A([.3, 1, .2]))); v = np.cross(d, u); vv = A([p + u * x * r + v * y * r for p in (a, b) for x, y in ((1, 0), (0, 1), (-1, 0), (0, -1))]); w = np.zeros((8, len(BONES))); w[:, IX[bone]] = 1; P = Part(vv, [[i, (i + 1) % 4, 4 + (i + 1) % 4, 4 + i] for i in range(4)], w).set('leather', 0, col); P.raw = True; parts.append(P)

# ------------------------------------------------------------------ meshes with fewer faces
def cook(parts, want):
    """lowers every part to its share of `want` triangles; returns arrays"""
    size = [sum(len(f) - 2 for f in P.f) for P in parts]; fixed = sum(n for n, P in zip(size, parts) if getattr(P, 'raw', 0)); share = [0 if getattr(P, 'raw', 0) else (len(P.f) ** .5) * (2.2 if P.lay == 'skin' and not getattr(P, 'eye', 0) else .25 if getattr(P, 'eye', 0) else 1.3 if P.lay == 'hair' else 1) * (1.5 if len(P.f) > 900 else 1) for P in parts]; tot = sum(share); out = []
    for P, n, k in zip(parts, size, share):
        me = bpy.data.meshes.new('p'); me.from_pydata([tuple(v) for v in P.v], [], P.f); 
        for p in me.polygons: p.use_smooth = True
        u = me.uv_layers.new(name='u')
        if P.luv: u.data.foreach_set('uv', (np.concatenate([A(q) for q in P.luv]) * [1, -1] + [0, 1]).ravel())
        else:
            c = P.v.mean(0); li = A([l.vertex_index for l in me.loops]); a = np.arctan2(P.v[:, 0] - c[0], P.v[:, 2] - c[2]); u.data.foreach_set('uv', np.c_[a[li] * .17, P.v[li, 1]].ravel())
            if getattr(P, 'two', 0): m = P.two; g = np.arange(len(P.v)) % m; cols = {126: 7}.get(m, None)
        o = bpy.data.objects.new('p', me); bpy.context.scene.collection.objects.link(o); used = [b for b in range(len(BONES)) if P.w[:, b].max() > .01]
        for b in used:
            g = o.vertex_groups.new(name=BONES[b])
            for i in np.where(P.w[:, b] > .01)[0]: g.add([int(i)], float(P.w[i, b]), 'REPLACE')
        goal = (want - fixed) * k / tot if not getattr(P, 'raw', 0) else n
        if goal < n:
            d = o.modifiers.new('d', 'DECIMATE'); d.ratio = goal / n; d.use_collapse_triangulate = True
            if hasattr(P, 'keep'):
                g = o.vertex_groups.new(name='keep')
                for i, x in enumerate(P.keep): g.add([i], float(1 - x * .93), 'REPLACE')
                d.vertex_group = 'keep'; d.vertex_group_factor = 2.0
        elif want < 2500 and getattr(P, 'raw', 0) and n > 60: d = o.modifiers.new('d', 'DECIMATE'); d.ratio = .3; d.use_collapse_triangulate = True
        r = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); r.calc_loop_triangles(); names = [g.name for g in o.vertex_groups]; seen, vv, nn, uu, ww, ii = {}, [], [], [], [], []; vn = A([v.normal[:] for v in r.vertices]); co = A([v.co[:] for v in r.vertices]); rw = np.zeros((len(co), len(BONES)))
        for v in r.vertices:
            for g in v.groups:
                b = names[g.group]
                if b != 'keep': rw[v.index, IX[b]] += g.weight
        uvl = A([d.uv[:] for d in r.uv_layers[0].data])
        for t in r.loop_triangles:
            q = uvl[list(t.loops)].copy()
            if not P.luv and q[:, 0].max() - q[:, 0].min() > .55: q[q[:, 0] < 0, 0] += .17 * 2 * PI
            for j in (0, 2, 1):
                v = t.vertices[j]; key = (v, *np.round(q[j], 3))
                if key not in seen: seen[key] = len(vv); vv.append(co[v]); nn.append(vn[v]); uu.append(q[j]); ww.append(rw[v])
                ii.append(seen[key])
        bpy.data.objects.remove(o); out.append((P, A(vv), A(nn), A(uu), A(ww), A(ii).reshape(-1, 3)))
    return out
def whole(parts):
    """the same parts with every face kept and smoother cloth; also gives the movement of each point"""
    out = []
    for P in parts:
        S = getattr(P, 'S', None)
        if getattr(P, 'two', 0): k = P.two; P.v, P.w, P.f = P.v[:k], P.w[:k], [f for f in P.f if max(f) < k]
        if S:
            v, n, f = A(S.v), A(S.n), A(S.f); g = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); k = (g * n[f].sum(1)).sum(1) > 0; f[k] = f[k][:, ::-1]; out.append((P, v, n, A(S.u), P.w, f, A(S.m, float), np.c_[np.clip(A(S.c, float), 0, 1), A(S.ao)])); continue
        if hasattr(P, 'two'): # an open sheet shows its outer side
            nn = P.normals(); c = P.v.mean(0); c[0] = 0; c[2] = .02; d = P.v - c; d[:, 1] = 0
            if (nn * d).sum() < 0: P.f = [f[::-1] for f in P.f]
        me = bpy.data.meshes.new('p'); me.from_pydata([tuple(v) for v in P.v], [], P.f)
        for p in me.polygons: p.use_smooth = True
        u = me.uv_layers.new(name='u'); li = A([l.vertex_index for l in me.loops]); c = P.v.mean(0)
        if getattr(P, 'eye', 0): rad = np.abs(P.v[:, 0] - c[0]).max(); q = np.c_[(P.v[:, 0] - c[0]) / rad, (P.v[:, 1] - c[1]) / rad][li]; q[P.v[li, 2] < c[2]] = 2
        elif P.luv: q = np.concatenate([A(q) for q in P.luv]) * [1, -1] + [0, 1]
        elif hasattr(P, 'guv'): q = P.guv[li]
        else: q = np.c_[np.arctan2(P.v[:, 0] - c[0], P.v[:, 2] - c[2])[li] * .17, P.v[li, 1]]
        u.data.foreach_set('uv', q.ravel()); o = bpy.data.objects.new('p', me); bpy.context.scene.collection.objects.link(o)
        for b in range(len(BONES)):
            g = o.vertex_groups.new(name=BONES[b])
            for i in np.where(P.w[:, b] > .003)[0]: g.add([int(i)], float(P.w[i, b]), 'REPLACE')
        soft = P.lay in ('cloth', 'check', 'saree', 'plain') and not getattr(P, 'raw', 0)
        if soft: d = o.modifiers.new('s', 'SUBSURF'); d.levels = 1; d.render_levels = 1
        r = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); r.calc_loop_triangles(); vn = A([v.normal[:] for v in r.vertices]); co = A([v.co[:] for v in r.vertices]); rw = np.zeros((len(co), len(BONES))); uvl = A([d.uv[:] for d in r.uv_layers[0].data]); seen, ids, uu, ii = {}, [], [], []
        for v in r.vertices:
            for g in v.groups: rw[v.index, g.group] += g.weight
        for t in r.loop_triangles:
            q = uvl[list(t.loops)].copy()
            if not P.luv and not hasattr(P, 'guv') and not getattr(P, 'eye', 0) and q[:, 0].max() - q[:, 0].min() > .55: q[q[:, 0] < 0, 0] += .17 * 2 * PI
            for j in (0, 2, 1):
                v = t.vertices[j]; key = (v, *np.round(q[j], 4))
                if key not in seen: seen[key] = len(ids); ids.append(v); uu.append(q[j])
                ii.append(seen[key])
        bpy.data.objects.remove(o); ids = A(ids); m = P.m[ids] if hasattr(P, 'm') and not soft and len(P.m) == len(co) and (P.lay == 'skin' and not getattr(P, 'eye', 0) or hasattr(P, 'teeth')) else np.zeros((len(ids), 3)); out.append((P, co[ids], vn[ids], A(uu), rw[ids], A(ii).reshape(-1, 3), m, None))
    return out
def helmet(parts):
    """open-face helmet round this head: shell, dark rim, raised visor; one mesh, held by the head bone"""
    h = np.concatenate([P.v[P.w[:, IX['head']] > .93] for P in parts if P.lay in ('skin', 'hair') and not getattr(P, 'eye', 0)]); top = h[:, 1].max(); up = h[h[:, 1] > top - .15]; cx = 0.; z0, z1 = np.percentile(up[:, 2], [2, 98]); cz = (z0 + z1) / 2; rx = np.percentile(np.abs(up[:, 0]), 98) + .030; rz = (z1 - z0) / 2 + .030; ry = .155; cy = top + .024 - ry
    def at(t, f, k=1.): return A([cx + math.sin(f) * math.sin(t) * rx * k, cy + math.cos(t) * ry * k, cz + math.cos(f) * math.sin(t) * rz * k])
    def low(f): g = abs((f + PI) % (2 * PI) - PI); x = np.clip((g - 1.0) / .35, 0, 1); x = x * x * (3 - 2 * x); return math.radians(74 + x * (132 - 74))
    V, N, C, L, I = [], [], [], [], []
    def grid(G, col, tint, out=1):
        b = len(V); r, n = len(G), len(G[0]); G = A(G); du = np.gradient(G, axis=1); dv = np.gradient(G, axis=0); nn = np.cross(dv, du); nn /= np.linalg.norm(nn, axis=2, keepdims=True) + 1e-9; c = A([cx, cy, cz]); nn *= np.sign(((G - c) * nn).sum(2).mean()) * out
        for i in range(r):
            for j in range(n): V.append(G[i, j]); N.append(nn[i, j] if np.linalg.norm(nn[i, j]) > .5 else A([0, 1, 0])); C.append([*col, 1.]); L.append([LAY['leather'], tint])
        for i in range(r - 1):
            for j in range(n - 1):
                q = [b + i * n + j, b + i * n + j + 1, b + (i + 1) * n + j + 1, b + (i + 1) * n + j]
                for t in ((q[0], q[1], q[2]), (q[0], q[2], q[3])):
                    fn = np.cross(V[t[1]] - V[t[0]], V[t[2]] - V[t[0]]); I.append(t if fn @ N[t[2]] < 0 else t[::-1])   # Godot: clockwise is the front
    F = np.linspace(-PI, PI, 29); T = np.linspace(.02, 1, 9); grid([[at(low(f) * t, f) for f in F] for t in T], (1, 1, 1), 3)
    grid([[at(low(f) - .0, f, k) for f in F] for k in (1.012, 1.02)] + [[at(low(f) + .05, f, k) for f in F] for k in (1.02, .93)], hx('17171a'), 0)
    grid([[at(low(f) * t, f, .93) for f in F] for t in (1.02, .8, .5)], hx('1d1d20'), 0, -1)
    W = np.linspace(-1.25, 1.25, 11); S = [[at(math.radians(t), f, 1.0 + .10 * (1 - abs(f) / 1.25) ** .5 + .025) for f in W] for t in (34, 46, 58, 66)]; grid(S, hx('20262c'), 0); grid([[q - (q - A([cx, cy, cz])) * .012 for q in r] for r in S], hx('15181b'), 0, -1)
    n = len(V); w = np.zeros((n, 4)); w[:, 0] = 1; bi = np.zeros((n, 4)); bi[:, 0] = IX['head']; return A(V), A(N), np.zeros((n, 2)), A(L), A(C), bi, w, A(I)
def shade(meshes, reach=.16, rays=40):
    """soft shade in folds and under clothes, kept in the vertex colour"""
    vs, fs = [], []
    for P, v, n, u, w, i in meshes: b = len(vs); vs += [Vector(x) for x in v]; fs += [[int(k) + b for k in t] for t in i]
    T = BVHTree.FromPolygons(vs, fs); D = np.random.default_rng(3).normal(size=(rays, 3)); D /= np.linalg.norm(D, axis=1, keepdims=True); res = []
    for P, v, n, u, w, i in meshes:
        a = np.ones(len(v))
        for k in range(len(v)):
            h = t = 0
            for d in D:
                c = d @ n[k]; d = d if c > 0 else -d; c = abs(c); r = T.ray_cast(Vector(v[k] + n[k] * .006), Vector(d), reach); t += c; h += c * (1 - r[3] / reach) if r[0] is not None else 0
            a[k] = 1 - h / t
        res.append(a)
    return res

# ------------------------------------------------------------------ movement: limbs are given as directions, feet and hands as points
PAR = {'spine_01': 'pelvis', 'spine_02': 'spine_01', 'spine_03': 'spine_02', 'neck_01': 'spine_03', 'head': 'neck_01'}
for s_ in ('_l', '_r'): PAR |= {'clavicle' + s_: 'spine_03', 'upperarm' + s_: 'clavicle' + s_, 'lowerarm' + s_: 'upperarm' + s_, 'hand' + s_: 'lowerarm' + s_, 'thigh' + s_: 'pelvis', 'calf' + s_: 'thigh' + s_, 'foot' + s_: 'calf' + s_, 'ball' + s_: 'foot' + s_}
def frame(d, h): d = unit(d); h = unit(h - d * (h @ d)); return np.c_[d, h, np.cross(d, h)]
def pose(J, p):
    """p: pelvis position offset and turns, arm directions or hand points, ankle points -> bone matrices 3x4 (rest to posed)"""
    R, X = {}, {}; E = lambda r: rot((0, 1, 0), r[1]) @ rot((1, 0, 0), r[0]) @ rot((0, 0, 1), r[2]); g = lambda k, d=(0, 0, 0): A(p.get(k, d), float)
    R['pelvis'] = E(g('pelvis')); X['pelvis'] = J['pelvis'] + g('at')
    def go(b, loc=np.eye(3)): q = PAR[b]; X[b] = X[q] + R[q] @ (J[b] - J[q]); R[b] = R[q] @ loc
    for b in ('spine_01', 'spine_02', 'spine_03'): go(b, E(g('spine') / 3))
    go('neck_01', E(g('head') * .4)); go('head', E(g('head') * .6))
    for s, sg in (('_l', 1), ('_r', -1)):
        go('clavicle' + s, rot((0, 0, 1), sg * g('shrug')[0])); u, l, h = 'upperarm' + s, 'lowerarm' + s, 'hand' + s; go(u); du, dl = J[l] - J[u], J[h] - J[l]; fwd = A([0, 0, 1.])
        if 'hand' + s in p: # two-bone reach
            t = A(p['hand' + s], float); v = t - X[u]; a, b_ = np.linalg.norm(du), np.linalg.norm(dl); L = min(np.linalg.norm(v), (a + b_) * .995); v = unit(v); ca = np.clip((a * a + L * L - b_ * b_) / (2 * a * L), -1, 1); pole = A(p.get('elbow' + s, (sg * .6, -1, -.3)), float); pole = unit(pole - v * (pole @ v)); d1 = v * ca + pole * math.sqrt(1 - ca * ca); el = X[u] + d1 * a; d2 = unit(X[u] + v * L - el)
        else:
            T = R['spine_03']; sw, out, bend, inn = p.get('arm' + s, (0, .10, .25, 0)); d1 = A([sg * math.sin(out), -math.cos(out) * math.cos(sw), math.cos(out) * math.sin(sw)]); k = sw + bend; d2 = A([sg * (math.sin(out * .3) - inn), -math.cos(k), math.sin(k)]); d1, d2 = T @ d1, T @ unit(d2)
        hr = np.cross(unit(du), fwd); hp = np.cross(d1, d2); hp = hp if np.linalg.norm(hp) > .02 else np.cross(d1, fwd); hp = hp if hp @ (np.cross(d1, R['spine_03'] @ fwd)) > -.2 or 'hand' + s in p else -hp
        R[u] = frame(d1, hp) @ frame(du, hr).T; X[l] = X[u] + R[u] @ du; R[l] = frame(d2, hp) @ frame(dl, hr).T @ np.eye(3); X[h] = X[l] + R[l] @ dl; tw = p.get('palm' + s, .9); R[h] = rot(d2, -sg * tw) @ R[l]
        if 'grip' + s in p: R[h] = rot(np.cross(d2, (0, 1, 0)), p['grip' + s]) @ R[h]
        th, ca_, ft = 'thigh' + s, 'calf' + s, 'foot' + s; go(th); t = A(p['foot' + s][:3], float); pitch = p['foot' + s][3]; toe = p['foot' + s][4] if len(p['foot' + s]) > 4 else 0; yaw = p['foot' + s][5] if len(p['foot' + s]) > 5 else 0
        du, dl = J[ca_] - J[th], J[ft] - J[ca_]; a, b_ = np.linalg.norm(du), np.linalg.norm(dl); v = t - X[th]; L = min(np.linalg.norm(v), (a + b_) * .9985); v = unit(v); c = np.clip((a * a + L * L - b_ * b_) / (2 * a * L), -1, 1); pole = A(p.get('knee' + s, (sg * .08, 0, 1)), float); pole = unit(pole - v * (pole @ v)); d1 = v * c + pole * math.sqrt(1 - c * c); kn = X[th] + d1 * a; d2 = unit(X[th] + v * L - kn)
        ax = A([1., 0, 0]); side = unit(np.cross(pole, v)); side = side if side @ ax > 0 else -side; R[th] = frame(d1, side) @ frame(du, ax).T; X[ca_] = X[th] + R[th] @ du; R[ca_] = frame(d2, side) @ frame(dl, ax).T; X[ft] = X[ca_] + R[ca_] @ dl; R[ft] = rot((0, 1, 0), yaw) @ rot((1, 0, 0), pitch); go('ball' + s, rot((1, 0, 0), toe))
    return np.stack([np.c_[R[b], X[b] - R[b] @ J[b]] for b in BONES])
def clips(J, c):
    """all movements of one person: name -> (frames, per second, metres per loop, list of poses)"""
    H = c['_h']; leg = J['thigh_l'][1] - J['foot_l'][1]; ank = J['foot_l'][1]; hipx = J['thigh_l'][0]; fz = J['foot_l'][2]; out = {}; fem = c['sex'] == 'female'; old = c['hair'] == 'old' or c.get('haircol', '1')[0] in '89abcdef'; S = math.sin
    def gait(n, stride, duty, lift, bob, lean, sw, bend, kick, wide=.55):
        fr = []
        for i in range(n):
            t = i / n; p = {}; L = stride
            for s, o in (('_l', 0), ('_r', .5)):
                u = (t + o) % 1
                if u < duty:
                    k = u / duty; z = L * duty * (.5 - k); roll = smooth(.62, 1, k); y = ank + roll * .085; pitch = -.28 * (1 - smooth(0, .16, k)) + kick * roll; toe = -pitch if pitch > 0 else 0; z += roll * .05
                else: k = (u - duty) / (1 - duty); e = k * k * (3 - 2 * k); z = L * duty * (-.5 + e) + .05 * (1 - e); y = ank + .085 * (1 - smooth(0, .5, k)) + lift * S(PI * k) ** 1.2; pitch = kick * (1 - smooth(0, .55, k)) - .28 * smooth(.6, 1, k); toe = 0
                p['foot' + s] = (hipx * wide * (1 if s == '_l' else -1), y, z + fz, pitch, toe)
                a = S(2 * PI * (u - .02) + PI / 2); p['arm' + s] = (-sw * a + .03, .13 if not fem else .10, bend + .16 * max(0, -a), .05)
            w = 2 * PI * t; p['at'] = (-.018 * S(w + PI / 2 - PI * duty + PI / 2) * (1 if not fem else 1.2), -leg * (.018 + .012 * (stride > 1.5)) - bob * math.cos(2 * w - PI * .25), 0); hy = .10 * math.cos(w) ; p['pelvis'] = (.02, -hy, (.035 if not fem else .05) * S(w + PI * .5)); p['spine'] = (lean, hy * 1.8, -(.03 if not fem else .045) * S(w + PI * .5)); p['head'] = (-lean * .6 + .02 * S(2 * w), -hy * .7, 0); fr.append(p)
        return fr
    st = (.80 if fem else .86) * leg * 1.72 * (.78 if old else 1); out['walk'] = (32, 32 / (1.06 if not old else 1.2), st, gait(32, st, .61, .045, .012, .03 + .12 * old, .30 if not fem else .24, .22, .72)); rs = leg * 2.55; out['run'] = (20, 20 / .70, rs, gait(20, rs, .36, .22, -.035, .16, .75, 1.45, .95, .35))
    stand = lambda w=.9, sh=0: {'foot_l': (hipx * w, ank, fz + .03, 0, 0, .18), 'foot_r': (-hipx * w, ank, fz - .02, 0, 0, -.22), 'at': (sh, -.012, 0)}
    fr = []
    for i in range(48): w = 2 * PI * i / 48; b = S(w * 2); p = stand(sh=.02 * S(w)); p |= {'spine': (.03 + .010 * b + .1 * old, .03 * S(w), 0), 'shrug': (.012 * b, 0, 0), 'head': (.03, .25 * S(w) * smooth(0, 1, abs(S(w))), .02 * S(w)), 'arm_l': (.04, .12, .20, 0), 'arm_r': (.02, .12, .24, 0)}; fr.append(p)
    out['idle'] = (48, 8, 0, fr); fr = []
    for i in range(64): w = 2 * PI * i / 64; p = stand(.95, .015 * S(w)); g = S(w * 2) * .5 + .5; p |= {'spine': (.02, .08 * S(w), 0), 'head': (.02 + .05 * S(w * 4), .12 * S(w + 1), .04 * S(w * 2)), 'arm_l': (.05, .14, .35, .0), 'arm_r': (.25 + .35 * g, .16, 1.15 + .35 * S(w * 3), .25 * S(w * 2)), 'palm_r': -.55}; fr.append(p)
    out['talk'] = (64, 16, 0, fr); fr = []; sh_ = J['upperarm_r']
    for i in range(32): w = 2 * PI * i / 32; p = stand(.85, -.02); p |= {'spine': (.12, 0, 0), 'head': (.42 + .02 * S(w), .03 * S(w), 0), 'arm_l': (.05, .1, .2, 0), 'hand_r': (-.06, sh_[1] - .22 + .004 * S(w * 4), .30), 'elbow_r': (-.5, -1, 0), 'palm_r': -1.2}; fr.append(p)
    out['phone'] = (32, 8, 0, fr)
    def seat(hipy, foot, knee, hands, lean, n=24, elbows=None, head=0., palm=.0, grip=0.):
        fr = []
        for i in range(n):
            w = 2 * PI * i / n; p = {'at': (0, hipy - J['thigh_l'][1] + .002 * S(w * 2), -J['pelvis'][2]), 'pelvis': (-.08, 0, 0), 'spine': (lean + .008 * S(w), 0, 0), 'head': (head + .015 * S(w * 2), .22 * S(w) * abs(S(w)), 0)}
            for s, sg in (('_l', 1), ('_r', -1)):
                p['foot' + s] = (sg * foot[0], foot[1], foot[2], foot[3] if len(foot) > 3 else 0); p['knee' + s] = (sg * knee[0], knee[1], 1)
                if hands: p['hand' + s] = (sg * hands[0], hands[1], hands[2]); p['elbow' + s] = (sg * (elbows or .9), -1, -.2); p['palm' + s] = palm; p['grip' + s] = grip
            fr.append(p)
        return n, 8, 0, fr
    # seats use the vehicle's own measures, origin = seat's middle on the ground
    out['auto'] = seat(.66, (.14, .36, .52), (.10, .3), (.27, .98, .46), .10, grip=-.3); out['moto'] = seat(.90, (.19, .37, .25, .05), (.35, .4), (.33, 1.06, .50), .22, grip=-.3); out['scoot'] = seat(.82, (.11, .39, .36), (.15, .4), (.30, 1.00, .44), .05, grip=-.3); out['pillion'] = seat(.90, (.18, .42, .05, .1), (.5, .4), (.13, .93, .24), .05); out['sit'] = seat(.50, (.11, ank, .40), (.12, .5), (.12, .57, .30), -.02, palm=1.4, head=.05)
    # cricket: the batter stands side on, the bowler's end is to the left (+x); hands and bat follow CRICKET, which the game also reads for the bat
    def bat(u):
        h, d = batway(u); g = smooth(.3, 1, u); side = np.cross(d, (0, 0, 1.)); return {'foot_l': (.21 + .20 * g, ank, fz + .05, 0, 0, .5), 'foot_r': (-.20, ank, fz, 0, 0, .05), 'at': (.05 + .10 * g, -.085, -.02), 'pelvis': (.05, .35 * g, 0), 'spine': (.26 - .1 * g, -.25 + .95 * g, 0), 'head': (.02, 1.15 - .75 * g, 0),
                                       'hand_l': tuple(h * [1, H / 1.7, 1]), 'hand_r': tuple(h * [1, H / 1.7, 1] + d * .11), 'elbow_l': (.7, -.15, .5), 'elbow_r': (-.5, -.7, -.1), 'palm_l': -.6, 'palm_r': .3}
    fr = []
    for i in range(24): w = S(2 * PI * i / 24); p = bat(0); p['at'] = (.05, -.085 - .008 * w, -.02); fr.append(p)
    out['bat'] = (24, 12, 0, fr); out['swing'] = (17, 40, 0, [bat(i / 16) for i in range(17)]); fr = []
    for i in range(21): # bowling: the arm goes round behind and over, the left foot lands in front
        u = i / 20; g = smooth(0, .55, u); q = smooth(.5, 1, u); a = -.4 - 5.0 * smooth(.05, .85, u); fr.append({'foot_l': (hipx * .7, ank + .22 * S(PI * g) * (u < .55), fz - .25 + .75 * g, .1, 0), 'foot_r': (-hipx * .7, ank + .16 * S(PI * q), fz - .15 - .15 * g + .35 * q, .5 * g, 0), 'at': (0, -.05 - .05 * g, .12 * g + .16 * q), 'spine': (-.16 + .30 * g + .45 * q, -.5 + .5 * g + .45 * q, .12 * S(PI * u)), 'head': (.05 - .2 * q, .3 - .3 * g, 0), 'arm_r': (a, .10, .06, 0), 'arm_l': (2.5 - 2.9 * smooth(.2, .8, u), .2, .25 + .5 * q, 0)})
    out['bowl'] = (21, 26, 0, fr)
    return out
CRICKET = [(0, (.06, .88, .36), (-.22, -.97, .04)), (.25, (-.20, 1.05, .28), (-.72, .66, -.12)), (.5, (.24, .84, .44), (.12, -.99, .06)), (.72, (.44, 1.12, .38), (.93, .34, .05)), (1, (.26, 1.40, .26), (.15, .80, -.58))]
def batway(u): # where the upper hand is and where the bat points, for a person of 1.7 m
    K = [k[0] for k in CRICKET]; f = lambda j: A([np.interp(smooth(0, 1, 1) * u, K, [k[j][c] for k in CRICKET]) for c in range(3)], float); return f(1), unit(f(2))

# ------------------------------------------------------------------ the face texture, painted by position on the body
def skin_texture(B, n=1024, close=False):
    V = B.body('male', 'young', 0, 0, 0); pos = np.zeros((n, n, 3), np.float32); hit = np.zeros((n, n), np.uint8); kind = np.zeros((n, n), np.uint8)
    for g, k in (('body', 1), ('helper-l-eye', 2), ('helper-r-eye', 3)):
        for i in np.where(B.G == g)[0]:
            q = B.F[i]; t = B.T[B.FT[i]] * [n, -n] + [0, n]
            for a, b, c in ((0, 1, 2), (0, 2, 3)) if len(q) > 3 else ((0, 1, 2),):
                T = t[[a, b, c]]; x0, y0 = np.floor(T.min(0)).astype(int) - 1; x1, y1 = np.ceil(T.max(0)).astype(int) + 1; X, Y = np.meshgrid(np.arange(max(x0, 0), min(x1, n)), np.arange(max(y0, 0), min(y1, n))); d = (T[1, 0] - T[0, 0]) * (T[2, 1] - T[0, 1]) - (T[2, 0] - T[0, 0]) * (T[1, 1] - T[0, 1])
                if abs(d) < 1e-9 or X.size == 0: continue
                px, py = X + .5 - T[0, 0], Y + .5 - T[0, 1]; u = (px * (T[2, 1] - T[0, 1]) - py * (T[2, 0] - T[0, 0])) / d; v = (py * (T[1, 0] - T[0, 0]) - px * (T[1, 1] - T[0, 1])) / d; m = (u > -.06) & (v > -.06) & (u + v < 1.06); P = V[q[a]] + u[..., None] * (V[q[b]] - V[q[a]]) + v[..., None] * (V[q[c]] - V[q[a]]); pos[Y[m], X[m]] = P[m]; hit[Y[m], X[m]] = 1; kind[Y[m], X[m]] = k
    eye = {k: V[np.unique(np.concatenate([B.F[i] for i in np.where(B.G == g)[0]]))] for k, g in ((2, 'helper-l-eye'), (3, 'helper-r-eye'))}; ec = eye[2].mean(0); rng = np.random.default_rng(1); fine = lambda s: A(Image.fromarray((rng.random((n // s, n // s)) * 255).astype(np.uint8)).resize((n, n), 3), float) / 255 - .5; N1, N2, N3 = fine(2), fine(6), fine(30)
    x, y, z = np.abs(pos[..., 0]), pos[..., 1] - ec[1], pos[..., 2] - ec[2]; ex = abs(ec[0]); G = lambda a, s: np.exp(-(a / s) ** 2); front = smooth(-.03, .01, z) * (pos[..., 1] > 1.2)
    lips = V[np.unique(np.concatenate([B.F[i] for i in np.where(B.G == 'body')[0]]))]; f_ = lips[(np.abs(lips[:, 0]) < .004) & (lips[:, 1] > ec[1] - .10) & (lips[:, 1] < ec[1] - .025) & (lips[:, 2] > ec[2])]; nose = f_[f_[:, 2].argmax()]; m_ = B.joint(V, 'head'); mouth = V[np.unique(np.concatenate([B.F[i] for i in np.where(B.G == 'joint-mouth')[0]]))].mean(0); my = -.0725                     # the line between the lips, below the eyes
    strands = .55 + .9 * np.clip(.5 + N1 * 1.2 + .5 * np.sin(pos[..., 0] * 2600 + y * 900), 0, 1)
    arch = .0185 + .004 * np.cos((x - ex - .004) / .020) - .0045 * smooth(ex + .008, ex + .030, x); brow = G(y - arch, .0042 * (1.15 - smooth(ex, ex + .03, x) * .5)) * smooth(.010, .016, x) * smooth(ex + .030, ex + .022, x) * front * strands
    lash = smooth(.0032, 0, np.abs(np.hypot((x - ex) / 1.55, (y - .001) * 1.25) - .0098)) * (y > -.002) * front * (kind == 1); beard = smooth(.050, .030, np.hypot(x * .8, (y - my + .010) * .8)) * smooth(my + .016, my + .006, y) * front; lip = smooth(1.15, .85, np.hypot(x / .0235, (y - my + .0008) / (.0088 - .003 * (x / .0235) ** 2))) * front * (z > .0); mst = smooth(1.25, .8, np.hypot(x / .029, (y - my - .0135 + .010 * (x / .029) ** 2) / .0062)) * front * strands
    socket = G(np.hypot((x - ex) / 1.3, y + .004), .013) * front; line = G(y - my + .0005, .0013) * smooth(.024, .018, x) * front
    tone = 1 + .10 * N3 + .07 * N2 + .05 * N1 - .22 * socket - .10 * smooth(.04, .0, np.abs(y - .05)) * front * .5 - .55 * line + .05 * G(np.hypot(x - .03, y + .03), .018) * front; red = .5 + .25 * G(np.hypot(x - .034, y + .032), .02) * front + .3 * G(np.hypot(x, pos[..., 1] - nose[1]), .012) * front + .1 * N2
    fz_ = V[:13380, 2].max(); ty = V[:13380, 1].max() - ec[1]; fw = (pos[..., 2] - m_[2] - .01) / (fz_ - m_[2] - .01); ln = np.where(fw > .15, ty * (.56 - .10 * np.clip(x / .07, 0, 1)), np.where(fw > -.05, ty * .05, -ty * .45)); scalp = smooth(-.012, .007, y - ln + N1 * .010 + N2 * .012) * (pos[..., 1] > ec[1] - .09) * (1 - smooth(.062, .070, x) * (y < ty * .22) * (np.abs(fw) < .3)) * (kind == 1); R_, G_, B_, A_ = tone * .5, np.clip(brow + lash * .9 + scalp * .9, 0, 1), np.clip(lip, 0, 1) * (1 - .35 * G(y - my - .004, .004)), np.clip(mst, 0, 1); img = np.stack([R_, G_, B_, A_], -1)
    for k in (2, 3): # eyes: iris, pupil, soft shade from the lid
        c = eye[k].mean(0); e = kind == k; r = np.hypot(pos[..., 0] - c[0], pos[..., 1] - c[1]); rad = np.abs(eye[k][:, 0] - c[0]).max(); f = pos[..., 2] > c[2]; iris = smooth(rad * .58, rad * .52, r) * f; pup = smooth(rad * .27, rad * .20, r) * f; spark = smooth(.0017, .0008, np.hypot(pos[..., 0] - c[0] - .0016, pos[..., 1] - c[1] - .0022)) * f; lum = (.62 * (1 - iris) + iris * (.10 + .10 * (r / rad))) * (1 - pup * .85) * (.70 + .30 * smooth(.010, -.002, pos[..., 1] - c[1])) + spark * .5; img[e] = np.stack([np.clip(lum, 0, 1) * 1.0, np.zeros_like(lum), np.zeros_like(lum), np.zeros_like(lum)], -1)[e]
    if close: # finer: pores, lines of the lips, wrinkles for the old; A = height
        N0 = fine(1); pore = smooth(.24, .42, N1) * smooth(-.02, .02, z); w = np.zeros_like(x); xx = pos[..., 0]
        for k, (h, a) in enumerate(((.040, .8), (.047, 1), (.0545, .9), (.061, .6))): w += a * G(y - h - .0018 * np.sin(x * 60 + k * 1.7) - .0012 * N3, .0011) * smooth(.042, .026, x) * front
        for a in (-.5, -.2, .12, .42): dx, dy = x - ex - .019, y + .001; w += .8 * G(dy * math.cos(a) - dx * math.sin(a), .0009) * smooth(.0, .004, dx) * smooth(.019, .010, dx) * front
        nl = .0170 + .55 * np.clip(-.040 - y, 0, .05); w += 1.3 * G(x - nl, .0017) * smooth(-.038, -.046, y) * smooth(-.083, -.070, y) * front; w += .8 * G(y + .0155 + .25 * np.abs(x - ex) ** 1.0 * 0 - 9 * (x - ex) ** 2, .0011) * smooth(.016, .010, np.abs(x - ex)) * front; w += .6 * G(x - .0085 - .1 * np.abs(y - .02), .0010) * smooth(.008, .014, y) * smooth(.030, .024, y) * front; w = np.clip(w, 0, 1)
        lipl = np.clip(lip, 0, 1); crease = lipl * np.sin(xx * 2300 + 3 * np.sin(y * 900)) * .5; stub = smooth(.3, .5, N0) * np.clip(beard + mst, 0, 1)
        img[..., 0] = np.where(kind == 1, img[..., 0] + .020 * N0 - .03 * pore - .05 * crease * lipl, img[..., 0]); img[..., 1] = np.where(kind == 1, np.clip(brow * .45 + lash * .55 + scalp * .80, 0, 1), 0); img[..., 2] = np.where(kind == 1, .5 + .5 * img[..., 2] - .5 * w, .5); img[..., 3] = np.where(kind == 1, np.clip(.62 + .035 * N1 + .03 * N0 - .10 * pore - .5 * w * .0 + .16 * crease - .25 * line, 0, 1), .6)
    img[hit == 0] = (.5, 0, .5, .6) if close else (.5, 0, 0, 0); im = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)); hi = Image.fromarray(hit * 255); bl = im.filter(ImageFilter.BoxBlur(3)); im = Image.composite(im, bl, hi); im.save(OUT / ('face.png' if close else 'skin.png'))

GIRL = {'mouth/mouth-upperlip-volume-incr': .35, 'mouth/mouth-lowerlip-volume-incr': .35, 'nose/nose-scale-horiz-decr': .35, 'nose/nose-point-width-decr': .3, 'chin/chin-width-decr': .5, 'chin/chin-prominent-decr': .25, 'head/head-oval': .45, 'eyes/l-eye-scale-incr': .30, 'eyes/r-eye-scale-incr': .30, 'neck/neck-scale-horiz-decr': .35, 'neck/neck-scale-depth-decr': .25, 'forehead/forehead-scale-vert-decr': .2}
MEN = {'nose/nose-scale-vert-incr': .3, 'nose/nose-hump-incr': .25}
CAST = [
 dict(name='budhru', sex='male', collar=1, age={'young': .85, 'old': .15}, fat=-.15, mus=.1, tall=-.02, seed=1, hair='side', stache=1, sole='2a1a12', wear=dict(shirt=(.72, .80, .015, 'check', 1), legs=(.055, .078, 'plain', 2)), extra=MEN),
 dict(name='sukwaro', jewels='ears bindi stud', smile=.3, extra={**GIRL, 'head/head-oval': 0, 'head/head-round': .5, 'nose/nose-scale-vert-decr': .4, 'cheek/l-cheek-volume-incr': .4, 'cheek/r-cheek-volume-incr': .4}, sex='female', age={'young': .9, 'old': .1}, fat=-.05, tall=.1, seed=2, hair='long', braid=1, sole='5a2f1c', wear=dict(shirt=(.75, .46, .014, 'cloth', 1, dict(flare=.045, collar=False)), legs=(.05, .062, 'plain', 2), dupatta=1)),
 dict(name='chacha', sex='male', collar=1, age={'young': .5, 'old': .5}, fat=.55, mus=-.1, tall=-.1, seed=3, hair='short', stache=1, shoes='1c1512', wear=dict(shirt=(.7, .78, .014, 'check', 1), legs=(.05, .085, 'plain', 2)), extra=MEN),
 dict(name='dada', sex='male', age={'young': .1, 'old': .9}, fat=-.35, mus=-.3, tall=-.15, seed=4, hair='old', haircol='c9c5bd', collar=0, stache=2, glasses=1, sole='4a3020', wear=dict(shirt=(1.75, .44, .024, 'cloth', 1, dict(flare=.03)), legs=(.05, .095, 'plain', 1), gamcha=1, trim=1), extra=MEN),
 dict(name='didi', jewels='ears bindi big bangles stud', extra=GIRL, sex='female', age={'young': .6, 'old': .4}, fat=.35, tall=-.05, seed=5, hair='long', bun=1, sole='3c2115', wear=dict(shirt=(.5, .88, .007, 'plain', 2, dict(collar=False)), skirt=(.035, .035, 'saree', 1), pallu=1)),
 dict(name='dadi', jewels='ears bindi big bangles stud', smile=.3, sex='female', age={'young': .1, 'old': .9}, fat=.1, tall=-.2, seed=6, hair='long', haircol='a9a49c', bun=1, glasses=1, sole='3c2115', wear=dict(shirt=(.8, .82, .009, 'plain', 2, dict(collar=False)), skirt=(.04, .03, 'saree', 1), pallu=1)),
 dict(name='chhotu', sex='male', collar=1, age={'child': .75, 'young': .25}, fat=-.1, seed=7, hair='short', shoes='15110f', wear=dict(shirt=(.7, .68, .014, 'plain', 1), legs=(.42, .085, 'plain', 2))),
 dict(name='bhaiya', sex='male', age='young', fat=.05, mus=.35, tall=.08, seed=8, hair='side', shoes='d9d5cd', wear=dict(shirt=(.5, .86, .016, 'plain', 1, dict(collar=False)), legs=(.05, .074, 'denim', 2)), extra=MEN),
 # two people of the story
 dict(name='kaka', sex='male', age={'young': .25, 'old': .75}, fat=.2, mus=-.1, tall=-.08, seed=9, hair='old', haircol='8d8a84', collar=0, stache=2, sole='3a2418', wear=dict(shirt=(1.1, .62, .020, 'cloth', 1, dict(flare=.02)), legs=(.05, .100, 'plain', 1), gamcha=1, trim=1), extra=MEN),
 dict(name='tara', jewels='ears bindi', wisps=1, front=-1, smile=.38, extra=GIRL, sex='female', age={'young': .92, 'old': .08}, fat=.0, tall=.15, seed=10, hair='long', braid=1, ribbon='2a2a30', shoes='15110f', wear=dict(shirt=(1.15, .60, .014, 'plain', 1, dict(flare=.035, collar=False)), legs=(.05, .062, 'plain', 2), scarf=1, trim=1))]
if __name__ == '__main__':
    B = Base(sys.argv[1]); only = sys.argv[2].split(',') if len(sys.argv) > 2 else None; bpy.ops.wm.read_factory_settings(use_empty=True); blob = bytearray(); index = {'bones': len(BONES), 'people': {}, 'clips': {}}; poses = []
    if not only: skin_texture(B); skin_texture(B, 2048, True)
    if only == ['skin']: skin_texture(B, 2048, True); sys.exit()
    for ci, c in enumerate(c for c in CAST if not only or c['name'] in only):
        o, parts = dress(B, c); c['_h'] = o.H; cl = clips(o.J, c); start = 0; info = {'index': ci, 'height': round(float(o.H), 3), 'lods': [], 'walk': cl['walk'][2] / cl['walk'][0] * cl['walk'][1], 'run': cl['run'][2] / cl['run'][0] * cl['run'][1]}
        for k, (n, fps, dist, fr) in cl.items():
            index['clips'][k] = [start, n, fps]; q = [pose(o.J, p) for p in fr]; poses += q + [q[0]]; start += n + 1
        index['frames'] = start
        grey = c.get('haircol', '1')[0] in '89abcdef'; agec = c['age'].get('old', 0) if isinstance(c['age'], dict) else 0
        eyes_y = o.V[sorted({v for i in o.g['helper-l-eye'] for v in B.F[i]})][:, 1].mean()
        def write(blob, ms, ao, close=False):
            V, N, U, L2, C, BI, BW, I, M = [], [], [], [], [], [], [], [], []; b = 0
            for m, a in zip(ms, ao):
                P, v, n, u, w, i = m[:6]; k = len(v); lay = LAY[P.lay]; col = hx(P.col) if P.col else np.ones(3); st = {0: 0, 1: .33, 2: .66}[c.get('stache', 0)] if P.lay == 'skin' else 0; V.append(v); N.append(n); U.append(u); L2.append(np.tile([lay + (.5 if getattr(P, 'eye', 0) else 0), P.tint], (k, 1)))
                C.append(m[7] * [1, 1, 1, 1] * np.c_[np.ones((k, 3)), a] if len(m) > 7 and m[7] is not None else np.c_[np.tile(col if P.lay != 'skin' else A([st, 1.0 if grey else 0, agec]), (k, 1)), a]); o4 = np.argsort(-w, axis=1)[:, :4]; ww = np.take_along_axis(w, o4, 1); ww /= ww.sum(1, keepdims=True); BI.append(o4); BW.append(ww); I.append(i + b); b += k
                if close: M.append(np.c_[m[6] / .03, (v[:, 1] < eyes_y - .022) * 1.0])
            V, N, U, L2, C, BI, BW, I = (np.concatenate(x) for x in (V, N, U, L2, C, BI, BW, I)); qw = np.round(BW * 255).astype(int); qw[:, 0] += 255 - qw.sum(1); res = [len(blob), len(V), I.size]
            for x, t in ((V, '<f4'), (N, '<f4'), (U, '<f4'), (L2, '<f4'), (np.round(C * 255), 'u1'), (BI, 'u1'), (qw, 'u1')): blob += x.astype(t).tobytes()
            if close: blob += np.round(np.clip(np.concatenate(M), -1, 1) * 127).astype('i1').tobytes()
            blob += I.astype('<i4').tobytes(); return res
        o1, p1 = dress(B, dict(c, _lite=1)); ms = cook([P for P in p1 if not hasattr(P, 'S')], 7000); ao = shade(ms); st = whole([P for P in p1 if hasattr(P, 'S')]); info['lods'].append(write(blob, ms + st, ao + [np.ones(len(m[1])) for m in st]))
        for want in (3600, 1100): ms = cook(parts, want); info['lods'].append(write(blob, ms, shade(ms) if want > 2000 else [np.full(len(m[1]), .9) for m in ms]))
        o2, p2 = dress(B, dict(c, _hero=1)); ms = whole(p2); solid = [m for m in ms if not hasattr(m[0], 'S')]; sh = iter(shade([m[:6] for m in solid], .12, 24)); close = bytearray(); info['close'] = write(close, ms, [np.ones(len(m[1])) if hasattr(m[0], 'S') else next(sh) for m in ms], True); info['close'].append(len(close)); open(OUT / (c['name'] + '.close'), 'wb').write(gzip.compress(bytes(close), 9, mtime=0)); print('  close', info['close'][1], info['close'][2] // 3, {k: sum(len(m[5]) for m in ms if m[0].lay == k) for k in {m[0].lay for m in ms}})
        H = helmet(parts); info['helmet'] = [len(blob), len(H[0]), H[7].size]; hw = np.round(H[6] * 255)
        for x, t in ((H[0], '<f4'), (H[1], '<f4'), (H[2], '<f4'), (H[3], '<f4'), (np.round(H[4] * 255), 'u1'), (H[5], 'u1'), (hw, 'u1'), (H[7], '<i4')): blob += x.astype(t).tobytes()
        index['people'][c['name']] = info; print(c['name'], round(o.H, 2), [x[2] // 3 for x in info['lods']], 'walk %.2f run %.2f m/s' % (info['walk'], info['run']), flush=True)
    P = A(poses, np.float32); rows = P.shape[0]; T = P.reshape(rows, -1, 4); index['bat'] = [[round(float(v), 3) for v in (*batway(i / 16)[0], *batway(i / 16)[1])] for i in range(17)]; index['rows'] = rows; index['cols'] = T.shape[1]; T.astype('<f4').tofile(OUT / 'poses.bin'); open(OUT / 'people.bin', 'wb').write(blob); json.dump(index, open(OUT / 'people.json', 'w')); print('people', len(blob), 'poses', T.shape)
