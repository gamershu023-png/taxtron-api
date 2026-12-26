"""Builds the game's map files from Overture Maps extracts (see README.md).
usage: python3 build-map.py <folder with *.parquet> <out folder> <area id from areas.json>
A town is a plain rectangle. A district (`poly`) is everything else round the towns: it keeps a 700 m rim inside each
town's rectangle, so that a player who drives out of a town finds the same road on the other map."""
import sys, os, json, math, collections
import shapely.ops
import numpy as np, shapely, pyarrow.parquet as pq, pyarrow.compute as pc
from shapely import STRtree
from shapely.geometry import LineString, Polygon, box, Point
from shapely.affinity import rotate, translate
from rasterio.features import shapes
from rasterio.transform import Affine
SRC, OUT, ID = sys.argv[1:4]; AREAS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "areas.json"))); ME = AREAS[ID]
W, S, E, N = ME["b"]; WIDE = "poly" in ME; os.makedirs(OUT, exist_ok=True)
LON0, LAT0 = (W+E)/2, (S+N)/2
KX, KZ = 111320*math.cos(math.radians(LAT0)), 110700
def loc(a):  # lon/lat -> metres, x east, z south
    a = np.asarray(a, float)
    return np.column_stack([(a[:, 0]-LON0)*KX, -(a[:, 1]-LAT0)*KZ])
def geom(wkb): return shapely.transform(shapely.from_wkb(wkb), loc)
HX, HZ = (E-W)/2*KX, (N-S)/2*KZ
area = box(-HX, -HZ, HX, HZ)
if WIDE:
    town = [shapely.transform(box(*a["b"]), loc) for a in AREAS.values() if "poly" not in a]
    area = area.intersection(shapely.union_all([shapely.transform(Polygon(ME["poly"]), loc).buffer(900)]+[shapely.transform(box(*b), loc) for b in ME.get("plus", [])])).difference(shapely.union_all([t.buffer(-700, join_style="mitre") for t in town]))
    shapely.prepare(area)
def rows(t): 
    for r in pq.read_table(f'{SRC}/{t}.parquet', filters=(pc.field('bbox','xmin') < E) & (pc.field('bbox','xmax') > W) & (pc.field('bbox','ymin') < N) & (pc.field('bbox','ymax') > S)).to_pylist():
        r['g'] = geom(r['geometry']); r['n'] = (r['names'] or {}).get('primary')
        yield r
rnd = np.random.default_rng(7)

# ---------- rivers ----------
# The course of a river is its line in the map data. Its width comes from the satellite land cover (ESA WorldCover 2021,
# 10 m squares, water = 80, get-water.py), so bends, islands and narrow places are the real ones. BED: metres of sand from bank to bank.
BED = {'kurud': {'Mahanadi': 460, 'Pairi': 360, 'Sondur': 130}, 'dhamtari': {'Mahanadi': 380}, 'nagri': {'Sondur': 120}}.get(ID, {'Mahanadi': 860, 'Pairi': 380})
wc = f'{SRC}/wc_{ID}.npz'; Z = np.load(wc if os.path.exists(wc) else f'{SRC}/wc.npz'); zw, zs, ze, zn = Z['b']; ZR = 12000; PAD = .006
r0, r1, c0, c1 = max(0, round((zn-N-PAD)*ZR)), round((zn-S+PAD)*ZR), max(0, round((W-PAD-zw)*ZR)), round((E+PAD-zw)*ZR)
wet = (Z['a'][r0:r1, c0:c1] == 80).astype('uint8')
seen = [geom(shapely.to_wkb(shapely.geometry.shape(g))) for g, v in shapes(wet, mask=wet == 1, connectivity=8, transform=Affine(1/ZR, 0, zw+c0/ZR, 0, -1/ZR, zn-r0/ZR)) if v]
seen = [g for g in seen if g.area > 900]
cut = lambda g, st=600: [q for i in range(math.floor(g.bounds[0]/st), math.ceil(g.bounds[2]/st)) for j in range(math.floor(g.bounds[1]/st), math.ceil(g.bounds[3]/st)) for z in [g.intersection(box(i*st, j*st, i*st+st, j*st+st))] for q in getattr(z, 'geoms', [z]) if q.geom_type == 'Polygon' and q.area > 60]
wat = list(rows('water')); rv, sand = [], []
flow = [r['g'] for r in wat if r['class'] == 'river' and r['g'].intersects(area.buffer(900))]; ft = STRtree(flow); inriver, ponds = [], []
for g in seen:
    near = [flow[i] for i in ft.query(g, 'dwithin', 25)]; run = sum(g.buffer(25).intersection(f).length if f.geom_type.endswith('String') else 400 for f in near)
    (inriver if near and (run > .35*math.sqrt(g.area) or g.area/g.length < 22) else ponds).append(g)
