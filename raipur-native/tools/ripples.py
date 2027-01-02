#!/usr/bin/env python3
"""Draws the surface of calm water, 512 x 512, repeating without a seam: hundreds of small waves in all directions, more of them with the wind. Our own, no source picture. python ripples.py"""
import numpy as np
from pathlib import Path
from PIL import Image
N = 512; R = np.random.default_rng(4); f = np.fft.fftfreq(N) * N; X, Y = np.meshgrid(f, f); k = np.hypot(X, Y); k[0, 0] = 1
a = np.arctan2(Y, X); S = np.where((k > 3) & (k < 90), k ** -1.9 * (.35 + np.cos(a - .5) ** 2), 0); H = np.fft.fft2(R.normal(size=(N, N))) * S
g = [np.real(np.fft.ifft2(1j * q * H)) for q in (X, Y)]; s = np.sqrt((g[0] ** 2 + g[1] ** 2).mean()); g = [q / s * .30 for q in g]
n = np.stack([-g[0], -g[1], np.ones((N, N))], 2); n /= np.linalg.norm(n, axis=2, keepdims=True)
Image.fromarray(((n * .5 + .5) * 255).round().clip(0, 255).astype('u1')).save(Path(__file__).resolve().parent.parent / 'game/data/tex/ripple_n.png')
