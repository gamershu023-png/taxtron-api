"""Real shops along the main roads, about three to a kilometre, put into a map that build-map.py has made.
usage: python3 build-shops.py <folder with place.parquet> <map folder> <area id>
Names and spots are open business listings (Overture Maps places). A shop stands at its real place along the road; the
house it gets and the look of its sign are guesses. Roads without listed shops stay empty: nothing is made up."""
import sys, os, json, math, re, collections
import numpy as np, shapely, pyarrow.parquet as pq
from shapely import STRtree
from shapely.geometry import LineString, Point, box
from shapely.affinity import rotate, translate
SRC, OUT, ID = sys.argv[1:4]; M = json.load(open(f'{OUT}/map.json')); HX, HZ, CH, nx, nz = (M[k] for k in ('hx', 'hz', 'ch', 'nx', 'nz')); WIDE = 'rel' in M
GAP = 170; DENSE = {'bhilai': [(81.3035, 21.1795, 81.3130, 21.1950), (81.3515, 21.2090, 81.3640, 21.2225)]}  # HUDCO, ward 70, and Ramnagar (asked for by players): lon/lat boxes where shops on the lanes count too, 45 m apart
# GAP: metres between two shops: with both sides of a road and listings missing here and there that makes up to about three to a kilometre and side
TYPE = {}
for t, l in {'food': 'restaurant casual_eatery fast_food_restaurant food_and_drink cafe coffee_shop non_alcoholic_beverage_venue smoothie_juice_bar', 'sweet': 'food_and_beverage_store convenience_store', 'cloth': 'fashion_and_apparel_store', 'tech': 'electronics_store telecommunications_service', 'med': 'pharmacy_and_drug_store', 'home': 'hardware_home_and_garden_store', 'fuel': 'gas_station fueling_station', 'bank': 'bank_or_credit_union', 'book': 'books_music_and_video_store printing_service', 'auto': 'auto_dealer vehicle_dealer vehicle_parts_store automotive_service', 'shop': 'shopping department_store warehouse_club_store flowers_and_gifts_store toys_and_games_store sporting_goods_store specialty_store arts_crafts_and_hobby_store personal_care_and_beauty_store', 'stay': 'hotel lodging', 'show': 'movie_theater shopping_mall', 'farm': 'agricultural_service animal_and_pet_store'}.items():
    for c in l.split(): TYPE[c] = t
LIKE = {'food': .3, 'sweet': .3, 'cloth': .2, 'book': .3, 'med': .15, 'tech': .1, 'home': .1, 'shop': .1, 'show': .35, 'stay': .05, 'auto': 0, 'fuel': 0, 'farm': .05, 'bank': -.15}
NO = re.compile(r"\b(bar|wine|wines|liquor|daru|beer|whisky|pub|hookah|tobacco|gutk\w*|pan masala|cigar\w*|spa|massage|escort|call girls?|loan|loans|finance|casino|betting|satta|astro\w*|baba|adult|condom\w*|lingerie|atm|csp|kiosk|house|home|ghar|niwas|nivas|bhawan|residence|villa|apartment|flat|flats|hostel|pg|colony|plot|society|office|project|site|godown|demo|test|closed|permanently|union|party|bjp|congress|youth|gun|guns|arms|belvoid|chowk|road|raipur|bhilai|durg|india|chhattisgarh|cg|rajnandgaon|dongargarh|dongargaon|chhuriya|balod|gurur|gunderdehi|gundardehi|dalli ?rajhara|dallirajhara|dondi|lohara|arjunda|dhamtari|kurud|nagri|online|service point|digital seva|temporary|promocoupon|temptation|udaan|on the rocks|lounge|oyo|big bazaar|damnindia|coal factory|red signal|currency tower|musk official|by the pool|smfg|setu|toll|pathalogy|pathology|grih nirman|mandoli|bucket|knight|club|lasvegas|crackers|patakha|patanajli|my|photo|self|personal)\b", re.I)
BRAND = re.compile(r'\b(patanjali|domino|burger king|pizza hut|kfc|mcdonald|mrf|jk tyre|sintex|nuvoco|jockey|indian ?oil|hindustan petroleum|jio|reliance|bharat petroleum|hdfc|icici|axis|kotak|indusind|idbi|tata|maruti|nexa|kia|hyundai|honda|tvs|bajaj|hero|croma|raymond|gulf|mobil|castrol|yokohama|godrej|livguard|hp world)\b', re.I)
TAIL = re.compile(r"\s*(?:[,|\-–(:/@&.]|\b(?:in|near|at|opp|opposite|raipur|bhilai|durg|rajnandgaon|dongargarh|dongargaon|chhuriya|balod|gurur|gunderdehi|gundardehi|dalli ?rajhara|dallirajhara|dondi|lohara|arjunda|dhamtari|kurud|nagri|magarlod|baloda ?ba[zj]aa?r|bhatapara|simga|palari|kasdol|bemetara|bemetra|berla|nawagarh|saja|mungeli|lormi|pathariya|bilaspur|kota|bilha|masturi|naya raipur|nava raipur|chhattisgarh|c\.?g\.?|india|best|since)\b).*$", re.I)
u8 = lambda f: np.frombuffer(open(f, 'rb').read(), 'u1')
def roads():
    b = open(f'{OUT}/roads.bin', 'rb').read(); nn, ne, npt, nh = np.frombuffer(b, '<u4', 4); o = 16
    def r(t, n):
        nonlocal o; a = np.frombuffer(b, t, n, o); o += a.nbytes; return a
    X, Z, A, _, _ = r('<i4', nn), r('<i4', nn), r('<u2', ne), r('<u2', ne), r('<u2', ne); px, pz = r('<i2', npt), r('<i2', npt); fl, w, n = r('u1', ne), r('u1', ne), r('u1', ne); i = 0; out = []
    for e in range(ne):
        c = int(n[e]); x = (np.cumsum(px[i:i+c].astype(int))+X[A[e]])/5; z = (np.cumsum(pz[i:i+c].astype(int))+Z[A[e]])/5; i += c
        out.append((LineString(np.column_stack([x, z])), int(fl[e] & 7), int(fl[e] >> 4 & 1), w[e]))
    return out
