# Part of bake_map.py (read in its scope): an open stadium with a ring of stands that can be walked up, running track, football pitch, roof, floodlights.
JY = Z['jayanti']; JC = np.array(JY['at'], float); JA, JB, JS = JY['half'], JY['end'], JY['straight']; JN, JT, JR, JF = 20, .9, .42, 1.2   # half width, length of the round ends, half of the straight part; steps: how many, depth, height, first
_h = [(JA * math.cos(t), JS + JB * math.sin(t)) for t in np.linspace(0, math.pi, 49)]; JO = Polygon([(JC[0] + x, JC[1] + z) for x, z in _h] + [(JC[0] - x, JC[1] - z) for x, z in _h])
JOPEN = Polygon([(JC[0] + s * x, JC[1] + z) for s, pts in ((-1, [(47.5, 82), (64, 92), (90, 150)]), (1, [(90, 150), (64, 92), (47.5, 82)])) for x, z in pts])   # no stand at the south end
JWAY = Polygon(JY['way']); JNO = unary_union([JO.buffer(4), JWAY])
def GROUNDS(): # cricket ground with its boundary rope and strip, and hard tennis courts where there is room
    W = hx('f4f4ee')
    if 'cricket' in Z:
        g = min((p for r in table('land_use') if r['class'] == 'pitch' for p in polys(loc(r['geometry']))), key=lambda p: p.distance(Point(Z['cricket']))); c = g.centroid; g = g.buffer(-3); S_ = SOLID.buffer(1).union(asphalt.buffer(2))
        flat(gm, g.difference(S_), .02, hx('d4ecb4'), 6); flat(gm, g.buffer(-4).exterior.buffer(.11).difference(S_), .035, W, 2); flat(gm, Point(c.x, c.y).buffer(27.4, 24).exterior.buffer(.08).difference(S_), .035, W, 2)
        flat(gm, box(c.x - 14, c.y - 11.5, c.x + 14, c.y + 11.5).difference(S_), .03, hx('e9f2c0'), 6); flat(gm, box(c.x - 1.6, c.y - 11, c.x + 1.6, c.y + 11), .045, hx('c9b184'), 5)
        for k in (-1, 1): put('wickets', c.x, c.y + k * 10.06, .05, 0 if k < 0 else math.pi); flat(gm, unary_union([box(c.x - 1.4, c.y + k * 8.84 - .04, c.x + 1.4, c.y + k * 8.84 + .04), box(c.x - 1.3, c.y + k * 10.06 - .04, c.x + 1.3, c.y + k * 10.06 + .04)]), .06, W, 2)
        claim(g); print('cricket ground', round(g.area))
    yards = max((p for r in table('land_use') if 'tennis' in str((r['names'] or {}).get('primary')).lower() for p in polys(loc(r['geometry']))), key=lambda p: p.area, default=Polygon()) if Z.get('courts') else Polygon(); got = 0; b_ = yards.bounds or (0, 0, 0, 0); a = .17
    for cz in np.arange(b_[1] + 20, b_[3] - 19, 2):
      for cx in np.arange(b_[0] + 11, b_[2] - 10, 2):
        k_ = quadbox(np.array([cx, cz]), np.array([math.cos(a), -math.sin(a)]), 20, 38.5)
        if got >= Z['courts'] or not yards.contains(k_) or not free(k_) or SOLID.distance(k_) < 1: continue
        got += 1
        u = np.array([math.cos(a), -math.sin(a)]); v = np.array([math.sin(a), math.cos(a)]); c = np.array([cx, cz]); q = quadbox(c, u, 18.3, 36.6); print('tennis court', round(cx), round(cz)); T = lambda g: shapely.transform(g, lambda p: c + p[:, :1] * u + p[:, 1:] * v)
        flat(gm, q, .04, hx('3f7a52'), 2); flat(gm, T(box(-5.49, -11.89, 5.49, 11.89)), .055, hx('2f62a0'), 2); e = lambda x0, z0, x1, z1: box(x0, z0, x1, z1).exterior.buffer(.04, join_style='mitre')
        flat(gm, T(unary_union([e(-5.49, -11.89, 5.49, 11.89), e(-4.11, -11.89, 4.11, 11.89), e(-4.11, -6.4, 4.11, 6.4), box(-.04, -6.4, .04, 6.4)])), .07, W, 2); put('sd_net', cx, cz, .05, a); claim(q.buffer(.6)); apron.append(q)
        for w, d, n in ((18.3, 36.6, 0), (36.6, 18.3, 1)):
            x_, z_ = (u, v) if n == 0 else (v, u)
            for s in (-1, 1):
                for t_ in np.arange(-w / 2 + .75, w / 2, 1.5):
                    if n == 1 and s == 1 and abs(t_) < 1.5: continue
                    f = z_ * s; put('fence', *(c + x_ * t_ + z_ * s * d / 2), 0, math.atan2(f[0], f[1]), col=hx('3c6e50'))