soft = lambda g: g.buffer(9, quad_segs=3).buffer(-15, quad_segs=3).buffer(6, quad_segs=3)
run = shapely.union_all(inriver or [Polygon()]); shapely.prepare(run)
for r in wat:
    if not r['g'].intersects(area.buffer(300)): continue
    if r['g'].geom_type in ('Polygon', 'MultiPolygon'):
        if r['subtype'] == 'river' and not r['g'].buffer(30).intersects(run): (sand if r['g'].area/(r['g'].length/2) > 500 else rv).append(r['g'])
        elif r['subtype'] == 'river' and r['g'].area/(r['g'].length/2) > 500: sand.append(r['g']) # the Mahanadi's bed is mostly sand in winter
        continue
    if r['g'].geom_type != 'LineString' or r['class'] not in ('river', 'canal', 'stream'): continue
    g = r['g'].simplify(4); least = {'river': 13, 'canal': 8, 'stream': 5}[r['class']]
    if r['class'] == 'river' and run.intersects(g.buffer(40)):
        n = max(2, int(g.length/80)); pt = [g.interpolate(i/n, normalized=True) for i in range(n+1)]; ws = [run.intersection(p.buffer(140)).area/280 for p in pt]
        ws = [max(least, .8*sum(ws[max(0, i-2):i+3])/len(ws[max(0, i-2):i+3])) for i in range(n+1)]
        if r['n'] in BED: ws = [min(60, w) for w in ws]
        rv.append(shapely.union_all([shapely.union_all([a.buffer(x/2), c.buffer(y/2)]).convex_hull for a, c, x, y in zip(pt, pt[1:], ws, ws[1:])]))
        if r['n'] in BED: sand.append(g.buffer(BED[r['n']]/2))
    else: rv.append(g.buffer(least/2)); 
    if r['class'] == 'river' and r['n'] not in BED: sand.append(rv[-1].buffer(3 if least*g.length > .7*rv[-1].area else 11))
rv += [soft(g) for g in inriver if g.intersects(area.buffer(300))]
still = shapely.union_all([r['g'] for r in wat if r['subtype'] != 'river' and r['g'].geom_type in ('Polygon', 'MultiPolygon') and r['class'] != 'swimming_pool'] or [Polygon()])
river = shapely.union_all(rv or [Polygon()]).difference(still.buffer(1)); shapely.prepare(river); deep = river.buffer(9); shapely.prepare(deep)

# ---------- roads ----------
CREST = {'dhamtari': [[81.5607, 20.6160, 81.5782, 20.6176]]} # west, south, east, north
CL = {'trunk':(0,12,10),'primary':(1,13,9.5),'secondary':(2,10,8),'tertiary':(3,9,7),'unclassified':(4,6.5,5.5),
      'residential':(5,5.6,5),'living_street':(5,4.8,4.6),'service':(5,4.8,4.6),'unknown':(5,4.6,4.4)}
nodes, npos, raw, dry = {}, [], [], []
def nid(c, p):
    if c not in nodes: nodes[c] = len(npos); npos.append(p)
    return nodes[c]
