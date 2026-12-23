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


def inspect(path, use_verapdf=True):
    texts = page_texts(path)
    res = {"pages": len(texts), "scanned_pages": [i + 1 for i, t in enumerate(texts) if len(t.strip()) < 50]}
    with pikepdf.open(path) as pdf:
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
