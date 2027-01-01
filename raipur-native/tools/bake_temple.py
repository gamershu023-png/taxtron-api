# Part of bake_map.py (read in its scope): temples and water tanks that the map names. Their place, size and plot are map data, the form is a general one (kit_temple.py).
TEMPLES = []; TANKS = []
def TEMPLE1(): # takes the named buildings out of the row of houses
    global houses
    for src, out in ((Z.get('temples', []), TEMPLES), (Z.get('tanks', []), TANKS)):
        for x, z, *o in src:
            p = Point(x, z); h = min(houses, key=lambda h: h['g'].distance(p))
            if h['g'].distance(p) > 12: print('no plot for', x, z); continue
            houses = [q for q in houses if q is not h]; out.append((h['g'], o[0] if o else None))
def slope(m, a, b, c, d, col, lay): # four corners in space, seen from above
    P = np.array([a, b, c, d], float); n = np.cross(P[2] - P[0], P[1] - P[0]); n /= np.linalg.norm(n)
    if n[1] < 0: P = P[::-1]; n = -n
    m.add(P, n, [(p[0], p[2]) for p in P], col, (9, lay), [[0, 1, 2], [0, 2, 3]])
def steps(m, c, f, x_, w, rise, run, col, n=None): # a flight of steps that can also be walked as a slope
    n = n or max(2, round(rise / .17)); V = lambda u, v, y: (c[0] + x_[0] * u + f[0] * v, y, c[1] + x_[1] * u + f[1] * v)
    for k in range(n):
        y0, y1 = rise * (1 - k / n), rise * (1 - (k + 1) / n); v0, v1 = run * k / n, run * (k + 1) / n; vm = v0 + (v1 - v0) * .72; ym = y0 + (y1 - y0) * .72
        for a, b, ya, yb, cc in ((v0, vm, y0, ym, col), (vm, v1, ym, y1, [e * .62 for e in col])): slope(m, V(-w / 2, a, ya + .004), V(w / 2, a, ya + .004), V(w / 2, b, yb + .004), V(-w / 2, b, yb + .004), cc, 5)
    for s in (-1, 1): q = Polygon([V(s * w / 2, 0, 0)[::2], V(s * (w / 2 + .3), 0, 0)[::2], V(s * (w / 2 + .3), run + .1, 0)[::2], V(s * w / 2, run + .1, 0)[::2]]); prism(m, q.buffer(0), 0, rise * .55, hx('d9cbb0'), 5)