rails = []
for r in rows('segment'):
    g = r['g']
    if not g.intersects(area): continue
    if r['subtype'] == 'rail':
        c = g.intersection(area.buffer(300)); 
        for l in getattr(c, 'geoms', [c]):
            if l.length > 20: rails.append(l)
        continue
    if r['class'] not in CL: continue
    k, w2, w1 = CL[r['class']]
    one = 0; crest = None
    for c in CREST.get(ID, []): # a road on top of a dam is built like a bridge; the dam itself is drawn by src/dam.js
        z = g.intersection(shapely.transform(box(*c), loc)); z = max(getattr(z, 'geoms', [z]), key=lambda q: q.length)
        if z.geom_type == 'LineString' and z.length > 200 and k <= 3: crest = sorted(g.project(Point(q), normalized=True) for q in (z.coords[0], z.coords[-1]))
    for a in r['access_restrictions'] or []:
        h = (a['when'] or {}).get('heading')
        w = a['when'] or {}
        if a['access_type'] == 'denied' and h and not w.get('using') and not w.get('mode') and not w.get('vehicle'): one = 1 if h == 'backward' else -1
    w = w1 if one else w2
    if r['subclass'] == 'link': w = 6
    if (r['g'].length < 25 and r['class'] == 'unknown'): continue
    br = [b['between'] or [0, 1] for b in r['road_flags'] or [] if 'is_bridge' in b['values']]
    if crest: br = [crest]
    elif river.intersects(g): # a road over a river gets a bridge also where the map data has none; paths stop at the bank
        for z in getattr(g.intersection(deep), 'geoms', [g.intersection(deep)]):
            if z.geom_type != 'LineString' or z.length < 1: continue
            a, b = sorted(g.project(Point(c), normalized=True) for c in (z.coords[0], z.coords[-1]))
            if k == 5 and not any(x < b and y > a for x, y in br): dry.append((r['id'], a, b))
            else: br.append([a, b])
    cs = sorted((c['at'], c['connector_id']) for c in r['connectors'])
    for (a, ca), (b, cb) in zip(cs, cs[1:]):
        if b-a < 1e-6: continue
        # split again where a bridge starts or ends
        cuts = sorted({a, b, *[x for q in br+[d[1:] for d in dry if d[0] == r['id']] for x in q if a+1e-3 < x < b-1e-3]})
        for i, (p, q) in enumerate(zip(cuts, cuts[1:])):
            l = shapely.ops.substring(g, p, q, normalized=True)
            if l.length < .3 or not l.intersects(area): continue
            ka, kb = ca if p == a else (r['id'], round(p, 6)), cb if q == b else (r['id'], round(q, 6))
            if not l.within(area):  # cut roads off at the edge of the map
                z = l.intersection(area); z = max(getattr(z, 'geoms', [z]), key=lambda s: s.length)
                if z.geom_type != 'LineString' or z.length < 3: continue
                if l.project(Point(z.coords[0])) > l.project(Point(z.coords[-1])): z = z.reverse()
                if Point(z.coords[0]).distance(Point(l.coords[0])) > .01: ka = (r['id'], 'cut', p)
                if Point(z.coords[-1]).distance(Point(l.coords[-1])) > .01: kb = (r['id'], 'cut', q)
                l = z
            A = nid(ka, l.coords[0]); B = nid(kb, l.coords[-1])
            m = (p+q)/2
            if any(i == r['id'] and x < m < y for i, x, y in dry): continue
            isb = any(x <= m <= y for x, y in br)
            pts = list(l.coords)
            if one < 0: A, B, pts = B, A, pts[::-1]
            raw.append(dict(a=A, b=B, p=pts, k=k, w=w, o=int(bool(one)), n=r['n'] or '', br=isb))
