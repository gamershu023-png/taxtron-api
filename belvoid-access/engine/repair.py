"""Repair one PDF: read scans, tag, fix fonts and basics, then list what a person must still confirm.

    python -m engine.repair input.pdf outdir [--answers answers.json]
"""
import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import pikepdf
from PIL import Image
from . import check, damage, fonts, headings, structure

TAGGER_CP = os.environ.get("BELVOID_TAGGER", "")


def workspace(src, outdir):
    """Slow steps are kept per input file, so applying a reviewer's answers reuses the exact tags they saw."""
    with open(src, "rb") as fh:
        key = hashlib.sha256(fh.read() + TAGGER_CP.encode() + b"2").hexdigest()[:20]
    path = os.path.join(outdir, ".work", key)
    os.makedirs(path, exist_ok=True)
    return path


def read_scans(src, dst, pages):
    """Reads the words on picture pages, also when a little real text sits beside the picture. Returns an error message, or None when dst is ready."""
    if os.path.exists(dst):
        return None
    cmd = [sys.executable, "-m", "ocrmypdf", "--redo-ocr", "--pages", ",".join(map(str, pages)), "--output-type", "pdf", "--optimize", "0",
           "--rotate-pages", "--jobs", os.environ.get("BELVOID_JOBS", str(os.cpu_count() or 2)), "-q", src, dst + ".part"]
    r = subprocess.run(cmd, capture_output=True, text=True, env={**os.environ, "OMP_THREAD_LIMIT": "1"})
    if r.returncode:
        return (r.stderr.strip().splitlines() or ["?"])[-1][:160]
    os.replace(dst + ".part", dst)
    return None


def tag(src, outdir):
    stem = os.path.splitext(os.path.basename(src))[0]
    out = os.path.join(outdir, stem + "_tagged.pdf")
    if os.path.exists(out):
        return out
    with tempfile.TemporaryDirectory(dir=outdir) as tmp:
        r = subprocess.run(["java", "-Xmx3g", "-cp", TAGGER_CP, "org.opendataloader.pdf.accessure.cli.Main",
                            "--format", "tagged-pdf,json", "--image-output", "off", "-o", tmp, src],
                           capture_output=True, text=True, timeout=900)
        made = os.path.join(tmp, stem + "_tagged.pdf")
        if r.returncode or not os.path.exists(made):
            raise RuntimeError(((r.stderr or r.stdout).strip().splitlines() or ["The tagger gave no output"])[-1][:300])
        if os.path.exists(os.path.join(tmp, stem + ".json")):
            shutil.move(os.path.join(tmp, stem + ".json"), os.path.join(outdir, stem + ".json"))
        shutil.move(made, out)      # last, because its presence means the step is complete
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
    return out


def respace(words, page):
    """The tagger can lose spaces on scanned pages. Take them back from the page text, where the letters are the same."""
    letters = "".join(words.split())
    m = re.search(r"\s*".join(map(re.escape, letters)), page) if 2 < len(letters) < 200 else None
    return " ".join(m.group().split()) if m else words


def outline(pdf, texts):
    els, rows, prev = structure.headings(pdf), [], None
    for i, e in enumerate(els):
        level = int(str(e.S)[2:] or 1)
        t = texts[i] if len(texts) == len(els) else {"page": None, "text": ""}
        rows.append({"n": i + 1, "level": level, **t,
                     "flag": structure.suspicious_heading(t["text"], prev, level) if t["text"] else None})
        prev = level
    return rows


