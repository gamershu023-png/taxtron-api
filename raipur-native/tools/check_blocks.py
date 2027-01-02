#!/opt/bpy/bin/python
"""Looks for solid blocks (pillars, walls, booths) that stand on a road where traffic drives: python check_blocks.py [zone ...]"""
import json, sys, math
from pathlib import Path
from shapely.geometry import LineString, Polygon
D = Path(__file__).resolve().parent.parent / 'game/data'; tot = 0
for f in sorted(D.glob('*/zone.json')):
    k = f.parent.name
    if len(sys.argv) > 1 and k not in sys.argv[1:]: continue
    z = json.loads(f.read_text()); L = [(LineString(list(zip(e['p'][::2], e['p'][1::2]))), e['w']) for e in z['edges']]; bad = []
    for b in z['blocks']:
        if len(b) > 6 and b[6] > 2.5 or math.hypot(b[0], b[1]) > 740: continue
        c, s = math.cos(b[2]), math.sin(b[2]); q = Polygon([(b[0] + c * u + s * v, b[1] - s * u + c * v) for u, v in ((-b[3] / 2, -b[4] / 2), (b[3] / 2, -b[4] / 2), (b[3] / 2, b[4] / 2), (-b[3] / 2, b[4] / 2))])
        for l, w in L:
            d = l.distance(q)
            if d < w / 2 - .5: bad.append((round(b[0]), round(b[1]), round(d, 1), w)); break
    tot += len(bad)
    if bad: print(k, len(bad), bad[:12])
print('blocks on a road:', tot)