# short lanes to a temple or village that the map data does not have; their course is a guess: from the nearest crossing to the points given
LANE = {'dongargarh': [[(80.7569, 21.1800), (80.7540, 21.1796)], [(80.8452, 21.2797)]], 'balod': [[(81.4470, 20.5900), (81.4478, 20.5815), (81.4452, 20.5757)]], 'dalli': [[(81.0252, 20.5211)], [(81.1330, 20.7640), (81.1368, 20.7530), (81.1376, 20.7430), (81.1371, 20.7362)], [(81.0150, 20.8275), (81.0036, 20.8255), (80.9973, 20.8190)], [(81.0925, 20.7290), (81.0965, 20.7300), (81.1003, 20.7307)]]}
LF = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lanes.json') # lanes of the newer maps, see README, All 33 districts
for pts in LANE.get(ID, [])+(json.load(open(LF)).get(ID, []) if os.path.exists(LF) else []):
    ends = {v for e in raw if e['k'] <= 5 and not e['br'] for v in (e['a'], e['b'])}; pts = [tuple(loc([p])[0]) for p in pts]; a = min(ends, key=lambda v: math.hypot(npos[v][0]-pts[0][0], npos[v][1]-pts[0][1]))
    print('lane', round(math.hypot(npos[a][0]-pts[0][0], npos[a][1]-pts[0][1])), 'm to the first point'); raw.append(dict(a=a, b=nid(('lane', pts[-1]), pts[-1]), p=[tuple(npos[a])]+pts, k=5, w=5.6, o=0, n='', br=False))
print('edges', len(raw))
# largest connected part only (in a district every part with more than 6 km of road)
par = list(range(len(npos)))
def f(x):
    while par[x] != x: par[x] = par[par[x]]; x = par[x]
    return x
for e in raw: par[f(e['a'])] = f(e['b'])
big = collections.Counter()
for e in raw: big[f(e['a'])] += LineString(e['p']).length
top = {big.most_common(1)[0][0]} | {k for k, v in big.items() if WIDE and v > 6000}
raw = [e for e in raw if f(e['a']) in top]
# bridge heights: rise from the ends of each bridge, at most 6.6 m
adj = collections.defaultdict(list)
for i, e in enumerate(raw): adj[e['a']].append(i); adj[e['b']].append(i)
import heapq
dist = {}
hq = []
for v, es in adj.items():
    if any(raw[i]['br'] for i in es) and any(not raw[i]['br'] for i in es): dist[v] = 0; hq.append((0, v))
heapq.heapify(hq)
while hq:
    d, v = heapq.heappop(hq)
    if d > dist[v]: continue
    for i in adj[v]:
        e = raw[i]
        if not e['br']: continue
        o = e['b'] if e['a'] == v else e['a']; nd = d+LineString(e['p']).length
        if nd < dist.get(o, 1e9): dist[o] = nd; heapq.heappush(hq, (nd, o))
def hh(d):
    t = min(1, d/115); return 6.6*(t*t*(3-2*t))
# join chains through plain two-way nodes
alive = [True]*len(raw)
for v in list(adj):
    es = [i for i in adj[v] if alive[i]]
    if len(es) != 2 or es[0] == es[1]: continue
    x, y = raw[es[0]], raw[es[1]]
    if (x['k'], x['o'], x['n'], x['br'], x['w']) != (y['k'], y['o'], y['n'], y['br'], y['w']): continue
    if x['a'] == x['b'] or y['a'] == y['b']: continue
    if x['o']:
        if x['b'] == v and y['a'] == v: pass
        elif y['b'] == v and x['a'] == v: x, y = y, x; es = es[::-1]
        else: continue
        px, py = x['p'], y['p']; A, B = x['a'], y['b']
    else:
        px = x['p'] if x['b'] == v else x['p'][::-1]; A = x['a'] if x['b'] == v else x['b']
        py = y['p'] if y['a'] == v else y['p'][::-1]; B = y['b'] if y['a'] == v else y['a']
    if A == B: continue
    raw[es[0]] = {**x, 'a': A, 'b': B, 'p': px+py[1:]}
    alive[es[1]] = False
    adj[B] = [es[0] if q == es[1] else q for q in adj[B]]
    adj[A] = [es[0] if q == es[1] else q for q in adj[A]]
    adj[v] = []
