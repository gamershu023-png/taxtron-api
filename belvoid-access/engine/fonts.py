"""Font repairs that never change how a page looks.

* embed a metric-compatible Liberation font where a standard font was not embedded
* make glyph advances inside embedded TrueType fonts agree with the PDF's own width table
* drop stale CIDSet streams (optional in PDF, an error in PDF/UA when incomplete)
"""
import io
import os
import re
from fontTools.ttLib import TTFont
from pikepdf import Array, Dictionary, Name, Stream, String, parse_content_stream

FONT_DIR = os.environ.get("BELVOID_FONT_DIR", "/usr/share/fonts/truetype/liberation")
CROSEXTRA = os.environ.get("BELVOID_FONT_DIR2", "/usr/share/fonts/truetype/crosextra")
GELASIO = os.environ.get("BELVOID_FONT_DIR3", "/usr/local/share/fonts/gelasio")
FAMILIES = (("courier", FONT_DIR + "/LiberationMono"), ("times", FONT_DIR + "/LiberationSerif"),
            ("helvetica", FONT_DIR + "/LiberationSans"), ("arial", FONT_DIR + "/LiberationSans"),
            ("calibri", CROSEXTRA + "/Carlito"), ("cambria", CROSEXTRA + "/Caladea"),
            ("georgia", GELASIO + "/Gelasio"))


def _substitute(base):
    n = base.lower().split("+")[-1]
    fam = next((f for k, f in FAMILIES if n.startswith(k)), None)
    if not fam or "narrow" in n or "black" in n or "light" in n or "math" in n:
        return None
    b, i = "bold" in n, "italic" in n or "oblique" in n
    path = f"{fam}-{'BoldItalic' if b and i else 'Bold' if b else 'Italic' if i else 'Regular'}.ttf"
    return path if os.path.exists(path) else None


def _embed(pdf, font, path):
    enc = font.get("/Encoding")
    if isinstance(enc, Dictionary):       # custom Differences: glyphs could change, leave for review
        return False
    if enc is not None and enc != Name.WinAnsiEncoding:
        return False
    tt = TTFont(path)
    cmap, hmtx, upm = tt.getBestCmap(), tt["hmtx"], tt["head"].unitsPerEm
    scale = lambda v: round(v * 1000 / upm)
    own = [scale(hmtx[cmap[ord(bytes([c]).decode("cp1252", "replace"))]][0])
           if ord(bytes([c]).decode("cp1252", "replace")) in cmap else 0 for c in range(32, 256)]
    old = font.get("/Widths")
    if old is not None:                    # only when the metrics really match
        first = int(font.get("/FirstChar", 0))
        for k, w in enumerate(old):
            c = first + k
            if 32 < c < 127 and float(w) and abs(float(w) - own[c - 32]) > 3:
                return False
    with open(path, "rb") as f:
        data = f.read()
    prog = Stream(pdf, data)
    prog.Length1 = len(data)
    head, os2 = tt["head"], tt["OS/2"]
    font.FontDescriptor = pdf.make_indirect(Dictionary(
        Type=Name.FontDescriptor, FontName=font.BaseFont, Flags=32,
        FontBBox=Array([scale(head.xMin), scale(head.yMin), scale(head.xMax), scale(head.yMax)]),
        ItalicAngle=int(tt["post"].italicAngle), Ascent=scale(tt["hhea"].ascent),
        Descent=scale(tt["hhea"].descent), CapHeight=scale(getattr(os2, "sCapHeight", 1409)),
        StemV=80, FontFile2=pdf.make_indirect(prog)))
    font.Subtype, font.Encoding = Name.TrueType, Name.WinAnsiEncoding
    font.FirstChar, font.LastChar, font.Widths = 32, 255, Array(own)
    return True


def _cid_widths(desc):
    out, w, i = {}, list(desc.get("/W", [])), 0
    while i < len(w):
        a = int(w[i])
        if isinstance(w[i + 1], Array):
            out.update({a + k: float(v) for k, v in enumerate(w[i + 1])})
            i += 2
        else:
            out.update({c: float(w[i + 2]) for c in range(a, int(w[i + 1]) + 1)})
            i += 3
    return out


def _sync_advances(desc):
    """Viewers already place text with the PDF width table, so the font is what we correct."""
    fd = desc.get("/FontDescriptor")
    if fd is None or "/FontFile2" not in fd or desc.get("/CIDToGIDMap", Name.Identity) != Name.Identity:
        return False
    widths = _cid_widths(desc)
    tt = TTFont(io.BytesIO(fd.FontFile2.read_bytes()), lazy=False, recalcBBoxes=False, recalcTimestamp=False)
    if "hmtx" not in tt:
        return False
    order, hm, upm, changed = tt.getGlyphOrder(), tt["hmtx"], tt["head"].unitsPerEm, False
    for cid, w in widths.items():
        if cid < len(order):
            adv, lsb = hm[order[cid]]
            if abs(adv * 1000 / upm - w) > 1:
                hm[order[cid]] = (max(0, round(w * upm / 1000)), lsb)
                changed = True
    if changed:
        buf = io.BytesIO()
        tt.save(buf, reorderTables=False)
        fd.FontFile2.write(buf.getvalue())
        fd.FontFile2.Length1 = len(buf.getvalue())
    return changed


