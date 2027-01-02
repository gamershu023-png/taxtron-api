#!/usr/bin/env python3
"""Writes the zone entries of the district towns (one main chowk per district) from open map data.

  python3 district.py <folder with one Overture folder per town> <places.json of the web game>

Everything is measured on the map: the crossing nearest to the chowk the web game uses, road classes, temples, ponds, the ways
out. Towns made by hand (Raipur, Bhilai, Durg) are not touched, only their ways out to the neighbours are added."""
import collections, json, math, sys
from pathlib import Path
import numpy as np, pyarrow.parquet as pq, shapely
from shapely import STRtree
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union
HERE = Path(__file__).resolve().parent; SRC, WEB = Path(sys.argv[1]), json.loads(Path(sys.argv[2]).read_text()); HALF = 400
WID = dict(trunk=9.6, primary=9.4, secondary=9, tertiary=7.6, trunk_link=5.4, primary_link=5.4, secondary_link=5, tertiary_link=5); RANK = dict(trunk=5, primary=5, secondary=4, tertiary=3, unclassified=1.5, residential=1)
# town: name of the town in Hindi and English, sign sheet (one per division)
TOWN = {'dhamtari': ('धमतरी', 'Dhamtari', 0), 'baloda': ('बलौदाबाजार', 'Baloda Bazar', 0), 'mahasamund': ('महासमुंद', 'Mahasamund', 0), 'gariaband': ('गरियाबंद', 'Gariaband', 0),
  'nandgaon': ('राजनांदगांव', 'Rajnandgaon', 1), 'balod': ('बालोद', 'Balod', 1), 'bemetara': ('बेमेतरा', 'Bemetara', 1), 'kawardha': ('कवर्धा', 'Kawardha', 1), 'khairagarh': ('खैरागढ़', 'Khairagarh', 1), 'mohla': ('अंबागढ़ चौकी', 'Ambagarh Chowki', 1),
  'bilaspur': ('बिलासपुर', 'Bilaspur', 2), 'mungeli': ('मुंगेली', 'Mungeli', 2), 'janjgir': ('जांजगीर', 'Janjgir', 2), 'sakti': ('सक्ती', 'Sakti', 2), 'korba': ('कोरबा', 'Korba', 2), 'sarangarh': ('सारंगढ़', 'Sarangarh', 2), 'raigarh': ('रायगढ़', 'Raigarh', 2), 'pendra': ('गौरेला', 'Gaurela', 2),
  'kanker': ('कांकेर', 'Kanker', 3), 'kondagaon': ('कोंडागांव', 'Kondagaon', 3), 'narayanpur': ('नारायणपुर', 'Narayanpur', 3), 'jagdalpur': ('जगदलपुर', 'Jagdalpur', 3), 'dantewada': ('दंतेवाड़ा', 'Dantewada', 3), 'bijapur': ('बीजापुर', 'Bijapur', 3), 'sukma': ('सुकमा', 'Sukma', 3),
  'ambikapur': ('अंबिकापुर', 'Ambikapur', 4), 'surajpur': ('सूरजपुर', 'Surajpur', 4), 'baikunthpur': ('बैकुंठपुर', 'Baikunthpur', 4), 'manendragarh': ('मनेंद्रगढ़', 'Manendragarh', 4), 'balrampur': ('बलरामपुर', 'Balrampur', 4), 'jashpur': ('जशपुर', 'Jashpur', 4)}