ed = [e for e, l in zip(raw, alive) if l]
# a road keeps at most 255 points: long lanes through the hills are cut in two
i = 0
while i < len(ed):
    e = ed[i]; p = e['p'] if e['br'] else list(LineString(e['p']).simplify(.35).coords)
    if len(p) > 240 and not e['br']:
        h = len(p)//2; v = len(npos); npos.append(p[h]); ed.append({**e, 'a': v, 'p': p[h:]}); ed[i] = {**e, 'b': v, 'p': p[:h+1]}
    else: i += 1
print('merged edges', len(ed))
used = {}; NN = []
def u(v):
    if v not in used: used[v] = len(NN); NN.append(npos[v])
    return used[v]
names = ['']; ni = {'': 0}; EO = []; lines = []
for e in ed:
    l = LineString(e['p']); H = None
    if e['br']:
        n = min(250, max(2, int(l.length/9)+1)); ts = np.linspace(0, l.length, n)
        pts = [l.interpolate(t).coords[0] for t in ts]; da, db = dist.get(e['a'], 1e9), dist.get(e['b'], 1e9)
        H = [round(hh(min(da+t, db+l.length-t))*10) for t in ts]
    else: pts = list(l.simplify(.35).coords)
    if e['n'] not in ni: ni[e['n']] = len(names); names.append(e['n'])
    fl, last = [], (0, 0)
    for p in pts:
        q = (round(p[0]*5), round(p[1]*5)); fl += [q[0]-last[0], q[1]-last[1]]; last = q
    o = [u(e['a']), u(e['b']), e['k'], round(e['w']*10), e['o'], ni[e['n']], fl]
    if H: o.append(H)
    EO.append(o); lines.append((LineString(pts), e['w'], e['k'], max(H) if H else 0))
print('nodes', len(NN), 'km', round(sum(l[0].length for l in lines)/1000))

# ---------- water, green, rail ----------
def poly(g, tol=.8):
    out = []
    g = g.intersection(area.buffer(150))
    for p in getattr(g, 'geoms', [g]):
        if p.geom_type != 'Polygon' or p.area < 120: continue
        p = p.simplify(tol); c = [int(round(v*5)) for q in list(p.exterior.coords)[:-1] for v in q]
        out.append([c]+[[int(round(v*5)) for q in list(h.coords)[:-1] for v in q] for h in p.interiors if Polygon(h).area > 60])
    return out
water, wg = [], []
for r in wat:
    if r['subtype'] != 'river' and r['g'].geom_type in ('Polygon', 'MultiPolygon') and r['g'].intersects(area) and r['class'] != 'swimming_pool':
        water.append([r['n'] or '', poly(r['g'])]); wg.append(r['g'])
for q in cut(river.intersection(area.buffer(150)).simplify(2)): water.append(['', poly(q, .5), 1])
# ponds the satellite shows and the map data lacks, clear of roads and houses
have = STRtree(wg) if wg else None; dry = STRtree([l.buffer(w/2+4) for l, w, *_ in lines]); hs = STRtree([r['g'] for r in rows('building')]); extra = 0
for g in ponds:
    g = soft(g)
    if g.area < 1500 or not g.intersects(area) or g.intersects(river) or (have and len(have.query(g, 'intersects'))) or len(dry.query(g, 'intersects')) or len(hs.query(g, 'intersects')): continue
    for q in getattr(g, 'geoms', [g]):
        if q.area > (3000 if WIDE else 1200): water.append(['', poly(q, 2)]); wg.append(q); extra += 1
