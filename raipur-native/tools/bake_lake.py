# Part of bake_map.py (read in its scope) for a place with a city lake: promenade, railing, egg lamps, stalls, jetty and boats, letters, gurudwara domes.
LK = Z['lake']; LR = random.Random(51); shore = max(polys(water), key=lambda p: p.area) if 'at' not in LK else min(polys(water, 2000), key=lambda p: p.distance(Point(LK['at'])))
ROAD = asphalt.buffer(2.1); PROM = shore.buffer(LK['width']).union(shore.buffer(26).intersection(unary_union([r['g'].buffer(r['w'] / 2 + 17) for r in ground if r['cls'] == 'primary']))).difference(shore.buffer(.15)).difference(ROAD).difference(SOLID.buffer(.5)); PROM = unary_union([p for p in polys(PROM.buffer(-.8).buffer(.8), 60)])
if 'statue' in Z: PROM = PROM.buffer(3.5).buffer(-3.5).difference(shore.buffer(.15)).difference(ROAD).difference(LAND_ISLAND)
kerb(PROM, .15, False, 4); print('promenade', round(PROM.area), 'm2, lake', round(shore.area))
if 'statue' in Z: STATUE(); GATE()
def rim(d): # the shore line d metres outside the water
    r = shore.buffer(d).simplify(.3).exterior; return r
def facing(r, s): # a point on the shore line, the direction along it, and the direction to the water
    a, b = r.interpolate(s - .6), r.interpolate((s + .6) % r.length); t = np.array([b.x - a.x, b.y - a.y]); t /= np.linalg.norm(t) or 1; p = np.array(r.interpolate(s).coords[0]); n = np.array([t[1], -t[0]]); return p, t, n if shore.distance(Point(p + n)) < shore.distance(Point(p)) or shore.contains(Point(p + n)) else -n
