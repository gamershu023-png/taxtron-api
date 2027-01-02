#!/usr/bin/env python3
"""Packs the surface textures (Poly Haven, CC0) into two 4 x 4 sheets, and paints the sign and goods atlases.
  python textures.py <texture folder> <font folder>"""
import json, random, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy.ndimage import gaussian_filter
SRC, FONTS = Path(sys.argv[1]), Path(sys.argv[2]); HERE = Path(__file__).resolve().parent; OUT = HERE.parent / 'game/data/tex'; OUT.mkdir(parents=True, exist_ok=True); S = 1024
def im(n, suf, mode='RGB'):
    p = next(SRC.glob(f'{n}_{suf}.*')); i = Image.open(p)
    if i.mode.startswith('I') or i.mode == 'F': i = Image.fromarray((np.asarray(i, float) / 256).astype('u1'))
    return np.asarray(i.convert(mode).resize((S, S), Image.LANCZOS), np.float32) / 255
def wrap(a, s): return gaussian_filter(a, (s, s) + (0,) * (a.ndim - 2), mode='wrap')
def neutral(a, keep=.25, mean=.82, con=1., flat=60):
    """takes the colour out, so that paint can go over it; large light and dark areas are evened out"""
    g = a.mean(2, keepdims=True); c = a / np.maximum(g, .02); c = c / c.mean((0, 1)); l = g / np.maximum(wrap(g, flat), .02) if flat else g / g.mean()
    return np.clip(mean * (1 + (l - 1) * con) * (1 + (c - 1) * keep), 0, 1)
def tinted(a, col, con=1, flat=90): return np.clip(neutral(a, .6, 1, con, flat) * np.array(col), 0, 1)
rng = np.random.default_rng(1); N0 = lambda s: (lambda x: (x - x.mean()) / x.std())(wrap(rng.random((S, S)).astype(np.float32), s))
def nfromh(h, k): gx, gy = (np.roll(h, 1, 1) - np.roll(h, -1, 1)) * k, (np.roll(h, 1, 0) - np.roll(h, -1, 0)) * -k; n = np.dstack([gx, gy, np.ones_like(h)]); return n / np.linalg.norm(n, axis=2, keepdims=True) * .5 + .5
yy, xx = np.mgrid[0:S, 0:S] / S
scr = np.clip(N0(1.2) * .012 + N0(40) * .012, -.05, .05); paint = np.dstack([.86 + scr] * 3)
weave = .5 + .25 * np.sin(xx * 2 * np.pi * 170) + .25 * np.sin(yy * 2 * np.pi * 170); cloth = np.dstack([.80 + .08 * (weave - .5) + N0(30) * .025 + N0(3) * .012] * 3)
LAY = [('plaster', neutral(im('white_plaster_rough_01', 'd'), .2, .86, .9), 'white_plaster_rough_01'), ('worn', neutral(im('worn_plaster_wall', 'd'), .5, .80, .8, 160), 'worn_plaster_wall'), ('concrete', neutral(im('dirty_concrete', 'd'), .5, .80, .9, 120), 'dirty_concrete'),
  ('brick', im('red_brick_03', 'd'), 'red_brick_03'), ('paver', neutral(im('interlocking_concrete_pavers', 'd'), .5, .62, .9, 0) * [1.0, .86, .78], 'interlocking_concrete_pavers'), ('stone', neutral(im('granite_tile', 'd'), .5, .74, .8), 'granite_tile'),
  ('grass', tinted(im('withered_grass', 'd'), (.37, .36, .20), 1.2), 'withered_grass'), ('paint', paint, nfromh(N0(6) * .5 + N0(2) * .15, .02)), ('rust', neutral(im('rusty_metal_02', 'd'), .7, .78, .7, 120), 'rusty_metal_02'),
  ('wood', neutral(im('brown_planks_03', 'd'), .6, .84, .9, 0), 'brown_planks_03'), ('corrugated', neutral(im('corrugated_iron_02', 'd'), .6, .78, .9, 160), 'corrugated_iron_02'), ('bark', im('bark_brown_02', 'd') * 1.25, 'bark_brown_02'),
  ('shutter', neutral(im('painted_metal_shutter', 'd'), .4, .74, .9, 120), 'painted_metal_shutter'), ('cloth', cloth, nfromh(weave, .25)), ('asphalt', neutral(im('asphalt_02', 'd'), .3, .30, .9, 80), 'asphalt_02'), ('soil', tinted(im('dirt_floor', 'd'), (.56, .465, .36), 1.2, 160), 'dirt_floor')]
