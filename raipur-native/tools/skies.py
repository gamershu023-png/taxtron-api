#!/usr/bin/env python3
"""Fetches open skies (Poly Haven, CC0) and stores the upper half without loss, 3072 x 768 (lossy pictures showed square blocks in the blue): colour = (texel squared) x 6, the sun turned to the middle of the picture. python skies.py [night ...]"""
import json, sys, urllib.request as u
from pathlib import Path
import numpy as np
from PIL import Image
OUT = Path(__file__).resolve().parent.parent / 'game/data/sky'; OUT.mkdir(parents=True, exist_ok=True)
def get(x): return u.urlopen(u.Request(x, headers={'User-Agent': 'asset-fetch/1.0'}), timeout=120).read()
def rgbe(b):
    i = b.index(b'\n\n') + 2; j = b.index(b'\n', i); h, w = int(b[i:j].split()[1]), int(b[i:j].split()[3]); d = np.frombuffer(b, np.uint8, offset=j + 1); p = 0; out = np.zeros((h, w, 4), np.uint8)
    for y in range(h):
        p += 4
        for c in range(4):
            x = 0
            while x < w:
                n = int(d[p]); p += 1
                if n > 128: out[y, x:x + n - 128, c] = d[p]; p += 1; x += n - 128
                else: out[y, x:x + n, c] = d[p:p + n]; p += n; x += n
    e = out[..., 3:].astype(float); return np.where(e > 0, out[..., :3] * 2.0 ** (e - 136), 0)
only = sys.argv[1:]; info = json.loads((OUT / 'skies.json').read_text()) if only else {}; from scipy.ndimage import gaussian_filter, median_filter, zoom
for name, src in dict(day='kloofendal_48d_partly_cloudy_puresky', evening='syferfontein_18d_clear_puresky', night='qwantani_moon_noon_puresky', rain='overcast_soil_puresky').items():
    if only and name not in only: continue
    try: f = json.loads(get('https://api.polyhaven.com/files/' + src))['hdri']['4k']['hdr']['url']
    except Exception as e: print(name, src, e); continue
    a = rgbe(get(f)); h, w, _ = a.shape; l = a.mean(2); y, x = np.unravel_index(l[:h // 2].argmax(), (h // 2, w)); a = np.roll(a, w // 2 - x, 1); el = 90 - (y + .5) / h * 180
    m = np.median(l[:h // 2]); k = .32 / m if name != 'night' else .10 / m; a = a * k; info[name] = dict(src=src, sun=round(float(el), 1), gain=round(float(k), 3), horizon=[round(float(v), 3) for v in np.median(a[int(h * .46):int(h * .495)], axis=(0, 1))], zenith=[round(float(v), 3) for v in np.median(a[:h // 6], axis=(0, 1))])
    s = np.sqrt(np.clip(a[:h // 2] / 6, 0, 1)); s = zoom(s, (768 / (h // 2), 3072 / w, 1), order=1, mode='nearest') if name != 'night' else zoom(gaussian_filter(median_filter(s, (11, 11, 1)), (16, 16, 0), mode=('nearest', 'wrap', 'nearest')), (768 / (h // 2), 3072 / w, 1), order=1, mode='nearest')      # the stars are drawn by the shader, sharp
    if name == 'night': Y, X = np.mgrid[:768, :3072]; moon = np.clip(1.5 - np.hypot(X - 1536, Y - (90 - el) / 90 * 768) / 60, 0, 1)[..., None]; s = s * (1 - moon) + zoom(np.sqrt(np.clip(a[:h // 2] / 6, 0, 1)), (768 / (h // 2), 3072 / w, 1), order=1, mode='nearest') * moon
    Image.fromarray((s * 255 + np.random.default_rng(1).uniform(-.5, .5, s.shape[:2] + (1,)) * .9).round().clip(0, 255).astype('u1')).save(OUT / f'{name}.webp', lossless=True, quality=90, method=6); print(name, info[name])
(OUT / 'skies.json').write_text(json.dumps(info))
