# Part of bake_map.py (read in its scope): what makes one house differ from the next. Long fronts fall into units of their own colour; then
# bands over the windows, pilasters, a painted foot, a porch on pillars, a frame round the windows, a tiled awning, a crest on the parapet, outside stairs.
# Everything goes to its own mesh (deco.bin), which is not drawn far away, so a cheap phone does not pay for it.
X2 = lambda a, b: a[0] * b[1] - a[1] * b[0]
STYLES = ['band', 'pillar', 'frame', 'porch', 'tile', 'plain']
DADO = [hx(c) for c in '7d3b2e 8a4a35 5a6b73 6b5644 4f6b5c 94643c 7a7468 a0522d 51607a'.split()]
def unit(a, q, R, paint, second): # [(from, to, colour)] along the wall
    L = float(np.linalg.norm(q - a)); k = max(1, round(L / R.uniform(7, 10))) if L > 13 else 1; cr = hx('f1e6d0'); c = [paint, second * .5 + cr * .5] + [np.clip(PAINT[R.randrange(len(PAINT))] * .62 + cr * .38, 0, 1) for _ in range(4)]
    return [(L * i / k, L * (i + 1) / k, c[0] if k == 1 else c[i % len(c)]) for i in range(k)]
def bar(a, d, o, s0, s1, y0, y1, dep, col, lay=0, bottom=True, off=0.): # a box on the wall from s0 to s1, standing out by dep
    p, r = a + d * s0 + o * off, a + d * s1 + o * off; P, Q = p + o * dep, r + o * dep; wall(deco, P, Q, y0, y1, col, lay, y1)
    wall(deco, p, P, y0, y1, col * .97, lay, y1); wall(deco, Q, r, y0, y1, col * .97, lay, y1)
    for y, up in ((y1, 1), (y0, -1)):
        if up < 0 and not bottom: continue
        deco.add([(t[0], y, t[1]) for t in (p, r, Q, P)], UP * up, [(s0, 0), (s1, 0), (s1, dep), (s0, dep)], col * (1 if up > 0 else .7), (9, lay), [[0, 1, 2], [0, 2, 3]] if up < 0 else None)
