#!/usr/bin/env python3
"""Packs an exported test app again: Godot stores most textures without compression.

  python3 smaller.py <in.apk> <out.apk> [folder in lib/ to leave out]

The result has no signature; align and sign it afterwards (zipalign, apksigner)."""
import sys, zipfile
src, out, drop = sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None
with zipfile.ZipFile(src) as a, zipfile.ZipFile(out, 'w') as b:
    for i in a.infolist():
        n = i.filename
        if n.startswith('META-INF/') and n.rsplit('.', 1)[-1] in ('MF', 'SF', 'RSA', 'EC', 'DSA') or drop and n.startswith(f'lib/{drop}/'): continue
        keep = n == 'resources.arsc' or n.endswith(('.ogg', '.mp3', '.png', '.oggvorbisstr')) or n.startswith('lib/') and i.compress_type == zipfile.ZIP_STORED   # Android reads these straight from the file
        x = zipfile.ZipInfo(n, (1981, 1, 1, 1, 1, 2)); x.external_attr = i.external_attr; x.compress_type = zipfile.ZIP_STORED if keep else zipfile.ZIP_DEFLATED; b.writestr(x, a.read(n), compresslevel=9)
