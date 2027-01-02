# Part of bake_map.py (read in its scope) for a place with a railway station. RAIL1() runs before the houses (what the tracks need), RAIL2() builds everything.
# Tracks, platforms, footbridges, stairs, the station's outline and the road tunnel are map data; heights, sheds, masts and the building's look are estimates.
RL = Z['rail']; LINE = 'line' in RL           # line: only tracks that pass through, no station
if LINE: RL.setdefault('court', [0, 0, 0, 0]); RL.setdefault('shed', [0, 0]); RL.setdefault('boards', []); RL.setdefault('stn', [5000, 5000, 20, 10])
BEDY, RAILY, PLY, DECKY = -.75, -.55, .15, 6.9
def infra(c): return [(loc(r['geometry']), dict(r['source_tags'] or []), r) for r in table('infrastructure') if r['class'] == c]
def RAIL1():
    global TRACKS, PLATS, STN, BED, OUTER_, DIP, PARK, asphalt, lane, main, CORR, COURT
    TRACKS = [l for r in table('segment') if r['subtype'] == 'rail' and r['class'] == 'standard_gauge' for l in [loc(r['geometry'])]]
    near = [l.intersection(WIDE) for l in TRACKS if l.intersects(WIDE)]; tl = unary_union(near); BED = unary_union([p for p in polys(tl.buffer(2.6).buffer(4).buffer(-4))])
    keep = tl.buffer(1.68); STN = quadbox(RL['stn'][:2], np.array(RL['axis'], float) / math.hypot(*RL['axis']), *RL['stn'][2:]) if 'stn' in RL else max((p for r in table('building') if r['class'] == 'train_station' for p in polys(loc(r['geometry']))), key=lambda p: p.area).minimum_rotated_rectangle
    PLATS = []
    for g, t, r in infra('platform') if not LINE else ():
        for p in polys(g.difference(keep), 60): PLATS.append(p.buffer(-.8).buffer(.8))
    PLATS = [q for p in PLATS for q in polys(p, 60) if q.length and q.area / q.length > .9]
    if not LINE:
        home = min(range(len(PLATS)), key=lambda i: PLATS[i].distance(STN) - PLATS[i].area * 1e-4)
        PLATS[home] = max(polys(PLATS[home].union(STN).buffer(4, join_style='mitre').buffer(-4, join_style='mitre').difference(keep).union(STN)), key=lambda p: p.area)
    allp = unary_union(PLATS); BED = BED.difference(allp).intersection(WIDE); BED = unary_union(polys(BED, 20)); OUTER_ = BED.buffer(1.2).difference(allp).intersection(WIDE)
    PARK = [] if LINE else [p for g, t, r in infra('parking') for p in polys(g, 200)]
    c = list(STN.exterior.coords); e = max(zip(c, c[1:]), key=lambda e: math.dist(*e)); t = np.subtract(e[1], e[0]) / math.dist(*e); f = np.array([t[1], -t[0]]); m0 = np.array(STN.centroid.coords[0]); f = -f if tl.distance(Point(m0 + f * 9)) < tl.distance(Point(m0 - f * 9)) else f
    x_ = np.array([f[1], -f[0]]); u0, u1, v0, v1 = RL['court']; AT = lambda u, v: m0 + x_ * u + f * v; lawn = unary_union([p for r in table('land_use') if r['class'] in ('park', 'grass', 'garden') for p in polys(loc(r['geometry']))] or [Polygon()])
    COURT = Polygon([AT(u0, v0), AT(u1, v0), AT(u1, v1), AT(u0, v1)]).difference(lawn.buffer(.5)); SIGHT = Polygon([AT(-13, 8), AT(13, 8), AT(13, 46), AT(-13, 46)])   # the paved yard in front, and a strip without trees so that the front is seen
    if LINE: COURT = SIGHT = Polygon()
    asphalt = asphalt.union(unary_union(PARK + [COURT])).difference(allp.buffer(.4))
    x, z, r0, r1, d = DIP = RL.get('dip', [9e4, 9e4, 1, 2, 0]); C = Point(x, z); CORR = unary_union([p for p in polys(asphalt.intersection(C.buffer(r1, 48)).buffer(.5), 30)]); asphalt = asphalt.difference(OUTER_.difference(C.buffer(r1)))
    return unary_union([OUTER_.buffer(1.2), allp.buffer(.4), CORR.buffer(1), SIGHT] + PARK)
def low(x, z):
    X, Z_, r0, r1, d = DIP; k = min(1, max(0, (r1 - math.hypot(x - X, z - Z_)) / (r1 - r0))); return -d * k * k * (3 - 2 * k)
