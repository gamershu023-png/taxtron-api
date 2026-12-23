"""Suggest headings the tagger missed. Suggestions only: a reviewer accepts or rejects each one."""
import collections
import re
import pdfplumber
import pikepdf
from . import structure

BOLD = re.compile(r"bold|black|heavy|semibold|demi", re.I)


def _in_table(e):
    p = e.get("/P")
    while p is not None and "/S" in p:
        if str(p.S) in ("/TD", "/TH", "/TR", "/LI", "/LBody", "/Figure", "/Link", "/TOCI"):
            return True
        p = p.get("/P")
    return False


def number_level(t):
    """0 for "9." or "IV.", 1 for "9.A" or "9.1", None when the text is not numbered."""
    m = re.match(r"\s*(?:(\d{1,2}|[IVX]{1,5})\.?|(\d{1,2}\.?[A-Z]|\d{1,2}\.\d{1,2})\.?)(?:\s|$)", t)
    return None if not m else 0 if m.group(1) else 1


def _bold(chars):
    ink = [c for c in chars if c["text"].strip()]
    return bool(ink) and sum(bool(BOLD.search(c["fontname"])) for c in ink) / len(ink) > .9


def _lead(e, by):
    """The bold opening of a list item or paragraph, when the plain text after it starts on a new line."""
    got, rest = [], None
    for k in structure.flat_kids(e):
        if isinstance(k, pikepdf.Dictionary) and str(k.get("/S")) in ("/L", "/Table", "/P", "/Figure"):
            break
        ids = list(structure.content_ids(pikepdf.Dictionary(K=pikepdf.Array([k]))))
        cs = [c for m in ids for c in by.get(m, [])]
        if not any(c["text"].strip() for c in cs):
            got += cs
            continue
        if not _bold(cs):
            rest = cs
            break
        got += cs
    ink = [c for c in got if c["text"].strip()]
    if not ink:
        return None, False
    after = next((c for c in rest or [] if c["text"].strip()), None)
    if after and abs(after["top"] - ink[-1]["top"]) < ink[-1]["size"] * .6:
        # a bold label such as "Staff Recommendation:" opens the next line; keep only the lines above it
        got = [c for c in got if after["top"] - c["top"] > c["size"] * .6]
        if not any(c["text"].strip() for c in got):
            return None, True
    return got, rest is not None


def suggest(path, limit_pages=None):
    out, levels = [], collections.defaultdict(collections.Counter)
    with pikepdf.open(path) as pdf, pdfplumber.open(path) as pl:
        where = {p.obj.objgen: i for i, p in enumerate(pdf.pages)}
        blocks = collections.defaultdict(list)
        for e in structure.walk(pdf):
            s = str(e.S)[1:]
            if (s in ("P", "Caption") or re.fullmatch(r"H\d", s)) and "/Pg" in e and not _in_table(e):
                blocks[where.get(e.Pg.objgen)].append((s, list(structure.content_ids(e))))
        items = collections.defaultdict(list)
        for e in structure.walk(pdf):
            if str(e.S) in ("/LBody", "/P") and "/Pg" in e and "/P" in e:
                label = next((k for k in structure._kids(e.P) if isinstance(k, pikepdf.Dictionary) and k.get("/S") == "/Lbl"), None) if e.S == "/LBody" else None
                items[where.get(e.Pg.objgen)].append((e, label))
        sizes, rows, leads, weight = collections.Counter(), [], [], [0, 0]
        for i, page in enumerate(pl.pages[:limit_pages]):
            by = collections.defaultdict(list)
            for c in page.chars:
                if c["text"].strip():
                    sizes[round(c["size"], 1)] += 1
                by[c.get("mcid")].append(c)
            ink = [c for c in page.chars if c["text"].strip()]
            weight[0] += sum(bool(BOLD.search(c["fontname"])) for c in ink)
            weight[1] += len(ink)
            for e, label in items.get(i, []):
                cs, more = _lead(e, by)
                if cs and (more or label is not None):
                    leads.append((i + 1, structure.read(cs),
                                  structure.read([c for m in structure.content_ids(label) for c in by.get(m, [])]) if label is not None else ""))
            for s, ids in blocks.get(i, []):
                cs = [c for m in ids for c in by.get(m, [])]
                ink = [c for c in cs if c["text"].strip()]
                if ink:
                    size = collections.Counter(round(c["size"], 1) for c in ink).most_common(1)[0][0]
                    rows.append((i + 1, s, structure.read(cs), size,
                                 sum(bool(BOLD.search(c["fontname"])) for c in ink) / len(ink),
                                 max(c["bottom"] for c in ink) - min(c["top"] for c in ink)))
            page.close()
    body = sizes.most_common(1)[0][0] if sizes else 11
    style = lambda size, bold: (size, bold > .9)
    for _, s, _, size, bold, _ in rows:
        if s.startswith("H"):
            levels[style(size, bold)][int(s[1:])] += 1
    seen = collections.Counter(t for _, _, t, *_ in rows)
    for page, s, t, size, bold, tall in rows:
        words = t.split()
        if s.startswith("H") or not 1 <= len(words) <= 14 or len(t) > 90 or structure.suspicious_heading(t, None, 1):
            continue
        if t[-1] in ".,;" and not re.match(r"^(\d+|[IVXA-Z]+)\.\s*\S+", t) or t.endswith(":") and len(words) > 6:
            continue
        if seen[t] > 3 or tall > size * 3.2:          # running headers and paragraphs
            continue
        if not (size >= body * 1.15 or bold > .9 and size >= body * .98):
            continue
        same = levels.get(style(size, bold))
        level = same.most_common(1)[0][0] if same else 2 if size >= body * 1.15 else 3
        out.append({"page": page, "text": t, "role": f"H{level}",
                    "sure": bool(same) or size >= body * 1.3})
    if weight[0] > weight[1] * .6:           # when nearly everything is bold, bold says nothing
        return out
    for page, t, label in leads:
        ruled = re.fullmatch(r"\d+", label.strip()) is not None      # "14" with no full stop is a line number in a draft
        label = "" if ruled else label
        level, caps = number_level(label or t), t.upper() == t
        if not (caps or level is not None) or len(t) > 300 or not caps and len(t.split()) > 14 or structure.suspicious_heading(t[:120], None, 1):
            continue
        out.append({"page": page, "text": t, "label": label, "role": f"H{2 + (level or 0)}", "sure": not ruled and (caps or bool(label))})
    return sorted(out, key=lambda x: x["page"])


def better_levels(outline, suggested):
    """In numbered papers, "9." and "9.A" sit one level apart. Propose that where the tagger made them equal."""
    both = outline + suggested
    number = lambda x: number_level(x.get("label") or x["text"])
    if sum(number(x) == 0 for x in both) < 3:
        return
    roman = lambda x: re.match(r"\s*[IVX]+\.", x.get("label") or x["text"]) is not None
    nested = sum(map(roman, both)) > 2            # "III." sections holding "4." items
    for h in both:
        n = number(h)
        if n is None:
            continue
        want = 2 + n + (nested and not roman(h))
        if "role" in h:
            h["role"] = f"H{want}"
        elif h["level"] != want:
            h["better"] = want
