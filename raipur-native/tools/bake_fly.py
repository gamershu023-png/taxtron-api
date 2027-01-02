# Part of bake_map.py (read in its scope) for a place with flyovers one can drive on. Course, ends and which one lies on top come from the map (is_bridge, level);
# heights, piers, walls and lamps are estimates. A flyover's height is a function of x, of z, or (axis s, for one that bends) of the metres from its start: fly = [{cls, axis, prof [[x, z or metres, height]...], w, all}].
FLYS = [dict(f, n=i, L=[]) for i, f in enumerate(Z['fly'])]
for f in FLYS: # height along the axis, with soft bends
    a, b = np.array(f['prof'], float).T; t = np.arange(a[0], a[-1] + .5, 1.); y = np.interp(t, a, b); k = np.hanning(63); k /= k.sum(); y = np.convolve(np.pad(y, 31, mode='edge'), k, 'valid'); w_ = np.clip(np.minimum(t - t[0], t[-1] - t) / 12, 0, 1); f['t'], f['y'] = t, y * w_ * w_ * (3 - 2 * w_) + .03
def FT(f, x, z): return x if f['axis'] == 'x' else z if f['axis'] == 'z' else f['L'][0]['g'].project(Point(x, z))
def FY(f, x, z): return float(np.interp(FT(f, x, z), f['t'], f['y']))
def ACROSS(f, t): # the line across a flyover at one place
    if f['axis'] == 'x': return LineString([(t, -900), (t, 900)])
    if f['axis'] == 'z': return LineString([(-900, t), (900, t)])
    g = f['L'][0]['g']; a, b, c = (np.array(g.interpolate(max(0, min(g.length, t + e))).coords[0]) for e in (-1, 1, 0)); d = (b - a) / np.linalg.norm(b - a); n = np.array([d[1], -d[0]]) * 12; return LineString([c - n, c + n])
def REACHOF(f, a, b): # the ground between two places of the course
    if f['axis'] == 's': return substring(f['L'][0]['g'], max(0, a), max(0, b)).buffer(f['w'] / 2 + 3, cap_style='flat')
    return box(a, -900, b, 900) if f['axis'] == 'x' else box(-900, a, 900, b)
def FLY0(rows): # cuts every bridge of the map into its ground part and its raised part
    out = []
    for s in rows:
        br = [(f['between'] or (0, 1)) for f in s['road_flags'] or [] if 'is_bridge' in (f['values'] or [])]; f = next((f for f in FLYS if f['cls'] == s['class']), None)
        if s['subtype'] != 'road' or not br: out.append(s); continue
        s = dict(s, road_flags=[q for q in s['road_flags'] if 'is_bridge' not in (q['values'] or [])])
        g = shapely.from_wkb(s['geometry']); a, b = (f or {}).get('all') or br[0]
        if f and f.get('cut'): # a deck that leaves the map: only what lies on it
            k_ = loc(s['geometry']).intersection(box(-H - 10, -H - 10, H + 10, H + 10)); k_ = max(getattr(k_, 'geoms', [k_]), key=lambda q: q.length); L_ = loc(s['geometry']); e_ = sorted(L_.project(Point(c)) / L_.length for c in (k_.coords[0], k_.coords[-1])); a, b = max(a, e_[0]), min(b, e_[1])
        h = loc(shapely.to_wkb(substring(g, a, b, True)))
        if f is None or h.length < 50 or not h.intersects(AREA.buffer(-60)): out.append(s); continue
        con = [(c['connector_id'], c['at']) for c in s['connectors']]; K = lambda e: f"{s['id'][:8]}fly{e}"
        for u, v, up in ((0, a, 0), (a, b, 1), (b, 1, 0)):
            if v - u < 1e-4: continue
            p = substring(g, u, v, True); cc = [(K(0 if u == a else 1), 0.)] * (u > 0) + [(i, min(1, max(0, (t - u) / (v - u)))) for i, t in con if u - 1e-6 <= t <= v + 1e-6] + [(K(0 if v == a else 1), 1.)] * (v < 1); ow = any(q.get('access_type') == 'denied' and (q.get('when') or {}).get('heading') == 'backward' for q in s['access_restrictions'] or [])
            if up: f['L'].append(dict(g=loc(shapely.to_wkb(p)), con=sorted(cc, key=lambda c: c[1]), ow=ow, name=(s['names'] or {}).get('primary')))
            else: out.append(dict(s, id=s['id'][:7] + str(len(out)), geometry=shapely.to_wkb(p), connectors=[dict(connector_id=i, at=t) for i, t in cc]))
    return out