def JAYANTI():
    cx, cz = JC; In = JO.buffer(-.5 - JT * JN); edge = JO.exterior; L = edge.length; n = int(L // 20) * 4; s0 = edge.project(Point(cx - JA, cz)); at = lambda s: np.array(edge.interpolate((s0 + s * L / n) % L).coords[0])
    bays = [(at(k - .5), at(k + .5)) for k in range(n)]; gaps = [0, n // 4, n // 2, 3 * n // 4]; cut = [JOPEN]; asph = asphalt.buffer(.8)
    for k in gaps: a, b = bays[k]; t = (b - a) / math.dist(a, b); f = np.array([t[1], -t[0]]); f = f if f @ (JC - a) > 0 else -f; cut.append(quadbox((a + b) / 2 + f * 9, t, math.dist(a, b), 24))
    cut = unary_union(cut + [asph]); print('stadium', round(JO.area), 'm2, road through the stands', round(JO.difference(In).intersection(asph).area), 'bays', n)
    CC = [hx('cfc8b8'), hx('c2baa8')]; TOPS = [hx('b9c9d2'), hx('dcd6c8')]; rim = [JO.buffer(-.5 - JT * (JN - i), 24) for i in range(JN + 1)]
    for i in range(JN): # one step of the stand: its front, its top, and the cut ends
        y1 = JF + JR * i; y0 = 0 if i == 0 else y1 - JR; ins = rim[i].exterior; out = rim[i + 1].exterior
        for p in polys(rim[i + 1].difference(rim[i]).difference(cut), 1):
            p = shapely.geometry.polygon.orient(p, 1); flat(gm, p, y1, TOPS[(i // 4) % 2], 2); c = list(p.exterior.coords); u = 0
            for a, b in zip(c, c[1:]):
                m_ = Point((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); u += math.dist(a, b)
                if m_.distance(ins) < .06: wall(gm, a, b, y0, y1, hx('2f78b0') if i == 0 else CC[i % 2], 2, u0=u)
                elif m_.distance(out) > .06:
                    wall(shell, a, b, 0, y1, hx('e6dfce'), 0, u0=u); w_ = math.dist(a, b)
                    if w_ > .3: BLOCKS.append([round(v, 2) for v in (m_.x, m_.y, math.atan2(b[0] - a[0], b[1] - a[1]) % (2 * math.pi), .2, w_ + .05, y1, 0)])
    top = JF + JR * (JN - 1)
    for k in range(n): # outer wall, bay by bay
        a, b = bays[k]; w = math.dist(a, b); t = (b - a) / w; m_ = (a + b) / 2; f = np.array([t[1], -t[0]]); f = -f if f @ (JC - m_) > 0 else f; yaw = math.atan2(f[0], f[1]) % (2 * math.pi)
        roofed = abs(m_[1] - cz) <= JY['roof'] and m_[0] < cx
        if roofed: put('sd_roof', *(m_ - f * 1.4), 9.2, yaw + math.pi, (w / 5, 1, 1))
        if k in gaps and not JOPEN.contains(Point(m_)): prism(shell, quadbox(m_ - f * .5, t, w, 1.0), 4.4, 10.4, hx('efe9da'), 0, under=True); prism(shell, quadbox(m_ - f * .45, t, w, 1.06), 4.4, 5.0, hx('2f78b0'), 0, under=True); continue
        if cut.contains(Point(m_ - f * 1.2)): continue
        put('sd_back', *(m_ - f * .0), 0, yaw, (w / 5, 1, 1)); BLOCKS.append([round(float(v), 2) for v in (*(m_ - f * .3), yaw, w + .1, 1.1, 10.4, 0)])
        if k % 4 == 2 and not cut.intersects(quadbox(m_ - f * 10, t, 3, 20)): # a flight of steps up through the seats
            V = lambda u, v, y: (*(lambda q: (q[0], y, q[1]))(m_ - f * (.5 + JT * JN + 2.6 - v) + t * u),); N = 2 * JN + 4; Y = lambda v: min(top, JF + JR * (v - 2.6) / JT) if v > 2.6 else JF * v / 2.6
            for j in range(N):
                v0, v1 = (JT * JN + 2.6) * j / N, (JT * JN + 2.6) * (j + 1) / N; vm = v0 + (v1 - v0) * .28
                for p, q, c in ((v0, vm, 'a59b86'), (vm, v1, 'e8dcc0')): slope(gm, V(-.75, p, Y(p) + .02), V(.75, p, Y(p) + .02), V(.75, q, Y(q) + .02), V(-.75, q, Y(q) + .02), hx(c), 2)
            for s in (-1, 1):
                for v0, v1 in ((0, 2.6), (2.6, 2.6 + JT * JN - 1)):
                    q = [V(s * .75, v0, Y(v0) + .02), V(s * .75, v1, Y(v1) + .02), V(s * .75, v1, max(0, Y(v1) - (.46 if v0 else 1.25))), V(s * .75, v0, max(0, Y(v0) - .46))]; d = np.array([t[0] * s, 0, t[1] * s])
                    nn = np.cross(np.subtract(q[2], q[0]), np.subtract(q[1], q[0])); gm.add(q if nn @ d > 0 else q[::-1], d, [(x[0] + x[2], x[1]) for x in q], hx('b8ae9a'), (9, 2), [[0, 1, 2], [0, 2, 3]])
    k = bays[0]; put('sd_name', cx - JA - .1, cz, 10.46, -math.pi / 2)
    # track of 400 m with eight lanes, pitch, grass
    half = 42.2; oval = lambda r: LineString([(cx, cz - half), (cx, cz + half)]).buffer(r, 40); tr = oval(46.3).difference(oval(36.5)); fl = In.difference(oval(46.3))
    flat(gm, fl.difference(asph), .03, hx('b9a884'), 5); flat(gm, oval(36.5), .03, hx('cfeaaa'), 6); flat(gm, tr, .05, hx('a8523a'), 2)
    for j in range(9): r = 36.5 + 1.22 * j; flat(gm, oval(r + .1).difference(oval(r)), .07, hx('dcb6a4'), 2)
    flat(gm, box(cx - 46.2, cz - half - .15, cx - 36.5, cz - half + .15), .075, hx('f2efe6'), 2)
    P = lambda x0, z0, x1, z1: box(cx + x0, cz + z0, cx + x1, cz + z1); W = hx('f4f4ee'); ol = lambda g: g.exterior.buffer(.07, join_style='mitre')
    for j in range(0, 14, 2): flat(gm, P(-32, -52.5 + 7.5 * j, 32, -45 + 7.5 * j), .04, hx('a9cf86'), 6)     # mown in stripes
    lines = [ol(P(-32, -52.5, 32, 52.5)), P(-32, -.09, 32, .09), ol(Point(cx, cz).buffer(9.15, 16)), Point(cx, cz).buffer(.25)]
    for s in (-1, 1):
        for w, d in ((20.15, 16.5), (9.15, 5.5)): lines.append(ol(P(-w, min(s * 52.5, s * (52.5 - d)), w, max(s * 52.5, s * (52.5 - d)))))
        lines += [Point(cx, cz + s * 41.5).buffer(.2)]; put('sd_goal', cx, cz + s * 52.5, .04, 0 if s < 0 else math.pi)
    flat(gm, unary_union(lines), .06, W, 2)
    put('sd_score', cx, cz - JS - JB + 3.4, 8.2, 0)
    for sx in (-1, 1):
        for sz in (-1, 1):
            p = np.array([cx + sx * (JA * .80 + 5), cz + sz * (JS + JB * .62 + 5)]); d = JC - p; 
            while asphalt.distance(Point(p)) < 3.2: p = p - d / np.linalg.norm(d)
            put('sd_flood', *p, 0, math.atan2(d[0], d[1]), v=99); BLOCKS.append([round(p[0], 2), round(p[1], 2), 0, 4.2, 4.2, 12, 0]); claim(Point(p).buffer(4))
    pz = cz + JY['pavilion']; put('sd_pav', cx, pz, 0, math.pi); BLOCKS.append([round(cx, 2), round(pz + 1, 2), 0, 40, 10, 9, 0]); claim(box(cx - 23, pz - 8, cx + 23, pz + 9))
    claim(JO.buffer(1.6)); apron.extend(polys(JO.buffer(3).difference(asphalt)))
    way = JWAY.difference(JO).difference(asphalt); flat(gm, way, .05, hx('cdbfa2'), 5); apron.extend(polys(way)); claim(JWAY.buffer(-.1)); b = JWAY.bounds
    for x in np.arange(b[0] + 3, b[2] - 3, 7.5):
        for z in (b[1] - 1.6, b[3] + 1.6):
            if free(Point(x, z).buffer(.8)): put('tree_ashoka' if round(x / 7.5) % 2 else 'lamp_egg', x, z, 0, 0 if z < cz else math.pi); claim(Point(x, z).buffer(.9))
    for q in Z['game']['rides'] + [Z['game']['start']]: claim(Point(q[:2]).buffer(2.6))
    GROUNDS()
