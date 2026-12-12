"""Real-ffmpeg check that the cloud worker draws the web brand kit logo in its corner on every frame.

Run: python3 tests/cloud_worker_brand_logo_test.py   (needs ffmpeg + Pillow; Modal is stubbed)
"""
import base64
import importlib.util
import io
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class _Anything:
    def __getattr__(self, _name):
        return _Anything()

    def __call__(self, *args, **kwargs):
        if len(args) == 1 and callable(args[0]) and not kwargs:
            return args[0]
        return _Anything()


sys.modules["modal"] = _Anything()
spec = importlib.util.spec_from_file_location("modal_render", ROOT / "cloud-worker" / "modal_render.py")
mr = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mr)

from PIL import Image  # noqa: E402


def frame_at(video: Path, sec: float, out: Path) -> Image.Image:
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{sec:.3f}", "-i", str(video), "-frames:v", "1", str(out)], check=True)
    return Image.open(out).convert("RGB")


with tempfile.TemporaryDirectory() as td:
    work = Path(td)
    W, H = 540, 960
    src = work / "in.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", f"color=c=0x2040a0:s={W}x{H}:r=30:d=2", "-f", "lavfi", "-i", "sine=f=440:d=2", "-shortest", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", str(src)], check=True)
    logo = Image.new("RGBA", (200, 100), (255, 0, 0, 255))  # red, wide (2:1)
    buf = io.BytesIO()
    logo.save(buf, format="PNG")
    png = "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode()
    enc = ["-c:v", "libx264", "-preset", "veryfast", "-crf", "18"]

    # Box math matches edit/brand-kit.js logoBox: side = 540*0.2 = 108 -> 108x54, margin 22.
    box = mr._brand_logo_box({"corner": "bottom-left", "size": 0.2}, W, H, 200, 100)
    assert box == (22, 960 - 54 - 22, 108, 54), box
    assert mr._brand_logo_box({"corner": "middle"}, W, H, 200, 100) is None
    print("  ✓ logo box matches the browser preview")

    out = mr._apply_brand_logo(src, {"corner": "top-right", "size": 0.2, "opacity": 1, "png": png}, W, H, enc, work)
    assert out != src, "a new video was made"
    for t in (0.1, 1.8):
        f = frame_at(out, t, work / f"f{t}.png")
        inside = f.getpixel((W - 22 - 54, 22 + 27))
        outside = f.getpixel((40, 40))
        assert inside[0] > 200 and inside[2] < 60, (t, inside)
        assert outside[2] > 120 and outside[0] < 80, (t, outside)
    probe = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type", "-of", "csv=p=0", str(out)], capture_output=True, text=True, check=True).stdout.split()
    assert "audio" in probe, probe
    print("  ✓ logo in the top-right corner on the first and last frame, sound kept")

    half = mr._apply_brand_logo(src, {"corner": "top-left", "size": 0.2, "opacity": 0.5, "png": png}, W, H, enc, work)
    px = frame_at(half, 1.0, work / "half.png").getpixel((22 + 54, 22 + 27))
    assert 100 < px[0] < 200 and px[2] > 60, px
    print("  ✓ opacity blends the logo with the video")

    assert mr._apply_brand_logo(src, None, W, H, enc, work) == src
    assert mr._apply_brand_logo(src, {"corner": "top-right", "png": "https://evil/x.png"}, W, H, enc, work) == src
    assert mr._apply_brand_logo(src, {"corner": "top-right", "png": "data:image/png;base64,AAAA"}, W, H, enc, work) == src, "a broken picture is skipped, not fatal"
    print("  ✓ no logo / bad logo leaves the video as it is")

print("cloud worker brand logo: all checks passed")
