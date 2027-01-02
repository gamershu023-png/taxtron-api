# Part of bake_map.py (read in its scope): the garden on the lake's island with the seated statue, its platform, paths, flower beds, benches, and the gate of the causeway.
SP = Z['statue']
def ISLE(): # the land at the end of the causeway, without the causeway
    global LAND_ISLAND
    b = Point(SP['at']).buffer(46).difference(max(polys(water), key=lambda p: p.area)); b = b.buffer(-9.5).buffer(9.5); LAND_ISLAND = max(polys(b), key=lambda p: p.area); print('island', round(LAND_ISLAND.area), [round(v) for v in LAND_ISLAND.bounds])
def STATUE():
    R = random.Random(37); c = np.array(SP['at'], float); yaw = SP['yaw']; f = np.array([math.sin(yaw), math.cos(yaw)]); x_ = np.array([math.cos(yaw), -math.sin(yaw)]); P = lambda u, v: c + x_ * u + f * v; STONE, EDGE, RED = hx('dccdb2'), hx('efe5d0'), hx('b5603c')
    BL = lambda p, w, d, h, y=0: BLOCKS.append([round(float(p[0]), 2), round(float(p[1]), 2), round(float(yaw), 4), round(w, 2), round(d, 2), round(h, 2), round(y, 2)])
    isl = LAND_ISLAND; rnd = lambda r, n=12: Point(c).buffer(r, n)                 # lawn, a round court and a ring path
    court = rnd(13.5); path = isl.difference(isl.buffer(-4.6)).union(quadbox(P(0, 30), x_, 7, 46).intersection(isl)).union(court); lawn = polys(isl.buffer(-4.6).difference(path), 12)
    flat(gm, isl.buffer(.2).intersection(path.buffer(.6)), .155, STONE, 4)
    for g in lawn: prism(gm, g.buffer(.18), 0, .24, EDGE, 5); flat(gm, g, .262, hx('ffffff'), 6)
    for r, y0, y1, col in ((9.6, .1, .33, EDGE), (9.2, .33, .5, EDGE), (8.8, .5, .67, EDGE)): prism(gm, rnd(r), y0, y1, col, 5)
    prism(gm, rnd(6.9), .6, 2.3, RED, 5, topcol=EDGE); prism(gm, rnd(7.15), 2.1, 2.42, EDGE, 5); put('vivek', *c, 2.42, yaw); BL(c, 11.6, 11.6, 2.4)
    for a in range(4): q = a * math.pi / 8; BLOCKS.append([*[round(float(v), 2) for v in c], round(yaw + q, 4), 13.4, 5.4, 2.4, 0])
    BL(P(0, .6), 8, 6, 9, 2.4)
    for k in range(36):                                                          # marigolds round the base
        a = k * math.pi / 18; p = c + np.array([math.sin(a), math.cos(a)]) * 7.9
        if k % 9 not in (0,): put('flowers', *p, .67, a, .8)
    for g in lawn:
        e = g.buffer(-1.0)
        for e_ in polys(e, 3):
            for s in np.arange(1, e_.exterior.length, 2.4): p = e_.exterior.interpolate(s); put('flowers' if R.random() < .6 else 'shrub', p.x, p.y, .24, R.uniform(0, 6), R.uniform(.6, .9))
        b = g.bounds
        for _ in range(int(g.area / 14)):
            p = Point(R.uniform(b[0], b[2]), R.uniform(b[1], b[3]))
            if g.buffer(-2.2).contains(p) and free(p.buffer(1.5)) and p.distance(Point(c)) > 17 and abs(np.dot(np.subtract(p.coords[0], c), x_)) > 7: put(R.choice(['tree_ashoka', 'palm', 'tree_gulmohar', 'tree_small', 'palm']), p.x, p.y, .2, R.uniform(0, 6), R.uniform(.7, .95)); claim(p.buffer(2.6))
    for k in range(10):
        a = yaw + .45 + k * (2 * math.pi - .9) / 9; d = np.array([math.sin(a), math.cos(a)]); put('bench' if k % 2 else 'lamp_egg', *(c + d * 12.4), .155, math.atan2(-d[0], -d[1]))
    claim(isl); print('statue garden', round(isl.area), 'm2, lawns', len(lawn))
def GATE():
    for x, z, t in SP.get('gates', []): y = .15; put('gate_talab', x, z, y, t); x_ = np.array([math.cos(t), -math.sin(t)]); [BLOCKS.append([round(x + x_[0] * s * 3.4, 2), round(z + x_[1] * s * 3.4, 2), t, 1.5, 1.5, 4.8]) for s in (-1, 1)]; claim(quadbox((x, z), x_, 9, 2))
