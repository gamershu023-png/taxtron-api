# Part of bake_map.py (read in its scope): the round cricket stadium. Round plan, eleven ramp towers, field and car parks are map data; heights and looks are our own (docs/locations/parsada.md).
# The lower stand, the gallery behind it (8 m up) and the ramps can be walked and driven. Pieces: kit_bowl.py, one bay = 6 degrees.
import sys; sys.path.insert(0, str(HERE)); import ramp as H_
BW = Z['bowl']; BC = np.array(BW['at'], float); BN = 60; BT = math.tan(math.radians(3)); BTOP = 8.05
def BRING(r): q = r / math.cos(math.radians(3)); return Polygon([(BC[0] + q * math.sin(math.radians(6 * k + 3)), BC[1] + q * math.cos(math.radians(6 * k + 3))) for k in range(BN)])
_rings = [p for r in table('building') for p in polys(loc(r['geometry'])) if Polygon(p.exterior).contains(Point(BC)) and p.area > 5000]
BTOWER = [np.array(q.centroid.coords[0]) for p in _rings for q in polys(Polygon(p.exterior).difference(Point(BC).buffer(126, 60)), 150) if q.area / q.minimum_rotated_rectangle.area < .9]
BPARK = [p for r in table('infrastructure') if r['class'] == 'parking' for p in polys(loc(r['geometry'])) if p.area > 900 and AREA.contains(p)]
def BOWL():
    R = random.Random(11); yw = lambda v: math.atan2(v[0], v[1]) % (2 * math.pi); blk = lambda p, a, w, d, h, y=0: BLOCKS.append([round(float(v), 2) for v in (p[0], p[1], a % (2 * math.pi), w, d, h, y)])
    W, CO = hx('f4f4ee'), hx('cfc8b8'); F = lambda k: np.array([math.sin(math.radians(6 * k)), math.cos(math.radians(6 * k))]); X = lambda f: np.array([f[1], -f[0]]); gaps = BW['gates']; near = BRING(150).difference(asphalt)
    flat(gm, near.difference(BRING(118)), .03, hx('cdbfa8'), 4); apron.extend(polys(near)); claim(BRING(147)); print('ramp towers', len(BTOWER), [tuple(np.round(t - BC)) for t in BTOWER])
    # ---- the field: two greens in rings, rope, inner circle, strip, sight screens
    f0 = BRING(83.9); flat(gm, f0.difference(Point(BC).buffer(77, 40)), .03, hx('b9a884'), 5)
    for i, r in enumerate(range(77, 0, -7)): flat(gm, Point(BC).buffer(r, 30).difference(Point(BC).buffer(max(.01, r - 7), 30)), .035, hx('cfeaa8' if i % 2 else 'b2d68a'), 6)
    circ = lambda r, w: Point(BC).buffer(r, 40).exterior.buffer(w); flat(gm, circ(74, .14), .05, W, 2); bx = lambda x0, z0, x1, z1: box(BC[0] + x0, BC[1] + z0, BC[0] + x1, BC[1] + z1)
    for a in np.arange(0, 2 * math.pi, math.pi / 24): q = BC + 27.4 * np.array([math.sin(a), math.cos(a)]); flat(gm, Point(q).buffer(.16, 6), .05, W, 2)
    flat(gm, bx(-15, -12, 15, 12), .04, hx('dbe8a8'), 6)
    for i in range(-3, 4): flat(gm, bx(i * 3.4 - 1.55, -10.9, i * 3.4 + 1.55, 10.9), .05, hx('cdb684' if i == 0 else 'b9bd84' if i % 2 else 'c3b98a'), 5)
    for k in (-1, 1): put('wickets', BC[0], BC[1] + k * 10.06, .06, 0 if k < 0 else math.pi); flat(gm, unary_union([bx(-1.5, k * 8.84 - .04, 1.5, k * 8.84 + .04), bx(-1.3, k * 10.06 - .04, 1.3, k * 10.06 + .04)]), .06, W, 2); prism(shell, bx(-8, k * 78 - .1, 8, k * 78 + .1), .3, 6.5, W, 7); blk((BC[0], BC[1] + k * 78), 0, 16, .4, 6)
    wedge = lambda k, r0, r1: quadbox(BC + F(k) * (r0 + r1) / 2, X(F(k)), 2 * (r0 + .2) * BT, r1 - r0)
    boards = ['1f5fa8', 'e8862e', '2c8a48', 'f4f4ee', '7c1717', 'f0c42a']                            # low boards behind the rope, colours only
    for k in range(BN):
        if k in gaps or min(k, BN - k) < 2 or abs(k - 30) < 2: continue
        t = X(F(k)); w = 2 * 79.2 * BT
        for j in range(2): prism(shell, quadbox(BC + F(k) * 79.2 + t * (j - .5) * w / 2, t, w / 2 - .06, .12), .05, .95, hx(boards[(k * 2 + j) % 6]), 7)
        blk(BC + F(k) * 79.2, yw(F(k)), w, .2, 1.1)
    # ---- lower stand: 19 steps one can walk on, cut by the four ways in
    cut = unary_union([wedge(k, 80, 101.2) for k in gaps]); JN = 19; top = 1.2 + .38 * 18; rim = [BRING(84 + .9 * i) for i in range(JN + 1)]; CC = [hx('cfc8b8'), hx('c2baa8')]
    for i in range(JN):
        y1 = 1.2 + .38 * i; y0 = 0 if i == 0 else y1 - .38; ins, out = rim[i].exterior, rim[i + 1].exterior
        for p in polys(rim[i + 1].difference(rim[i]).difference(cut), 1):
            p = shapely.geometry.polygon.orient(p, 1); flat(gm, p, y1, CC[i % 2], 2); c = list(p.exterior.coords); u = 0
            for a, b in zip(c, c[1:]):
                m_ = Point((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); u += math.dist(a, b)
                if m_.distance(ins) < .03: wall(gm, a, b, y0, y1, hx('1f5fa8') if i == 0 else CC[i % 2], 2, u0=u)
                elif m_.distance(out) > .03 and math.dist(a, b) > .3: wall(shell, a, b, 0, y1, hx('e6dfce'), 0, u0=u); blk((m_.x, m_.y), math.atan2(b[0] - a[0], b[1] - a[1]), .2, math.dist(a, b) + .05, y1)
    # ---- gallery behind it, the walls below, the ways through
    flat(gm, BRING(121.2).difference(BRING(101.1)), BTOP, hx('cbbfa8'), 4)
    cols = [] 
    for k in range(BN):
        f, t = F(k), X(F(k)); yaw = yw(f); o = BC + f * 121; gate = k in gaps; put('bw_gate' if gate else 'bw_frame', *o, 0, yaw); put(('bw_up_a', 'bw_up_b', 'bw_up_c')[(k // 4) % 3], *o, 0, yaw); w = 2 * 118 * BT
        if min(abs(k - s) for s in BW['screens']) > 1: put('bw_roof', *o, 0, yaw)
        e = BC + f * 120 + t * -(120 * BT); blk(e, yaw, .9, .9, 7.5); cols.append(e); e = BC + f * 119.6 - t * 119.6 * BT; blk(e, yaw, .8, .8, 3, BTOP); e = BC + f * 106.8 - t * 106.8 * BT; blk(e, yaw, .7, .7, 3, BTOP)
        if not gate: put('bw_low', *o, 0, yaw); blk(BC + f * 118, yaw, w + .1, .4, 7.5)
        else:
            for s in (-1, 1): # side walls of the way in
                a, b = BC + f * 101 + t * s * 101 * BT, BC + f * 118 + t * s * 118 * BT; q = (a + b) / 2; d = (b - a) / math.dist(a, b); prism(shell, quadbox(q, d, 17, .4), 0, 7.6, hx('e6dcc8'), 0, top=False); prism(shell, quadbox(q, d, 17, .44), 0, .9, hx('b5623c'), 5, top=False); blk(q, math.atan2(d[0], d[1]), .4, 17, 7.5)
                put('bulb', *(q - t * s * 1.5), 7.3) if 'bulb' in KI else None
            flat(shell, quadbox(BC + f * 109.5, t, 2 * 118 * BT, 17), 7.55, CO, 2, False); p = quadbox(BC + f * 101.15, t, 2 * 101 * BT, .25); prism(shell, p, 7.4, BTOP + 1.05, W, 7, under=True); blk(BC + f * 101.15, yaw, 2 * 101 * BT, .25, 1.05, BTOP); prism(shell, quadbox(BC + f * 121.5, t, 2 * 121 * BT, .3), 6.4, 7.5, hx('e07a1e'), 7, under=True)
        if k % 2 == 0 and k not in gaps and (k - 1) % BN not in gaps: # steps up through the seats, on the edge of the bay
            g = -(F(k) + F(k - 1)) / np.linalg.norm(F(k) + F(k - 1)); s_ = X(g); V = lambda u, v, y: (*(lambda q: (q[0], y, q[1]))(BC - g * (81.4 + v) + s_ * u),); LEN = 19.75; Y = lambda v: min(top, 1.2 * v / 2.75 if v < 2.75 else 1.2 + .38 * (v - 2.75) / .9); N = 42
            for j in range(N):
                v0, v1 = LEN * j / N, LEN * (j + 1) / N; vm = v0 + (v1 - v0) * .28
                for p, q, c in ((v0, vm, 'a59b86'), (vm, v1, 'f0e2b8')): slope(gm, V(-.72, p, Y(p) + .02), V(.72, p, Y(p) + .02), V(.72, q, Y(q) + .02), V(-.72, q, Y(q) + .02), hx(c), 2)
            for s in (-1, 1): a, b, c, d = V(s * .72, 0, .0), V(s * .72, 2.75, 1.22), V(s * .72, 2.75, 0), V(s * .72, 0, 0); gm.add([a, b, c] if s < 0 else [a, c, b], np.array([s_[0] * s, 0, s_[1] * s]), [(0, 0), (2.7, 1.2), (2.7, 0)], hx('b8ae9a'), (9, 2), [[0, 1, 2]])
    # ---- ramp towers: 2.5 turns up to the gallery
    bridges = []
    for c in BTOWER:
        f = (c - BC) / np.linalg.norm(c - BC); t = X(f); yaw = yw(f); c = BC + f * 134.5; put('bw_tower', *c, 0, yaw); P = lambda r, a, y: (*(lambda q: (q[0], y, q[1]))(c + t * r * math.sin(a) + f * r * math.cos(a)),); A = H_.helix(20)
        for a, b in zip(A, A[1:]):
            ya, yb = H_.height(a) + .01, H_.height(b) + .01; mid = (a + b) / 2; slope(gm, P(H_.R0, a, ya), P(H_.R1, a, ya), P(H_.R1, b, yb), P(H_.R0, b, yb), hx('b9b3a6' if int(mid * 20 / math.pi) % 2 else 'aea799'), 2)
            if not H_.open_(mid): q = P(H_.R1 + .1, mid, 0); e = np.subtract(P(H_.R1, b, 0), P(H_.R1, a, 0)); blk((q[0], q[2]), math.atan2(e[0], e[2]), .25, np.linalg.norm(e) + .1, 1.2 + (yb - ya), ya) if ya > .3 else None
        for a in np.arange(0, 2 * math.pi, math.pi / 4): blk(c + t * 3.55 * math.sin(a) + f * 3.55 * math.cos(a), yaw + a, 3.1, .9, 12)
        for k in range(7): a = .35 + k * 4.75 / 6; blk(c + (t * math.sin(a) + f * math.cos(a)) * (H_.R1 + .3), yaw, .5, .5, 3)
        e = P((H_.R0 + H_.R1) / 2, H_.END, 0); blk((e[0], e[2]), yaw + H_.END, .25, 5.3, 1.2, BTOP)        # the end of the landing
        br = quadbox(BC + f * 124.7, t, 5.4, 9.4); q = br.difference(BRING(121.1)).difference(Point(c).buffer(4.1)); flat(gm, q, BTOP + .005, hx('cbbfa8'), 4); flat(shell, q, BTOP - .4, CO, 2, False); bridges.append(br.buffer(.2))
        for s in (-1, 1): m_ = BC + f * 123.4 + t * s * 2.75; prism(shell, quadbox(m_, f, 4.4, .16), BTOP - .5, BTOP + 1.1, W, 7, under=True); blk(m_, yaw, .2, 4.4, 1.1, BTOP)
    bridges = unary_union(bridges)
    for k in range(BN * 4): # parapet of the gallery, open where a bridge arrives
        a0 = math.radians(6 * (k + .5) / 4 - 3); f = F(k // 4); t = X(f); u = ((k % 4) - 1.5) / 4 * 2 * 121 * BT; m_ = BC + f * 121 + t * u; w = 2 * 121 * BT / 4; p = quadbox(m_, t, w, .2)
        for j in range(3):
            n_ = m_ + t * (j - 1) * w / 3; p = quadbox(n_, t, w / 3, .2)
            if not bridges.intersects(Point(n_)): prism(shell, p, BTOP, BTOP + 1.05, W, 7); prism(shell, quadbox(n_, t, w / 3, .24), BTOP + .35, BTOP + .5, hx('1f5fa8'), 7); j == 1 and blk(m_, yw(f), w, .25, 1.05, BTOP)
    # ---- main building to the south, score boards, floodlights, garden, car parks
    f = F(0); put('bw_front', *(BC + f * 122.2), 0, yw(f)); q = BC + f * 129; blk(q, yw(f), 44, 13, 15); put('bw_name', *(BC + f * 136.4), 16.4, yw(f))
    for k in BW['screens']: f = F(k); put('sd_score', *(BC + f * 119.5), 19.6, yw(-f), (1.5, 1.25, 1.2))
    for a in (40, 140, 220, 320):
        f = np.array([math.sin(math.radians(a)), math.cos(math.radians(a))]); p = BC + f * 152
        while asphalt.distance(Point(p)) < 4 or min(math.dist(p, c) for c in BTOWER) < 16: a += 2; f = np.array([math.sin(math.radians(a)), math.cos(math.radians(a))]); p = BC + f * 152
        put('sd_flood', *p, 0, yw(-f), (1.5, 1.5, 1.5), v=99); blk(p, 0, 6.6, 6.6, 12); claim(Point(p).buffer(6)); print('floodlight', np.round(p - BC))
    yard = BRING(150).exterior
    for s in np.arange(0, yard.length, 9):
        q = yard.interpolate(s)
        if free(q.buffer(.8), True) and not unary_union(BPARK).buffer(1).contains(q): put(('tree_ashoka', 'palm', 'lamp_egg')[int(s / 9) % 3], q.x, q.y, 0, yw(BC - np.array([q.x, q.y]))); claim(q.buffer(.9))
    global CROWD; CROWD = globals().get('CROWD', [])
    for k in range(0, BN, 2): # people on the gallery looking at the field, and at the ways in
        for r, y in ((102, BTOP), (118, BTOP)):
            if R.random() < .7: a = math.radians(6 * k + R.uniform(-2, 2)); g = np.array([math.sin(a), math.cos(a)]); p = BC + g * r; CROWD.append([round(float(p[0]), 2), round(float(p[1]), 2), round(yw(-g) + R.uniform(-.6, .6), 2), y])
    for k in gaps + [0, 0]:
        for _ in range(6): p = BC + F(k) * R.uniform(139, 147) + X(F(k)) * R.uniform(-9, 9); CROWD.append([round(float(p[0]), 2), round(float(p[1]), 2), round(R.uniform(0, 6), 2), .04])
    CARPARKS([p.difference(BRING(150)) for p in BPARK if p.difference(BRING(150)).geom_type == 'Polygon'], .3)
    for q in Z['game']['rides'] + [Z['game']['start']]: claim(Point(q[:2]).buffer(2.6))
