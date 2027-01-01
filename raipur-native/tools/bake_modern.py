# Part of bake_map.py (read in its scope): malls, hotels, offices and showrooms with fronts of glass and panels, and the large temple of VIP Road with its garden.
# Outlines, places and the temple's length, width and direction are map data; storeys, fronts, colours and names are our own (docs/locations/vip-road.md). Pieces: kit_modern.py.
hx = lambda s: np.array([int(s[i:i + 2], 16) for i in (0, 2, 4)]) / 255; MC = [hx(c) for c in 'f4f4f1 e9e6df d9dcde 9aa3aa 5b646c c9a98a b7573a 2f5f86 e8d9b8 7d8c80'.split()]; DARKG = hx('37444c'); GLOW = []
FH = dict(mall=4.9, hotel=3.4, office=3.8, showroom=4.4)
def MSTYLE(hi, h): # which houses get such a front: the ones named in zones.json, and large ones beside the two main roads
    g = h['g']; p = next((m for m in Z['modern'] if g.buffer(2).contains(Point(m[:2]))), None); R = random.Random(hi * 31 + 7)
    if p: return p[2], p[3], p[4] if len(p) > 4 else None
    d = g.distance(mainedge); A = g.area
    if A > 330 and d < 70 and g.minimum_rotated_rectangle.area < A * 1.5: s = R.choices(['showroom', 'office', 'hotel'], [4, 3, 3 if A < 1500 else 1])[0]; return s, dict(showroom=R.choice([2, 2, 3]), office=R.choice([3, 4, 5]), hotel=R.choice([4, 5, 6]))[s], ''
    return ('office', R.choice([2, 3]), None) if A > 900 else None
def MODERN(hi, h, E, F, st):
    g = h['g']; side = lambda e: (lambda m, o, L: (lambda w: (o @ w / (np.linalg.norm(w) or 1)) + min(L, 40) * .012 - np.linalg.norm(w) * .006)(np.array(shapely.shortest_line(Point(m), mainedge).coords[-1]) - m))((e[0] + e[1]) / 2, outward(*e), np.linalg.norm(e[1] - e[0]))
    F = max(range(len(E)), key=lambda i: side(E[i])); biz = [s for s in real if s.get('biz')]; kind, n, name = st; R = random.Random(hi * 131 + 11); fh = FH[kind]; g0 = 5.0 if kind != 'office' else 4.4; top = g0 + (n - 1) * fh; ca, cb = MC[R.choice([0, 0, 1, 2, 8])], MC[R.choice([3, 4, 5, 6, 7, 9])]
    if kind == 'mall': ca, cb = MC[0], MC[6]
    near = lambda o, m: shapely.Point(m + o * 3).distance(mainedge) < 45
    for i, (a, q) in enumerate(E):
        L = float(np.linalg.norm(q - a)); d = (q - a) / L; o = outward(a, q); yaw = math.atan2(o[0], o[1]); m = (a + q) / 2
        clear = not any(houses[j]['g'].distance(shapely.Point(m + o * 1.5)) < .2 for j in tree.query(shapely.Point(m + o * 1.5).buffer(.2)) if j != hi); wall(shell, a, q, 0, top, DARKG if kind == 'office' else ca * .8, 0, top)
        prism(shell, quadbox(m - o * .12, d, L, .24), top, top + .9, ca, 0)
        if L < 2.2 or not clear: continue
        k = max(1, round(L / 4)); sx = L / k / 4; face_ = i == F or near(o, m); mid = (k - 1) / 2; ent = i == F and L > 15 and not quadbox((a + q) / 2 + o * 3.6, d, 11.5, 7.4).intersects(asphalt)      # no room for a porch beside a narrow lane
        for j in range(k):
            u = a + d * L * (j + .5) / k; off = abs(j - mid) * L / k; B_ = R.random()
            for f in range(n):
                y = 0 if f == 0 else g0 + (f - 1) * fh; hh = g0 if f == 0 else fh; col = ca
                if f == 0:
                    if ent and off < 5.5: continue
                    if kind == 'office': w = 'mg_curtain' if face_ else 'mg_ribbon'
                    elif face_: put('mg_store', *u, 0, yaw, (sx, hh / 4.5, 1), cb); continue
                    else: w = 'mg_panel' if (j + hi) % 3 else 'mg_ribbon'
                elif kind == 'office': w = 'mg_curtain' if face_ and (j % 7 or k < 7) else 'mg_ribbon'; col = MC[2] if w == 'mg_curtain' else ca
                elif kind == 'hotel': w = 'mg_room' if k < 3 or not (j in (0, k - 1)) else 'mg_panel'; col = ca if w == 'mg_room' else cb
                elif kind == 'mall': w = 'mg_curtain' if face_ and off < L * .16 or face_ and j % 6 < 2 else 'mg_panel'; col = MC[2] if w == 'mg_curtain' else cb if j % 6 == 5 else ca
                else: w = 'mg_curtain' if face_ and 0 < j < k - 1 else 'mg_panel'; col = MC[2] if w == 'mg_curtain' else cb
                if ent and off < 5.5 and f == 1: w = 'mg_panel'; col = cb
                put(w, *u, y, yaw, (sx, hh / 4, 1), col)
                if kind in ('office', 'mall') and w == 'mg_curtain' and j % 2 == 0 and f: put('mg_fin', *(a + d * L * j / k), y, yaw, (1, hh / 4, 1), cb)
            put('mg_trim', *u, top, yaw, (sx, 1, 1), cb if kind in ('showroom', 'hotel') else ca)
        if ent: put('mg_entry', *m, 0, yaw); [BLOCKS.append([round(float(v), 2) for v in (*(m + d * s * 4.6 + o * 6.4), yaw, .8, .8, 4.6, 0)]) for s in (-1, 1)]; extra.append(quadbox(m + o * 6, d, 12, 12)); claim(quadbox(m + o * 6, d, 12, 12)); GLOW.append((*(m + o * 4), .8)); GLOW.append((*(m + o * 8), .5))
        if i == F and name is not None: # the name board
            s = next((s for s in real if s['en'] == name), None) or (biz[hi % len(biz)] if biz else None)
            if s:
                ks = min(4.2 if kind in ('mall', 'hotel') else 3.2, L * .7 / 3.05); put('sign', *(m + o * (.97 if kind in ('office', 'mall') else .3)), (top - 1.1 * ks - .4) if top > 9 or not ent else 6.2, yaw, (ks, ks, 1), v=NS + real.index(s))
                if name: s['used'] = True; s['x'], s['z'] = [round(float(t), 1) for t in m + o * 3]
        if face_ and i == F: # paved ground with parked cars in front
            lot = Polygon([a, q, q + o * 12, a + o * 12]).difference(asphalt).difference(SOLID); apron.extend(x for x in polys(lot) if x.distance(shapely.Point(m)) < 1)
            for s in np.arange(2, L - 1.5, 2.9):
                w = a + d * s + o * (9.5 if L > 15 else 5.5); b = quadbox(w, d, 2.3, 4.6)
                if R.random() < .5 and lot.contains(b) and free(b): put('car', *w, 0, yaw + (math.pi if R.random() < .4 else 0), col=hx(R.choice(['e8e8e4', 'e8e8e4', 'd8d8d6', '7c1717', '18365f', '8a8f94', '3a3d42', '1b1b1d'])), v=R.randrange(8)); claim(b)
    flat(shell, g, top, ROOF, 2); rr = g.buffer(-2.5); done = []
    for _ in range(int(min(40, 3 + g.area / 130))):
        if rr.is_empty: break
        bb = rr.bounds; p = shapely.Point(R.uniform(bb[0], bb[2]), R.uniform(bb[1], bb[3])); b = p.buffer(2.1)
        if rr.contains(b) and not any(b.intersects(t) for t in done) and len(done) < 2 + g.area / 420: done.append(b); put('mg_chiller' if R.random() < .7 else 'tank', p.x, p.y, top, math.atan2(*(E[F][1] - E[F][0])) + math.pi / 2, col=(1, 1, 1) if len(done) % 4 else (.06, .06, .07))
    h.update(floors=n, top=top + .9, shop=False, paint=ca); stat['modern'] = stat.get('modern', 0) + 1