print('ponds from the satellite', extra)
# names of the rivers: a point on the course every 1.5 km, for the map and the boards at bridges
RN = {'Kharun River': 'खारुन नदी|Kharun river', 'Shivnath': 'शिवनाथ नदी|Shivnath river', 'Mahanadi': 'महानदी|Mahanadi', 'Pairi': 'पैरी नदी|Pairi river', 'Kulhan': 'कुल्हान नाला|Kulhan nala', 'Tandula': 'तांदुला नहर|Tandula canal', 'Parri Nala': 'पर्री नाला|Parri nala', 'mujgahan Naala': 'मुजगहन नाला|Mujgahan nala', 'Kurar': 'कुरार नदी|Kurar river', 'Golda': 'गोल्दा नदी|Golda river',
      'Sondur': 'सोंढूर नदी|Sondur river', 'Sita': 'सीता नदी|Sita river', 'Balka': 'बालका नदी|Balka river', 'Sjlari': 'सिलयारी नदी|Silyari river', 'Kajal': 'काजल नदी|Kajal river', 'Kukrel': 'कुकरेल नदी|Kukrel river', 'Jhura': 'झुरा नदी|Jhura river'}
flows = []
for r in wat:
    if r['n'] in RN and r['g'].geom_type == 'LineString':
        for i in range(max(1, int(r['g'].length/1500))):
            p = r['g'].interpolate(700+i*1500)
            if area.contains(p): flows.append([RN[r['n']], round(p.x), round(p.y)])
green, gg = [], []
for q in cut(shapely.union_all(sand or [Polygon()]).intersection(area.buffer(150)).simplify(2)): green.append([3, '', poly(q, .5)])
KIND = {'park':0,'garden':0,'horticulture':0,'recreation':1,'education':2,'medical':2,'cemetery':0,'grass':0}
for t in ('land_use', 'land'):
    for r in rows(t):
        g = r['g']
        if g.geom_type not in ('Polygon', 'MultiPolygon') or not g.intersects(area) or g.area > 6e5: continue
        s = r['subtype']; k = KIND.get(r['class'], KIND.get(s)); 
        if s in ('forest', 'shrub', 'grass'): k = 0
        if k is None: continue
        green.append([k, r['n'] or '', poly(g, 1.5)]); gg.append((k, g))
RL = [[int(round(v*5)) for q in l.simplify(.5).coords for v in q] for l in rails]

# ---------- buildings ----------
wu = shapely.union_all([g.buffer(1.5) for g in wg]); shapely.prepare(wu)
low = [l for l in lines if l[3] < 45]
bufs = [l.buffer(w/2+(1.6 if k < 4 else .5), cap_style='flat', join_style='mitre', quad_segs=2) for l, w, k, h in low]
bt = STRtree(bufs); lt = STRtree([l for l, *_ in low])
rl = shapely.union_all([l.buffer(5) for l in rails]); shapely.prepare(rl)
def rect(p):  # -> cx, cz, w, d, angle
    m = p.minimum_rotated_rectangle
    c = list(m.exterior.coords); a, b, d = map(np.array, c[:3])
    w, h = np.linalg.norm(b-a), np.linalg.norm(d-b); an = math.atan2(*(b-a)[::-1])
    q = (a+d)/2
    return [q[0], q[1], w, h, an]
def rp(r):
    return translate(rotate(box(-r[2]/2, -r[3]/2, r[2]/2, r[3]/2), r[4], origin=(0, 0), use_radians=True), r[0], r[1])
def sub(r, u0, u1, v0, v1):
    mu, mv = (u0+u1)/2, (v0+v1)/2; c, s = math.cos(r[4]), math.sin(r[4])
    return [r[0]+mu*c-mv*s, r[1]+mu*s+mv*c, u1-u0, v1-v0, r[4]]
