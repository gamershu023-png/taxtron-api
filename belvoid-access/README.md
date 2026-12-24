# Belvoid Access (working name)

Finds and repairs PDFs on public websites so people who use screen readers can read them.
Not deployed and not linked from belvoid.com.

    export BELVOID_TAGGER=opendataloader-pdf-cli-2.6.0.jar:opendataloader-pdf-accessure-1.0.2.jar
    export BELVOID_VERAPDF='verapdf-lib/*'
    python -m engine.scan https://example.gov --out scan.json
    python -m engine.repair file.pdf out/                         # automatic pass, lists what a person must check
    python -m engine.repair file.pdf out/ --answers answers.json  # apply the review (see samples/sample-answers.json)
    python -m engine.review out/file.json [--draft draft.json]    # makes out/file-review.html; open it, check, press Save my answers
    python -m engine.deliver "Client name" job.zip out/*.json     # fixed files plus a before and after report; refuses unfinished files
    python -m unittest discover tests

Needs Java 11+, poppler-utils, tesseract-ocr, fonts-liberation, fonts-crosextra-carlito, fonts-crosextra-caladea, fonts-urw-base35, and `pip install -r requirements.txt`.

* Tagger: `opendataloader-pdf-accessure` 1.0.2 (Maven Central, Apache 2.0) plus the jar inside `opendataloader-pdf` 2.6.0 (PyPI, Apache 2.0).
* Checker: `org.verapdf.apps:greenfield-apps` 1.28.2 and its dependencies (Maven Central, MPL 2.0 or GPL 3).

## Rules

* The tagger names pictures "image 1" and veraPDF accepts that. We treat it as missing, and never call an automatic run finished.
* The PDF/UA marker is written only when no item is open.
* Never remove a password or change a locked file. Never promise legal compliance.
* A named person must really do the review before `confirmed` is filled in.

## How it works

* Slow steps (reading scans, tagging) are kept in `out/.work`, so applying answers takes seconds and uses the same tags the reviewer saw. Delete the folder when a job ends: it holds the customer's text.
* Missing fonts are replaced by open ones with the same letter widths: Liberation, Carlito (Calibri), Caladea (Cambria), Gelasio (Georgia, see `engine/georgia.py`).
* Scanned pages are pages with almost no words that are mostly picture (same rule as the website checker) or drawn shapes. Blank and title pages do not count, so they are not charged as scans.
* Cut-off streams are stored again with what can still be read (`engine/damage.py`).
* `lost_letters` lists letters that look right but have no meaning in the file. The reviewer types them; they go in the answers as `"letters": {"Font+Name:15": "N"}`.
* `drawings` in the result lists sheets over 18 inches, such as site plans. Quote those separately.

## Known limits

* Struck-out text in draft ordinances is read like normal text, and line-numbered drafts need more heading work by hand.
* Letters the author's program lost (empty boxes) need a corrected file from the owner. A font that has no meanings for any letter needs every letter typed by the reviewer.
* Damage other than cut-off streams may keep errors. Rotated pages get no picture crops for review.
