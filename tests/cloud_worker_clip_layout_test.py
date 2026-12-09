"""Real-ffmpeg check that the cloud worker honours Fill/Fit/Blur framing, mirror/flip and freeze frames.

Run: python3 tests/cloud_worker_clip_layout_test.py   (needs ffmpeg + Pillow; Modal is stubbed)
"""
import importlib.util
import subprocess
import sys
import tempfile
import types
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


def probe_duration(video: Path) -> float:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)], capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


def main() -> None:
    work = Path(tempfile.mkdtemp())
    # 16:9 source: left half red, right half blue, plus a moving white box so freezes are detectable.
    src = work / "src.mp4"
    subprocess.run([
        "ffmpeg", "-loglevel", "error", "-y",
        "-f", "lavfi", "-i", "color=c=red:s=640x360:d=6:r=30",
        "-f", "lavfi", "-i", "color=c=blue:s=320x360:d=6:r=30",
        "-f", "lavfi", "-i", "sine=f=440:d=6",
        "-filter_complex", "[0:v][1:v]overlay=x=320:y=0,drawbox=x='mod(t*100,600)':y=20:w=40:h=40:color=white:t=fill[v]",
        "-map", "[v]", "-map", "2:a", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", str(src),
    ], check=True)

    durations = {"c1": probe_duration(src)}
    edl = {"cuts": [
        {"clipId": "c1", "inSec": 0, "outSec": 1, "fitMode": "fit", "zoomPunch": False},
        {"clipId": "c1", "inSec": 1, "outSec": 2, "fitMode": "blur", "zoomPunch": False},
        {"clipId": "c1", "inSec": 2, "outSec": 3, "flipH": True, "zoomPunch": False},
        {"clipId": "c1", "inSec": 3, "outSec": 5, "freeze": True, "zoomPunch": False},
    ]}
    norm, total = mr._normalize_edl_for_cloud(edl, durations, [])
    assert abs(total - 5.0) < 0.05, total
    assert norm["cuts"][3]["freeze"] and norm["cuts"][3]["muteAudio"] and norm["cuts"][3]["speed"] == 1.0

    out = work / "out.mp4"
    W, H = 360, 640  # 9:16 delivery so framing differences are visible
    mr._concat_cuts_ffmpeg(norm["cuts"], {"c1": src}, W, H, 30, "none", ["-c:v", "libx264", "-preset", "ultrafast"], out, work)
    dur = probe_duration(out)
    assert abs(dur - 5.0) < 0.25, f"expected ~5s output, got {dur}"

    fit = frame_at(out, 0.5, work / "fit.png")
    blur = frame_at(out, 1.5, work / "blur.png")
    flip = frame_at(out, 2.5, work / "flip.png")
    frz_a = frame_at(out, 3.3, work / "f1.png")
    frz_b = frame_at(out, 4.6, work / "f2.png")

    top_fit = fit.getpixel((W // 2, 30))
    top_blur = blur.getpixel((W // 2, 30))
    assert sum(top_fit) < 60, f"fit should leave dark bars above the picture, got {top_fit}"
    assert sum(top_blur) > 60, f"blur should fill the bars with the blurred picture, got {top_blur}"
    # Fill (cropped centre of a red|blue split) mirrored: left of frame should now be blue.
    left = flip.getpixel((20, H // 2))
    assert left[2] > 150 and left[0] < 100, f"mirrored clip should show blue on the left, got {left}"
    diff = sum(abs(a - b) for a, b in zip(frz_a.tobytes(), frz_b.tobytes())) / (W * H * 3)
    assert diff < 2.0, f"freeze frame should not move (mean diff {diff:.2f})"
    print("cloud worker clip layout: fit, blur, mirror and freeze all render correctly")


if __name__ == "__main__":
    main()
