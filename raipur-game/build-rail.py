"""Puts the through railway lines and the real stations into every area's map.json (`lines`), for the trains you can ride.
usage: python3 build-rail.py <folder with *.parquet> <data folder>
The tracks and the stations are those of OpenStreetMap by way of Overture (segment: rail; infrastructure: railway_station, railway_halt).
A route is the shortest way over joined tracks, without sharp turns, past its stations. Where the line is double, the
second track is used for the other direction. Each map gets the part of the route that lies on it."""
import sys, json, math, heapq, collections, os
import numpy as np, shapely, shapely.ops, pyarrow.parquet as pq
from shapely.geometry import LineString, Point, Polygon, box
SRC, DATA = sys.argv[1:3]; AREAS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'areas.json')))
# id: English, Hindi, lon, lat. The map data has the point; the Hindi spelling is the usual one.
ST = {
 'rjn': ('Rajnandgaon', 'राजनांदगांव', 81.038, 21.1015), 'pmks': ('Parmalkasa', 'परमालकसा', 81.0994, 21.1407), 'mup': ('Murhipar', 'मुड़ीपार', 81.149, 21.1832),
 'btl': ('Bortalao', 'बोरतलाव', 80.6261, 21.2181), 'pjb': ('Paniajob', 'पनियाजोब', 80.6941, 21.1838), 'dgg': ('Dongargarh', 'डोंगरगढ़', 80.7612, 21.1852), 'jkn': ('Jatkanhar', 'जटकनहार', 80.8218, 21.1792), 'mua': ('Musra', 'मुसरा', 80.8784, 21.154), 'bkl': ('Bakal', 'बाकल', 80.9421, 21.1241),
 'rsm': ('Rasmara', 'रसमड़ा', 81.2184, 21.2048), 'durg': ('Durg Junction', 'दुर्ग जंक्शन', 81.2916, 21.2001), 'bqr': ('Bhilai Nagar', 'भिलाई नगर', 81.3352, 21.2012),
 'bph': ('Bhilai Power House', 'भिलाई पावर हाउस', 81.3758, 21.2082), 'bia': ('Bhilai', 'भिलाई', 81.4211, 21.2029), 'dbec': ('Devbaloda Charoda', 'देवबलोदा चरोदा', 81.4547, 21.216),
 'kmi': ('Kumhari', 'कुम्हारी', 81.5165, 21.244), 'srna': ('Sarona', 'सरोना', 81.5739, 21.2532), 'srwn': ('Saraswati Nagar', 'सरस्वती नगर', 81.6042, 21.2522), 'r': ('Raipur Junction', 'रायपुर जंक्शन', 81.6303, 21.2578),
 'wrs': ('WRS Colony', 'डब्ल्यूआरएस कॉलोनी', 81.6394, 21.2783), 'urk': ('Urkura', 'उरकुरा', 81.6509, 21.2973), 'mdh': ('Mandhar', 'मांढर', 81.7047, 21.3376), 'sli': ('Silyari', 'सिलयारी', 81.7554, 21.4261),
 'bknt': ('Baikunth', 'बैकुंठ', 81.7801, 21.4978), 'tld': ('Tilda Neora', 'तिल्दा नेवरा', 81.7949, 21.5507), 'mndh': ('Mandir Hasaud', 'मंदिर हसौद', 81.7738, 21.226), 'nrp': ('Naya Raipur', 'नवा रायपुर', 81.8009, 21.2179),
 'kdri': ('Kendri', 'केंद्री', 81.7411, 21.1021), 'abm': ('Abhanpur Junction', 'अभनपुर जंक्शन', 81.7455, 21.052), 'mcq': ('Manikchowree', 'मानिकचौरी', 81.7836, 21.005), 'rim': ('Rajim', 'राजिम', 81.8683, 20.9699),
 'lae': ('Lakholi', 'लखोली', 81.8886, 21.2015), 'anmd': ('Arang Mahanadi', 'आरंग महानदी', 81.9555, 21.1896), 'mxa': ('Marauda', 'मरोदा', 81.3596, 21.1594), 'rsd': ('Risama', 'रिसामा', 81.3249, 21.0589), 'cht': ('Chataud', 'चटौद', 81.7317, 20.9906), 'sry': ('Sirri', 'सिर्री', 81.7226, 20.9496), 'krx': ('Kurud', 'कुरूद', 81.7006, 20.8497),
 'hn': ('Hathbandh', 'हथबंध', 81.8458, 21.6314), 'byt': ('Bhatapara', 'भाटापारा', 81.9458, 21.7321), 'npi': ('Nipania', 'निपनिया', 82.0447, 21.8262), 'dgs': ('Dagori', 'दगोरी', 82.0693, 21.9058), 'byl': ('Bilha', 'बिल्हा', 82.0767, 21.9611),
 'chbt': ('Chakarbhatha', 'चकरभाठा', 82.1114, 22.0027), 'dph': ('Dadhapara', 'दाधापारा', 82.1233, 22.028), 'bsp': ('Bilaspur Junction', 'बिलासपुर जंक्शन', 82.1708, 22.0561), 'usl': ('Uslapur', 'उसलापुर', 82.1124, 22.1023), 'gtk': ('Ghutku', 'घुटकू', 82.086, 22.1665), 'klt': ('Kalmitar', 'कलमीटार', 82.0577, 22.2348), 'kgb': ('Kargi Road', 'करगी रोड', 82.0265, 22.2976), 'skd': ('Salka Road', 'सलका रोड', 82.0104, 22.3662),
 'blga': ('Belgahna', 'बेलगहना', 82.0324, 22.4312), 'tgd': ('Tenganmada', 'टेंगनमाड़ा', 81.9956, 22.5076), 'kgs': ('Khongsara', 'खोंगसरा', 81.9347, 22.5513), 'gto': ('Gatora', 'गतौरा', 82.2276, 22.0532), 'jrm': ('Jairamnagar', 'जयरामनगर', 82.2973, 22.0337),
 'gdz': ('Gundardehi', 'गुंडरदेही', 81.3028, 20.9488),
 'sksa': ('Sikosa', 'सिकोसा', 81.2861, 20.8687), 'ltb': ('Latabor', 'लाटाबोड़', 81.2686, 20.8021), 'bxa': ('Balod', 'बालोद', 81.2051, 20.7408), 'bbo': ('Bhainsbod', 'भैंसबोड़', 81.1263, 20.6903), 'ksk': ('Kusumkasa', 'कुसुमकसा', 81.0914, 20.6443), 'drz': ('Dalli Rajhara', 'दल्ली राजहरा', 81.0685, 20.5879), 'gdm': ('Gudum', 'गुदुम', 81.0854, 20.4381)}
