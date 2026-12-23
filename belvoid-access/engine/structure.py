"""Read and edit the tag tree: pictures, headings, tables, forms."""
import re
import pikepdf
from pikepdf import Array, Dictionary, Name, Operator, String

PLACEHOLDER = re.compile(r"^\s*(image|figure|picture|graphic|img|photo|untitled)?[\s_\-#]*\d*(\.\w{3,4})?\s*$", re.I)


def is_placeholder(alt):
    return bool(PLACEHOLDER.match(alt or "")) or bool(re.search(r"\.(png|jpe?g|gif|tiff?|bmp)$", alt or "", re.I))


def walk(pdf):
    """Yield every structure element in reading order."""
    root = pdf.Root.get("/StructTreeRoot")
    if root is None or "/K" not in root:
        return
    stack, seen = [root.K], set()
    while stack:
        n = stack.pop()
        if isinstance(n, Array):
            stack.extend(reversed(list(n)))
            continue
        if not isinstance(n, Dictionary):
            continue
        if n.is_indirect:
            if n.objgen in seen:
                continue
            seen.add(n.objgen)
        if "/S" in n and n.get("/Type") not in (Name.MCR, Name.OBJR):
            yield n
        if "/K" in n:
            stack.append(n.K)


def figures(pdf):
    pages = {p.obj.objgen: i + 1 for i, p in enumerate(pdf.pages)}
    out = []
    for e in walk(pdf):
        if e.S != Name.Figure:
            continue
        a = e.get("/A")
        a = a if isinstance(a, Array) else [a]
        bbox = next((list(map(float, x.BBox)) for x in a if isinstance(x, Dictionary) and "/BBox" in x), None)
        pg = e.get("/Pg")
        out.append({"id": len(out) + 1, "page": pages.get(pg.objgen) if pg is not None else None,
                    "bbox": bbox, "alt": str(e.get("/Alt", "")), "elem": e})
    return out


def content_ids(e):
    """Marked content of an element and its inline children, in order."""
    k = e.get("/K")
    for x in (k if isinstance(k, Array) else [k]):
        if isinstance(x, int):
            yield x
        elif isinstance(x, Dictionary):
            if "/MCID" in x and "/S" not in x:
                yield int(x.MCID)
            elif str(x.get("/S")) in ("/Span", "/Link"):
                yield from content_ids(x)


def read(chars):
    """Text of some characters, with the spaces the eye sees even when the file stores none."""
    out, last = "", None
    for c in chars:
        if last and c["text"].strip() and last["text"].strip() and (
                abs(c["top"] - last["top"]) > last["size"] * .6 or c["x0"] - last["x1"] > last["size"] * .15):
            out += " "
        out += c["text"]
        last = c
    return " ".join(out.split())


def headings(pdf):
    return [e for e in walk(pdf) if re.fullmatch(r"/H[1-6]?", str(e.S))]


def close_level_gaps(pdf):
    """Heading levels may not jump (1 then 3). Returns how many headings had to move up."""
    open_, moved = [], 0                 # (level given, level written) of the headings we are inside
    for e in headings(pdf):
        if e.S == Name.H:
            continue
        was = int(str(e.S)[2:])
        while open_ and open_[-1][0] >= was:
            open_.pop()
        now = open_[-1][1] + 1 if open_ else 1
        open_.append((was, now))
        if now != was:
            e.S = Name(f"/H{now}")
            moved += 1
    return moved


def suspicious_heading(text, prev_level, level):
    t = text.strip()
    letters = sum(c.isalpha() for c in t)
    if letters < 3 or letters < len(t) * 0.4:
        return "mostly numbers or symbols"
    if len(t) > 120:
        return "very long for a heading"
    if t[:1].islower():
        return "starts mid-sentence"
    if re.search(r"\.(pdf|docx?|xlsx?)\b", t, re.I):
        return "looks like a file name"
    if prev_level is not None and level > prev_level + 1:
        return "skips a heading level"
    return None


