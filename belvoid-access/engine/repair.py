"""Repair one PDF: read scans, tag, fix fonts and basics, then list what a person must still confirm.

    python -m engine.repair input.pdf outdir [--answers answers.json]
"""
import argparse
import json
import os
import subprocess
import sys
import pikepdf
from . import check, fonts, structure

TAGGER_CP = os.environ.get("BELVOID_TAGGER", "")


def read_scans(src, dst):
    cmd = [sys.executable, "-m", "ocrmypdf", "--skip-text", "--output-type", "pdf", "--optimize", "0",
           "--rotate-pages", "--jobs", os.environ.get("BELVOID_JOBS", "2"), "-q", src, dst]
    return subprocess.run(cmd, capture_output=True, text=True)


def tag(src, outdir):
    r = subprocess.run(["java", "-Xmx3g", "-cp", TAGGER_CP, "org.opendataloader.pdf.accessure.cli.Main",
                        "--format", "tagged-pdf,json", "--image-output", "off", "-o", outdir, src], capture_output=True, text=True, timeout=900)
    out = os.path.join(outdir, os.path.splitext(os.path.basename(src))[0] + "_tagged.pdf")
    if r.returncode or not os.path.exists(out):
        raise RuntimeError((r.stderr or r.stdout).strip().splitlines()[-1][:300])
    return out


def heading_texts(tagged):
    """Heading text from the tagger's own reading of the page, in the same order as its tags."""
    path, out = tagged.replace("_tagged.pdf", ".json"), []
    if not os.path.exists(path) or path == tagged:
        return out

    def go(n):
        if isinstance(n, dict):
            if n.get("type") == "heading":
                out.append({"page": n.get("page number"), "text": " ".join(str(n.get("content", "")).split())})
            for v in n.values():
                go(v)
        elif isinstance(n, list):
            for v in n:
                go(v)
    with open(path) as fh:
        go(json.load(fh))
    os.remove(path)
    return out


def outline(pdf, texts):
    els, rows, prev = structure.headings(pdf), [], None
    for i, e in enumerate(els):
        level = int(str(e.S)[2:] or 1)
        t = texts[i] if len(texts) == len(els) else {"page": None, "text": ""}
        rows.append({"n": i + 1, "level": level, **t,
                     "flag": structure.suspicious_heading(t["text"], prev, level) if t["text"] else None})
        prev = level
    return rows


def crop(src, fig, path):
    """Picture of one figure, for the review screen."""
    if not fig["page"] or not fig["bbox"]:
        return False
    with pikepdf.open(src) as p:
        pg = p.pages[fig["page"] - 1]
        if int(pg.obj.get("/Rotate", 0) or 0) % 360:
            return False
        l, b, _, t = (float(v) for v in (pg.get("/CropBox") or pg.mediabox))
    x0, y0, x1, y1 = fig["bbox"]
    k = 110 / 72
    q = lambda v: str(int(v * k))
    subprocess.run(["pdftoppm", "-r", "110", "-png", "-singlefile", "-f", str(fig["page"]), "-l", str(fig["page"]),
                    "-x", q(max(0, x0 - l)), "-y", q(max(0, t - y1)), "-W", q(max(4, x1 - x0) + 2), "-H",
                    q(max(4, y1 - y0) + 2), src, path[:-4]], capture_output=True)
    return os.path.exists(path)


