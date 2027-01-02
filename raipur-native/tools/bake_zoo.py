# Part of bake_map.py (read in its scope): a garden with animals. Its border, the lake with the island, the avenue with the round end and the path to the gate
# are map data, and so are the outlines of the small houses. Where each animal lives, the toy railway and all buildings are our own design (docs/locations/maitri-bagh.md). Pieces: kit_zoo.py.
ZO = Z['zoo']; ZPOLY = max((p for r in table('land_use') if r['class'] == 'zoo' for p in polys(loc(r['geometry']))), key=lambda p: p.area); ZIN = ZPOLY.intersection(WIDE); shapely.prepare(ZIN)
_isl = [p for r in table('land') if r['class'] == 'islet' for p in polys(loc(r['geometry'])) if p.intersects(WIDE)]; ISLET = unary_union(_isl).buffer(.01); water = water.difference(ISLET); LAWN = ZIN.difference(asphalt.buffer(1))
ZFEET = [p.minimum_rotated_rectangle for p, _ in feet if ZIN.buffer(2).contains(p.centroid) and not ISLET.contains(p.centroid) and not any(p.centroid.distance(Point(q)) < 9 for q in ZO.get('gone', []))]; feet = [f for f in feet if not ZIN.buffer(2).contains(f[0].centroid)]
def smooth(pts, closed=False, step=3.): # a soft curve through points
    P = np.array(pts, float); n = len(P); o = []; rng_ = range(n if closed else n - 1); at = lambda i: P[i % n] if closed else P[min(max(i, 0), n - 1)]
    for i in rng_:
        a, b, c, d = at(i - 1), at(i), at(i + 1), at(i + 2); k = max(2, int(math.dist(b, c) / step))
        for t in np.arange(k) / k: o.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return LineString(o + ([o[0]] if closed else [P[-1]]))
WAY = [LineString(l) for l in ZO['way']]; AV0, AV1 = np.array(ZO['avenue'][0], float), np.array(ZO['avenue'][1], float); AU = (AV1 - AV0) / math.dist(AV0, AV1); AN = np.array([AU[1], -AU[0]]); AL = math.dist(AV0, AV1)
PATHS = [(smooth(l), w) for l, w in ZO['paths']]; RC = np.array(ZO['round'], float); RINGP = Point(RC); STRIPA = quadbox((AV0 + AV1) / 2, AU, AL, 20)
WALK = unary_union([quadbox((AV0 + AV1) / 2 + AN * s * 7.6, AU, AL, 4.2) for s in (-1, 1)] + [RINGP.buffer(20).difference(RINGP.buffer(13)), Point(AV0).buffer(11)] + [g.buffer(w / 2) for g, w in PATHS] + [g.buffer(ZO['wayw'] / 2, cap_style='flat') for g in WAY])
RAILC = smooth(ZO['rail'], True, 2.); STN = np.array(ZO['station'][:2], float); STY = ZO['station'][2]
POOLS = []
def local(q): c, yaw = np.array(q['at'], float), q['yaw']; f = np.array([math.sin(yaw), math.cos(yaw)]); r = np.array([f[1], -f[0]]); return lambda x, z: c + r * x + f * z
ENC = []
for q in ZO['enclosures']: # w wide, d deep, the visitors stand on the side towards yaw
    W_ = local(q); w, d = q['w'], q['d']; R_ = random.Random(q['name']); shape_ = [W_(x, z) for x, z in ((-w / 2, d / 2), (w / 2, d / 2), (w / 2, -d * .30), (w * .34, -d / 2), (-w * .34, -d / 2), (-w / 2, -d * .30))]; g = Polygon(shape_); ENC.append((q, W_, g)); WALK = WALK.union(Polygon([W_(-w / 2 - 1, d / 2), W_(w / 2 + 1, d / 2), W_(w / 2 + 1, d / 2 + 4.5), W_(-w / 2 - 1, d / 2 + 4.5)]))
    if q.get('moat'): POOLS.append(Polygon([W_(x, z) for x, z in ((-w / 2 + .5, d / 2 - .6), (w / 2 - .5, d / 2 - .6), (w / 2 - .5, d / 2 - 5.6), (w * .2, d / 2 - 6.6), (-w * .1, d / 2 - 5.4), (-w / 2 + .5, d / 2 - 6.2))]).buffer(-.6).buffer(.6))
    if q.get('pool'): x, z, r = q['pool']; POOLS.append(Polygon([W_(x + math.cos(a) * r * (1 + .18 * math.sin(a * 2 + 1)), z + math.sin(a) * r * .8 * (1 + .15 * math.cos(a * 3))) for a in np.arange(0, 6.28, .35)]))
