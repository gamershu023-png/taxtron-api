"""MakeHuman's free (CC0) base body: loads the mesh, applies shape targets, gives joints and weights. Metres, y up, z = the way the person faces."""
import gzip, json, numpy as np
from pathlib import Path
ETH = {'caucasian': .45, 'asian': .25, 'african': .30}
class Base:
    def __init__(s, root):
        s.src = Path(root)
        s.D = Path(root); s.cache = {}; V, T, F, FT, G, g = [], [], [], [], [], ''
        for l in open(s.D / '3dobjs/base.obj'):
            p = l.split()
            if not p: continue
            if p[0] == 'v': V.append([float(x) for x in p[1:4]])
            elif p[0] == 'vt': T.append([float(x) for x in p[1:3]])
            elif p[0] == 'g': g = p[1]
            elif p[0] == 'f': q = [x.split('/') for x in p[1:]]; F.append([int(x[0]) - 1 for x in q]); FT.append([int(x[1]) - 1 if len(x) > 1 and x[1] else 0 for x in q]); G.append(g)
        s.V, s.T, s.F, s.FT, s.G = np.array(V), np.array(T), F, FT, np.array(G)
        w = json.load(open(s.D / 'rigs/standard/weights.game_engine.json'))['weights']; rig = json.load(open(s.D / 'rigs/standard/rig.game_engine.json')); rig = rig.get('bones', rig)
        s.parent = {k: v['parent'] for k, v in rig.items()}; s.cube = {k: v['head'].get('cube_name') for k, v in rig.items()}; s.head = {k: v['head'] for k, v in rig.items()}; s.w = w
    def target(s, name):
        if name not in s.cache:
            d = np.zeros_like(s.V)
            for l in gzip.open(s.D / 'targets' / (name + '.target.gz'), 'rt'):
                p = l.split()
                if len(p) == 4 and p[0] != '#': d[int(p[0])] = [float(x) for x in p[1:]]
            s.cache[name] = d
        return s.cache[name]
    def body(s, sex, age, weight=0., muscle=0., height=0., extra={}):
        """age in young/old/child or a mix {'young': .6, 'old': .4}; weight, muscle, height from -1 to 1"""
        ages = age if isinstance(age, dict) else {age: 1}; V = s.V.copy(); mix = lambda x, a: {a[0]: max(0, -x), a[1]: 1 - abs(x), a[2]: max(0, x)}
        for a, ka in ages.items():
            for e, ke in ETH.items(): V += s.target(f'macrodetails/{e}-{sex}-{a}') * ka * ke
            for m, km in mix(muscle, ('minmuscle', 'averagemuscle', 'maxmuscle')).items():
                for w, kw in mix(weight, ('minweight', 'averageweight', 'maxweight')).items():
                    if km * kw: V += s.target(f'macrodetails/universal-{sex}-{a}-{m}-{w}') * ka * km * kw
                    if km * kw and height: V += s.target(f"macrodetails/height/{sex}-{a}-{m}-{w}-{'max' if height > 0 else 'min'}height") * ka * km * kw * abs(height)
        for n, k in extra.items(): V += s.target(n) * k
        V *= .1; b = V[np.unique(np.concatenate([s.F[i] for i in np.where(s.G == 'body')[0]]))]; V[:, 1] -= b[:, 1].min(); return V
    def joint(s, V, bone):
        g = s.cube[bone]
        return V[np.unique(np.concatenate([s.F[i] for i in np.where(s.G == g)[0]]))].mean(0) if g else None
