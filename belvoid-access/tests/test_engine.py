"""python -m unittest discover tests   (needs BELVOID_TAGGER and BELVOID_VERAPDF, see README)"""
import json
import os
import subprocess
import sys
import tempfile
import unittest
import zipfile
import pikepdf
from reportlab.pdfgen import canvas

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path[:0] = [ROOT, os.path.join(ROOT, "samples")]
from engine import check, damage, deliver, fonts, headings, repair, review, scan, structure  # noqa: E402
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

    def test_numbers_set_the_level(self):
        for t, n in (("9. Reports", 0), ("9.A Water", 1), ("IV. Consent", 0), ("2.1 Fees", 1), ("2026 Budget", None), ("Fees", None)):
            self.assertEqual(headings.number_level(t), n, t)
        plan = [{"level": 1, "text": t} for t in ("I. Open", "II. Consent", "III. Close", "4. Minutes")]
        headings.better_levels(plan, [])
        self.assertEqual([h.get("better") for h in plan], [2, 2, 2, 3])

    def test_heading_levels_never_jump(self):
        for given, want in (([2, 2, 3], [1, 1, 2]), ([1, 3, 3, 2], [1, 2, 2, 2]), ([2, 1, 2], [1, 1, 2]), ([1, 2, 3], [1, 2, 3])):
            pdf = pikepdf.new()
            pdf.Root.StructTreeRoot = pikepdf.Dictionary(K=pikepdf.Array([pdf.make_indirect(pikepdf.Dictionary(S=pikepdf.Name(f"/H{n}"))) for n in given]))
            structure.close_level_gaps(pdf)
            self.assertEqual([int(str(e.S)[2:]) for e in structure.headings(pdf)], want)

    def test_finds_documents(self):
        self.assertTrue(scan.is_doc("https://x.gov/a.PDF?x=1"))
        self.assertTrue(scan.is_doc("https://x.gov/DocumentCenter/View/12/Budget"))
        self.assertFalse(scan.is_doc("https://x.gov/pdf-help"))


class Damage(unittest.TestCase):
    def test_only_pages_without_words_count_as_scans(self):
        from PIL import Image
        d = tempfile.mkdtemp()
        Image.new("RGB", (300, 400), (90, 90, 90)).save(d + "/scan.png")
        c = canvas.Canvas(d + "/mix.pdf", pagesize=(612, 792))
        c.drawString(72, 700, "This page has plenty of real words that a screen reader can already say."), c.showPage()
        c.showPage()                                                     # blank
        c.drawString(200, 400, "APPENDIX B"), c.showPage()                # title page
        c.drawImage(d + "/scan.png", 0, 0, 612, 792), c.showPage()        # scan
        c.drawString(72, 760, "Table 2"), c.drawImage(d + "/scan.png", 60, 60, 480, 660), c.showPage()   # table pasted as a picture
        c.save()
        self.assertEqual(check.inspect(d + "/mix.pdf", use_verapdf=False)["scanned_pages"], [4, 5])

    def test_cut_off_stream_is_rescued(self):
        import zlib
        d = tempfile.mkdtemp()
        with pikepdf.new() as pdf:
            pdf.add_blank_page(page_size=(200, 200))
            raw = zlib.compress(os.urandom(5000))
            pdf.Root.Extra = pdf.make_indirect(pikepdf.Stream(pdf, raw[:-3], Filter=pikepdf.Name.FlateDecode))
            pdf.save(d + "/cut.pdf", compress_streams=False, stream_decode_level=pikepdf.StreamDecodeLevel.none)
        self.assertEqual(damage.rescue(d + "/cut.pdf", d + "/ok.pdf"), 1)
        self.assertEqual(damage.rescue(d + "/ok.pdf", d + "/again.pdf"), 0)
        self.assertFalse(os.path.exists(d + "/again.pdf"))

    def test_short_rows_get_empty_cells(self):
        pdf, D, N, A = pikepdf.new(), pikepdf.Dictionary, pikepdf.Name, pikepdf.Array
        row = lambda n: pdf.make_indirect(D(S=N.TR, K=A([pdf.make_indirect(D(S=N.TD)) for _ in range(n)])))
        table = pdf.make_indirect(D(S=N.Table, K=A([row(3), row(1), row(3)])))
        pdf.Root.StructTreeRoot = D(K=A([table]))
        self.assertEqual(structure.fill_short_rows(pdf), [1])
        self.assertEqual([len(r.K) for r in table.K], [3, 3, 3])
        self.assertEqual(structure.fill_short_rows(pdf), [])

    def test_a_reviewer_can_name_a_lost_letter(self):
        pdf, D, N = pikepdf.new(), pikepdf.Dictionary, pikepdf.Name
        page = pdf.add_blank_page(page_size=(200, 200))
        font = pdf.make_indirect(D(Type=N.Font, Subtype=N.TrueType, BaseFont=N("/AAAAAA+Test"), ToUnicode=fonts._to_unicode(pdf, {1: "A", 2: "T"}, 1),
                                   Encoding=D(Differences=pikepdf.Array([1, N.A, N.T, N.glyph1197]))))
        page.obj.Resources = D(Font=D(F1=font))
        page.obj.Contents = pdf.make_stream(b"BT /F1 12 Tf <03010203> Tj ET")
        self.assertEqual([(x["code"], x["words"]) for x in fonts.lost_letters(pdf)], [(3, ["\u25a1AT\u25a1"])])
        self.assertEqual(fonts.give_letters(pdf, {"AAAAAA+Test:3": "N"}), 1)
        self.assertEqual(fonts.lost_letters(pdf), [])