# roads between the districts (real highways and state roads); the places made by hand stand for Raipur and Durg
LINKS = '''station-bilaspur station-baloda station-bemetara vip-mahasamund vip-gariaband telibandha-dhamtari durg-nandgaon durg-balod dstation-bemetara durg-khairagarh nandgaon-mohla nandgaon-khairagarh nandgaon-balod khairagarh-kawardha
kawardha-bemetara kawardha-mungeli mungeli-bilaspur bemetara-mungeli bilaspur-janjgir bilaspur-korba bilaspur-pendra janjgir-sakti janjgir-korba sakti-raigarh sakti-korba raigarh-sarangarh sarangarh-mahasamund sarangarh-baloda baloda-bilaspur raigarh-jashpur korba-ambikapur
pendra-manendragarh manendragarh-baikunthpur baikunthpur-surajpur surajpur-ambikapur ambikapur-balrampur balrampur-jashpur ambikapur-jashpur dhamtari-kanker dhamtari-balod dhamtari-gariaband balod-mohla mohla-kanker kanker-kondagaon kanker-narayanpur kondagaon-jagdalpur
kondagaon-narayanpur jagdalpur-dantewada jagdalpur-sukma dantewada-bijapur dantewada-sukma'''.split()
NEAR = collections.defaultdict(list)
for l in LINKS: a, b = l.split('-'); NEAR[a].append(b); NEAR[b].append(a)
Z = json.loads((HERE / 'zones.json').read_text()); HUB = {}
for k in TOWN: r = WEB['r'][k]; HUB[k] = next(p for p in r['p'] if p[0] == r['hub'])
CEN = {k: HUB[k][3:5] for k in TOWN} | {k: z['center'] for k, z in Z.items() if k not in TOWN}
def bearing(a, b): (x0, y0), (x1, y1) = CEN[a], CEN[b]; return math.atan2((x1 - x0) * math.cos(math.radians(y0)), -(y1 - y0))   # x east, z south
def ways_out(k, roads, half):
    """one light per neighbour, where a main road leaves the map in about its direction"""
    P = [(x, z) for g in roads for d in np.arange(0, g.length, 8) for x, z in [g.interpolate(d).coords[0]] if .74 * half < max(abs(x), abs(z)) < .93 * half]; got = []
    diff = lambda p, n: abs((math.atan2(p[0], p[1]) - bearing(k, n) + math.pi) % (2 * math.pi) - math.pi)
    old = [e['at'] for e in Z.get(k, {}).get('game', {}).get('exits', []) if e['to'] not in TOWN]
    for n in sorted(NEAR[k], key=lambda n: min([diff(p, n) for p in P] or [9])):
        Q = [p for p in P if all(math.dist(p, q) > 70 for q in [g[1] for g in got] + old)]
        if not Q: print('  no way out from', k, 'to', n); continue
        got.append((n, min(Q, key=lambda p: diff(p, n) + .0004 * (half - max(abs(p[0]), abs(p[1]))))))
    return [dict(to=n, at=[round(p[0]), round(p[1])], hi=TOWN[n][0] if n in TOWN else dict(station='रायपुर स्टेशन', telibandha='रायपुर, तेलीबांधा', vip='रायपुर, वीआईपी रोड', durg='दुर्ग', dstation='दुर्ग रेलवे स्टेशन')[n]) for n, p in got]
