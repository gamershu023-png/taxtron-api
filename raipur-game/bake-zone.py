#!/usr/bin/env python3
"""Bakes one hand-finished place (a "zone") from open map data, so that the live game never asks a map server.

  python3 bake-zone.py <folder with segment.parquet and building.parquet> raipur/gol-chowk

Reads   zones.json (the few things a person decides: widths, keep-out boxes, storeys) and data/<map>/map.json (the map's origin).
Writes  data/chunks/<zone>.geojson  WGS84 geometry: carriageways, footpaths, medians, islands, footprints, lines, street furniture
        data/chunks/<zone>.webp     1024 px mask: red = shade where things meet the ground, green = dust, blue = tyre wear

Centre lines, the ring, one-way directions and footprints are map data (OpenStreetMap roads and Microsoft/Google/OSM footprints, as
Overture Maps publishes them). Widths, storeys and street furniture are estimates and marked "est". See docs/location-pipeline.md.
"""
import json, math, random, sys
from pathlib import Path
import numpy as np, pyarrow.parquet as pq, pyarrow.compute as pc, shapely
from PIL import Image, ImageDraw, ImageFilter
from shapely.geometry import LineString, MultiPolygon, Point, Polygon, box, mapping
from shapely.ops import linemerge, substring, unary_union

HERE = Path(__file__).parent
SRC, ZONE = Path(sys.argv[1]), sys.argv[2]
C = json.loads((HERE / 'zones.json').read_text())[ZONE]
M = json.loads((HERE / 'data' / C['map'] / 'map.json').read_text())
RIM, FP = C['rim'], C['footpath']
R = random.Random(11)

# ---- map data ---------------------------------------------------------------------------------------------------------------
def near(table, lon, lat, r, cols):
    dx, dy = r / M['kx'], r / M['kz']; b = pc.field
    f = (b('bbox', 'xmin') < lon + dx) & (b('bbox', 'xmax') > lon - dx) & (b('bbox', 'ymin') < lat + dy) & (b('bbox', 'ymax') > lat - dy)
    return pq.read_table(SRC / f'{table}.parquet', filters=f, columns=cols).to_pylist()

def world(g): return shapely.transform(g, lambda a: np.c_[(a[:, 0] - M['lon0']) * M['kx'], -(a[:, 1] - M['lat0']) * M['kz']])
lon0, lat0 = C.get('near', [81.60116, 21.23673])
SEG = near('segment', lon0, lat0, 260, ['id', 'names', 'subtype', 'class', 'access_restrictions', 'geometry'])
ring_parts = [world(shapely.from_wkb(s['geometry'])) for s in SEG if (s['names'] or {}).get('primary') == C['name']]
x0, z0, x1, z1 = unary_union(ring_parts).bounds
CX, CZ = (x0 + x1) / 2, (z0 + z1) / 2            # centre of the roundabout in metres of the map
RR = float(np.mean([Point(p).distance(Point(CX, CZ)) for g in ring_parts for p in g.coords]))
def local(wkb): return shapely.transform(world(shapely.from_wkb(wkb)), lambda a: a - [CX, CZ])
def lonlat(g): return shapely.transform(g, lambda a: np.c_[(a[:, 0] + CX) / M['kx'] + M['lon0'], -(a[:, 1] + CZ) / M['kz'] + M['lat0']])

O, DISC = Point(0, 0), Point(0, 0).buffer(RIM, 64)
def oneway(s): return any(a.get('access_type') == 'denied' and (a.get('when') or {}).get('heading') == 'backward' for a in s['access_restrictions'] or [])
roads = []
for s in SEG:
    g = local(s['geometry'])
    if s['subtype'] != 'road' or not g.intersects(DISC): continue
    ring = (s['names'] or {}).get('primary') == C['name']; ow = oneway(s)
    roads.append(dict(id=s['id'][:8], g=g, cls=s['class'], ring=ring, oneway=ow, w=C['ring']['width'] if ring else C['width']['oneway'] if ow else C['width'].get(s['class'], 5)))

