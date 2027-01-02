# Part of bake_map.py (read in its scope) for an old market: bazaar = [[x, z, radius]...]. The lanes are map data; the rows of small shops beside them, the
# hawkers in front and the cloth over the lane are estimates, because the map has almost no outlines there.
BZ = unary_union([Point(b[:2]).buffer(b[2], 48) for b in Z['bazaar']])
def BAZAAR1():
    global LANES, PROM, STRIP
    R = random.Random(311); LANES = [(l, r['w']) for r in ground for l in lines(r['g'].intersection(BZ), 9)]; old = unary_union([p.buffer(.9) for p, _ in feet if p.intersects(BZ)]); new = []; n = 0
    for g, w in sorted(LANES, key=lambda q: -q[0].length):
        for sd in (-1, 1):
            s = 2.0
            while s < g.length - 7:
                k = R.choice([3, 4, 4, 5, 6]); ok = False
                while k >= 2 and not ok:
                    L = k * 3.05 + .3
                    if s + L < g.length + 1:
                        a, b = [np.array(g.interpolate(min(t, g.length)).coords[0]) for t in (s, s + L)]; d = (b - a) / (np.linalg.norm(b - a) or 1); o = np.array([d[1], -d[0]]) * sd; dep = R.choice([5, 5.6, 6.2]); q = quadbox((a + b) / 2 + o * (w / 2 + 3.1 + dep / 2), d, L, dep)
                        ok = np.linalg.norm(b - a) > L - .6 and asphalt.distance(q) > 2.3 and not old.intersects(q) and not any(q.distance(p) < .5 for p in new)
                    k -= not ok
                if ok: new.append(q); feet.append((q, dict(num_floors=R.choices([1, 2], [3, 2])[0], shop=True, **{'class': None}))); s += k * 3.05 + .3 + R.choice([.7, .7, 2.4]); n += k
                else: s += 3
    STRIP = unary_union([g.buffer(w / 2 + 3.3, cap_style='flat') for g, w in LANES]).buffer(2).buffer(-2).difference(asphalt); PROM = unary_union([globals().get('PROM', Polygon()), STRIP]); print('bazaar lanes', len(LANES), 'rows', len(new), 'shops', n)
def BAZAAR2():
    global CROWD, PROM
    R = random.Random(312); CROWD = globals().get('CROWD', []); PROM = unary_union([globals().get('PROM', Polygon()), STRIP]); nh = nc = 0
    for g, w in LANES:
        for sd in (-1, 1):
            for s in np.arange(2.5, g.length - 2, 2.9):
                p, q = g.interpolate(s), g.interpolate(s + .5); t = np.array([q.x - p.x, q.y - p.y]); t /= np.linalg.norm(t) or 1; o = np.array([t[1], -t[0]]) * sd; c = np.array([p.x, p.y]); u = c + o * (w / 2 + 1.05); bx = quadbox(u, t, 2.3, 1.5); near_ = SOLID.distance(Point(c + o * (w / 2 + 3.2)))
                if near_ > 2.5: continue
                if R.random() < .42 and free(bx):
                    k = R.choices(['thela_fruit', 'thela_veg', 'stall_a', 'stall_b', 'bike', 'scooter', 'gumti'], [5, 5, 1, 1, 1.2, 1.2, 1])[0]
                    if k in ('bike', 'scooter'):
                        for e in (-.4, .4): put(R.choice(['bike', 'scooter']), *(u + t * e), 0, math.atan2(-o[0], -o[1]) + R.uniform(-.1, .1), col=hx(R.choice(['7c1717', '1b1b1d', '18365f', '8a8f94'])), v=R.randrange(8))
                    else:
                        put(k, *u, 0, math.atan2(-o[0], -o[1]), (1, 1, 1) if 'thela' in k else .85, v=R.randrange(8)); nh += 1
                        for e in (-.6, .6):
                            if R.random() < .6: m = u + t * e - o * 1.25; CROWD.append([round(float(m[0]), 2), round(float(m[1]), 2), round(math.atan2(o[0], o[1]) + R.uniform(-.4, .4), 2), 0]); nc += 1
                    claim(bx)
                elif R.random() < .5: m = c + o * (w / 2 + 1.9); CROWD.append([round(float(m[0]), 2), round(float(m[1]), 2), round(R.uniform(0, 6.28), 2), 0]); nc += 1
        # strings of paper flags from side to side, high enough for a truck
        for s in np.arange(6, g.length - 4, 11):
            p, q = g.interpolate(s), g.interpolate(s + .5); t = np.array([q.x - p.x, q.y - p.y]); t /= np.linalg.norm(t) or 1; o = np.array([t[1], -t[0]]); c = np.array([p.x, p.y]); a, b = [c + o * sd * (w / 2 + 3.1) for sd in (-1, 1)]
            if max(SOLID.distance(Point(a)), SOLID.distance(Point(b))) > .8: continue
            wire((a[0], 5.0, a[1]), (b[0], 5.0, b[1]), .35); n = int(math.dist(a, b) / .38)
            for k in range(1, n):
                m = a + (b - a) * k / n; h = 5.0 - 1.4 * (k / n) * (1 - k / n) * 1.0; h1 = h - .3; e = (b - a) / math.dist(a, b) * .13; V = lambda v, y: (v[0], y, v[1]); col = hx(['e07a1f', 'f2c20f', 'c9302c', '2f8f4f', '2c6fb0', 'f0efe8'][k % 6]); P_ = np.array([V(m - e, h), V(m + e, h), V(m, h1)])
                for nn, tri in ((1, [[0, 1, 2]]), (-1, [[0, 2, 1]])): shell.add(P_, np.array([t[0] * nn, 0, t[1] * nn]), [(0, 0), (.26, 0), (.13, .3)], col, (9, 7), tri)
    print('hawkers', nh, 'people', nc)