def town(i, k):
    hi, en, div = TOWN[k]; hub = HUB[k]; lon, lat = hub[3:5]
    def scale(lon, lat): kx = 111320 * math.cos(math.radians(lat)); return lambda w: shapely.transform(shapely.from_wkb(w), lambda a: np.c_[(a[:, 0] - lon) * kx, -(a[:, 1] - lat) * 110700])
    T = {t: pq.read_table(SRC / k / f'{t}.parquet').to_pylist() for t in ('segment', 'building', 'water', 'place', 'infrastructure')}; loc = scale(lon, lat)
    arms = collections.defaultdict(list)
    for s in T['segment']:
        if s['subtype'] != 'road' or s['class'] not in RANK: continue
        g = loc(s['geometry'])
        for c in s['connectors']: p = g.interpolate(c['at'], normalized=True); arms[c['connector_id']].append((p, RANK[s['class']], 1 if 0 < c['at'] < 1 else 0))
    for reach, rank in ((210, 3), (420, 3), (300, 1)):
      best = None
      for c, a in arms.items():
        n = sum(1 + t for _, _, t in a); p = a[0][0]; d = math.hypot(p.x, p.y); v = sum(r * (1 + t) for _, r, t in a) - d / 10 if n > 2 and d < reach and max(r for _, r, _ in a) >= rank else -99
        if best is None or v > best[0]: best = (v, p, n)
      if best[0] > -90: break
    _, p, n = best; kx = 111320 * math.cos(math.radians(lat)); lon, lat = round(lon + p.x / kx, 6), round(lat - p.y / 110700, 6); loc = scale(lon, lat); CEN[k] = [lon, lat]; R = box(-HALF, -HALF, HALF, HALF)
    seg = [(loc(s['geometry']), s['class']) for s in T['segment'] if s['subtype'] == 'road']; cls = collections.Counter(); [cls.update({c: g.intersection(R).length}) for g, c in seg]
    wid = {c: w for c, w in WID.items() if c.split('_')[0] in cls}
    if sum(cls[c] for c in ('trunk', 'primary', 'secondary', 'tertiary')) < 900: wid['unclassified'] = 6.6
    main = [l for g, c in seg if c in wid for l in getattr(g.intersection(R), 'geoms', [g.intersection(R)]) if l.geom_type == 'LineString' and l.length > 5]
    house = [loc(b['geometry']) for b in T['building']]; house = [h for h in house if h.intersects(R)]; ht = STRtree(house); road = unary_union([g.buffer(wid.get(c, 3.6) / 2) for g, c in seg if c not in ('footway', 'path', 'steps', 'cycleway')]); shapely.prepare(road)
    far = lambda q: min([house[j].distance(q) for j in ht.query(q.buffer(20))] or [20])
    name = lambda t: t.split(' (')[0].split(',')[0].strip()
    # places the web game knows here
    pl = []; seen = []
    for id_, phi, pen, x, y in WEB['r'][k]['p']:
        X, Y = (x - lon) * kx, -(y - lat) * 110700
        if max(abs(X), abs(Y)) < HALF - 15 and all(math.dist((X, Y), q) > 25 for q in seen) and 'made up' not in pen: seen.append((X, Y)); pl.append(dict(n=name(pen), hi=name(phi), x=round(X), z=round(Y)))
    hubname = (name(hub[1]), name(hub[2]))
    if hubname[0] in (hi, hi + ' बस स्टैंड') and 'बस' not in hub[1]: hubname = (hi + ' चौक', en + ' Chowk')
    if math.hypot(best[1].x, best[1].y) > 90: hubname = (hi + ' मुख्य चौक', en + ' Main Chowk')   # the crossing is not the chowk of that name
    if not any(p['hi'] == hubname[0] for p in pl): pl.insert(0, dict(n=hubname[1], hi=hubname[0], x=0, z=0))
    # temples the map names, on a plot that is large enough and off the road
    tem = []
    for q in T['place'] + [b for b in T['building'] if (b.get('class') or '') == 'temple']:
        nm = ((q.get('names') or {}).get('primary') or '').lower()
        if q.get('class') != 'temple' and (not any(w in nm for w in ('mandir', 'temple', 'मंदिर', 'मन्दिर')) or any(w in nm for w in ('road', 'store', 'shop', 'chowk', 'near', 'jain', 'school', 'center', 'centre', 'hotel')) or (q.get('confidence') or 1) < .3): continue
        P = loc(q['geometry']).centroid
        if max(abs(P.x), abs(P.y)) > HALF - 25 or any(math.dist((P.x, P.y), t) < 45 for t in tem) or math.hypot(P.x, P.y) < 18: continue
        near = [house[j] for j in ht.query(P.buffer(9)) if house[j].distance(P) < 9]
        if not near: continue
        h = min(near, key=lambda h: h.distance(P))
        if 25 < h.area < 900 and h.difference(road.buffer(2.4)).area > .8 * h.area: tem.append((round(P.x), round(P.y)))
    tem = sorted(tem, key=lambda t: math.hypot(*t))[:6]; tank = []
    for q in T['infrastructure']:
        if q['class'] == 'water_tower':
            P = loc(q['geometry']).centroid; near = [house[j] for j in ht.query(P.buffer(10)) if house[j].distance(P) < 10]
            if near and max(abs(P.x), abs(P.y)) < HALF - 20 and 40 < min(near, key=lambda h: h.distance(P)).area < 700: tank.append([round(P.x), round(P.y)])
    # steps on the emptiest stretch of each pond's bank
    gh = []
    for w in T['water']:
        g = loc(w['geometry'])
        for q in getattr(g, 'geoms', [g]):
            if q.geom_type != 'Polygon' or not 900 < q.area < 4e5 or (w.get('class') or '') in ('river', 'canal', 'stream'): continue
            e = q.exterior; c = [(min(far(p), 12) - road.distance(p) * .05, p) for s in np.arange(0, e.length, 9) for p in [e.interpolate(s)] if max(abs(p.x), abs(p.y)) < HALF - 30 and far(p) > 8 and 9 < road.distance(p) < 90]
            if c: p = max(c, key=lambda c: c[0])[1]; gh.append([round(p.x), round(p.y), 14])
    # four vehicles in a row on the left verge of a main road near the chowk, and a free view along a road for the menu
    spots = []
    for gap in (2.0, 1.2, .6):
     if spots: break
     for g in main:
        for s in np.arange(4, g.length - 4, 2.5):
            a, b = g.interpolate(s - 1), g.interpolate(s + 1); t = np.array([b.x - a.x, b.y - a.y]); t /= np.linalg.norm(t); p = np.array(g.interpolate(s).coords[0]); d = np.linalg.norm(p)
            if not 14 < d < 190: continue
            for f in (1, -1):
                h = t * f; left = np.array([h[1], -h[0]]); o = [p + left * 6.0 + h * 3.6 * j for j in (1.5, .5, -.5, -1.5)]
                if all(far(Point(q)) > gap and road.distance(Point(q)) > .5 for q in o) and all(far(Point(o[0] + h * u - left * v)) > 1.9 for u, v in ((3, 0), (5, 1), (8, 3.5))): spots.append((d + (0 if h @ -p > 0 else 25), o, math.atan2(h[0], h[1]), p))
    if not spots: raise SystemExit(f'{k}: no room for the vehicles')
    _, o, yaw, p = min(spots, key=lambda s: s[0]); st = o[3] - np.array([math.sin(yaw), math.cos(yaw)]) * 4.5
    view = None
    for a in np.arange(0, 2 * math.pi, .08):
        for r in (30, 24, 38):
            v = min(far(Point(math.sin(a + b) * r, math.cos(a + b) * r)) for b in (-.25, -.12, 0, .12, .25)); v = min(v, 7) + min(3, min(far(Point(math.sin(a) * u, math.cos(a) * u)) for u in (8, 16))) + (1 if r == 30 else 0)
            if view is None or v > view[0]: view = (v, a, r)
    zn = dict(name=f'{hubname[1]}, {en}' if en not in hubname[1] else hubname[1], hi=f'{hubname[0]}, {hi}' if hi not in hubname[0] else hubname[0], district=1, center=[lon, lat], half=HALF, map_px=3072, seed=200 + i * 13, sheet=f'div{div}', widths=wid, walls=.45, green=1.6 if div > 2 else 1.15, low=.45 if div > 2 else .2, major=[], places=pl[:14],
      game=dict(rides=[[round(float(q[0]), 1), round(float(q[1]), 1), round(yaw, 2)] for q in o], start=[round(float(st[0]), 1), round(float(st[1]), 1), round(yaw, 2), round(yaw + math.pi, 2)], focus=[0, 0], orbit=[view[2], view[2], 0, 8.5, 3.0, round(float(view[1]), 2), .22], town=hi, about=f'{hi} का मुख्य चौक' if hubname[0] != hi + ' चौक' else 'शहर का मुख्य चौक', signs=f'signs_div{div}', exits=[]))
    if tem: zn['temples'] = [list(t) for t in tem]
    if tank: zn['tanks'] = tank
    if gh: zn['ghats'] = sorted(gh, key=lambda g: math.hypot(*g[:2]))[:3]
    print(f"{k:13s} shift {math.hypot(best[1].x, best[1].y):4.0f} arms {n} main {sum(l.length for l in main):5.0f} m houses {len(house):4d} ({sum(1 for h in house if h.area > 20)}) places {len(pl)} temples {len(tem)} ghats {len(gh)} {dict((c, round(v)) for c, v in cls.items() if c in wid)}")
    return zn, main