def houses():
    b = u8(f'{OUT}/buildings.bin'); n = int(np.frombuffer(b[:4].tobytes(), '<u4')[0]); o = 4; cnt = np.frombuffer(b[o:o+2*nx*nz].tobytes(), '<u2'); o += 2*nx*nz; c = [b[o+i*n:o+i*n+n].astype(float) for i in range(8)]
    x, z = c[0]+256*c[1], c[2]+256*c[3]
    if WIDE: k = np.repeat(np.arange(nx*nz), cnt); x, z = x/256+(k % nx)*CH-HX, z/256+(k//nx)*CH-HZ
    else: x, z = x/65535*2*HX-HX, z/65535*2*HZ-HZ
    return np.column_stack([x, z, c[4]/4, c[5]/4, c[6]/256*math.pi])
R = roads(); H = houses(); LIM = 3 if WIDE or ID in ('naya', 'nandgaon', 'dhamtari', 'mungeli') else 2
main = [r for r in R if r[1] <= LIM and not r[2]]; mt = STRtree([r[0] for r in main]); allr = STRtree([r[0] for r in R])
hs = [translate(rotate(box(-w/2, -d/2, w/2, d/2), a, origin=(0, 0), use_radians=True), x, z) for x, z, w, d, a in H]; ht = STRtree(hs)
at = lambda lon, lat: ((lon-M['lon0'])*M['kx'], -(lat-M['lat0'])*M['kz'])
PERSON = re.compile(r"^(shri |smt |mr |mrs |dr )?[a-z]+ (kumar |lal |singh |prasad |ram )?(sahu|verma|sharma|yadav|dewangan|patel|singh|sinha|nishad|gupta|agrawal|agarwal|jain|tiwari|mishra|dubey|pandey|kumar|sen|soni|das|khan|dhruw|dhruv|chandrakar|banjare|markam|netam|thakur|joshi|devi|bai)$", re.I)
def tidy(n):
    n = re.sub(r'\s+', ' ', re.sub(r'[™®"“”*_#]|\(.*?\)|\[.*?\]', ' ', n)).strip()
    if re.search(r'\d{4}|www|http|\.com|\.in\b', n, re.I): return None
    if NO.search(n): 
        n = TAIL.sub('', n).strip()
        if NO.search(n): return None
    elif len(n) > 24: n = TAIL.sub('', n).strip()
    if not 4 <= len(n) <= 26 or not re.fullmatch(r"[A-Za-z0-9 &'.\-+\u0900-\u097f]+", n) or PERSON.match(n) or len(re.findall(r'[A-Za-z\u0900-\u097f]', n)) < 4: return None
    if n.isupper() or n.islower(): n = ' '.join(w if len(w) < 4 and w.isupper() and not re.search('[AEIOU]', w) else w.capitalize() for w in n.split())
    if len(n.split()) == 1 and n.lower() in ('shop', 'store', 'mobile', 'hotel', 'restaurant', 'medical', 'petrol', 'pump', 'cafe', 'bank', 'dhaba', 'kirana', 'jewellers', 'electronics', 'fancy', 'general'): return None
    if n.lower() in ('state bank of', 'canara', 'sonpairi', 'oneoone.rjn', 'ababa'): return None
    return n
cand = []; lon = [M['lon0']+s*HX/M['kx'] for s in (-1, 1)]; lat = [M['lat0']+s*HZ/M['kz'] for s in (-1, 1)]
for r in pq.read_table(f'{SRC}/place.parquet').to_pylist():
    t = TYPE.get(r['basic_category']); b = r['bbox']
    if not t or not (lon[0] < b['xmin'] < lon[1] and lat[0] < b['ymin'] < lat[1]) or r['confidence'] < .3: continue
    n = tidy((r['names'] or {}).get('primary') or '')
    if n: x, z = at(b['xmin'], b['ymin']); cand.append([r['confidence']+LIKE[t]-(.3 if BRAND.search(n) else 0), n, x, z, t])
# Schools, hospitals, police stations and places of worship: [words the name must have, metres between two of a kind]
PRAY = ('temple', 'gurud', 'church', 'masjid')
PUB = {'school': (r'school|vidyalaya|vidya mandir|college|university|convent', 520), 'hosp': (r'hospital|nursing home|health cent|medical college', 520), 'police': (r'police|thana|kotwali', 700), 'gurud': (r'gurudwara|gurdwara', 300), 'masjid': (r'masjid|mosque', 420), 'church': (r'church|cathedral', 420), 'temple': (r'mandir|temple|मंदिर|dham\b', 480)}
KINDS = {'school': 'place_of_learning high_school elementary_school college_university middle_school', 'hosp': 'hospital', 'police': 'police_station', 'temple': 'hindu_place_of_worship christian_place_of_worship', 'church': 'christian_place_of_worship', 'gurud': 'place_of_worship hindu_place_of_worship', 'masjid': 'muslim_place_of_worship'}
NOPE = re.compile(r"\bdr\b|doctor|narayana (health|hospitals)|specialist|surgeon|dental|clinic|blood bank|coaching|classes|computer|play ?school|driving|academy|society|parishad|hostel|office|cell\b|training|control room|branch|driver|property|jewel|motor|ground|chowk|road|\||old age|pet |veterinary|animal|sir\b|closed|test|department|alumni|student|journal|main gate", re.I)
def neat(n):
    n = re.sub(r'\s+', ' ', re.sub(r'\(.*?\)|["“”*]', ' ', n)).strip(' .'); n = re.sub(r'^Police Station ?[-:, ]+ ?(.+)$', r'\1 Police Station', n, flags=re.I); n = re.sub(r'\bGovernment\b', 'Govt', n, flags=re.I); n = re.sub(r'\b(Senior|Higher) Secondary\b', 'HS', n, flags=re.I); n = re.sub(r'\bMultispecial\w+ ', '', n, flags=re.I)
    if NOPE.search(n) or re.search(r'\d{3}|www', n): return None
    n = re.split(r'\s*[,|/:]|\s+[-–]\s+| in | at | near ', n)[0].strip(); n = re.sub(r'\s+(raipur|bhilai|durg|rajnandgaon|dongargarh|dongargaon|chhuriya|balod|gurur|gunderdehi|gundardehi|dalli ?rajhara|dallirajhara|dondi|lohara|arjunda|dhamtari|kurud|nagri|magarlod|baloda ?ba[zj]aa?r|bhatapara|simga|palari|kasdol|bemetara|bemetra|berla|nawagarh|saja|mungeli|lormi|pathariya|bilaspur|kota|bilha|masturi|naya|chhattisgarh|c\.?g\.?)$', '', n, flags=re.I)
    if n.isupper() or n.islower(): n = ' '.join(w if len(w) < 4 and w.isupper() else w.capitalize() for w in n.split())
    return n if 6 <= len(n) <= 32 and re.fullmatch(r"[A-Za-z0-9 &'.\-\u0900-\u097f]+", n) and len(n.split()) > 1 else None
def public():
    out = []
    for r in pq.read_table(f'{SRC}/place.parquet').to_pylist():
        b = r['bbox']; c = r['basic_category']; nm = (r['names'] or {}).get('primary') or ''
        if not (lon[0] < b['xmin'] < lon[1] and lat[0] < b['ymin'] < lat[1]) or r['confidence'] < .4: continue
        for t in ('gurud', 'masjid', 'church', 'temple', 'police', 'hosp', 'school'):
            if c in KINDS[t].split() and re.search(PUB[t][0], nm, re.I):
                n = neat(nm)
                if n and re.search(PUB[t][0], n, re.I): x, z = at(b['xmin'], b['ymin']); out.append([r['confidence'], n, x, z, t])
                break
    return sorted(out, key=lambda c: (c[4] not in ('gurud', 'masjid', 'church', 'police'), -c[0], c[1]))
cand.sort(key=lambda c: (-c[0], c[1])); got = []; chain = collections.Counter(); used = set(); cell = collections.defaultdict(list); spots = []
key = lambda n: ' '.join(re.sub(r'[^a-z ]', '', n.lower()).split()[:2]) or n
def place(items, main, mt, GAP, pub):
    for sc, n, x, z, t in items:
        p = Point(x, z); i = min(mt.query(p, 'dwithin', 60 if t in PUB else 48), key=lambda i: main[i][0].distance(p)-main[i][3]/20, default=None) if len(mt.query(p, 'dwithin', 60 if t in PUB else 48)) else None
        if i is None: continue
        l, k, _, w = main[i]; q = l.interpolate(l.project(p)); c = (int(q.x//GAP), int(q.y//GAP))
        if t in PUB:
            if any(math.hypot(q.x-a, q.y-b) < (PUB[t][1] *pub if k == t else PUB[t][1]*.35*pub if k in PUB else 55) for a, b, k in spots): continue
        elif any(math.hypot(q.x-a, q.y-b) < GAP for u in (-1, 0, 1) for v in (-1, 0, 1) for a, b in cell[c[0]+u, c[1]+v]): continue
        if chain[key(n)] >= (9 if t in PUB else 3 if t in ('fuel', 'bank') else 2): continue
        best = None
        for h in [] if t in PRAY else ht.query(p, 'dwithin', 24):
            if h in used: continue
            X, Z, W, D, a = H[h]; ca, sa = math.cos(a), math.sin(a)
            for nx_, nz_, half, L in ((ca, sa, W/2, D), (-ca, -sa, W/2, D), (-sa, ca, D/2, W), (sa, -ca, D/2, W)):
                fx, fz = X+nx_*half, Z+nz_*half; f = Point(fx, fz); j = l.interpolate(l.project(f)); d = f.distance(j)
                if d < 1 or L < 3.2: continue
                face = ((j.x-fx)*nx_+(j.y-fz)*nz_)/d
                if face < .72 or d > 38: continue
                ray = LineString([(fx+nx_*.4, fz+nz_*.4), (j.x, j.y)])
                if len(ht.query(ray, 'intersects')): continue
                s = p.distance(hs[h])+d*.35-min(L, 8)*.6-(1.5 if W*D > 60 else 0)
                if best is None or s < best[0]: best = (s, h, fx, fz, math.atan2(nx_, nz_), L)
        if best: used.add(best[1]); o = [n, round(best[2], 1), round(best[3], 1), round(best[4], 2), round(min(best[5], 40), 1), t]
        else: # no house there on our map: a name board beside the road
            d = q.distance(p) or 1; sx, sz = (x-q.x)/d, (z-q.y)/d; r = w/20+3.4; bx, bz = q.x+sx*r, q.y+sz*r
            if d < 2 or any(R[m][0].distance(Point(bx, bz)) < R[m][3]/20+1 for m in allr.query(Point(bx, bz), 'dwithin', 12)) or len(ht.query(Point(bx, bz), 'dwithin', 1.6)): continue
            o = [n, round(bx, 1), round(bz, 1), round(math.atan2(-sx, -sz), 2), 0, t]
        chain[key(n)] += 1; spots.append((q.x, q.y, t)); got.append(o)
        if t not in PUB: cell[c].append((q.x, q.y))
cand += public(); place(cand, main, mt, GAP, 1)
for a, b, c, d in DENSE.get(ID, []):
    (x0, z1), (x1, z0) = at(a, b), at(c, d); lanes = [r for r in R if not r[2]]; have = {o[0] for o in got}; cell.clear()
    for q in spots: cell[int(q[0]//45), int(q[1]//45)].append(q[:2])
    n = len(got); place([c for c in cand if x0 < c[2] < x1 and z0 < c[3] < z1 and c[1] not in have], lanes, STRtree([r[0] for r in lanes]), 45, .3); print('dense', [o[0] for o in got[n:]])
km = sum(r[0].length for r in main)/1000; M['shops'] = sorted(got, key=lambda o: (o[1]//CH, o[2])); json.dump(M, open(f'{OUT}/map.json', 'w'), separators=(',', ':'), ensure_ascii=False)
near = sum(1 for o in got if o[4]); print(ID, 'shops', len(got), 'on houses', near, 'main road km', round(km), collections.Counter(o[5] for o in got))