ROUTES = [
 ('main', ['W', 'btl', 'pjb', 'dgg', 'jkn', 'mua', 'bkl', 'rjn', 'pmks', 'mup', 'rsm', 'durg', 'bqr', 'bph', 'bia', 'dbec', 'kmi', 'srna', 'srwn', 'r', 'wrs', 'urk', 'mdh', 'sli', 'bknt', 'tld', 'hn', 'byt', 'npi', 'dgs', 'byl', 'chbt', 'dph', 'bsp']),
 ('rajim', ['mndh', 'kdri', 'abm', 'mcq', 'rim']), # the map has no way round from Raipur without turning back: change at Mandir Hasaud
 ('kurud', ['mndh', 'kdri', 'abm', 'cht', 'sry', 'krx']), # broad gauge, passenger trains since 20 October 2026; Kurud to Dhamtari is still being rebuilt
 ('arang', ['r', 'mndh', 'nrp', 'lae', 'anmd', 'E']),
 ('dalli', ['durg', 'rsd', 'gdz', 'sksa', 'ltb', 'bxa', 'bbo', 'ksk', 'drz', 'gdm', 'S']), # passes Marauda by on the curve
 ('maroda', ['durg', 'mxa']),
 ('katni', ['bsp', 'usl', 'gtk', 'klt', 'kgb', 'skd', 'blga', 'K']), # the map has no road near Tenganmada and Khongsara: the ride ends at Belgahna,
 ('howrah', ['bsp', 'gto', 'jrm', 'H'])]