def apply_headings(pdf, answers):
    """answers: {heading number: "H1".."H6" or "P"}. Numbers follow headings()."""
    n = 0
    for i, e in enumerate(headings(pdf), 1):
        role = answers.get(str(i), answers.get(i))
        if role and re.fullmatch(r"H[1-6]|P", role):
            e.S = Name("/" + role)
            n += 1
    return n


def promote(path, pdf, items):
    """items: [{"page": 1, "text": "Fees", "role": "H2"}] for headings the tagger missed."""
    import pdfplumber
    norm, n = lambda t: re.sub(r"\W+", "", t).lower(), 0
    with pdfplumber.open(path) as pl:
        for pageno in sorted({i["page"] for i in items}):
            by = {}
            for c in pl.pages[pageno - 1].chars:
                by[c.get("mcid")] = by.get(c.get("mcid"), "") + c["text"]
            here = pdf.pages[pageno - 1].obj.objgen
            for it in (i for i in items if i["page"] == pageno):
                for e in walk(pdf):
                    pg = e.get("/Pg")
                    if str(e.S) in ("/P", "/Caption", "/Span") and pg is not None and pg.objgen == here \
                            and norm("".join(by.get(m, "") for m in content_ids(e))) == norm(it["text"]) and re.fullmatch(r"H[1-6]", it["role"]):
                        e.S = Name("/" + it["role"])
                        _lift_out(e)
                        n += 1
                        break
                else:
                    n += re.fullmatch(r"H[1-6]", it["role"]) is not None and _split_lead(pdf, here, by, norm, it)
    return n


def flat_kids(e):
    """Children of an element, looking through plain Span wrappers that carry no meaning of their own."""
    for k in _kids(e):
        if isinstance(k, Dictionary) and k.get("/S") == Name.Span and not any(x in k for x in ("/Alt", "/ActualText", "/E", "/Lang")):
            yield from flat_kids(k)
        else:
            yield k


def _split_lead(pdf, here, by, norm, it):
    """Make a heading from the opening words of a list item or paragraph, leaving the rest where it was."""
    want = norm(it["text"])
    for e in list(walk(pdf)):
        pg = e.get("/Pg")
        if str(e.S) not in ("/LBody", "/P") or pg is None or pg.objgen != here:
            continue
        kids, got = list(flat_kids(e)), ""
        for i, k in enumerate(kids):
            got += norm("".join(by.get(m, "") for m in content_ids(Dictionary(K=Array([k])))))
            if not want.startswith(got):
                break
            if got != want:
                continue
            take, rest = kids[:i + 1], kids[i + 1:]
            inside = e.S == Name.LBody
            h = pdf.make_indirect(Dictionary(Type=Name.StructElem, S=Name("/" + it["role"]), P=e if inside else e.P, Pg=pg, K=Array(take)))
            e.K = Array([h, *rest]) if inside else Array(rest)
            for owner, part in ((h, take), (e, rest)):       # spans were opened up, so say who owns each piece now
                for x in part:
                    if isinstance(x, Dictionary) and "/S" in x:
                        x.P = owner
                _drop_parent_entry(pdf, pg, set(_mcids(Dictionary(K=Array(part)))), owner)
            if not inside:
                e.P.K = Array([y for k in _kids(e.P) for y in ((h, k) if isinstance(k, Dictionary) and k.is_indirect and k.objgen == e.objgen else (k,))])
            return True
    return False


def _kids(e):
    k = e.get("/K")
    return [] if k is None else list(k) if isinstance(k, Array) else [k]


def _lift_out(e):
    """A heading may not live inside a table, so place it just after the table instead."""
    while str(e.P.get("/S")) in ("/Table", "/Figure", "/Caption", "/Sect") and "/P" in e.P:
        old, up = e.P, e.P.P
        if str(old.S) == "/Sect":
            break
        same = lambda k: isinstance(k, Dictionary) and k.is_indirect and k.objgen == e.objgen
        old.K = Array([k for k in _kids(old) if not same(k)])
        out = []
        for k in _kids(up):
            out.append(k)
            if isinstance(k, Dictionary) and k.is_indirect and k.objgen == old.objgen:
                out.append(e)
        up.K, e.P = Array(out), up