def crops(src, figs, outdir, name):
    """Pictures for the review screen. Each page is drawn once, however many pictures it has."""
    pages, made = {}, {}
    for g in figs:
        if g["page"] and g["bbox"]:
            pages.setdefault(g["page"], []).append(g)
    with pikepdf.open(src) as p, tempfile.TemporaryDirectory() as tmp:
        for n, group in pages.items():
            pg = p.pages[n - 1]
            if int(pg.obj.get("/Rotate", 0) or 0) % 360:
                continue
            l, _, _, t = (float(v) for v in (pg.get("/CropBox") or pg.mediabox))
            subprocess.run(["pdftoppm", "-cropbox", "-r", "110", "-singlefile", "-f", str(n), "-l", str(n), src, tmp + "/page"], capture_output=True)
            if not os.path.exists(tmp + "/page.ppm"):
                continue
            k = 110 / 72
            with Image.open(tmp + "/page.ppm") as im:
                for g in group:
                    x0, y0, x1, y1 = g["bbox"]
                    a, b = max(0, int((x0 - l) * k)), max(0, int((t - y1) * k))
                    c, d = min(im.width, max(a + 6, int((x1 - l) * k) + 2)), min(im.height, max(b + 6, int((t - y0) * k) + 2))
                    if a < c and b < d:
                        made[g["id"]] = f"{name}-picture-{g['id']}.png"
                        im.crop((a, b, c, d)).save(os.path.join(outdir, made[g["id"]]))
            os.remove(tmp + "/page.ppm")
    return made


