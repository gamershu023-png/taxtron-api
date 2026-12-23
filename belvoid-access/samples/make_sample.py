"""Makes a made-up district notice with the usual faults: no tags, no title, a scanned page, an unnamed picture."""
import io
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from reportlab.lib.pagesizes import letter
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas

F = "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf"


def scanned():
    im = Image.new("L", (1700, 2200), 246)
    d, big, mid = ImageDraw.Draw(im), ImageFont.truetype(F, 58), ImageFont.truetype(F, 36)
    d.text((200, 200), "Request to Speak Form", font=big, fill=25)
    y = 340
    for t in ("Anyone may speak at a public meeting of the board.", "Hand this form to the clerk before the meeting starts.",
              "Each speaker has three minutes.", "Name: ______________________________", "Agenda item: _________________________",
              "If you need an interpreter or another accommodation,", "call the office at least two days before the meeting."):
        d.text((200, y), t, font=mid, fill=35)
        y += 92
    return im.rotate(0.6, fillcolor=246, resample=Image.BICUBIC).filter(ImageFilter.GaussianBlur(0.7))


def chart():
    im = Image.new("RGB", (900, 420), "white")
    d, f = ImageDraw.Draw(im), ImageFont.truetype(F, 30)
    for i, (y, v) in enumerate((("2023", 41), ("2024", 38), ("2025", 34), ("2026", 31))):
        d.rectangle((110 + i * 195, 350 - v * 6, 230 + i * 195, 350), fill=(38, 103, 158))
        d.text((140 + i * 195, 360), y, font=f, fill="black")
        d.text((150 + i * 195, 312 - v * 6), str(v), font=f, fill="black")
    return im


def make(path):
    c = canvas.Canvas(path, pagesize=letter)
    c.setTitle("")
    c.setFont("Helvetica-Bold", 20); c.drawString(72, 720, "Notice of Water Rate Hearing")
    c.setFont("Helvetica", 11); c.drawString(72, 698, "Sample Valley Water District (a made-up district)")
    y = 664
    def head(t):
        nonlocal y
        y -= 10; c.setFont("Helvetica-Bold", 14); c.drawString(72, y, t); y -= 22; c.setFont("Helvetica", 11)
    def para(*ls):
        nonlocal y
        for l in ls:
            c.drawString(72, y, l); y -= 15
        y -= 6
    head("When and where")
    para("The board will hold a public hearing on Tuesday, March 9, 2027 at 6:00 PM", "in the district office, 100 Example Road. You may also join by phone.")
    head("Proposed monthly rates")
    rows = [("Customer type", "Rate now", "Proposed rate"), ("Home", "$42.00", "$45.50"), ("Small business", "$68.00", "$73.00"), ("Farm", "$110.00", "$118.00")]
    for i, r in enumerate(rows):
        c.setFont("Helvetica-Bold" if i == 0 else "Helvetica", 11)
        for k, t in enumerate(r):
            c.rect(72 + k * 150, y - 6, 150, 20); c.drawString(78 + k * 150, y, t)
        y -= 20
    y -= 8
    head("Water use is falling")
    para("The average home used less water each year, but pipes still need repair.")
    c.drawImage(ImageReader(chart()), 72, y - 170, 364, 170); y -= 190
    head("How to object")
    para("Write to the clerk before the hearing, or speak at the meeting using the form", "on the next page.")
    c.showPage()
    b = io.BytesIO(); scanned().save(b, "JPEG", quality=70); b.seek(0)
    c.drawImage(ImageReader(b), 0, 0, 612, 792); c.showPage(); c.save()


if __name__ == "__main__":
    make(sys.argv[1])
