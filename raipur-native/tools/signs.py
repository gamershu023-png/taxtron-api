#!/usr/bin/env python3
"""Paints only the sign sheets (the part of textures.py between the two rulers), for some zones.
  python signs.py <font folder> div0 div1 ..."""
import sys
from pathlib import Path
HERE = Path(__file__).resolve().parent; t = (HERE / 'textures.py').read_text(); rule = '# ----------------------------------------------------------------'
head = t[:t.index("rng = np")]; part = t[t.index(rule + ' sign atlas'):t.index("R = random.Random(7)\n" + rule)]
part = part.replace("[('', sg['real'])] + list(sg['zones'].items())", "[('' if z == 'real' else z, sg['real'] if z == 'real' else sg['zones'][z]) for z in ONLY]"); ONLY = sys.argv[2:]; FOLDER = sys.argv[1]
sys.argv = ['textures.py', '.', FOLDER]; __file__ = str(HERE / 'textures.py')
exec(head + "rng = np.random.default_rng(1)\nq = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255).round().astype('u1'))\n" + part)