def tables(path):
    """First row of every table, so a reviewer can confirm the column names."""
    import pdfplumber
    out = []
    with pikepdf.open(path) as pdf, pdfplumber.open(path) as pl:
        where, cache = {p.obj.objgen: i for i, p in enumerate(pdf.pages)}, {}

        def text(e):
            pg, t = e.get("/Pg"), ""
            if pg is not None and "/K" in e:
                i = where.get(pg.objgen)
                if i not in cache:
                    cache.clear()
                    cache[i] = {}
                    for c in pl.pages[i].chars:
                        cache[i].setdefault(c.get("mcid"), []).append(c)
                    pl.pages[i].close()
                t = read([c for m in content_ids(e) for c in cache[i].get(m, [])])
            for k in _kids(e) if "/K" in e else []:
                if isinstance(k, Dictionary) and "/S" in k and str(k.S) not in ("/Span", "/Link"):
                    t = (t + " " + text(k)).strip()
            return t

        def rows(e):
            for k in _kids(e) if "/K" in e else []:
                if isinstance(k, Dictionary) and str(k.get("/S")) == "/TR":
                    yield k
                elif isinstance(k, Dictionary) and str(k.get("/S")) in ("/THead", "/TBody", "/TFoot"):
                    yield from rows(k)
        for e in walk(pdf):
            if e.S == Name.Table:
                rs = list(rows(e))
                cells = [k for k in _kids(rs[0]) if isinstance(k, Dictionary)] if rs else []
                pg = next((x.get("/Pg") for x in [e, *cells, *(g for c in cells for g in _kids(c) if isinstance(g, Dictionary))] if x.get("/Pg") is not None), None)
                out.append({"n": len(out) + 1, "page": where[pg.objgen] + 1 if pg is not None else None, "rows": len(rs),
                            "first_row": [text(c)[:80] for c in cells],
                            "headers": sum(str(c.get("/S")) == "/TH" for c in cells)})
    return out


def scope_headers(pdf):
    """Give table header cells a direction when the author left it out."""
    n, first = 0, False
    for e in walk(pdf):
        if e.S == Name.Table:
            first, row = True, 0
        elif e.S == Name.TR:
            row = row + 1 if first else 1
        elif e.S == Name.TH:
            a = e.get("/A")
            a = list(a) if isinstance(a, Array) else [a] if a is not None else []
            if not any(isinstance(x, Dictionary) and "/Scope" in x for x in a) and "/Headers" not in e:
                e.A = Array(a + [Dictionary(O=Name.Table, Scope=Name.Column if row <= 1 else Name.Row)])
                n += 1
    return n


def _mcids(e):
    k = e.get("/K")
    for x in (k if isinstance(k, Array) else [k]):
        if isinstance(x, int):
            yield x
        elif isinstance(x, Dictionary) and "/MCID" in x and "/Stm" not in x:
            yield int(x.MCID)


def make_decorative(pdf, elem):
    """Turn a picture into page decoration, so screen readers skip it."""
    page, ids = elem.get("/Pg"), set(_mcids(elem))
    if page is None or not ids:
        return False
    ops, hit = [], 0
    for ins in pikepdf.parse_content_stream(page):
        args, op = ins.operands, ins.operator
        if str(op) == "BDC" and isinstance(args[1], Dictionary) and int(args[1].get("/MCID", -1)) in ids:
            ops.append(pikepdf.ContentStreamInstruction([Name.Artifact], Operator("BMC")))
            hit += 1
        else:
            ops.append(ins)
    if not hit:
        return False
    page.Contents = pdf.make_stream(pikepdf.unparse_content_stream(ops))
    parent = elem.P
    kids = parent.K if isinstance(parent.K, Array) else Array([parent.K])
    parent.K = Array([k for k in kids if not (isinstance(k, Dictionary) and k.objgen == elem.objgen)])
    _drop_parent_entry(pdf, page, ids)
    return True


