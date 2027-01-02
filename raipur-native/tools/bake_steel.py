# Part of bake_map.py (read in its scope) for a place beside the steel plant: steel = {gate: [x, z, yaw], loop: road id, works: [[kind, x, z, yaw, scale]...], cycles: [[x, z, yaw, bays]...]}.
# Only the edge of the plant's land is map data. What stands inside is our own, on purpose: a working plant is not copied. See docs/locations/bhilai-main-gate.md.
ST = Z['steel']; PLANT0 = unary_union([p for r in table('land_use') if r['class'] == 'industrial' for p in polys(loc(r['geometry']), 1000)]).intersection(box(-H - 90, -H - 90, H + 90, H + 90))
LOOP_ = unary_union([loc(s['geometry']) for s in table('segment') if s['id'].startswith(ST['loop'])]); YARD = LOOP_.convex_hull.buffer(16); PLANT = PLANT0.difference(YARD).buffer(-.5)
def INPLANT(s, g): return s['class'] in ('service', 'unknown', 'track', 'residential', 'unclassified') and not s['id'].startswith(ST['loop']) and g.intersection(WIDE).intersection(PLANT0).length > .35 * g.intersection(WIDE).length
def STEEL2():
    global CROWD, SMOKE
    R = random.Random(77); CROWD = globals().get('CROWD', []); gx, gz, gy = ST['gate']; ax = np.array([math.cos(gy), -math.sin(gy)]); fw = np.array([math.sin(gy), math.cos(gy)]); g0 = np.array([gx, gz])
    put('maingate', gx, gz, 0, gy); extra.append(quadbox(g0, ax, 47, 9))
    sv = NS + next(i for i, s in enumerate(real) if s.get('gate')); real[sv - NS]['used'] = True; put('frameboard', *(g0 + fw * 3.62), 8.05, gy, (5.1, 1.95, 1), v=sv)
    for s in (-1, 1): BLOCKS.extend([[round(float(c[0]), 1), round(float(c[1]), 1), round(-gy, 3), w, d, h] for c, w, d, h in ((g0 + ax * s * 2.5, 1.5, 2.2, 7), (g0 + ax * s * 12.3, 1.5, 2.2, 7), (g0 + ax * s * 17, 1.5, 2.2, 7), (g0 + ax * s * 20.6, 4.4, 4.6, 3.2), (g0 + ax * s * 14.7 + fw * 1.6, 3.2, .4, 1.3))])
    for k, x, z, yaw, s in ST['works']: put(k, x, z, 0, yaw, (s, s, s)); q = {'bfurnace': (68, 56), 'bstack': (11, 11), 'bcool': (42, 42), 'bmill': (49, 34), 'bholder': (34, 34), 'bgallery': (70, 12)}[k]; extra.append(quadbox((x, z), np.array([math.cos(yaw), -math.sin(yaw)]), q[0] * s, q[1] * s))
    # rows of mill bays fill the land behind, clear of the roads
    room = PLANT.difference(asphalt.buffer(58)).buffer(-6); nm = 0; u_, v_ = np.array([.7071, .7071]), np.array([.7071, -.7071]); big = [e for e in extra if e.area > 90]; yards = [e.buffer(9) for e in big]
    for j in range(-16, 17):
        i = -20
        while i < 20:
            n = R.choice([3, 4, 5, 6]); along = R.random() < .5
            for b in range(n):
                c = u_ * (i + b) * 48 + v_ * (j * 66 + 20); q = quadbox(c, u_, 48.5, 34)
                if not AREA.buffer(50).contains(Point(c)) or not room.contains(q) or any(y.intersects(q) for y in yards): continue
                put('bmill', *c, 0, -.785, (1, [.85, 1, 1.2, 1.35][(i + j) % 4], 1)); extra.append(q); nm += 1
            i += n + R.choice([1, 1, 2])
    SMOKE = [[round(x, 1), round({'bstack': 92, 'bcool': 64, 'bfurnace': 49}[k] * s, 1), round(z, 1), round({'bstack': 7, 'bcool': 24, 'bfurnace': 6}[k] * s, 1), {'bstack': 0, 'bcool': 1, 'bfurnace': 2}[k]] for k, x, z, yaw, s in ST['works'] if k in ('bstack', 'bcool', 'bfurnace')]
    extra.append(Point(max((c for g in lines(LOOP_) for c in g.coords), key=lambda c: math.hypot(*c))).buffer(24))   # room to turn round behind the gate
    for t in range(14, 76, 4):                                                   # low flower beds on the divider before the gate, so that its name stays in sight
        for a in (-2.2, 0, 2.2):
            c = g0 + fw * t + ax * a
            if median.buffer(-.9).contains(Point(c)): put('flowers' if (t // 4 + int(a)) % 2 else 'shrub', *c, .18, R.random() * 6, .5)
    extra.append(median.intersection(Point(g0 + fw * 20).buffer(62))); extra.append(PLANT.buffer(-40))                     # no palms before the gate, no scrub between the sheds
    print('mill bays', nm); nw = 0; W_ = unary_union([PLANT0.difference(YARD.buffer(8)), Polygon()]).difference(asphalt.buffer(7)).buffer(-3).buffer(3)             # the wall keeps off every road
    gatebox = quadbox(g0, ax, 47, 12)
    for p in polys(W_, 3000):
        for rg in (p.exterior, *p.interiors):
            l = rg.simplify(1.2); n = int(l.length // 3)
            for k in range(n):
                a, b = l.interpolate(k * 3), l.interpolate(min(l.length, k * 3 + 3)); m_ = ((a.x + b.x) / 2, (a.y + b.y) / 2); L = a.distance(b); P_ = Point(m_)
                if L < 1.5 or not AREA.contains(P_) or gatebox.intersects(P_): continue
                d = np.array([b.x - a.x, b.y - a.y]) / L; bx = quadbox(m_, d, L, .3)
                if asphalt.distance(bx) < 2 or SOLID.distance(bx) < .3: continue
                put('pwall', *m_, 0, math.atan2(-d[1], d[0]), (L / 3, 1, 1)); extra.append(bx); nw += 1
    nc = 0
    for x, z, yaw, bays in ST['cycles']:
        a = np.array([math.cos(yaw), -math.sin(yaw)]); f = np.array([math.sin(yaw), math.cos(yaw)])
        for b in range(bays):
            c = np.array([x, z]) + a * (b - (bays - 1) / 2) * 6
            if not free(quadbox(c, a, 6, 2.2)) or any(e.distance(Point(c)) < 1 for e in yards): continue
            put('cstand', *c, 0, yaw)
            for i in range(11):
                if R.random() < .84: put('cycle', *(c + a * (-2.6 + i * .52) + f * R.uniform(-.1, .1)), 0, yaw + R.uniform(-.05, .05), col=hx(R.choice(['1b1b1d', '1b1b1d', '7c1717', '1f4a2c', '18365f', '20808a'])), v=R.randrange(8)); nc += 1
            extra.append(quadbox(c, a, 6.2, 2.4))
    for x, z, yaw, k in ST.get('people', []): 
        for _ in range(k): CROWD.append([round(x + R.uniform(-5, 5), 2), round(z + R.uniform(-5, 5), 2), round(yaw + R.uniform(-.9, .9), 2), 0])
    print('plant wall', nw, 'cycles', nc)