MAIN = {}
BYHAND = {'bilaspur'}                                                              # made by hand later; the entry in zones.json stays, also its ways out
for i, k in enumerate(TOWN):
    if k not in BYHAND: Z[k], MAIN[k] = town(i, k)
    else: CEN[k] = Z[k]['center']
for k in MAIN: Z[k]['game']['exits'] = ways_out(k, MAIN[k], HALF)
for k in NEAR:
    if k in TOWN: continue
    zj = json.loads((HERE.parent / f'game/data/{k}/zone.json').read_text()); rd = [LineString(np.reshape(e['p'], (-1, 2))) for e in zj['edges'] if e['w'] >= 6.5 and not e['ring']]; g = Z[k]['game']; g['exits'] = [e for e in g['exits'] if e['to'] not in TOWN] + ways_out(k, rd, Z[k]['half'])
    zj['game'] = g; (HERE.parent / f'game/data/{k}/zone.json').write_text(json.dumps(zj, separators=(',', ':'), ensure_ascii=False))
# the boards of each division: chowk names first, then the town names for the buses
S = json.loads((HERE / 'signs.json').read_text()); CO = ['#123a7a', '#7a1f2b', '#1f5b3a', '#0f6b66', '#5a2f1b', '#16407f', '#6b0f2a', '#234f2a']
for d in range(5):
    ks = [k for k in TOWN if TOWN[k][2] == d]; S['zones'][f'div{d}'] = [dict(en=Z[k]['name'], hi=Z[k]['hi'].split(',')[0], zone=k, at=[0, 0], bg=CO[i % 8], fg='#ffffff', board=1) for i, k in enumerate(ks)] + [dict(en=TOWN[k][1], hi=TOWN[k][0], bg='#f2c230', fg='#1a1a1a', town=1) for k in ks]
