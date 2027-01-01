# Part of bake_map.py (read in its scope): a bus stand. Its outline, its lanes and the plots of its halls are map data; the open halls, bays and the number of buses are ours (kit_bus.py).
BS = Z['bus']; CROWD = []
def BUS0(): # the paved yard, before houses are cut to the roads
    global STAND, asphalt, LANES
    STAND = max((q for r in table('infrastructure') if r['class'] == 'bus_station' for q in polys(loc(r['geometry']))), key=lambda q: q.area)
    near_ = [p.minimum_rotated_rectangle.buffer(2.6, join_style='mitre') for p, _ in feet if p.intersects(STAND.buffer(4))]
    LANES = [r['g'] for r in ground if r['cls'] == 'service' and r['g'].length > 60 and r['g'].intersection(STAND).length > 40 or r['cls'] in ('unclassified', 'unknown') and r['g'].intersects(STAND)]
    asphalt = asphalt.union(STAND.difference(unary_union(near_)).buffer(-.6).buffer(.6)).buffer(0); BS['plots'] = []
    for x, z in BS['halls']: p = min((p for p, _ in feet), key=lambda p: p.centroid.distance(Point(x, z))); BS['plots'].append(p.minimum_rotated_rectangle)
def BUS1(): # the halls are not houses
    global houses
    houses = [h for h in houses if not any(h['g'].intersection(p).area > .4 * h['g'].area for p in BS['plots'])]
