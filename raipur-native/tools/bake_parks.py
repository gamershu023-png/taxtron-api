# Part of bake_map.py (read in its scope): car parks on their outline in the map, used by bake_mana.py and bake_bowl.py.
def CARPARKS(parks, share):
    yw = lambda v: math.atan2(v[0], v[1]) % (2 * math.pi)
    # car parks: stone grid with grass, rows of cars, a tree now and then
    for p in parks:
        q = list(p.minimum_rotated_rectangle.exterior.coords); e = max((np.subtract(q[1], q[0]), np.subtract(q[2], q[1])), key=np.linalg.norm); t = e / np.linalg.norm(e); o = np.array([t[1], -t[0]]); c = np.array(p.centroid.coords[0]); L2 = np.linalg.norm(e); g = p.difference(asphalt); flat(gm, g, .03, hx('a9ab8c'), 4); apron.extend(polys(g)); k = 0
        for r_ in np.arange(-140, 141, 16):
            for s in np.arange(-L2 / 2, L2 / 2, 2.7):
                for w in (-2.6, 2.6):
                    v = c + o * (r_ + w) + t * s; b_ = quadbox(v, t, 2.2, 4.6)
                    if not g.buffer(-.8).contains(b_): continue
                    k += 1
                    if R.random() < share: put('car' if R.random() < .86 else 'auto', *v, .03, yw(o * (1 if w > 0 else -1)) + R.uniform(-.05, .05), col=hx(R.choice(['e8e8e4', '7c1717', '18365f', '8a8f94', 'd8d8d6', '2c3a30'])))
            for s in np.arange(-L2 / 2 + 4, L2 / 2, 19):
                v = c + o * r_ + t * s
                if g.buffer(-3).contains(Point(v)): put('tree_small', *v, .0)
        claim(p); print('car park', round(p.area), 'places', k)
