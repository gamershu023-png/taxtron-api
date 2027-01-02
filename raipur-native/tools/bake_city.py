# Part of bake_map.py for a place without a roundabout (read in its scope) or with a memorial in the middle: the crossings, signals and big structures of a city chowk.
def OUTER(r): # the side of a one-way carriageway that is away from the divider
    g = r['g']; p = g.interpolate(.5, normalized=True); a, b = g.interpolate(max(0, g.length / 2 - 1)), g.interpolate(min(g.length, g.length / 2 + 1)); t = np.array([b.x - a.x, b.y - a.y]); t /= np.linalg.norm(t) or 1; nr = np.array([t[1], -t[0]])
    d = [median.distance(Point(np.array([p.x, p.y]) + nr * k * (r['w'] / 2 + 1))) if not median.is_empty else 0 for k in (1, -1)]; return 1 if d[0] > d[1] else -1
for l in ZEBRA:                                                                  # bars lie along the road, one beside the other across it
    c = list(l.coords); a, b = np.array(c[0]), np.array(c[-1]); t = (b - a) / np.linalg.norm(b - a)
    near = min((r for r in ground if r['major']), key=lambda r: r['g'].distance(l.interpolate(.5, normalized=True))); q = near['g'].project(l.interpolate(.5, normalized=True)); u, v = near['g'].interpolate(max(0, q - .5)), near['g'].interpolate(q + .5 if q + .5 < near['g'].length else q); ax = np.array([v.x - u.x, v.y - u.y]); ax /= np.linalg.norm(ax) or 1
    for s in np.arange(.5, l.length - .2, 1.0): p = l.interpolate(s); paint(quadbox((p.x, p.y), ax, 3.0, .5))
SIGNALS, WALLS = [], []
for r in table('infrastructure'):
    if r['class'] != 'traffic_signals': continue
    p = loc(r['geometry'])
    if p.geom_type != 'Point' or not AREA.contains(p): continue
    near = min((x for x in ground if x['major']), key=lambda x: x['g'].distance(p)); g = near['g']; q = g.project(p); u, v = g.interpolate(max(0, q - .6)), g.interpolate(min(g.length, q + .6)); t = np.array([v.x - u.x, v.y - u.y]); t /= np.linalg.norm(t) or 1; nr = np.array([t[1], -t[0]])
    for sd in ((1, -1) if near['ow'] else (1,)):                                  # on the left of the traffic first
        for o_ in (.9, 1.6, 2.4):
            w = np.array([p.x, p.y]) + nr * sd * (near['w'] / 2 + o_)
            if free(Point(w).buffer(.3)) or median.contains(Point(w)):
                # the arm (+z of the piece) reaches over the road, the lamps look back at the traffic
                put('signal', *w, .25 if median.contains(Point(w)) else 0, math.atan2(-nr[0] * sd, -nr[1] * sd), (1, 1, 1)); extra.append(Point(w).buffer(.5)); SIGNALS.append([round(float(x), 1) for x in (*p.coords[0], *t)]); break
        else: continue
        break
if 'clock' in Z:
    x, z = Z['clock']; base = Point(x, z).buffer(3.6, 24); near = min((r for r in ground if r['major']), key=lambda r: r['g'].distance(Point(x, z)))['g']; q = near.project(Point(x, z)); u, v = near.interpolate(q - 1), near.interpolate(q + 1); CLOCKYAW = math.atan2(-(v.y - u.y), v.x - u.x)
    put('clock', x, z, .2, CLOCKYAW, v=NS + next(i for i, s in enumerate(real) if s['en'] == Z['name'])); extra.append(Point(x, z).buffer(3.2)); BLOCKS.append([x, z, round(CLOCKYAW, 3), 4.2, 4.2, 15]); Z['clock'] = [x, .2, z, round(CLOCKYAW, 4)]
if 'skywalk' in Z:
    sk = Z['skywalk']; y = sk['y']; cols = []; cx, cz, rr = sk['ring']; R = random.Random(12)
    def bay(p, yaw, k, l):
        put('sky_bay', *p, y, yaw, (1, 1, l / 6), v=k); f = R.random()
        if f < .62: put('sky_deck', *p, y, yaw, (1, 1, l / 6))
        if f < .34: put('sky_roof', *p, y, yaw, (1, 1, l / 6))
    def column(p, yaw):
        if asphalt.buffer(-.6).contains(Point(p)) or SOLID.distance(Point(p)) < 1.2: return False
        put('sky_col', *p, 0, yaw); extra.append(Point(p).buffer(1)); BLOCKS.append([round(float(p[0]), 1), round(float(p[1]), 1), 0, 1.5, 1.5, 6]); cols.append(p); return True
    n = round(2 * math.pi * rr / 6)
    for k in range(n): a = 2 * math.pi * k / n; bay((cx + math.sin(a) * rr, cz + math.cos(a) * rr), a + math.pi / 2, k, 2 * math.tan(math.pi / n) * (rr + 1.8))
    for k in range(4):
        for da in (0, .12, -.12, .25, -.25, .4, -.4):
            a = math.pi / 4 + k * math.pi / 2 + da
            if column((cx + math.sin(a) * rr, cz + math.cos(a) * rr), a): break
    for L_ in sk['lines']:
        g = LineString(L_); m_ = round(g.length / 6); last = 0
        for k in range(m_):
            a, b = g.interpolate(k / m_, normalized=True), g.interpolate((k + 1) / m_, normalized=True); yaw = math.atan2(b.x - a.x, b.y - a.y); bay(((a.x + b.x) / 2, (a.y + b.y) / 2), yaw, k, g.length / m_ + .05); last += 1
            if last >= 3 and column((a.x, a.y), yaw): last = 0
    print('skywalk', len(cols), 'columns')
