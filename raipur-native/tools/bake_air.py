# Part of bake_map.py (read in its scope): an airfield. Runway, taxiways, aprons, the line of the fence and the outline of the hall are map data;
# hall, tower, hangar, aircraft, lights and paint are our own design (docs/locations/nandini.md). Pieces: kit_air.py.
AIR = Z['air']; _in = [(r['class'], loc(r['geometry'])) for r in table('infrastructure') if r['subtype'] == 'airport']
RUN = next(g for c, g in _in if c == 'runway'); RA, RB = np.array(RUN.coords[0]), np.array(RUN.coords[-1]); RL = math.dist(RA, RB); RU = (RB - RA) / RL; RN = np.array([-RU[1], RU[0]]); RW = AIR['width']
STRIP = quadbox((RA + RB) / 2, RU, RL, RW); _in = [(('apron' if c == 'taxiway' and g.geom_type != 'LineString' else c), g) for c, g in _in]; APR = [p for c, g in _in if c == 'apron' for p in polys(g) if p.intersects(AREA)]; TAXI = unary_union([g.buffer(7, cap_style='flat') for c, g in _in if c == 'taxiway'] + [Point(q).buffer(16) for q in AIR.get('fillet', [])])
AIRF = next(polys(g)[0] for c, g in _in if c == 'airport'); TFOOT = min((p for p, _ in feet), key=lambda p: p.distance(Point(AIR['hall'])) - (p.area > 2500) * 1e-3 if p.area > 2500 else 1e9).minimum_rotated_rectangle
if 'mana' in AIR: exec(compile((HERE / 'bake_mana.py').read_text(), 'bake_mana.py', 'exec'))
AIRNO = unary_union([MPARK if 'mana' in AIR else min((p for p, _ in feet), key=lambda p: p.distance(Point(AIR['lot']))).buffer(1), STRIP.buffer(45), TAXI.buffer(8), TFOOT.buffer(1)] + [Polygon(q).buffer(0) for q in Z.get('lawns', [])] + [a.buffer(1) for a in APR] + [Point(q[:2]).buffer(q[2]) for q in AIR['clear']])
def LPAINT(g, y=.085, c='efeee6'): flat(gm, g, y, hx(c), 2)
def AIRPORT():
    at = lambda s, o: RA + RU * s + RN * o; seg = lambda s0, s1, o0, o1: Polygon([at(s0, o0), at(s1, o0), at(s1, o1), at(s0, o1)]); yw = lambda v: math.atan2(v[0], v[1]) % (2 * math.pi)
    def tiles(g, y, col, lay, step): # large surfaces in pieces, so that light and distance stay right
        b = g.bounds
        for x in np.arange(b[0], b[2], step):
            for z in np.arange(b[1], b[3], step): k = R.uniform(.965, 1.03); flat(gm, g.intersection(box(x, z, x + step, z + step)), y, hx(col) * k, lay)
    paved = unary_union([STRIP, TAXI] + APR); grass = AIRF.difference(unary_union([paved.buffer(.3), asphalt.buffer(1)] + [h['g'] for h in houses])).intersection(AREA.buffer(20))
    tiles(seg(-60, RL + 60, -RW / 2 - 4, RW / 2 + 4).difference(STRIP), .03, 'a09a88', 2, 40); tiles(grass, .012, 'f4e6a6', 6, 60)
    for s in np.arange(0, RL, 6): k = R.uniform(.94, 1.04); [flat(gm, seg(s, min(RL, s + 5.96), o, o + RW / 4 - .04), .05, hx('7d7e7b') * k * R.uniform(.97, 1.03), 2) for o in np.arange(-RW / 2, RW / 2 - .1, RW / 4)]     # slabs of concrete, as the map says
    tiles(TAXI.difference(STRIP).difference(unary_union(APR)), .045, '86857f', 2, 24); [tiles(a, .047, 'aaa69a', 2, 7.5) for a in APR]
    # runway paint: edges, centre line, threshold bars, numbers, aiming and touchdown marks, tyre marks
    for o in (-1, 1): LPAINT(seg(6, RL - 6, o * (RW / 2 - 1.2), o * (RW / 2 - .4)) if o > 0 else seg(6, RL - 6, -RW / 2 + .4, -RW / 2 + 1.2))
    for s in np.arange(110, RL - 130, 50): LPAINT(seg(s, s + 30, -.3, .3))
    FONT7 = {'0': 'abcdef', '5': 'afgcd', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '6': 'afgedc'}; SEG = dict(a=(0, 8, 3, 9), g=(0, 4, 3, 5), d=(0, 0, 3, 1), f=(0, 4, 1, 9), b=(2, 4, 3, 9), e=(0, 0, 1, 5), c=(2, 0, 3, 5))
    for e, no in ((0, AIR['no'][0]), (1, AIR['no'][1])):
        f = (lambda s0, s1, o0, o1: seg(s0, s1, o0, o1)) if e == 0 else (lambda s0, s1, o0, o1: seg(RL - s0, RL - s1, -o0, -o1))
        for k in range(4):
            for s in (-1, 1): LPAINT(f(8, 34, s * (2 + k * 3.1), s * (3.8 + k * 3.1)))
        for i, ch in enumerate(no): o0 = -4.4 + i * 5.4; LPAINT(unary_union([f(44 + y0, 44 + y1, o0 + x0, o0 + x1) for x0, y0, x1, y1 in (SEG[q] for q in FONT7[ch])]))
        for s in (-1, 1): LPAINT(f(250, 295, s * 5, s * 9)); [LPAINT(f(d, d + 22, s * 5, s * 7.4)) for d in (150, 400)]
        for _ in range(46): s = R.uniform(160, 420); o = R.choice([-1, 1]) * R.gauss(2.2, .5); flat(gm, f(s, s + R.uniform(18, 60), o, o + R.uniform(.25, .45)), .07, hx('4d4e4d'), 2)
    for s in np.arange(0, RL + 1, RL / round(RL / 48)):
        for o in (-1, 1): put('air_edge', *at(s, o * (RW / 2 + 1.6)), .03)
    for c, g in _in:
        if c == 'taxiway': LPAINT(LineString(g.coords).buffer(.09, cap_style='flat').difference(STRIP.buffer(-9)), .08, 'e2b32a'); [put('air_edge', *q, .03, col=hx('5f8fff')) for s in np.arange(20, g.length - 10, 24) for o in (-8, 8) for q in [np.array(g.interpolate(s).coords[0]) + o * np.array([-(g.coords[1][1] - g.coords[0][1]), g.coords[1][0] - g.coords[0][0]]) / g.length] if not STRIP.buffer(3).contains(Point(q)) and not any(a.contains(Point(q)) for a in APR)]
    for a in APR: LPAINT(a.buffer(-1.6).exterior.buffer(.08).difference(TAXI.buffer(1)), .08, 'e2b32a')
    for l in AIR['lines']: LPAINT(LineString(l).buffer(.09), .082, 'e2b32a')
    put('air_papi', *at(300, -RW / 2 - 14), .02, yw(-RU)); put('air_papi', *at(RL - 300, RW / 2 + 14), .02, yw(RU)); [put('air_sock', *q, 0, .6) for q in AIR['sock']]
    # the hall on the outline of the map, its front towards the town
    c = [np.array(q) for q in list(TFOOT.exterior.coords)[:4]]; C = sum(c) / 4; e = max((c[1] - c[0], c[2] - c[1]), key=np.linalg.norm); u = e / np.linalg.norm(e); n = np.array([u[1], -u[0]]); n = n if n @ (C - (RA + RB) / 2) > 0 else -n; u = np.array([n[1], -n[0]]); ya = yw(n); HC = C - n * 2.5
    print('hall', HC.round(1), 'yaw', round(ya, 3), 'size', round(np.linalg.norm(e), 1), round(TFOOT.area / np.linalg.norm(e), 1)); W3 = lambda x, z: HC + u * x + n * z
    if 'mana' in AIR: BIGHALL(C, u, n, ya, yw)
    else:
        put('air_hall', *HC, .05, ya); put('air_name', *W3(0, 21.6), 12.3, ya); gate_ = lambda G: [-30] + [v for g in G for v in (g - 3, g + 3)] + [30]
        def solid(x, z, w, d, h, y=0): BLOCKS.append([round(float(v), 2) for v in (*W3(x, z), ya, w, d, h, y)])
        BLOCKS.append([round(float(v), 2) for v in (*W3(0, 1.5), ya, 72, 33, .2, 0)])      # the floor
        for z, G in ((13, (-18, 0, 18)), (-13, (-15, 15))):
            g = gate_(G); [solid((a + b) / 2, z, b - a, .4, 7) for a, b in zip(g[::2], g[1::2])]; [solid(s * 33, z, 6, .5, 7) for s in (-1, 1)]; [solid(q + s * 2.1, z + .2, 1.7, .2, 3.4) for q in G for s in (-1, 1)]
        for s in (-1, 1): solid(s * 36, 0, .5, 26, 7)
        for x in np.arange(-30, 31, 12): [solid(x, z, .7, .7, 6) for z in (18.5, -15.6) + ((3.5,) if abs(x) < 25 else ())]
        for x in (-24, -18, -12, -6): solid(x, -1, 3.8, .9, 1.3); solid(x, -3.6, 3.8, 1, .8)
        solid(13, -4, 1.3, 4.3, 1.8); solid(-31, -6, 6, 2.4, 1.3); solid(27, 5, 5.6, 1, 1.4); solid(27, 2.8, 5.4, .5, 3); [solid(x + d, -4, .2, .6, 2.4) for x in (7, 9.6) for d in (-.5, .5)]; solid(-27, 10.5, 1.1, 1.1, 1); solid(21.5, 10.5, 1.1, 1.1, 1)
        for x in (16.5, 20, 23.5, 27): [put('air_seats', *W3(x, z), .2, ya + (0 if k % 2 else math.pi)) for k, z in enumerate((-10.4, -9.5, -6.2, -5.3))]; solid(x, -9.95, 2.5, 1.5, .8); solid(x, -5.75, 2.5, 1.5, .8)
        for i in range(7): put('air_trolley', *W3(-8 + i * .42, 15.4), .2, ya + math.pi / 2)
        for x in (-33, -27.5, 27.5, 33): put('lamp_egg', *W3(x, 25.5))
        # forecourt: paving, drop-off lane, islands with trees, covered car park
        fore = quadbox(W3(0, 30.5), u, 92, 25).union(quadbox(W3(0, 20), u, 78, 8)).difference(asphalt); flat(gm, fore, .03, hx('cbbfae'), 4); apron.extend(polys(fore)); lane_ = quadbox(W3(0, 26.5), u, 92, 7).difference(asphalt); flat(gm, lane_, .042, hx('77766f'), 2); LPAINT(unary_union([quadbox(W3(x, 26.5), u, 3, .14) for x in range(-42, 43, 7)]).difference(asphalt), .05)
        for x in np.arange(-39, 40, 6.5):
            if free(Point(W3(x, 37)).buffer(1)): put('tree_ashoka' if round(x) % 2 else 'palm', *W3(x, 37)); claim(Point(W3(x, 37)).buffer(1))
        lot = min((p for p, _ in feet), key=lambda p: p.distance(Point(AIR['lot']))).minimum_rotated_rectangle; lc = lot.centroid; q = list(lot.exterior.coords); e = max((np.subtract(q[1], q[0]), np.subtract(q[2], q[1])), key=np.linalg.norm); L_ = np.linalg.norm(e); t = e / L_; o = np.array([t[1], -t[0]]); lc = np.array([lc.x, lc.y]); big_ = quadbox(lc, t, L_, 15)
        flat(gm, big_.difference(asphalt), .03, hx('b9b3a5'), 2); prism(shell, quadbox(lc, t, L_, 9.6), 3.0, 3.16, hx('3c5f86'), 7, under=True, topcol=hx('2a3442')); apron.extend(polys(big_.difference(asphalt)))
        for s in np.arange(-L_ / 2 + .6, L_ / 2, 7.8):
            for k in (-1, 1): p = lc + t * s + o * k * 3.1; prism(shell, Point(p).buffer(.11, 2), 0, 3.0, hx('dfe3e4'), 7, top=False); BLOCKS.append([round(float(p[0]), 2), round(float(p[1]), 2), 0, .3, .3, 3, 0])
        for s in np.arange(-L_ / 2 + 2, L_ / 2 - 1, 2.6):
            for k in (-1, 1):
                if R.random() < .62: p = lc + t * s + o * k * 2.7; put('car' if R.random() < .8 else 'auto', *p, .03, yw(o * k) + R.uniform(-.05, .05), col=hx(R.choice(['e8e8e4', '7c1717', '18365f', '8a8f94', 'd8d8d6', '2c3a30'])) if True else 1)
        claim(big_); claim(quadbox(W3(0, 8), u, 94, 54))
    # tower, hangars, aircraft, vehicles
    def set_(k, q, w=0, d=0, h=0, off=0, y=.05): x, z, a = q; put(k, x, z, y, a); claim(Point(x, z).buffer(max(w, d) / 2 + 1)); v = np.array([math.sin(a), math.cos(a)]) * off; w and BLOCKS.append([round(float(t), 2) for t in (x + v[0], z + v[1], a, w, d, h, 0)])
    set_('air_tower', AIR['tower'], 9, 6, 4, 3.4, 0); BLOCKS.append([*AIR['tower'], 4.4, 4.4, 20, 0])
    for q in AIR['hangar']:
        put('air_hangar', *q[:2], .0, q[2]); x, z, a = q; f = np.array([math.sin(a), math.cos(a)]); l = np.array([f[1], -f[0]]); claim(Point(x, z).buffer(19)); [BLOCKS.append([round(float(v), 2) for v in (*(np.array([x, z]) + l * s * 12), a, .5, 26, 8, 0)]) for s in (-1, 1)]; BLOCKS.append([round(float(v), 2) for v in (*(np.array([x, z]) - f * 13), a, 24, .5, 9, 0)]); [BLOCKS.append([round(float(v), 2) for v in (*(np.array([x, z]) + f * 13.3 + l * s * 9.7), a, 4.8, .6, 6.6, 0)]) for s in (-1, 1)]
    for k, q in AIR['planes']: w, d = dict(mana_liner=(4, 36), air_turbo=(2.8, 24), air_jet=(1.9, 14), air_plane=(1.4, 7))[k]; set_(k, q, w, d, 3.4)
    for k, q in AIR['things']: w, d, h = dict(air_stairs=(1.5, 3.8, 1.8), air_carts=(1.5, 8, 1.3), air_fuel=(2.3, 7.6, 3), air_mast=(1, 1, 16), air_cone=(0, 0, 0))[k]; set_(k, q, w, d, h)
    globals().get('MANADBG') or ('mana' in AIR and print('fence over road', [(round(g.centroid.x), round(g.centroid.y), round(g.length)) for g in lines(AIRF.exterior.intersection(asphalt), 1)]))
    # wall round the field on the line of the map, with the gate where the road comes in
    for g in lines(AIRF.exterior.difference(unary_union([asphalt.buffer(1.2), *([TFOOT.buffer(1), shapely.affinity.translate(TFOOT, -.505 * 45, -.863 * 45)] if 'mana' in AIR else []), Point(AIR['gate'][:2]).buffer(9.2)])).intersection(AREA.buffer(30)), 2):
        cs = list(g.coords)
        for a, b in zip(cs, cs[1:]):
            a, b = np.array(a), np.array(b); L2 = math.dist(a, b); k = max(1, round(L2 / 12)); t = (b - a) / L2
            for i in range(k):
                m_ = a + t * L2 * (i + .5) / k; w = L2 / k; prism(shell, quadbox(m_, t, w, .22), 0, 2.1, hx('e6dcc6') * R.uniform(.95, 1.02), 1); prism(shell, quadbox(m_, t, w, .25), .0, .5, hx('b5623c'), 1, top=False); prism(shell, quadbox(a + t * L2 * i / k, t, .4, .4), 0, 2.4, hx('b5623c'), 1); BLOCKS.append([round(float(v), 2) for v in (*m_, math.atan2(t[0], t[1]) % (2 * math.pi), .35, w + .1, 2.5, 0)])
                for y in (2.3, 2.5, 2.7): prism(deco, quadbox(m_, t, w, .03), y, y + .03, hx('8a8d8e'), 8, top=False)
    x, z, a = AIR['gate']; put('air_gate', x, z, 0, a); f = np.array([math.sin(a), math.cos(a)]); l = np.array([f[1], -f[0]]); G = np.array([x, z])
    for s in (-1, 1): BLOCKS.append([round(float(v), 2) for v in (*(G + l * s * 7.4), a, 1.6, 1.6, 6, 0)])
    BLOCKS.append([round(float(v), 2) for v in (*(G - f * 2.5 + l * 5.3), a, 1.8, 2.4, 3, 0)])
    apron.extend(polys(unary_union([paved.buffer(1), seg(-60, RL + 60, -RW / 2 - 3, RW / 2 + 3)]))); apron.append(quadbox(W3(0, 1.5), u, 73, 34))
    for g in (STRIP.buffer(40), TAXI.buffer(8), *[q.buffer(1) for q in APR]): claim(g)
    for q in Z['game']['rides'] + [Z['game']['start']]: claim(Point(q[:2]).buffer(2.6))
