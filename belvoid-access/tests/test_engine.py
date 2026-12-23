"""python -m unittest discover tests   (needs BELVOID_TAGGER and BELVOID_VERAPDF, see README)"""
import json
import os
import subprocess
import sys
import tempfile
import unittest
import pikepdf

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path[:0] = [ROOT, os.path.join(ROOT, "samples")]
from engine import check, repair, scan, structure  # noqa: E402
import make_sample  # noqa: E402


class Rules(unittest.TestCase):
    def test_placeholder_descriptions_do_not_count(self):
        for bad in ("", "image 12", "Figure 3", "picture", "logo.png", "IMG_2041.jpg"):
            self.assertTrue(structure.is_placeholder(bad), bad)
        for good in ("Map of the flood zone", "City seal", "Bar chart: 41, 38, 34"):
            self.assertFalse(structure.is_placeholder(good), good)

    def test_doubtful_headings(self):
        self.assertTrue(structure.suspicious_heading("201K", None, 1))
        self.assertTrue(structure.suspicious_heading("Fees", 1, 3))
        self.assertIsNone(structure.suspicious_heading("Fees", 1, 2))

    def test_finds_documents(self):
        self.assertTrue(scan.is_doc("https://x.gov/a.PDF?x=1"))
        self.assertTrue(scan.is_doc("https://x.gov/DocumentCenter/View/12/Budget"))
        self.assertFalse(scan.is_doc("https://x.gov/pdf-help"))


class EndToEnd(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.d = tempfile.mkdtemp()
        cls.src = os.path.join(cls.d, "notice.pdf")
        make_sample.make(cls.src)
        cls.auto = repair.repair(cls.src, cls.d + "/auto")
        cls.done = repair.repair(cls.src, cls.d + "/done", json.load(open(ROOT + "/samples/sample-answers.json")))

    def test_automatic_run_never_claims_to_be_finished(self):
        self.assertEqual(self.auto["status"], "needs review")
        with pikepdf.open(self.auto["output"]) as p, p.open_metadata() as m:
            self.assertNotIn("pdfuaid:part", m)

    def test_reviewed_file_passes(self):
        self.assertEqual(self.done["todo"], [])
        self.assertEqual(self.done["status"], "ready")
        self.assertEqual(check.verapdf(self.done["output"]), {})

    def test_scan_is_readable_and_hidden_as_backdrop(self):
        self.assertIn("three minutes", check.page_texts(self.done["output"])[1])
        with pikepdf.open(self.done["output"]) as p:
            self.assertEqual([f["page"] for f in structure.figures(p)], [1])

    def test_words_survive(self):
        squash = lambda t: "".join(t.split())
        self.assertEqual(squash(check.page_texts(self.src)[0]), squash(check.page_texts(self.done["output"])[0]))

    def test_locked_file_is_left_alone(self):
        lock = os.path.join(self.d, "locked.pdf")
        with pikepdf.open(self.src) as p:
            p.save(lock, encryption=pikepdf.Encryption(owner="x", user="", allow=pikepdf.Permissions(modify_other=False)))
        self.assertEqual(repair.repair(lock, self.d + "/l")["status"], "locked")


if __name__ == "__main__":
    unittest.main()