def _read_cmap(raw):
    """{code: text} from a ToUnicode stream."""
    txt, out = raw.decode("latin1"), {}
    dec = lambda h: bytes.fromhex(h if len(h) % 4 == 0 else h.zfill(len(h) + 4 - len(h) % 4)).decode("utf-16-be", "ignore")
    for block in re.findall(r"beginbfchar(.*?)endbfchar", txt, re.S):
        for a, b in re.findall(r"<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]*)>", block):
            out[int(a, 16)] = dec(b) if b else ""
    for block in re.findall(r"beginbfrange(.*?)endbfrange", txt, re.S):
        for a, b, one, many in re.findall(r"<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*(?:<([0-9A-Fa-f]+)>|\[(.*?)\])", block, re.S):
            lo, hi = int(a, 16), int(b, 16)
            if one:
                base = dec(one)
                for k in range(hi - lo + 1):
                    out[lo + k] = base[:-1] + chr(ord(base[-1]) + k) if base else ""
            else:
                for k, h in enumerate(re.findall(r"<([0-9A-Fa-f]+)>", many)):
                    out[lo + k] = dec(h)
    return out


def _complete_unicode(pdf, font, desc):
    """Add missing letter meanings, but only ones the embedded font itself states."""
    fd = desc.get("/FontDescriptor", {})
    if font.get("/Encoding") != Name("/Identity-H") or "/FontFile2" not in fd or desc.get("/CIDToGIDMap", Name.Identity) != Name.Identity:
        return False
    tt = TTFont(io.BytesIO(fd.FontFile2.read_bytes()), lazy=True)
    if "cmap" not in tt:
        return False
    order, best = tt.getGlyphOrder(), tt.getBestCmap() or {}
    rev = {}
    for u, g in best.items():
        rev.setdefault(g, u)
    have = _read_cmap(font.ToUnicode.read_bytes()) if "/ToUnicode" in font else {}
    bad = lambda t: not t or t[0] in "\x00\ufeff\ufffe"
    add = {c: chr(rev[order[c]]) for c in _cid_widths(desc) if c < len(order) and order[c] in rev and bad(have.get(c))}
    if not add:
        return False
    full = {c: t for c, t in {**have, **add}.items() if not bad(t)}
    rows = [f"<{c:04X}> <{t.encode('utf-16-be').hex().upper()}>" for c, t in sorted(full.items())]
    body = "\n".join(f"{len(rows[i:i + 100])} beginbfchar\n" + "\n".join(rows[i:i + 100]) + "\nendbfchar" for i in range(0, len(rows), 100))
    font.ToUnicode = pdf.make_stream((
        "/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) "
        "/Supplement 0 >> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\n"
        "endcodespacerange\n" + body + "\nendcmap\nCMapName currentdict /CMap defineresource pop\nend\nend").encode())
    return True


def broken_letters(pdf):
    """Pages where the author's program lost a letter and drew an empty box. Only the author knows the letter."""
    pages = []
    for n, page in enumerate(pdf.pages, 1):
        table, font = page.get("/Resources", {}).get("/Font", {}), None
        for args, op in parse_content_stream(page):
            if str(op) == "Tf":
                font = table.get(str(args[0]))
            elif str(op) in ("Tj", "TJ") and font is not None and font.get("/Encoding") == Name("/Identity-H"):
                for s in (args[0] if str(op) == "TJ" else [args[0]]):
                    raw = bytes(s) if isinstance(s, String) else b""
                    pages += [n] * sum(raw[i:i + 2] == b"\0\0" for i in range(0, len(raw), 2))
    return pages


def repair_fonts(pdf):
    done = {"embedded": 0, "widths": 0, "cidset": 0, "unicode": 0, "skipped": []}
    todo = list(pdf.objects)
    todo += [d for o in todo if isinstance(o, Dictionary) and o.get("/Subtype") == Name.Type0
             for d in o.get("/DescendantFonts", []) if not d.is_indirect]   # fonts written in place
    for o in todo:
        if not isinstance(o, Dictionary):
            continue
        if o.get("/Type") == Name.FontDescriptor and "/CIDSet" in o:
            del o["/CIDSet"]
            done["cidset"] += 1
        if o.get("/Type") != Name.Font:
            continue
        base, sub = str(o.get("/BaseFont", "")).lstrip("/"), o.get("/Subtype")
        try:
            if sub == Name.CIDFontType2:
                if "/CIDToGIDMap" not in o and "/FontFile2" in o.get("/FontDescriptor", {}):
                    o.CIDToGIDMap = Name.Identity     # already the default meaning when absent
                done["widths"] += _sync_advances(o)
            elif sub == Name.Type0:
                done["unicode"] += _complete_unicode(pdf, o, o.DescendantFonts[0])
            elif sub in (Name.Type1, Name.TrueType, Name.MMType1):
                fd = o.get("/FontDescriptor")
                if fd is None or not any(k in fd for k in ("/FontFile", "/FontFile2", "/FontFile3")):
                    path = _substitute(base)
                    if path and _embed(pdf, o, path):
                        done["embedded"] += 1
                    else:
                        done["skipped"].append(base)
        except Exception as e:  # a damaged font must not stop the rest of the file
            done["skipped"].append(f"{base}: {type(e).__name__}")
    return done
