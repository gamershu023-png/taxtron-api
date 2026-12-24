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


URW = os.environ.get("BELVOID_FONT_DIR4", "/usr/share/fonts/type1/urw-base35")
SYMBOLS = {"symbol": "StandardSymbolsPS", "zapfdingbats": "D050000L"}


def _pfb(data):
    """The three parts a PDF wants from a Type 1 font file: plain, encrypted, trailer."""
    if data[:1] != b"\x80":                  # one piece: the encrypted part starts after "eexec" and ends before the zeros
        a = data.index(b"eexec") + 6
        z = len(data[:data.rindex(b"cleartomark")].rstrip(b"0 \r\n"))
        return data[:a], data[a:z], data[z:]
    order, i = [], 0
    while i + 6 <= len(data) and data[i] == 0x80 and data[i + 1] in (1, 2):
        size = int.from_bytes(data[i + 2:i + 6], "little")
        order.append((data[i + 1], data[i + 6:i + 6 + size]))
        i += 6 + size
    first = next(k for k, (t, _) in enumerate(order) if t == 2)
    last = max(k for k, (t, _) in enumerate(order) if t == 2)
    join = lambda x: b"".join(b for _, b in x)
    return join(order[:first]), join(order[first:last + 1]), join(order[last + 1:])


def _embed_symbols(pdf, font, stem):
    """Word files often name the bullet font without including it. The open twin has the same characters and widths."""
    from fontTools.agl import toUnicode
    t1, afm = os.path.join(URW, stem + ".t1"), os.path.join(URW, stem + ".afm")
    if "/Encoding" in font or not (os.path.exists(t1) and os.path.exists(afm)):
        return False
    with open(t1, "rb") as f, open(afm) as g:
        parts, text = _pfb(f.read()), g.read()
    width, uni = {}, {}
    for code, w, name in re.findall(r"^C (\d+) ; WX (\d+) ; N (\S+)", text, re.M):
        width[int(code)] = int(w)
        uni[int(code)] = toUnicode(name, isZapfDingbats=stem == "D050000L")
    first = int(font.get("/FirstChar", 0))
    if any(float(w) and first + k in width and abs(float(w) - width[first + k]) > 3 for k, w in enumerate(font.get("/Widths", []))):
        return False
    box = [int(float(v)) for v in re.search(r"^FontBBox (.+)", text, re.M).group(1).split()]
    prog = Stream(pdf, b"".join(parts))
    prog.Length1, prog.Length2, prog.Length3 = map(len, parts)
    font.FontDescriptor = pdf.make_indirect(Dictionary(Type=Name.FontDescriptor, FontName=font.BaseFont, Flags=4, FontBBox=Array(box),
                                                       ItalicAngle=0, Ascent=box[3], Descent=box[1], CapHeight=box[3], StemV=80, FontFile=pdf.make_indirect(prog)))
    font.FirstChar, font.LastChar, font.Widths = 32, 255, Array([width.get(c, 0) for c in range(32, 256)])
    if "/ToUnicode" not in font:
        font.ToUnicode = _to_unicode(pdf, {c: u for c, u in uni.items() if u}, 1)
    return True


def _drop_ignored_encoding(pdf, font, fd):
    """A symbol font must not carry an Encoding, and viewers ignore it. Drop it only when the font proves it was never used."""
    enc = font.get("/Encoding")
    if enc is None or not int(fd.get("/Flags", 0)) & 4 or "/FontFile2" not in fd or not isinstance(enc, Dictionary) or "/Differences" not in enc:
        return False
    tt = TTFont(io.BytesIO(fd.FontFile2.read_bytes()), lazy=True)
    tables = {(t.platformID, t.platEncID): t.cmap for t in tt["cmap"].tables} if "cmap" in tt else {}
    mac, sym, names = tables.get((1, 0)), tables.get((3, 0)), set(tt.getGlyphOrder())
    if not mac or not sym or any((3, k) in tables for k in (1, 10)):
        return False
    code = 0
    for d in enc.Differences:
        if not isinstance(d, Name):
            code = int(d)
            continue
        if str(d)[1:] in names or code not in mac or mac[code] != sym.get(0xF000 + code, sym.get(code)):
            return False
        code += 1
    font.ToUnicode = _to_unicode(pdf, {c: t for c, t in _known_simple(font).items() if t}, 1)   # glyph names were the meaning, so keep it
    del font["/Encoding"]
    return True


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