def split(p, dep=0):
    r = rect(p); 
    if (p.area/max(1, r[2]*r[3]) > .74 and max(r[2], r[3]) < 62) or dep > 4 or p.area < 60: return [r]
    L = r[2] >= r[3]; out = []
    for s in (0, 1):
        hr = sub(r, *((-r[2]/2, 0) if s == 0 else (0, r[2]/2)), -r[3]/2, r[3]/2) if L else sub(r, -r[2]/2, r[2]/2, *((-r[3]/2, 0) if s == 0 else (0, r[3]/2)))
        q = p.intersection(rp(hr))
        for z in getattr(q, 'geoms', [q]):
            if z.geom_type == 'Polygon' and z.area > 12: out += split(z, dep+1)
    return out
def clear(r, dep=0):
    if r[2] < 2.6 or r[3] < 2.6: return []
    p = rp(r); hit = [bufs[i] for i in bt.query(p, 'intersects')]
    if not hit: return [r]
    if dep > 6: return []
    c, s = math.cos(-r[4]), math.sin(-r[4]); q = max((p.intersection(b) for b in hit), key=lambda z: z.area)
    if q.area < .3: return [r]
    xy = shapely.get_coordinates(q)-[r[0], r[1]]; U = xy[:, 0]*c-xy[:, 1]*s; V = xy[:, 0]*s+xy[:, 1]*c
    a, b = r[2]/2, r[3]/2; u0, u1, v0, v1 = max(-a, U.min()), min(a, U.max()), max(-b, V.min()), min(b, V.max())
    op = [(u1, a, -b, b), (-a, u0, -b, b), (-a, a, v1, b), (-a, a, -b, v0)]
    ar = [max(0, o[1]-o[0])*max(0, o[3]-o[2]) for o in op]; i = int(np.argmax(ar)); out = clear(sub(r, *op[i]), dep+1)
    j = i ^ 1
    if ar[j] > 30: out += clear(sub(r, *op[j]), dep+1)
    return out
B = []; tot = 0
for r in rows('building'):
    g = r['g']
    if g.area < (20 if WIDE else 14) or not area.contains(g.centroid): continue
    c = g.centroid
    if wu.contains(c) or rl.intersects(g): continue
    tot += 1
    A = g.area; fl = r['num_floors'] or (round(r['height']/3.2) if r['height'] else 0)
    ps = [q for p in getattr(g, 'geoms', [g]) for q in split(p)]
    near = low[lt.nearest(c)]; nd = near[0].distance(c)-near[1]/2; mainr = near[2] <= 3
    big = [low[i] for i in lt.query(c.buffer(26)) if low[i][2] <= 3]
    shop = any(l.distance(g)-w/2 < 13 for l, w, *_ in big)
    if not fl:
        t = rnd.random()
        fl = 1 if A < 35 else (1+(t > .5) if A < 90 else 1+(t > .25)+(t > .78) if A < 220 else 2+(t > .5)+(t > .85) if A < 600 else 2+int(t*3))
        if shop and A > 60: fl += int(rnd.random()*2.3)
        if any(k == 2 and q.contains(c) for k, q in gg): fl = min(fl, 3)
    kind = 1 if shop else 0
    if any(k == 2 and q.contains(c) for k, q in gg): kind = 2
    elif A > 900: kind = 3 if not shop else 1
    if WIDE: fl = min(fl, 3 if A > 500 else 2, 9 if shop or rnd.random() > .6 else 1) # villages are low
    for q in ps:
        for z in clear(q):
            if z[2]*z[3] > (12 if WIDE else 9) and not river.intersects(rp(z)): B.append((*z, min(15, int(fl)), kind))