(HERE / 'signs.json').write_text(json.dumps(S, indent=0, ensure_ascii=False)); (HERE / 'zones.json').write_text(json.dumps(Z, indent=1, ensure_ascii=False))
P = [dict(z=k, hi=dict(ddnagar='गोल चौक, डीडी नगर', jaistambh='जयस्तंभ चौक', ghadi='घड़ी चौक', telibandha='तेलीबांधा तालाब', vip='राम मंदिर, वीआईपी रोड', mana='रायपुर हवाई अड्डा, माना', parsada='क्रिकेट स्टेडियम, नवा रायपुर', budhatalab='बूढ़ा तालाब', station='रेलवे स्टेशन', mahadev='महादेव घाट', bhilai='ग्लोब चौक, भिलाई', civic='जयंती स्टेडियम, भिलाई', maitri='मैत्री बाग, भिलाई', supela='सुपेला चौक, भिलाई', nandini='भिलाई हवाई अड्डा, नंदिनी', powerhouse='पावर हाउस, भिलाई', ispat='मेन गेट, भिलाई', durg='दुर्ग बस स्टैंड', dstation='रेलवे स्टेशन, दुर्ग', shivnath='शिवनाथ नदी, दुर्ग')[k], town='रायपुर' if k not in ('bhilai', 'civic', 'supela', 'maitri', 'nandini', 'powerhouse', 'ispat', 'durg', 'dstation', 'shivnath') else '', div=0 if k not in ('bhilai', 'civic', 'supela', 'maitri', 'nandini', 'powerhouse', 'ispat', 'durg', 'dstation', 'shivnath') else 1, hand=1) for k in ('ddnagar', 'jaistambh', 'ghadi', 'telibandha', 'vip', 'mana', 'parsada', 'budhatalab', 'station', 'mahadev', 'bhilai', 'civic', 'supela', 'maitri', 'nandini', 'powerhouse', 'ispat', 'durg', 'dstation', 'shivnath')] + [dict(z=k, hi=Z[k]['hi'].split(',')[0], town=t[0], div=t[2], hand=int(k in BYHAND)) for k, t in TOWN.items()]
for q in P: q['at'] = [round(v, 3) for v in Z[q['z']]['center']]
(HERE.parent / 'game/data/places.json').write_text(json.dumps(P, ensure_ascii=False, separators=(',', ':')))