EDGE = {'W': lambda x, y: x < 80.58, 'N': lambda x, y: y > 21.62, 'E': lambda x, y: x > 81.97, 'S': lambda x, y: y < 20.40, 'K': lambda x, y: y > 22.6, 'H': lambda x, y: x > 82.42}
KX, KY = 111320*math.cos(math.radians(21.2)), 110700; m = lambda p: (p[0]*KX, p[1]*KY)
rows = [r for r in pq.read_table(f'{SRC}/segment.parquet', filters=[('subtype', '=', 'rail')]).to_pylist()]
pos, adj = {}, collections.defaultdict(list)
for r in rows:
    g = shapely.from_wkb(r['geometry']); c = np.array(g.coords); q = np.array([m(p) for p in c]); d = np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]; L = d[-1]
    slow = 1 if r['class'] == 'standard_gauge' else 1.15
    for v in r['connectors']: pos.setdefault(v['connector_id'], None)
    cs = sorted((v['at']*L, v['connector_id']) for v in r['connectors'])
    cs = [x for x, y in zip(cs, cs[1:]) for n in [max(1, math.ceil((y[0]-x[0])/150))] for x in [x]+[(x[0]+(y[0]-x[0])*k/n, f"{r['id']}{x[0]:.2f}+{k}") for k in range(1, n)]]+[cs[-1]] # long tracks get points between
    for (a, i), (b, j) in zip(cs, cs[1:]):
        if b-a < .05: b = a+.05
        k = [n for n in range(len(d)) if a+.02 < d[n] < b-.02]; at = lambda s: (np.interp(s, d, q[:, 0]), np.interp(s, d, q[:, 1])); p = [at(a)]+[tuple(q[n]) for n in k]+[at(b)]
        pos[i], pos[j] = p[0], p[-1]; e = (len(adj), r['id'], a); adj[i].append((j, p, (b-a)*slow, (r['id'], a))); adj[j].append((i, p[::-1], (b-a)*slow, (r['id'], a)))
unit = lambda a, b: ((b[0]-a[0])/(math.hypot(b[0]-a[0], b[1]-a[1]) or 1), (b[1]-a[1])/(math.hypot(b[0]-a[0], b[1]-a[1]) or 1))
def leg(src, goal, used):
    """Dijkstra over (node, direction of travel). src: {(node, heading): (cost, path)}."""
    H, best, back = [], {}, {}; n = 0
    for (v, h), c in src.items(): heapq.heappush(H, (c, n, v, h, None, None)); n += 1
    out = {}
    while H:
        c, _, v, h, f, e = heapq.heappop(H); key = (v, h and (round(h[0], 1), round(h[1], 1)))
        if key in best: continue
        best[key] = c; back[key] = (f, e)
        if goal(v): out[(v, h)] = (c, key)
        if out and c > min(x[0] for x in out.values())+6000: break
        for (w, p, l, ident) in adj[v]:
            a, b = unit(p[0], p[1]), unit(p[-2], p[-1])
            if h and h[0]*a[0]+h[1]*a[1] < .5: continue
            heapq.heappush(H, (c+l*(1.5 if ident in used else 1), n, w, b, key, (p, ident))); n += 1
    return out, back
def route(ids, used):
    goals = [(lambda s: (lambda v: math.hypot(pos[v][0]-m(ST[s][2:])[0], pos[v][1]-m(ST[s][2:])[1]) < 300))(s) if s in ST else (lambda s: (lambda v: EDGE[s](pos[v][0]/KX, pos[v][1]/KY)))(s) for s in ids]
    far = lambda v, s: 3*math.hypot(pos[v][0]-m(ST[s][2:])[0], pos[v][1]-m(ST[s][2:])[1]) if s in ST else 0
    src = {(v, None): far(v, ids[0]) for v in pos if pos[v] and goals[0](v)}; legs = []
    for i, g in enumerate(goals[1:]):
        out, back = leg(src, g, used)
        if not out: print('  no way', ids[i], '->', ids[i+1]); return None
        legs.append((out, back)); src = {k: v[0] for k, v in out.items()}
    # walk back from the cheapest end
    k = min(legs[-1][0].items(), key=lambda v: v[1][0]+far(v[0][0], ids[-1]))[1][1]; pts, idents = [], []
    for out, back in legs[::-1]:
        while True:
            f, e = back[k]
            if e is None: break
            pts.append(e[0]); idents.append(e[1]); k = f
    pts.reverse(); L = [pts[0][0]]
    for p in pts: L += p[1:]
    return L, set(idents)
