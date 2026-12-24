"""Findings in plain words. `machine` problems come from veraPDF, `person` items need human eyes."""
import json
import os
import re
import subprocess
import pikepdf
from pikepdf import Name
from . import structure

VERAPDF_CP = os.environ.get("BELVOID_VERAPDF", "")

PLAIN = [(r"^7\.21", "Fonts are stored in a way some assistive software cannot read reliably"),
         (r"^7\.1-1$|^7\.1-3$", "Text or graphics are not tagged, so a screen reader may skip or misread them"),
         (r"^7\.1-(9|10)$", "The document has no usable title"),
         (r"^7\.1-(11|12)$|^6\.2", "The document has no tags at all"),
         (r"^7\.18", "Links or form fields are not described"),
         (r"^7\.2-(2|21|22|23|24|25|29|3\d)$", "The document language is not set"),
         (r"^7\.2-", "A table or list has an inconsistent structure"),
         (r"^7\.3", "Pictures have no description"),
         (r"^7\.4", "Headings skip levels"),
         (r"^7\.5", "Table header cells are not linked to their columns"),
         (r"^5-", "The file does not say it follows the accessible PDF standard")]


def plain(rule, fallback):
    return next((t for p, t in PLAIN if re.search(p, rule)), fallback)


def page_texts(path):
    r = subprocess.run(["pdftotext", "-layout", path, "-"], capture_output=True)
    return r.stdout.decode("utf8", "ignore").split("\f")[:-1]


def verapdf(path):
    """{rule: {count, text}} or None when the checker could not read the file."""
    r = subprocess.run(["java", "-Xmx2g", "-cp", VERAPDF_CP, "org.verapdf.apps.GreenfieldCliWrapper",
                        "-f", "ua1", "--format", "json", path], capture_output=True, text=True, timeout=600)
    try:
        v = json.loads(r.stdout)["report"]["jobs"][0]["validationResult"]
        v = v[0] if isinstance(v, list) else v
        return {f"{x['clause']}-{x['testNumber']}": {"count": x["failedChecks"], "text": x["description"]}
                for x in v["details"]["ruleSummaries"] if x.get("failedChecks")}
    except (KeyError, IndexError, ValueError):
        return None


def _mul(a, b):
    return (a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2],
            a[2] * b[1] + a[3] * b[3], a[4] * b[0] + a[5] * b[2] + b[4], a[4] * b[1] + a[5] * b[3] + b[5])


def _picture_area(content, resources, ctm, depth=0):
    area, stack = 0.0, []
    for args, op in pikepdf.parse_content_stream(content):
        op = str(op)
        if op == "q":
            stack.append(ctm)
        elif op == "Q" and stack:
            ctm = stack.pop()
        elif op == "cm":
            ctm = _mul([float(v) for v in args], ctm)
        elif op == "INLINE IMAGE":
            area += abs(ctm[0] * ctm[3] - ctm[1] * ctm[2])
        elif op == "Do":
            x = resources.get("/XObject", {}).get(str(args[0]))
            if x is None:
                continue
            if x.get("/Subtype") == Name.Image:
                area += abs(ctm[0] * ctm[3] - ctm[1] * ctm[2])
            elif depth < 5:
                area += _picture_area(x, x.get("/Resources", resources), _mul([float(v) for v in x.get("/Matrix", [1, 0, 0, 1, 0, 0])], ctm), depth + 1)
    return area


def picture_share(page):
    """How much of the page is covered by pictures, 0 to 1. Same rule as the checker on the website."""
    l, b, r, t = (float(v) for v in page.mediabox)
    try:
        return min(1.0, _picture_area(page, page.get("/Resources", {}), (1, 0, 0, 1, 0, 0)) / abs((r - l) * (t - b)))
    except pikepdf.PdfError:
        return 1.0                    # unreadable page: let a person look at it


def _ink(path, n):
    """Share of the page that is not plain paper."""
    r = subprocess.run(["pdftoppm", "-gray", "-r", "30", "-f", str(n), "-l", str(n), path], capture_output=True)
    m = re.match(rb"P5\s+\d+\s+\d+\s+\d+\s", r.stdout)
    px = r.stdout[m.end():] if m else b""
    return sum(v < 200 for v in px) / len(px) if px else 0.0


def picture_pages(path, pdf, texts):
    """Pages whose words exist only as a picture or as drawn shapes. Blank pages and title pages do not count."""
    return [n for n, t in enumerate(texts, 1) if len("".join(t.split())) < 50
            and (picture_share(pdf.pages[n - 1]) > 0.4 or (not t.strip() and _ink(path, n) > 0.005))]


def inspect(path, use_verapdf=True):
    texts = page_texts(path)
    res = {"pages": len(texts)}
    with pikepdf.open(path) as pdf:
        res["scanned_pages"] = picture_pages(path, pdf, texts)
        res["encrypted"] = pdf.is_encrypted
        res["tagged"] = "/StructTreeRoot" in pdf.Root and bool(pdf.Root.get("/MarkInfo", {}).get("/Marked", False))
        res["language"] = str(pdf.Root.get("/Lang", "")) or None
        with pdf.open_metadata() as m:
            res["title"] = str(m.get("dc:title", "") or "") or str(pdf.docinfo.get("/Title", "")) or None
        res["form_fields"] = len(pdf.Root.get("/AcroForm", {}).get("/Fields", [])) if "/AcroForm" in pdf.Root else 0
        counts, header_less, table = {}, 0, None
        for e in structure.walk(pdf):
            k = str(e.S)[1:]
            counts[k] = counts.get(k, 0) + 1
            if k == "Table":
                header_less += 1 if table is False else 0
                table = False
            elif k == "TH":
                table = True
        header_less += 1 if table is False else 0
        res["headings"] = sum(v for k, v in counts.items() if re.fullmatch(r"H\d?", k))
        res["tables"], res["tables_without_headers"] = counts.get("Table", 0), header_less
        figs = structure.figures(pdf)
        res["pictures"] = len(figs)
        res["pictures_undescribed"] = [f["id"] for f in figs if structure.is_placeholder(f["alt"])]
    if use_verapdf:
        v = verapdf(path)
        res["machine"] = v
        res["machine_readable"] = None if v is None else sorted({plain(k, x["text"]) for k, x in v.items()})
    return res