def repair(src, outdir, answers=None, keep_good_tags=True):
    os.makedirs(outdir, exist_ok=True)
    name = os.path.splitext(os.path.basename(src))[0]
    before = check.inspect(src)
    log, notes, work = [], [], src
    if before["encrypted"]:
        # Security that forbids changes is the owner's decision. We never strip it.
        return {"file": name, "status": "locked", "before": before,
                "todo": ["The file is locked. Ask the owner for an unlocked copy."]}
    space = workspace(src, outdir)
    clean = os.path.join(space, "clean", name + ".pdf")
    os.makedirs(os.path.dirname(clean), exist_ok=True)
    damaged = damage.rescue(src, clean)
    if damaged:
        work = clean
        log.append(f"Cleaned {damaged} damaged pieces of the file, keeping everything that could still be read")
    read = False
    if before["scanned_pages"]:
        failed = read_scans(work, os.path.join(space, name + ".pdf"), before["scanned_pages"])
        if not failed:
            work, read = os.path.join(space, name + ".pdf"), True
            log.append(f"Read the text on {len(before['scanned_pages'])} pages that were only a picture")
        else:
            notes.append("Scanned pages could not be read: " + failed)
    loose = ((before["machine"] or {}).get("7.1-3") or {}).get("count", 0)   # content the author left untagged
    if before["tagged"] and keep_good_tags and before["headings"] and not read and loose <= 20:
        log.append("Kept the author's own tags")
        tagged = work
    else:
        tagged = tag(work, space)
        log.append("Added tags: headings, paragraphs, lists, tables and reading order")
    heads = heading_texts(tagged) if tagged != work else []
    answers = answers or {}
    final = os.path.join(outdir, name + "-accessible.pdf")
    text = check.page_texts(work)
    for h in heads:
        if h["page"]:
            h["text"] = respace(h["text"], text[h["page"] - 1])
    title = before["title"] or next((l.strip() for t in text for l in t.splitlines() if len(l.strip()) > 8), name)[:120]
    with pikepdf.open(tagged) as pdf:
        f = fonts.repair_fonts(pdf)
        if answers.get("letters"):
            log.append(f"Gave {fonts.give_letters(pdf, answers['letters'])} unreadable letters their meaning, as read by a reviewer")
        shown = structure.show_filled_answers(pdf)
        if shown:
            log.append(f"Made the typed answers in {shown} filled-in forms readable")
        padded = structure.fill_short_rows(pdf)
        if padded:
            log.append(f"Added missing empty cells in {len(padded)} tables")
        structure.add_basics(pdf, title)
        structure.scope_headers(pdf)
        plan = outline(pdf, heads)
        if read:
            readable = {p for p in before["scanned_pages"] if len(text[p - 1].strip()) > 200}
            hidden = structure.hide_page_scans(pdf, readable)
            if hidden:
                log.append(f"Marked {hidden} full-page scans as background, because their text is now readable")
        joined = structure.merge_slices(pdf)
        if joined:
            log.append(f"Joined pictures that were cut into strips ({joined} extra pieces)")
        if answers.get("pictures"):
            log.append(f"Applied {structure.apply_descriptions(pdf, answers['pictures'])} reviewed picture decisions")
        if answers.get("headings"):
            log.append(f"Applied {structure.apply_headings(pdf, answers['headings'])} reviewed heading decisions")
        if answers.get("promote"):
            placed = structure.promote(tagged, pdf, answers["promote"])
            log.append(f"Added {placed} headings a reviewer found")
            if placed < len(answers["promote"]):
                notes.append(f"{len(answers['promote']) - placed} of the added headings were not found on their page. Copy the words exactly as they appear")
        moved = structure.close_level_gaps(pdf) if answers.get("headings") or answers.get("promote") else 0
        if moved:
            log.append(f"Moved {moved} headings up so that no level is skipped")
        structure.set_ua_marker(pdf, True)
        pdf.save(final)
    if any(f[k] for k in ("widths", "cidset", "unicode", "encoding")):
        log.append("Repaired fonts without changing how pages look")
    if f["embedded"]:
        log.append(f"Added {f['embedded']} matching open fonts, because the file named fonts it did not include")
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
    if padded and "tables" not in ok:
        todo.append("Compare the columns of table " + ", ".join(map(str, padded)) + " with the page, because some rows had missing cells")
    if after["tables_without_headers"] and "tables" not in ok:
        todo.append(f"Confirm the header row of {after['tables_without_headers']} tables")
    if before["scanned_pages"] and read and "scans" not in ok:
        todo.append(f"Proofread {len(before['scanned_pages'])} pages read from scans")
    if after["form_fields"] and "forms" not in ok:
        todo.append("Test the form fields with a keyboard and a screen reader")
    with pikepdf.open(final) as pdf:
        letters = fonts.lost_letters(pdf)
    if letters:
        todo.append("Say which letter each box stands for: " + "; ".join(f"page {x['page']}, {x['words'][0][:40]}" for x in letters[:12]))
    machine_ok = after["machine"] == {}
    if not machine_ok:
        todo.extend(after["machine_readable"] or ["The checker could not read this file"])
        if "7.21.8-1" in (after["machine"] or {}):
            with pikepdf.open(final) as pdf:
                lost = fonts.broken_letters(pdf)
            if lost:
                todo.append(f"Ask the owner for a corrected file: {len(lost)} letters show as empty boxes in the original, on page "
                            + ", ".join(map(str, sorted(set(lost)))))
    if todo or notes:
        with pikepdf.open(final, allow_overwriting_input=True) as pdf:
            structure.set_ua_marker(pdf, False)
            pdf.save(final)
    suggested = [] if "headings" in ok else headings.suggest(final)
    headings.better_levels(plan, suggested)
    if suggested:
        todo.insert(0, f"Accept or reject {len(suggested)} headings that look missed")
    with pikepdf.open(final) as pdf:
        drawings = [n for n, p in enumerate(pdf.pages, 1) if max(float(p.mediabox[2]) - float(p.mediabox[0]), float(p.mediabox[3]) - float(p.mediabox[1])) > 1300]
        open_figs = [{k: g[k] for k in ("id", "page", "bbox")} for g in structure.figures(pdf) if structure.is_placeholder(g["alt"])]
    images = crops(final, open_figs, outdir, name)
    review = [{"id": g["id"], "page": g["page"], "image": images.get(g["id"])} for g in open_figs]
    res = {"file": name, "status": "needs review" if todo or notes else "ready", "machine_checks_pass": machine_ok,
           "done": log, "notes": notes, "todo": todo, "outline": plan, "suggested_headings": suggested, "lost_letters": letters, "tables": structure.tables(final),
           "reviewed_by": answers.get("reviewer"),  "fonts": f, "review": review, "before": before, "after": after,
           "output": final,
           "drawings": drawings}      # sheets over 18 inches (plans, maps): slow by hand, so quote them separately
    with open(os.path.join(outdir, name + ".json"), "w") as fh:
        json.dump(res, fh, indent=1, default=str)
    return res


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("src"), ap.add_argument("outdir"), ap.add_argument("--answers")
    a = ap.parse_args()
    r = repair(a.src, a.outdir, json.load(open(a.answers)) if a.answers else None)
    print(json.dumps({k: r.get(k) for k in ("file", "status", "machine_checks_pass", "done", "notes", "todo", "drawings")}, indent=1))
