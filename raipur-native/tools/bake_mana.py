# Part of bake_air.py: Raipur's airport at Mana. Outline of the hall, aprons, taxiways, car parks and the three jet bridges are map data; the looks are our own (docs/locations/mana.md). Pieces: kit_mana.py.
MPARKS = [p for r in table('infrastructure') if r['class'] == 'parking' for p in polys(loc(r['geometry'])) if p.area > 600 and AREA.contains(p)]; MPARK = unary_union(MPARKS + [Polygon()])
MBR = [loc(r['geometry']) for r in table('infrastructure') if r['class'] == 'bridge' and r['subtype'] == 'bridge' and r['geometry'] is not None]
MBR = [g for g in MBR if g.geom_type == 'LineString' and len(g.coords) == 3 and g.distance(TFOOT) < 3]
def BIGHALL(C, u, n, ya, yw):
    HC = C - n * 11; W3 = lambda x, z: HC + u * x + n * z; put('mana_hall', *HC, .05, ya); put('mana_name', *W3(0, 47.2), 12.6, ya); prism(shell, quadbox(W3(0, 46.7), u, 31, .5), 12.0, 12.45, hx('e07a1e'), 7, under=True)
    for s in (-1, 1): prism(shell, Point(W3(s * 15, 46.7)).buffer(.22, 3), 0, 12.0, hx('f4f4f1'), 7, top=False); BLOCKS.append([round(float(v), 2) for v in (*W3(s * 15, 46.7), 0, .5, .5, 6, 0)])
    def solid(x, z, w, d, h, y=0): BLOCKS.append([round(float(v), 2) for v in (*W3(x, z), ya, w, d, h, y)])
    solid(0, -6, 190, 70, .2); cuts = lambda G, e: [-e] + [v for g in G for v in (g - 3, g + 3)] + [e]
    for z, G in ((24, (-66, -40, -14, 14, 40, 66)), (-40, (-53, 53)), (6, (-27, 27))):
        g = cuts(G, 94); [solid((a + b) / 2, z, b - a, .5, 6) for a, b in zip(g[::2], g[1::2])]; z != 6 and [solid(q + s * 2.3, z, 1.6, .25, 3.5) for q in G for s in (-1, 1)]
    for s in (-1, 1):
        solid(s * 94, -8, .5, 64, 7); solid(s * 54.8, 10.4, 45.5, .9, 1.3); solid(s * 54.8, 8, 45.5, 1.2, 3); solid(s * 78, -26, 9, 1, 1.4); solid(s * 78, -29, 9, .6, 3.2); solid(s * 27 + 3.4, 2, 1.3, 4.3, 1.8)
        for d in (-1.7, .9): [solid(s * 27 + d + e, 2, .2, .6, 2.4) for e in (-.5, .5)]
        for k in range(7): [solid(s * (8 + 12 * k), z, .9, .9, 6) for z in (-17, 15)]; solid(s * (16 + 13 * k), 37, 1.3, 1.3, 6)
    solid(0, -12, 26, 17, .9)
    for x in [s * (40 + 3.5 * k) for s in (-1, 1) for k in range(8)]:
        for k, z in enumerate((-22.4, -21.5, -12.4, -11.5)): put('air_seats', *W3(x, z), .2, ya + (0 if k % 2 else math.pi))
        solid(x, -21.95, 2.5, 1.5, .8); solid(x, -11.95, 2.5, 1.5, .8)
    for s in (-1, 1): [put('air_trolley', *W3(s * 50 + i * .42, 27), .2, ya + math.pi / 2) for i in range(9)]
    for x in np.arange(-11.4, 11.5, 1.9): # the bed under the dome: a low hedge round it, flowers and palms between the figures
        for z in (-19.3, -4.7): put('flowers' if round(x * 10) % 4 else 'shrub', *W3(x, z), .66, R.uniform(0, 6), R.uniform(.55, .75))
    for x, z in ((-10.5, -8), (-1, -16.5), (10.5, -16), (2.2, -8)): put('palm', *W3(x, z), .66, R.uniform(0, 6), R.uniform(.5, .62))
    for x, z in ((-9, -16), (-2, -10), (0, -13), (4, -10.5), (3.2, -17), (10, -12)): put(R.choice(['shrub', 'flowers']), *W3(x, z), .66, R.uniform(0, 6), R.uniform(.6, .9))
    # the way in front: paving, lamps, palms, the iron figures
    fore = quadbox(W3(0, 40), u, 204, 34).difference(asphalt); flat(gm, fore, .03, hx('cbbfae'), 4); apron.extend(polys(fore)); claim(quadbox(W3(0, 5), u, 196, 104))
    for x in np.arange(-96, 97, 9.6):
        q = W3(x, 53.5)
        if free(Point(q).buffer(1)) and abs(x) > 8: put('palm' if round(x) % 2 else 'tree_ashoka', *q); claim(Point(q).buffer(1))
    for x in np.arange(-90, 91, 20):
        q = W3(x, 50)
        if not asphalt.buffer(.6).contains(Point(q)): put('lamp_egg', *q, .03); BLOCKS.append([round(float(v), 2) for v in (*q, 0, .3, .3, 3, 0)])
    for q in AIR['mana']['art']: put('mana_art', *q, .03, ya); claim(Point(q).buffer(4)); BLOCKS.append([round(float(v), 2) for v in (*q, 0, 5.4, 5.4, 3, 0)])
    claim(quadbox(W3(0, 62), u, 206, 46))
    # jet bridges: a fixed corridor from the hall, then the part that moves, and an aircraft at two of three
    for i, g in enumerate(sorted(MBR, key=lambda g: g.coords[0][0])):
        a, b, e = (np.array(q) for q in g.coords); a, e = (a, e) if Point(a).distance(TFOOT) < Point(e).distance(TFOOT) else (e, a); a = a + n * 4; t = b - a; L2 = np.linalg.norm(t); t = t / L2; prism(shell, quadbox((a + b) / 2, t, L2, 2.9), 3.3, 6.5, hx('eceeec'), 7, under=True); k = quadbox((a + b) / 2, t, L2 - .6, 2.96); prism(shell, k, 4.6, 5.7, hx('4a6474'), 7, top=False)
        for s in (.3, .8): p = a + t * L2 * s; prism(shell, Point(p).buffer(.35, 3), 0, 3.3, hx('cfd3d2'), 7, top=False); BLOCKS.append([round(float(v), 2) for v in (*p, 0, .8, .8, 4, 0)])
        d = (e - b) / np.linalg.norm(e - b); ba = yw(d); put('mana_bridge', *b, .0, ba); p = b + d * 21.5; BLOCKS.append([round(float(v), 2) for v in (*p, ba, 4.4, 1.3, 3.6, 0)]); BLOCKS.append([round(float(v), 2) for v in (*b, ba, 4.6, 4.6, 4, 0)]); print('jet bridge', b.round(1), 'length', round(float(np.linalg.norm(e - b)), 1))
        if i != 1:
            f = n; left = np.array([f[1], -f[0]]); c = b + d * 31 - left * 2.25 - f * 13.6; put('mana_liner', *c, .05, yw(f)); claim(Point(c).buffer(22)); BLOCKS.append([round(float(v), 2) for v in (*c, yw(f), 3.6, 34, 6, 0)]); [BLOCKS.append([round(float(v), 2) for v in (*(c + left * s * 5.6 + f * 3.4), yw(f), 2.2, 4.4, 3, 0)]) for s in (-1, 1)]
            put('air_carts', *(c + left * 7.5 - f * 9), .05, yw(f) + 1.2); put('air_stairs', *(c + left * 4.1 - f * 12.6), .05, yw(-left)) if i else put('air_fuel', *(c - left * 9 + f * 9), .05, yw(f))
    # the garden between the car parks and the hall: rows of trees along its edge, beds of flowers, groups of trees inside
    for g in [q for p in Z['lawns'] for q in polys(Polygon(p).buffer(0).difference(asphalt.buffer(4)).difference(MPARK.buffer(1)))]:
        for d, kinds, step in ((3, ('tree_gulmohar', 'palm'), 13), (7.5, ('flowers', 'shrub', 'flowers'), 3.2)):
            for r_ in [q.exterior for q in polys(g.buffer(-d))]:
                for i, s in enumerate(np.arange(0, r_.length, step)):
                    q = r_.interpolate(s)
                    if free(q.buffer(.5)): put(kinds[i % len(kinds)], q.x, q.y, .05, R.uniform(0, 6), R.uniform(.85, 1.15)); claim(q.buffer(.6))
        for _ in range(int(g.area / 260)):
            x0, z0, x1, z1 = g.bounds; q = Point(R.uniform(x0, x1), R.uniform(z0, z1))
            if g.buffer(-10).contains(q) and free(q.buffer(2.5)): put(R.choice(['tree_gulmohar', 'tree_neem', 'tree_small', 'palm', 'tree_ashoka']), q.x, q.y, .05, R.uniform(0, 6), R.uniform(.8, 1.2)); claim(q.buffer(2.5))
        print('garden', round(g.area))
    # car parks: stone grid with grass, rows of cars, a tree now and then
    for p in MPARKS:
        q = list(p.minimum_rotated_rectangle.exterior.coords); e = max((np.subtract(q[1], q[0]), np.subtract(q[2], q[1])), key=np.linalg.norm); t = e / np.linalg.norm(e); o = np.array([t[1], -t[0]]); c = np.array(p.centroid.coords[0]); L2 = np.linalg.norm(e); g = p.difference(asphalt); flat(gm, g, .03, hx('a9ab8c'), 4); apron.extend(polys(g)); k = 0
        for r_ in np.arange(-140, 141, 16):
            for s in np.arange(-L2 / 2, L2 / 2, 2.7):
                for w in (-2.6, 2.6):
                    v = c + o * (r_ + w) + t * s; b_ = quadbox(v, t, 2.2, 4.6)
                    if not g.buffer(-.8).contains(b_): continue
                    k += 1
                    if R.random() < .42: put('car' if R.random() < .86 else 'auto', *v, .03, yw(o * (1 if w > 0 else -1)) + R.uniform(-.05, .05), col=hx(R.choice(['e8e8e4', '7c1717', '18365f', '8a8f94', 'd8d8d6', '2c3a30'])))
            for s in np.arange(-L2 / 2 + 4, L2 / 2, 19):
                v = c + o * r_ + t * s
                if g.buffer(-3).contains(Point(v)): put('tree_small', *v, .0)
        claim(p); print('car park', round(p.area), 'places', k)
    return
