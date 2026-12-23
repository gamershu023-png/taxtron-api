# Belvoid Access (working name)

Finds and repairs PDFs on public websites so people who use screen readers can read them.
Not deployed and not linked from belvoid.com.

    export BELVOID_TAGGER=opendataloader-pdf-cli-2.6.0.jar:opendataloader-pdf-accessure-1.0.2.jar
    export BELVOID_VERAPDF='verapdf-lib/*'
    python -m engine.scan https://example.gov --out scan.json
    python -m engine.repair file.pdf out/                         # automatic pass, lists what a person must check
    python -m engine.repair file.pdf out/ --answers answers.json  # apply the review (see samples/sample-answers.json)
    python -m unittest discover tests

Needs Java 11+, poppler-utils, tesseract-ocr, fonts-liberation, and `pip install -r requirements.txt`.

* Tagger: `opendataloader-pdf-accessure` 1.0.2 (Maven Central, Apache 2.0) plus the jar inside `opendataloader-pdf` 2.6.0 (PyPI, Apache 2.0).
* Checker: `org.verapdf.apps:greenfield-apps` 1.28.2 and its dependencies (Maven Central, MPL 2.0 or GPL 3).

## Rules

* The tagger names pictures "image 1" and veraPDF accepts that. We treat it as missing, and never call an automatic run finished.
* The PDF/UA marker is written only when no item is open.
* Never remove a password or change a locked file. Never promise legal compliance.
* A named person must really do the review before `confirmed` is filled in.

## Known limits

Some headings are missed (reviewers use `promote`). Struck-out text in draft ordinances is read like normal text, so those need care.
Fonts outside the Helvetica, Arial, Times and Courier families are not replaced. Rotated pages get no picture crops for review.
