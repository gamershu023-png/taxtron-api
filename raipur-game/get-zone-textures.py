#!/usr/bin/env python3
"""Surfaces of the hand-finished places: twelve photographed materials from Poly Haven (CC0), stacked into two pictures.

data/zone/albedo.webp  colour, one 512 px square under the other
data/zone/relief.webp  red and green: normal, blue: roughness
data/zone/albedo-s.webp  the colour at 256 px for phones on the light levels
Order and size in metres must match LAYERS in src/zone.js.
"""
import io, json, urllib.request
from pathlib import Path
import numpy as np
from PIL import Image
H = {'User-Agent': 'texture-fetch/1.0'}; OUT = Path(__file__).parent / 'data/zone'; OUT.mkdir(parents=True, exist_ok=True); S = 512
# name, share of the original hue that is kept, mean brightness (None = as photographed). Bright, nearly grey ones are tinted by the game.
L = [('asphalt_04', .5, .24), ('asphalt_02', .45, .22), ('interlocking_concrete_pavers', .75, .42), ('painted_plaster_wall', .1, .82), ('worn_plaster_wall', .5, .72), ('concrete_wall_008', .15, .74), ('painted_metal_shutter', .1, .74), ('dirt_floor', .5, .47), ('sparse_grass', .9, .34), ('worn_corrugated_iron', .35, .66), ('red_brick_03', .8, .36), (None, 0, .86)]
def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=90).read()
def pic(d, m): return np.asarray(Image.open(io.BytesIO(get(d[m]['1k']['jpg']['url']))).convert('RGB').resize((S, S), Image.LANCZOS), dtype=np.float32) / 255
A, N = [], []
for name, hue, mean in L:
    if name is None:
        g = np.random.default_rng(1).random((32, 32)); g = np.asarray(Image.fromarray((g * 255).astype('uint8')).resize((S, S), Image.BICUBIC), dtype=np.float32) / 255
        A.append(np.repeat((mean - .05 + .1 * g)[..., None], 3, 2)); N.append(np.dstack([np.full((S, S), .5), np.full((S, S), .5), .42 + .2 * g])); continue
    d = json.loads(get('https://api.polyhaven.com/files/' + name)); a, n, r = pic(d, 'Diffuse'), pic(d, 'nor_gl'), pic(d, 'arm')
    l = a.mean(2, keepdims=True); a = l + (a - l) * hue; a = a * (mean / a.mean()); A.append(np.clip(a, 0, 1)); N.append(np.dstack([n[..., 0], n[..., 1], r[..., 1]]))
def save(rows, f, size, q): Image.fromarray((np.clip(np.concatenate(rows), 0, 1) * 255).astype('uint8')).resize((size, size * len(rows)), Image.LANCZOS).save(OUT / f, quality=q, method=6); print(f, (OUT / f).stat().st_size)
save(A, 'albedo.webp', S, 74); save(N, 'relief.webp', S, 80); save(A, 'albedo-s.webp', 256, 68)
