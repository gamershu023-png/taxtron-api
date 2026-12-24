"""One self-contained page where a person checks a repaired file by clicking, then saves answers.json.

    python -m engine.review out/file.json [--draft draft.json]
"""
import argparse
import base64
import json
import os
import subprocess
import tempfile
from concurrent.futures import ThreadPoolExecutor
from . import check

HERE = os.path.dirname(os.path.abspath(__file__))


def build(result_path, draft=None):
    r = json.load(open(result_path))
    folder = os.path.dirname(os.path.abspath(result_path))
    pdf = os.path.join(folder, r["file"] + "-accessible.pdf")
    texts = check.page_texts(pdf)
    scans = r["before"]["scanned_pages"]
    pages = sorted({h["page"] for h in r["outline"] + r["suggested_headings"] + r["tables"] + r["review"] + r["lost_letters"] if h["page"]} | set(scans))
    with tempfile.TemporaryDirectory() as d:
        def shot(p):
            subprocess.run(["pdftoppm", "-jpeg", "-jpegopt", "quality=62", "-scale-to", "1100", "-singlefile",
                            "-f", str(p), "-l", str(p), pdf, f"{d}/{p}"], check=True, capture_output=True)
            return p, base64.b64encode(open(f"{d}/{p}.jpg", "rb").read()).decode()
        with ThreadPoolExecutor(4) as ex:
            images = dict(ex.map(shot, pages))
    pics = [{**v, "data": base64.b64encode(open(os.path.join(folder, v["image"]), "rb").read()).decode() if v["image"] else None}
            for v in r["review"]]
    data = {"file": r["file"], "outline": r["outline"], "suggested": r["suggested_headings"], "tables": r["tables"],
            "pictures": pics, "letters": r["lost_letters"], "forms": r["after"]["form_fields"], "machine": r["after"]["machine_readable"] or [],
            "scans": [{"page": p, "text": texts[p - 1].strip()} for p in scans], "images": images, "draft": draft or {}}
    html = open(os.path.join(HERE, "review.html")).read()
    # "<" is escaped so words inside a customer's file can never become page code
    out = os.path.join(folder, r["file"] + "-review.html")
    with open(out, "w") as fh:
        fh.write(html.replace("/*DATA*/null", json.dumps(data).replace("<", "\\u003c")))
    return out


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("result"), ap.add_argument("--draft")
    a = ap.parse_args()
    print(build(a.result, json.load(open(a.draft)) if a.draft else None))