water = unary_union([water] + [p.difference(asphalt.buffer(1)) for p in POOLS]); WALK = WALK.difference(asphalt.buffer(-.3)).difference(water.buffer(.1)).buffer(.01); shapely.prepare(WALK)
TRK = RAILC.buffer(1.3)
def ZOO():
    global CROWD; CROWD = globals().get('CROWD', []); R = random.Random(72); blk = lambda p, yaw, w, d, h, y=0: BLOCKS.append([round(float(v), 2) for v in (p[0], p[1], yaw % (2 * math.pi), w, d, h, y)]); yw = lambda v: math.atan2(v[0], v[1]) % (2 * math.pi)
    def tiles(g, y, col, lay, step=12):
        b = g.bounds
        for x in np.arange(b[0], b[2], step):
            for z in np.arange(b[1], b[3], step): flat(gm, g.intersection(box(x, z, x + step, z + step)), y, hx(col) * R.uniform(.96, 1.04), lay)
    way = unary_union([g.buffer(ZO['wayw'] / 2, cap_style='flat') for g in WAY]).difference(asphalt); tiles(WALK.difference(way), .05, 'd6c7ae', 4); tiles(way, .045, '8d8a84', 2); apron.extend(polys(WALK, 5))
    for g, w in PATHS: # kerb stones along the paths
        for s in (-1, 1):
            for l in lines(g.offset_curve(s * (w / 2 + .1)).difference(unary_union([WALK.buffer(-.15), TRK, asphalt, water.buffer(.5)])), 1): prism(gm, l.buffer(.09, cap_style='flat'), 0, .16, hx('cfc4b0'), 2)
    def person(p, look, spread=.5): CROWD.append([round(float(p[0]), 2), round(float(p[1]), 2), round(yw(np.array(look) - p) + R.uniform(-spread, spread), 2), 0])
    # ---- gate
    x, z, a = ZO['gate']; G = np.array([x, z]); f = np.array([math.sin(a), math.cos(a)]); l = np.array([f[1], -f[0]]); put('zoo_gate', x, z, 0, a); put('zoo_name', *(G + f * .62), 8.45, a); claim(quadbox(G, l, 26, 9))
    for s in (-1, 1): blk(G + l * s * 7.2, a, 2.9, 2.9, 9); blk(G + l * s * 10.3, a, 3.9, .6, 2.9); person(G + l * s * 10.3 + f * 1.3, G + l * s * 10.3, .2); person(G + l * s * 10.9 + f * 2.3, G + l * s * 10.3, .2)
    blk(G, a, 7.3, .3, 3.2)
    gap_ = quadbox(G, l, 25, 6)
    for g in lines(ZPOLY.exterior.difference(unary_union([gap_, asphalt.buffer(1.5)] + [g.buffer(w / 2 + .5) for g, w in PATHS[:1]])).intersection(AREA.buffer(30)).union(LineString([G + l * 12.2, G + l * 40])).union(LineString([G - l * 12.2, G - l * 40])), 2): # the wall round the garden
        for p_, q_ in zip(g.coords, g.coords[1:]):
            p_, q_ = np.array(p_), np.array(q_); L2 = math.dist(p_, q_); k = max(1, round(L2 / 9)); t = (q_ - p_) / max(L2, .01)
            for i in range(k):
                m_ = p_ + t * L2 * (i + .5) / k; w = L2 / k; b_ = quadbox(m_, t, w, .22)
                if asphalt.intersects(b_) or SOLID.intersects(b_): continue
                prism(shell, b_, 0, 1.3, hx('e9dcc0') * R.uniform(.95, 1.02), 1); prism(shell, quadbox(p_ + t * L2 * i / k, t, .42, .42), 0, 2.1, hx('a5523a'), 1); blk(m_, yw(t), .35, w + .1, 2.3); claim(b_)
                for y in (1.55, 1.8, 2.05): prism(deco, quadbox(m_, t, w, .035), y, y + .035, hx('1f6b4a'), 8, top=False)
    # ---- avenue: two walks, between them basins with jets and beds; the round end with the wheel
    JET, bays = [], int((AL - 18) // 16)
    for i in range(bays):
        c = AV0 + AU * (18 + 16 * i + 2)
        if i % 2 == 0:
            o_ = quadbox(c, AU, 11.5, 6.4); i_ = quadbox(c, AU, 10.7, 5.6); prism(gm, o_.difference(i_), 0, .55, hx('d8cdb8'), 5); flat(gm, i_, .36, hx('4f97a3'), 7); BLOCKS.append([round(float(v), 2) for v in (*c, yw(AU), 6.4, 11.5, .6, 0)]); [JET.append([round(float(v), 2) for v in (*(c + AU * u), 3.4 if u else 5.2)]) for u in (-3.6, 0, 3.6)]; claim(o_.buffer(.3))
            for s in (-1, 1): put('lamp_egg', *(c + AU * s * 7.2), .05, yw(AN)); claim(Point(c + AU * s * 7.2).buffer(.4))
        else:
            claim(quadbox(c, AU, 12.5, 7)); put('palm', *c, 0, i, .8); blk(c, 0, .4, .4, 4)
            for k_, (n_, r_) in enumerate(((8, 1.3), (16, 2.4))): [put('flowers', *(c + AU * math.cos(e) * r_ * 1.75 + AN * math.sin(e) * r_), .02, e, .62, hx(['ffffff', 'ffd9c0', 'fff0b0'][(i + k_) % 3])) for e in np.arange(0, 6.28, 2 * math.pi / n_)]
            for e in np.arange(0, 6.28, 2 * math.pi / 14): put('zoo_edge', *(c + AU * math.cos(e) * 5.6 + AN * math.sin(e) * 3.1), 0, yw(-AU * math.sin(e) * 5.6 + AN * math.cos(e) * 3.1) + math.pi / 2, (1.25, 1, 1))
    for s_ in np.arange(16, AL - 6, 8):
        for sd in (-1, 1):
            p = AV0 + AU * s_ + AN * sd * 11.4; k = int(s_ // 8) % 3
            if free(Point(p).buffer(1)) and TRK.distance(Point(p)) > 1: put(('tree_ashoka', 'bench', 'tree_ashoka')[k], *p, .02, yw(-AN * sd), 1 if k == 1 else R.uniform(.9, 1.1)); claim(Point(p).buffer(1))
    put('zoo_wheel', *RC, 0, yw(-AU)); claim(RINGP.buffer(20)); blk(RC, 0, 8.6, 8.6, .75); blk(RC, 0, 2.8, 2.8, 5)
    prism(gm, RINGP.buffer(12.6, 24).difference(RINGP.buffer(12.1, 24)), 0, .5, hx('d8cdb8'), 5); prism(gm, RINGP.buffer(7.2, 24).difference(RINGP.buffer(6.8, 24)), 0, .5, hx('d8cdb8'), 5); flat(gm, RINGP.buffer(12.1, 24).difference(RINGP.buffer(7.2, 24)), .34, hx('4f97a3'), 7)
    for k in range(12): e = k * math.pi / 6; JET.append([round(float(RC[0] + math.sin(e) * 9.6), 2), round(float(RC[1] + math.cos(e) * 9.6), 2), 2.6]); blk(RC + 9.7 * np.array([math.sin(e), math.cos(e)]), e, 5.4, 5.4, .55)
    for e in np.arange(.2, 6.28, 2 * math.pi / 10):
        p = RC + 21.3 * np.array([math.sin(e), math.cos(e)])
        if not WALK.contains(Point(p)): put('bench' if R.random() < .6 else 'lamp_egg', *p, .05, e + math.pi); R.random() < .4 and person(p * .94 + RC * .06, RC)
    # ---- the railway
    L0 = RAILC.length; n_ = round(L0 / 3); st = L0 / n_; bed = RAILC.buffer(1.05); flat(gm, bed.difference(WALK), .015, hx('8f877b'), 2)
    for k in range(n_): p0, p1 = np.array(RAILC.interpolate(k * st).coords[0]), np.array(RAILC.interpolate((k + 1) * st % L0).coords[0]); put('zoo_track', *((p0 + p1) / 2), .012, yw(p1 - p0), (1, 1, math.dist(p0, p1) / 3))
    claim(TRK); sf = np.array([math.sin(STY), math.cos(STY)]); sr = np.array([sf[1], -sf[0]]); pl_ = quadbox(STN - sf * 1.5, sr, 19, 9.4).difference(RAILC.buffer(.95)); prism(gm, pl_, 0, .32, hx('c9bda8'), 2, topcol=hx('d9cbb3'), toplayer=4); put('zoo_station', *STN, .32, STY); [put('lamp_egg', *(STN + sr * q_ - sf * 5.6), .32, STY + PI if 'PI' in globals() else STY + math.pi) for q_ in (-8.8, 0, 8.8)]; claim(pl_.buffer(.5)); apron.extend(polys(pl_))
    st_ = pl_.union(quadbox(STN + sf * 3.42, sr, 19.9, .5)).union(quadbox(STN + sr * 9.72 + sf * .6, sf, 5.6, .5)).union(quadbox(STN - sr * 9.72 + sf * .6, sf, 5.6, .5)).difference(pl_); prism(gm, st_, 0, .16, hx('b9ad98'), 2) # one step up to the platform, behind and at both ends
    blk(STN + sf * 3.42, STY, 19.9, .5, .16); [blk(STN + sr * s * 9.72 + sf * .6, STY, .5, 5.6, .16) for s in (-1, 1)]
    for x in np.arange(-8.55, 9, 1.9): # the platform itself, in strips as far as the track allows
        b_ = quadbox(STN + sr * x - sf * 1.5, sr, 1.9, 9.4).intersection(pl_); z_ = [float(np.dot(np.array(c) - STN, sf)) for c in b_.exterior.coords] if b_.geom_type == 'Polygon' and b_.area > 1 else []; z_ and blk(STN + sr * x + sf * (min(z_) + max(z_)) / 2, STY, 1.9, max(z_) - min(z_), .32)
    blk(STN + sf * 1.0, STY, 2.5, 1.5, 2.8); [blk(STN + sr * x + sf * .95, STY, 1.9, .5, 1.2) for x in (-5, 5)]; [blk(STN + sr * x + sf * z, STY, .25, .25, 3) for x in np.linspace(-6.6, 6.6, 5) for z in (-1.5, 1.5)]
    for x in (-6, -3.4, 1.6, 3.6, 6.2): p = STN + sr * x - sf * R.uniform(.2, 1); CROWD.append([round(float(p[0]), 2), round(float(p[1]), 2), round(yw(-sf) + R.uniform(-.5, .5), 2), .32])
    # ---- the houses of the map: low sheds with a tin roof
    for g in ZFEET:
        if WALK.intersection(g).area > 4 or TRK.intersects(g) or any(e[2].buffer(-1).intersects(g) for e in ENC) or water.intersects(g) or asphalt.intersects(g) or not AREA.contains(g): print('shed left out', round(g.centroid.x), round(g.centroid.y)); continue
        q = [np.array(v) for v in list(g.exterior.coords)[:4]]; e = max((q[1] - q[0], q[2] - q[1]), key=np.linalg.norm); wl = np.linalg.norm(e); u = e / wl; n = np.array([u[1], -u[0]]); c = np.array([g.centroid.x, g.centroid.y]); wd = g.area / wl; hh = 2.9 if wl < 14 else 3.3; col = hx(R.choice(['efe3c8', 'e6d6b4', 'f0e7d2'])); W3 = lambda a_, b_: c + u * a_ + n * b_
        prism(shell, g, 0, hh, col, 1, top=False); prism(shell, g.buffer(.05, join_style='mitre'), 0, .55, hx('8f4630'), 1, top=False); blk(c, yw(n), wl, wd, hh); claim(g.buffer(.8)); rc = hx(R.choice(['9a4a36', '4d6b58', '8b8f90'])); o, rise = .55, wd * .22
        for s in (-1, 1):
            a_, b_, c_, d_ = W3(-wl / 2 - o, s * (wd / 2 + o)), W3(wl / 2 + o, s * (wd / 2 + o)), W3(wl / 2 + o, 0), W3(-wl / 2 - o, 0); pts = np.array([[a_[0], hh - .12, a_[1]], [b_[0], hh - .12, b_[1]], [c_[0], hh + rise, c_[1]], [d_[0], hh + rise, d_[1]]]); nr = np.array([n[0] * s * rise, wd / 2 + o, n[1] * s * rise]); nr /= np.linalg.norm(nr); fl = np.cross(pts[1] - pts[0], pts[2] - pts[0]) @ nr > 0
            tri = [[0, 2, 1], [0, 3, 2]] if fl else [[0, 1, 2], [0, 2, 3]]; back = [[0, 1, 2], [0, 2, 3]] if fl else [[0, 2, 1], [0, 3, 2]]; uv = [(0, 0), (wl, 0), (wl, wd / 2), (0, wd / 2)]; shell.add(pts, nr, uv, rc, (0, 10), tri); shell.add(pts - [0, .05, 0], -nr, uv, rc * .6, (0, 2), back)
            ga = W3(s * wl / 2, -wd / 2), W3(s * wl / 2, wd / 2), W3(s * wl / 2, 0); gp = np.array([[ga[0][0], hh, ga[0][1]], [ga[1][0], hh, ga[1][1]], [ga[2][0], hh + rise * .93, ga[2][1]]]); gn = np.array([u[0] * s, 0, u[1] * s]); shell.add(gp, gn, [(0, 0), (wd, 0), (wd / 2, 1)], col, (0, 1), [[0, 2, 1]] if np.cross(gp[1] - gp[0], gp[2] - gp[0]) @ gn > 0 else [[0, 1, 2]])
            for k in range(int(wl // 3.4)): # windows with bars, a green door
                p = W3((k + .5) * 3.4 - int(wl // 3.4) * 1.7, s * (wd / 2 + .012)); q_ = quadbox(p, u, 1.0 if k else .95, .05); door = k == 0 and s > 0; prism(shell, q_, 0 if door else 1.15, 2.1, hx('2f5a46') if door else hx('28251f'), 7); door or [prism(deco, quadbox(p + u * v + n * s * .05, u, .03, .03), 1.15, 2.1, hx('cfd4d2'), 8, top=False) for v in (-.3, -.1, .1, .3)]
    # ---- enclosures
    HERD, sv = [], lambda en: NS + next((i for i, s in enumerate(real) if s['en'] == en), 0)
    for q, W_, g in ENC:
        w, d, yaw, h = q['w'], q['d'], q['yaw'], q.get('fence', 2.6); R = random.Random(q['name'] + 'x'); claim(g.buffer(.4)); cs = list(g.exterior.coords); side = lambda p0, p1: (np.array(p0), np.array(p1)); f = np.array([math.sin(yaw), math.cos(yaw)]); r = np.array([f[1], -f[0]])
        n_ = round(w / 3)
        for k in range(n_): p = W_(-w / 2 + (k + .5) * w / n_, d / 2); put('zoo_rail', *p, .05, yaw, (w / n_ / 3, 1, 1))
        blk(W_(0, d / 2), yaw, w, .4, 1.2)
        if not q.get('moat'): # behind the railing a wire fence, where there is no water to keep them in
            for k in range(n_): put('zoo_mesh', *W_(-w / 2 + (k + .5) * w / n_, d / 2 - .8), 0, yaw, (w / n_ / 3, h / 2.9 * .8, 1))
            blk(W_(0, d / 2 - .8), yaw, w, .2, h)
        for a_, b_ in zip(cs, cs[1:]):
            a_, b_ = side(a_, b_)
            if abs(((a_ + b_) / 2 - W_(0, d / 2)) @ f) < .5: continue
            L2 = math.dist(a_, b_); k_ = max(1, round(L2 / 3)); t = (b_ - a_) / L2; blk((a_ + b_) / 2, yw(t), .3, L2, h + .6)
            for k in range(k_): put('zoo_mesh', *(a_ + t * L2 * (k + .5) / k_), 0, math.atan2(-t[1], t[0]), (L2 / k_ / 3, h / 2.9, 1))
        land = g.buffer(-2.2).difference(water.buffer(1.1)); claims = []
        def place_(k, x, z, rad, yaw_=0., s=1, y=0, block=None):
            p = W_(x, z); put(k, *p, y, yaw_, s); claims.append(Point(p).buffer(rad)); block and blk(p, yaw_, *block)
        if q.get('den'): place_('zoo_den', 0, -d / 2 + 5.0, 5.2, yaw, 1, 0, (9, 6, 4)); 
        if q.get('shelter'): place_('zoo_shelter', -w * .22, -d * .28, 4.2, yaw + .2, 1, 0); place_('zoo_shelter', w * .24, -d * .2, 4.2, yaw - .15)
        for _ in range(q.get('rocks', 3)):
            for _t in range(30):
                p = Point(W_(R.uniform(-w / 2 + 3, w / 2 - 3), R.uniform(-d / 2 + 3, d / 2 - 8)))
                if land.contains(p.buffer(1.5)) and not any(c.intersects(p.buffer(2.2)) for c in claims): s = R.uniform(.6, 1.0); k = 'zoo_rock_' + R.choice('abc'); put(k, p.x, p.y, -.15, R.uniform(0, 6), s); claims.append(p.buffer(2.6 * s)); blk((p.x, p.y), 0, 2.2 * s, 2.0 * s, 1.1 * s); break
        for _ in range(q.get('trees', 4)):
            for _t in range(30):
                p = Point(W_(R.uniform(-w / 2 + 2.5, w / 2 - 2.5), R.uniform(-d / 2 + 2, d / 2 - 9)))
                if land.contains(p) and not any(c.intersects(p.buffer(1.6)) for c in claims): put(R.choice(['tree_neem', 'tree_peepal', 'tree_small', 'tree_gulmohar']), p.x, p.y, 0, R.uniform(0, 6), R.uniform(.8, 1.1)); claims.append(p.buffer(1.1)); blk((p.x, p.y), 0, .5, .5, 3); break
        for _ in range(int(g.area / 16)):
            p = Point(W_(R.uniform(-w / 2, w / 2), R.uniform(-d / 2, d / 2)))
            if land.contains(p): put(R.choices(['weeds', 'shrub', 'stones'], [6, 1 if not q.get('grazers') else .2, 3])[0], p.x, p.y, 0, R.uniform(0, 6), R.uniform(.6, 1.1))
        room = land.difference(unary_union(claims)).buffer(-.5); room = max(polys(room, 1), key=lambda p: p.area)
        HERD.append(dict(name=q['name'], room=[round(v, 1) for c in room.simplify(.5).exterior.coords[:-1] for v in c], holes=[[round(v, 1) for c in i.coords[:-1] for v in c] for i in room.simplify(.5).interiors], see=[round(float(v), 1) for v in W_(0, d / 2)], yaw=yaw, herd=q['herd'], **(dict(swim=[round(float(v), 1) for v in (*W_(*q['pool'][:2]), q['pool'][2])]) if q['name'] == 'croc' else {})))
        put('zoo_notice', *W_(-w / 2 + 2.2, d / 2 + .7), .05, yaw, v=sv(q['sign'])); [i.update(used=True) for i in real if i['en'] == q['sign']]
        for _ in range(q.get('people', 4)): p = W_(R.uniform(-w / 2 + 4, w / 2 - 2), d / 2 + R.uniform(.75, 1.9)); person(p, W_(R.uniform(-4, 4), -2), .3)
        for k in range(int(w // 11)): p = W_(-w / 2 + 6 + k * 11, d / 2 + 5.3); free(Point(p).buffer(.5)) and (put('bench' if k % 2 else 'tree_ashoka', *p, .02, yaw + math.pi), claim(Point(p).buffer(.8)))
    for q in ZO['aviaries']: put('zoo_aviary', *q[:2], 0, 0); claim(Point(q[:2]).buffer(10)); [blk(np.array(q[:2]) + 9.05 * np.array([math.sin(e), math.cos(e)]), e, 2.5, .4, 2.6) for e in np.arange(0, 6.28, math.pi / 12)]; HERD.append(dict(name='birds', room=[round(float(v), 1) for e in np.arange(0, 6.28, .4) for v in (q[0] + 7.4 * math.sin(e), q[1] + 7.4 * math.cos(e))], holes=[], see=[q[0], q[1] + 9], yaw=0, herd=q[2])); put('zoo_notice', q[0] - 4, q[1] + 10.2, .05, 0, v=sv('Peacocks')); [i.update(used=True) for i in real if i['en'] == 'Peacocks']; [person(np.array([q[0] + x, q[1] + 10.4]), q[:2]) for x in (-1.2, .3, 2.6)]
    # ---- the island with its pavilion, home of the langurs
    ic = ISLET.centroid; put('zoo_pavilion', ic.x, ic.y, 0, 0); claim(Point(ic).buffer(4)); blk((ic.x, ic.y), 0, 6, 6, .5); R = random.Random(5); rim_ = ISLET.buffer(-1.3).exterior
    for s_ in np.arange(0, rim_.length, 5.2): p = rim_.interpolate(s_); k = R.choice(['palm', 'shrub', 'tree_gulmohar', 'flowers', 'zoo_rock_b', 'palm']); put(k, p.x, p.y, 0, R.uniform(0, 6), R.uniform(.7, 1))
    HERD.append(dict(name='langur', room=[round(v, 1) for c in ISLET.buffer(-3).simplify(.6).exterior.coords[:-1] for v in c], holes=[], see=[0, 0], yaw=0, herd=[['langur', 7, 1.0]]))
    # ---- play ground, food, small trade
    px, pz = ZO['play']; PG = Point(px, pz).buffer(13, 24); flat(gm, PG.difference(WALK), .02, hx('d9bf8a'), 0); [put(k, px + x, pz + z, .02, a_) or claim(Point(px + x, pz + z).buffer(2.4)) or blk((px + x, pz + z), a_, *b_) for k, x, z, a_, b_ in (('zoo_swing', -6, -4, .3, (4.6, .3, 2.5)), ('zoo_slide', 5, -6, -.5, (.9, 4.4, 1.6)), ('zoo_merry', 0, 5.5, 0, (2.6, 2.6, .4)), ('zoo_merry', 7.5, 4, .5, (2.6, 2.6, .4)), ('zoo_slide', -7.5, 5, 1.9, (.9, 4.4, 1.6)))]
    for e in np.arange(0, 6.28, 2 * math.pi / 26): p = (px + 13.3 * math.sin(e), pz + 13.3 * math.cos(e)); WALK.contains(Point(p)) or put('shrub', *p, 0, e, .6, hx('e8ffe0'))
    for _ in range(7): a_ = R.uniform(0, 6); person(np.array([px + 9.5 * math.sin(a_), pz + 9.5 * math.cos(a_)]), (px, pz))
    claim(PG)
    for i, (x, z, a_) in enumerate(ZO['stalls']): put('stall_' + 'abc'[i % 3], x, z, .05, a_); blk((x, z), a_, 2.6, 1.8, 2); claim(Point(x, z).buffer(2.2)); v = np.array([math.sin(a_), math.cos(a_)]); person(np.array([x, z]) + v * 1.9, (x, z)); q = np.array([x, z]) + v * 4.2; put('table', *q, .05, i); blk(q, 0, .9, .9, .8); claim(Point(q).buffer(1))
    for x, z in ZO['balloons']: put('zoo_balloons', x, z, .05, x); claim(Point(x, z).buffer(.8)); person(np.array([x + .7, z + .2]), (x + 3, z + 2))
    for x, z, a_, n in ZO['parking']: # rows of parked vehicles before the gate
        u = np.array([math.cos(a_), -math.sin(a_)])
        for k in range(n):
            p = np.array([x, z]) + u * k * (1.0 if k < n * .6 else 2.6); c_ = quadbox(p, u, 1.1, 2.2)
            if not asphalt.intersects(c_) and not way.intersects(c_) and free(c_): put(R.choice(['bike', 'scooter']) if k < n * .6 else 'car', *p, 0, a_ + R.uniform(-.08, .08), col=hx(R.choice(['7c1717', '1b1b1d', '18365f', '8a8f94', 'e8e8e4'])), v=R.randrange(8)); claim(c_)
    # ---- lamps and trees along the paths, then groups of trees on the lawns
    for g, w in PATHS + [(g, ZO['wayw']) for g in WAY]:
        for i, (s_, p, t, nr) in enumerate(along(g, 7.5, 4)):
            for sd in (-1, 1):
                q = p + nr * sd * (w / 2 + 1.5); k = ['tree_neem', 'lamp_egg', 'tree_gulmohar', 'bench', 'tree_peepal', 'flowers'][(i * 2 + (sd > 0) * 3 + i // 3 * 3) % 6]
                if free(Point(q).buffer(.8)) and AREA.contains(Point(q)) and not WALK.intersects(Point(q).buffer(.5)): put(k, *q, .0, yw(-nr * sd), R.uniform(.85, 1.15) if k.startswith('tree') else 1); claim(Point(q).buffer(1.1)); k == 'bench' and R.random() < .35 and person(q - nr * sd * 1.0, q - nr * sd * 5)
    b = ZIN.bounds; seeds = [(R.uniform(b[0], b[2]), R.uniform(b[1], b[3]), R.choice(['tree_neem', 'tree_neem', 'tree_peepal', 'tree_gulmohar', 'tree_ashoka', 'tree_small'])) for _ in range(ZO.get('groves', 300))]; nt = 0; core = Point(ZO.get('open', [0, 0])).buffer(ZO.get('openr', 1)); inner_z = ZIN.buffer(-3); shapely.prepare(inner_z)
    for x, z, k in seeds:
        if core.contains(Point(x, z)) and R.random() < .75: continue
        for _ in range(R.randint(2, 7)):
            p = Point(x + R.gauss(0, 8), z + R.gauss(0, 8))
            if inner_z.contains(p) and AREA.contains(p) and WALK.distance(p) > 2 and free(p.buffer(1.6)): put(k if R.random() < .7 else 'tree_small', p.x, p.y, 0, R.uniform(0, 6), R.uniform(.85, 1.35), (R.uniform(.86, 1.06), R.uniform(.92, 1.05), R.uniform(.8, 1))); claim(p.buffer(1.5)); nt += 1
    for _ in range(ZO.get('bushes', 900)):
        p = Point(R.uniform(b[0], b[2]), R.uniform(b[1], b[3]))
        if inner_z.contains(p) and AREA.contains(p) and WALK.distance(p) > 1 and free(p.buffer(.8)): put(R.choices(['shrub', 'flowers', 'weeds'], [4, 1, 8])[0], p.x, p.y, 0, R.uniform(0, 6), R.uniform(.6, 1.1)); claim(p.buffer(.7))
    claim(ZIN); [claim(g.buffer(ZO['wayw'] / 2 + 1.0)) for g in WAY]; Z['game']['zoo'] = dict(rail=[round(v, 2) for s_ in np.arange(0, L0, 2.) for v in RAILC.interpolate(s_).coords[0]], stop=round(float(RAILC.project(Point(STN - sf * 3.6))), 1), stand=[round(float(v), 2) for v in STN - sf * 4.3], yaw=STY, herds=HERD, jets=JET, walks=[[round(v, 1) for c in g.simplify(.6).coords for v in c] for g, w in PATHS])
    print('garden', round(ZIN.area), 'm2, railway', round(L0), 'm, trees', nt, 'sheds', len(ZFEET), 'crowd', len(CROWD), 'herds', [(h['name'], len(h['room']) // 2, len(h['holes'])) for h in HERD])
