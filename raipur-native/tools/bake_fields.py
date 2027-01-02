# Part of bake_map.py (read in its scope) for a place at the edge of a town: open land is divided into plots with low earth banks, crops, straw stacks and pump huts.
# The map has no plots here, so their shape and crops are estimates (January: wheat, gram, vegetables, paddy stubble). fields = dict(turn=angle, size=[least, most], keep=[[x, z, radius]...]).
FL = Z['fields']
def BANKS(l, w, h): # an earth bank with sloping sides, so that wheels climb over it
    for g in lines(l, 2):
        n = max(1, round(g.length / 7)); pts = [np.array(g.interpolate(i / n, normalized=True).coords[0]) for i in range(n + 1)]
        for a, b in zip(pts, pts[1:]):
            d = (b - a) / (np.linalg.norm(b - a) or 1); o = np.array([d[1], -d[0]]); L_ = np.linalg.norm(b - a)
            for s in (1, -1):
                q = [a + o * s * w, b + o * s * w, b, a]; P = np.array([(q[0][0], -.01, q[0][1]), (q[1][0], -.01, q[1][1]), (q[2][0], h, q[2][1]), (q[3][0], h, q[3][1])]); nr = np.cross(P[2] - P[0], P[1] - P[0]); nr = nr if nr[1] > 0 else -nr; nr /= np.linalg.norm(nr); c = np.cross(P[1] - P[0], P[2] - P[0])[1] > 0
                gm.add(P, nr, [(0, 0), (L_, 0), (L_, w), (0, w)], hx('b39a72'), (9, 15), [[0, 2, 1], [0, 3, 2]] if c else [[0, 1, 2], [0, 2, 3]])