def TEMPLE2():
    R = random.Random(5); BL = lambda p, yaw, w, d, h, y=0: BLOCKS.append([round(float(p[0]), 2), round(float(p[1]), 2), round(float(yaw), 4), round(w, 2), round(d, 2), round(h, 2), round(y, 2)]); n_ = 0
    for g, kind in TEMPLES:
        r = g.minimum_rotated_rectangle; c = np.array(r.centroid.coords[0]); q = list(r.exterior.coords); best = None
        for a, b in zip(q, q[1:]):
            t = np.subtract(b, a); L = np.linalg.norm(t); t = t / L; f = np.array([t[1], -t[0]]); D = abs(np.dot(np.subtract(a, c), f)) * 2
            if np.dot(np.add(a, b) / 2 - c, f) < 0: f = -f
            d = LineString([c + f * D / 2, c + f * (D / 2 + 25)]).intersection(asphalt); d = d.distance(Point(c + f * D / 2)) if not d.is_empty else 40; d += 6 if L / 7.4 < D / 12 * .6 else 0
            if best is None or d < best[0]: best = (d, f, L, D)
        _, f, W_, D_ = best; yaw = math.atan2(f[0], f[1]); x_ = np.array([math.cos(yaw), -math.sin(yaw)]); k = min(W_ / 7.4, D_ / 12.5); g_ = g.difference(asphalt.buffer(.1)); P = lambda u, v: c + x_ * u + f * v
        if k < .6:                                                               # room for a wayside shrine only
            k = min(1.5, max(.85, min(W_, D_) / 3)); flat(gm, g_, .03, hx('d8ccb8'), 5); b = quadbox(c, x_, 3.1 * k, 3.1 * k); prism(gm, b, 0, .32, hx('e6d3ae'), 5); put('shrine', *c, .32, yaw, k); BL(c, yaw, 2.1 * k, 2.1 * k, 4); claim(b); n_ += 1; continue
        k = min(k, 1.45); col = kind or ('mandir_a', 'mandir_a', 'mandir_c')[n_ % 3]; H_ = .68 * k; off = min(.9 * k, (D_ - 11.5 * k) / 2); O_ = lambda u, v: P(u * k, (v - .9) * k - off + .4 * k); pl = quadbox(O_(0, 0), x_, 6.9 * k, 10.1 * k); ST = hx('dccbaa')
        prism(gm, g_.difference(pl.buffer(-.1)), 0, .05, hx('d3c6b2'), 5); prism(gm, pl, 0, H_, hx('c9875a'), 5, top=False); prism(gm, pl.buffer(.06, join_style='mitre'), H_ - .12, H_ + .0, hx('efe3c8'), 5, top=False); flat(gm, pl.buffer(.06, join_style='mitre'), H_, ST, 5)
        put(col, *O_(0, 0), H_, yaw, k); steps(gm, O_(0, 5.05), f, x_, 3.0 * k, H_, 1.5 * k, ST); BL(O_(0, -2.3), yaw, 4.3 * k, 4.3 * k, 7, 0)
        for u, v in [(s * 2.45, v) for s in (-1, 1) for v in (.45, 4.2)] + [(-.95, 4.2), (.95, 4.2)]: BL(O_(u, v), yaw, .5 * k, .5 * k, 3.2 * k, H_)
        for s in (-1, 1): BL(O_(s * 2.45, 2.35), yaw, .15, 3.3 * k, .7, H_)
        claim(pl.buffer(.8)); claim(quadbox(O_(0, 6), x_, 4 * k, 3 * k)); n_ += 1
        for u, v, what in ((-.5, .5, 'tree_peepal'), (.5, .5, 'bench'), (.5, -.5, 'tree_ashoka'), (-.5, -.5, 'flowers')): # what stands in the yard
            p = c + x_ * u * (W_ - 3) + f * v * (D_ - 3); b = Point(p).buffer(1.3)
            if g.contains(b) and free(b) and pl.distance(b) > .5:
                if what == 'tree_peepal': prism(gm, Point(p).buffer(1.5, 8), 0, .5, hx('d97a3a'), 5, topcol=hx('e6dcc8')); BL(p, 0, 2.2, 2.2, .5)
                put(what, *p, .5 if what == 'tree_peepal' else .05, yaw, .8 if what == 'tree_peepal' else 1); claim(b)
    for g, _ in TANKS:
        c = np.array(g.centroid.coords[0]); k = min(1.2, max(.7, math.sqrt(g.area / math.pi) / 9)); flat(gm, g, .04, hx('bdb5a6'), 2); put('watertank', *c, .04, 0, k); claim(Point(c).buffer(7 * k))
        for i in range(10): a = i * math.pi / 5; BL(c + np.array([math.sin(a), math.cos(a)]) * 5.6 * k, 0, .7, .7, 12)
        BL(c, 0, .6, .6, 12)
    for x, z, L in Z.get('ghats', []):                                           # stone steps into a pond
        w = min(polys(water), key=lambda w: w.distance(Point(x, z))); e = w.exterior; s = e.project(Point(x, z)); a, b = np.array(e.interpolate((s - 4) % e.length).coords[0]), np.array(e.interpolate((s + 4) % e.length).coords[0]); m_ = np.array(e.interpolate(s).coords[0]); t = (b - a) / np.linalg.norm(b - a); f = np.array([t[1], -t[0]])
        if not w.contains(Point(m_ + f * 3)): f = -f
        yaw = math.atan2(f[0], f[1]); x_ = np.array([math.cos(yaw), -math.sin(yaw)]); G = hx('cdbb9c'); prism(gm, quadbox(m_ - f * 1.5, x_, L, 4.0), -.9, .17, G, 5)
        for i in range(5): prism(gm, quadbox(m_ + f * (.5 + .2 + .4 * i), x_, L, .4), -1.4, .17 - .17 * (i + 1), G if i % 2 else [v * .85 for v in G], 5)
        for s_ in (-1, 1): prism(gm, quadbox(m_ + f * .6 + x_ * s_ * (L / 2 + .35), x_, .7, 6), -1.4, .55, hx('d9825a'), 5); put('lamp_arm', *(m_ - f * 3 + x_ * s_ * (L / 2 - .5)), .0, yaw)
        for u in (-.3, .3): put('bench', *(m_ - f * 2.6 + x_ * u * L), .17, yaw)
        claim(quadbox(m_ - f * 1, x_, L + 2, 7))
    print('temples', n_, 'tanks', len(TANKS), 'ghats', len(Z.get('ghats', [])))