def STADIUM(): # stands of stone steps round the playing field of the map, with openings, floodlight masts at the corners
    x, z = Z['stadium']; g = min((p for r in table('land_use') if r['class'] == 'pitch' for p in polys(loc(r['geometry']))), key=lambda p: p.distance(Point(x, z))).convex_hull; c = g.centroid; r1 = math.sqrt(g.area / math.pi)
    global LANES; LANES = 1; cut = unary_union([LineString([(c.x, c.y), (c.x + math.sin(a) * 200, c.y + math.cos(a) * 200)]).buffer(2.6) for a in np.arange(.3, 6.4, math.pi / 4)] + [asphalt.buffer(3), SOLID.buffer(1.5)]); nt = 14; tot = 0
    flat(gm, g.buffer(3.6).difference(g).difference(cut.buffer(-.5)), .03, hx('b9764c'), 5)
    for i in range(nt):
        for p in polys(g.buffer(4 + .95 * (i + 1), 24).difference(g.buffer(4 + .95 * i, 24)).difference(cut), 2): prism(shell, p.simplify(.05), 0, .42 * (i + 1), hx('cfc6b4') if i % 2 else hx('bdb3a0'), 2)
    back = polys(g.buffer(4 + .95 * nt + .3, 24).difference(g.buffer(4 + .95 * nt, 24)).difference(cut), 1)
    for p in back: prism(shell, p, 0, .42 * nt + 1.0, hx('d9cdb4'), 2)
    for p in polys(g.buffer(4 + .95 * nt + .3, 12).difference(g.buffer(4, 12)).difference(cut), 20):
        tot += p.area; q = list(p.simplify(1.2).exterior.coords); L = p.minimum_rotated_rectangle; e = list(L.exterior.coords); k = max(range(2), key=lambda i: math.dist(e[i], e[i + 1])); t = np.subtract(e[k + 1], e[k]); w = np.linalg.norm(t); t /= w; n = round(w / 6) or 1
        for j in range(n): # short blocks along the bend
            m_ = np.array(L.centroid.coords[0]) + t * ((j + .5) / n - .5) * w; d = np.array([m_[0] - c.x, m_[1] - c.y]); s = LineString([(c.x, c.y), (c.x + d[0] * 3, c.y + d[1] * 3)]).intersection(p)
            if not s.is_empty: u = s.centroid; BLOCKS.append([round(u.x, 2), round(u.y, 2), round(math.atan2(d[0], d[1]), 4), round(w / n + .4, 2), round(s.length * .8, 2), 5, 0])
    flat(gm, quadbox((c.x, c.y), np.array([1., 0]), 3.2, 21), .045, hx('c9b184'), 5)                 # the cricket strip in the middle
    for k in (-1, 1): put('wickets', c.x, c.y + k * 9.6, .05, 0 if k < 0 else math.pi)
    claim(g.buffer(19)); print('stadium', round(g.area), 'm2, stands', round(tot), 'm2')
    for h in HALLS:                                                              # the sports hall: high walls with pilasters, a long band of glass, a vaulted roof of sheet metal
        if not Polygon(h.exterior).contains(Point(Z['arena'])): continue
        r = h.minimum_rotated_rectangle.buffer(-2, join_style='mitre'); q = list(r.exterior.coords); a, b, c_ = (np.array(v) for v in q[:3]); W_, D_ = np.linalg.norm(b - a), np.linalg.norm(c_ - b); ux, uz = (b - a) / W_, (c_ - b) / D_; top = 9.5
        prism(shell, r, 0, 2.2, hx('b5603c'), 5, top=False); prism(shell, r, 2.2, top, hx('e6dcc6'), 0, top=False); prism(shell, r.buffer(.25, join_style='mitre'), 7.0, 8.3, hx('3d5561'), 14, top=False); prism(shell, r.buffer(.9, join_style='mitre'), top - .1, top + .5, hx('c9783f'), 2, under=True)
        for k in range(4):
            e, f = np.array(q[k]), np.array(q[k + 1]); L = np.linalg.norm(f - e); n = int(L // 7); t = (f - e) / L
            for i in range(n + 1): prism(shell, quadbox(e + t * L * i / n, t, .8, 1.3), 0, top, hx('efe6d2'), 0, top=False)
        n = 14; Y = lambda u, v: top + .5 + 7.5 * max(0, 1 - (2 * u - 1) ** 2) ** .8 * max(0, 1 - (2 * v - 1) ** 2) ** .45; V = lambda u, v: (*(lambda p: (p[0], Y(u, v), p[1]))(a + ux * W_ * u + uz * D_ * v),)
        for i in range(n):
            for j in range(n): slope(shell, V(i / n, j / n), V((i + 1) / n, j / n), V((i + 1) / n, (j + 1) / n), V(i / n, (j + 1) / n), hx('a9b7bd') if i % 2 else hx('9fadb4'), 10)
        m_ = np.array(r.centroid.coords[0]); BLOCKS.append([round(m_[0], 2), round(m_[1], 2), round(math.atan2(uz[0], uz[1]), 4), round(W_, 2), round(D_, 2), 16, 0]); claim(r.buffer(2)); flat(gm, h.buffer(2).difference(asphalt), .04, hx('c8bda8'), 2)