def _drop_parent_entry(pdf, page, ids, new=None):
    key, stack = page.get("/StructParents"), [pdf.Root.StructTreeRoot.ParentTree]
    while stack and key is not None:
        n = stack.pop()
        stack.extend(n.get("/Kids", []))
        nums = n.get("/Nums", [])
        for i in range(0, len(nums), 2):
            if int(nums[i]) == int(key) and isinstance(nums[i + 1], Array):
                for m in ids:
                    if m < len(nums[i + 1]):
                        nums[i + 1][m] = new


def merge_slices(pdf):
    """Some programs cut one picture into strips. Join strips that touch, so it is described once."""
    pages, n = {}, 0
    for f in figures(pdf):
        if f["bbox"] and f["page"] and is_placeholder(f["alt"]) and "/K" in f["elem"]:
            pages.setdefault(f["page"], []).append(f)
    for figs in pages.values():
        figs.sort(key=lambda f: -f["bbox"][3])
        used = set()
        for i, top in enumerate(figs):
            if i in used:
                continue
            for j in range(i + 1, len(figs)):
                a, b = top["bbox"], figs[j]["bbox"]
                if j in used or abs(a[0] - b[0]) > 2 or abs(a[2] - b[2]) > 2 or not -2 <= a[1] - b[3] <= 2:
                    continue
                main, rest = top["elem"], figs[j]["elem"]
                ids = set(_mcids(rest))
                if len(ids) != len(_kids(rest)):
                    continue
                main.K = Array(_kids(main) + _kids(rest))
                a[1] = b[1]
                at = main.A if isinstance(main.A, Array) else [main.A]
                for x in at:
                    if isinstance(x, Dictionary) and "/BBox" in x:
                        x.BBox = Array([round(v, 3) for v in a])
                parent = rest.P
                parent.K = Array([k for k in _kids(parent) if not (isinstance(k, Dictionary) and k.is_indirect and k.objgen == rest.objgen)])
                _drop_parent_entry(pdf, main.Pg, ids, main)
                used.add(j)
                n += 1
    return n


def hide_page_scans(pdf, pages):
    """A scan that fills the page and now has readable text over it is only a backdrop."""
    n = 0
    for f in figures(pdf):
        if f["page"] not in pages or not f["bbox"]:
            continue
        x0, y0, x1, y1 = f["bbox"]
        l, b, r, t = (float(v) for v in pdf.pages[f["page"] - 1].mediabox)
        if (x1 - x0) * (y1 - y0) >= 0.8 * (r - l) * (t - b):
            n += make_decorative(pdf, f["elem"])
    return n


def apply_descriptions(pdf, answers):
    """answers: {figure id: "description" or "decorative"}. Ids follow figures()."""
    n = 0
    for f in figures(pdf):
        a = answers.get(str(f["id"]), answers.get(f["id"]))
        if a is None:
            continue
        if a.strip().lower() == "decorative":
            n += make_decorative(pdf, f["elem"])
        else:
            f["elem"].Alt = String(a.strip())
            n += 1
    return n


def add_basics(pdf, title, lang="en-US"):
    r = pdf.Root
    if "/Lang" not in r or not str(r.Lang).strip():
        r.Lang = String(lang)
    if "/ViewerPreferences" not in r:
        r.ViewerPreferences = Dictionary()
    r.ViewerPreferences.DisplayDocTitle = True
    with pdf.open_metadata(set_pikepdf_as_editor=False) as m:
        if not str(m.get("dc:title", "") or "").strip():
            m["dc:title"] = title
    ocp = r.get("/OCProperties")
    if ocp is not None:
        for i, c in enumerate([ocp.get("/D")] + list(ocp.get("/Configs", []))):
            if isinstance(c, Dictionary):
                if not str(c.get("/Name", "")):
                    c.Name = String(f"Layers {i + 1}")
                if "/AS" in c:
                    del c["/AS"]
    for page in pdf.pages:
        for a in page.get("/Annots", []):
            page.obj.Tabs = Name.S
            if a.get("/Subtype") == Name.Link and not str(a.get("/Contents", "")).strip():
                act = a.get("/A")
                a.Contents = String(str(act.URI) if isinstance(act, Dictionary) and "/URI" in act
                                    else "Link to another place in this document")


