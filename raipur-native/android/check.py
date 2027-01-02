#!/usr/bin/env python3
"""Looks into the Play file:  python3 check.py <file.aab>
64-bit libraries must fit phones with 16 KB memory pages, both processors must be there, and no permission may have crept in."""
import re, struct, sys, zipfile
z = zipfile.ZipFile(sys.argv[1]); bad = 0; seen = set()
for n in z.namelist():
    if not n.endswith('.so'): continue
    b = z.read(n); abi = n.split('/')[-2]; seen.add(abi)
    if b[4] != 2: print(n, '32-bit'); continue
    off, = struct.unpack_from('<Q', b, 32); es, k = struct.unpack_from('<HH', b, 54)
    al = {struct.unpack_from('<Q', b, off + i * es + 48)[0] for i in range(k) if struct.unpack_from('<I', b, off + i * es)[0] == 1}
    ok = min(al) >= 16384; bad += not ok; print(n, 'pages of', al, 'ok' if ok else 'BAD')
m = z.read('base/manifest/AndroidManifest.xml'); p = sorted(set(re.findall(rb'android\.permission\.[A-Z_0-9]+', m))); print('permissions', p)
extra = [x for x in p if x not in (b'android.permission.INTERNET', b'android.permission.DUMP')]     # DUMP guards a receiver of androidx, it is not asked for
if extra or seen != {'arm64-v8a', 'armeabi-v7a'}: bad += 1; print('BAD', extra, seen)
print('base %.0f MB, all %.0f MB' % (sum(i.compress_size for i in z.infolist() if i.filename.startswith('base/')) / 1e6, sum(i.compress_size for i in z.infolist()) / 1e6))
sys.exit(1 if bad else 0)