# ---- carriageways ------------------------------------------------------------------------------------------------------------
def tidy(g, r=.3): return g.buffer(-r).buffer(2 * r).buffer(-r)
def parts(g, least=1.5): return [p for p in (g.geoms if hasattr(g, 'geoms') else [g]) if p.geom_type == 'Polygon' and p.area > least]
R_IN, R_OUT = C['ring']['island'], C['ring']['island'] + C['ring']['width']
annulus = O.buffer(R_OUT, 48)
pair = [r for r in roads if r['oneway'] and not r['ring']]
strips = [r['g'].buffer(r['w'] / 2, cap_style='round') for r in roads if not r['ring']]
raw = unary_union(strips + [annulus])
apron = raw.buffer(5.5).buffer(-5.5)                                   # rounds every inner corner: the curved aprons of the mouths
# the divider: what lies between two one-way carriageways that run side by side, up to 6 m apart
ones = [r['g'].buffer(r['w'] / 2) for r in pair]
gap = unary_union(ones).buffer(3).buffer(-3).difference(unary_union(ones + [annulus.buffer(3.2)] + [r['g'].buffer(r['w'] / 2) for r in roads if not r['oneway']]))
median = unary_union([p for p in parts(tidy(gap, .25)) if p.area > 4]).buffer(-.12).buffer(.12) if pair else Polygon()
holes = unary_union([Polygon(h) for p in parts(apron) for h in p.interiors if Polygon(h).area < 25] or [Polygon()])
asphalt = apron.union(holes).difference(median).difference(O.buffer(R_IN, 48))

# ---- buildings -----------------------------------------------------------------------------------------------------------------
keep = unary_union([box(*k['box']) for k in C['keep']] or [Polygon()])
houses = []
for b in near('building', lon0, lat0, 130, ['id', 'height', 'num_floors', 'geometry']):
    g = local(b['geometry']); full = g.area
    if g.centroid.distance(O) > RIM - 3: continue
    g = tidy(g.difference(asphalt.buffer(.9)).difference(keep.buffer(.5)), .2)
    ps = parts(g, 12)
    if not ps or max(p.area for p in ps) < full * .45: continue
    p = max(ps, key=lambda q: q.area).simplify(.35)
    houses.append(dict(id=b['id'][:8], g=Polygon(p.exterior), floors=b['num_floors'], height=b['height'], area=p.area))
houses.sort(key=lambda h: -h['area'])
for i, h in enumerate(houses):                                            # two footprints never cover each other
    for k in houses[:i]:
        if h['g'].intersects(k['g']): h['g'] = max(parts(h['g'].difference(k['g'].buffer(.12)), 0) or [Polygon()], key=lambda q: q.area)
houses = [h for h in houses if h['g'].area > 12]
ALL = unary_union([h['g'] for h in houses])

# ---- footpaths and paved fronts ----------------------------------------------------------------------------------------------------
solid = ALL.buffer(.02).union(median)
main = unary_union([r['g'].buffer(r['w'] / 2 + FP + 1.5) for r in roads if r['cls'] not in ('living_street', 'unknown')] + [O.buffer(R_OUT + 7)])   # lanes between houses have no footpath
greens = []
for u in near('land_use', lon0, lat0, 150, ['class', 'geometry']):
    if u['class'] in ('grass', 'park', 'garden', 'recreation_ground', 'playground'): greens.append(local(u['geometry']))
green = unary_union(greens or [Polygon()]).intersection(DISC).difference(asphalt.buffer(FP + .2)).difference(solid).difference(keep.buffer(.6))
foot = tidy(asphalt.buffer(FP).difference(asphalt).difference(O.buffer(R_OUT - .5)).difference(solid).intersection(main), .25)
front = []
for h in houses:
    d = h['g'].distance(asphalt); h['road'] = d
    if d < 9: front.append(h['g'].buffer(d + .4 if d < 6 else 3.2).difference(h['g']))
front = tidy(unary_union(front or [Polygon()]).intersection(asphalt.buffer(9)).difference(asphalt.buffer(FP)).difference(solid), .3)

# ---- painted lines ------------------------------------------------------------------------------------------------------------------
lines = []
def line(g, kind, **k):
    for q in (g.geoms if hasattr(g, 'geoms') else [g]):
        if q.geom_type == 'LineString' and q.length > .8: lines.append((q, dict(kind=kind, **k)))
plain = [r for r in roads if not r['ring']]
def out(g):                                                                # a road's line, turned so that it starts at the chowk
    return g if Point(g.coords[0]).distance(O) < Point(g.coords[-1]).distance(O) else LineString(list(g.coords)[::-1])
arms = []
for r in plain:
    g = out(r['g'])
    if Point(g.coords[0]).distance(O) < R_OUT + 8: arms.append(r | dict(o=g))