A, B = np.zeros((4 * S, 4 * S, 3), np.float32), np.zeros((4 * S, 4 * S, 3), np.float32)
for i, (n, a, src) in enumerate(LAY):
    y, x = i // 4 * S, i % 4 * S; A[y:y + S, x:x + S] = np.clip(a, 0, 1)
    if isinstance(src, str): nr = im(src, 'n'); ro = im(src, 'r', 'L')
    else: nr = src; ro = np.full((S, S), .55 if n == 'paint' else .9, np.float32) + N0(5) * .03
    B[y:y + S, x:x + S] = np.dstack([nr[:, :, 0], nr[:, :, 1], np.clip(ro, 0, 1)])
q = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255).round().astype('u1'))
q(A).save(OUT / 'surf_albedo.webp', quality=90, method=4); q(B).save(OUT / 'surf_nr.webp', quality=93, method=4)

# ---------------------------------------------------------------- sign atlas, 4 x 16 boards of 512 x 142
sg = json.loads((HERE / 'signs.json').read_text()); W, H_ = 1024, 284; CO, RO = 4, 12
F = lambda n, s: ImageFont.truetype(str(next(FONTS.rglob(n))), s, layout_engine=ImageFont.Layout.RAQM)
HI = ['Baloo2_800ExtraBold.ttf', 'Mukta_800ExtraBold.ttf', 'RozhaOne_400Regular.ttf', 'YatraOne_400Regular.ttf', 'Khand_700Bold.ttf', 'Teko_700Bold.ttf', 'Hind_700Bold.ttf']
def fit(t, fonts, w, h, d):
    s = h
    while s > 10:
        f = F(fonts, s); b = d.textbbox((0, 0), t, font=f)
        if b[2] - b[0] <= w and b[3] - b[1] <= h: return f, b
        s -= 3
    return f, b
