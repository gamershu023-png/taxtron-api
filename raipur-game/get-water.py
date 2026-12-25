"""Water as the satellites see it: cuts our part out of ESA WorldCover 2021 (CC BY 4.0, 10 m squares) for build-map.py.
usage: python3 get-water.py <folder with *.parquet>     needs rasterio; writes wc.npz there"""
import os, sys
import numpy as np, rasterio
from rasterio.windows import from_bounds
os.environ['AWS_NO_SIGN_REQUEST'] = 'YES'
W, S, E, N = 80.9, 20.8, 82.25, 21.7; R = 12000  # squares to a degree
out = np.zeros((round((N-S)*R), round((E-W)*R)), 'uint8')
for lat in (18, 21):
    for lon in (78, 81):
        w, e, s, n = max(W, lon), min(E, lon+3), max(S, lat), min(N, lat+3)
        with rasterio.open(f'https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_N{lat}E{lon:03d}_Map.tif') as d:
            a = d.read(1, window=from_bounds(w, s, e, n, d.transform).round_offsets().round_lengths())
        y, x = round((N-n)*R), round((w-W)*R); h, k = min(a.shape[0], out.shape[0]-y), min(a.shape[1], out.shape[1]-x); out[y:y+h, x:x+k] = a[:h, :k]
np.savez_compressed(os.path.join(sys.argv[1], 'wc.npz'), a=out, b=[W, S, E, N])