for r in arms:
    g = r['o']; s0 = next(s for s in np.arange(0, g.length, .1) if g.interpolate(s).distance(O) > R_OUT); r['s0'] = s0
    def across(s, w):                                                       # the road's cross line s metres outside the ring
        a, b = g.interpolate(s - .3), g.interpolate(s + .3); p = g.interpolate(s); l = math.hypot(b.x - a.x, b.y - a.y) or 1; nx, nz = (b.y - a.y) / l, -(b.x - a.x) / l
        q = LineString([(p.x - nx * w, p.y - nz * w), (p.x + nx * w, p.y + nz * w)]).intersection(asphalt)
        return min(q.geoms, key=lambda e: e.distance(p)) if hasattr(q, 'geoms') else q
    if g.length - s0 > 14:
        line(across(s0 + 6.2, 7), 'zebra', w=2.6)
        if not r['oneway']: line(across(s0 + 16, 7), 'breaker', w=1.3)
    if g.length - s0 > 14 and not r['oneway']: line(substring(g, s0 + 18.5, g.length), 'dash', w=.11, dash=[2.4, 3.6])
    mouth = O.buffer(R_OUT - .15, 48).exterior.intersection(r['g'].buffer(r['w'] / 2 - .2)); line(mouth, 'yield', w=.24, dash=[.6, .5])
edge = asphalt.buffer(-.32).boundary.intersection(DISC.buffer(-3)).difference(O.buffer(R_OUT + .6)).difference(unary_union([m.buffer(7) for m, k in lines if k['kind'] == 'zebra'] or [Polygon()]))
line(edge, 'edge', w=.1)
line(O.buffer(R_IN + .45, 48).exterior, 'edge', w=.12)

# ---- street furniture: free places, found by rule ------------------------------------------------------------------------------------
taken = unary_union([keep.buffer(.4), ALL.buffer(.25)]); points = []
zebra = unary_union([m.buffer(2.4) for m, k in lines if k['kind'] == 'zebra'] or [Polygon()])
def put(kind, x, z, a, r=.5, force=False, **k):
    global taken
    c = Point(x, z).buffer(r, 6)
    if not force and (c.intersects(taken) or c.intersects(zebra) or not DISC.buffer(-4).contains(c)): return False
    if not force and kind not in ('cone', 'barricade') and c.intersects(asphalt): return False
    taken = taken.union(c.buffer(.15)); points.append((x, z, dict(kind=kind, a=round(a, 3), **k))); return True
def beside(g, step, off, start=0):                                          # places along a line: x, z, outward angle
    s = start
    while s < g.length:
        a, b, p = g.interpolate(max(0, s - .4)), g.interpolate(min(g.length, s + .4)), g.interpolate(s); l = math.hypot(b.x - a.x, b.y - a.y) or 1
        nx, nz = (b.y - a.y) / l, -(b.x - a.x) / l; yield p.x + nx * off, p.y + nz * off, math.atan2(nx, nz), s; s += step
for i, r in enumerate(arms):                                                 # wires: posts on one side of each road
    if r['oneway'] and i % 2: continue
    side = 1 if i % 2 else -1; g = substring(r['o'], r['s0'] + 3, r['o'].length); n = 0
    for x, z, a, s in beside(g, 24, side * (r['w'] / 2 + FP - .35), 5): n += put('pole', x, z, a, .35, line=r['id'], n=n, dp=(n == 1 and i == 0))
for a in np.arange(.2, 6.28, 6.283 / 16): put('lamp', math.sin(a) * (R_OUT + .5), math.cos(a) * (R_OUT + .5), a + math.pi, .22) if len([p for p in points if p[2]['kind'] == 'lamp' and math.dist(p[:2], (math.sin(a) * R_OUT, math.cos(a) * R_OUT)) < 13]) == 0 else None
curb = asphalt.buffer(.7).boundary.intersection(DISC); foot_line = [g for g in (curb.geoms if hasattr(curb, 'geoms') else [curb]) if g.length > 6 and g.centroid.distance(O) > 14]
KINDS = ['neem', 'peepal', 'ashoka', 'neem', 'ashoka', 'ashoka']
for g in foot_line:
    for k, (x, z, a, s) in enumerate(beside(g, 7.5, 0, 3)):
        if R.random() < .3 or (Point(x, z).distance(ALL) < 3.4 and R.random() < .8): continue
        put('tree', x, z, R.random() * 6.28, .45, sort=KINDS[k * 5 % 6], s=round(.85 + R.random() * .4, 2))
def scatter(kind, n, zone, r, tries=60, turn=True, **k):
    zs = parts(zone.buffer(-r)); 
    if not zs: return
    w = [p.area for p in zs]
    for _ in range(n):
        for _ in range(tries):
            p = R.choices(zs, w)[0]; b = p.bounds; x, z = R.uniform(b[0], b[2]), R.uniform(b[1], b[3])
            if p.contains(Point(x, z)):
                q = asphalt.boundary; d = q.interpolate(q.project(Point(x, z))); a = math.atan2(d.x - x, d.y - z) + (R.uniform(-.25, .25) if turn else 0)
                if put(kind, x, z, a, r, **k): break
