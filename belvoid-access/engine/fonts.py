"""Font repairs that never change how a page looks.

* embed a metric-compatible Liberation font where a standard font was not embedded
* make glyph advances inside embedded TrueType fonts agree with the PDF's own width table
* drop stale CIDSet streams (optional in PDF, an error in PDF/UA when incomplete)
"""
import io
import os
from fontTools.ttLib import TTFont
from fontTools.encodings.MacRoman import MacRoman  # noqa: F401  (documents supported set)
from pikepdf import Array, Dictionary, Name, Stream

FONT_DIR = os.environ.get("BELVOID_FONT_DIR", "/usr/share/fonts/truetype/liberation")
FAMILIES = (("courier", "LiberationMono"), ("times", "LiberationSerif"), ("georgia", None),
            ("helvetica", "LiberationSans"), ("arial", "LiberationSans"))


def _substitute(base):
    n = base.lower().split("+")[-1]
    fam = next((f for k, f in FAMILIES if n.startswith(k)), None)
    if not fam or "narrow" in n or "black" in n:
        return None
    b, i = "bold" in n, "italic" in n or "oblique" in n
    path = f"{FONT_DIR}/{fam}-{'BoldItalic' if b and i else 'Bold' if b else 'Italic' if i else 'Regular'}.ttf"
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


def repair_fonts(pdf):
    done = {"embedded": 0, "widths": 0, "cidset": 0, "skipped": []}
    for o in list(pdf.objects):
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