def set_ua_marker(pdf, on):
    """The PDF/UA identifier is a claim, so it is written only when nothing is left open."""
    with pdf.open_metadata(set_pikepdf_as_editor=False) as m:
        if on:
            m["pdfuaid:part"] = "1"
        elif "pdfuaid:part" in m:
            del m["pdfuaid:part"]


def _has_tagged_text(form, depth=0):
    for args, op in pikepdf.parse_content_stream(form):
        if str(op) == "BDC" and isinstance(args[1], Dictionary) and "/MCID" in args[1]:
            return True
        if str(op) == "Do" and depth < 5:
            x = form.get("/Resources", {}).get("/XObject", {}).get(str(args[0]))
            if x is not None and x.get("/Subtype") == Name.Form and _has_tagged_text(x, depth + 1):
                return True
    return False


QUIET = {"q", "Q", "cm", "gs", "Tc", "Tw", "Tz", "TL", "Tf", "Tr", "Ts", "Do", "w", "J", "j", "M", "d", "ri", "i", "g", "G", "rg", "RG", "k", "K", "cs", "CS", "sc", "scn", "SC", "SCN"}


def show_filled_answers(pdf):
    """Answers typed into a form can carry their own tags while the page hides them as decoration. Stop hiding them."""
    freed = 0
    for page in pdf.pages:
        forms = {k for k, x in page.get("/Resources", {}).get("/XObject", {}).items() if x.get("/Subtype") == Name.Form and _has_tagged_text(x)}
        if not forms:
            continue
        ops, stack, drop = list(pikepdf.parse_content_stream(page)), [], set()
        for i, (args, op) in enumerate(ops):
            op = str(op)
            if op in ("BMC", "BDC"):
                stack.append(i)
            elif op == "EMC" and stack:
                a = stack.pop()
                inside = ops[a + 1:i]
                if ops[a].operands[0] == Name.Artifact and all(str(x.operator) in QUIET for x in inside) \
                        and any(str(x.operator) == "Do" for x in inside) and all(str(x.operands[0]) in forms for x in inside if str(x.operator) == "Do"):
                    drop |= {a, i}
                    freed += 1
        if drop:
            page.Contents = pdf.make_stream(pikepdf.unparse_content_stream([x for i, x in enumerate(ops) if i not in drop]))
    return freed


def _span(cell, key):
    a = cell.get("/A")
    return next((int(x[key]) for x in (a if isinstance(a, Array) else [a]) if isinstance(x, Dictionary) and key in x), 1)


def fill_short_rows(pdf):
    """Rows that lost their empty cells get them back at the end, so every row has the same columns. Returns table numbers."""
    changed, n = [], 0
    for t in list(walk(pdf)):
        if t.S != Name.Table:
            continue
        n += 1
        rows = [r for k in _kids(t) if isinstance(k, Dictionary) for r in ([k] if k.get("/S") == Name.TR else
                [x for x in _kids(k) if isinstance(x, Dictionary) and x.get("/S") == Name.TR] if str(k.get("/S")) in ("/THead", "/TBody", "/TFoot") else [])]
        cells = [[c for c in _kids(r) if isinstance(c, Dictionary) and c.get("/S") in (Name.TD, Name.TH)] for r in rows]
        if any(_span(c, "/RowSpan") > 1 for r in cells for c in r):
            continue                         # a cell reaches into the next rows, so counting is not enough
        wide = [sum(_span(c, "/ColSpan") for c in r) for r in cells]
        if len(set(wide)) < 2:
            continue
        for r, w in zip(rows, wide):
            for _ in range(max(wide) - w):
                r.K = Array([*_kids(r), pdf.make_indirect(Dictionary(Type=Name.StructElem, S=Name.TD, P=r))])
        changed.append(n)
    return changed