def _to_unicode(pdf, full, size):
    """A ToUnicode stream for {code: text}. size is the number of bytes in a code."""
    h = size * 2
    rows = [f"<{c:0{h}X}> <{t.encode('utf-16-be').hex().upper()}>" for c, t in sorted(full.items())]
    body = "\n".join(f"{len(rows[i:i + 100])} beginbfchar\n" + "\n".join(rows[i:i + 100]) + "\nendbfchar" for i in range(0, len(rows), 100))
    return pdf.make_stream((
        "/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) "
        "/Supplement 0 >> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n"
        f"<{'0' * h}> <{'F' * h}>\nendcodespacerange\n" + body + "\nendcmap\nCMapName currentdict /CMap defineresource pop\nend\nend").encode())


def _shape(tt, glyph):
    """The drawing of a letter: outline and width. Two subsets of one font give the same letter the same drawing."""
    points, ends, _ = tt["glyf"][glyph].getCoordinates(tt["glyf"])
    return tuple(points), tuple(ends), round(tt["hmtx"][glyph][0] * 1000 / tt["head"].unitsPerEm)


def _sibling_letters(pdf):
    """{font name without its subset tag: {drawing: letter}} from fonts in this file that do say what their letters are."""
    out = {}
    for o in pdf.objects:
        if not isinstance(o, Dictionary) or o.get("/Type") != Name.Font or o.get("/Subtype") != Name.TrueType or "/FontFile2" not in o.get("/FontDescriptor", {}):
            continue
        try:
            tt = TTFont(io.BytesIO(o.FontDescriptor.FontFile2.read_bytes()), lazy=True)
            tables = {(t.platformID, t.platEncID): t.cmap for t in tt["cmap"].tables} if "cmap" in tt else {}
            mine = out.setdefault(str(o.BaseFont).lstrip("/").split("+")[-1], {})
            first = int(o.get("/FirstChar", 0))
            for code, text in _known_simple(o).items():
                if not 0 <= code - first < len(o.Widths) or not float(o.Widths[code - first]) or len(text) != 1 or text in "\xa0\xad":
                    continue                                                # not used, so the subset may not hold it
                glyph = tables.get((3, 1), {}).get(ord(text)) or tables.get((1, 0), {}).get(code)
                if glyph and glyph != ".notdef":
                    key = _shape(tt, glyph)
                    mine[key] = text if mine.get(key, text) == text else None   # two letters drawn alike: do not guess
        except Exception:                                                   # a damaged sibling teaches nothing
            continue
    return out


def _complete_unicode(pdf, font, desc, siblings):
    """Add missing letter meanings, but only ones the embedded font itself states."""
    fd = desc.get("/FontDescriptor", {})
    if font.get("/Encoding") != Name("/Identity-H") or "/FontFile2" not in fd or desc.get("/CIDToGIDMap", Name.Identity) != Name.Identity:
        return False
    tt = TTFont(io.BytesIO(fd.FontFile2.read_bytes()), lazy=True)
    order, best = tt.getGlyphOrder(), (tt.getBestCmap() or {}) if "cmap" in tt else {}
    rev = {}
    for u, g in best.items():
        rev.setdefault(g, u)
    have = _read_cmap(font.ToUnicode.read_bytes()) if "/ToUnicode" in font else {}
    bad = lambda t: not t or t[0] in "\x00\ufeff\ufffe"
    add = {c: chr(rev[order[c]]) for c in _cid_widths(desc) if c < len(order) and order[c] in rev and bad(have.get(c))}
    alike = siblings().get(str(font.BaseFont).lstrip("/").split("+")[-1], {}) if any(bad(have.get(c)) and c not in add for c in _cid_widths(desc)) else {}
    for c in _cid_widths(desc) if alike else ():
        if 0 < c < len(order) and c not in add and bad(have.get(c)) and alike.get(_shape(tt, order[c])):
            add[c] = alike[_shape(tt, order[c])]
    if not add:
        return False
    font.ToUnicode = _to_unicode(pdf, {c: t for c, t in {**have, **add}.items() if not bad(t)}, 2)
    return True


def _known_simple(font):
    """{code: text} a one-byte font can already say, from ToUnicode and glyph names."""
    from fontTools.agl import toUnicode
    known = {c: t for c, t in (_read_cmap(font.ToUnicode.read_bytes()) if "/ToUnicode" in font else {}).items() if t.strip("\x00")}
    mapped = set(known)
    enc, code = font.get("/Encoding"), 0
    base = enc.get("/BaseEncoding") if isinstance(enc, Dictionary) else enc
    page = {"/WinAnsiEncoding": "cp1252", "/MacRomanEncoding": "mac_roman"}.get(str(base))
    for c in range(32, 256) if page else ():
        known.setdefault(c, bytes([c]).decode(page, "ignore"))
    if isinstance(enc, Dictionary):
        for d in enc.get("/Differences", []):
            if isinstance(d, Name):
                if code not in mapped:
                    known[code] = toUnicode(str(d)[1:])
                code += 1
            else:
                code = int(d)
    return known


