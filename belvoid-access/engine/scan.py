"""Free website scan: find a public site's PDFs and say which ones a screen reader cannot use.

    python -m engine.scan https://example.gov --out report.json [--pages 60 --files 40]

Polite by design: follows robots.txt, one request at a time with a pause, small limits, reads public pages only.
"""
import argparse
import json
import re
import time
import urllib.error
import urllib.parse as up
import urllib.request
import urllib.robotparser
from html.parser import HTMLParser
import io
import pikepdf

AGENT = "BelvoidAccessScan/0.1 (public PDF accessibility check)"
MAX_BYTES = 40_000_000


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.out, self.href, self.text = [], None, ""

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.href, self.text = dict(attrs).get("href"), ""

    def handle_data(self, data):
        if self.href:
            self.text += data

    def handle_endtag(self, tag):
        if tag == "a" and self.href:
            self.out.append((self.href, " ".join(self.text.split())[:120]))
            self.href = None


def get(url, limit=3_000_000):
    req = urllib.request.Request(url, headers={"User-Agent": AGENT})
    with urllib.request.urlopen(req, timeout=30) as r:
        body = r.read(limit + 1)
        return r.geturl(), r.headers.get_content_type(), (body if len(body) <= limit else None)


def is_doc(url):
    p = up.urlsplit(url).path.lower()
    return p.endswith(".pdf") or bool(re.search(r"/documentcenter/view/\d+|/showpublisheddocument/\d+", p))


def look(data):
    """Quick reading of one PDF. No repair, no outside services."""
    with pikepdf.open(io.BytesIO(data)) as pdf:
        n, image_only = len(pdf.pages), 0
        for page in pdf.pages:
            res = page.get("/Resources", {})
            if "/Font" not in res or not len(res.Font):
                forms = [x for x in res.get("/XObject", {}).values() if x.get("/Subtype") == "/Form"]
                if not any("/Font" in f.get("/Resources", {}) for f in forms) and "/XObject" in res:
                    image_only += 1
        with pdf.open_metadata() as m:
            title = str(m.get("dc:title", "") or "") or str(pdf.docinfo.get("/Title", ""))
        mark = pdf.Root.get("/MarkInfo", {})
        tagged = "/StructTreeRoot" in pdf.Root and bool(mark.get("/Marked", False))
        r = {"pages": n, "tagged": tagged, "image_only_pages": image_only, "title": title.strip() or None,
             "language": str(pdf.Root.get("/Lang", "")) or None,
             "form": "/AcroForm" in pdf.Root and len(pdf.Root.AcroForm.get("/Fields", [])) > 0}
    p = []
    if image_only:
        p.append(f"{image_only} of {n} pages are pictures of text, which a screen reader cannot read")
    if not tagged:
        p.append("No tags, so headings, lists, tables and reading order are missing")
    if not r["title"]:
        p.append("No document title")
    if not r["language"]:
        p.append("Language not set")
    r["problems"] = p
    r["severity"] = "blocked" if image_only * 2 >= n else "hard to use" if not tagged else "small fixes" if p else "no basic problems found"
    # People must be able to use these today, so they come first in any plan.
    r["priority"] = 0 if r["form"] else 1
    return r


def scan(start, max_pages=60, max_files=40, pause=1.0, log=lambda *_: None):
    start = start if "://" in start else "https://" + start
    host = up.urlsplit(start).netloc.lower().removeprefix("www.")
    rp = urllib.robotparser.RobotFileParser()
    try:
        rp.parse(get(up.urljoin(start, "/robots.txt"))[2].decode("utf8", "ignore").splitlines())
    except Exception:
        rp.parse([])
    queue, seen, docs, errors = [start], {start}, {}, 0
    pages = 0
    while queue and pages < max_pages:
        url = queue.pop(0)
        if not rp.can_fetch(AGENT, url):
            continue
        time.sleep(pause)
        try:
            final, kind, body = get(url)
        except (urllib.error.URLError, OSError, ValueError):
            errors += 1
            continue
        if kind != "text/html" or body is None:
            continue
        pages += 1
        parser = Links()
        parser.feed(body.decode("utf8", "ignore"))
        for href, text in parser.out:
            try:
                u = up.urldefrag(up.urljoin(final, href.strip()))[0]
                s = up.urlsplit(u)
            except ValueError:
                continue
            if s.scheme not in ("http", "https"):
                continue
            if is_doc(u):
                docs.setdefault(u, {"url": u, "link_text": text, "found_on": final})
            elif s.netloc.lower().removeprefix("www.") == host and u not in seen and len(seen) < 2000 \
                    and not re.search(r"\.(jpe?g|png|gif|docx?|xlsx?|pptx?|zip|mp4|ics)$", s.path, re.I):
                seen.add(u)
                queue.append(u)
        log(f"{pages} pages read, {len(docs)} PDFs found")
    results = []
    robots = {}
    for d in list(docs.values())[:max_files]:
        base = up.urljoin(d["url"], "/robots.txt")
        if base not in robots:
            r = urllib.robotparser.RobotFileParser()
            try:
                r.parse(get(base)[2].decode("utf8", "ignore").splitlines())
            except Exception:
                r.parse([])
            robots[base] = r
        if not robots[base].can_fetch(AGENT, d["url"]):
            results.append({**d, "error": "robots.txt asks not to read it"})
            continue
        time.sleep(pause)
        try:
            body = get(d["url"], MAX_BYTES)[2]
            results.append({**d, **look(body)} if body else {**d, "error": "larger than 40 MB"})
        except pikepdf.PasswordError:
            results.append({**d, "error": "needs a password"})
        except Exception as e:
            results.append({**d, "error": type(e).__name__})
        log(f"{len(results)} PDFs checked")
    good = [r for r in results if "severity" in r]
    order = {"blocked": 0, "hard to use": 1, "small fixes": 2, "no basic problems found": 3}
    results.sort(key=lambda r: (order.get(r.get("severity"), 9), r.get("priority", 9), -r.get("pages", 0)))
    return {"site": start, "date": time.strftime("%Y-%m-%d"), "web_pages_read": pages, "more_pages_left": bool(queue),
            "pdfs_found": len(docs), "pdfs_checked": len(good), "pages_in_checked_pdfs": sum(r["pages"] for r in good),
            "untagged": sum(not r["tagged"] for r in good), "with_image_only_pages": sum(r["image_only_pages"] > 0 for r in good),
            "image_only_pages": sum(r["image_only_pages"] for r in good), "errors": errors, "files": results}


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("site"), ap.add_argument("--out", default="scan.json")
    ap.add_argument("--pages", type=int, default=60), ap.add_argument("--files", type=int, default=40)
    ap.add_argument("--pause", type=float, default=1.0)
    a = ap.parse_args()
    r = scan(a.site, a.pages, a.files, a.pause, lambda *m: print(*m, flush=True))
    json.dump(r, open(a.out, "w"), indent=1)
    print({k: v for k, v in r.items() if k != "files"})
