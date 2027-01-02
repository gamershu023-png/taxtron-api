#!/usr/bin/env python3
"""Puts household things in front of the doors of every place: reads the finished zone, writes game/data/<zone>/yard.bin (same form as items.bin, names from yard.json).
  python yards.py [zone ...]       after a bake of a zone, and after kit_yard.py. Nothing stands on a road, a footpath, in a house, in water or in another thing."""
import json, math, random, struct, sys
from pathlib import Path
import numpy as np, pyarrow as pa
from shapely.geometry import LineString, Point, Polygon
from shapely.strtree import STRtree
D = Path(__file__).resolve().parent.parent / 'game/data'; Z = pa.Codec('zstd', compression_level=19); NAMES = list(json.loads((D / 'kit/yard.json').read_text()))
#        half width, half depth of each thing and the room it wants
SIZE = dict(yard_tulsi=(.4, .4), yard_water=(1.0, .5), yard_wash=(1.1, .5), yard_stove=(.8, .7), yard_chilli=(1.25, 1.0), yard_line=(2.5, .35), yard_slippers=(.45, .2), yard_rangoli=(.72, .72), yard_bench=(.8, .5))
SMALL = {'litter', 'stones', 'weeds', 'tufts', 'steps', 'door', 'win_grille', 'win_slide', 'win_wood', 'win_grille_c', 'win_slide_c', 'win_wood_c', 'vent', 'pipe', 'meter', 'ac', 'clothes'}
def read(z, kit):
    b = (D / z / 'items.bin').read_bytes(); b = Z.decompress(b[8:], struct.unpack_from('<I', b, 4)[0]).to_pybytes() if b[:3] == b'ZP1' else b; n, = struct.unpack_from('<I', b); p = 4
    for _ in range(n): i, sx, sy, c = struct.unpack_from('<4i', b, p); p += 16; a = np.frombuffer(b, '<f4', c * 20, p).reshape(-1, 20); p += c * 80; yield kit[i], a
def yard(z):
    d = json.loads((D / z / 'zone.json').read_text()); R = random.Random(z); doors = []; things = []
    for k, a in read(z, d['kit']):
        if k == 'steps': doors += [(r[3], r[11], math.atan2(r[2], r[10])) for r in a if abs(r[7]) < .1]
        elif k not in SMALL: things += [(r[3], r[11]) for r in a if r[7] < 1.2]
    if not doors: (D / z / 'yard.bin').unlink(missing_ok=True); return 0
    houses = [Polygon(list(zip(h[::2], h[1::2])) if not isinstance(h[0], list) else h).buffer(0) for h in d['houses']]; HT = STRtree(houses); pts = [Point(p) for p in things]; PT = STRtree(pts) if pts else None
    roads = [LineString(list(zip(e['p'][::2], e['p'][1::2]))).buffer(e['w'] / 2 + (3.3 if e['w'] > 5.5 else .7)) for e in d['edges']]; RT = STRtree(roads); wet = [Polygon(list(zip(w[::2], w[1::2]))).buffer(1) for w in d['water']]; out = []; mine = {}
    bl = []
    for b in d['blocks']: c, s = math.cos(b[2]), math.sin(b[2]); bl.append(Polygon([(b[0] + c * u + s * v, b[1] - s * u + c * v) for u, v in ((-b[3] / 2, -b[4] / 2), (b[3] / 2, -b[4] / 2), (b[3] / 2, b[4] / 2), (-b[3] / 2, b[4] / 2))]))
    BT = STRtree(bl) if bl else None
    def put(kind, door, x, v, turn=0.):
        X, Y, a = door; c, s = math.cos(a), math.sin(a); px, pz = X + c * x + s * v, Y - s * x + c * v; a += turn; c, s = math.cos(a), math.sin(a); w, h = SIZE[kind[:-2] if kind.endswith('_b') else kind]
        q = Polygon([(px + c * u + s * t, pz - s * u + c * t) for u, t in ((-w, -h), (w, -h), (w, h), (-w, h))])
        if max(abs(px), abs(pz)) > d['half'] - 4 or any(houses[i].intersects(q) for i in HT.query(q)) or any(roads[i].intersects(q) for i in RT.query(q)) or any(o.intersects(q) for o in wet): return False
        if BT is not None and any(bl[i].intersects(q) for i in BT.query(q)) or PT is not None and len(PT.query(q.buffer(.7))): return False
        g = (int(px // 12), int(pz // 12))
        if any(o.intersects(q) for i in (-1, 0, 1) for j in (-1, 0, 1) for o in mine.get((g[0] + i, g[1] + j), ())): return False
        mine.setdefault(g, []).append(q); k = R.uniform(.9, 1.0); out.append((NAMES.index(kind), px, pz, a, k, R.randrange(8))); return True
    for o in doors:
        s = R.choice((-1, 1)); r = R.random
        if r() < .32: put('yard_rangoli', o, 0, 1.75)
        if r() < .6: put('yard_slippers', o, s * 1.15, .32)
        if r() < .34: put(R.choice(['yard_tulsi', 'yard_tulsi_b']), o, -s * R.uniform(1.5, 2.3), R.uniform(1.3, 1.9))
        if r() < .36: put('yard_water', o, s * R.uniform(2.3, 2.8), .58)
        elif r() < .5: put('yard_bench', o, s * R.uniform(2.2, 2.7), .56)
        k = R.choices(['', 'yard_wash', 'yard_stove', 'yard_chilli', 'yard_line'], [30, 16, 14, 20, 20])[0]
        if k: put(k, o, -s * R.uniform(2.9, 3.6) if k != 'yard_line' else s * R.uniform(.5, 2.5), R.uniform(1.2, 1.8) if k != 'yard_line' else R.uniform(2.7, 3.4), R.uniform(-.25, .25))
    f = bytearray(); H, C, N = d['half'], d['cell'], d['nc']; by = {}
    for t in out: by.setdefault((t[0], *(min(N - 1, max(0, int((v + H) // C))) for v in t[1:3])), []).append(t)
    f += struct.pack('<I', len(by))
    for (k, x, y), l in sorted(by.items()):
        f += struct.pack('<4i', k, x, y, len(l))
        for _, px, pz, a, t, v in l: c, s = math.cos(a), math.sin(a); f += np.array([c, 0, s, px, 0, 1, 0, 0, -s, 0, c, pz, t, t, t, 1, v, (px * 7.13 + pz * 3.77) % 1, 0, 0], '<f4').tobytes()
    (D / z / 'yard.bin').write_bytes(b'ZP1\0' + struct.pack('<I', len(f)) + Z.compress(bytes(f), asbytes=True)); return len(out), len(doors)
if __name__ == '__main__':
    for z in sys.argv[1:] or sorted(p.parent.name for p in D.glob('*/items.bin')): print(z, yard(z), flush=True)