def _known_wide(font):
    return {c: t for c, t in (_read_cmap(font.ToUnicode.read_bytes()) if "/ToUnicode" in font else {}).items() if t and t[0] not in "\x00\ufeff\ufffe"}


def lost_letters(pdf):
    """Letters that are drawn correctly but have no meaning in the file, with the words around them. A person can read the page and say which letter it is."""
    out, cache = {}, {}
    for n, page in enumerate(pdf.pages, 1):
        table, font, known, kept = page.get("/Resources", {}).get("/Font", {}), None, {}, []
        for args, op in parse_content_stream(page):
            op = str(op)
            if op == "q":
                kept.append((font, known))
            elif op == "Q" and kept:
                font, known = kept.pop()
            elif op == "Tf":
                font = table.get(str(args[0]))
                wide = font is not None and font.get("/Encoding") == Name("/Identity-H")
                if font is None or not (wide or (font.get("/Subtype") == Name.TrueType and "/ToUnicode" in font)):
                    font = None
                    continue
                key = font.objgen if font.is_indirect else (n, str(args[0]))
                known = cache.setdefault(key, _known_wide(font) if wide else _known_simple(font))
            elif op in ("Tj", "TJ", "'") and font is not None:
                raw = b"".join(bytes(x) for x in (args[0] if op == "TJ" else [args[0]]) if isinstance(x, String))
                if font.get("/Subtype") == Name.Type0:
                    raw = [raw[i] << 8 | raw[i + 1] for i in range(0, len(raw) - 1, 2)]
                gone = {c for c in raw if c and not known.get(c)}
                for c in gone:
                    at = out.setdefault((str(font.BaseFont)[1:], c), {"font": str(font.BaseFont)[1:], "code": c, "page": n, "words": []})
                    words = "".join(known.get(x) or ("\u25a1" if x == c else "?") for x in raw).strip()
                    if words not in at["words"] and len(at["words"]) < 5:
                        at["words"].append(words)
    return list(out.values())


def give_letters(pdf, answers):
    """answers: {"Font+Name:15": "N"} from a person who looked at the page."""
    n = 0
    for o in pdf.objects:
        wide = isinstance(o, Dictionary) and o.get("/Encoding") == Name("/Identity-H")
        if isinstance(o, Dictionary) and o.get("/Type") == Name.Font and (wide or (o.get("/Subtype") == Name.TrueType and "/ToUnicode" in o)):
            mine = {int(k.rsplit(":", 1)[1]): v for k, v in answers.items() if k.rsplit(":", 1)[0] == str(o.BaseFont)[1:] and v}
            if mine:
                o.ToUnicode = _to_unicode(pdf, {**{c: t for c, t in (_known_wide(o) if wide else _known_simple(o)).items() if t}, **mine}, 2 if wide else 1)
                n += len(mine)
    return n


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
    done = {"embedded": 0, "widths": 0, "cidset": 0, "unicode": 0, "encoding": 0, "skipped": []}
    todo, learned = list(pdf.objects), []

    def siblings():
        if not learned:
            learned.append(_sibling_letters(pdf))
        return learned[0]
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
                done["unicode"] += _complete_unicode(pdf, o, o.DescendantFonts[0], siblings)
            elif sub in (Name.Type1, Name.TrueType, Name.MMType1):
                fd = o.get("/FontDescriptor")
                if fd is not None and sub == Name.TrueType:
                    done["encoding"] += _drop_ignored_encoding(pdf, o, fd)
                if fd is None or not any(k in fd for k in ("/FontFile", "/FontFile2", "/FontFile3")):
                    path, twin = _substitute(base), SYMBOLS.get(base.lower().split("+")[-1])
                    if twin and _embed_symbols(pdf, o, twin):
                        done["embedded"] += 1
                    elif path and _embed(pdf, o, path):
                        done["embedded"] += 1
                    else:
                        done["skipped"].append(base)
        except Exception as e:  # a damaged font must not stop the rest of the file
            done["skipped"].append(f"{base}: {type(e).__name__}")
    return done