paved = foot.union(front); close = paved.intersection(O.buffer(46))
put('booth', *(lambda a: (math.sin(a) * (R_OUT + 1.3), math.cos(a) * (R_OUT + 1.3), a + math.pi))(2.35), .9)
scatter('busstop', 1, foot.buffer(.4).intersection(O.buffer(70)).difference(O.buffer(30)), 1.2, 400, False)
scatter('stall', 3, close, 1.6); scatter('thela', 7, close, 1.0); scatter('bikes', 14, paved, .95); scatter('auto', 5, paved.intersection(O.buffer(60)), 1.1)
scatter('bins', 5, foot, .6); scatter('bench', 4, close, .9); scatter('crates', 9, front, .6); scatter('chairs', 6, front, .8); scatter('board', 5, foot, .45)
for a in (.98, 1.1, 3.62, 5.08, 5.2): put('barricade', math.sin(a) * (R_OUT - .5), math.cos(a) * (R_OUT - .5), a, .3)
for a in np.arange(.4, 6.3, .9): put('cone', math.sin(a) * (R_IN + 1.0), math.cos(a) * (R_IN + 1.0), 0, .2)

# boundary walls: behind the footpath where the plot is open, and round the garden
back = foot.union(asphalt).buffer(.35).boundary.intersection(DISC.buffer(-6)).difference(ALL.buffer(1.1)).difference(front.buffer(.6)).difference(asphalt.buffer(FP - .4)).difference(keep.buffer(1.2)).difference(O.buffer(R_OUT + 1))
for w in (linemerge(back).geoms if back.geom_type == 'MultiLineString' else [back]):
    if w.length > 7:
        s = 1.2
        while s + 4 < w.length: n = min(w.length - s, R.uniform(9, 17)); line(substring(w, s, s + n), 'wall', w=.23, h=round(R.uniform(1.25, 1.75), 2), rail=w.centroid.intersects(green.buffer(4)) if not green.is_empty else False); s += n + 3.2

# ---- storeys: no footprint here carries a height, so they are an estimate from size and street ---------------------------------------------
for h in houses:
    h['est'] = not (h['floors'] or h['height']); n = h['floors'] or (round((h['height'] - .8) / 3.2) if h['height'] else 0)
    if not n: n = C['floors'].get(h['id']) or (1 if h['area'] < 45 else R.choice([2, 2, 3]) if h['road'] < 7 else R.choice([1, 2, 2, 3]))
    h['floors'] = int(n); h['use'] = 'shop' if h['road'] < 6.5 and h['area'] > 24 else 'home'

# ---- write ----------------------------------------------------------------------------------------------------------------------------------------
F = []
def feat(g, **k): F.append(dict(type='Feature', properties=k, geometry=json.loads(shapely.to_geojson(shapely.set_precision(lonlat(g), 1e-7)))))
for r in roads: feat(r['g'], kind='centre', id=r['id'], **{'class': r['cls'], 'oneway': r['oneway'], 'junction': 'roundabout' if r['ring'] else None, 'width': r['w'], 'width_est': True})
D = DISC
for kind, g in (('asphalt', asphalt.intersection(D)), ('footpath', foot.intersection(D)), ('front', front.intersection(D)), ('median', median.intersection(D)), ('green', green), ('island', O.buffer(R_IN, 48)), ('keep', keep)):
    for p in parts(g.simplify(.02), .4): feat(p, kind=kind)
for h in houses: feat(h['g'], kind='building', id=h['id'], floors=h['floors'], floors_est=h['est'], use=h['use'], shops=C['shops'].get(h['id']))
for g, k in lines: feat(g.simplify(.02), **k)
for x, z, k in points: feat(Point(x, z), **k)
c = lonlat(O); dst = HERE / 'data/chunks' / f'{ZONE}.geojson'; dst.parent.mkdir(parents=True, exist_ok=True)
dst.write_text(json.dumps(dict(type='FeatureCollection', name=ZONE, place=C['place'], center=[round(c.x, 7), round(c.y, 7)], rim=RIM, ring=dict(centreline=round(RR, 2), inner=R_IN, outer=round(R_OUT, 2)),
    source='OpenStreetMap contributors, Microsoft, Google Open Buildings via Overture Maps (ODbL). Widths, storeys, lines and street furniture are estimates.', features=F), separators=(',', ':')))