def FLY1(): # the ground the ramps need
    global FLYP, LOWP, asphalt, lane, main
    for f in FLYS:
        p = unary_union([l['g'].buffer(f['w'] / 2 + .75, cap_style='flat') for l in f['L']]); p = p.buffer(4).buffer(-4) if len(f['L']) > 1 else p; c = REACHOF(f, f['t'][0], f['t'][-1]); f['P'] = max(polys(p.intersection(c)), key=lambda q: q.area)
        on = f['t'][f['y'] < f.get('wall', 5.0)]; mid = (f['t'][0] + f['t'][-1]) / 2; lo, hi = on[on < mid].max(), on[on > mid].min(); f['lo'], f['hi'] = lo, hi
        f['R'] = f['P'].difference(REACHOF(f, lo, hi))
    FLYP = unary_union([f['P'] for f in FLYS]); LOWP = unary_union([f['R'] for f in FLYS])
    for r in ground:
        x = r['g'].intersection(LOWP.buffer(-1))
        if x.length > 3: print('road under a ramp', r['cls'], [round(v) for v in x.bounds], round(x.length))
    asphalt = asphalt.difference(LOWP.buffer(.35)); lane = lane.difference(LOWP.buffer(.35)); main = main.difference(LOWP.buffer(.35)); print('flyovers', [(round(f['P'].area), round(float(f['y'].max()), 1), round(float(f['lo'])), round(float(f['hi']))) for f in FLYS])
