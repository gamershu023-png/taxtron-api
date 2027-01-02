#!/usr/bin/env python3
"""Turns open map data into one playable zone of the native game.

  python3 bake_map.py <folder with Overture parquet files> ddnagar

Writes game/data/<zone>/: shell.bin (house walls, slabs, roofs), ground.bin (soil, kerbs, footpaths, water, flyover),
items.bin (every placed kit part), wires.bin, zone.json (roads, places, cells) and the ground maps (sdf.png, shade.png, cover.png).
Road lines, outlines, ponds and parks are map data. Widths, storeys, colours, fronts and street furniture are estimates.
x = east, z = south, metres from the middle of the place."""
import json, math, random, sys, struct
from pathlib import Path
import numpy as np, pyarrow.parquet as pq, shapely
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import distance_transform_edt, gaussian_filter
import shapely.ops
from shapely import STRtree
from shapely.geometry import LineString, MultiPolygon, Point, Polygon, box
from shapely.ops import unary_union, substring, linemerge
HERE = Path(__file__).resolve().parent
SRC, ZONE = Path(sys.argv[1]), sys.argv[2]
Z = json.loads((HERE / 'zones.json').read_text())[ZONE]
OUT = HERE.parent / 'game/data' / ZONE; OUT.mkdir(parents=True, exist_ok=True)
LON, LAT = Z['center']; KX, KZ = 111320 * math.cos(math.radians(LAT)), 110700
H, CELL = Z['half'], 80
BLOCKS = []; RND = random.Random(41); SEED = Z.get('seed', 0); AREA = box(-H, -H, H, H); WIDE = AREA.buffer(60, join_style='mitre')
KIT = [k for g in json.loads((HERE / 'kit.json').read_text()).values() for k in g]; KI = {k: i for i, k in enumerate(KIT)}
def loc(w): return shapely.transform(shapely.from_wkb(w), lambda a: np.c_[(a[:, 0] - LON) * KX, -(a[:, 1] - LAT) * KZ])
def table(t): return pq.read_table(SRC / f'{t}.parquet').to_pylist()
def polys(g, least=.5): return [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon' and p.area > least]
def lines(g, least=.5): return [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'LineString' and p.length > least]

# ================================================================= roads
feet = []
for b in table('building'):
    g = loc(b['geometry'])
    if g.intersects(WIDE):
        for p in polys(g, 9): feet.append((p, b))
for h_ in Z.get('houses', []): feet.append((Polygon(h_['g']), dict(num_floors=h_['floors'], shop=h_.get('shop'))))   # buildings the map has no outline for, see docs/locations
if 'steel' in Z: exec(compile((HERE / 'bake_steel.py').read_text(), 'bake_steel.py', 'exec')); feet = [f for f in feet if not PLANT0.contains(f[0].centroid)]
ft = STRtree([p for p, _ in feet])
RING = 'ring' in Z; CITY = not RING or 'memorial' in Z; ring = Z.get('ring', dict(island=0, outer=0, width=0)); O = Point(0, 0); WID = Z.get('widths', {})   # a chowk without a roundabout has no ring
major = [LineString(l) for l in Z['major']]
roads = []
if 'fly' in Z: exec(compile((HERE / 'bake_fly.py').read_text(), 'bake_fly.py', 'exec'))             # flyovers one can drive on
def SHIFT(rows): # two roads that run closer together than their widths: one is led a little aside, back on its line at both ends; shift = [[end of an id, dx, dz, from m, to m, metres to change over]...]
    for i, dx, dz, a, b, t in Z.get('shift', []):
        s = next(r for r in rows if r['id'].endswith(i)); g = loc(s['geometry']); n = int(g.length / 8); o = []
        for k in range(n + 1):
            q = g.interpolate(g.length * k / n); d = g.length * k / n; f = max(0, min(1, (d - a) / t, (b - d) / t)); f = f * f * (3 - 2 * f); o.append((Z['center'][0] + (q.x + dx * f) / KX, Z['center'][1] - (q.y + dz * f) / KZ))
        s['geometry'] = shapely.to_wkb(LineString(o))
    return rows
def JOIN(rows): # closes a small gap of the map: the end of one road is led to a point on another; join = [[end of an id, end of an id, x, z]...]
    for a, b, x, z in Z['join']:
        s, t = [next(r for r in rows if r['id'].endswith(i)) for i in (a, b)]; lon, lat = Z['center'][0] + x / KX, Z['center'][1] - z / KZ; g, h = shapely.from_wkb(s['geometry']), shapely.from_wkb(t['geometry']); at = h.project(Point(lon, lat), normalized=True); q = h.interpolate(at, normalized=True); k = 'join' + a + b
        near_end = Point(g.coords[-1]).distance(q) < Point(g.coords[0]).distance(q); c = list(g.coords); L0 = g.length; g = LineString(c + [q.coords[0]] if near_end else [q.coords[0]] + c); f = L0 / g.length
        s['geometry'] = shapely.to_wkb(g); s['connectors'] = [dict(connector_id=e['connector_id'], at=e['at'] * f if near_end else 1 - (1 - e['at']) * f) for e in s['connectors']]; s['connectors'] = s['connectors'] + [dict(connector_id=k, at=1.)] if near_end else [dict(connector_id=k, at=0.)] + s['connectors']
        t['connectors'] = sorted(t['connectors'] + [dict(connector_id=k, at=at)], key=lambda e: e['at'])
    return rows
for s in FLY0(table('segment')) if 'fly' in Z else JOIN(SHIFT(table('segment'))) if 'join' in Z else table('segment'):
    if s['subtype'] != 'road' or s['class'] in ('footway', 'cycleway', 'steps', 'path') or 'lake' in Z and s['class'] == 'pedestrian' or s['id'][-8:] in Z.get('drop', []): continue
    g = loc(s['geometry'])
    if not g.intersects(WIDE) or 'steel' in Z and INPLANT(s, g): continue
    ow = any(a.get('access_type') == 'denied' and (a.get('when') or {}).get('heading') == 'backward' for a in s['access_restrictions'] or [])
    isring = (s['names'] or {}).get('primary') == Z.get('ring_name', '-')
    big = s['class'] in WID; link = s.get('subclass') == 'link' or any('is_link' in (f['values'] or []) for f in s['road_flags'] or [])
    mj = isring or big or bool(major) and any(shapely.Point(g.interpolate(t, normalized=True)).distance(m) < 15 for m in major for t in (.5,)) and s['class'] != 'living_street' and any(m.hausdorff_distance(substring(m, max(0, m.project(Point(g.coords[0])) - 1), m.project(Point(g.coords[-1])) + 1)) >= 0 for m in major) and max(min(Point(c).distance(m) for m in major) for c in g.coords) < 16
    deck = s['class'] in Z.get('deck', []) or 'rail' in Z and any('is_bridge' in (f['values'] or []) for f in s['road_flags'] or [])
    if isring: w = ring['width']
    elif deck: w = 8.6
    elif big: w = WID.get(s['class'] + '_link', 5) if link else WID[s['class']] * (.62 if ow and s['class'] in ('secondary', 'tertiary') else 1)
    else:
        clear = sorted(2 * min([feet[i][0].distance(g.interpolate(d)) for i in ft.query(g.interpolate(d).buffer(14))] or [14]) for d in np.arange(2, max(3, g.length), 6))
        c = clear[len(clear) // 4]; lo, hi = {'secondary': (10, 12), 'tertiary': (7, 8)}.get(s['class'], (4.6, 7) if mj and ow else (6.6, 8.4) if mj else (3.3, 5) if s['class'] == 'residential' else (2.9, 3.9))
        w = min(hi, max(lo, c * .58))
    if ow and g.length < 40 and any(Point(q[:2]).distance(g) < 14 for q in Z.get('rounds', [])): w = min(w, 6.4)   # lanes round a small island
    roads.append(dict(id=s['id'][:8], g=g, cls=s['class'], name=(s['names'] or {}).get('primary'), ow=ow, ring=isring, major=mj or s['class'] in ('tertiary', 'secondary'), deck=deck, link=link, w=round(w, 2), con=[(c['connector_id'][:12], c['at']) for c in s['connectors']]))
ground = [r for r in roads if not r['deck']]
def TAILS(nodes, edges): # roads that leave the map: their last piece, up to the edge, belongs to the traffic too
    room = box(-H - 10, -H - 10, H + 10, H + 10); n0 = len(edges); at = {}
    def node_at(p):
        for i, q in enumerate(nodes):
            if abs(q[0] - p[0]) < .7 and abs(q[1] - p[1]) < .7: return i
        nodes.append([round(p[0], 2), round(p[1], 2)]); return len(nodes) - 1
    for r in ground:
        cs = sorted(r['con'], key=lambda c: c[1])
        for (_, a), (_, b) in zip(cs, cs[1:]):
            s = substring(r['g'], a, b, True) if b - a > 1e-6 else Point(0, 0)
            if s.geom_type != 'LineString' or AREA.buffer(20).contains(s): continue
            for l in lines(s.intersection(room), 12):
                ends = [l.coords[0], l.coords[-1]]; inner = [math.dist(ends[0], s.coords[0]) < .1, math.dist(ends[1], s.coords[-1]) < .1]
                if any(inner): edges.append(dict(a=node_at(ends[0]), b=node_at(ends[1]), w=r['w'], ow=int(r['ow']), m=int(r['major']), ring=int(r['ring']), name=r['name'], p=[round(v, 2) for c in l.coords for v in c], tail=1))
    print('roads to the edge', len(edges) - n0)
if '--edges' in sys.argv: # only adds these pieces to a finished place
    f_ = OUT / 'zone.json'; d_ = json.loads(f_.read_text()); d_['edges'] = [e for e in d_['edges'] if not e.get('tail')]; TAILS(d_['nodes'], d_['edges']); f_.write_text(json.dumps(d_, ensure_ascii=False, separators=(',', ':'))); sys.exit()
strips = {1: [], 0: []}
for r in ground:
    if not r['ring']: strips[r['major']].append(r['g'].buffer(r['w'] / 2, cap_style='round'))
annulus = O.buffer(ring['outer'], 64)
main = unary_union(strips[1] + [annulus]).buffer(Z.get('close', 5)).buffer(-Z.get('close', 5))   # close: less where two bridges stand side by side
lane = unary_union(strips[0]).buffer(1.6).buffer(-1.6)
asphalt = main.union(lane).buffer(.9).buffer(-.9)
# the divider between two one-way carriageways
ones = unary_union([r['g'].buffer(r['w'] / 2) for r in ground if r['ow'] and not r['ring'] and r['major']])
gap = ones.buffer(Z.get('gap', 4)).buffer(-Z.get('gap', 4)).difference(ones.buffer(.02)).difference(annulus.buffer(4)).difference(unary_union([r['g'].buffer(r['w'] / 2 + .8) for r in ground if not (r['ow'] and r['major'])]))
if CITY: # where main roads meet the crossing stays open
    import collections
    gap = gap.difference(unary_union([Point(p).buffer(11) for p, k in collections.Counter(tuple(np.round(r['g'].coords[i], 1)) for r in ground if r['major'] and not r['link'] for i in (0, -1)).items() if k > 2] or [Polygon()]))
median = unary_union([p for p in polys(gap.buffer(-.25).buffer(.25)) if p.area > (14 if CITY else 6)])
island = O.buffer(ring['island'], 64)
asphalt = asphalt.difference(median).difference(island)
for q in Z.get('rounds', []):                                                    # small roundabouts: the face inside the ring of lanes on the map
    face = [f for f in shapely.ops.polygonize(unary_union([r['g'] for r in ground if r['g'].distance(Point(q[:2])) < 30])) if f.buffer(1).contains(Point(q[:2]))]
    if face: isl_ = min(face, key=lambda f: f.area).buffer(-3.3); asphalt = asphalt.union(min(face, key=lambda f: f.area).buffer(3.6)).difference(isl_); median = median.difference(isl_.buffer(7)); main = main.union(isl_.buffer(6)); print('round', q, 'radius', round(math.sqrt(isl_.area / math.pi), 1))
if 'bus' in Z: exec(compile((HERE / 'bake_bus.py').read_text(), 'bake_bus.py', 'exec')); BUS0()
def quadbox(c, ax, lx, lz):
    """rectangle round c, lx along ax and lz across it"""
    nx, nz = ax[1], -ax[0]; return Polygon([(c[0] + ax[0] * u * lx / 2 + nx * v * lz / 2, c[1] + ax[1] * u * lx / 2 + nz * v * lz / 2) for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
if 'rail' in Z: exec(compile((HERE / 'bake_rail.py').read_text(), 'bake_rail.py', 'exec')); RAILKEEP = RAIL1(); median = median.difference(Point(DIP[:2]).buffer(DIP[3]))   # tracks, platforms, station
if 'fly' in Z: FLY1(); median = median.difference(LOWP.buffer(1))
water = unary_union([p for r in table('water') for p in polys(loc(r['geometry'])) if p.intersects(WIDE)] or [Polygon()]).difference(asphalt.buffer(1.2)).intersection(WIDE)
water = unary_union(polys(water.buffer(-2).buffer(2), 200) or [Polygon()])
if 'statue' in Z: exec(compile((HERE / 'bake_statue.py').read_text(), 'bake_statue.py', 'exec')); ISLE()
if 'river' in Z: exec(compile((HERE / 'bake_river.py').read_text(), 'bake_river.py', 'exec')); RIVER0()
if 'zoo' in Z: exec(compile((HERE / 'bake_zoo.py').read_text(), 'bake_zoo.py', 'exec'))
green = unary_union([p for r in table('land_use') for p in polys(loc(r['geometry'])) if r['class'] in ('park', 'grass', 'garden', 'recreation_ground', 'pitch') and p.area < 1e6 and p.intersects(WIDE)] + [Polygon(p) for p in Z.get('lawns', [])] or [Polygon()]).difference(asphalt.buffer(2.3))

# ================================================================= houses
def regular(p):
    p = Polygon(p.exterior).simplify(.45); r = p.minimum_rotated_rectangle
    if r.geom_type == 'Polygon' and p.area / r.area > .8: p = r
    return shapely.geometry.polygon.orient(p, 1)
if 'bazaar' in Z: exec(compile((HERE / 'bake_bazaar.py').read_text(), 'bake_bazaar.py', 'exec')); BAZAAR1()   # rows of small shops where the map has no outlines
if 'air' in Z or 'bowl' in Z: exec(compile((HERE / 'bake_parks.py').read_text(), 'bake_parks.py', 'exec'))
if 'bowl' in Z: exec(compile((HERE / 'bake_bowl.py').read_text(), 'bake_bowl.py', 'exec'))
if 'jayanti' in Z: exec(compile((HERE / 'bake_stadium.py').read_text(), 'bake_stadium.py', 'exec'))
if 'air' in Z: exec(compile((HERE / 'bake_air.py').read_text(), 'bake_air.py', 'exec'))
houses = []; taken = []; HALLS = []
keepout = unary_union([globals().get('LAND_ISLAND', Polygon()), asphalt.buffer(2.4 if CITY else .55), water.buffer(1.5 + Z.get('lake', {}).get('width', 0)), median, O.buffer(ring['outer'] + 2.4) if RING else Polygon()] + [r['g'].buffer(6.5) for r in roads if r['deck']] + ([RAILKEEP] if 'rail' in Z else []) + ([FLYP.buffer(1.6)] if 'fly' in Z else [])); shapely.prepare(keepout)
for p, b in sorted(feet, key=lambda f: -f[0].area):
    if 'stadium' in Z and p.centroid.distance(Point(Z['stadium'])) < 80 and not p.interiors: continue   # nothing is built on the playing field
    if 'stadium' in Z and p.area > 5000 and any(Polygon(p.exterior).contains(Point(q)) for q in (Z['stadium'], Z['arena'])): HALLS.append(p); continue   # open ground and sports hall, see bake_statue.py
    if 'air' in Z and p.intersects(AIRNO): continue   # drawn by bake_air.py
    if 'bowl' in Z and p.distance(Point(Z['bowl']['at'])) < 158: continue   # drawn by bake_bowl.py
    if 'jayanti' in Z and Polygon(p.exterior).intersects(JNO): continue   # the stands are drawn by bake_stadium.py
    q = regular(p); a0 = q.area
    if 'rail' in Z and RAILKEEP.contains(q.representative_point()): continue
    if q.intersects(keepout): q = max(polys(q.difference(keepout), 0) or [Polygon()], key=lambda v: v.area)
    near = [h['g'] for h in taken if h['g'].distance(q) < .05] if False else []
    if q.is_empty or q.area < 11 or q.area < a0 * .35: continue
    houses.append(dict(g=q, b=b))
tree = STRtree([h['g'] for h in houses])
for i, h in enumerate(houses):
    for j in sorted(tree.query(h['g'])):
        if j < i and houses[j] and houses[j]['g'].intersects(h['g']):
            h['g'] = max(polys(h['g'].difference(houses[j]['g'].buffer(.06)), 0) or [Polygon()], key=lambda v: v.area)
    c = h['g'].buffer(-.35, join_style='mitre').buffer(.35, join_style='mitre')
    c = max(polys(c, 0) or [Polygon()], key=lambda v: v.area).simplify(.3)
    h['g'] = shapely.geometry.polygon.orient(Polygon(c.exterior), 1) if not c.is_empty else c
houses = [h for h in houses if h['g'].area > 10 and h['g'].centroid.within(WIDE)]
exec(compile((HERE / 'bake_temple.py').read_text(), 'bake_temple.py', 'exec')); TEMPLE1()
if 'bus' in Z: BUS1()
RMP = []; LIT = globals().get('LIT', [])
if 'modern' in Z: exec(compile((HERE / 'bake_modern.py').read_text(), 'bake_modern.py', 'exec'))
tree = STRtree([h['g'] for h in houses]); SOLID = unary_union([h['g'] for h in houses] + [t[0] for t in TEMPLES] + RMP); shapely.prepare(SOLID)
mainedge = unary_union([r['g'] for r in ground if r['major']]); shapely.prepare(mainedge)
alledge = unary_union([r['g'] for r in ground]); shapely.prepare(asphalt)

# ================================================================= mesh builders
class Mesh:
    def __init__(s): s.v, s.n, s.uv, s.c, s.e, s.i = {}, {}, {}, {}, {}, {}; s.cnt = {}
    def add(s, pts, nrm, uv, col, ext, tri=None):
        """one flat face; pts n*3, uv n*2 (metres), col rgb 0..1, ext n*2 (metres below top, layer)"""
        pts = np.asarray(pts, float); c = pts.mean(0); k = (int((c[0] + H) // CELL), int((c[2] + H) // CELL))
        k = (min(max(k[0], 0), NC - 1), min(max(k[1], 0), NC - 1))
        V = s.v.setdefault(k, []); b = s.cnt.get(k, 0); V.append(pts); m = len(pts); s.cnt[k] = b + m
        s.n.setdefault(k, []).append(np.tile(nrm, (m, 1)) if np.ndim(nrm) == 1 else nrm); s.uv.setdefault(k, []).append(np.asarray(uv, float))
        s.c.setdefault(k, []).append(np.tile(np.append(col, 1)[:4], (m, 1)) if np.ndim(col) == 1 else np.asarray(col)); s.e.setdefault(k, []).append(np.asarray(ext, float) if np.ndim(ext) == 2 else np.tile(ext, (m, 1)))
        t = np.asarray(tri if tri is not None else [[0, 2, 1], [0, 3, 2]]) # clockwise = front in Godot
        s.i.setdefault(k, []).append(t + b)
    def write(s, path):
        with open(path, 'wb') as f:
            f.write(struct.pack('<I', len(s.v)))
            for k in sorted(s.v):
                v, n, uv, c, e, i = (np.concatenate(getattr(s, a)[k]) for a in ('v', 'n', 'uv', 'c', 'e', 'i'))
                f.write(struct.pack('<4i', *k, len(v), i.size))
                for a, t in ((v, '<f4'), (n, '<f4'), (uv, '<f4'), (e, '<f4')): f.write(a.astype(t).tobytes())
                f.write((np.clip(c, 0, 1) * 255).astype('u1').tobytes()); f.write(i.astype('<i4').tobytes())
        return sum(len(x) for x in s.i.values()), sum(sum(len(t) for t in x) for x in s.i.values())
NC = math.ceil(2 * H / CELL)
shell, gm, deco = Mesh(), Mesh(), Mesh(); PLAIN = Z.get('plain', bool(Z.get('district')) and Z.get('half') != 520)     # the towns made automatically keep simple fronts
UP = np.array([0, 1, 0.])
def wall(m, a, b, y0, y1, col, layer, top=None, u0=0):
    """upright face from a to b (x, z); its front looks to the right of a->b seen from above with z down"""
    dx, dz = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dz)
    if L < .02 or y1 - y0 < .01: return
    n = np.array([dz / L, 0, -dx / L]); top = y1 if top is None else top
    m.add([(a[0], y0, a[1]), (b[0], y0, b[1]), (b[0], y1, b[1]), (a[0], y1, a[1])], n, [(u0, y0), (u0 + L, y0), (u0 + L, y1), (u0, y1)], col, [(top - y0, layer), (top - y0, layer), (top - y1, layer), (top - y1, layer)], [[0, 1, 2], [0, 2, 3]])
def flat(m, p, y, col, layer, up=True, d=9):
    for q in polys(p, .01):
        t = shapely.constrained_delaunay_triangles(q)
        for c in t.geoms:
            x = np.asarray(c.exterior.coords)[:3]
            ccw = (x[1][0] - x[0][0]) * (x[2][1] - x[0][1]) - (x[1][1] - x[0][1]) * (x[2][0] - x[0][0]) > 0
            m.add(np.c_[x[:, 0], np.full(3, y), x[:, 1]], UP if up else -UP, x, col, (d, layer), [[0, 1, 2]] if ccw == up else [[0, 2, 1]])
def prism(m, p, y0, y1, col, layer, top=True, under=False, topcol=None, toplayer=None):
    for q in polys(p, .01):
        q = shapely.geometry.polygon.orient(q, 1)
        for r in [q.exterior] + list(q.interiors):
            c = list(r.coords); u = 0
            for a, b in zip(c, c[1:]): wall(m, a, b, y0, y1, col, layer, u0=u); u += math.dist(a, b)
        if top: flat(m, q, y1, topcol if topcol is not None else col, layer if toplayer is None else toplayer)
        if under: flat(m, q, y0, col, layer, False)

items = []
def put(kind, x, z, y=0, yaw=0, s=(1, 1, 1), col=(1, 1, 1), v=0):
    if kind in ('weeds', 'sandpile', 'bricks', 'junk', 'bin', 'handpump', 'dog') and max(col) - min(col) > .02 and kind != 'weeds': col = (1, 1, 1)
    if kind in ('litter', 'stones', 'charpai', 'woodpile', 'wickets'): col = (1, 1, 1)
    if kind == 'weeds': k = R.uniform(.8, 1.1); col = (k, k * R.uniform(.9, 1), k * .9)
    if kind == 'cow': col = hx(R.choice(['d8cbb6', 'cdbfa8', '8f6844', 'a98660', '6b513a', '4a3d33']))
    if abs(x) > H + 60 or abs(z) > H + 60: return
    items.append((KI[kind], x, y, z, yaw % (2 * math.pi), *(s if np.ndim(s) else (s, s, s)), *col, v))
# ---- where things may stand
occ = [h['g'].buffer(.15) for h in houses]; occ_t = STRtree(occ); extra = []; grid = {}
def free(p, road=True, r=None):
    if road and asphalt.intersects(p): return False
    if any(occ[i].intersects(p) for i in occ_t.query(p)): return False
    b = p.bounds
    for i in range(int(b[0] // 20), int(b[2] // 20) + 1):
        for j in range(int(b[1] // 20), int(b[3] // 20) + 1):
            if any(q.intersects(p) for q in grid.get((i, j), ())): return False
    return not water.intersects(p) and not median.intersects(p)
def claim(p):
    if p.is_empty: return
    b = p.bounds
    for i in range(int(b[0] // 20), int(b[2] // 20) + 1):
        for j in range(int(b[1] // 20), int(b[3] // 20) + 1): grid.setdefault((i, j), []).append(p)

if 'district' in Z: # room for the player's vehicles, before walls and yards take it
    rd_ = [np.array(q[:2], float) for q in Z['game']['rides']]; yw_ = Z['game']['rides'][0][2]; hd_ = np.array([math.sin(yw_), math.cos(yw_)]); lf_ = np.array([hd_[1], -hd_[0]])
    for g_ in (LineString([Z['game']['start'][:2], *rd_[::-1], rd_[0] + hd_ * 5]).buffer(1.9), LineString([rd_[0] + hd_ * 3, rd_[0] + hd_ * 9 - lf_ * 4]).buffer(2.2), LineString([rd_[0] + hd_ * 1, rd_[0] + hd_ * 5 - lf_ * 4]).buffer(1.6)): extra.append(g_); claim(g_)   # and the way from there onto the road

# ================================================================= house grammar
hx = lambda s: np.array([int(s[i:i + 2], 16) for i in (0, 2, 4)]) / 255
PAINT = [hx(c) for c in 'f0e2bf f2d9a0 f6eedd efc793 f0b896 e6cfa4 f2dfe2 e9b3aa bfdcc0 a5cddb c3dcea f4f0e6 e3d9c2 f7e6a8 ecc86e dd9a70 d0c8b6 8fbdd0 f0d3c4 f5f0e2 b6d6a6 f3b0a0 c9b6dd f4cf7a'.split()]
TRIM = [hx(c) for c in '8c4a36 a5573a 7a3b35 5d4a3c b9743f 6f7f86 e9e4d8 c9a46a 94645a 4f5f66'.split()]
CONC = hx('b5aea2'); ROOF = hx('a79f92'); FL = 3.15; PL = .45
apron = []; doors = []
def edges(p):
    c = list(p.exterior.coords); return [(np.array(a), np.array(b)) for a, b in zip(c, c[1:]) if math.dist(a, b) > .05]
def outward(a, b): d = (b - a) / max(1e-6, np.linalg.norm(b - a)); return np.array([d[1], -d[0]])
GREEN = Z.get('green', 1); LOW = Z.get('low', 0)                                     # smaller towns in the forest districts: more trees, fewer storeys
TOWN = Z.get('township')                                                             # planned steel town: low quarters in a few washes of colour, shops only in the markets, many trees
if TOWN: PAINT = [hx(c) for c in TOWN['paint'].split()]
signs = json.loads((HERE / 'signs.json').read_text()); real = [dict(s) for s in signs['zones'].get(Z.get('sheet', ZONE), signs['real'])]; NS = min(len(signs['generic']), 48 - len(real))
for s in real:
    s['used'] = False
    if s.get('zone', ZONE) != ZONE: s.pop('board'); s.pop('at')                       # a sheet can serve several towns
stat = dict(shops=0, floors={})
exec(compile((HERE / 'bake_front.py').read_text(), 'bake_front.py', 'exec'))
for hi, h in enumerate(houses):
    g = h['g']; c = g.centroid; P = (c.x, c.y); E = edges(g); b = h['b']; R = random.Random(hi * 7919 + 5 + SEED); mod = MSTYLE(hi, h) if 'modern' in Z else None
    known = next((f for x, z, f in Z.get('floors', []) if g.contains(Point(x, z))), None); deckpark = any(g.contains(Point(q)) for q in Z.get('parkade', []))
    dm = g.distance(mainedge); da = g.distance(asphalt); big = g.area
    shop = bool(b.get('shop')) or dm < Z.get('shop', [14, 9])[0] and da < Z.get('shop', [14, 9])[1] and big > 30 and R.random() < (.92 if dm < 9 else .6) or (da < 2.2 and big > 30 and R.random() < .10)
    n = b['num_floors'] or (1 if big < 32 else R.choices([2, 3, 4], [2, 5, 3])[0] if dm < 14 and big > 70 else R.choices([1, 2, 3], [3, 6, 2])[0])
    if LOW and not b['num_floors']: n = max(1, n - (R.random() < LOW))
    if TOWN: shop = shop and any(math.dist(P, m[:2]) < m[2] for m in TOWN['markets']) or any(math.dist(P, m[:2]) < m[2] for m in TOWN['markets']) and da < 14 and big > 30 and R.random() < .7; n = b['num_floors'] or (R.choices([1, 2], [2, 3])[0] if shop else R.choices([1, 2, 3], [5, 5, .5 if big > 150 else 0])[0])
    n = int(min(n, 5)); hall = big > 420 and not shop
    if hall: n = min(n, 2) if not CITY else R.choices([2, 3], [3, 2])[0] if big < 1500 else 2
    if known: n = known
    if deckpark: shop, hall = False, True
    if hi in [int(tree.nearest(Point(q))) for q in Z.get('lake', {}).get('gurudwara', []) + Z.get('gurudwara', [])]: shop = False; n = 2
    stat['floors'][n] = stat['floors'].get(n, 0) + 1
    bare = (not shop and R.random() < (.07 if not TOWN else .01)); paint = PAINT[R.randrange(len(PAINT))]; paint = np.clip(paint * R.uniform(.9, 1.04), 0, 1); trim = TRIM[R.randrange(len(TRIM))]
    second = paint if R.random() < .6 else np.clip(PAINT[R.randrange(len(PAINT))], 0, 1); lay = 3 if bare else (1 if R.random() < .12 else 0); wc = np.ones(3) if bare else paint
    if Z.get('gurudwara') and hi in [int(tree.nearest(Point(q))) for q in Z['gurudwara']]: bare = False; lay = 0; paint = second = wc = hx('f3efe4'); trim = hx('e2b04a')
    plinth = .18 if shop else PL; top = plinth + n * FL; par = .95 if R.random() < .85 else .35
    # the front: the long edge that looks at the nearest road
    def score(e):
        a, q = e; m = (a + q) / 2; o = outward(a, q); L = np.linalg.norm(q - a); near = shapely.Point(m + o * .5); r = alledge if not shop else (mainedge if dm < 14 else alledge)
        np_ = r.interpolate(0) if False else shapely.shortest_line(near, r).coords[-1]; d = np.array(np_) - m; l = np.linalg.norm(d) or 1
        return (o @ d / l) * 1.0 + min(L, 12) * .045 - l * .012
    F = max(range(len(E)), key=lambda i: score(E[i])); h['front'] = F
    if mod: MODERN(hi, h, E, F, mod); continue
    wins = R.choice(['win_grille', 'win_slide', 'win_grille', 'win_wood']); wtint = trim if R.random() < .6 else hx('e8e4da'); chh = R.random() < .8; stairs = False
    for i, (a, q) in enumerate(E):
        L = float(np.linalg.norm(q - a)); d = (q - a) / L; o = outward(a, q); yaw = math.atan2(o[0], o[1]); m = (a + q) / 2
        clear = not any(houses[j]['g'].distance(shapely.Point(m + o * 1.5)) < .2 for j in tree.query(shapely.Point(m + o * 1.5).buffer(.2)) if j != hi)
        front = i == F or (shop and abs(dm - 5) < 9 and L > 5 and shapely.Point(m + o * 4).distance(mainedge) < 8 and clear)
        bays = 0; nice = not (PLAIN or bare or hall and big > 2500 or deckpark) and clear; units = unit(a, q, random.Random(hi * 13 + i), wc, second) if nice else [(0, L, wc)]
        if shop and front and L > 3.1 and clear:
            bays = int((L - .3) // 3.05); pad = (L - bays * 3.05) / 2; y = plinth + 2.95
            wall(shell, a, a + d * pad, 0, y, wc, lay, top); wall(shell, q - d * pad, q, 0, y, wc, lay, top); [wall(shell, a + d * s0, a + d * s1, y, top + par, c_, lay, top + par, s0) for s0, s1, c_ in units]
            wall(shell, a + d * pad, q - d * pad, 0, plinth, CONC, 2, 9)
            for k in range(bays):
                u = a + d * (pad + (k + .5) * 3.05); kind = R.choices(['shop_a', 'shop_b', 'shop_c', 'shop_shut'], [4, 3, 3, 4])[0]
                put(kind, *u, plinth, yaw, col=np.clip(hx(R.choice(['d8d2c4', 'c9dcd6', 'e6d9b8', 'd9c3b0'])), 0, 1), v=R.randrange(8)); stat['shops'] += 1
                sg = None; W = shapely.Point(u)
                for s in real:
                    if not s['used'] and 'at' in s and 'board' not in s and math.dist(s['at'], u) < 34: sg = s; s['used'] = True; s['x'], s['z'] = [round(float(t), 1) for t in u + o * 2]; break
                put('sign', *(u + o * .13), plinth + 3.0, yaw, v=NS + real.index(sg) if sg else R.randrange(NS))
                if R.random() < .5: put('awning', *(u + o * .1), plinth + 2.72, yaw, (1, 1, R.uniform(.8, 1.25)), hx(R.choice(['2f6f9f', 'c24a2e', '2f7d4f', 'd8a02f', 'd7d2c6', '7a3f6d'])), R.randrange(2))
                if R.random() < .5:
                    kind = R.choice(['crates', 'chairs', 'lpg', 'board', 'sacks', 'cartons']); w_ = u + o * R.uniform(.7, 1.15) + d * R.uniform(-1, 1)
                    if free(shapely.Point(w_).buffer(.35)): put(kind, *w_, .0, yaw + R.uniform(-.3, .3), v=R.randrange(8)); claim(shapely.Point(w_).buffer(.3))
        elif deckpark and clear: wall(shell, a, q, 0, plinth, CONC, 2, 9); wall(shell, a, q, top, top + par, hx('e6e0d2'), lay, top + par)
        else: side = wc if R.random() < .8 or i == F else second; [wall(shell, a + d * s0, a + d * s1, 0, top + par, c_ if len(units) > 1 else side, lay, top + par, s0) for s0, s1, c_ in units]
        # parapet inside
        t = .13
        if par > .2: wall(shell, q - o * t, a - o * t, top, top + par, wc * .96, lay, top + par); shell.add([(*(p_),) for p_ in ((a[0], top + par, a[1]), (q[0], top + par, q[1]), (q[0] - o[0] * t, top + par, q[1] - o[1] * t), (a[0] - o[0] * t, top + par, a[1] - o[1] * t))], UP, [(0, 0), (L, 0), (L, t), (0, t)], trim if not bare else CONC, (9, 2), [[0, 1, 2], [0, 2, 3]])
        # slab lines
        if clear and not bare:
            for f in range(1, n + 1):
                y = plinth + f * FL; e = .07 if f < n else .34; th = .16 if f < n else .11
                if f == n and not front and R.random() < .5: continue
                wall(shell, a + o * e - d * e, q + o * e + d * e, y - th, y, trim if f == n or R.random() < .9 else wc, 2, y)
                for yy, up in ((y, 1), (y - th, -1)):
                    z_ = [(a - d * e, 0), (q + d * e, 0), (q + d * e + o * e, 1), (a - d * e + o * e, 1)]
                    shell.add([(p_[0], yy, p_[1]) for p_, _ in z_], UP * up, [(0, 0), (L, 0), (L, e), (0, e)], trim * (.55 if up < 0 else 1), (9, 2), [[0, 1, 2], [0, 2, 3]] if up < 0 else None)
        if not clear or L < 1.5: continue
        if deckpark:                                                             # a parking house: open decks all round
            k = max(1, int((L - .6) // 4)); bw = (L - .6) / k
            for f in range(n):
                for j in range(k): put('park_bay', *(a + d * (.3 + bw * (j + .5)) + o * .05), plinth + f * FL, yaw, (bw / 4, FL / 3, 1))
            continue
        # balcony on the front
        bal = front and n > 1 and L > 3.4 and R.random() < .8 and not hall; bw = min(L - .3, R.choice([3.2, 4.6, 6.2, L - .3])) if bal else 0; bs = R.uniform(-.5, .5) * (L - .3 - bw)
        for f in range(n):
            y = plinth + f * FL
            if f == 0 and bays: continue
            if bal and f:
                mm = m + d * bs; dep = 1.05 if not shop else 1.2; p = quadbox(mm + o * dep / 2, d, bw, dep); prism(shell, p, y - .14, y, trim, 2, True, True, CONC)
                nr = max(1, round(bw / 1.5)); rk = ['rail_steel', 'rail_jali'][hi % 2]
                for k in range(nr): put(rk, *(mm + d * ((k + .5) / nr - .5) * bw + o * (dep - .05)), y, yaw, (bw / nr / 1.5, 1, 1), trim if rk == 'rail_jali' else hx('6d6258'))
                for sd in (-1, 1): put(rk, *(mm + d * sd * (bw / 2 - .05) + o * dep / 2), y, yaw + sd * math.pi / 2, ((dep - .05) / 1.5, 1, 1), trim if rk == 'rail_jali' else hx('6d6258'))
                if R.random() < .35: put('clothes', *(mm + o * (dep - .12)), y + .95, yaw, (min(1.3, bw / 2.4), 1, 1), v=R.randrange(8))
                if R.random() < .4: put('pots', *(mm + o * (dep - .22) + d * bw * .3), y, yaw, v=R.randrange(8))
            k = max(1, int((L - .5) // (3.0 if not hall else 3.6)))
            for j in range(k):
                u = a + d * L * (j + .5) / k; off = (u - (m + d * bs)) @ d
                if f == 0 and front and j == k // 2 and not bays: put('door', *u, y, yaw, col=hx(R.choice(['6b4226', '7d4b2a', '4f3524', '35546b', '5b6b4a']))); doors.append((u, o, y)); put('steps', *(u + o * .02), 0, yaw, (1, plinth / .45, 1), CONC); continue
                if bal and f and abs(off) < bw / 2 - .5 and j % 2 == k // 2 % 2: put('door', *u, y, yaw, (.92, 1, 1), hx('7d4b2a')); continue
                if not front and R.random() < .28: continue
                if L / k < 1.7: put('vent', *u, y + 2.0, yaw, col=wtint); continue
                put(wins + ('_c' if chh and not (bal and f < n - 1 and abs(off) < bw / 2) else ''), *u, y + .95, yaw, col=wtint, v=R.randrange(8))
                if R.random() < (.16 if f else .05): put('ac', *(u + o * .02 + d * .0), y + .28, yaw)
        if nice:
            if front or not stairs: FRONT(hi, a, q, d, o, yaw, L, front, n, plinth, top, par, trim, bays, bal, bw, bs * 1.0, units, hall, asphalt.distance(shapely.Point(m + o * .1)) if L < 9 else min(asphalt.distance(shapely.Point(a + d * L * t + o * .1)) for t in (.1, .5, .9)))
            if not front and not stairs: stairs = OUTSTAIR(hi, a, q, d, o, L, n, plinth, top, trim)
        if R.random() < .55: put('pipe', *(a + d * .22 + o * .06), 0, yaw, (1, (top + .1) / 3, 1), hx(R.choice(['d9d6cf', 'b9b4a8', '8d8a84'])))
        if front and R.random() < .8: put('meter', *(a + d * min(.7, L / 3) + o * .02), 1.45, yaw)
    # roof
    inner = g.buffer(-.13, join_style='mitre'); flat(shell, inner if not inner.is_empty else g, top, ROOF * R.uniform(.9, 1.08), 2)
    rr = g.buffer(-.5); spots = []
    def roofspot(r, tries=14):
        bb = rr.bounds if not rr.is_empty else None
        for _ in range(tries if bb else 0):
            p = shapely.Point(R.uniform(bb[0], bb[2]), R.uniform(bb[1], bb[3])).buffer(r)
            if rr.contains(p) and not any(p.intersects(s) for s in spots): spots.append(p); return p.centroid.x, p.centroid.y
    domed = hi in [int(tree.nearest(Point(q))) for q in Z.get('lake', {}).get('gurudwara', []) + Z.get('gurudwara', [])]
    if domed: pass
    elif big > 42 and (n > 1 or R.random() < .5) and not hall:
        for (a, q) in sorted(E, key=lambda e: -np.linalg.norm(e[1] - e[0])):
            if np.linalg.norm(q - a) < 3.4: continue
            d = (q - a) / np.linalg.norm(q - a); o = outward(a, q); cc = a + d * 1.9 - o * 1.75; p = quadbox(cc, d, 2.9, 2.5)
            if g.buffer(.01).contains(p):
                mt = top + 2.35; prism(shell, p, top, mt, wc, lay); prism(shell, quadbox(cc, d, 3.3, 2.9), mt, mt + .12, trim if not bare else CONC, 2, True, True, ROOF); spots.append(p.buffer(.2)); yw = math.atan2(-o[0], -o[1])
                put('door', *(cc - o * 1.25), top, yw, (.8, .9, 1), hx('6d6a66'))
                put('tank', *cc, mt + .12, R.uniform(0, 6), R.uniform(.9, 1.1), R.choice([(.06, .06, .07)] * 3 + [(.85, .72, .12), (.15, .3, .55)])); break
    else:
        s = roofspot(.8)
        if s and R.random() < .75: put('tank', *s, top, R.uniform(0, 6), R.uniform(.8, 1), R.choice([(.06, .06, .07)] * 3 + [(.85, .72, .12)]))
    for k, pr in () if domed else (('tank', .3), ('dish', .5), ('heater', .14), ('clothes_roof', .3), ('junk', .25), ('tower', .012)):
        if R.random() < pr:
            s = roofspot(1.0 if k not in ('dish', 'tank') else .7)
            if s: put(k, *s, top, math.atan2(1, 1) + R.uniform(-.4, .4) if k in ('dish', 'heater') else R.uniform(0, 6.2), col=(.06, .06, .07) if k == 'tank' else (1, 1, 1), v=R.randrange(8))
    if n < 5 and R.random() < .22 and not hall: # rods for a next storey
        for (a, q) in E: put('rebar', *(a + (q - a) * 0 - outward(a, q) * .2 + (q - a) / np.linalg.norm(q - a) * .2), top + par, R.uniform(0, 6))
    h.update(floors=n, top=top + par, shop=bool(shop), paint=paint)
    # yard wall and gate towards the road
    a, q = E[F]; L = float(np.linalg.norm(q - a)); d = (q - a) / L; o = outward(a, q)
    if shop:
        p = Polygon([a, q, q + o * 6, a + o * 6]).difference(asphalt).difference(SOLID); apron += [x for x in polys(p) if x.distance(shapely.Point((a + q) / 2)) < 1]
    elif L > 3:
        dist = min([asphalt.distance(shapely.Point(a + d * L * t)) for t in (.1, .5, .9)]); y_ = min(dist - 1.0, 4.2)
        if 1.3 < y_:
            A, B = a + o * y_, q + o * y_; yard = Polygon([a + o * .1, q + o * .1, B, A])
            if free(yard.buffer(-.05)):
                claim(yard.buffer(.1)); apron.append(yard); wh = R.uniform(1.2, 1.65); gx = L * R.uniform(.3, .7); gw = 2.6 if L > 6 else 1.3; yc = wc if R.random() < .5 else trim; t = .2
                for p0, p1 in ((A, A + d * (gx - gw / 2)), (A + d * (gx + gw / 2), B), (a, A), (B, q)):
                    l = np.linalg.norm(p1 - p0)
                    if l > .25: e = (p1 - p0) / l; w = quadbox((p0 + p1) / 2, e, l + .1, t); prism(shell, w, 0, wh, yc, lay); prism(shell, quadbox((p0 + p1) / 2, e, l + .2, t + .1), wh, wh + .07, trim, 2)
                for sgn in (-1, 1): w = quadbox(A + d * (gx + sgn * (gw / 2 + .08)), d, .38, .38); prism(shell, w, 0, wh + .35, yc, lay); prism(shell, w.buffer(.06, join_style='mitre'), wh + .35, wh + .43, trim, 2)
                put('gate', *(A + d * gx), .05, math.atan2(o[0], o[1]), (gw / 2.6, 1, 1), hx(R.choice(['2c3e50', '4a4a4a', '6b2f26', '2f5a46', '7c6a3a'])))
                if R.random() < .5: put(R.choice(['bike', 'scooter', 'pots', 'pots']), *(a + d * L * R.uniform(.15, .3) + o * y_ * .5), 0, R.uniform(0, 6), col=hx(R.choice(['8c1f1f', '222222', '1f3f6f', '9a9a9a'])), v=R.randrange(8))
                if R.random() < .45 and y_ > 2.2: put(R.choice(['tree_ashoka', 'shrub', 'tree_small', 'shrub']), *(a + d * L * R.uniform(.82, .9) + o * y_ * .55), 0, R.uniform(0, 6), R.uniform(.6, .9))

# ================================================================= kerbs, footpaths, island, water, flyover
foot = main.difference(island).buffer(1.9).difference(main).difference(lane.buffer(.5)).difference(asphalt.buffer(.02)).difference(SOLID.buffer(.05)).difference(median).difference(island.buffer(1)).intersection(AREA.buffer(-1))
foot = unary_union(polys(foot.buffer(-.35).buffer(.35), 5)).difference(unary_union([shapely.Point(u + o * 3).buffer(1.6) for u, o, _ in doors if shapely.Point(u).distance(mainedge) < 12] or [Polygon()]))
foot = unary_union([p for p in polys(foot, 5)])
if 'rail' in Z: foot = unary_union(polys(foot.difference(unary_union([RAILKEEP, Point(DIP[:2]).buffer(DIP[3] + 1)])), 5))
if 'fly' in Z: foot = unary_union(polys(foot.difference(LOWP.buffer(.6)), 5))
KERB = hx('b9b3a6'); YB = [hx('d9a514'), hx('1f1f1f')]
def kerb(p, h0, painted, paver):
    for q in polys(p):
        q = shapely.geometry.polygon.orient(q, 1)
        inner = q.buffer(-.14, join_style='mitre')
        for r in [q.exterior] + list(q.interiors):
            L = r.length; s = 0; step = 1.2 if painted else 4; k = 0; pts = [Point(x) for x in r.coords]; cuts = sorted(set([round(r.project(x), 3) for x in pts[:-1]] + list(np.arange(0, L, step)) + [L]))
            for u, w in zip(cuts, cuts[1:]):
                if w - u < .01: continue
                a, b_ = r.interpolate(u), r.interpolate(w if w < L - .001 else 0); wall(gm, (a.x, a.y), (b_.x, b_.y), 0, h0, YB[int((u + w) / 2 // step) % 2] if painted else KERB, 2, u0=u)
        flat(gm, q.difference(inner), h0, KERB, 2); flat(gm, inner, h0, np.ones(3), paver)
kerb(foot, .15, False, 4)
kerb(median, .28, True, 6)
if RING:
    kerb(O.buffer(ring['island'], 40).difference(O.buffer(ring['island'] - 1.3, 40)), .22, not CITY, 4)
    flat(gm, O.buffer(ring['island'] - 1.25, 40), .18, np.ones(3), 6)
# painted lines: a broken middle line, edge lines and crossings on the main roads
inner_ = asphalt.buffer(-.06); main_ = main.buffer(-.28); lane_ = lane.buffer(.3); tile_ = {}
def near_road(b): # the road surface round a small thing, cut once per 60 m square
    k = tuple(int(x // 60) for x in b)
    if k not in tile_: tile_[k] = shapely.make_valid(shapely.clip_by_rect(inner_, k[0] * 60 - 1, k[1] * 60 - 1, k[2] * 60 + 61, k[3] * 60 + 61))
    return tile_[k]
def paint(g, col='efece2'):
    if g.is_empty or 'rail' in Z and g.distance(Point(DIP[:2])) < DIP[3]: return
    for p in polys(g.intersection(near_road(g.bounds)), .02): flat(gm, p, .014, hx(col), 7)
# crossings of a city chowk: where the map has a crosswalk over a main road
CROSS, ZEBRA = Polygon(), []
if CITY:
    wide = unary_union([r['g'].buffer(r['w'] / 2) for r in ground if r['major']])
    for s in table('segment'):
        if s['class'] == 'footway' and s.get('subclass') == 'crosswalk':
            for l in lines(loc(s['geometry']).intersection(wide.intersection(AREA)), 3): ZEBRA.append(l)
    ends = [Point(p) for p, k in __import__('collections').Counter(tuple(np.round(r['g'].coords[i], 1)) for r in ground if r['major'] for i in (0, -1)).items() if k > 2]
    CROSS = unary_union([l.buffer(2.6, cap_style='flat') for l in ZEBRA] + [p.buffer(9) for p in ends])
for r in ground:
    if not r['major'] or r['ring'] or not r['g'].intersects(AREA): continue
    g = r['g']; far = O.buffer(ring['outer'] + 1.5).union(CROSS) if RING else CROSS
    if r['ow'] and r['w'] > 9:
        for s_ in np.arange(4, g.length - 3, 7): [paint(l.buffer(.06, cap_style='flat').difference(far)) for o_ in (-r['w'] / 6, r['w'] / 6) for l in lines(substring(g, s_, s_ + 2.6).offset_curve(o_), .5)]
    if not r['ow'] and r['w'] > 6:
        for s_ in np.arange(4, g.length - 3, 6): paint(substring(g, s_, s_ + 2.6).buffer(.085, cap_style='flat').difference(far))
    for side in (-1, 1):
        for l in lines(g.offset_curve(side * (r['w'] / 2 - .35))): paint(l.buffer(.075, cap_style='flat').difference(far).intersection(main_).difference(lane_), 'e9e4d4')
    if not CITY and g.length > 30:
        e0 = [q for q in (0, g.length) if Point(g.interpolate(q)).distance(O) < ring['outer'] + 6]
        for q in e0:
            q = next((v for v in (np.arange(0, g.length, .5) if q == 0 else np.arange(g.length, 0, -.5)) if g.interpolate(v).distance(O) > ring['outer'] + 7), None)
            if q is None: continue
            a, b_ = g.interpolate(max(0, q - .5)), g.interpolate(min(g.length, q + .5)); t = np.array([b_.x - a.x, b_.y - a.y]); t /= np.linalg.norm(t); p0 = np.array(g.interpolate(q).coords[0]); nr = np.array([t[1], -t[0]])
            for k in np.arange(-r['w'] / 2 + .4, r['w'] / 2 - .2, .95): paint(quadbox(p0 + nr * k, t, 2.8, .48))
            bk = p0 + t * (9 if q < g.length / 2 else -9)
            for k_, (w_, h_) in enumerate(((.95, .03), (.7, .055), (.42, .075))): flat(gm, quadbox(bk, nr, r['w'] - .3, w_).intersection(asphalt), h_, [hx('d9a514'), hx('e8e2d0'), hx('d9a514')][k_], 7)
if RING:
    paint(O.buffer(ring['island'] + .42, 64).difference(O.buffer(ring['island'] + .30, 64)), 'e9e4d4')
if RING and CITY: put(Z['memorial'], 0, 0, .18, Z.get('memorial_yaw', 0)); extra.append(O.buffer(ring['island'])); BLOCKS.append([0, 0, 0, 2.1, 2.1, 7])
if RING and Z.get('memorial') in ('globe', 'ladle'):
    I_ = ring['island']
    for a in np.arange(0, 2 * math.pi - .01, 2 * math.pi / 30): put('flowers', math.sin(a) * (I_ - 3), math.cos(a) * (I_ - 3), .18, a, .75); put('shrub', math.sin(a + .1) * (I_ - 4.6), math.cos(a + .1) * (I_ - 4.6), .18, a, .55)
    for a in np.arange(.4, 2 * math.pi, math.pi / 4): put('palm', math.sin(a) * (I_ - 6.2), math.cos(a) * (I_ - 6.2), .15, a, .6)
    for a in np.arange(0, 2 * math.pi - .01, 2 * math.pi / 44): put('fence', math.sin(a) * (I_ - 1.6), math.cos(a) * (I_ - 1.6), .2, a, ((I_ - 1.6) * 2 * math.sin(math.pi / 44) / 1.5, .7, 1), hx('d8d4c6'))
if not CITY:
    prism(gm, O.buffer(1.7, 24), .1, 1.0, hx('d8cdbb'), 5, toplayer=6)          # round platform of the bust
    put('bust', 0, 0, 1.0, math.pi * .5)
    for a in np.arange(0, 2 * math.pi - .01, 2 * math.pi / 40): put('fence', math.sin(a) * (ring['island'] - 1.1), math.cos(a) * (ring['island'] - 1.1), .2, a, ((ring['island'] - 1.1) * 2 * math.sin(math.pi / 40) / 1.5, 1, 1), hx('2f6b46'))
    for a in np.arange(.2, 2 * math.pi, 2 * math.pi / 11): put(['shrub', 'flowers'][int(a * 7) % 2], math.sin(a) * 7.4, math.cos(a) * 7.4, .18, a, .7)
    for a in np.arange(.5, 2 * math.pi, math.pi / 2): put('palm', math.sin(a) * 5.0, math.cos(a) * 5.0, .15, a, .62)
    put('mast', 2.9, -3.4, .15, 0); extra.append(O.buffer(ring['island']))
if 'steel' in Z: STEEL2()
if 'ghat' in Z: j_ = [np.array(q, float) for q in Z['ghat']['jhula']]; u_ = (j_[1] - j_[0]) / math.dist(*j_); j_ = LineString([j_[0] - u_ * 15, j_[1] + u_ * 15]).buffer(4.5, cap_style='flat'); claim(j_); extra.append(j_)   # no board and no pole before the footbridge
exec(compile((HERE / 'bake_city.py').read_text(), 'bake_city.py', 'exec')) if CITY else None                    # crossings, signals, the clock, the skywalk, name boards
soil = WIDE.difference(water)
if 'ghat' in Z: exec(compile((HERE / 'bake_ghat.py').read_text(), 'bake_ghat.py', 'exec')); GHAT0()
if 'river' in Z: ISLANDS(); RIVER1(); 'ghat' in Z and GHAT1(); soil = soil.difference(unary_union([Polygon(i) for p in polys(asphalt) for i in p.interiors if any(Polygon(i).buffer(2).contains(Point(q[:2])) for q in Z.get('rounds', []))]))
if 'rail' in Z: soil = soil.difference(unary_union([OUTER_, CORR] + PLATS))
for i in range(-1, NC + 1):
    for j in range(-1, NC + 1):
        flat(gm, soil.intersection(box(-H + i * CELL, -H + j * CELL, -H + (i + 1) * CELL, -H + (j + 1) * CELL)), 0, np.ones(3), 0)
for q in polys(water.difference(RIVER) if 'river' in Z else water):
    for k, (r0, r1, y0, y1) in enumerate(((0, 1.2, 0, -.75), (1.2, 3.2, -.75, -2.2))):
        o_, i_ = q.buffer(-r0), q.buffer(-r1)
        for t in shapely.constrained_delaunay_triangles(o_.difference(i_)).geoms:
            x = np.asarray(t.exterior.coords)[:3]; y = [y0 if o_.exterior.distance(Point(p)) < .05 else y1 for p in x]; ccw = np.cross(x[1] - x[0], x[2] - x[0]) > 0 if False else ((x[1] - x[0])[0] * (x[2] - x[0])[1] - (x[1] - x[0])[1] * (x[2] - x[0])[0]) > 0
            gm.add(np.c_[x[:, 0], y, x[:, 1]], UP, x, hx('b8a894'), (9, 5 if k == 0 else 2), [[0, 1, 2]] if ccw else [[0, 2, 1]])
if 'rail' in Z: ramps()
for r in roads:
    if not r['deck'] or 'rail' in Z: continue
    for g in lines(r['g'].intersection(WIDE)):
        d_ = g.buffer(4.6, cap_style='flat'); prism(shell, d_, 5.6, 6.5, CONC, 2, True, True, hx('7d7a75'))
        for side in (4.45, -4.45):
            for w in lines(g.offset_curve(side)): prism(shell, w.buffer(.16, cap_style='flat'), 6.5, 7.4, hx('cfc8ba'), 2)
        for s in np.arange(6, g.length, 27):
            a, b_ = g.interpolate(s - .5), g.interpolate(s + .5); t = np.array([b_.x - a.x, b_.y - a.y]); t /= np.linalg.norm(t) or 1; p = g.interpolate(s)
            if Point(p).distance(asphalt) > 1.0: prism(shell, Point(p).buffer(.85, 5), 0, 4.9, CONC, 2); extra.append(Point(p).buffer(1))
            prism(shell, quadbox((p.x, p.y), np.array([-t[1], t[0]]), 7.6, 1.5), 4.9, 5.6, CONC, 2, False, True)

# ================================================================= street furniture
for e in extra: claim(e)
if 'fly' in Z: [claim(quadbox((x + math.sin(w) * 2.5, z + math.cos(w) * 2.5), np.array([math.sin(w), math.cos(w)]), 9, 2.6)) for x, z, w in Z['game']['rides']]   # room to drive off
if 'lake' in Z: exec(compile((HERE / 'bake_lake.py').read_text(), 'bake_lake.py', 'exec'))       # promenade, boats, food street
def wire(p0, p1, sag):
    n = 7; wires.append([(p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t - sag * 4 * t * (1 - t), p0[2] + (p1[2] - p0[2]) * t) for t in np.linspace(0, 1, n)])
wires = []
if 'rail' in Z: RAIL2()
if Z.get('corners'): # narrow lanes: nothing stands on the corners, so that a car can turn
    ends_ = [tuple(np.round(r['g'].coords[k], 0)) for r in ground for k in (0, -1)]; lanes_ = [r for r in ground if not r['major']]
    for q in {tuple(np.round(r['g'].coords[k], 0)) for r in lanes_ for k in (0, -1) if ends_.count(tuple(np.round(r['g'].coords[k], 0))) > 1}: claim(Point(q).buffer(Z['corners']))
    for r in lanes_:
        c_ = np.array(r['g'].simplify(.6).coords)
        for a_, b_, d_ in zip(c_, c_[1:], c_[2:]):
            u_, v_ = (b_ - a_) / np.linalg.norm(b_ - a_), (d_ - b_) / np.linalg.norm(d_ - b_)
            if u_ @ v_ < .8: claim(Point(b_).buffer(Z['corners'] * .8))
if 'fly' in Z: FLY2()
if 'bazaar' in Z: BAZAAR2()
if 'air' in Z: AIRPORT()
if 'fields' in Z: exec(compile((HERE / 'bake_fields.py').read_text(), 'bake_fields.py', 'exec')); GURU(); FIELDS()       # farmland round a town
if 'bus' in Z: BUS2()
if TEMPLES or TANKS: TEMPLE2()
if 'rammandir' in Z: RAM()
if 'modern' in Z: LIGHTS()
if 'stadium' in Z: STADIUM()
if 'bowl' in Z: BOWL()
if 'jayanti' in Z: JAYANTI()
def along(g, step, start=0):
    s = start
    while s < g.length:
        a, b_, p = g.interpolate(max(0, s - .5)), g.interpolate(min(g.length, s + .5)), g.interpolate(s); l = math.hypot(b_.x - a.x, b_.y - a.y) or 1; t = np.array([(b_.x - a.x) / l, (b_.y - a.y) / l]); yield s, np.array([p.x, p.y]), t, np.array([t[1], -t[0]]); s += step
if 'zoo' in Z: ZOO()
for k_, x_, z_, y_, yaw_, sc_, rad_, bl_ in Z.get('things', []): # single pieces set by hand: kind, x, z, y, yaw, scale, clear radius, blocks [along, across, w, d, h]
    put(k_, x_, z_, y_, yaw_, tuple(sc_)); claim(Point(x_, z_).buffer(rad_)); c_, s_ = math.cos(yaw_), math.sin(yaw_); BLOCKS.extend([round(x_ + c_ * a + s_ * b, 2), round(z_ - s_ * a + c_ * b, 2), yaw_, w, d, h, 0] for a, b, w, d, h in bl_)
junction = [Point(r['g'].coords[k]) for r in ground for k in (0, -1)]
poles = []
for ri, r in enumerate(ground):
    if r['ring'] or r['g'].length < 18 or not r['g'].intersects(AREA): continue
    sd = 1 if ri % 2 else -1; last = None; R = random.Random(ri)
    if r['ow'] and r['major']: sd = OUTER(r) if CITY else -1
    for s, p, t, nr in along(r['g'], 27, 7):
        ok = None
        for off in (.75, 1.2, 1.9, 2.6, 3.4):
            for ds in (0, 2.5, -2.5, 5):
                q = p + t * ds + nr * sd * (r['w'] / 2 + off)
                if AREA.contains(Point(q)) and free(Point(q).buffer(.3)) and not any(math.dist(q, c[:2]) < c[2] for c in Z.get('nopole', [])): ok = q; break
            if ok is not None: break
        if ok is None: last = None; continue
        claim(Point(ok).buffer(.4)); yaw = math.atan2(t[0], t[1]); poles.append(ok); put('pole', *ok, 0, yaw); y = .15 if foot.intersects(Point(ok)) else 0
        if r['major'] and R.random() < .8 or R.random() < .4: put('lamp_arm', *ok, 0, math.atan2(-nr[0] * sd, -nr[1] * sd))
        if R.random() < .05 and free(Point(ok + t * 3).buffer(1.5)): put('transformer', *(ok + t * 3), 0, yaw + math.pi / 2); claim(Point(ok + t * 3).buffer(1.6))
        ax = nr
        if last is not None and math.dist(last[0], ok) < 42:
            for o_, yy in ((-.55, 8.05), (0, 8.35), (.55, 8.05), (.1, 7.1), (-.12, 6.6)): wire((last[0][0] + last[1][0] * o_, yy, last[0][1] + last[1][1] * o_), (ok[0] + ax[0] * o_, yy, ok[1] + ax[1] * o_), R.uniform(.35, .8))
        for j in sorted(tree.query(Point(ok).buffer(15)), key=lambda j: houses[j]['g'].distance(Point(ok)))[:3]:
            hh = houses[j]
            if 1 < hh['g'].distance(Point(ok)) < 14:
                e = shapely.shortest_line(Point(ok), hh['g']).coords[-1]; wire((ok[0], 6.9, ok[1]), (e[0], min(hh['top'] - .6, 5.2), e[1]), .3)
        last = (ok, ax)
if 'river' in Z: claim(SPAN); RIVER2()
if 'ghat' in Z: GHAT2()
SPOT = []
VERGE = main.buffer(Z['verge']).buffer(.3 - Z['verge']) if 'verge' in Z else None
if VERGE is not None: shapely.prepare(VERGE)
for ri, r in enumerate(ground):                                              # trees and things beside the roads
    if r['ring'] or not r['g'].intersects(AREA): continue
    R = random.Random(ri + 999)
    for sd in (1, -1):
        if r['ow'] and r['major'] and sd == 1 and False: continue
        for s, p, t, nr in along(r['g'], 6.5 if r['major'] else 9, R.uniform(2, 6)):
            x = R.random(); yaw = math.atan2(-nr[0] * sd, -nr[1] * sd); off = r['w'] / 2
            def at(o_, rad): 
                q = p + nr * sd * (off + o_); return q if AREA.contains(Point(q)) and free(Point(q).buffer(rad)) else None
            y = lambda q: .15 if foot.intersects(Point(q)) else 0
            if x < (.30 if r['major'] else .34) * (TOWN['trees'] if TOWN else GREEN):
                q = at(1.25 if r['major'] else 1.3, .5)
                if q is not None and SOLID.distance(Point(q)) > 1.6:
                    k = R.choices(['tree_neem', 'tree_peepal', 'tree_ashoka', 'tree_gulmohar', 'tree_small', 'palm'], [5, 1.2, 2.5, 1.3, 3, .5])[0]
                    if (SOLID.distance(Point(q)) < 3 or 'fly' in Z and FLYP.distance(Point(q)) < 6.5) and k not in ('tree_ashoka', 'palm'): k = 'tree_small'
                    put(k, *q, 0, R.uniform(0, 6), R.uniform(.75, 1.15), (R.uniform(.88, 1.08), R.uniform(.92, 1.05), R.uniform(.8, 1))); claim(Point(q).buffer(.5)); SPOT.append(q)
            elif r['major']:
                k = R.choices(['bike', 'scooter', 'auto', 'car', 'thela_fruit', 'thela_veg', 'gumti', 'bench', 'bin', 'chairs', 'sacks', 'barricade', 'cow', ''], [7, 6, 1.5, 1.6, 1.5, 1.5, 1.1, .7, 1, .8, .6, .5, .5, 3])[0]
                rad = {'car': 1.0, 'auto': .8, 'gumti': 1.3, 'thela_fruit': .9, 'thela_veg': .9, 'cow': .8}.get(k, .45)
                q = at(1.1 if k not in ('car', 'gumti') else 1.5, rad) if k else None
                if q is not None and VERGE is not None and VERGE.contains(Point(q)): q = None     # the strip between a main road and its side road stays clear
                if q is not None:
                    turn = yaw if k in ('bike', 'scooter', 'thela_fruit', 'thela_veg', 'gumti', 'bench', 'bin') else math.atan2(t[0] * -sd, t[1] * -sd)
                    nrep = R.randint(1, 4) if k in ('bike', 'scooter') else 1; claim(Point(q).buffer(rad))
                    for e in range(nrep):
                        w = q + t * e * .78
                        if e == 0 or free(Point(w).buffer(.3)): put(k if e % 2 == 0 or R.random() < .5 else 'bike', *w, y(w), turn + R.uniform(-.15, .15), col=hx(R.choice(['e6b30f', 'e6b30f', '2c7a3c', '1f6f8a']) if k == 'auto' else R.choice(['7c1717', '1b1b1d', '18365f', '8a8f94', '3a3d42', 'a9a9a5', '5a1f2e'] + (['e8e8e4'] * 3 if k == 'car' else []))), v=R.randrange(8)); claim(Point(w).buffer(.35))
            elif x < .62:
                k = R.choices(['bike', 'scooter', 'car', 'weeds', 'sandpile', 'bricks', 'bin', 'cow', 'dog', 'handpump', 'junk'], [3, 3, 2.4, 7, .7, .7, .5, .6, .6, .15, .5])[0]; rad = {'car': 1.0, 'sandpile': 1.1, 'bricks': .9, 'cow': .8}.get(k, .4)
                q = at(.75 if k != 'car' else 1.15, rad)
                if q is not None: put(k, *q, 0, math.atan2(t[0], t[1]) + (R.uniform(-.1, .1) if k in ('car',) else R.uniform(-.5, .5)), (1, 1, 1) if k != 'weeds' else R.uniform(.7, 1.3), hx(R.choice(['e8e8e4', 'd8d8d6', '7c1717', '18365f', '8a8f94', '3a3d42'])), v=R.randrange(8)); claim(Point(q).buffer(rad))
    if r['major']:                                                               # tall lamps in the divider, speed breakers and crossings near the chowk
        pass
for p in polys(median, 10):
    ax = p.minimum_rotated_rectangle; c_ = list(ax.exterior.coords); e = max(zip(c_, c_[1:]), key=lambda e: math.dist(*e)); a, b_ = np.array(e[0]), np.array(e[1]); L = np.linalg.norm(b_ - a); t = (b_ - a) / L; mid = np.array(ax.centroid.coords[0]) - t * L / 2
    sk = lines(LineString([mid, mid + t * L]))
    if 'river' in Z and SPAN.contains(ax.centroid): continue                   # nothing grows on a bridge
    for s in np.arange(3, L, 3.2):
        cut = LineString([mid + t * s + np.array([t[1], -t[0]]) * 20, mid + t * s - np.array([t[1], -t[0]]) * 20]).intersection(p)
        for l in lines(cut, .9):
            q = l.interpolate(.5, normalized=True); k = int(s / 3.2)
            put('lamp_tall', q.x, q.y, .28, math.atan2(t[1], -t[0])) if k % 9 == 4 else (None if any(e.intersects(q.buffer(.5)) for e in extra) else put(['flowers', 'shrub', 'flowers', 'palm'][k % 4], q.x, q.y, .25, k, (.55 if k % 4 < 3 else .5) * min(1.2, l.length / 1.6 + .3)))
WOODS = unary_union([p for r in table('land') if r['class'] == 'forest' for p in polys(loc(r['geometry']))]).intersection(AREA).difference(unary_union([green, SOLID.buffer(3), asphalt.buffer(3)])) if 'woods' in Z else Polygon()
if 'woods' in Z: # the wooded parts of the map, one tree on so many square metres
    R = random.Random(91); shapely.prepare(WOODS); bb = WOODS.bounds
    for _ in range(int((bb[2] - bb[0]) * (bb[3] - bb[1]) / Z['woods'])):
        q = Point(R.uniform(bb[0], bb[2]), R.uniform(bb[1], bb[3]))
        if WOODS.contains(q) and free(q.buffer(1.4)): put(R.choices(['tree_neem', 'tree_peepal', 'tree_gulmohar', 'tree_small', 'shrub'], [6, 1.5, 1, 4, 3])[0], q.x, q.y, 0, R.uniform(0, 6), R.uniform(.8, 1.3), (R.uniform(.85, 1.05), R.uniform(.92, 1.05), R.uniform(.8, 1))); claim(q.buffer(1.2))
for p in polys(green.difference(SOLID.buffer(1)), 30):                            # parks
    R = random.Random(int(p.area)); bb = p.bounds
    for _ in range(int(p.area / 38)):
        q = Point(R.uniform(bb[0], bb[2]), R.uniform(bb[1], bb[3]))
        if p.buffer(-1).contains(q) and AREA.contains(q) and free(q.buffer(1.1), False):
            k = R.choices(['tree_neem', 'tree_peepal', 'tree_gulmohar', 'tree_ashoka', 'palm', 'shrub', 'flowers', 'bench', 'weeds'], [4, 1, 3, 2, 1, 4, 3, 1, 5])[0]; put(k, q.x, q.y, 0, R.uniform(0, 6), R.uniform(.8, 1.2) if k != 'bench' else 1, (1, 1, 1)); claim(q.buffer(1))
    for s, q, t, nr in along(LineString(p.buffer(-.3).exterior if p.buffer(-.3).geom_type == 'Polygon' else p.exterior), 1.5):
        if AREA.contains(Point(q)) and free(Point(q).buffer(.2)) and p.area < 9000: put('fence', *q, 0, math.atan2(nr[0], nr[1]), col=hx('3c6e50'))
R = random.Random(77)                                                              # open plots: weeds, scrub, a few trees
for _ in range(int(9000 * (H / 520) ** 2)):
    q = Point(R.uniform(-H, H), R.uniform(-H, H)); d1 = SOLID.distance(q)
    if d1 > 2.2 and asphalt.distance(q) > 1.6 and free(q.buffer(.5)): 
        k = R.choices(['weeds', 'shrub', 'tree_small', 'tree_neem', 'tree_peepal', 'sandpile', 'bricks', 'rubble'], [30, 7, 3.2 * (TOWN['open'] if TOWN else GREEN), 1.6 * (TOWN['open'] if TOWN else GREEN) if d1 > 4.5 else 0, .4 if d1 > 6 else 0, .4, .4, .9])[0]; put(k, q.x, q.y, 0, R.uniform(0, 6), R.uniform(.7, 1.3)); claim(q.buffer(.9 if k in ('weeds', 'shrub') else 1.4))
def parts(g): return STRtree(list(getattr(g, 'geoms', [g])))
T_ = {k: parts(g) for k, g in (('solid', SOLID), ('road', asphalt), ('foot', foot), ('water', water), ('median', median)) if not g.is_empty}
def off(k, P, d): # which points keep at least d metres from it; an index, so that thousands of points stay quick
    o = np.ones(len(P), bool)
    if k in T_: o[T_[k].query(P, predicate='dwithin', distance=d)[0]] = False
    return o
def spots(n, **k): # random points; name=metres to keep from that
    P = shapely.points([(R.uniform(-H, H), R.uniform(-H, H)) for _ in range(n)])
    for a, d in k.items(): P = P[off(a, P, d)]
    return P
R = random.Random(78)                                                              # life on open ground near houses: cot, firewood, cricket, washing
P = spots(int(2600 * (H / 520) ** 2), road=2.2, solid=1.8); near_, far_ = ~off('solid', P, 16), off('solid', P, 6)
for q, a, b in zip(P, near_, far_):
    if a and R.random() < .42 and free(q.buffer(1.7)):
        k = R.choices(['charpai', 'woodpile', 'wickets', 'clothes_roof', 'bike', 'cow', 'dog', 'handpump'], [2, 2, .8 if b else 0, 1.5, 2, 1, 1, .2])[0]
        put(k, q.x, q.y, 0, R.uniform(0, 6), 1, hx(R.choice(['7c1717', '18365f', '3a3d42', '1b1b1d'])), v=R.randrange(8)); claim(q.buffer(1.8))
TR = {KI[k] for k in ('tree_neem', 'tree_peepal', 'tree_gulmohar')}               # leaves under the crowns
P = shapely.points([(i_[1] + R.gauss(0, 1.6), i_[3] + R.gauss(0, 1.6)) for i_ in items if i_[0] in TR for _ in range(2)]); P = P[off('road', P, .9)]; P = P[off('solid', P, 1.2)]
for q, f in zip(P, off('foot', P, 0)):
  if 'zoo' not in Z or not ZIN.contains(q) or R.random() < .06: put('litter', q.x, q.y, 0 if f else .16, R.uniform(0, 6))
for q in spots(int(4000 * (H / 520) ** 2), road=.9, solid=.6, foot=.3, water=.5, median=.1): put(R.choices(['stones', 'litter'], [4, 0 if 'zoo' in Z else 1])[0], q.x, q.y, 0, R.uniform(0, 6), R.uniform(.6, 1.25)) # close to other things too; the grass tufts grow in the game (grass.gdshader)

# ================================================================= ground maps
N = Z['map_px']; S = N / (2 * H)
def raster(g, n=N):
    k = n / (2 * H); im = Image.new('L', (n, n)); d = ImageDraw.Draw(im); q = lambda c: [((x + H) * k - .5, (z + H) * k - .5) for x, z in c.coords]
    for p in polys(g, 0): d.polygon(q(p.exterior), fill=255); [d.polygon(q(i), fill=0) for i in p.interiors]
    return np.asarray(im) > 127
def raster4(g): # edges finer than a pixel
    return np.asarray(Image.fromarray((raster(g, N * 2) * 255).astype('u1')).resize((N, N), Image.BOX), np.float32) / 255
a4 = raster(asphalt, N * 2); sd = (distance_transform_edt(a4) - distance_transform_edt(~a4)) / (2 * S); sd = sd.reshape(N, 2, N, 2).mean((1, 3))
sd = sd.reshape(N // 2, 2, N // 2, 2).mean((1, 3)); Image.fromarray(np.clip(127.5 + sd * 127.5 / 4, 0, 255).round().astype('u1')).save(OUT / 'sdf.png', optimize=True); del a4   # half size and not compressed for the graphics chip: smoother edges, and 10 MB less per place in the app
n2 = N // 2; S2 = S / 2
sol = raster(SOLID, n2).astype(np.float32); ao = np.maximum(gaussian_filter(sol, .8 * S2) * 1.25, gaussian_filter(sol, 2.6 * S2) * .8)
tr = np.zeros((n2, n2), np.float32); pts = [(x, z, KIT[k]) for k, x, y, z, *_ in items]
dd = Image.new('L', (n2, n2)); D = ImageDraw.Draw(dd)
for x, z, k in pts:
    rad = {'tree_neem': 2.6, 'tree_peepal': 3, 'tree_gulmohar': 2.8, 'tree_ashoka': 1, 'tree_small': 1.3, 'shrub': .8, 'flowers': .6, 'car': 1.3, 'auto': 1, 'gumti': 1.3, 'thela_fruit': .9, 'thela_veg': .9, 'bike': .5, 'scooter': .5, 'pole': .4, 'sandpile': .9, 'bricks': .8, 'transformer': 1}.get(k)
    if rad: D.ellipse([(x - rad + H) * S2, (z - rad + H) * S2, (x + rad + H) * S2, (z + rad + H) * S2], fill=130 if k.startswith('tree') else 190)
ao = np.clip(np.maximum(ao, np.asarray(dd.filter(ImageFilter.GaussianBlur(.5 * S2)), np.float32) / 255 * .8), 0, 1)
wear = Image.new('L', (n2, n2)); D = ImageDraw.Draw(wear)
for r in ground:
    for l in ([-.25, .25] if r['w'] > 4.4 and not r['ow'] else [0] if r['w'] < 6 else [-.22, .22]):
        for t in (-.75, .75):
            for g in lines(r['g'].offset_curve(l * r['w'] + t)): D.line([((x + H) * S2, (z + H) * S2) for x, z in g.coords], fill=255, width=max(1, round(.55 * S2)))
wear = gaussian_filter(np.asarray(wear, np.float32) / 255, .22 * S2)
majorm = gaussian_filter(raster(main, n2).astype(np.float32), .6 * S2)
Image.fromarray((np.dstack([ao, wear, majorm]) * 255).clip(0, 255).astype('u1')).save(OUT / 'shade.png', optimize=True)
n4 = N // 4; rng = np.random.default_rng(5); noise = sum(gaussian_filter(rng.random((n4, n4)), s_) * s_ * w for s_, w in ((3, .5), (9, .8), (26, 1.0))); noise = (noise - noise.mean()) / noise.std()
gr = gaussian_filter(raster(unary_union([green, LAWN]) if 'zoo' in Z else green, n4).astype(np.float32), 1.2); gr = np.maximum(gr, gaussian_filter(raster(WOODS, n4).astype(np.float32), 9) * np.clip(.62 + noise * .2, 0, 1)) if 'woods' in Z else gr; wild = np.clip(distance_transform_edt(~(raster(unary_union([SOLID, TFOOT.buffer(6)]) if 'air' in Z else SOLID, n4) | raster(asphalt, n4))) / (S / 4) / 7 - .25 + noise * .22, 0, 1)
pav = gaussian_filter(raster(unary_union(apron + [*[Polygon(q).difference(asphalt) for q in Z.get('plazas', [])], water.buffer(.5), globals().get('PROM', Polygon())]).buffer(0), n4).astype(np.float32), .7); wet = np.clip(1 - distance_transform_edt(~raster(water, n4)) / (S / 4) / 5, 0, 1) if not water.is_empty else gr * 0
pool = np.zeros((n4, n4), np.float32); k4 = S / 4                                   # light under the street lamps at night
for k, x, y, z, yaw, *_ in items:
    if KIT[k] in ('lamp_arm', 'lamp_tall', 'lamp_egg'):
        for o_ in ([1.5] if KIT[k] == 'lamp_arm' else [.6] if KIT[k] == 'lamp_egg' else [-1.7, 1.7]):
            px, pz = (x + math.sin(yaw) * o_, z + math.cos(yaw) * o_) if KIT[k] in ('lamp_arm', 'lamp_egg') else (x + math.cos(yaw) * o_, z - math.sin(yaw) * o_); i, j = int((px + H) * k4), int((pz + H) * k4)
            if 0 <= i < n4 and 0 <= j < n4: pool[j, i] += 1
for x, z, w in globals().get('LIT', []):                                        # lights under platform roofs
    i, j = int((x + H) * k4), int((z + H) * k4)
    if 0 <= i < n4 and 0 <= j < n4: pool[j, i] += w
pool = np.clip(gaussian_filter(pool, 4.2 * k4) * 2 * math.pi * (4.2 * k4) ** 2 * .8, 0, 1)
Image.fromarray((np.dstack([np.maximum(gr, wild * .75), pav, np.clip(.5 + noise * .22, 0, 1), pool]) * 255).clip(0, 255).astype('u1')).save(OUT / 'cover.png', optimize=True)

# ================================================================= traffic graph
nodes, nid, edges_ = [], {}, []
def node(k, p):
    if k not in nid: nid[k] = len(nodes); nodes.append([round(p.x, 2), round(p.y, 2)])
    return nid[k]
for r in ground:
    g = r['g']; cs = sorted(r['con'], key=lambda c: c[1])
    for (k0, a), (k1, b_) in zip(cs, cs[1:]):
        if b_ - a < 1e-6: continue
        s = substring(g, a, b_, True)
        if s.geom_type != 'LineString' or not AREA.buffer(20).contains(s): continue
        edges_.append(dict(a=node(k0, Point(s.coords[0])), b=node(k1, Point(s.coords[-1])), w=r['w'], ow=int(r['ow']), m=int(r['major']), ring=int(r['ring']), name=r['name'], p=[round(v, 2) for c_ in s.coords for v in c_]))

# ================================================================= write
if 'fly' in Z: FLY3()
TAILS(nodes, edges_)
print('shell faces, triangles', shell.write(OUT / 'shell.bin')); print('ground', gm.write(OUT / 'ground.bin'))
if deco.v: print('fronts', deco.write(OUT / 'deco.bin'))
else: (OUT / 'deco.bin').unlink(missing_ok=True)
if 'bowl' in Z or 'mana' in Z.get('air', {}): # nothing wild in the stadium and in the hall
    clean = BRING(123) if 'bowl' in Z else TFOOT.buffer(-2); shapely.prepare(clean); wild_ = {KI[k] for k in ('stones', 'litter', 'weeds', 'rubble', 'sandpile', 'bricks')}; items = [i for i in items if i[0] not in wild_ or not clean.contains(Point(i[1], i[3]))]
it = np.array([(k, x, y, z, yaw, sx, sy, sz, *col, v) for k, x, y, z, yaw, sx, sy, sz, *col, v in items]); print('items', len(it))
cell = np.clip(((it[:, [1, 3]] + H) // CELL).astype(int), 0, NC - 1); order = np.lexsort((cell[:, 0], cell[:, 1], it[:, 0])); it, cell = it[order], cell[order]
with open(OUT / 'items.bin', 'wb') as f:
    key = it[:, 0].astype(int) * 10000 + cell[:, 1] * 100 + cell[:, 0]; u, st = np.unique(key, return_index=True); st = list(st) + [len(it)]; f.write(struct.pack('<I', len(u)))
    for k, a, b_ in zip(u, st, st[1:]):
        f.write(struct.pack('<4i', k // 10000, k % 100, k // 100 % 100, b_ - a)); r = it[a:b_]; co, si = np.cos(r[:, 4]), np.sin(r[:, 4]); o = np.zeros(len(r))
        # one MultiMesh row: 3 x 4 matrix, colour, custom (variant, a random number per instance)
        f.write(np.c_[co * r[:, 5], o, si * r[:, 7], r[:, 1], o, r[:, 6], o, r[:, 2], -si * r[:, 5], o, co * r[:, 7], r[:, 3], np.clip(r[:, 8:11], 0, 1), o + 1, r[:, 11], (r[:, 1] * 7.13 + r[:, 3] * 3.77 + r[:, 2]) % 1, o, o].astype('<f4').tobytes())
with open(OUT / 'wires.bin', 'wb') as f:
    f.write(struct.pack('<2I', len(wires), 7)); f.write(np.array(wires, '<f4').tobytes())
ring_ = lambda g: [[round(v, 1) for c_ in p.simplify(.4).exterior.coords for v in c_] for p in polys(g, 4)]
def STANDS(b): # a pillar that reaches into a lane would stop the traffic: it stays to be seen, but one can drive past
    return len(b) > 6 and b[6] > 2.5 or not any(r['g'].distance(Point(b[:2])) < r['w'] / 2 - .5 + min(b[3], b[4]) / 2 for r in ground if max(b[3], b[4]) < 2.5)
if 'fly' not in Z and 'river' not in Z: k_ = len(BLOCKS); BLOCKS[:] = [b for b in BLOCKS if STANDS(b)]; print('blocks on a road, left out:', k_ - len(BLOCKS))
(OUT / 'zone.json').write_text(json.dumps(dict(name=Z['name'], hi=Z['hi'], game=Z['game'], half=H, cell=CELL, nc=NC, kit=KIT, nodes=nodes, edges=edges_, water=ring_(unary_union([water.difference(RIVER), CHANNEL]) if 'river' in Z else water), river=dict(y=round(LEVEL, 2), deep=DEEP) if 'river' in Z else None, green=ring_(green), island=ring['island'], ring_outer=ring['outer'], blocks=BLOCKS, clock=Z.get('dial') or Z.get('clock'), smoke=globals().get('SMOKE'), lake=globals().get('LAKE'), rail=globals().get('RAILOUT'), crowd=globals().get('CROWD', []), dip=globals().get('DIP') if 'rail' not in Z or 'dip' in RL else None, signals=globals().get('SIGNALS', []),
    houses=[[round(v, 1) for c_ in h['g'].exterior.coords[:-1] for v in c_] for h in houses], tops=[round(h['top'], 1) for h in houses], shops=[int(h['shop']) for h in houses],
    places=[dict(n=s['en'], hi=s.get('hi', ''), x=s['x'], z=s['z']) for s in real if s['used'] and 'x' in s] + Z['places'], credit='Map data (c) OpenStreetMap contributors, Microsoft, Google Open Buildings, Overture Maps Foundation (ODbL)'), ensure_ascii=False, separators=(',', ':')))
print('houses', len(houses), stat, 'wires', len(wires), 'poles', len(poles), 'nodes', len(nodes), 'edges', len(edges_), 'median', round(median.area), 'foot', round(foot.area), 'water', round(water.area), 'real signs', [s['en'] for s in real if s['used']])
from collections import Counter; print(Counter(KIT[int(k)] for k in it[:, 0]).most_common())
if '--draw' in sys.argv:
    k = 2; im = Image.new('RGB', (int(2 * H * k),) * 2, '#c9b48c'); d = ImageDraw.Draw(im); q = lambda c: [((x + H) * k, (z + H) * k) for x, z in c.coords]
    for g, col in ((green, '#8fb060'), (water, '#6af'), (unary_union(apron), '#bbb'), (asphalt, '#55585c'), (foot, '#b9806a'), (median, '#e2c23a'), (island, '#6f9a4a'), (SOLID, '#e8d9c0')):
        for p in polys(g, 0): d.polygon(q(p.exterior), fill=col); [d.polygon(q(i), fill='#c9b48c') for i in p.interiors]
    for h in houses:
        if h['shop']: d.polygon(q(h['g'].exterior), fill='#e89a6a')
    for x, z, kk in pts:
        c_ = '#2a7a2a' if 'tree' in kk or kk == 'palm' else '#d02020' if kk in ('car', 'bike', 'scooter', 'auto', 'gumti') or 'thela' in kk else '#222' if kk == 'pole' else None
        if c_: d.ellipse([(x + H) * k - 2, (z + H) * k - 2, (x + H) * k + 2, (z + H) * k + 2], fill=c_)
    im.save('/home/user/w/zone.png')
sys.path.insert(0, str(HERE)); import pack; pack.pack(OUT)