X = lambda u, v: u[0]*v[1]-u[1]*v[0]
full = []
for name, ids in ROUTES:
    A = route(ids, set())
    if not A: continue
    B = route(ids, A[1]); a, b = LineString(A[0]).simplify(.4), LineString(B[0]).simplify(.4); same = len(A[1] & B[1])/len(A[1])
    s = [a.project(Point(m(ST[i][2:]))) for i in ids if i in ST]; off = [round(a.distance(Point(m(ST[i][2:])))) for i in ids if i in ST]
    # trains keep left: which of the two lies on the left of the way out
    side = [np.sign(X(np.subtract(a.interpolate(t+20).coords[0], a.interpolate(t).coords[0]), np.subtract(b.interpolate(b.project(a.interpolate(t))).coords[0], a.interpolate(t).coords[0]))) for t in np.arange(0, a.length-30, 200) if 2 < b.distance(a.interpolate(t)) < 60]
    if sum(side) > 0: a, b = b, a
    shared = a.intersection(b.buffer(.7)).length/a.length
    print(name, round(a.length/1000, 1), 'km', round(b.length/1000, 1), 'same track', round(shared, 2), 'off', dict(zip([i for i in ids if i in ST], off)))
    full.append((name, ids, a, b))
ll = lambda l: LineString([(x/KX, y/KY) for x, y in l.coords])
def outside(lon, lat, me):
    p = Point(lon, lat)
    for k, v in AREAS.items():
        if k != me and 'poly' not in v and box(*v['b']).contains(p): return k
    for k, v in AREAS.items():
        if k != me and 'poly' in v and (Polygon(v['poly']).contains(p) or any(box(*b).contains(p) for b in v.get('plus', []))): return k
    return ''
for me, A in AREAS.items():
    d = DATA if me == 'raipur' else f'{DATA}/{me}'; f = f'{d}/map.json'; M = json.load(open(f)); W, S, E, N = A['b']; lon0, lat0 = (W+E)/2, (S+N)/2; kx = 111320*math.cos(math.radians(lat0))
    if 'poly' in A: zone = shapely.union_all([Polygon(A['poly']).buffer(.006)]+[box(*b) for b in A.get('plus', [])]).difference(shapely.union_all([box(*v['b']).buffer(-.004, join_style='mitre') for k, v in AREAS.items() if 'poly' not in v]))
    else: zone = box(W-.0015, S-.0015, E+.0015, N+.0015)
    out = []
    for name, ids, a, b in full:
        parts = ll(a).intersection(zone); parts = [p for p in getattr(shapely.line_merge(parts) if parts.geom_type != 'LineString' else parts, 'geoms', [parts]) if p.length > .008]
        for p in parts:
            at = [(ll(a).project(Point(ST[i][2:]) ), i) for i in ids if i in ST and p.distance(Point(ST[i][2:])) < .0015 and (zone.contains(Point(ST[i][2:])) and not outside(*ST[i][2:], me) if 'poly' in A else box(W, S, E, N).contains(Point(ST[i][2:])))]
            if not at: print('   ', me, name, 'part without station', round(p.length*105), 'km'); continue
            t0, t1 = ll(a).project(Point(p.coords[0])), ll(a).project(Point(p.coords[-1]))
            if t0 > t1: p = p.reverse(); t0, t1 = t1, t0
            q = ll(b); u0, u1 = sorted([q.project(Point(p.coords[0])), q.project(Point(p.coords[-1]))]); q = shapely.ops.substring(q, u0, u1)
            ends = []
            for t, last in ((t0, t0 < 1e-6), (t1, t1 > ll(a).length-1e-6)):
                # the map of the next station on the line; a map that the line only cuts through is skipped
                on = sorted((ll(a).project(Point(ST[i][2:])), i) for i in ids if i in ST); beyond = [i for u, i in on if u < t][::-1] if t == t0 else [i for u, i in on if u > t]
                k = next((k for k in (outside(*ST[i][2:], me) for i in beyond)), ''); ends.append('' if last else k)
            I = lambda l: [int(round(v*5)) for x, z in l.coords for v in ((x-lon0)*kx, -(z-lat0)*110700)]
            two = LineString(q.coords).hausdorff_distance(p) < .01 and p.difference(q.buffer(1.2e-5)).length > .35*p.length
            out.append({'id': name, 'a': I(p), 'b': I(q) if two else None, 'ends': ends, 'st': [[i, ST[i][1], ST[i][0], round((ST[i][2]-lon0)*kx), round(-(ST[i][3]-lat0)*110700)] for _, i in sorted(at)]})
            print('   ', me, name, round(p.length*105, 1), 'km', 'double' if two else 'single', ends, [i for _, i in sorted(at)])
    M['lines'] = out; json.dump(M, open(f, 'w'), ensure_ascii=False, separators=(',', ':'))