def repair(src, outdir, answers=None, keep_good_tags=True):
    os.makedirs(outdir, exist_ok=True)
    name = os.path.splitext(os.path.basename(src))[0]
    before = check.inspect(src)
    log, notes, work = [], [], src
    if before["encrypted"]:
        # Security that forbids changes is the owner's decision. We never strip it.
        return {"file": name, "status": "locked", "before": before,
                "todo": ["The file is locked. Ask the owner for an unlocked copy."]}
    if before["scanned_pages"]:
        r = read_scans(src, os.path.join(outdir, name + ".pdf"))
        if r.returncode == 0:
            work = os.path.join(outdir, name + ".pdf")
            log.append(f"Read the text on {len(before['scanned_pages'])} scanned or near-empty pages")
        else:
            notes.append("Scanned pages could not be read: " + (r.stderr.strip().splitlines() or ["?"])[-1][:160])
    if before["tagged"] and keep_good_tags and before["headings"] and work == src:
        log.append("Kept the author's own tags")
        tagged = src
    else:
        tagged = tag(work, outdir)
        log.append("Added tags: headings, paragraphs, lists, tables and reading order")
    heads = heading_texts(tagged) if tagged != src else []
    answers = answers or {}
    final = os.path.join(outdir, name + "-accessible.pdf")
    text = check.page_texts(work)
    title = before["title"] or next((l.strip() for t in text for l in t.splitlines() if len(l.strip()) > 8), name)[:120]
    with pikepdf.open(tagged) as pdf:
        f = fonts.repair_fonts(pdf)
        structure.add_basics(pdf, title)
        structure.scope_headers(pdf)
        plan = outline(pdf, heads)
        if work != src:
            readable = {p for p in before["scanned_pages"] if len(text[p - 1].strip()) > 200}
            hidden = structure.hide_page_scans(pdf, readable)
            if hidden:
                log.append(f"Marked {hidden} full-page scans as background, because their text is now readable")
        if answers.get("pictures"):
            log.append(f"Applied {structure.apply_descriptions(pdf, answers['pictures'])} reviewed picture decisions")
        if answers.get("headings"):
            log.append(f"Applied {structure.apply_headings(pdf, answers['headings'])} reviewed heading decisions")
        if answers.get("promote"):
            log.append(f"Added {structure.promote(tagged, pdf, answers['promote'])} headings a reviewer found")
        structure.set_ua_marker(pdf, True)
        pdf.save(final)
    if any(f[k] for k in ("embedded", "widths", "cidset")):
        log.append("Repaired fonts without changing how pages look")
    after = check.inspect(final)
    todo = []
    if after["pictures_undescribed"]:
        todo.append(f"Describe {len(after['pictures_undescribed'])} pictures, or mark them as decoration")
    ok = set(answers.get("confirmed", []))   # headings, tables, scans, forms
    flags = [h for h in plan if h["flag"]]
    if "headings" not in ok:
        todo.append(f"Check the heading outline ({len(plan)} found" + (f", {len(flags)} look doubtful)" if flags else ")"))
    if after["tables"] and "tables" not in ok:
        todo.append(f"Check {after['tables']} tables read correctly")
    if after["tables_without_headers"] and "tables" not in ok:
        todo.append(f"Confirm the header row of {after['tables_without_headers']} tables")
    if before["scanned_pages"] and work != src and "scans" not in ok:
        todo.append(f"Proofread {len(before['scanned_pages'])} pages read from scans")
    if after["form_fields"] and "forms" not in ok:
        todo.append("Test the form fields with a keyboard and a screen reader")
    machine_ok = after["machine"] == {}
    if not machine_ok:
        todo.extend(after["machine_readable"] or ["The checker could not read this file"])
    if todo or notes:
        with pikepdf.open(final, allow_overwriting_input=True) as pdf:
            structure.set_ua_marker(pdf, False)
            pdf.save(final)
    review = []
    with pikepdf.open(final) as pdf:
        for g in structure.figures(pdf):
            if structure.is_placeholder(g["alt"]):
                png = os.path.join(outdir, f"{name}-picture-{g['id']}.png")
                review.append({"id": g["id"], "page": g["page"], "image": os.path.basename(png) if crop(final, g, png) else None})
    for tmp in {tagged, work} - {src}:
        os.remove(tmp)
    res = {"file": name, "status": "needs review" if todo or notes else "ready", "machine_checks_pass": machine_ok,
           "done": log, "notes": notes, "todo": todo, "outline": plan, "fonts": f, "review": review, "before": before, "after": after,
           "output": final}
    with open(os.path.join(outdir, name + ".json"), "w") as fh:
        json.dump(res, fh, indent=1, default=str)
    return res


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("src"), ap.add_argument("outdir"), ap.add_argument("--answers")
    a = ap.parse_args()
    r = repair(a.src, a.outdir, json.load(open(a.answers)) if a.answers else None)
    print(json.dumps({k: r.get(k) for k in ("file", "status", "machine_checks_pass", "done", "notes", "todo")}, indent=1))
