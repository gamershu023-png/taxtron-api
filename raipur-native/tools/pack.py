#!/usr/bin/env python3
"""Packs the mesh and item files of a zone: numbers rounded to what the eye can see, then zstd.

  python3 pack.py <zone folder> ...        packs files that are not packed yet

File: 'ZP1' + 0, u32 length of the plain data, zstd data. world.gd unpacks it with PackedByteArray.decompress."""
import struct, sys
from pathlib import Path
import numpy as np, pyarrow as pa
MAGIC = b'ZP1\0'; ZSTD = pa.Codec('zstd', compression_level=19)
def near(a, q): return (np.round(a.astype('f8') * q) / q + 0.0).astype('<f4')
def faces(b):
    n, = struct.unpack_from('<I', b); p = 4; out = [b[:4]]
    for _ in range(n):
        nv, ni = struct.unpack_from('<4i', b, p)[2:]; out.append(b[p:p + 16]); p += 16
        for k, q in ((3, 256), (3, 128), (2, 256), (2, 64)): out.append(near(np.frombuffer(b, '<f4', nv * k, p), q).tobytes()); p += nv * k * 4
        out.append(b[p:p + nv * 4 + ni * 4]); p += nv * 4 + ni * 4
    assert p == len(b); return b''.join(out)
def things(b):
    n, = struct.unpack_from('<I', b); p = 4; out = [b[:4]]
    for _ in range(n):
        c = struct.unpack_from('<4i', b, p)[3]; out.append(b[p:p + 16]); p += 16
        a = np.frombuffer(b, '<f4', c * 20, p).reshape(-1, 20).copy(); p += c * 80
        at = [3, 7, 11]; ax = [0, 1, 2, 4, 5, 6, 8, 9, 10]; a[:, at] = near(a[:, at], 256); a[:, ax] = near(a[:, ax], 1024); a[:, 12:] = near(a[:, 12:], 255); out.append(a.tobytes())
    assert p == len(b); return b''.join(out)
def wires(b): return b[:8] + near(np.frombuffer(b, '<f4', offset=8), 256).tobytes()
def pack(folder):
    was = now = 0
    for name, f in (('shell.bin', faces), ('ground.bin', faces), ('deco.bin', faces), ('items.bin', things), ('wires.bin', wires)):
        p = Path(folder) / name
        if not p.exists(): continue
        b = p.read_bytes(); was += len(b)
        if b[:4] != MAGIC: x = f(b); p.write_bytes(MAGIC + struct.pack('<I', len(x)) + ZSTD.compress(x, asbytes=True))
        now += p.stat().st_size
    print('packed', Path(folder).name, round(was / 1e6, 1), 'MB to', round(now / 1e6, 1), 'MB')
if __name__ == '__main__':
    for d in sys.argv[1:]: pack(d)