# ---- the mask --------------------------------------------------------------------------------------------------------------------------------------------
N, S = 1024, 1024 / (2 * (RIM + 2))
def layer(shapes, blur=0, up=1):
    im = Image.new('L', (N, N)); d = ImageDraw.Draw(im)
    for g, v in shapes:
        for p in (g.geoms if hasattr(g, 'geoms') else [g]):
            if p.is_empty: continue
            q = lambda c: [((x + RIM + 2) * S, (z + RIM + 2) * S) for x, z in c.coords]
            if p.geom_type == 'Polygon': d.polygon(q(p.exterior), fill=v); [d.polygon(q(h), fill=0) for h in p.interiors]
            elif p.geom_type == 'LineString': d.line(q(p), fill=v, width=max(1, round(up * S)))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(blur * S)) if blur else im, dtype=np.float32) / 255
raised = foot.union(front).union(median).union(O.buffer(R_IN))
shade = np.maximum.reduce([layer([(ALL, 255)], .9) * 1.25, layer([(ALL, 255)], .3) * .9, layer([(raised.boundary, 200)], .12, .3) * .9] + [layer([(Point(x, z).buffer(r), 255) for x, z, k in points if k['kind'] in ks], b) * m for ks, r, b, m in ((('pole', 'lamp', 'tree'), .3, .2, 1.1), (('stall', 'thela', 'auto', 'bikes', 'bench', 'crates', 'booth', 'busstop'), .9, .35, .75))])
dust = np.maximum(layer([(asphalt.boundary, 255)], .55, .9), layer([(O.buffer(R_IN).boundary, 255)], .4, .8)); rng = np.random.default_rng(3)
noise = sum(np.asarray(Image.fromarray((rng.random((n, n)) * 255).astype('uint8')).resize((N, N), Image.BICUBIC), dtype=np.float32) / 255 * w for n, w in ((16, .4), (64, .35), (200, .25)))
dust = np.clip(dust * (.45 + 1.3 * noise), 0, 1); tracks = []
for r in roads:
    lanes = [-1.9, 1.9] if r['ring'] else [-1.2, 1.2] if r['oneway'] else [-r['w'] / 4, r['w'] / 4]
    for l in lanes:
        for t in (-.72, .72): tracks.append((r['g'].offset_curve(l + t), 255))
wear = np.clip(layer(tracks, .22, .5) * (.5 + .9 * noise), 0, 1)
Image.fromarray((np.clip(np.dstack([shade, dust, wear]), 0, 1) * 255).astype('uint8')).save(dst.with_suffix('.webp'), quality=82, method=6)
print(ZONE, 'centre', c.x, c.y, 'ring centreline', round(RR, 2), 'roads', len(roads), 'arms', len(arms), 'houses', len(houses), 'asphalt m2', round(asphalt.intersection(D).area), 'median', round(median.intersection(D).area), 'points', len(points), 'bytes', dst.stat().st_size, dst.with_suffix('.webp').stat().st_size)
if '--draw' in sys.argv:
    im = Image.new('RGB', (1500, 1500), '#c9b48c'); d = ImageDraw.Draw(im); k = 1500 / (2 * RIM); q = lambda c: [((x + RIM) * k, (z + RIM) * k) for x, z in c.coords]
    for g, col in ((asphalt.intersection(D), '#55585c'), (front.intersection(D), '#b9b2a6'), (foot.intersection(D), '#a8705a'), (median.intersection(D), '#e2c23a'), (green, '#8fb060'), (O.buffer(R_IN), '#6f9a4a'), (keep, '#5588cc'), (ALL, '#e8d9c0')):
        for p in parts(g, 0): d.polygon(q(p.exterior), fill=col, outline='#333'); [d.polygon(q(h), fill='#c9b48c') for h in p.interiors]
    for h in houses: d.text(((h['g'].centroid.x + RIM) * k, (h['g'].centroid.y + RIM) * k), h['id'][:4] + ' ' + str(h['floors']) + h['use'][0], fill='#000')
    for g, p in lines: d.line(q(g), fill='#7a2a10' if p['kind'] == 'wall' else '#fff', width=3 if p['kind'] != 'zebra' else 14)
    for x, z, p in points: d.ellipse([(x + RIM) * k - 5, (z + RIM) * k - 5, (x + RIM) * k + 5, (z + RIM) * k + 5], fill='#d02020'); d.text(((x + RIM) * k + 6, (z + RIM) * k - 5), p['kind'], fill='#600')
    im.save('/tmp/zone.jpg'); Image.open(dst.with_suffix('.webp')).convert('RGB').save('/tmp/mask.jpg')
