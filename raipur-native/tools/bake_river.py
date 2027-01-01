# Part of bake_map.py (read in its scope) for a town on a wide river: sloping banks, a bed of sand with shallow streams, bridges at street level, steps, a walk along the bank.
RV = Z['river']; RR = random.Random(61); DEEP, BANK, LEVEL = RV.get('deep', 4.4), RV.get('bank', 15), -RV.get('deep', 4.4) - .1
def RIVER0(): # before the houses: what is river, what is bridge
    global RIVER, SPAN, water
    RIVER = unary_union([p for r in table('water') if (r.get('class') or '') in ('river', 'water') or r.get('subtype') == 'river' for p in polys(loc(r['geometry'])) if p.area > 2e4]).intersection(WIDE); RIVER = max(polys(RIVER.buffer(-12).buffer(24).buffer(-12)), key=lambda p: p.area)
    SPAN = unary_union([asphalt, median]).buffer(2.2).buffer(min(3, Z.get('close', 5))).buffer(-min(3, Z.get('close', 5))).intersection(RIVER); SPAN = unary_union([p for p in polys(SPAN) if p.length > RV.get('span', 300)]); water = unary_union([water.difference(RIVER.buffer(3)), RIVER.difference(SPAN)]); shapely.prepare(RIVER)
_n = np.random.default_rng(9).random((64, 64)); _n = sum(gaussian_filter(_n, s, mode='wrap') * s for s in (1.2, 3)); _n = (_n - _n.mean()) / _n.std()
def lump(x, z, c): u, v = x / c, z / c; i, j = math.floor(u), math.floor(v); a, b = u - i, v - j; a, b = a * a * (3 - 2 * a), b * b * (3 - 2 * b); g = lambda p, q: _n[q % 64, p % 64]; return (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b
def streams(): # two shallow streams that part and meet again between the sand banks; they follow the middle line of the river
    xs = np.arange(-H - 60, H + 61, 12); mid = []
    for x in xs:
        c = RIVER.intersection(LineString([(x, -H - 60), (x, H + 60)])); l = max(lines(c, 1) or [None], key=lambda l: l.length if l else 0)
        if l is not None: y0, y1 = sorted((l.coords[0][1], l.coords[-1][1])); mid.append((x, y0, y1))
    out = []
    for f0, amp, ph, w in RV.get('streams', ((.30, .10, .4, 15), (.66, .12, 2.1, 10))): out.append((LineString([(x, y0 + (y1 - y0) * (f0 + amp * math.sin(x / 105 + ph) + .04 * math.sin(x / 37 + ph * 3))) for x, y0, y1 in mid]), w))
    return out
def RIVER1(): # the bed, the bridges
    global STREAMS, bed, CHANNEL
    STREAMS = streams(); edge = RIVER.exterior; shapely.prepare(edge); inside = AREA.buffer(59, join_style='mitre')
    def bed(x, z):
        p = Point(x, z); d = edge.distance(p) if RIVER.contains(p) else 0
        if max(abs(x), abs(z)) > H + 58: d = max(d, 20)                         # the cut at the map's edge is no bank
        t = min(1, d / BANK); y = -DEEP * (t if t < .85 else .85 + (t - .85) * (1 - (t - .85) / .3)) / .925
        if d > BANK: y = -DEEP + .34 * max(-.6, lump(x, z, 26)) * min(1, (d - BANK) / 10) + .05 * lump(x, z, 5)
        for l, w in STREAMS:
            e = l.distance(p) + 2.5 * lump(x + 90, z, 17)
            if e < w + 7 and d > BANK * .7: y -= .75 * (1 - max(0, min(1, (e - w * .5) / (w * .5 + 7)))) ** 1.3
        return y
    memo = {}
    def yy_(x, z):
        k = (round(x, 2), round(z, 2))
        if k not in memo: memo[k] = bed(x, z)
        return memo[k]
    def nrm(x, z): e = .8; n = np.array([(yy_(x - e, z) - yy_(x + e, z)) / (2 * e), 1, (yy_(x, z - e) - yy_(x, z + e)) / (2 * e)]); return n / np.linalg.norm(n)
    st = 5; b = RIVER.bounds; SAND, EARTH, WET = hx('cdb890'), hx('a88e68'), hx('85724f'); cnt = 0
    for i in range(int(b[0] // st), int(b[2] // st) + 1):
        for j in range(int(b[1] // st), int(b[3] // st) + 1):
            for q in polys(RIVER.intersection(box(i * st, j * st, (i + 1) * st, (j + 1) * st)), .01):
                for t in shapely.constrained_delaunay_triangles(q).geoms:
                    x = np.asarray(t.exterior.coords)[:3]; y = [yy_(*p) for p in x]; ccw = (x[1][0] - x[0][0]) * (x[2][1] - x[0][1]) - (x[1][1] - x[0][1]) * (x[2][0] - x[0][0]) > 0
                    col = []
                    for p, h_ in zip(x, y): k = min(1, max(0, (-h_ / DEEP - .55) / .35)); w_ = min(1, max(0, (LEVEL + .28 - h_) / .4)); col.append([*((EARTH * (1 - k) + SAND * k) * (1 - w_) + WET * w_), 1])
                    gm.add(np.c_[x[:, 0], y, x[:, 1]], np.array([nrm(*p) for p in x]), x, np.array(col), (9, 17), [[0, 1, 2]] if ccw else [[0, 2, 1]]); cnt += 1
    CHANNEL = unary_union([l.buffer(w + 13) for l, w in STREAMS]).intersection(RIVER.buffer(-BANK * .6)).intersection(AREA.buffer(56, join_style='mitre'))
    # bridges: beams under the street, parapets, piers in the sand
    GREY, LIGHT = hx('a9a59b'), hx('d9d3c4')
    prism(shell, SPAN, -1.25, -.03, GREY, 2, False, True)
    for p in polys(SPAN):
        for l in lines(p.boundary.intersection(RIVER.buffer(-.6)) if p.boundary.intersection(RIVER.buffer(-.6)).geom_type != 'LineString' else p.boundary.intersection(RIVER.buffer(-.6)), 8):
            l = l.simplify(.15); off_ = l.offset_curve(.16); off_ = off_ if p.contains(off_.interpolate(.5, normalized=True)) else l.offset_curve(-.16)
            for g in lines(off_, 4):
                n = max(1, round(g.length / 3)); prism(shell, g.buffer(.13, cap_style='flat'), 0, .32, LIGHT, 2); prism(shell, g.buffer(.15, cap_style='flat'), .92, 1.06, LIGHT, 2, True, True)
                for k in range(n + 1):
                    a, b_ = g.interpolate(max(0, k * g.length / n - .3)), g.interpolate(min(g.length, k * g.length / n + .3)); t = np.array([b_.x - a.x, b_.y - a.y]); t /= np.linalg.norm(t) or 1; c = g.interpolate(k * g.length / n); prism(shell, quadbox((c.x, c.y), t, .28, .28), 0, 1.12, hx('e8b41c') if k % 8 == 0 else LIGHT, 2)
                    if k < n:
                        for f in (.25, .5, .75): q = g.interpolate((k + f) * g.length / n); prism(shell, quadbox((q.x, q.y), t, .16, .12), .32, .92, LIGHT, 2, False)
                m_ = max(1, round(g.length / 6))
                for k in range(m_):
                    a, b_ = g.interpolate(k / m_, normalized=True), g.interpolate((k + 1) / m_, normalized=True); BLOCKS.append([round((a.x + b_.x) / 2, 1), round((a.y + b_.y) / 2, 1), round(math.atan2(-(b_.y - a.y), b_.x - a.x), 3), round(math.dist(a.coords[0], b_.coords[0]) + .1, 1), .3, 1.1])
    np_ = 0
    for r in ground:
        if r['w'] < 5: continue
        for g in lines(r['g'].intersection(SPAN), 60):
            for s in np.arange(11, g.length - 5, 22):
                a, b_, p = g.interpolate(s - .5), g.interpolate(s + .5), g.interpolate(s); t = np.array([b_.x - a.x, b_.y - a.y]); t /= np.linalg.norm(t); ax = np.array([-t[1], t[0]])
                if RIVER.exterior.distance(p) < 4: continue
                w = r['w'] * .8; pr = unary_union([quadbox((p.x, p.y), ax, w - 1.3, 1.3), Point(np.array(p.coords[0]) + ax * (w / 2 - .65)).buffer(.65, 6), Point(np.array(p.coords[0]) - ax * (w / 2 - .65)).buffer(.65, 6)]); prism(shell, pr, -DEEP - 1.4, -1.9, GREY, 2, False)
                prism(shell, quadbox((p.x, p.y), ax, w + 1.2, 1.7), -1.95, -1.25, GREY, 2, True, True); BLOCKS.append([round(p.x, 1), round(p.y, 1), round(math.atan2(-ax[1], ax[0]), 3), round(w, 1), 1.3, DEEP - .6, -DEEP - .6]); np_ += 1; PIERS.append(Point(p).buffer(w / 2 + 1))
    # steps to the sand
    for x, z, wd in RV.get('steps', []):
        s = edge.project(Point(x, z)); a, b_, p = edge.interpolate(s - 2), edge.interpolate(s + 2), edge.interpolate(s); t = np.array([b_.x - a.x, b_.y - a.y]); t /= np.linalg.norm(t); n = np.array([t[1], -t[0]]); n = n if RIVER.contains(Point(np.array(p.coords[0]) + n * 4)) else -n; c0 = np.array(p.coords[0]); ns = 32                                       # low enough for the player's feet
        for k in range(ns):
            d0, h_ = k * BANK / ns, -DEEP * k / ns; prism(gm, quadbox(c0 + n * (d0 + BANK / ns / 2), t, wd, BANK / ns + .02), h_ - 1.2, h_ + .05, hx(['cfc3ae', 'c4b69f'][k % 2]), 5)
        for sd in (-1, 1):
            for k in range(4): prism(gm, quadbox(c0 + t * sd * (wd / 2 + .5) + n * (k + .5) * BANK / 4, t, 1.0, BANK / 4), -DEEP * (k + 1) / 4 - .8, -DEEP * k / 4 + .55, hx('d8cbb4'), 5)
        STAIRS.append(quadbox(c0 + n * BANK / 2, t, wd + 3, BANK + 3))
    print('river', round(RIVER.area), 'bed triangles', cnt, 'span', round(SPAN.area), 'piers', np_)
PIERS, STAIRS = [], []
def RIVER2(): # what stands on the banks and on the sand
    keep_ = unary_union([SPAN.buffer(3)] + PIERS + STAIRS); shapely.prepare(keep_); deepw = unary_union([l.buffer(w * .6) for l, w in STREAMS]); shapely.prepare(deepw); n = __import__('collections').Counter()
    x0, z0, x1, z1 = RIVER.bounds
    for _ in range(RV.get('things', 9000)):
        x, z = RR.uniform(max(-H, x0), min(H, x1)), RR.uniform(z0, z1); p = Point(x, z)
        if not RIVER.contains(p) or keep_.contains(p): continue
        d = RIVER.exterior.distance(p); wd = min(l.distance(p) - w for l, w in STREAMS); y = bed(x, z); k = None
        if d < BANK: k = RR.choices(['weeds', 'shrub', 'stones', 'tree_small', 'litter', ''], [9, 4, 3, .35, 1.5, 4])[0]
        elif 3 < wd < 10: k = RR.choices(['weeds', 'stones', 'shrub', ''], [7, 3, .8, 3])[0]
        elif wd > 9: k = RR.choices(['stones', 'weeds', 'sandpile', 'cow', 'junk', 'litter', 'dog', ''], [2.2, 1.6, .16, .10, .05, .5, .04, 7])[0]
        if k: put(k, x, z, y - (.06 if k in ('sandpile', 'tree_small', 'shrub') else .01), RR.uniform(0, 6), RR.uniform(.7, 1.25) if k != 'cow' else 1, (1, 1, 1)); n[k] += 1
    for x, z in RV.get('cricket', []):
        put('wickets', x, z, bed(x, z), 0); put('wickets', x, z + 18, bed(x, z + 18), math.pi)
        for _ in range(5): q = (x + RR.uniform(-16, 16), z + RR.uniform(-8, 26)); put('stones', *q, bed(*q), 0, .8)
    # the walk along the bank: railing, lamps, benches, trees where the map has a road beside the river
    for L_ in RV.get('walk', []):
        g = LineString(L_); a, b = sorted((RIVER.exterior.project(Point(g.coords[0])), RIVER.exterior.project(Point(g.coords[-1])))); e = substring(RIVER.exterior, a, b); 
        if e.length > RIVER.exterior.length / 2: e = linemerge([substring(RIVER.exterior, b, RIVER.exterior.length), substring(RIVER.exterior, 0, a)])
        Z.setdefault('plazas', []).extend([list(p.exterior.coords) for p in polys(e.buffer(3.6).difference(RIVER).difference(SOLID.buffer(.4)), 4)])   # paved
        m_ = round(e.length / 3)
        for k in range(m_):
            a_, b_ = np.array(e.interpolate(k / m_, normalized=True).coords[0]), np.array(e.interpolate((k + 1) / m_, normalized=True).coords[0]); c = (a_ + b_) / 2; t = (b_ - a_) / np.linalg.norm(b_ - a_); nr = np.array([t[1], -t[0]]); nr = nr if not RIVER.contains(Point(c + nr * 2)) else -nr; c = c + nr * .5; P_ = Point(c); yw = math.atan2(-t[1], t[0])
            if any(s.distance(P_) < 1 for s in STAIRS) or any(math.dist(g_, c) < 4.5 for g_ in RV.get('gaps', [])) or SPAN.distance(P_) < 2 or asphalt.distance(P_) < .7 or SOLID.distance(P_) < .6: continue
            put('prail', *c, 0, yw, (math.dist(a_, b_) / 3, 1, 1)); BLOCKS.append([round(float(c[0]), 1), round(float(c[1]), 1), round(yw, 3), 3.1, .2, 1.2]); claim(P_.buffer(.4)); n['rail'] += 1
            for o_, every, what in ((1.3, 5, 'lamp_egg'), (2.6, 4, 'bench'), (4.6, 3, 'tree')):
                q = c + nr * o_; Q_ = Point(q)
                if k % every == every - 1 and free(Q_.buffer(.6 if what != 'tree' else 1.3)) and asphalt.distance(Q_) > 1:
                    put(what if what != 'tree' else RR.choice(['tree_gulmohar', 'palm', 'tree_neem', 'tree_ashoka']), *q, 0, math.atan2(-nr[0], -nr[1]), 1 if what != 'tree' else RR.uniform(.7, .95)); claim(Q_.buffer(.8)); n[what] += 1
    print('river things', dict(n))
def ISLANDS(): # roundabouts of a town: the hole in the asphalt gets a kerb, a garden and a piece in the middle
    for x, z, what in Z.get('rounds', []):
        hole = next((Polygon(i) for p in polys(asphalt) for i in p.interiors if Polygon(i).buffer(2).contains(Point(x, z))), None)
        if hole is None: print('no roundabout at', x, z); continue
        g = hole.buffer(-.1); c = g.centroid; r_ = math.sqrt(g.area / math.pi); kerb(g.difference(g.buffer(-1.2)), .24, True, 4); flat(gm, g.buffer(-1.15), .2, np.ones(3), 6); extra.append(g); BLOCKS.append([round(c.x, 1), round(c.y, 1), 0, 1.6, 1.6, 6]); ISLES.append([round(c.x, 1), round(c.y, 1), round(r_, 1)])
        rim_ = g.buffer(-1.5).exterior; m_ = max(6, round(rim_.length / 1.5))
        for k in range(m_): a, b = rim_.interpolate(k / m_, normalized=True), rim_.interpolate((k + 1) / m_, normalized=True); put('fence', (a.x + b.x) / 2, (a.y + b.y) / 2, .2, math.atan2(-(b.y - a.y), b.x - a.x), (math.dist(a.coords[0], b.coords[0]) / 1.5, .7, 1), hx('d8d4c6'))
        for d_, kind, s_, k_ in ((2.3, 'flowers', .7, 1.6), (3.3, 'shrub', .5, 2.0)):
            l = g.buffer(-d_)
            if not l.is_empty: l = polys(l)[0].exterior; [put(kind, l.interpolate(s).x, l.interpolate(s).y, .18, s, s_) for s in np.arange(0, l.length - .5, k_)]
        prism(gm, c.buffer(min(2.2, r_ * .3), 10), .1, .62, hx('d8cdbb'), 5, toplayer=5); prism(gm, c.buffer(min(1.4, r_ * .2), 10), .6, 1.0, hx('b98a6c'), 5, toplayer=5); put(what, c.x, c.y, 1.0, 0)
        if r_ > 7: [put('palm', c.x + math.sin(a) * r_ * .52, c.y + math.cos(a) * r_ * .52, .15, a, .6) for a in (.6, 2.17, 3.74, 5.31)]
        print('island', x, z, 'radius', round(r_, 1))
ISLES = []
