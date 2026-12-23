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


def headings(pdf):
    return [e for e in walk(pdf) if re.fullmatch(r"/H[1-6]?", str(e.S))]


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
                            and norm("".join(by.get(m, "") for m in _mcids(e))) == norm(it["text"]) and re.fullmatch(r"H[1-6]", it["role"]):
                        e.S = Name("/" + it["role"])
                        _lift_out(e)
                        n += 1
                        break
    return n


def _kids(e):
    return list(e.K) if isinstance(e.K, Array) else [e.K]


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


def _drop_parent_entry(pdf, page, ids):
    key, stack = page.get("/StructParents"), [pdf.Root.StructTreeRoot.ParentTree]
    while stack and key is not None:
        n = stack.pop()
        stack.extend(n.get("/Kids", []))
        nums = n.get("/Nums", [])
        for i in range(0, len(nums), 2):
            if int(nums[i]) == int(key) and isinstance(nums[i + 1], Array):
                for m in ids:
                    if m < len(nums[i + 1]):
                        nums[i + 1][m] = None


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
