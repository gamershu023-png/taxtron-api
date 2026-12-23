"""Rescue cut-off streams, so one damaged picture does not stop the whole file.

PDF viewers already show the part that can still be read. We store that same part again as a clean stream.
"""
import pikepdf
from pikepdf import Array, Stream


def rescue(src, dst):
    """Writes dst and returns how many streams were cleaned. Returns 0, and writes nothing, when none is damaged."""
    fixed = 0
    with pikepdf.open(src) as pdf:
        pdf.get_warnings()
        for o in pdf.objects:
            if not isinstance(o, Stream):
                continue
            f = o.get("/Filter")
            if [str(x) for x in (f if isinstance(f, Array) else [f])] != ["/FlateDecode"]:
                continue
            try:
                part = o.read_bytes()
            except pikepdf.PdfError:
                continue                      # nothing readable is left, so leave it for a person
            if pdf.get_warnings():
                o.write(part)
                fixed += 1
        if fixed:
            pdf.save(dst)
    return fixed