class Siblings(unittest.TestCase):
    def test_letters_are_learned_from_another_subset_of_the_same_font(self):
        import io
        from fontTools.ttLib import TTFont
        pdf, D, N, A = pikepdf.new(), pikepdf.Dictionary, pikepdf.Name, pikepdf.Array
        path = fonts.FONT_DIR + "/LiberationSans-Regular.ttf"
        tt = TTFont(path)
        order, cmap = tt.getGlyphOrder(), tt.getBestCmap()
        width = lambda ch: round(tt["hmtx"][cmap[ord(ch)]][0] * 1000 / tt["head"].unitsPerEm)
        with open(path, "rb") as f:
            simple = pdf.make_stream(f.read())
        del tt["cmap"]                                          # this copy no longer says what its glyphs mean
        buf = io.BytesIO()
        tt.save(buf)
        pdf.Root.F1 = pdf.make_indirect(D(Type=N.Font, Subtype=N.TrueType, BaseFont=N("/AAAAAA+Sans"), Encoding=N.WinAnsiEncoding, FirstChar=32,
                                          Widths=A([width(chr(c)) for c in range(32, 127)]), FontDescriptor=D(FontFile2=simple)))
        cids = [order.index(cmap[ord(ch)]) for ch in "Fee 2"]
        desc = pdf.make_indirect(D(Type=N.Font, Subtype=N.CIDFontType2, BaseFont=N("/BBBBBB+Sans"), CIDToGIDMap=N.Identity, FontDescriptor=D(FontFile2=pdf.make_stream(buf.getvalue())),
                                   W=A([x for c, ch in zip(cids, "Fee 2") for x in (c, A([width(ch)]))])))
        pdf.Root.F2 = pdf.make_indirect(D(Type=N.Font, Subtype=N.Type0, BaseFont=N("/BBBBBB+Sans"), Encoding=N("/Identity-H"), DescendantFonts=A([desc])))
        fonts.repair_fonts(pdf)
        known = fonts._known_wide(pdf.Root.F2)
        self.assertEqual("".join(known[c] for c in cids), "Fee 2")


class Agenda(unittest.TestCase):
    """Council agendas put their headings inside numbered lists, where the tagger does not look."""
    ITEMS = ("CALL TO ORDER", "APPROVAL OF MINUTES", "PUBLIC COMMENT", "WATER RATES", "ADJOURNMENT")

    def test_agenda_items_become_headings(self):
        d = tempfile.mkdtemp()
        c = canvas.Canvas(d + "/agenda.pdf", pagesize=(612, 792))
        c.setFont("Helvetica-Bold", 18), c.drawString(72, 720, "Board Meeting Agenda")
        y = 670
        for n, t in enumerate(self.ITEMS, 1):
            c.setFont("Helvetica-Bold", 11), c.drawString(72, y, f"{n}."), c.drawString(96, y, t)
            c.setFont("Helvetica", 11), c.drawString(96, y - 18, "The board will hear from staff and from anyone in the room who wants to speak.")
            y -= 60
        c.save()
        r = repair.repair(d + "/agenda.pdf", d + "/out")
        self.assertTrue(set(self.ITEMS) <= {w for h in r["outline"] + r["suggested_headings"] for w in self.ITEMS if w in h["text"]})
        answers = {"reviewer": "Test", "confirmed": ["headings", "tables"], "promote": r["suggested_headings"] + [{"page": 1, "text": "not on the page", "role": "H2"}]}
        r2 = repair.repair(d + "/agenda.pdf", d + "/out", answers)
        self.assertTrue(r2["machine_checks_pass"])
        self.assertEqual(r2["after"]["headings"], r["after"]["headings"] + len(r["suggested_headings"]))
        self.assertEqual(r2["status"], "needs review")        # one heading could not be placed, and we say so
        self.assertIn("1 of the added headings", r2["notes"][0])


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

    def test_missed_headings_are_suggested(self):
        got = {h["text"] for h in self.auto["suggested_headings"]}
        self.assertLessEqual({"Proposed monthly rates", "Water use is falling"}, got)
        self.assertNotIn("Home", got)

    def test_table_column_names_are_listed(self):
        self.assertEqual(self.auto["tables"][0]["first_row"], ["Customer type", "Rate now", "Proposed rate"])

    def test_review_page_cannot_be_broken_by_file_text(self):
        path = self.d + "/auto/notice.json"
        r = json.load(open(path))
        r["outline"][0]["text"] = "</script><script>alert(1)</script>"
        json.dump(r, open(path, "w"))
        self.assertNotIn("alert(1)</script>", open(review.build(path)).read())

    def test_only_finished_files_are_delivered(self):
        with self.assertRaises(SystemExit):
            deliver.deliver("Example", self.d + "/x.zip", [self.d + "/auto/notice.json"])
        with zipfile.ZipFile(deliver.deliver("Example", self.d + "/y.zip", [self.d + "/done/notice.json"])) as z:
            self.assertEqual(sorted(z.namelist()), ["notice.pdf", "report.html"])

    def test_locked_file_is_left_alone(self):
        lock = os.path.join(self.d, "locked.pdf")
        with pikepdf.open(self.src) as p:
            p.save(lock, encryption=pikepdf.Encryption(owner="x", user="", allow=pikepdf.Permissions(modify_other=False)))
        self.assertEqual(repair.repair(lock, self.d + "/l")["status"], "locked")


if __name__ == "__main__":
    unittest.main()