print('buildings', tot, 'boxes', len(B))
CH = 200; nx, nz = math.ceil(2*HX/CH), math.ceil(2*HZ/CH)
def ck(b): return min(nz-1, max(0, int((b[1]+HZ)/CH)))*nx+min(nx-1, max(0, int((b[0]+HX)/CH)))
B.sort(key=lambda b: (ck(b), b[0]))
B = [b for b in B if abs(b[0]) < HX and abs(b[1]) < HZ]
cnt = np.zeros(nx*nz, '<u2')
for b in B: cnt[ck(b)] += 1
a = np.array(B); an = np.mod(a[:, 4], math.pi)
cols = [np.round((a[:, 0]+HX)/(2*HX)*65535).astype('<u2'), np.round((a[:, 1]+HZ)/(2*HZ)*65535).astype('<u2')]
if WIDE: # counted from the corner of each 200 m square, because two bytes are too coarse for a whole district
    K = np.array([ck(b) for b in B]); cols = [np.clip(np.round((a[:, 0]+HX-(K % nx)*CH)*256), 0, 65535).astype('<u2'), np.clip(np.round((a[:, 1]+HZ-(K//nx)*CH)*256), 0, 65535).astype('<u2')]
dims = np.clip(np.round(a[:, 2:4]*4), 1, 255).astype('u1')
with open(f'{OUT}/buildings.bin', 'wb') as fo:
    fo.write(np.array([len(B)], '<u4').tobytes()); fo.write(cnt.tobytes())
    for c in cols: fo.write((c & 255).astype('u1').tobytes()); fo.write((c >> 8).astype('u1').tobytes())
    fo.write(dims[:, 0].tobytes()); fo.write(dims[:, 1].tobytes()); fo.write((np.round(an/math.pi*256).astype(int) % 256).astype('u1').tobytes())
    fo.write((a[:, 5].astype('u1') | (a[:, 6].astype('u1') << 4)).tobytes())
# roads.bin: counts, nodes, one row per road, then all points as steps from the point before (the first from node a), in 1/5 m
nn, ne = len(NN), len(EO); fx = np.array([[round(v*5) for v in p] for p in NN]); st, hs = [], []
for e in EO:
    f = np.array(e[6]).reshape(-1, 2); f[0] -= fx[e[0]]; st.append(f); hs += e[7] if len(e) > 7 else []
P = np.concatenate(st); assert nn < 65536 and abs(P).max() < 32768 and max(map(len, st)) < 256
with open(f'{OUT}/roads.bin', 'wb') as fo:
    w = lambda a, t: fo.write(np.asarray(a).astype(t).tobytes())
    w([nn, ne, len(P), len(hs)], '<u4'); w(fx[:, 0], '<i4'); w(fx[:, 1], '<i4'); w([e[0] for e in EO], '<u2'); w([e[1] for e in EO], '<u2'); w([e[5] for e in EO], '<u2')
    w(P[:, 0], '<i2'); w(P[:, 1], '<i2'); w([e[2] | e[4] << 3 | (len(e) > 7) << 4 for e in EO], 'u1'); w([e[3] for e in EO], 'u1'); w(list(map(len, st)), 'u1'); w(hs, 'u1')
# how much of each 200 m square is under trees, 0 to 9 (WorldCover class 10); older maps go without
tc = Z['a'] == 10; ci = tc[r0:r1, c0:c1].astype('float32').cumsum(0).cumsum(1); wood = []
at = lambda x, z: (min(ci.shape[0]-1, max(0, round((zn-(LAT0-z/KZ))*ZR)-r0)), min(ci.shape[1]-1, max(0, round((LON0+x/KX-zw)*ZR)-c0)))
for j in range(nz):
    for i in range(nx):
        (a, b), (c, d) = at(-HX+i*CH, -HZ+j*CH), at(-HX+(i+1)*CH, -HZ+(j+1)*CH); n = max(1, (c-a)*(d-b)); wood.append(str(min(9, int((ci[c, d]-ci[a, d]-ci[c, b]+ci[a, b])/n*9.99))))
json.dump(dict(**({'rel': 1} if WIDE else {}), wood=''.join(wood), hx=round(HX, 2), hz=round(HZ, 2), ch=CH, nx=nx, nz=nz, lon0=LON0, lat0=LAT0, kx=round(KX, 2), kz=KZ, names=names, water=water, flow=flows, green=green, rail=RL), open(f'{OUT}/map.json', 'w'), separators=(',', ':'), ensure_ascii=False)