def FIELDS():
    R = random.Random(404); ang = FL.get('turn', 0); lo, hi = FL.get('size', [26, 62]); rivr = globals().get('RIVER', Polygon()); rd = unary_union([globals().get('AIRF', Polygon()).buffer(3), asphalt.buffer(5.5), SOLID.buffer(7), rivr.buffer(9), water.buffer(4), AREA.buffer(40).difference(AREA.buffer(-1))] + [Point(k[:2]).buffer(k[2]) for k in FL.get('keep', [])] + [Polygon(q).buffer(2) for q in Z.get('lawns', [])]); land = AREA.difference(rd)
    out = []
    def cut(b): # halves a piece of land until it has the size of a plot
        x0, z0, x1, z1 = b; w, d = x1 - x0, z1 - z0
        if max(w, d) < hi * R.uniform(.7, 1): out.append(b); return
        t = R.uniform(.38, .62)
        if w > d: m = x0 + w * t; cut((x0, z0, m, z1)); cut((m, z0, x1, z1))
        else: m = z0 + d * t; cut((x0, z0, x1, m)); cut((x0, m, x1, z1))
    cut((-H * 1.5, -H * 1.5, H * 1.5, H * 1.5)); turn = lambda g, s=1: shapely.affinity.rotate(g, s * ang, origin=(0, 0), use_radians=True); n = __import__('collections').Counter(); ax = np.array([math.cos(ang), math.sin(ang)]); bank = []
    for b in out:
        for p in polys(turn(box(*b)).intersection(land), lo * lo * .45):
            p = p.buffer(-3).buffer(3, join_style='mitre').simplify(.4)
            for p in polys(p, lo * lo * .45):
                kind = R.choices(['wheat', 'young', 'veg', 'stubble', 'gram', 'bare'], [5, 3, 2.2, 3, 2, 1.2])[0]; inn = p.buffer(-1.0, join_style='mitre'); bank.extend(q.exterior for q in polys(p.buffer(-.25))); n[kind] += 1
                col = dict(wheat='a8a24a', young='5f8434', veg='8b7048', stubble='c9ad70', gram='738544', bare='96764f')[kind]; flat(gm, inn, .035, hx(col) * R.uniform(.92, 1.06), 15 if kind in ('veg', 'bare') else 17)
                step = dict(wheat=(3.1, 2.05), young=(3.1, 2.3), veg=(3.2, 2.3), gram=(3.2, 2.6), stubble=(3.6, 3.4), bare=(0, 0))[kind]; f = turn(inn, -1); x0, z0, x1, z1 = f.bounds; shapely.prepare(f)
                tone = np.array(dict(wheat=(1.12, 1.0, .62), young=(.72, 1.12, .5), veg=(1, 1, 1), gram=(.85, 1.02, .75), stubble=(1.25, 1.05, .7), bare=(1, 1, 1))[kind]) * R.uniform(.92, 1.06)
                if step[0]:
                    for x in np.arange(x0 + 1.6, x1 - 1.4, step[0]):
                        for z in np.arange(z0 + 1.1, z1 - 1, step[1]):
                            if not f.contains(box(x - 1.5, z - 1, x + 1.5, z + 1)) or kind == 'stubble' and R.random() < .35: continue
                            q = ax * x + np.array([-ax[1], ax[0]]) * z
                            if max(abs(q)) > H + 25: continue                             # far fields only keep their colour
                            put('crop_veg' if kind in ('veg', 'gram') else 'crop_wheat', *q, .03, -ang + R.choice([0, math.pi]), (1, dict(wheat=1, young=.62, veg=1, gram=.7, stubble=.3)[kind] * R.uniform(.92, 1.08), 1), tuple(tone * R.uniform(.94, 1.06))); n['patches'] += 1
                c = p.representative_point()
                if kind in ('stubble', 'bare') and R.random() < .55: q = np.array(p.buffer(-5).exterior.interpolate(R.random(), normalized=True).coords[0]) if not p.buffer(-5).is_empty and p.buffer(-5).geom_type == 'Polygon' else None; (put('paira', *q, .03, R.uniform(0, 6), R.uniform(.8, 1.15), (1.4, .86, .62)), BLOCKS.append([round(float(q[0]), 1), round(float(q[1]), 1), 0, 2.4, 2.4, 2.6]), n.update(['paira'])) if q is not None else None
                elif kind == 'veg' and R.random() < .5: put('scarecrow', c.x, c.y, .03, R.uniform(0, 6)); n['scarecrow'] += 1
                if R.random() < .13:
                    i = R.randrange(len(p.exterior.coords) - 1); q = np.array(p.exterior.coords[i]); q = q + (np.array(c.coords[0]) - q) / math.dist(q, c.coords[0]) * 4
                    if free(Point(q).buffer(2.5)): put('pumphut', *q, 0, -ang); BLOCKS.append([round(float(q[0]), 1), round(float(q[1]), 1), round(-ang, 3), 2.4, 2.2, 2.4]); claim(Point(q).buffer(3)); n['pumphut'] += 1
                claim(inn)
                for s in np.arange(R.uniform(3, 20), p.exterior.length, 23):     # trees stand on the banks
                    q = p.exterior.interpolate(s)
                    if R.random() < .33 and free(q.buffer(.8)) and math.hypot(q.x, q.y) < H * 1.5: put(R.choices(['tree_neem', 'tree_small', 'shrub', 'palm', 'tree_peepal', 'tree_gulmohar'], [4, 5, 5, 1.2, .5, .8])[0], q.x, q.y, 0, R.uniform(0, 6), R.uniform(.8, 1.15)); claim(q.buffer(.8)); n['trees'] += 1
    for l in bank: BANKS(l, .55, .26)
    print('fields', len(bank), dict(n))
def GURU(): # domes on a gurudwara outside a lake zone, flag pole beside it
    for x, z in Z.get('gurudwara', []):
        h = min(houses, key=lambda h: h['g'].distance(Point(x, z))); g = h['g']; r = g.minimum_rotated_rectangle; c = g.centroid if g.buffer(-4).contains(g.centroid) else polylabel(g, .5); k = min(1.9, math.sqrt(g.area) / 12); put('gdome', c.x, c.y, h['top'] - .3, 0, k)
        for q in list(r.exterior.coords)[:4]:
            v = np.array([c.x, c.y]) + (np.array(q) - [c.x, c.y]) * .8
            if g.contains(Point(v).buffer(1)): put('gdome', *v, h['top'] - .2, 0, k * .4)
        for a in np.arange(0, 6.3, .2):
            q = Point(c.x + math.sin(a) * (math.sqrt(g.area) * .8 + 3), c.y + math.cos(a) * (math.sqrt(g.area) * .8 + 3))
            if free(q.buffer(.9)): put('nishan', q.x, q.y, 0, 1); claim(q.buffer(1)); break