def sheet(m, p, yf, col, lay, step=4): # a surface whose height changes; cut into squares so that it bends
    if p.is_empty: return
    b = p.bounds
    for i in range(int(b[0] // step), int(b[2] // step) + 1):
        for j in range(int(b[1] // step), int(b[3] // step) + 1):
            for q in polys(p.intersection(box(i * step, j * step, i * step + step, j * step + step)), .001):
                for t in shapely.constrained_delaunay_triangles(q).geoms:
                    x = np.asarray(t.exterior.coords)[:3]; u, v = x[1] - x[0], x[2] - x[0]; ccw = u[0] * v[1] - u[1] * v[0] > 0; m.add(np.c_[x[:, 0], [yf(*c) for c in x], x[:, 1]], UP, x, col, (9, lay), [[0, 1, 2]] if ccw else [[0, 2, 1]])
def quad(m, a, b, c, d, col, lay, both=False): # four points in space, front to the side from which they run clockwise
    P = np.array([a, b, c, d], float); n = np.cross(P[2] - P[0], P[1] - P[0]); n /= np.linalg.norm(n) or 1; L = np.linalg.norm(P[1] - P[0]); h = np.linalg.norm(P[3] - P[0]); uv = [(0, 0), (L, 0), (L, h), (0, h)]
    m.add(P, n, uv, col, (9, lay), [[0, 1, 2], [0, 2, 3]])
    if both: m.add(P, -n, uv, col, (9, lay), [[0, 2, 1], [0, 3, 2]])
def block(p, yaw, w, d, h, y=0): BLOCKS.append([round(float(p[0]), 2), round(float(p[1]), 2), round(float(yaw), 4), round(w, 2), round(d, 2), round(h, 2), round(y, 2)])
def RAIL2():
    global CROWD, TRAINS, RAILOUT, PROM, LIT
    LIT = []; R = random.Random(77); tl = unary_union([l.intersection(WIDE) for l in TRACKS]); allp = unary_union(PLATS); G = hx('b3a898')
    # ---------------- ground: ballast, banks, platforms, the road under the tracks
    for i in range(-1, NC + 1):
        for j in range(-1, NC + 1): flat(gm, BED.intersection(box(-H + i * CELL, -H + j * CELL, -H + (i + 1) * CELL, -H + (j + 1) * CELL)), BEDY, hx('ffffff'), 16)
    bank = OUTER_.difference(BED).difference(CORR); sheet(gm, bank, lambda x, z: BEDY * max(0, 1 - BED.distance(Point(x, z)) / 1.2), hx('b09a80'), 15, 8)
    sheet(gm, CORR.intersection(WIDE), low, hx('a39a8e'), 14)
    for q in polys(CORR):                                                        # concrete walls of the underpass, with a parapet
        for r in [q.exterior] + list(q.interiors):
            n = max(3, int(r.length / 2.5)); c = [r.interpolate(k / n, normalized=True) for k in range(n)] + [r.interpolate(0)]
            if r.is_ccw: c = c[::-1]
            for a, b in zip(c, c[1:]):
                ya, yb = low(a.x, a.y), low(b.x, b.y); mid = Point((a.x + b.x) / 2, (a.y + b.y) / 2)
                if min(ya, yb) > -.02 or Point(DIP[:2]).distance(mid) > DIP[3] - .3: continue
                top = BEDY - .8 if BED.buffer(.3).contains(mid) else .95 if min(ya, yb) < -.35 else .0
                quad(gm, (a.x, ya, a.y), (b.x, yb, b.y), (b.x, top, b.y), (a.x, top, a.y), hx('b8b1a4'), 2, True)
                if top > .5: ax = np.array([b.x - a.x, b.y - a.y]); L = np.linalg.norm(ax); prism(gm, quadbox((mid.x, mid.y), ax / L, L + .1, .3), .0, .95, [hx('d9a514'), hx('1f1f1f')][int(r.project(mid) // 5) % 2] if min(ya, yb) < -3 else hx('b8b1a4'), 2)
    over = BED.buffer(.6).intersection(CORR.buffer(1)); flat(gm, over, BEDY - .8, hx('8f897d'), 2, False); prism(gm, over, BEDY - .8, BEDY + .02, hx('a39c90'), 2, top=False)
    edge = tl.buffer(1.72 + .0)
    for p in PLATS:
        q = shapely.geometry.polygon.orient(p, 1); prism(gm, q, BEDY - .1, PLY, hx('b5ab9c'), 2, top=False); lip = q.intersection(tl.buffer(2.0)); tact = q.intersection(tl.buffer(3.0)).difference(tl.buffer(2.55)); rest = q.difference(lip).difference(tact)
        for g, c, l in ((lip, hx('f1ede0'), 7), (tact, hx('e0ae1c'), 7), (rest, hx('d8cfc2'), 4)):
            for i in range(-1, NC + 1):
                for j in range(-1, NC + 1): flat(gm, g.intersection(box(-H + i * CELL, -H + j * CELL, -H + (i + 1) * CELL, -H + (j + 1) * CELL)), PLY, c, l)
    for l in lines(tl, 1):
        n = max(1, round(l.length / 3))
        for k in range(n):
            a, b = l.interpolate(k / n, normalized=True), l.interpolate((k + 1) / n, normalized=True); put('track', (a.x + b.x) / 2, (a.y + b.y) / 2, BEDY + R.uniform(-.004, .004), math.atan2(b.x - a.x, b.y - a.y), (1, 1, l.length / n / 3 + .004))
    # ---------------- footbridges
    foot_, steps_ = [], []
    for g, t, r in infra('bridge') + infra('boardwalk'):
        if g.geom_type != 'LineString' or not g.intersects(AREA): continue
        if t.get('highway') == 'footway': foot_.append(g)
        elif t.get('highway') == 'steps': steps_.append((g, t))
    lowp = Point(RL.get('lowdeck', [9e4, 9e4])); fy = [5.0 if g.distance(lowp) < 6 else DECKY for g in foot_]; DK = {y: unary_union([g.buffer(2.0, cap_style='square' if g.length > 12 else 'flat', join_style='mitre') for g, yy in zip(foot_, fy) if yy == y]) for y in set(fy)}
    if 5.0 in DK: DK[5.0] = DK[5.0].difference(DK[DECKY].buffer(.05))
    steps_ += [(LineString(l), {}) for l in RL.get('steps', [])]; ST = []; TOPS = []; W = 2.5
    for g, t in steps_:
        c = [np.array(g.coords[0]), np.array(g.coords[-1])]; ys = []
        for k in (0, 1):
            e = min(range(len(foot_)), key=lambda i: foot_[i].distance(Point(c[k]))); on = foot_[e].distance(Point(c[k])) < 1.0
            ys.append(fy[e] if on else PLY if allp.distance(Point(c[k])) < .5 else 0.)
            if on and g.length > 8: d = c[1 - k] - c[k]; c[k] = c[k] + d / np.linalg.norm(d) * 1.5
        if ys[0] < ys[1]: c, ys = c[::-1], ys[::-1]
        a, b = c; d = b - a; L = np.linalg.norm(d); d /= L; nr = np.array([d[1], -d[0]]); ST.append(quadbox((a + b) / 2, d, L, W)); TOPS.append((ys[0], quadbox(a + d * .8, d, 1.6, W + .02))); esc = t.get('conveying'); rise = ys[0] - ys[1]; k_ = max(2, round(rise / .17)); yy = lambda s: ys[0] - rise * s / L
        print('stairs', a.round(1).tolist(), b.round(1).tolist(), [round(y, 1) for y in ys], 'moving' if esc else '')
        P3 = lambda s, o_, y: (*(a + d * s + nr * o_)[:1], y, (a + d * s + nr * o_)[1])
        for k in range(k_): # every step is drawn as a light tread and a dark nosing on one slope, so that people can walk it
            s0, s1 = L * k / k_, L * (k + 1) / k_; sm = s0 + (s1 - s0) * .78
            for u, v, col in ((s0, sm, '8f969b' if esc else 'c2bbae'), (sm, s1, 'd9a514' if esc else '6d675e')): quad(gm, P3(u, -W / 2, yy(u)), P3(u, W / 2, yy(u)), P3(v, W / 2, yy(v)), P3(v, -W / 2, yy(v)), hx(col), 2)
        quad(shell, P3(0, W / 2, yy(0) - .35), P3(0, -W / 2, yy(0) - .35), P3(L, -W / 2, yy(L) - .35), P3(L, W / 2, yy(L) - .35), hx('7f8f9a'), 7)
        for sd in (-1, 1):
            quad(shell, P3(0, sd * W / 2, yy(0) - .35), P3(L, sd * W / 2, yy(L) - .35), P3(L, sd * W / 2, yy(L) + 1.0), P3(0, sd * W / 2, yy(0) + 1.0), hx('3c4145') if esc else hx('9fb2bd'), 7, True)
            n = max(1, round(L / 3)); yw = math.atan2(d[0], d[1])
            for k in range(n): s = L * (k + .5) / n; block(a + d * s + nr * sd * W / 2, yw, .12, L / n, 1.0 + rise / n, yy(s) - rise / n / 2)
    for y in DK: DK[y] = DK[y].difference(unary_union([q for h, q in TOPS if abs(h - y) < .1] or [Polygon()]))   # the deck ends where the steps begin: an edge over them would stop people
    SU = unary_union(ST); towers = []
    for g, y in zip(foot_, fy):                                                  # a short branch that ends in the air leads to a lift
        for e in (0, -1):
            p = Point(g.coords[e]); o_ = [f for f in foot_ if f is not g and f.distance(p) < 1.2]; s_ = [1 for q, _ in steps_ if q.distance(p) < 1.2]
            if g.length < 16 and not o_ and not s_: d = np.array(g.coords[e]) - np.array(g.coords[0 if e else -1]); d /= np.linalg.norm(d); towers.append((np.array(g.coords[e]) + d * 1.5, d))
    for p, d in towers:
        if tl.distance(Point(p)) < 3: continue
        bx = quadbox(p, d, 2.8, 2.8); prism(shell, bx, 0, 10.2, hx('dfe3e2'), 0); prism(shell, bx.buffer(.15, join_style='mitre'), 10.2, 10.45, hx('4f6f86'), 7); yw = math.atan2(d[0], d[1]); block(p, yw, 2.8, 2.8, 10)
        for y_, f in ((PLY, 1), (DECKY, -1)): u = p + d * f * 1.42; n_ = d * f; quad(shell, *[(u[0] + n_[1] * s * .7, y_ + h_, u[1] - n_[0] * s * .7) for s, h_ in ((-1, .02), (1, .02), (1, 2.2), (-1, 2.2))], hx('8a9297'), 7, True)
    TW = unary_union([quadbox(p, d, 3.1, 3.1) for p, d in towers] or [Polygon()])
    for y, D_ in DK.items():
        flat(gm, D_, y, hx('b3aca0'), 4); flat(shell, D_, y - .45, hx('7f8f9a'), 7, False)
        for q in polys(D_):
            q = shapely.geometry.polygon.orient(q.simplify(.05), 1); c = list(q.exterior.coords)
            for a, b in zip(c, c[1:]):
                a, b = np.array(a), np.array(b); L = np.linalg.norm(b - a); n = max(1, round(L / 1.5)); d = (b - a) / (L or 1); o_ = outward(a, b)
                if L < .3: continue
                for k in range(n):
                    m_ = a + d * L * (k + .5) / n; P_ = Point(m_)
                    if SU.distance(P_) < .25 or TW.distance(P_) < .1 or any(e.distance(P_) < .3 for yy, e in DK.items() if yy != y): continue
                    yw = math.atan2(o_[0], o_[1]); put('fobside', *m_, y, yw, (L / n / 1.5, 1, 1)); block(m_, yw, L / n, .12, 1.3, y)
        for g, yy in zip(foot_, fy):
            if yy != y: continue
            n = max(1, round(g.length / 1.5)); last = -99
            for k in range(n):
                a, b, c = g.interpolate(k / n, normalized=True), g.interpolate((k + 1) / n, normalized=True), g.interpolate((k + .5) / n, normalized=True); yw = math.atan2(b.x - a.x, b.y - a.y); put('fobroof', c.x, c.y, y, yw, (1, 1, g.length / n / 1.5)); ft_ = quadbox((c.x, c.y), np.array([math.cos(yw), -math.sin(yw)]), 3.8, .6)
                if k * 1.5 - last > 9 and tl.distance(ft_) > 1.8 and not SU.buffer(.2).intersects(ft_) and not TW.intersects(ft_) and not asphalt.intersects(ft_): put('fobcol', c.x, c.y, 0, yw, (1, (y - .5) / 6.3, 1)); last = k * 1.5; [block(np.array([c.x, c.y]) + np.array([math.cos(yw), -math.sin(yw)]) * s * 1.5, yw, .4, .4, 5) for s in (-1, 1)]; claim(ft_.buffer(.3))
    HIGH = unary_union(list(DK.values()) + [SU, TW])
    # ---------------- the station building: 16 m deep pieces along its long side, front away from the tracks
    c = list(STN.exterior.coords); e = max(zip(c, c[1:]), key=lambda e: math.dist(*e)); t = np.array(e[1]) - np.array(e[0]); L = np.linalg.norm(t); t /= L; f = np.array([t[1], -t[0]]); m0 = np.array(STN.centroid.coords[0])
    if tl.distance(Point(m0 + f * 9)) < tl.distance(Point(m0 - f * 9)): f = -f
    yaw = math.atan2(f[0], f[1]); x_ = np.array([math.cos(yaw), -math.sin(yaw)]); AT = lambda u, v: m0 + x_ * u + f * v; nb = int((L - 20) / 8); sv = 0 if LINE else NS + next(i for i, s in enumerate(real) if s.get('station'))
    SP = RL.get('style', 'stn') + '_'
    if LINE: pass
    elif 'stn' in RL: HALT(AT, yaw, x_, f, sv, L, block)
    else: put(SP + 'mid', *m0, PLY, yaw); put(SP + 'name', *AT(0, 8.78), PLY + 10.35, yaw); put('frameboard', *AT(0, 18.06), PLY + 4.7, yaw, (2.4, 1.9, 1), v=sv); put('frameboard', *AT(0, -8.4), PLY + 10.2, yaw + math.pi, (2.4, 2.2, 1), v=sv)
    for u, w in ((-9.3, 1.5), (-3.1, 1.6), (3.1, 1.6), (9.3, 1.5)) if 'stn' not in RL else ():
        for v in (8.4, -8): block(AT(u, v), yaw, w, .7, 5)
        block(AT(u, 17.2), yaw, .6, .6, 5)
    for u in (-3.1, 3.1) if 'stn' not in RL else (): [block(AT(u, v), yaw, .8, .8, 5) for v in (-3, 3)]
    for sd in (-1, 1) if 'stn' not in RL else ():
        for k in range(nb):
            u = sd * (12 + 4 * k); op = k % 3 == 1; put(SP + ('open' if op else 'shut'), *AT(u, 0), PLY, yaw); [block(AT(u - 2, v), yaw, .5, .5, 5) for v in (-3, 3)]
            for v in (7.8, -7.8):
                if op: [block(AT(u + s * 1.75, v), yaw, .6, .5, 5) for s in (-1, 1)]
                else: block(AT(u, v), yaw, 4, .5, 5)
            if not op and k % 2 == 0: [put('bench', *AT(u, v), PLY, yaw + (math.pi if v > 0 else 0)) for v in (-5.6, 5.6)]
        put(SP + 'end', *AT(sd * (10 + 4 * nb), 0), PLY, yaw + (0 if sd > 0 else math.pi)); block(AT(sd * (10 + 4 * nb) - sd * .1, 0), yaw, .5, 16, 8)
    if LINE: hall = plaza = Polygon(); PROM = OUTER_.buffer(.1); RAILOUT = dict(clock=RL['clock'])
    else:
        hall = quadbox(m0, t, 20 + 8 * nb + .6, 16.4); porch = Polygon([AT(-9.8, 8), AT(9.8, 8), AT(9.8, 18.2), AT(-9.8, 18.2)]); flat(gm, hall.union(porch.difference(asphalt)).difference(allp), PLY, hx('d8cfc2'), 4); prism(gm, hall.union(porch.difference(asphalt)), 0, PLY, hx('b5ab9c'), 2, top=False); claim(hall.buffer(.5)); claim(porch.buffer(1)); RAILOUT = dict(clock=[*[round(float(v), 3) for v in AT(0, 5.45 if 'stn' in RL else 9.0)], PLY + (7.35 if 'stn' in RL else 13.55), round(yaw, 4)])
        plaza = Polygon([AT(-10 - 4 * nb, 8), AT(10 + 4 * nb, 8), AT(10 + 4 * nb, 24), AT(-10 - 4 * nb, 24)]).difference(asphalt); PROM = unary_union([plaza, allp, OUTER_.buffer(1)])
    # ---------------- what stands on the platforms
    ax = np.array(RL['axis'], float); ax /= np.linalg.norm(ax); nx = np.array([ax[1], -ax[0]]); ayaw = math.atan2(ax[0], ax[1]); busy = HIGH.buffer(.7); CROWD = []; frames = []; nboard = 0
    def strips(s, reach=190): # where a line across the yard meets each platform
        l = LineString([ax * s - nx * reach, ax * s + nx * reach]); return [(i, q) for i, p in enumerate(PLATS) for q in lines(l.intersection(p.difference(hall.buffer(.6))), 2.4)]
    for k, s in enumerate(np.arange(RL['shed'][0], RL['shed'][1], 6)):
        for i, q in strips(s):
            a, b = np.array(q.coords[0]), np.array(q.coords[-1]); w = q.length; c_ = (a + b) / 2; P_ = Point(c_); sw = min(w - .5, 10.5); roof = quadbox(c_, nx, sw, 6)
            if w < 3.4 or not PLATS[i].buffer(.6).contains(roof): continue
            kiosk = (k + i * 3) % 9 == 4 and w > 6.5; ok = not busy.intersects(roof)
            if ok: LIT.append((*c_, .4)); put('pshed', *c_, PLY, ayaw, (sw / 8, 1, 1)); block(c_, ayaw, .5, .5, 4); claim(Point(c_).buffer(.5))
            if not HIGH.buffer(.3).intersects(quadbox(c_, nx, 2.2, 6)):
                if kiosk: put('stall_' + 'abc'[(k + i) % 3], *(c_ + ax * 3), PLY, ayaw + math.pi / 2); block(c_ + ax * 3, ayaw + math.pi / 2, 2.5, 2.0, 2.2)
                else:
                    for sd in (-1, 1): put('bench', *(c_ + ax * 1.8 + nx * sd * .45), PLY, math.atan2(nx[0] * sd, nx[1] * sd)) if k % 2 == 0 else None
                    if k % 5 == 3: put('bin', *(c_ + ax * .8), PLY, ayaw)
                    if R.random() < .10 and w > 5: put('trolley', *(c_ + ax * 3 + nx * .2), PLY, ayaw + R.uniform(-.2, .2)); block(c_ + ax * 3, ayaw, 1.1, 2.2, 1.1)
            for _ in range(2 if abs(s - 40) < 110 else 1):
                u = c_ + nx * R.uniform(-.5, .5) * max(0, w - 4.2) + ax * R.uniform(-2.5, 2.5)
                if not HIGH.buffer(.4).intersects(Point(u)) and abs((u - c_) @ nx) > .9: CROWD.append([round(float(u[0]), 2), round(float(u[1]), 2), round(R.uniform(0, 6.28), 2)])
    for s in RL['boards']:
        for i, q in strips(s):
            c_ = np.array(q.interpolate(.5, normalized=True).coords[0])
            if q.length > 4.6 and STN.distance(Point(c_)) > 12 and not busy.intersects(quadbox(c_, nx, 4, .6)): put('pboard', *c_, PLY, ayaw, v=sv); block(c_, ayaw, 3.7, .2, 2.6); nboard += 1
    for _ in range(0 if LINE else 40): u = AT(R.uniform(-45, 45), R.choice([R.uniform(-5, 5), R.uniform(9.5, 15)])); CROWD.append([round(float(u[0]), 2), round(float(u[1]), 2), round(R.uniform(0, 6.28), 2)]) if min(abs(((u - m0) @ x_) % 4 - 2), 9) < 1.4 else None
    # ---------------- overhead line: lattice beams across the tracks every 54 m
    prev = {}
    for s in np.arange(-560, 600, 54.):
        for ds in (0, 9, -9, 15, -15, 20):
            l = LineString([ax * (s + ds) - nx * (420 if LINE else 150), ax * (s + ds) + nx * (420 if LINE else 150)])
            if not l.intersects(HIGH.buffer(1.5)) and ('fly' not in Z or not l.intersection(tl.buffer(6)).intersects(FLYP.buffer(1.5))): break
        s += ds; hit = []
        for ti, tr in enumerate(TRACKS):
            g = tr.intersection(l)
            for p in getattr(g, 'geoms', [g]):
                if p.geom_type == 'Point': hit.append((float(np.array(p.coords[0]) @ nx), ti))
        hit.sort()
        if not hit or not WIDE.contains(Point(ax * s + nx * hit[0][0])): prev = {}; continue
        xs = [h[0] for h in hit]; post = [xs[0] - 2.9] + [(a + b) / 2 for a, b in zip(xs, xs[1:]) if b - a > 6.5] + [xs[-1] + 2.9]
        for u in post:
            p = ax * s + nx * u; y = PLY if allp.contains(Point(p)) else BEDY if BED.contains(Point(p)) else 0
            if CORR.contains(Point(p)): continue
            put('ohe', *p, y, ayaw, (1, (8.15 - y) / 8.2, 1)); block(p, ayaw, .5, .5, 6); claim(Point(p).buffer(.6))
        for a, b in zip(post, post[1:]):
            n = max(1, round((b - a) / 3)); [put('truss', *(ax * s + nx * (a + (b - a) * (k + .5) / n)), 7.4, math.atan2(ax[0], ax[1]), ((b - a) / n / 3, 1, 1)) for k in range(n)]
        now = {}
        for u, ti in hit:
            p = ax * s + nx * u; put('dropper', *p, 7.4, ayaw); now.setdefault(ti, []).append(p)
        for ti, pp in now.items():
            for p in pp:
                q = min(prev.get(ti, []), key=lambda q: math.dist(p, q), default=None)
                if q is not None and math.dist(p, q) < 90: wire((q[0], 5.15, q[1]), (p[0], 5.15, p[1]), .03); wire((q[0], 6.4, q[1]), (p[0], 6.4, p[1]), .45); [wire((*(q + (p - q) * k)[:1], 5.14, (q + (p - q) * k)[1]), (*(q + (p - q) * k)[:1], 6.4 - .45 * 4 * k * (1 - k), (q + (p - q) * k)[1]), 0) for k in (.25, .5, .75)]
        prev = now
    # ---------------- parked cars, walls round the yard
    for p in PARK:
        for s in np.arange(-400, 400, 5.6):
            for l in lines(LineString([ax * s - nx * 400, ax * s + nx * 400]).intersection(p.buffer(-1.4)), 2.5):
                for u in np.arange(1.3, l.length - 1.2, 2.5):
                    q = l.interpolate(u); r = R.random()
                    if r < .42 or int(s / 5.6) % 3 == 1: continue
                    bx = quadbox((q.x, q.y), ax, 3.6, 1.7)
                    if not p.contains(bx) or SOLID.intersects(bx) or HIGH.intersects(bx): continue
                    k = 'car' if r < .86 else 'auto'; put(k, q.x, q.y, 0, ayaw + R.uniform(-.05, .05) + (math.pi if R.random() < .5 else 0), col=hx(R.choice(['e8e8e4'] * 4 + ['7c1717', '18365f', '8a8f94', '3a3d42', 'a9a9a5']) if k == 'car' else 'e6b30f'), v=R.randrange(8)); claim(bx)
    # ---------------- the yard in front: marked bays, waiting autos, cars, hawkers
    for v, kind, us in ((20.4, 'car', np.arange(15, 70, 2.7)), (31.6, 'auto', np.arange(15, 52, 2.1)), (31.6, 'bike', np.arange(54, 70, .8))):
        for n, u in enumerate(us):
            q = AT(u, v); bx = quadbox(q, x_, 1.7 if kind == 'car' else 1.3 if kind == 'auto' else .5, 3.7 if kind == 'car' else 2.6 if kind == 'auto' else 1.9)
            if not COURT.contains(bx): continue
            if kind != 'bike': w_ = 2.7 if kind == 'car' else 2.1; flat(gm, quadbox(AT(u - w_ / 2, v), x_, .09, 4.6), .012, hx('e6e2d6'), 7)
            if not free(bx, False) or R.random() < (.3 if kind == 'car' else .22): continue
            k = kind if kind != 'bike' or R.random() < .6 else 'scooter'; put(k, *q, 0, yaw + (math.pi if R.random() < .6 else 0) + R.uniform(-.04, .04), col=hx(R.choice(['e8e8e4'] * 4 + ['7c1717', '18365f', '8a8f94', '3a3d42'])) if kind != 'auto' else hx('e6b30f'), v=R.randrange(8)); claim(bx)
    for u, v, k in () if LINE else ((-17, 20, 'thela_fruit'), (-20.5, 20.2, 'thela_veg'), (-16, 31.5, 'stall_a'), (-20, 31.5, 'stall_b'), (-13.6, 20.5, 'gumti')):
        q = AT(u, v); bx = quadbox(q, x_, 2.2, 2)
        if free(bx, False): put(k, *q, 0, yaw); claim(bx); block(q, yaw, 2, 1.4, 1.6); [CROWD.append([round(float(c), 2) for c in (*AT(u + e, v + 1.9), yaw + math.pi)]) for e in (-.6, .5)]
    if not LINE: LIT.extend([(*AT(u, v), .7) for u in range(-18, 74, 14) for v in (19, 34)]); LIT.extend([(*AT(u, v), .4) for u in range(-44, 45, 8) for v in (-3, 4, 11)])
    nw = 0
    for q in polys(unary_union([OUTER_, allp]).buffer(2.2).buffer(6).buffer(-6)):
        r = q.exterior.simplify(.3); n = int(r.length // 3)
        for k in range(n):
            a, b = r.interpolate(k * 3), r.interpolate(k * 3 + 3); d = np.array([b.x - a.x, b.y - a.y]); L_ = np.linalg.norm(d); m_ = ((a.x + b.x) / 2, (a.y + b.y) / 2); bx = quadbox(m_, d / (L_ or 1), L_, .4)
            if L_ < 2.6 or not AREA.contains(bx) or not free(bx) or HIGH.buffer(1.5).intersects(bx) or STN.distance(bx) < 22 or CORR.distance(bx) < .5 or SOLID.distance(bx) < .3 or unary_union(PARK).distance(bx) < .5: continue
            put('cwall_b', *m_, 0, math.atan2(-d[1], d[0]), (L_ / 3, 1, 1)); claim(bx); nw += 1
    claim(OUTER_); [claim(p) for p in PLATS]; CORR.is_empty or claim(CORR.buffer(.8)); claim(HIGH)
    # ---------------- the ways trains take: from one end of the map to the other through every platform track
    import heapq
    if 'stn' in RL:                                                              # a halt on the open line: every track is a way of its own
        TRAINS = []; cut = LineString([ax * RL['stop'] - nx * (190 if not LINE else 420), ax * RL['stop'] + nx * (190 if not LINE else 420)])
        for tr in TRACKS:
            g = max(lines(tr.intersection(box(-760, -760, 760, 760))), key=lambda g: g.length, default=None); x = g.intersection(cut) if g is not None else Polygon()
            if x.is_empty or x.geom_type != 'Point': continue
            c_ = np.array([g.interpolate(t).coords[0] for t in np.arange(0, g.length, 6)]); c_ = c_ if (c_[-1] - c_[0]) @ ax > 0 else c_[::-1]
            for _ in range(6): c_[1:-1] = (c_[:-2] + 2 * c_[1:-1] + c_[2:]) / 4
            w = LineString(c_); TRAINS.append(dict(p=[round(float(v), 2) for q in w.simplify(.02).coords for v in q], stop=round(w.project(x), 1), plat=int(allp.distance(x) < 2.8)))
        print('train ways', len(TRAINS), [t_['plat'] for t_ in TRAINS], 'platforms', [round(p.area) for p in PLATS], 'boards', nboard, 'crowd', len(CROWD)); RAILOUT.update(ways=TRAINS, y=RAILY); return
    nodes_, adj = {}, {}; key = lambda p: (round(p[0], 1), round(p[1], 1)); net = unary_union(TRACKS)
    for l in lines(net, .05): a, b = key(l.coords[0]), key(l.coords[-1]); adj.setdefault(a, []).append((b, l, 1)); adj.setdefault(b, []).append((a, l, -1))
    big, todo = set(), [key(l_.coords[0]) for l_ in lines(net) if l_.distance(STN.centroid if 'stn' in RL else Point(ax * RL['stop'])) < 60][:None if 'stn' in RL else 1]
    while todo: # everything joined to the tracks in the middle
        u = todo.pop(); big.add(u); todo += [v for v, *_ in adj[u] if v not in big]
    far_s = [p for p in big if len(adj[p]) == 1 and (p[0] < -1000 if 'dip' in RL else np.array(p) @ ax > 1000)]; far_n = [p for p in big if len(adj[p]) == 1 and (p[1] < -1000 if 'dip' in RL else np.array(p) @ ax < -1000)]; print('rail ends', far_n, far_s)
    def walk(src, sign): # shortest ways that always move on along the yard
        D_ = {u: (0, None, None) for u in src}; h = [(0, u) for u in src]
        while h:
            d, u = heapq.heappop(h)
            if d > D_[u][0]: continue
            for v, l, dr in adj.get(u, []):
                g = (np.array(v) - np.array(u)) @ ax * sign
                if g < -.5 and abs(u[1]) < 900: continue
                if d + l.length < D_.get(v, (1e18,))[0]: D_[v] = (d + l.length, u, (l, dr)); heapq.heappush(h, (d + l.length, v))
        return D_
    A_, B_ = walk(far_n, 1), walk(far_s, -1); TRAINS = []; cut = LineString([ax * RL['stop'] - nx * 150, ax * RL['stop'] + nx * 150]); seen = []
    for a, es in adj.items():
        for b, l, dr in es:
            x = l.intersection(cut)
            if x.is_empty or x.geom_type != 'Point' or (np.array(b) - np.array(a)) @ ax < 0 or a not in A_ or b not in B_: continue
            pts = []; u = a; seq = []
            while A_[u][1] is not None: seq.append(A_[u][2]); u = A_[u][1]
            for g, d in seq[::-1]: pts += list(g.coords)[::d]
            pts += list(l.coords)[::dr]; u = b
            while B_[u][1] is not None: g, d = B_[u][2]; pts += list(g.coords)[::-d]; u = B_[u][1]
            line = LineString(pts); w = line.intersection(box(-760, -760, 760, 760)); w = max(lines(w), key=lambda g: g.length); w = LineString([w.interpolate(s) for s in np.arange(0, w.length, 6)]); sm = np.array(w.coords)
            for _ in range(6): sm[1:-1] = (sm[:-2] + 2 * sm[1:-1] + sm[2:]) / 4
            w = LineString(sm); at = float(np.array(x.coords[0]) @ nx); pl = allp.distance(x) < 2.8; seen.append(round(at, 1)); TRAINS.append(dict(p=[round(float(v), 2) for c_ in w.simplify(.02).coords for v in c_], stop=round(w.project(x), 1), plat=int(pl)))
    print('train ways', len(TRAINS), sorted(seen), [t_['plat'] for t_ in TRAINS]); print('platforms', [round(p.area) for p in PLATS], 'boards', nboard, 'crowd', len(CROWD), 'wall', nw, 'station', round(L, 1), 'bays', nb, 'lifts', len(towers))
    RAILOUT.update(ways=TRAINS, y=RAILY)
    for a in RL.get('parked', []):                                               # coaches that stand on a siding
        l = min(TRACKS, key=lambda l: l.distance(Point(a['at']))); s0 = l.project(Point(a['at']))
        for k in range(a['n']):
            s = s0 + a['dir'] * (12 + 24 * k)
            if not 8 < s < l.length - 8: break
            p, q = l.interpolate(s - 7.4), l.interpolate(s + 7.4); m_ = ((p.x + q.x) / 2, (p.y + q.y) / 2); yw = math.atan2(q.x - p.x, q.y - p.y); put(a['kind'], *m_, RAILY, yw); block(m_, yw, 3.3, 23.5, 4)
def ramps(): # bridges for cars: they rise from the ground where the map lets them begin
    gr = unary_union([r['g'] for r in ground]); D0 = 6.4
    for r in roads:
        if not r['deck']: continue
        g = r['g']; E_ = [s for s in (0, g.length) if AREA.buffer(30).contains(g.interpolate(s)) and gr.distance(g.interpolate(s)) < 3]; w = max(3.6, r['w'] / 2); n = max(1, int(g.length // 4)); y = lambda s: D0 * (lambda k: k * k * (3 - 2 * k))(min([1] + [abs(s - e) / 105 for e in E_]))
        if g.length > 30: print('bridge', [[round(c) for c in p] + [round(y(g.project(Point(p))), 1)] for p in g.coords[::max(1, len(g.coords) // 12)]])
        for k in range(n):
            s0, s1 = g.length * k / n, g.length * (k + 1) / n; a, b = g.interpolate(s0), g.interpolate(s1)
            if not WIDE.contains(a): continue
            ta, tb = [(lambda u, v: np.array([v.x - u.x, v.y - u.y]) / (u.distance(v) or 1))(g.interpolate(max(0, s - .5)), g.interpolate(min(g.length, s + .5))) for s in (s0, s1)]; na, nb_ = np.array([ta[1], -ta[0]]), np.array([tb[1], -tb[0]]); pa, pb = np.array([a.x, a.y]), np.array([b.x, b.y]); ya, yb = y(s0), y(s1); V = lambda p, n_, o_, h: (p[0] + n_[0] * o_, h, p[1] + n_[1] * o_)
            quad(gm, V(pa, na, -w, ya + .02), V(pa, na, w, ya + .02), V(pb, nb_, w, yb + .02), V(pb, nb_, -w, yb + .02), hx('a39a8e'), 14)
            for sd in (-1, 1):
                bot = lambda v: 0 if v < 3.2 else v - .9
                quad(shell, V(pa, na, sd * w, bot(ya)), V(pb, nb_, sd * w, bot(ya) if ya < 3.2 else bot(yb)), V(pb, nb_, sd * w, yb), V(pa, na, sd * w, ya), hx('b8b1a4'), 2, True)
                if max(ya, yb) > .15:
                    for o_, f_ in ((w, 1), (w - .25, -1)): quad(gm, V(pa, na, sd * o_, ya), V(pb, nb_, sd * o_, yb), V(pb, nb_, sd * o_, yb + .85), V(pa, na, sd * o_, ya + .85), hx('d3ccbe'), 2, True)
                    q = [V(pa, na, sd * (w - .25), ya + .85), V(pa, na, sd * w, ya + .85), V(pb, nb_, sd * w, yb + .85), V(pb, nb_, sd * (w - .25), yb + .85)]; quad(gm, *(q if sd > 0 else q[::-1]), hx('d3ccbe'), 2)
            if ya >= 3.2: quad(shell, V(pa, na, w, ya - .9), V(pa, na, -w, ya - .9), V(pb, nb_, -w, yb - .9), V(pb, nb_, w, yb - .9), hx('a39c90'), 2)
            if k % 7 == 3 and ya > 3.4 and Point(pa).distance(asphalt) > 1.1: prism(shell, Point(pa).buffer(.85, 5), 0, ya - 1.5, CONC, 2); prism(shell, quadbox(pa, na, 2 * w - .6, 1.5), ya - 1.5, ya - .9, CONC, 2, False, True); extra.append(Point(pa).buffer(1)); block(pa, 0, 1.6, 1.6, ya - 1)

def HALT(AT, yaw, x_, f, sv, L, block): # the building of a smaller station: two low wings, an open hall between them, a canopy in front. The look is an estimate.
    CR, MA, WH, ST_ = hx('ecdcb6'), hx('8f3a2c'), hx('efe9dc'), hx('b9b0a0'); Q = lambda u, v, w, d: quadbox(AT(u, v), x_, w, d); W = L / 2; Y0 = PLY
    for sd in (-1, 1):
        c = sd * (W + 6.5) / 2; w = W - 6.5; prism(shell, Q(c, 0, w, 10), Y0, Y0 + .9, MA, 0); prism(shell, Q(c, 0, w, 10), Y0 + .9, Y0 + 4.5, CR, 0); prism(shell, Q(c, 0, w + .9, 11), Y0 + 4.5, Y0 + 4.68, WH, 2, True, True); prism(shell, Q(c, 0, w, 10), Y0 + 4.68, Y0 + 5.4, CR, 0, top=False); prism(shell, Q(c, 0, w + .16, 10.16).difference(Q(c, 0, w - .3, 9.7)), Y0 + 5.4, Y0 + 5.52, MA, 2, True, True); flat(shell, Q(c, 0, w - .2, 9.8), Y0 + 4.9, ST_, 2); block(AT(c, 0), yaw, w, 10, 5.4)
        for k in range(int(w // 3)):
            u = sd * (6.5 + 1.9 + k * 3.05)
            for s in (1, -1):
                y_ = yaw if s > 0 else yaw + math.pi
                if k % 3 == 1: put('door', *AT(u, 5.02 * s), Y0, y_, col=hx('5b6b4a')); 
                else: put('win_grille', *AT(u, 5.02 * s), Y0 + 1.15, y_, col=hx('6b4226'))
                prism(shell, Q(u, 5.3 * s, 1.9, .6), Y0 + 2.75, Y0 + 2.84, WH, 2, True, True)
            if k % 2 == 0: put('tank', *AT(u, -2.5), Y0 + 4.9, yaw) if k == 2 else None; put('bench', *AT(u, 5.9), Y0, yaw)
        for v in (-4.6, 0, 4.6): prism(shell, Q(sd * 6.3, v, .5, .8), Y0, Y0 + 5.6, CR, 0); block(AT(sd * 6.3, v), yaw, .5, .8, 5.6)
        put('ac', *AT(sd * 14, -5.05), Y0 + 2.9, yaw + math.pi)
    roof = Q(0, 0, 13.2, 11.4); prism(shell, roof, Y0 + 5.6, Y0 + 5.9, WH, 2, True, True); flat(shell, Q(0, 0, 13, 10), Y0 + 5.58, WH, 2, False)
    for s in (1, -1): prism(shell, Q(0, 5.1 * s, 13.2, .5), Y0 + 5.9, Y0 + 8.1, CR, 0, True); prism(shell, Q(0, 5.1 * s, 13.5, .8), Y0 + 8.1, Y0 + 8.3, MA, 2, True, True); prism(shell, Q(0, 5.1 * s, 4.4, .46), Y0 + 8.3, Y0 + 9.0, CR, 0, True); prism(shell, Q(0, 5.1 * s, 4.7, .76), Y0 + 9.0, Y0 + 9.14, MA, 2, True, True)
    put('frameboard', *AT(0, 11.42), Y0 + 3.95, yaw, (2.2, 1.5, 1), v=sv); put('frameboard', *AT(0, -5.5), Y0 + 6.1, yaw + math.pi, (2.2, 1.5, 1), v=sv)
    prism(shell, Q(0, 8.3, 15, 6), Y0 + 3.65, Y0 + 3.9, hx('b5433a'), 7, True, True)  # canopy
    for u in (-6.6, -2.2, 2.2, 6.6): prism(shell, Q(u, 10.6, .34, .34), 0, Y0 + 3.65, WH, 2); prism(shell, Q(u, 10.6, .5, .5), 0, Y0 + .8, MA, 2); block(AT(u, 10.6), yaw, .4, .4, 3.6)
    for u in (-2.6, 2.6): # two ticket counters in the hall, with benches behind
        prism(shell, Q(u, -1.5, 2.4, 1.0), Y0, Y0 + 1.05, MA, 0, True); prism(shell, Q(u, -1.5, 2.5, 1.1), Y0 + 1.05, Y0 + 1.12, WH, 2, True, True); block(AT(u, -1.5), yaw, 2.4, 1.0, 1.1); put('bench', *AT(u, 2.2), Y0, yaw)
    put('bin', *AT(5.4, 3.4), Y0, yaw); put('bin', *AT(-5.4, -3.6), Y0, yaw)
