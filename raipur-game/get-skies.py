#!/usr/bin/env python3
"""Turns five sky photographs with real light values (HDRI, Poly Haven, CC0) into what the game loads:
data/sky/<time>.bin  the upper half as 512 x 128 pixels of RGBE, turned so that its sun stands where the game's sun stands
src/hdri.js          the light of the whole sky and ground as nine numbers a colour (spherical harmonics), used on every device
Usage: python3 get-skies.py <folder for the downloads>. Needs numpy."""
import json, os, sys, urllib.request
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); TMP = sys.argv[1]
# time: photograph, direction of the game's sun, horizon and top colour of the game's sky, its ground colour
T = {'morning': ('kloofendal_48d_partly_cloudy', 120, '#d9e6ea', '#3f86c9', '#a58c66'), 'evening': ('kloppenheim_06', 248, '#ffd9a0', '#3f86d6', '#c09a70'), 'night': ('kloppenheim_02', 200, '#3a3550', '#0a1230', '#5a4a50'),
     'rain': ('kloofendal_overcast', 150, '#a9b4b8', '#6d7c88', '#6f675c'), 'fog': ('kloofendal_misty_morning', 118, '#d9dad5', '#ccd3d6', '#9a9184')}
LUM = np.array([.2126, .7152, .0722])


def hdr(path):
    b = open(path, 'rb').read(); i = b.index(b'\n\n') + 2; j = b.index(b'\n', i); h, w = [int(x) for x in b[i:j].split()[1::2]]; d = np.frombuffer(b, np.uint8, offset=j + 1); o = np.zeros((h, w, 4), np.uint8); k = 0
    for y in range(h):
        k += 4
        for c in range(4):
            x = 0
            while x < w:
                n = int(d[k])
                if n > 128: o[y, x:x + n - 128, c] = d[k + 1]; x += n - 128; k += 2
                else: o[y, x:x + n, c] = d[k + 1:k + 1 + n]; x += n; k += n + 1
    return o[..., :3].astype(np.float32) * np.exp2(o[..., 3].astype(np.float32) - 136)[..., None]


def lin(c):
    v = np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)]) / 255; return np.where(v <= .04045, v / 12.92, ((v + .055) / 1.055) ** 2.4)


def rgbe(a):
    m = a.max(-1); e = np.ceil(np.log2(np.maximum(m, 1e-9))); e = np.where(m >= np.exp2(e), e + 1, e); return np.concatenate([np.clip(a * np.exp2(8 - e)[..., None], 0, 255), (e + 128)[..., None]], -1).astype(np.uint8)


os.makedirs(HERE + '/data/sky', exist_ok=True); SH = {}
for t, (name, az, hor, top, gr) in T.items():
    f = f'{TMP}/{name}.hdr'
    if not os.path.exists(f): urllib.request.urlretrieve(f'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/{name}_puresky_1k.hdr', f)
    a = hdr(f)[:256]; l = a @ LUM; near = l + 0; _, x = np.unravel_index(near.argmax(), l.shape)
    A = np.radians(az); want = (np.arctan2(-np.cos(A), np.sin(A)) / (2 * np.pi) + .5) * 1024; a = np.roll(a, int(round(want - x)), 1)
    el = (90 - (np.arange(256) + .5) / 512 * 180) * np.pi / 180; w = np.cos(el)[:, None]; l = a @ LUM; mid = np.median(l); a *= np.minimum(1, mid * 14 / np.maximum(l, 1e-6))[..., None]  # the sun itself is a lamp of its own in the game
    goal = (lin(hor) * .45 + lin(top) * .55) @ LUM; a *= goal / ((a @ LUM) * w).sum() * w.sum() * 1024
    b = a.reshape(128, 2, 512, 2, 3).mean((1, 3)); rgbe(b)[::-1].tofile(f'{HERE}/data/sky/{t}.bin')  # from the horizon upwards
    # light: sky above, below it ground of the game's colour lit by that sky
    g = lin(gr) * (a * w[..., None]).mean((0, 1)) * 1.1; full = np.concatenate([a, np.broadcast_to(g, a.shape)]); E, P = np.meshgrid((90 - (np.arange(512) + .5) / 512 * 180) * np.pi / 180, ((np.arange(1024) + .5) / 1024 - .5) * 2 * np.pi, indexing='ij'); X, Y, Z = np.cos(E) * np.cos(P), np.sin(E), np.cos(E) * np.sin(P); da = np.cos(E) * (np.pi / 512) * (2 * np.pi / 1024)
    B = [.282095 + 0 * X, .488603 * Y, .488603 * Z, .488603 * X, 1.092548 * X * Y, 1.092548 * Y * Z, .315392 * (3 * Z * Z - 1), 1.092548 * X * Z, .546274 * (X * X - Y * Y)]
    c = np.array([[(full[..., k] * q * da).sum() for k in range(3)] for q in B])
    up = c[0] * .886227 + 2 * .511664 * c[1] - .247708 * c[6] - .429043 * c[8]  # light on flat ground, used to set the strength
    SH[t] = (c / (up @ LUM)).round(4).tolist(); print(t, name, 'up', up.round(3), 'side x', (c[0] * .886227 + 2 * .511664 * c[3]).round(3))
open(HERE + '/src/hdri.js', 'w').write('// Written by get-skies.py: the light of five photographed skies (Poly Haven, CC0), nine numbers a colour, 1 on flat ground.\nexport const SH = ' + json.dumps(SH, separators=(',', ':')).replace('"', '') + ';\n')
