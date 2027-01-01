# Part of bake_map.py (read in its scope) for a ghat on a river: ghat = {bank: [[x, z], [x, z]], jhula: [[x, z], [x, z]], garden: [[x, z], [x, z]], deep}.
# The river's edge, roads and houses are map data. The course of the footbridge, its form, the steps and the garden are our own: the map does not have them.
GH = Z['ghat']
def BANKLINE(a, b): # the river's edge between two points, the short way
    e = RIVER.exterior; s, t = sorted((e.project(Point(a)), e.project(Point(b)))); g = substring(e, s, t)
    return g if g.length < e.length / 2 else linemerge([substring(e, t, e.length), substring(e, 0, s)])
def dirs(g, s): # a point on the bank, the direction along it, the direction to the water
    a, b, p = (np.array(g.interpolate(max(0, min(g.length, s + d))).coords[0]) for d in (-1.5, 1.5, 0)); t = (b - a) / np.linalg.norm(b - a); n = np.array([t[1], -t[0]]); return p, t, n if RIVER.contains(Point(p + n * 4)) else -n
def GHAT0(): # before the river is made: one flight of steps beside the other along the whole ghat, with low walls between them
    global GB; GB = BANKLINE(*GH['bank']).simplify(.6); k = max(1, round(GB.length / 21)); GH['flights'] = k
    for i in range(k): p, t, n = dirs(GB, (i + .5) * GB.length / k); RV.setdefault('steps', []).append([round(float(p[0]), 2), round(float(p[1]), 2), round(GB.length / k - 1.6, 2)])
    Z.setdefault('plazas', []).extend([list(p.exterior.coords) for p in polys(GB.buffer(GH.get('court', 13), cap_style='flat').difference(RIVER).difference(asphalt.buffer(.3)).difference(SOLID.buffer(.4)).buffer(-.5).buffer(.5), 12)])