def BUS2():
    global LIT, RAILOUT
    R = random.Random(91); LIT = globals().get('LIT', []); PLT = .15; HH = 4.5; nb = 0; busy = []; lanes = unary_union(LANES).buffer(2.9)
    bl = lambda p, yaw, w, d, h, y=0: BLOCKS.append([round(float(v), 2) for v in p] + [round(float(yaw), 4), round(w, 2), round(d, 2), round(h, 2), round(y, 2)])
    sv = NS + next(i for i, s in enumerate(real) if s['en'] == Z['name']); towns = [NS + i for i, s in enumerate(real) if s.get('town')]; liv = ['b3272d', '1f5a8c', '1d7a4a', 'c9671b', '6a2c70', '20808a', 'a61c4b', '2f3f8f']
    for hi_, P0 in enumerate(BS['plots']):
        q = list(P0.exterior.coords); c = np.array(P0.centroid.coords[0]); e = [np.subtract(q[1], q[0]), np.subtract(q[2], q[1])]; e.sort(key=lambda v: -np.linalg.norm(v)); L, D = [float(np.linalg.norm(v)) for v in e]; x_ = e[0] / L; f = np.array([-x_[1], x_[0]])
        if f[1] < 0: f = -f
        x_ = np.array([f[1], -f[0]]); yaw = math.atan2(f[0], f[1]); AT = lambda u, v: c + x_ * u + f * v                           # x_ is the right hand of somebody who looks out of the front f
        plat = quadbox(c, x_, L + 2.4, D + 4.4); prism(gm, plat, 0, PLT, hx('b5ab9c'), 2, top=False); edge = plat.difference(plat.buffer(-.35, join_style='mitre'))
        for k in range(int(L // 2) + 2): flat(gm, edge.intersection(quadbox(AT(-L / 2 - 1.2 + (k + .5) * 2, 0), x_, 2, 60)), PLT, hx('e0ae1c') if k % 2 else hx('26272a'), 7)
        flat(gm, plat.buffer(-.35, join_style='mitre'), PLT, hx('d8cfc2'), 4); claim(plat.buffer(.3))
        roof = quadbox(c, x_, L + 2.0, D + 4.0); prism(shell, roof, HH, HH + .32, hx('cfc8ba'), 2, under=True, toplayer=2); prism(shell, roof.difference(roof.buffer(-.18, join_style='mitre')), HH + .32, HH + .95, hx('e7dfcd'), 0); bl(c, yaw, L + 2, D + 4, .3, HH)
        prism(shell, roof.buffer(.03, join_style='mitre').difference(roof.buffer(-.02, join_style='mitre')), HH + .06, HH + .26, hx(['2b5f8a', '8c3b2e'][hi_ % 2]), 7)
        dm = D * .38; core = quadbox(c, x_, L - 5, dm); prism(shell, core, PLT, HH, hx('efe2c4'), 0, top=False); prism(shell, core.buffer(.02, join_style='mitre'), PLT, 1.15, hx(['7f9fb5', 'b9745a'][hi_ % 2]), 0, top=False); bl(c, yaw, L - 5, dm, HH)
        nc = max(3, round(L / 5.4))
        for s in (-1, 1):
            for k in range(nc + 1):
                p = AT(-L / 2 + .3 + (L - .6) * k / nc, s * (D / 2 + .7)); prism(shell, quadbox(p, x_, .42, .42), PLT, HH, hx('efe9da'), 0, top=False); prism(shell, quadbox(p, x_, .46, .46), PLT, 1.2, hx(['2b5f8a', '8c3b2e'][hi_ % 2]), 7); bl(p, yaw, .44, .44, HH)
                if k < nc:
                    m = AT(-L / 2 + .3 + (L - .6) * (k + .5) / nc, s * (D / 2 - .2)); put('tube', *m, HH - .04, yaw); LIT.append((float(m[0]), float(m[1]), .55))
                    if k % 2 == 0: put('bench', *m, PLT, yaw + (0 if s > 0 else math.pi)); bl(m, yaw, 1.5, .5, .6, PLT)
                    for _ in range(3): w = AT(-L / 2 + (L) * (k + R.random()) / nc, s * (D / 2 + R.uniform(.9, 1.7))); CROWD.append([round(float(v), 2) for v in (*w, yaw + (0 if s > 0 else math.pi) + R.uniform(-.9, .9))])
            n = int((L - 5.6) // 3.2); ys = yaw + (0 if s > 0 else math.pi)
            for k in range(n):                                                   # counters and stalls in the middle
                u = -n * 1.6 + 1.6 + k * 3.2; o = s * (dm / 2 + .02); kind = R.choices(['shop_a', 'shop_b', 'shop_c', 'shop_shut'], [4, 3, 3, 2])[0]; put(kind, *AT(u, o), PLT, ys, (.98, 1, 1)); put('sign', *AT(u, s * (dm / 2 + .13)), PLT + 3.0, ys, v=R.randrange(NS))
            for u in (-L * .28, L * .28): put('frameboard', *AT(u, s * (D / 2 + 2.12)), HH + .02, ys, v=sv)
            if hi_ in BS.get('front', []) and s < 0: continue                     # this side looks at the main road: no buses
            # bays: buses stand with the nose to the platform, a strip of paint on each side
            for k in range(int((L + 1.5) // 3.7) + 1):
                u = -L / 2 - .2 + 1.85 + k * 3.7
                for kind, l_, w_ in R.sample([('bus', 9.9, 2.5), ('bus', 9.9, 2.5), ('minibus', 7.0, 2.15)], 3) + [('minibus', 7.0, 2.15)]:
                    o = s * (D / 2 + 2.2 + .9 + l_ / 2); p = AT(u, o); b = quadbox(p, x_, w_ + .25, l_ + .3)
                    if not STAND.buffer(1).contains(b) or b.intersects(lanes) or not free(b, False) or any(b.intersects(t) for t in busy): continue
                    flat(gm, quadbox(AT(u - 1.85, o), x_, .1, 8), .012, hx('e6e2d6'), 7); busy.append(b)
                    if R.random() < .22: break
                    ya = yaw + (math.pi if s > 0 else 0) + R.uniform(-.02, .02); put(kind, *p, 0, ya, col=hx(R.choice(liv)), v=R.randrange(8)); claim(b); nb += 1
                    h_ = np.array([math.sin(ya), math.cos(ya)]); put('busboard', *(p + h_ * (l_ / 2 + .105)), 2.63 if kind == 'bus' else 2.31, ya, 1.0 if kind == 'bus' else .86, v=R.choice(towns)); break
    for x, z, yaw_, kind in BS.get('parked', []):
        w_, l_ = (2.5, 9.9) if kind == 'bus' else (2.15, 7.0); h_ = np.array([math.sin(yaw_), math.cos(yaw_)]); b = quadbox((x, z), h_, l_, w_)
        if free(b, False): put(kind, x, z, 0, yaw_, col=hx(R.choice(liv)), v=R.randrange(8)); claim(b); nb += 1; put('busboard', *(np.array([x, z]) + h_ * (l_ / 2 + .105)), 2.63 if kind == 'bus' else 2.31, yaw_, 1.0 if kind == 'bus' else .86, v=R.choice(towns))
    n = 0; hawk = ['thela_fruit', 'stall_a', 'auto', 'auto', 'stall_b', 'thela_veg', 'gumti', 'auto', 'stall_c', 'auto']                                                                      # hawkers and autos along the edge of the yard
    r = STAND.buffer(-2.4).exterior
    for s in np.arange(0, r.length, 3.4):
        a, b_ = r.interpolate(s), r.interpolate(s + 1); t = np.array([b_.x - a.x, b_.y - a.y]); t /= np.linalg.norm(t) or 1; bx = quadbox((a.x, a.y), t, 2.6, 2.2)
        if bx.intersects(lanes) or not free(bx, False) or main.intersects(bx) or R.random() < .3: continue
        nrm = np.array([t[1], -t[0]]); nrm = nrm if STAND.buffer(-3).distance(Point(a.x + nrm[0], a.y + nrm[1])) < STAND.buffer(-3).distance(a) else -nrm; k = hawk[n % len(hawk)]; n += 1; y_ = math.atan2(nrm[0], nrm[1])
        put(k, a.x, a.y, 0, y_, col=hx('e6b30f') if k == 'auto' else (1, 1, 1), v=R.randrange(8)); claim(bx)
        if k.startswith('stall'): bl((a.x, a.y), y_, 2, 1.4, 1.6)
        if k != 'auto': CROWD.append([round(float(v), 2) for v in (a.x + nrm[0] * 2, a.y + nrm[1] * 2, y_ + math.pi)])
    for s in np.arange(8, STAND.exterior.length, 32): # lamps on the edge
        a = STAND.buffer(-1).exterior.interpolate(s); b = Point(a).buffer(.5)
        if free(b, False) and not b.intersects(lanes) and not main.intersects(b): put('lamp_tall', a.x, a.y, 0, 0); claim(b)
    print('bus stand', round(STAND.area), 'buses', nb, 'crowd', len(CROWD), 'edge', n)
