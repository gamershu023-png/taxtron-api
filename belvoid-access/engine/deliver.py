"""Pack finished files for a customer: repaired PDFs plus one plain report.

    python -m engine.deliver "Town of Example" job.zip out/a.json out/b.json
Refuses any file that still has open items or has no named reviewer.
"""
import argparse
import hashlib
import html
import json
import os
import time
import zipfile
from . import check


def deliver(client, out, results):
    rows, files, seen = [], [], set()
    for path in results:
        r = json.load(open(path))
        if r["status"] != "ready" or not r.get("reviewed_by"):
            raise SystemExit(f"{r['file']}: not finished. Open items: {r.get('todo') or ['a named reviewer']}")
        pdf = os.path.join(os.path.dirname(os.path.abspath(path)), r["file"] + "-accessible.pdf")
        name = r["file"] + ".pdf"
        if name in seen:
            raise SystemExit(f"Two files are called {name}")
        if check.verapdf(pdf) != {}:                       # the file on disk, not the saved result
            raise SystemExit(f"{r['file']}: the automatic check does not pass any more")
        seen.add(name)
        files.append((pdf, name))
        e, b, a = html.escape, r["before"], r["after"]
        found = "Could not be read by the checker" if b["machine"] is None else str(sum(v["count"] for v in b["machine"].values()))
        rows.append(f"""<h2>{e(name)}</h2><table><thead><tr><th scope="col">Check</th><th scope="col">Before</th><th scope="col">After</th></tr></thead><tbody>
<tr><th scope="row">Problems found by veraPDF</th><td>{found}</td><td>0</td></tr>
<tr><th scope="row">Headings</th><td>{b['headings']}</td><td>{a['headings']}</td></tr>
<tr><th scope="row">Pages with no readable text</th><td>{len(b['scanned_pages'])}</td><td>{len(a['scanned_pages'])}</td></tr>
<tr><th scope="row">Pictures without a description</th><td>{len(b['pictures_undescribed']) if b['tagged'] else 'Not tagged'}</td><td>{len(a['pictures_undescribed'])}</td></tr></tbody></table>
<p>{a['pages']} pages. Work done:</p><ul>{''.join(f'<li>{e(d)}</li>' for d in r['done'])}</ul>
<p>Reviewed by {e(r['reviewed_by'])}. File fingerprint (SHA-256): <code>{hashlib.sha256(open(pdf, 'rb').read()).hexdigest()}</code></p>""")
    page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PDF repair report for {html.escape(client)}</title>
<style>body{{font:16px/1.5 system-ui,sans-serif;color:#18212c;max-width:800px;margin:32px auto;padding:0 20px}}table{{border-collapse:collapse;width:100%}}th,td{{text-align:left;padding:8px;border-bottom:1px solid #cfd6de}}h2{{margin-top:36px;overflow-wrap:anywhere}}code{{overflow-wrap:anywhere;font-size:13px}}</style></head><body>
<h1>PDF repair report for {html.escape(client)}</h1><p>{time.strftime('%Y-%m-%d')}. {len(files)} files, {sum(json.load(open(p))['after']['pages'] for p in results)} pages.</p>
<p>Every file passes the automatic PDF/UA-1 check in veraPDF and was reviewed by the person named below. This is a record of work, not legal advice or a promise of legal compliance.</p>{''.join(rows)}</body></html>"""
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for src, name in files:
            z.write(src, name)
        z.writestr("report.html", page)
    return out


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("client"), ap.add_argument("out"), ap.add_argument("results", nargs="+")
    a = ap.parse_args()
    print(deliver(a.client, a.out, a.results))