if 'frames' in Z:                                                                # yellow steel frames with the name of the chowk, across the dividers of the big roads
    R0, sv = Z['frames'][0], NS + next(i for i, s in enumerate(real) if s['en'] == Z['name']); fr = []
    for dist_ in (R0, R0 + 4, R0 + 8, R0 + 13, R0 + 20):
        for p in polys(median.intersection(O.buffer(dist_ + .5).difference(O.buffer(dist_ - .5))), .3):
            c = np.array(p.centroid.coords[0]); l = np.linalg.norm(c); o = c / l
            if any(o @ f > .8 for f in fr): continue
            near = min((r for r in ground if r['ow'] and r['major'] and not r['ring']), key=lambda r: r['g'].distance(Point(c)))['g']; q = near.project(Point(c)); u, v = near.interpolate(max(0, q - 1)), near.interpolate(q + 1); t = np.array([v.x - u.x, v.y - u.y]); t /= np.linalg.norm(t); yaw = math.atan2(t[0], t[1]); ax = np.array([t[1], -t[0]])
            put('chowkframe', *c, .25, yaw); extra.append(Point(c).buffer(.7)); BLOCKS.append([round(float(c[0]), 1), round(float(c[1]), 1), 0, .7, .7, 5]); fr.append(o)
            for k in (-1, 1):
                for f in (0, 1): put('frameboard', *(c + ax * k * 2.1 + t * (.09 if f == 0 else -.09)), 5.05, yaw + math.pi * f, v=sv)
    print('frames', len(fr))
NB = 0
for s in real:                                                                   # name boards of real places, beside the nearest road and facing it
    if 'board' not in s: continue
    pl = next((q for q in Z['places'] if q['hi'] == s['hi'] or q['n'].split(',')[0] in s['en'] or s['en'].split(',')[0] in q['n']), None)
    if not pl: continue
    o = Point(pl['x'], pl['z']); best = None
    for dd in np.arange(2, 46, 1.5):
        for an in np.arange(0, 2 * math.pi, .35):
            w = (o.x + math.sin(an) * dd, o.y + math.cos(an) * dd); P_ = Point(w); da = asphalt.distance(P_)
            if 1.0 < da < 3.4 and free(P_.buffer(1.5)) and not any(e.distance(P_) < 2 for e in extra): best = w; break
        if best: break
    if best:
        e = shapely.shortest_line(Point(best), asphalt).coords[-1]; yaw = math.atan2(e[0] - best[0], e[1] - best[1]); put('nameboard', *best, .1, yaw, v=NS + real.index(s)); bx = quadbox(best, (math.cos(yaw), -math.sin(yaw)), 3.2, .6); extra.append(bx); s['used'] = True; NB += 1
if Z.get('walls'):                                                               # offices and colleges stand behind compound walls
    nw = 0; shopt = STRtree([h['g'] for h in houses if h.get('shop')] or [Polygon()])
    for ri, r in enumerate(ground):
        if not r['major'] or not r['g'].intersects(AREA): continue
        for sd in ((OUTER(r),) if r['ow'] else (1, -1)):
            for l in lines(r['g'].offset_curve(-sd * (r['w'] / 2 + 2.3)), 8):
                R = random.Random(ri * 31 + sd)
                if Z['walls'] < 1 and R.random() > Z['walls']: continue
                sty = R.choice('aabcc'); run = R.randrange(4, 12); n = int(l.length // 3)
                for k in range(n):
                    if k and k % 16 == run: continue                             # a gateway now and then
                    if k % 32 == 31: sty = R.choice('aabcc')
                    a, b = l.interpolate(k * 3), l.interpolate(k * 3 + 3); d = np.array([b.x - a.x, b.y - a.y]); L = np.linalg.norm(d); d /= L or 1; m_ = ((a.x + b.x) / 2, (a.y + b.y) / 2); bx = quadbox(m_, d, L, .3); P_ = Point(m_)
                    if L < 2.6 or 'steel' in Z and PLANT0.difference(YARD).distance(P_) < 14 or any(math.dist(m_, q[:2]) < 17 for q in Z.get('rounds', [])) or not AREA.contains(P_) or not free(bx) or any(e.intersects(bx) for e in extra) or SOLID.distance(bx) < .8 or asphalt.distance(bx) < 1.8 or len(shopt.query(P_, predicate='dwithin', distance=11)): continue
                    put('cwall_' + sty, *m_, 0, math.atan2(-d[1], d[0]), (L / 3, 1, 1)); WALLS.append(bx); nw += 1
    print('wall panels', nw); extra += WALLS
print('boards', NB, 'signals', len(SIGNALS), 'crossings', len(ZEBRA))