if 'rammandir' in Z: # the plot of the temple is taken out of the row of houses
    T_r = Z['rammandir']; RC = np.array(T_r['at'], float); RY = T_r['yaw']; RF = np.array([math.sin(RY), math.cos(RY)]); RX = np.array([math.cos(RY), -math.sin(RY)]); RP = lambda u, v: RC + RX * u + RF * v
    houses = [h for h in houses if not any(h['g'].buffer(1).contains(Point(q)) for q in [T_r['at'], T_r['gate']])]; RPL = quadbox(RP(0, -1), RX, 17, 32); RGV = float((np.array(T_r['gate']) - RC) @ RF); RGU = float((np.array(T_r['gate']) - RC) @ RX); RMP = [RPL]
    u0, u1, v0 = T_r['yard']; RYARD = Polygon([RP(u0, v0), RP(u1, v0), RP(u1, RGV), RP(u0, RGV)]); RWAY = Polygon([RP(RGU - 3.6, RGV + 1), RP(RGU + 3.6, RGV + 1), RP(3.6, 14), RP(-3.6, 14)])
    green = green.union(RYARD.difference(asphalt.buffer(2.3)))
def RAM():
    BL = lambda p, w, d, h, y=0: BLOCKS.append([round(float(t), 2) for t in (p[0], p[1], RY % (2 * math.pi), w, d, h, y)]); ST, SR = hx('f1ece0'), hx('d9b79a'); H_ = 1.6
    prism(gm, RPL.buffer(.5, join_style='mitre'), 0, .35, hx('e6dfd0'), 5); prism(gm, RPL, .35, H_, ST, 5, top=False); prism(gm, RPL.buffer(.14, join_style='mitre'), H_ - .2, H_, SR, 5, top=False); flat(gm, RPL.buffer(.14, join_style='mitre'), H_, ST, 5)
    steps(gm, RP(0, 15.14), RF, RX, 9, H_, 4.2, ST); put('rammandir', *RP(0, 0), H_, RY, v=99); court = quadbox(RP(0, -.5), RX, 26, 44).union(RWAY).difference(RPL.buffer(.4)); prism(gm, court, 0, .05, hx('e9dfcd'), 5)
    apron.append(court.union(RPL))                                               # no grass grows through the paving
    path = RWAY.boundary.buffer(.12).intersection(RYARD).difference(RPL); flat(gm, path, .06, SR, 5)
    for p, w, d, h, y in ((RP(0, -8.5), 9.6, 9.6, 12, 0), (RP(0, -3.7), 6.4, 1.9, 7, 0)): BL(p, w, d, h, y)
    for x in (-5.4, -1.9, 1.9, 5.4):
        for z in (-2.9, .4, 3.6, 6.6):
            if abs(x) > 2 or z > 6: BL(RP(x, z), .8, .8, 5.4, H_)
    for s in (-1, 1): BL(RP(s * 5.4, 1.85), .5, 9, 1, H_); BL(RP(s * 3.65, 6.6), 3, .5, 1, H_); [BL(RP(s * 2.2, z), .75, .75, 4.8, H_) for z in (9, 11.4)]
    gt = np.array(T_r['gate'], float); gy = T_r.get('gateyaw', RY); gx = np.array([math.cos(gy), -math.sin(gy)]); put('rm_gate', *gt, 0, gy, v=99); [BLOCKS.append([round(float(t), 2) for t in (*(gt + gx * x), gy % (2 * math.pi), w, 1.8, 7, 0)]) for x, w in ((-6.9, 1.5), (-3.3, 1.7), (3.3, 1.7), (6.9, 1.5))]
    fc = Polygon([tuple(gt + gx * u + RF * v) for u, v in ((-9, -1), (9, -1), (10, 34), (-10, 34))]).difference(asphalt.buffer(.05)).difference(SOLID); apron.extend(x for x in polys(fc) if x.distance(Point(gt)) < 1)      # paved ground between gate and road
    claim(RPL.buffer(1)); claim(court); claim(quadbox(gt, gx, 16, 3)); claim(RWAY.buffer(.5)); extra.append(quadbox(gt + RF * 6, gx, 7, 14))
    c = list(RYARD.exterior.coords)
    for a, b in zip(c, c[1:]): # the garden wall, left open for the gate and where a neighbour stands
        a, b = np.array(a), np.array(b); L = np.linalg.norm(b - a); t = (b - a) / L; k = max(1, round(L / 3)); yw = math.atan2(t[0], t[1]) - math.pi / 2; fr = abs(t @ RF) < .1 and abs((a - RC) @ RF - RGV) < 1
        for j in range(k):
            p = a + t * L * (j + .5) / k
            if fr and abs((p - gt) @ gx) < 9.2 or SOLID.distance(Point(p)) < .8 or asphalt.distance(Point(p)) < 1: continue
            put('rm_wall', *p, 0, yw, (L / k / 3, 1, 1)); BLOCKS.append([round(float(v), 2) for v in (*p, yw % (2 * math.pi), L / k, .4, 1.5, 0)]); claim(quadbox(p, t, 3, .7))
    for s in (-1, 1):
        put('rm_deep', *RP(s * 7.2, 21.5), .05, RY); BL(RP(s * 7.2, 21.5), 1.6, 1.6, 6); claim(Point(RP(s * 7.2, 21.5)).buffer(1.5))
        for v in np.arange(23.5, RGV - 3, 3.0): # beds of flowers beside the way, palms and benches behind them
            p = RP(s * 5.1 + RGU * (v - 14) / (RGV - 14), v); put('flowers', *p, .05, v, 1.0); claim(Point(p).buffer(.9))
            if int(v * 2) % 4 == 3: p = RP(s * 7.4 + RGU * (v - 14) / (RGV - 14), v); put('palm', *p, 0, v, .72); claim(Point(p).buffer(1))
            else: p = RP(s * 6.7 + RGU * (v - 14) / (RGV - 14), v); put('bench', *p, 0, RY - s * math.pi / 2); claim(Point(p).buffer(1))
        for v in np.arange(-17, 15, 4): p = RP(s * 11.8, v); put('tree_ashoka' if int(v) % 8 else 'flowers', *p, .05, v, .8); claim(Point(p).buffer(.6))
        put('lamp_tall', *RP(s * 11, 17), .05, RY); claim(Point(RP(s * 11, 17)).buffer(.6)); put('lamp_tall', *RP(s * 11, -18.5), .05, RY); claim(Point(RP(s * 11, -18.5)).buffer(.6))
    for u, v, w in ((0, 18, .15), (0, 9, .15), (0, 2, .35), (7, -4, .15), (-7, -4, .15), (0, 27, .2), (0, RGV + 3, .4)): GLOW.append((*RP(u, v), w))
def LIGHTS(): LIT.extend((float(x), float(z), w) for x, z, w in GLOW)