def beam(m, p, q, w, h, col, lay=2): # a straight bar between two points in space
    p, q = np.array(p, float), np.array(q, float); d = q - p; L = np.linalg.norm(d); d /= L; s = np.cross(d, UP); s = s / np.linalg.norm(s) if np.linalg.norm(s) > 1e-3 else np.array([1., 0, 0]); u = np.cross(s, d); c = [s * a * w / 2 + u * b * h / 2 for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    for i in range(4): a, b = c[i], c[(i + 1) % 4]; n = a + b; n /= np.linalg.norm(n); P = [p + a, p + b, q + b, q + a]; f = np.dot(np.cross(P[1] - P[0], P[2] - P[0]), n) < 0; m.add(P, n, [(0, 0), (w, 0), (w, L), (0, L)], col, (9, lay), [[0, 1, 2], [0, 2, 3]] if f else [[0, 2, 1], [0, 3, 2]])
def JHULA(): # the hanging footbridge: a deck with a gentle rise, two cables, hangers, railings, lamps
    a, b = (np.array(q, float) for q in GH['jhula']); d = b - a; L = np.linalg.norm(d); d /= L; x_ = np.array([-d[1], d[0]]); yaw = math.atan2(d[0], d[1]); W = 1.2; rise = 1.3; Y = lambda s: .12 + rise * (1 - (2 * max(0, min(1, s / L)) - 1) ** 2); P = lambda s, u, y: (float(a[0] + d[0] * s + x_[0] * u), y, float(a[1] + d[1] * s + x_[1] * u))
    STEEL_, DECK, EDGE, CABLE = hx('e8862a'), hx('8f7a62'), hx('5b6166'), hx('3d4246'); n = round(L / 2.4); st = L / n; top, low_ = 9.1, 1.75; T0, T1 = 1.2, L - 1.2; cab = lambda s: low_ + Y(L / 2) + (top - low_ - Y(L / 2)) * (2 * (s - T0) / (T1 - T0) - 1) ** 2
    for k in range(n):
        s0, s1 = k * st, (k + 1) * st; y0, y1 = Y(s0), Y(s1)
        for j in range(8): # boards
            u0, u1 = s0 + st * j / 8, s0 + st * (j + .9) / 8; slope(shell, P(u0, -W, Y(u0)), P(u0, W, Y(u0)), P(u1, W, Y(u1)), P(u1, -W, Y(u1)), DECK * (1 - .1 * ((j * 3 + k) % 4) / 3), 5)
        slope(gm, P(s0, -W, y0 - .015), P(s0, W, y0 - .015), P(s1, W, y1 - .015), P(s1, -W, y1 - .015), DECK * .45, 2)   # in the ground mesh: this one carries the feet
        q = [P(s0, -W, y0 - .1), P(s0, W, y0 - .1), P(s1, W, y1 - .1), P(s1, -W, y1 - .1)]; shell.add(q, -UP, [(c[0], c[2]) for c in q], EDGE, (9, 2), [[0, 1, 2], [0, 2, 3]]); shell.add(q, -UP, [(c[0], c[2]) for c in q], EDGE, (9, 2), [[0, 2, 1], [0, 3, 2]])
        beam(shell, P(s0, -W - .12, y0 - .2), P(s0, W + .12, y0 - .2), .12, .2, EDGE)
        for u in (-W - .08, W + .08):
            beam(shell, P(s0, u, y0 - .12), P(s1, u, y1 - .12), .1, .3, STEEL_); beam(shell, P(s0, u, y0), P(s0, u, y0 + 1.12), .07, .07, STEEL_); beam(shell, P(s0, u, y0 + 1.12), P(s1, u, y1 + 1.12), .07, .06, STEEL_)
            for h in (.25, .47, .69, .91): beam(shell, P(s0, u, y0 + h), P(s1, u, y1 + h), .025, .025, hx('c9ced2'))
            if T0 < s0 < T1: beam(shell, P(s0, u, y0 + .05), P(s0, math.copysign(W + .5, u), cab(s0)), .035, .035, CABLE)
            put('jbulb', *P(s0, u, 0)[::2], y0 + 1.14, 0) if k % 2 == 0 and k else None
        m_ = (s0 + s1) / 2
        for u in (-1, 1): c = P(m_, u * (W + .1), 0); BLOCKS.append([round(c[0], 2), round(c[2], 2), round(yaw, 4), .12, round(st + .05, 2), 1.15, round(Y(m_), 2)])
    for u in (-W - .5, W + .5):
        N = 40; S = [T0 + (T1 - T0) * i / N for i in range(N + 1)]
        for s0, s1 in zip(S, S[1:]): beam(shell, P(s0, u, cab(s0)), P(s1, u, cab(s1)), .11, .11, CABLE)
        for i in range(1, N): put('jbulb', *P(S[i], u, 0)[::2], cab(S[i]) - .05, 0)
        for s0, e in ((T0, -5.6), (T1, L + 5.6)): beam(shell, P(s0, u, top), P(e, u * 1.25, .3), .11, .11, CABLE); c = np.array(P(e, u * 1.25, 0))[[0, 2]]; prism(shell, quadbox(c, x_, 1.1, 1.8), -.1, .75, hx('b9b1a3'), 2); BLOCKS.append([round(float(c[0]), 2), round(float(c[1]), 2), round(yaw, 4), 1.1, 1.8, 1.2, 0]); claim(Point(c).buffer(1.6))
    for s in (T0, T1):
        put('jtower', *P(s, 0, 0)[::2], .12, yaw)
        for u in (-2.05, 2.05): c = P(s, u, 0); BLOCKS.append([round(c[0], 2), round(c[2], 2), round(yaw, 4), 1.25, 1.5, 9, 0])
    for s, e in ((-.3, -1), (L + .3, 1)): # a short ramp, and two posts that keep vehicles off
        slope(gm, P(s - e * .5, -W, .12), P(s - e * .5, W, .12), P(s + e * 1.2, W, .01), P(s + e * 1.2, -W, .01), hx('b9b1a3'), 2)
        for u in (-.6, .6): c = P(s + e * 1.5, u, 0); prism(shell, Point(c[0], c[2]).buffer(.09, 4), 0, .95, hx('e8b41c'), 2); BLOCKS.append([round(c[0], 2), round(c[2], 2), 0, .18, .18, 1])
    global DECKBOX; DECKBOX = quadbox((a + b) / 2, x_, 7, L + 30); claim(DECKBOX); extra.append(quadbox((a + b) / 2, x_, 5.6, L + 8)); print('jhula', round(L, 1), 'm, hangers', n * 2)
def GHAT1(): # before the steps of RIVER1 are used by others
    JHULA()
    if 'garden' in GH:
        global GARDEN; e = BANKLINE(*GH['garden']); GARDEN = e.buffer(GH.get('deep', 34), cap_style='flat').difference(RIVER.buffer(3.3)).difference(SOLID.buffer(3)).difference(asphalt.buffer(1.6)).buffer(-3).buffer(3); GARDEN = unary_union([p for p in polys(GARDEN, 150)]); extra.append(GARDEN)
def GHAT2(): # what stands there
    global CROWD
    R = random.Random(23); CROWD = globals().get('CROWD', []); cnt = __import__('collections').Counter(); k = GH['flights']; st = GB.length / k; ns = 32; WL = LEVEL + .02; Yst = lambda v: -DEEP * math.floor(v / (BANK / ns)) / ns + .06
    for i in range(k + 1): # lamps, pavilions on the walls between the flights, flags
        p, t, n = dirs(GB, min(GB.length - .1, max(.1, i * st))); yaw = math.atan2(n[0], n[1]); q = p - n * 2.6; Q = Point(q)
        if DECKBOX.distance(Q) < 1.5: continue
        if i % 3 == 1 and free(Q.buffer(2.5)): put('chhatri', *q, 0, yaw); BLOCKS.extend([[round(float(q[0] + 1.72 * math.sin(a)), 2), round(float(q[1] + 1.72 * math.cos(a)), 2), 0, .25, .25, 2.6, .3] for a in [j * math.pi / 4 + math.pi / 8 for j in range(8)]]); BLOCKS.append([round(float(q[0]), 2), round(float(q[1]), 2), 0, 3.3, 3.3, .4, 0]); claim(Q.buffer(2.6)); cnt['chhatri'] += 1
        elif free(Q.buffer(.4)): put('lamp_egg', *(p - n * .9), .02, yaw); cnt['lamp'] += 1; claim(Q.buffer(.6))
    for i in range(k): # one flight after the other: umbrellas above, people on the steps, boats and lamps on the water
        p, t, n = dirs(GB, (i + .5) * st); yaw = math.atan2(n[0], n[1]); near = lambda q, r: DECKBOX.distance(Point(q)) < r
        for u in np.arange(-st / 2 + 2.5, st / 2 - 2, 3.6):
            q = p + t * u - n * R.uniform(1.8, 2.6)
            if R.random() < .5 and free(Point(q).buffer(1.5)) and not near(q, 1): put('chhata', *q, .02, yaw + R.uniform(-.25, .25)); BLOCKS.append([round(float(q[0]), 2), round(float(q[1]), 2), round(yaw, 3), 1.9, 1.5, .5]); claim(Point(q).buffer(1.5)); cnt['chhata'] += 1
        for u in np.arange(-st / 2 + 2, st / 2 - 1.6, 1.5):
            if R.random() < .62: v = R.choice([.8, 1.8, 3, 4.5, 6, 7.2]); q = p + t * (u + R.uniform(-.4, .4)) + n * v; CROWD.append([round(float(q[0]), 2), round(float(q[1]), 2), round(yaw + R.uniform(-.7, .7) + (math.pi if R.random() < .2 else 0), 2), round(Yst(v), 2)])
        wet = next((v for v in np.arange(3, 40, .25) if CHANNEL.contains(Point(p + n * v)) and bed(*(p + n * v)) < LEVEL - .12), None)
        if wet is None: continue
        for u in np.arange(-st / 2 + 1.6, st / 2 - 1, 2.5):
            q = p + t * u + n * (max(wet, BANK * .93) + 2.6)
            if R.random() < .55 and not near(q, 0) and SPAN.distance(Point(q)) > 4: put('nao_' + R.choice('abc'), *q, WL, yaw + R.uniform(-.2, .2)); cnt['boat'] += 1
        if i % 2 == 0 and not near(p, 6): q = p + n * 5.2; put('aarti', *q, round(Yst(5.9), 2), yaw); BLOCKS.append([round(float(q[0]), 2), round(float(q[1]), 2), round(yaw, 3), 2.3, 1.6, .9, round(Yst(5.9), 2)]); cnt['aarti'] += 1
        for _ in range(3): q = p + t * R.uniform(-st / 2, st / 2) + n * R.uniform(BANK + 8, BANK + 24); put('diyas', *q, WL, R.uniform(0, 6)); cnt['diyas'] += 1
    mid = RIVER.buffer(-BANK * 1.7)
    for _ in range(300): # boats out on the river
        if cnt['out'] >= GH.get('boats', 9): break
        q = Point(R.uniform(-H, H), R.uniform(-H, H))
        if mid.contains(q) and SPAN.distance(q) > 9 and DECKBOX.distance(q) > 6 and q.distance(GB) < 190: put('nao_' + R.choice('abc'), q.x, q.y, WL, R.uniform(0, 6)); cnt['out'] += 1
    for s_ in np.arange(6, GB.length - 4, 5.2): # sellers of flowers, coconuts, tea and toys on the land side of the lane
        p, t, n = dirs(GB, s_); yaw = math.atan2(n[0], n[1])
        for v in np.arange(9, 30, .5):
            q = p - n * v; b = quadbox(q, t, 3, 2.2)
            if asphalt.distance(Point(p - n * (v - 4))) < 3 and asphalt.distance(b) > 1.2 and free(b) and DECKBOX.distance(Point(q)) > 3 and all(math.dist(q, r_[:2]) > 5.5 for r_ in Z['game']['rides']) and math.dist(q, Z['game']['start'][:2]) > 4:
                if R.random() < .74: w = R.choice(['stall_a', 'stall_b', 'stall_c', 'thela_fruit', 'gumti', 'thela_veg']); put(w, *q, 0, yaw + R.uniform(-.1, .1)); claim(b); cnt['seller'] += 1; w.startswith('stall') and BLOCKS.append([round(float(q[0]), 2), round(float(q[1]), 2), round(yaw, 3), 2.6, 1.8, 2])
                break
    if 'garden' in GH:
        e = BANKLINE(*GH['garden']); cross = unary_union([LineString([p - n * 1, p - n * 60]) for p, t, n in (dirs(e, s) for s in np.arange(4, e.length, 30))]).buffer(1.5); g_ = GARDEN; path = unary_union([g_.difference(g_.buffer(-2.2)), cross.intersection(g_)]); beds = [p for p in polys(g_.difference(path).buffer(-.7).buffer(.7), 40)]
        flat(gm, path.union(g_.difference(unary_union(beds))), .03, hx('d6c7ab'), 4)
        for b in beds:
            prism(gm, b.buffer(.16), 0, .2, hx('efe5d0'), 5); flat(gm, b, .215, np.ones(3), 6); l = b.buffer(-.8)
            for p in polys(l, 3):
                for s in np.arange(.5, p.exterior.length, 1.9): c = p.exterior.interpolate(s); put('flowers' if int(s / 9) % 2 else 'shrub', c.x, c.y, .2, R.uniform(0, 6), R.uniform(.55, .8))
            c = b.representative_point() if not b.contains(b.centroid) else b.centroid; w = cnt['bed'] % 3; cnt['bed'] += 1
            if b.buffer(-4.2).contains(c):
                if w == 0: put('chhatri', c.x, c.y, .2, 0, 1.1); BLOCKS.append([round(c.x, 2), round(c.y, 2), 0, 3.4, 3.4, 3, 0])
                elif w == 1: put('tree_peepal', c.x, c.y, .2, 0, .8); [put('bench', c.x + 3.2 * math.sin(a), c.y + 3.2 * math.cos(a), .2, a) for a in (0, 1.57, 3.14, 4.71)]
                else: [put('palm', c.x + 2.6 * math.sin(a), c.y + 2.6 * math.cos(a), .2, a, .8) for a in (.5, 2.6, 4.7)]
            for _ in range(int(b.area / 45)):
                q = Point(R.uniform(*b.bounds[::2]), R.uniform(*b.bounds[1::2]))
                if b.buffer(-1.9).contains(q) and q.distance(c) > 6: put(R.choice(['tree_gulmohar', 'tree_ashoka', 'tree_small', 'tree_ashoka']), q.x, q.y, .18, R.uniform(0, 6), R.uniform(.65, .95)); cnt['tree'] += 1
        for l in polys(path, 5):
            for s in np.arange(2, l.exterior.length, 17):
                q = l.exterior.interpolate(s)
                if not any(b.distance(q) < .3 for b in beds) and SOLID.distance(q) > 1: put('lamp_egg', q.x, q.y, .03, R.uniform(0, 6)); cnt['gardenlamp'] += 1
        for _ in range(26):
            q = Point(R.uniform(*path.bounds[::2]), R.uniform(*path.bounds[1::2]))
            if path.buffer(-.5).contains(q): CROWD.append([round(q.x, 2), round(q.y, 2), round(R.uniform(0, 6), 2), .04])
        claim(GARDEN)
    for x, z, n_, r in GH.get('crowd', []):
        for _ in range(n_): a, d = R.uniform(0, 6.3), r * math.sqrt(R.random()); q = Point(x + d * math.sin(a), z + d * math.cos(a)); SOLID.distance(q) > .6 and asphalt.distance(q) > .5 and CROWD.append([round(q.x, 2), round(q.y, 2), round(R.uniform(0, 6), 2), .08])
    claim(GB.buffer(3.2)); print('ghat', round(GB.length), 'm', dict(cnt), 'people', len(CROWD))