def SHEET(m, p, yf, col, lay, step=4, up=True):
    if p.is_empty: return
    b = p.bounds
    for i in range(int(b[0] // step), int(b[2] // step) + 1):
        for j in range(int(b[1] // step), int(b[3] // step) + 1):
            for q in polys(p.intersection(box(i * step, j * step, i * step + step, j * step + step)), .001):
                for t in shapely.constrained_delaunay_triangles(q).geoms:
                    x = np.asarray(t.exterior.coords)[:3]; u, v = x[1] - x[0], x[2] - x[0]; ccw = u[0] * v[1] - u[1] * v[0] > 0; m.add(np.c_[x[:, 0], [yf(*c) for c in x], x[:, 1]], UP if up else -UP, x, col, (9, lay), [[0, 1, 2]] if ccw == up else [[0, 2, 1]])
def QUAD(m, a, b, c, d, col, lay, both=False):
    P = np.array([a, b, c, d], float); n = np.cross(P[2] - P[0], P[1] - P[0]); l = np.linalg.norm(n)
    if l < 1e-6: return
    n /= l; L = np.linalg.norm(P[1] - P[0]); h = np.linalg.norm(P[3] - P[0]); uv = [(0, 0), (L, 0), (L, h), (0, h)]; m.add(P, n, uv, col, (9, lay), [[0, 1, 2], [0, 2, 3]])
    if both: m.add(P, -n, uv, col, (9, lay), [[0, 2, 1], [0, 3, 2]])
def BAR(m, a, b, t, y0, y1, col, lay): # a wall that follows the slope: a, b on the ground, y0 and y1 functions
    a, b = np.array(a, float), np.array(b, float); d = b - a; L = np.linalg.norm(d); n = np.array([d[1], -d[0]]) / L * t / 2; q = [(a + n, b + n), (b - n, a - n)]; ya, yb = (y0(*a), y1(*a)), (y0(*b), y1(*b)); V = lambda p, y: (p[0], y, p[1])
    for (u, v), e, g in ((q[0], ya, yb), (q[1], yb, ya)): QUAD(m, V(u, e[0]), V(v, g[0]), V(v, g[1]), V(u, e[1]), col, lay, True)
    QUAD(m, V(a + n, ya[1]), V(b + n, yb[1]), V(b - n, yb[1]), V(a - n, ya[1]), col, lay, True)
def FLY2():
    global LIT; LIT = globals().get('LIT', []); R = random.Random(91); C, DK, PAL = hx('c4bdaf'), hx('a8a195'), [hx('d9a514'), hx('1f1f1f')]; ga = asphalt.buffer(.9); rails_ = globals().get('OUTER_', Polygon())
    B = lambda p, yaw, w, d, h, y=0: BLOCKS.append([round(float(p[0]), 2), round(float(p[1]), 2), round(float(yaw), 4), round(float(w), 2), round(float(d), 2), round(float(h), 2), round(float(y), 2)])
    for f in FLYS:
        P, Y = f['P'], lambda x, z, f=f: FY(f, x, z); deep = f.get('deep', 1.3); up = P.difference(f['R']); SHEET(gm, P, Y, hx('9a9288'), 14, 5); SHEET(shell, up, lambda x, z: Y(x, z) - deep, DK, 2, 6, False)
        r = shapely.geometry.polygon.orient(P, 1).exterior; n = int(r.length / 3); pts = [np.array(r.interpolate(i * r.length / n).coords[0]) for i in range(n)] + [np.array(r.coords[0])]
        for i, (a, b) in enumerate(zip(pts, pts[1:])):
            d = b - a; L = np.linalg.norm(d)
            if L < .3 or abs(FT(f, *b) - FT(f, *a)) < .6 * L * (.8 if f['axis'] == 's' else 1): continue                            # the open ends
            o = np.array([d[1], -d[0]]) / L; m_ = (a + b) / 2; y = Y(*m_); yaw = math.atan2(d[0], d[1]); s0, s1 = a - o * .16, b - o * .16
            BAR(shell, s0, s1, .3, lambda x, z: Y(x, z) - .1, lambda x, z: Y(x, z) + .85, PAL[i % 2] if y < 2.2 else hx('d6cfc0'), 0); BAR(shell, s0, s1, .07, lambda x, z: Y(x, z) + 1.12, lambda x, z: Y(x, z) + 1.2, hx('8d979d'), 7)
            QUAD(shell, (a[0], Y(*a) + 1.2, a[1]), (a[0] - o[0] * .08, Y(*a) + 1.2, a[1] - o[1] * .08), (a[0] - o[0] * .08, Y(*a) + .8, a[1] - o[1] * .08), (a[0], Y(*a) + .8, a[1]), hx('8d979d'), 7, True)
            if y > 1: B(m_ - o * .16, yaw, .3, L + .1, 1.25, y - .1)
            else: B(m_ - o * .16, yaw, .3, L + .1, 1.0 + y, 0)
            c = FT(f, *m_); wall_ = c < f['lo'] or c > f['hi']; V = lambda p, y: (p[0], y, p[1]); lowy = (lambda x, z: 0.) if wall_ else (lambda x, z: Y(x, z) - deep)
            QUAD(shell, V(a, lowy(*a)), V(b, lowy(*b)), V(b, Y(*b) - .1), V(a, Y(*a) - .1), (C if (i // 2) % 2 else C * .94) if wall_ else DK, 2 if wall_ else 0)
            QUAD(shell, V(a + o * .06, max(.05, Y(*a) - .42)), V(b + o * .06, max(.05, Y(*b) - .42)), V(b + o * .06, Y(*b) - .1), V(a + o * .06, Y(*a) - .1), hx('c9783f') if f.get('band') else hx('e2dccf'), 0, True)
            if wall_ and y > 1.2: B(m_ - o * .3, yaw, .5, L + .1, max(.2, y - .3), 0)
        mid = unary_union([l['g'] for l in f['L']]); c2 = f['L'][0]['g']
        for lim in (f['lo'], f['hi']):                                           # the wall across where the earth ends
            l = ACROSS(f, lim).intersection(P)
            for q in lines(l): a, b = np.array(q.coords[0]), np.array(q.coords[-1]); QUAD(shell, (a[0], 0, a[1]), (b[0], 0, b[1]), (b[0], Y(*b) - .1, b[1]), (a[0], Y(*a) - .1, a[1]), C, 2, True); m_ = (a + b) / 2; B(m_, math.atan2(*(b - a)), .5, math.dist(a, b), Y(*m_) - .4, 0)
        t = f['lo'] + 13; last = f['lo']; np_ = 0
        while t < f['hi'] - 8:                                                   # piers, moved a little where a road or a track is in the way
            for dt in (0, 3, -3, 6, -6, 9, -9, 12):
                l = lines(ACROSS(f, t + dt).intersection(P))
                if not l: continue
                a, b = np.array(l[0].coords[0]), np.array(l[0].coords[-1]); W = math.dist(a, b); ax = (b - a) / W; c = (a + b) / 2; col = quadbox(c, ax, min(2.6, W * .3) if W < 12 else 5.5, 1.7)
                if col.intersects(ga) or col.buffer(.8).intersects(rails_) or t + dt - last < 9 or any(g is not f and col.intersects(g['P'].buffer(.5)) for g in FLYS): continue
                top = Y(*c) - deep; capy = max(2.5, top - 1.7); yaw = math.atan2(ax[0], ax[1]); W2 = W - 1.2
                for s in ((0,) if W < 12 else (-1, 1)): q = Point(c + ax * s * 1.95).buffer(.85 if W < 12 else .75, 10); prism(shell, q, 0, capy + .1, C, 2, top=False); prism(gm, q.buffer(.25), 0, .5, PAL[0], 2); B(c + ax * s * 1.95, 0, 1.5, 1.5, capy)
                n_ = np.array([ax[1], -ax[0]]) * .85; V = lambda u, y, s: (*(c + ax * u + n_ * s)[:1], y, (c + ax * u + n_ * s)[1]); h0 = 1.5 if W < 12 else 3.2; h1 = W2 / 2
                for s in (-1, 1): QUAD(shell, V(-h0, capy, s), V(h0, capy, s), V(h1, top - .6, s), V(-h1, top - .6, s), C, 2, True); QUAD(shell, V(-h1, top - .6, s), V(h1, top - .6, s), V(h1, top, s), V(-h1, top, s), C, 2, True)
                for s in (-1, 1): QUAD(shell, V(s * h0, capy, -1), V(s * h0, capy, 1), V(s * h1, top - .6, 1), V(s * h1, top - .6, -1), DK, 2, True); QUAD(shell, V(s * h1, top - .6, -1), V(s * h1, top - .6, 1), V(s * h1, top, 1), V(s * h1, top, -1), C, 2, True)
                last = t + dt; np_ += 1; break
            t = max(t, last) + 24 if last > t - 10 else t + 6
        LN = hx('efe9da')                                                        # lines, and a low wall between the two directions
        for l in f['L']:
            g = l['g']
            for o_ in (f['w'] / 2 - .25, -f['w'] / 2 + .25):
                for q in lines(g.offset_curve(o_)): SHEET(gm, q.buffer(.07, cap_style='flat').intersection(P.buffer(-.4)), lambda x, z: Y(x, z) + .015, LN, 7, 6)
            for s in np.arange(3, g.length - 3, 9): q = substring(g, s, s + 3); SHEET(gm, q.buffer(.07, cap_style='flat'), lambda x, z: Y(x, z) + .015, LN, 7, 50)
        if len(f['L']) > 1:
            g, h = f['L'][0]['g'], f['L'][1]['g']; n = int(g.length / 4); cc = [(np.array(p.coords[0]) + np.array(h.interpolate(h.project(p)).coords[0])) / 2 for p in (g.interpolate(i / n, normalized=True) for i in range(n + 1))]; cc = [p for p in cc if P.contains(Point(p).buffer(1))]; f['mid'] = cc
            for i, (a, b) in enumerate(zip(cc, cc[1:])): BAR(shell, a, b, .45, Y, lambda x, z: Y(x, z) + .8, PAL[i % 2] if Y(*a) < 2 else hx('e2dccf'), 0); d = b - a; B((a + b) / 2, math.atan2(*d), .45, np.linalg.norm(d) + .05, .85, Y(*(a + b) / 2) - .05)
            for i in range(5, len(cc) - 3, 8): d = cc[i + 1] - cc[i]; put('lamp_tall', *cc[i], Y(*cc[i]) + .7, math.atan2(*d))
        else:
            g = f['L'][0]['g']
            for i, s in enumerate(np.arange(14, g.length - 10, 30)):
                p, q = g.interpolate(s), g.interpolate(s + 1); d = np.array([q.x - p.x, q.y - p.y]); o = np.array([d[1], -d[0]]) * (1 if i % 2 else -1); c = np.array([p.x, p.y]) + o * (f['w'] / 2 + .45)
                if any(h is not f and h['P'].buffer(3).contains(Point(c)) for h in FLYS): continue
                put('pole', *c, Y(*c), math.atan2(*d)); put('lamp_arm', *c, Y(*c), math.atan2(-o[0], -o[1]))
        print('flyover', f['cls'], 'piers', np_, 'parts', len(f['L']), [round(l['g'].length) for l in f['L']], 'middle', len(f.get('mid', [])), 'lamps', sum(1 for i in items if KIT[i[0]] in ('lamp_tall', 'lamp_arm') and i[2] > 1))
    under = FLYP.buffer(9).intersection(unary_union([f['P'].buffer(9) for f in FLYS if len(f['L']) > 1] or [Polygon()])).difference(unary_union([asphalt.buffer(.05), LOWP, SOLID.buffer(.3), rails_, foot, median])); prism(gm, under.buffer(-.3).buffer(.2), 0, .13, hx('c8beae'), 4); claimed = [p for p in polys(under, 30)]
    for p in polys(FLYP.difference(LOWP).intersection(under.buffer(-1)), 20): # what stands in the shade under the deck
        b = p.bounds
        for x in np.arange(b[0] + 2, b[2], 3.4):
            for z in np.arange(b[1] + 2, b[3], 4.6):
                q = Point(x, z).buffer(1.5)
                if R.random() < .55 or not p.contains(q) or asphalt.distance(q) < 3.2 or not free(q) or any(abs(x - v[0]) < 2.8 and abs(z - v[1]) < 2.8 for v in BLOCKS[-4000:]): continue
                w = R.choice(['bike', 'bike', 'scooter', 'scooter', 'auto', 'thela_fruit', 'thela_veg', 'bench', 'car', 'stall_a', 'cow']); put(w, x, z, .13, R.choice([0, math.pi]) + R.uniform(-.1, .1), col=hx(R.choice(['8c1f1f', '222222', '1f3f6f', '9a9a9a'])) if w in ('bike', 'scooter', 'car') else hx('e6b30f') if w == 'auto' else (1, 1, 1), v=R.randrange(8)); claim(q)
    claim(FLYP.buffer(.4))
def FLY3(): # raised roads for the traffic; no wire goes through a deck
    global wires
    for f in FLYS:
        for l in f['L']:
            for (k0, a), (k1, b) in zip(l['con'], l['con'][1:]):
                if b - a < 1e-5: continue
                s = substring(l['g'], a, b, True); n = max(2, int(s.length / 5)); q = [s.interpolate(i / n, normalized=True) for i in range(n + 1)]; edges_.append(dict(a=node(k0[:12], q[0]), b=node(k1[:12], q[-1]), w=f['w'], ow=int(l['ow']), m=1, ring=0, name=l['name'] or f.get('name'), p=[round(v, 2) for p in q for v in (p.x, p.y)], h=[round(FY(f, p.x, p.y), 2) for p in q]))
    n = len(wires); wires = [w for w in wires if not any(f['P'].buffer(.5).contains(Point(x, z)) and y > FY(f, x, z) - 2.2 for f in FLYS for x, y, z in w)]; print('wires cut', n - len(wires))