def FRONT(hi, a, q, d, o, yaw, L, front, n, plinth, top, par, trim, bays, bal, bw, bs, units, hall, near):
    H_ = random.Random(hi * 31 + 7 + SEED); st = H_.choices(STYLES, [5, 4, 3, 4, 3, 1])[0]; R = random.Random(hi * 1009 + int(L * 100)); light = H_.random() < .7; tc = hx('efe9dc') if light else trim * .6 + hx('cdbfa8') * .4
    k = max(1, int((L - .5) // (3.0 if not hall else 3.6))); win = [L * (j + .5) / k for j in range(k)]; mid = L / 2 + bs; dj = win[k // 2]; dado = DADO[H_.randrange(len(DADO))]
    # painted foot, left open at the door
    if not bays and H_.random() < .75:
        for s0, s1 in (((0, dj - .72), (dj + .72, L)) if front else ((0, L),)):
            if s1 - s0 > .3: bar(a, d, o, s0, s1, 0, plinth + .62, .03, dado, 0, False)
    for s0, s1, c in units[1:]: bar(a, d, o, s0 - .09, s0 + .09, 2.95 + plinth if bays else 0, top + par, .1, tc, 2, bool(bays))      # where two units meet
    if not front and st not in ('band', 'pillar'): return
    f0 = 1 if bays else 0
    if st == 'band':
        for f in range(f0, n):
            y = plinth + f * FL + 2.42; cov = bal and f < n - 1
            for s0, s1 in (((.0, mid - bw / 2 - .05), (mid + bw / 2 + .05, L)) if cov else ((0, L),)):
                if s1 - s0 > .8: bar(a, d, o, max(0, s0), min(L, s1), y, y + .09, .5 if front else .32, tc, 2)
    if st == 'pillar':
        for j in range(k + 1):
            if 0 < j < k and (not front or j % 2): continue
            s = min(max(L * j / k, .14), L - .14)
            if bal and abs(s - mid) < bw / 2 and 0 < j < k: continue
            y0 = plinth + 3.0 if bays else 0; bar(a, d, o, s - .14, s + .14, y0, top + par + .12, .13, tc, 2, bool(bays))
    if not front: return
    if st == 'frame' and n > 1:
        for j in sorted(R.sample(range(k), max(1, k // 2))):
            s = win[j]
            if bal and abs(s - mid) < bw / 2 + 1.1: continue
            w = min(1.15, L / k / 2 - .06); y0 = plinth + FL + .55; y1 = top - .35
            for e in (-1, 1): bar(a, d, o, s + e * w - .07, s + e * w + .07, y0, y1, .5, tc, 2)
            bar(a, d, o, s - w - .07, s + w + .07, y1, y1 + .14, .5, tc, 2); bar(a, d, o, s - w - .07, s + w + .07, y0 - .14, y0, .5, tc, 2)
    if len(units) > 1 and not bal: # every unit has its balconies
        for s0, s1, c in units:
            if R.random() < .3: continue
            j = min(range(k), key=lambda j: abs(win[j] - (s0 + s1) / 2)); w = min(R.choice([2.6, 3.0, 4.4]), s1 - s0 - .4); s = min(max(win[j], s0 + w / 2 + .15), s1 - w / 2 - .15); rk = R.choice(['rail_steel', 'rail_jali']); col = tc if rk == 'rail_jali' else hx('6d6258')
            for f in range(1, n):
                y = plinth + f * FL; bar(a, d, o, s - w / 2, s + w / 2, y - .14, y, 1.0, tc, 2); nr = max(1, round(w / 1.5))
                for i in range(nr): put(rk, *(a + d * (s + ((i + .5) / nr - .5) * w) + o * .95), y, yaw, (w / nr / 1.5, 1, 1), col)
                for e in (-1, 1): put(rk, *(a + d * (s + e * (w / 2 - .05)) + o * .5), y, yaw + e * math.pi / 2, (.63, 1, 1), col)
                if R.random() < .3: put('clothes', *(a + d * s + o * .88), y + .95, yaw, (min(1.3, w / 2.4), 1, 1), v=R.randrange(8))
    if st == 'tile' and not (bal and n > 1):
        y = plinth + (3.05 + .5 if bays else 2.95); dep = 1.15; c = hx(R.choice(['a5573a', '94492f', 'b06a45', '8a4f3a']))
        if y < top + par - .2:
            p, r = a - d * .15, q + d * .15; P, Q = p + o * dep, r + o * dep; slope(deco, (p[0], y, p[1]), (r[0], y, r[1]), (Q[0], y - .45, Q[1]), (P[0], y - .45, P[1]), c, 10)
            nn = np.array([0, -1, 0.]); deco.add([(P[0], y - .5, P[1]), (Q[0], y - .5, Q[1]), (r[0], y - .05, r[1]), (p[0], y - .05, p[1])], nn, [(0, 0), (L, 0), (L, 1), (0, 1)], c * .5, (9, 2), [[0, 1, 2], [0, 2, 3]] if X2(Q - P, r - Q) > 0 else None); wall(deco, P, Q, y - .5, y - .45, c * .8, 2, y)
            for s in np.linspace(.2, L - .2, max(2, round(L / 2.6))): bar(a, d, o, s - .04, s + .04, y - .62, y - .5, dep - .1, hx('5a3d28'), 2)
    if st == 'porch' and not bal and not bays and near > 2.6 and L > 3.6:
        w = min(L, R.choice([3.4, 4.4, 5.6])); s0 = min(max(0, dj - w / 2), L - w); dep = min(2.1, near - .9); y = plinth + FL - .25
        bar(a, d, o, s0, s0 + w, y, y + .2, dep, tc, 2); bar(a, d, o, s0 + .05, s0 + w - .05, 0, .16, dep - .1, hx('b9ad98'), 5, False)
        m_ = max(2, round(w / 2.4) + 1)
        for j in range(m_):
            s = s0 + .2 + (w - .4) * j / (m_ - 1)
            if m_ % 2 and j == m_ // 2 and w > 4 or abs(s - dj) < .5: continue
            bar(a, d, o, s - .13, s + .13, .16, y, .26, tc, 2, False, dep - .32); bar(a, d, o, s - .18, s + .18, .16, .5, .36, dado, 0, False, dep - .37); u = a + d * s + o * (dep - .19); BLOCKS.append([round(float(t), 2) for t in (*u, yaw % (2 * math.pi), .3, .3, 3, 0)])
        if n > 1:
            nr = max(1, round(w / 1.5)); rk = ['rail_steel', 'rail_jali'][hi % 2]; col = tc if rk == 'rail_jali' else hx('6d6258')
            for j in range(nr): put(rk, *(a + d * (s0 + w * (j + .5) / nr) + o * (dep - .06)), y + .2, yaw, (w / nr / 1.5, 1, 1), col)
            for e, s in ((-1, s0 + .05), (1, s0 + w - .05)): put(rk, *(a + d * s + o * dep / 2), y + .2, yaw + e * math.pi / 2, ((dep - .05) / 1.5, 1, 1), col)
    if par > .5 and L > 4 and H_.random() < .6: # the crest
        s = L / 2; y = top + par
        if H_.random() < .5: # steps
            for w, h in ((1.9, .34), (1.15, .66), (.45, .92)): bar(a, d, o, max(.05, s - w), min(L - .05, s + w), y if h < .4 else y + h - .33, y + h, .16, tc if h > .9 else units[0][2], 2, False, -.14)
        else: # posts with caps
            m_ = max(2, round(L / 2.4)) + 1
            for j in range(m_): t = .13 + (L - .26) * j / (m_ - 1); bar(a, d, o, t - .13, t + .13, y - par, y + .28, .2, units[0][2], 0, True, -.1); bar(a, d, o, t - .18, t + .18, y + .28, y + .35, .3, tc, 2, True, -.15)
def OUTSTAIR(hi, a, q, d, o, L, n, plinth, top, trim): # a flight outside, along a side of the house
    if random.Random(hi * 17 + SEED).random() > .2 or L < 5.8 or n < 2: return False
    strip = Polygon([a + o * .06, q + o * .06, q + o * 1.5, a + o * 1.5])
    if not free(strip) or SOLID.intersection(strip).area > .2: return False
    N_ = 18; rise = plinth + FL; run = 4.9; V = lambda s, t, y: (*(lambda p: (p[0], y, p[1]))(a + d * s + o * t),)
    for i in range(N_):
        s0, s1, y = .3 + run * i / N_, .3 + run * (i + 1) / N_, rise * (i + 1) / N_; deco.add([V(s0, 0, y), V(s1, 0, y), V(s1, 1.0, y), V(s0, 1.0, y)], UP, [(0, 0), (.3, 0), (.3, 1), (0, 1)], CONC, (9, 2)); u, w = a + d * s0 + o * 1.0, a + d * s0; wall(deco, w, u, y - rise / N_, y, CONC * .9, 2, 9)
    for t, sg in ((1.0, 1),): # the closed side below the steps
        pts = [V(.3, t, 0), V(.3 + run, t, 0), V(.3 + run, t, rise), V(.3, t, rise / N_)]; deco.add(pts, np.array([o[0], 0, o[1]]), [(0, 0), (run, 0), (run, rise), (0, .2)], trim, (9, 2), [[0, 1, 2], [0, 2, 3]] if X2(d, o) < 0 else [[0, 2, 1], [0, 3, 2]])
    bar(a, d, o, .3 + run, .3 + run + .95, rise - .14, rise, 1.0, CONC, 2); bar(a, d, o, .3 + run + .75, .3 + run + .95, 0, rise - .14, .2, CONC, 2, False, .8)
    for j in range(3): s = .3 + run * (j + .5) / 3; put('rail_steel', *(a + d * (.3 + run + .5) + o * .95), rise, math.atan2(o[0], o[1]), (.62, 1, 1), hx('6d6258')) if j == 0 else None
    c = a + d * (.3 + run / 2) + o * .55; BLOCKS.append([round(float(t), 2) for t in (*c, math.atan2(o[0], o[1]) % (2 * math.pi), run, 1.0, 3, 0)]); claim(strip); return True