jet = [] # landing stages: openings in the railing
r = rim(.5)
for x, z in LK.get('jetties', []):
    p, t, n = facing(r, r.project(Point(x, z))); put('jetty', *(p - n * .1), .15, math.atan2(n[0], n[1])); jet.append(Point(p)); BLOCKS.append([*[round(float(v), 1) for v in p + n * 9.4], round(math.atan2(n[0], n[1]), 3), 2.4, .3, 1.5])
    for k in range(9):
        sd = -1 if k % 2 else 1; q = p + n * (2.0 + (k // 2) * 1.9) + t * sd * 2.4; put('boat_' + 'abc'[k % 3], *q, -.58, math.atan2(t[0] * sd, t[1] * sd) + LR.uniform(-.12, .12))
n_ = int(r.length // 3); st = r.length / n_
for k in range(n_):
    a, b = r.interpolate(k * st), r.interpolate((k + 1) * st % r.length); m_ = Point((a.x + b.x) / 2, (a.y + b.y) / 2)
    if any(m_.distance(j) < 2.3 for j in jet) or any(m_.distance(Point(q[:2])) < q[2] / 2 + 1.6 for q in Z.get('ghats', [])): continue
    L = math.dist(a.coords[0], b.coords[0]); put('prail', m_.x, m_.y, .13, math.atan2(-(b.y - a.y), b.x - a.x), (L / 3, 1, 1)); BLOCKS.append([round(m_.x, 1), round(m_.y, 1), round(math.atan2(-(b.y - a.y), b.x - a.x), 3), 3.1, .2, 1.2])
for k in range(LK.get('boats', 8)): # a few out on the water
    b_ = shore.buffer(-25).bounds
    for _ in range(40):
        q = Point(LR.uniform(b_[0], b_[2]), LR.uniform(b_[1], b_[3]))
        if shore.buffer(-14).contains(q) and q.distance(Point(LK['fountain'])) > 26: put('boat_' + 'abc'[k % 3], q.x, q.y, -.58, LR.uniform(0, 6)); break
if 'letters' in LK: # the big letters stand on the promenade and look at the road
    x, z = LK['letters']; r1 = rim(3.2); p, t, n = facing(r1, r1.project(Point(x, z))); yw = math.atan2(-n[0], -n[1]); put('letters', *p, .15, yw); bx = quadbox(p, t, 9.2, 1.3); claim(bx.buffer(1.2)); BLOCKS.append([*[round(float(v), 1) for v in p], round(yw, 3), 8.8, 1.2, 2.2])
FLAG = None
if 'flag' in LK:
    f = Point(LK['flag']); spot = PROM.buffer(-3) if PROM.buffer(-3).distance(f) < 25 else PROM.buffer(-1.5); f = shapely.shortest_line(f, spot).coords[-1]; claim(Point(f).buffer(3.4)); prism(gm, Point(f).buffer(2.6, 8), .1, .55, hx('e9e2d4'), 5); prism(gm, Point(f).buffer(1.7, 8), .5, 1.05, hx('c49379'), 5); BLOCKS.append([round(f[0], 1), round(f[1], 1), 0, 4.2, 4.2, 3]); FLAG = [round(f[0], 2), 1.0, round(f[1], 2)]
w_ = LK['width']
for d, step, off_, what in ((w_ - 1.3, 16, 3, 'lamp_egg'), (1.5, 13, 8, 'bench'), (w_ - .8, 8, 7, 'tree')):
    r = rim(d)
    for s in np.arange(off_, r.length - 2, step):
        p, t, n = facing(r, s); P_ = Point(p); yw = math.atan2(n[0], n[1])
        if 'statue' in Z and what != 'bench' and shore.distance(Point(p - n * 7)) < 5: # on the causeway: no trees, lamps along the railing
            if what == 'tree': continue
            p = p + n * (d - 1.1); P_ = Point(p)
        if not PROM.buffer(-.3).contains(P_) or not free(P_.buffer(1.7 if what == 'tree' else .5)): continue
        if what == 'tree': k = LR.choice(['tree_small', 'tree_gulmohar', 'palm', 'tree_neem', 'shrub']); put(k, *p, .1, LR.uniform(0, 6), LR.uniform(.6, .85) if k != 'palm' else .8)
        else: put(what, *p, .15, yw)
        claim(P_.buffer(.8))
SIDE = [LineString(l) for l in LK.get('market', [])]; ns = 0                       # the evening food street between promenade and road
for l in SIDE:
    for s in np.arange(1.5, l.length, 4.2):
        p0 = l.interpolate(s); r1 = rim(w_ - 2.6); p, t, n = facing(r1, r1.project(p0)); bx = quadbox(p, t, 2.9, 2.4)
        if PROM.buffer(.6).contains(bx) and free(bx):
            put('stall_' + 'abc'[ns % 3], *p, .15, math.atan2(n[0], n[1]) + LR.uniform(-.06, .06)); claim(bx); ns += 1; BLOCKS.append([*[round(float(v), 1) for v in p], round(math.atan2(n[0], n[1]), 3), 2.6, 1.8, 2])
            q = p + n * 2.3 + t * LR.uniform(-.5, .5)
            if PROM.contains(Point(q).buffer(.8)) and free(Point(q).buffer(.7)): put('table', *q, .15, LR.uniform(0, 6)); claim(Point(q).buffer(.9))
print('stalls', ns); claim(PROM)
for x, z in LK.get('gurudwara', []): # golden and white domes on the roof of the building at this spot
    h = min(houses, key=lambda h: h['g'].distance(Point(x, z))); c = h['g'].representative_point() if not h['g'].contains(h['g'].centroid) else h['g'].centroid; k = min(1.5, math.sqrt(h['g'].area) / 12); put('gdome', c.x, c.y, h['top'] - .5, 0, k)
    cx_ = None; rr_ = list(h['g'].minimum_rotated_rectangle.exterior.coords)[:4]
    for q in rr_: v = np.array([c.x, c.y]) + (np.array(q) - [c.x, c.y]) * .8; put('gdome', *v, h['top'] - .2, 0, k * .36) if h['g'].contains(Point(v)) else None
    for a in np.arange(0, 6.3, .3):
        q = (c.x + math.sin(a) * (math.sqrt(h['g'].area) * .8 + 2), c.y + math.cos(a) * (math.sqrt(h['g'].area) * .8 + 2))
        if free(Point(q).buffer(.9)): put('nishan', *q, 0, 1); claim(Point(q).buffer(1)); break
LAKE = dict(fountain=LK['fountain'], flag=FLAG)