def atlas(name, boards):
    sheet = Image.new('RGB', (CO * W, RO * H_), '#888'); R = random.Random(7)
    for i, (hi, en, bg, fg, *pl) in enumerate(boards):
        b = Image.new('RGB', (W, H_), bg); d = ImageDraw.Draw(b); R.seed(i); st = R.randrange(4); f1 = HI[R.randrange(len(HI))]
        if pl and pl[0]: st = 0; f1 = 'Mukta_800ExtraBold.ttf'
        if st == 1: d.rectangle([0, H_ - 62, W, H_], fill=fg)
        if st == 2: d.rectangle([10, 10, W - 11, H_ - 11], outline=fg, width=6)
        if st == 3: d.polygon([(0, 0), (190, 0), (110, H_), (0, H_)], fill=fg)
        x0 = 200 if st == 3 else 24; w = W - x0 - 24
        f, bb = fit(hi, f1, w, 128, d); tx, ty = x0 + (w - bb[2] + bb[0]) / 2 - bb[0], 30 - bb[1] + (128 - bb[3] + bb[1]) / 2
        if R.random() < .5 and not (pl and pl[0]): d.text((tx + 5, ty + 5), hi, font=f, fill=tuple(int(v * .45) for v in Image.new('RGB', (1, 1), bg).getpixel((0, 0))))
        d.text((tx, ty), hi, font=f, fill=fg); f, bb = fit(en, 'Mukta_700Bold.ttf', w, 44, d); d.text((x0 + (w - bb[2] + bb[0]) / 2 - bb[0], (232 if st == 1 else 200) - bb[1]), en, font=f, fill=bg if st == 1 else fg)
        a = np.asarray(b, np.float32) / 255; g = np.linspace(.96, 1.04, H_)[:, None, None][::-1]; n = gaussian_filter(rng.random((H_, W)), 9); n = (n - n.mean()) / n.std(); streak = gaussian_filter(rng.random((1, W)), (0, 3)); streak = (streak - streak.mean()) / streak.std()
        a = a * g * (1 + .03 * n[:, :, None]); dirt = np.clip(.10 + .06 * n + .05 * streak * np.linspace(1, .2, H_)[:, None] + .25 * np.linspace(0, 1, H_)[:, None] ** 6, 0, .5)[:, :, None]; a = a * (1 - dirt) + np.array([.45, .40, .33]) * dirt * .9
        sheet.paste(q(a), ((i % CO) * W, (i // CO) * H_))
    sheet.resize((2048, RO * 142), Image.LANCZOS).resize((2048, 2048), Image.LANCZOS).save(OUT / name, quality=92, method=4); print('boards', len(boards))
for z_, rl in [('', sg['real'])] + list(sg['zones'].items()): # 48 boards each: general ones first, then the real places of the zone
    atlas(f'signs_{z_}.webp' if z_ else 'signs.webp', [tuple(g_) for g_ in sg['generic'][:48 - len(rl)]] + [(s['hi'], s['en'], s['bg'], s['fg'], s.get('station')) for s in rl])

R = random.Random(7)
# ---------------------------------------------------------------- goods: five shelves of packets, jars and bottles
g = Image.new('RGB', (2048, 2048), '#4a4035'); d = ImageDraw.Draw(g); pal = ['#c8282d', '#e8b923', '#2d62a8', '#2f8a46', '#e9e2d0', '#d9662a', '#7b2f7a', '#1aa0a8', '#f0f0ea', '#8b4a2b', '#e46a8c', '#1f2f57']
for r in range(5):
    y1 = 2048 - r * 410 - 12; x = 6; R.seed(r)
    while x < 2040:
        k = R.choice(['box', 'pack', 'jar', 'bottle', 'tin', 'box', 'pack']); w = R.randint(46, 120); h = R.randint(170, 330); c = R.choice(pal); e = R.choice(pal); n = R.randint(1, 4) if x + 4 * w < 2000 else 1
        for _ in range(n):
            if k in ('box', 'pack'):
                d.rectangle([x, y1 - h, x + w - 4, y1], fill=c); d.rectangle([x + 5, y1 - h * .78, x + w - 9, y1 - h * .45], fill=e); d.ellipse([x + w * .25, y1 - h * .38, x + w * .7, y1 - h * .15], fill=R.choice(pal)); d.rectangle([x + 10, y1 - h * .68, x + w - 14, y1 - h * .62], fill='#fff'); d.line([x, y1 - h, x, y1], fill='#00000055', width=3)
            elif k == 'jar': d.rounded_rectangle([x, y1 - h * .8, x + w - 6, y1], 14, fill=e); d.rectangle([x + 6, y1 - h * .9, x + w - 12, y1 - h * .78], fill=c); d.rectangle([x + 6, y1 - h * .7, x + 14, y1 - 20], fill='#ffffff')
            elif k == 'bottle': w = min(w, 62); d.rounded_rectangle([x, y1 - h * .7, x + w - 8, y1], 12, fill=e); d.rectangle([x + w * .28, y1 - h, x + w * .58, y1 - h * .68], fill=e); d.rectangle([x + w * .25, y1 - h - 8, x + w * .61, y1 - h + 14], fill=c); d.rectangle([x + 2, y1 - h * .5, x + w - 10, y1 - h * .2], fill=c)
            else: d.rectangle([x, y1 - h * .6, x + w - 6, y1], fill=c); d.rectangle([x, y1 - h * .6, x + w - 6, y1 - h * .54], fill='#cfd3d6'); d.rectangle([x + 4, y1 - h * .42, x + w - 10, y1 - h * .2], fill='#f4f0e2')
            x += w
        x += R.randint(0, 12)
    d.rectangle([0, y1, 2048, y1 + 12], fill='#cfc8b8')
a = np.asarray(g.resize((1024, 1024), Image.LANCZOS), np.float32) / 255; sh = np.tile(np.clip((np.arange(1024) % 205) / 60, .35, 1)[:, None, None], (1, 1024, 1)); q(a * sh * .92).save(OUT / 'goods.webp', quality=90)
