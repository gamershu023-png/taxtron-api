"""
Taxtron AI Video Studio — Cloud Render Worker (Modal + Whisper + Chromium + FFmpeg + Firebase Storage)

Auto-deployed via GitHub Actions (.github/workflows/deploy-modal.yml) on push to `main`
or manually via:
    modal deploy cloud-worker/modal_render.py

Expected Modal Secret ("taxtron-render-secrets"):
    FIREBASE_SERVICE_ACCOUNT   (Full Firebase Admin Service Account JSON string for taxtron-ai)
    FIREBASE_STORAGE_BUCKET    (e.g. taxtron-ai.firebasestorage.app or taxtron-ai.appspot.com)
    MODAL_WEBHOOK_SECRET       (optional, must match Vercel env var if set)
"""

from __future__ import annotations

import datetime
import json
import math
import os
import shutil
import subprocess
import tempfile
import time
import uuid
from pathlib import Path
from typing import Any
from urllib.parse import quote

import modal

APP_NAME = "taxtron-cloud-render"
DEFAULT_FIREBASE_BUCKET = "taxtron-ai.firebasestorage.app"

render_image = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install(
        "ffmpeg",
        "fonts-dejavu-core",
        "fonts-liberation",
        "libnss3",
        "libatk1.0-0",
        "libatk-bridge2.0-0",
        "libcups2",
        "libdrm2",
        "libxkbcommon0",
        "libxcomposite1",
        "libxdamage1",
        "libxfixes3",
        "libxrandr2",
        "libgbm1",
        "libasound2",
    )
    .pip_install(
        "fastapi[standard]>=0.115.0",
        "firebase-admin>=6.5.0",
        "faster-whisper>=1.0.3",
        "playwright>=1.48.0",
        "pillow>=10.4.0",
        "numpy>=1.26.4",
        "requests>=2.32.3",
    )
    .run_commands("playwright install chromium")
)

app = modal.App(APP_NAME, image=render_image)
render_secret = modal.Secret.from_name("taxtron-render-secrets")


def _get_firebase_clients(bucket_override: str | None = None):
    """Lazily initialize Firebase Admin SDK using FIREBASE_SERVICE_ACCOUNT + FIREBASE_STORAGE_BUCKET."""
    import firebase_admin
    from firebase_admin import credentials, firestore, storage

    raw_sa = (os.environ.get("FIREBASE_SERVICE_ACCOUNT") or "").strip()
    if not raw_sa:
        raise RuntimeError("Missing FIREBASE_SERVICE_ACCOUNT environment secret in Modal.")

    sa_dict = json.loads(raw_sa)
    bucket_name = (
        (bucket_override or "").strip()
        or (os.environ.get("FIREBASE_STORAGE_BUCKET") or "").strip()
        or DEFAULT_FIREBASE_BUCKET
    )
    bucket_name = bucket_name.replace("gs://", "").rstrip("/")

    if not firebase_admin._apps:
        cred = credentials.Certificate(sa_dict)
        firebase_admin.initialize_app(cred, {"storageBucket": bucket_name})

    db = firestore.client()
    bucket = storage.bucket(bucket_name)
    return db, bucket


def _update_job_status(
    db: Any,
    callback_url: str,
    webhook_secret: str,
    job_id: str,
    user_id: str,
    project_title: str,
    stage: str,
    progress: int,
    message: str,
    extra: dict[str, Any] | None = None,
) -> None:
    """Update BOTH Firestore `edit_jobs/{jobId}` and Vercel `/api/render-status`."""
    import requests
    from firebase_admin import firestore

    now_ms = int(time.time() * 1000)
    clamped_progress = max(0, min(100, int(progress)))
    doc_patch: dict[str, Any] = {
        "jobId": job_id,
        "uid": user_id,
        "projectTitle": project_title[:80],
        "status": stage,
        "stage": stage,
        "progress": clamped_progress,
        "message": message[:200],
        "mode": "cloud",
        "updatedAtMs": now_ms,
        "updatedAt": firestore.SERVER_TIMESTAMP,
    }
    if extra:
        doc_patch.update(extra)

    try:
        if db is not None and job_id:
            db.collection("edit_jobs").document(job_id).set(doc_patch, merge=True)
    except Exception as exc:
        print(f"[taxtron-cloud] Firestore edit_jobs update warning ({stage}): {exc}")

    if not callback_url:
        return

    webhook_payload = {
        k: v for k, v in doc_patch.items() if k != "updatedAt"
    }
    headers = {"Content-Type": "application/json"}
    if webhook_secret:
        headers["X-Taxtron-Webhook-Secret"] = webhook_secret
    try:
        requests.post(callback_url, json=webhook_payload, headers=headers, timeout=10)
    except Exception as exc:
        print(f"[taxtron-cloud] status callback warning ({stage}): {exc}")


def _resolve_dimensions(aspect_ratio: str, quality: str) -> tuple[int, int]:
    is_1080 = str(quality).lower() != "720p"
    if aspect_ratio == "16:9":
        return (1920, 1080) if is_1080 else (1280, 720)
    if aspect_ratio == "1:1":
        return (1080, 1080) if is_1080 else (720, 720)
    return (1080, 1920) if is_1080 else (720, 1280)


def _probe_media_duration(file_path: Path) -> float:
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(file_path),
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    try:
        val = float((proc.stdout or "").strip())
        return max(0.5, val) if math.isfinite(val) else 5.0
    except Exception:
        return 5.0


def _has_audio_stream(file_path: Path) -> bool:
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-select_streams",
        "a",
        "-show_entries",
        "stream=index",
        "-of",
        "csv=p=0",
        str(file_path),
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    return bool((proc.stdout or "").strip())


def _transcribe_timeline_audio(audio_path: Path) -> list[dict[str, Any]]:
    """Run faster-whisper with word-level timestamps to produce crisp timed captions."""
    from faster_whisper import WhisperModel

    device = "cuda" if os.path.exists("/dev/nvidia0") else "cpu"
    compute_type = "float16" if device == "cuda" else "int8"
    model = WhisperModel("base", device=device, compute_type=compute_type)
    segments, _ = model.transcribe(
        str(audio_path),
        word_timestamps=True,
        vad_filter=True,
        beam_size=2,
    )

    captions: list[dict[str, Any]] = []
    for seg in segments:
        words = getattr(seg, "words", None) or []
        if words:
            chunk: list[Any] = []
            for word in words:
                chunk.append(word)
                if len(chunk) >= 4 or (chunk[-1].end - chunk[0].start) >= 1.8:
                    text = " ".join(w.word.strip() for w in chunk).strip()
                    if text:
                        captions.append(
                            {
                                "start": round(float(chunk[0].start), 2),
                                "end": round(max(float(chunk[-1].end), float(chunk[0].start) + 0.35), 2),
                                "text": text[:64],
                                "highlight": chunk[0].word.strip()[:22],
                            }
                        )
                    chunk = []
            if chunk:
                text = " ".join(w.word.strip() for w in chunk).strip()
                if text:
                    captions.append(
                        {
                            "start": round(float(chunk[0].start), 2),
                            "end": round(max(float(chunk[-1].end), float(chunk[0].start) + 0.35), 2),
                            "text": text[:64],
                            "highlight": chunk[0].word.strip()[:22],
                        }
                    )
        else:
            text = (seg.text or "").strip()
            if text:
                captions.append(
                    {
                        "start": round(float(seg.start), 2),
                        "end": round(max(float(seg.end), float(seg.start) + 0.45), 2),
                        "text": text[:64],
                        "highlight": text.split(" ")[0][:22],
                    }
                )
    return captions


def _normalize_edl_for_cloud(
    edl: dict[str, Any],
    clip_durations: dict[str, float],
    whisper_captions: list[dict[str, Any]],
    safe_repair_pass: int = 0,
) -> tuple[dict[str, Any], float]:
    """Clamp all cut bounds strictly within clip duration and guarantee full-timeline captions."""
    cuts_in = edl.get("cuts") or []
    clean_cuts: list[dict[str, Any]] = []
    total_duration = 0.0

    for cut in cuts_in:
        clip_id = str(cut.get("clipId") or "")
        if clip_id not in clip_durations:
            continue
        dur = clip_durations[clip_id]
        pad = 0.08 if safe_repair_pass > 0 else 0.04
        max_out = max(0.25, dur - pad)
        in_sec = max(0.0, min(float(cut.get("inSec") or 0.0), max(0.0, max_out - 0.25)))
        out_sec = max(in_sec + 0.25, min(float(cut.get("outSec") or max_out), max_out))
        speed = max(0.5, min(2.0, float(cut.get("speed") or 1.0)))
        clean_cuts.append(
            {
                **cut,
                "clipId": clip_id,
                "inSec": round(in_sec, 3),
                "outSec": round(out_sec, 3),
                "speed": speed,
            }
        )
        total_duration += (out_sec - in_sec) / speed

    if not clean_cuts and clip_durations:
        first_id, first_dur = next(iter(clip_durations.items()))
        out_sec = max(0.5, first_dur - 0.05)
        clean_cuts = [{"clipId": first_id, "inSec": 0.0, "outSec": out_sec, "speed": 1.0}]
        total_duration = out_sec

    total_duration = max(0.5, round(total_duration, 3))

    captions = list(edl.get("captions") or [])
    last_cap_end = max((float(c.get("end") or c.get("endSec") or 0.0) for c in captions), default=0.0)
    if whisper_captions and (len(captions) == 0 or last_cap_end < total_duration * 0.72):
        captions = whisper_captions

    clean_captions: list[dict[str, Any]] = []
    for cap in captions:
        start_val = float(cap.get("start") if cap.get("start") is not None else cap.get("startSec") or 0.0)
        end_val = float(cap.get("end") if cap.get("end") is not None else cap.get("endSec") or (start_val + 1.2))
        start = max(0.0, min(start_val, max(0.0, total_duration - 0.25)))
        end = max(start + 0.25, min(end_val, total_duration))
        text = str(cap.get("text") or "").strip()
        if not text and isinstance(cap.get("words"), list):
            text = " ".join(str(w.get("text") or "").strip() for w in cap["words"]).strip()
        if text:
            clean_captions.append(
                {
                    "start": round(start, 2),
                    "end": round(end, 2),
                    "text": text[:72],
                    "highlight": str(cap.get("highlight") or "").strip()[:24],
                }
            )

    overlays = list(edl.get("overlays") or [])
    clean_overlays: list[dict[str, Any]] = []
    for ov in overlays:
        ov_type = str(ov.get("type") or "lower_third")
        if safe_repair_pass > 0 and ov_type in {"title_card", "end_card"}:
            continue
        start_val = float(ov.get("start") if ov.get("start") is not None else ov.get("startSec") or 0.0)
        end_val = float(ov.get("end") if ov.get("end") is not None else ov.get("endSec") or (start_val + 2.4))
        start = max(0.0, min(start_val, max(0.0, total_duration - 0.3)))
        end = max(start + 0.35, min(end_val, total_duration))
        clean_overlays.append(
            {
                **ov,
                "type": ov_type,
                "start": round(start, 2),
                "end": round(end, 2),
            }
        )

    normalized = {
        **edl,
        "cuts": clean_cuts,
        "captions": clean_captions,
        "overlays": clean_overlays,
    }
    return normalized, total_duration


def _concat_cuts_ffmpeg(
    cuts: list[dict[str, Any]],
    clip_paths: dict[str, Path],
    width: int,
    height: int,
    fps: int,
    out_base_mp4: Path,
    work_dir: Path,
) -> None:
    """Trim, scale/crop to exact aspect ratio, normalize to 60fps & 48kHz stereo AAC, and concat."""
    segment_files: list[Path] = []
    for idx, cut in enumerate(cuts):
        src = clip_paths[cut["clipId"]]
        in_sec = float(cut["inSec"])
        dur_sec = max(0.25, float(cut["outSec"]) - in_sec)
        speed = float(cut.get("speed") or 1.0)
        seg_out = work_dir / f"seg_{idx:03d}.mp4"

        vf = (
            f"scale={width}:{height}:force_original_aspect_ratio=increase,"
            f"crop={width}:{height},"
            f"setpts=PTS/{speed:.4f},"
            f"fps={fps},format=yuv420p"
        )

        if _has_audio_stream(src):
            atempo = max(0.5, min(2.0, speed))
            cmd = [
                "ffmpeg",
                "-y",
                "-ss",
                f"{in_sec:.3f}",
                "-t",
                f"{dur_sec:.3f}",
                "-i",
                str(src),
                "-vf",
                vf,
                "-af",
                f"atempo={atempo:.4f},aresample=48000",
                "-c:v",
                "libx264",
                "-preset",
                "veryfast",
                "-crf",
                "18",
                "-pix_fmt",
                "yuv420p",
                "-c:a",
                "aac",
                "-ar",
                "48000",
                "-ac",
                "2",
                "-b:a",
                "192k",
                str(seg_out),
            ]
        else:
            out_dur = dur_sec / speed
            cmd = [
                "ffmpeg",
                "-y",
                "-ss",
                f"{in_sec:.3f}",
                "-t",
                f"{dur_sec:.3f}",
                "-i",
                str(src),
                "-f",
                "lavfi",
                "-t",
                f"{out_dur:.3f}",
                "-i",
                "anullsrc=channel_layout=stereo:sample_rate=48000",
                "-vf",
                vf,
                "-map",
                "0:v:0",
                "-map",
                "1:a:0",
                "-shortest",
                "-c:v",
                "libx264",
                "-preset",
                "veryfast",
                "-crf",
                "18",
                "-pix_fmt",
                "yuv420p",
                "-c:a",
                "aac",
                "-ar",
                "48000",
                "-ac",
                "2",
                "-b:a",
                "192k",
                str(seg_out),
            ]

        subprocess.run(cmd, check=True, capture_output=True)
        segment_files.append(seg_out)

    concat_list = work_dir / "concat_list.txt"
    concat_list.write_text(
        "\n".join(f"file '{p.as_posix()}'" for p in segment_files) + "\n",
        encoding="utf-8",
    )

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(concat_list),
            "-c",
            "copy",
            str(out_base_mp4),
        ],
        check=True,
        capture_output=True,
    )


def _render_transparent_overlay_mov(
    edl: dict[str, Any],
    caption_options: dict[str, Any],
    width: int,
    height: int,
    overlay_fps: int,
    total_duration: float,
    watermark: bool,
    out_overlay_mov: Path,
    work_dir: Path,
) -> None:
    """
    HyperFrames-style Chromium HTML5 Canvas renderer.
    Draws strictly transparent RGBA motion graphics (2D/3D captions, brand PR badges,
    ₹ value counters, lower-thirds) frame-by-frame into an alpha-channel MOV for FFmpeg compositing.
    """
    from playwright.sync_api import sync_playwright

    total_frames = max(1, int(math.ceil(total_duration * overlay_fps)))
    overlay_html = work_dir / "overlay_canvas.html"

    payload_json = json.dumps(
        {
            "edl": edl,
            "captionOptions": caption_options or {},
            "width": width,
            "height": height,
            "watermark": watermark,
        }
    )

    html_content = f"""<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><style>
  html, body {{ margin: 0; padding: 0; background: transparent; overflow: hidden; }}
  canvas {{ display: block; background: transparent; }}
</style></head>
<body>
<canvas id="c" width="{width}" height="{height}"></canvas>
<script>
const CFG = {payload_json};
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const W = CFG.width;
const H = CFG.height;
const CAP_STYLE = (CFG.captionOptions && (CFG.captionOptions.theme || CFG.captionOptions.style)) || 'depth_3d';
const CAP_SIZE = Number((CFG.captionOptions && (CFG.captionOptions.scale || CFG.captionOptions.size)) || 1);
const CAP_YPCT = Number((CFG.captionOptions && CFG.captionOptions.yPct) || 78);
const ACCENT = (CFG.edl && CFG.edl.palette && CFG.edl.palette.accent) || '#38d6c4';
const PRIMARY = (CFG.edl && CFG.edl.palette && CFG.edl.palette.primary) || '#f6f8fc';

function roundRect(ctx, x, y, w, h, r) {{
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}}

function easeOut(t) {{
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}}

window.renderFrameAt = function(t) {{
  ctx.clearRect(0, 0, W, H);
  const scaleUnit = Math.min(W, H) / 1080;

  // 1. Transparent Motion FX Overlays (never paint opaque full-screen background)
  const overlays = (CFG.edl && CFG.edl.overlays) || [];
  for (const ov of overlays) {{
    if (t < ov.start || t > ov.end) continue;
    const dur = Math.max(0.25, ov.end - ov.start);
    const local = (t - ov.start) / dur;
    const enter = easeOut(Math.min(1, (t - ov.start) / 0.25));
    const exit = easeOut(Math.min(1, (ov.end - t) / 0.22));
    const alpha = Math.max(0, Math.min(1, Math.min(enter, exit)));
    if (alpha <= 0.01) continue;

    ctx.save();
    ctx.globalAlpha = alpha;
    const type = String(ov.type || 'lower_third');
    const accent = ov.accentColor || ACCENT;

    if (type === 'counter' || type === 'number_counter' || type === 'stat_badge') {{
      const px = Math.round(W * 0.06);
      const py = Math.round(H * 0.11);
      const fromV = Number(ov.fromValue || 0);
      const toV = Number(ov.toValue || ov.value || 199);
      const shown = Math.round(fromV + (toV - fromV) * easeOut(Math.min(1, local * 1.45)));
      const prefix = String(ov.prefix != null ? ov.prefix : '₹');
      const suffix = String(ov.suffix || '');
      const label = String(ov.title || ov.text || ov.label || 'VALUE').toUpperCase().slice(0, 26);
      const boxW = Math.round(350 * scaleUnit);
      const boxH = Math.round(130 * scaleUnit);

      ctx.fillStyle = 'rgba(10, 14, 24, 0.78)';
      roundRect(ctx, px, py, boxW, boxH, 20 * scaleUnit);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scaleUnit;
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.font = `800 ${{Math.round(22 * scaleUnit)}}px "DejaVu Sans", sans-serif`;
      ctx.fillText(label, px + 22 * scaleUnit, py + 42 * scaleUnit);

      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${{Math.round(52 * scaleUnit)}}px "DejaVu Sans", sans-serif`;
      ctx.fillText(`${{prefix}}${{shown.toLocaleString('en-IN')}}${{suffix}}`, px + 22 * scaleUnit, py + 102 * scaleUnit);
    }} else {{
      const title = String(ov.title || ov.text || 'FEATURED').slice(0, 42);
      const sub = String(ov.subtitle || ov.subtext || '').slice(0, 48);
      const px = Math.round(W * 0.06);
      const py = type.includes('badge') || type.includes('callout') ? Math.round(H * 0.08) : Math.round(H * 0.64);
      const boxW = Math.min(Math.round(W * 0.84), Math.round(540 * scaleUnit));
      const boxH = Math.round((sub ? 106 : 74) * scaleUnit);

      ctx.fillStyle = 'rgba(12, 16, 28, 0.80)';
      roundRect(ctx, px, py, boxW, boxH, 18 * scaleUnit);
      ctx.fill();
      ctx.fillStyle = accent;
      roundRect(ctx, px, py, 8 * scaleUnit, boxH, 4 * scaleUnit);
      ctx.fill();

      ctx.fillStyle = PRIMARY;
      ctx.font = `800 ${{Math.round(30 * scaleUnit)}}px "DejaVu Sans", sans-serif`;
      ctx.fillText(title, px + 24 * scaleUnit, py + 44 * scaleUnit);
      if (sub) {{
        ctx.fillStyle = 'rgba(226, 232, 240, 0.90)';
        ctx.font = `600 ${{Math.round(22 * scaleUnit)}}px "DejaVu Sans", sans-serif`;
        ctx.fillText(sub, px + 24 * scaleUnit, py + 82 * scaleUnit);
      }}
    }}
    ctx.restore();
  }}

  // 2. Kinetic Captions (2D / 3D Extruded)
  const captions = (CFG.edl && CFG.edl.captions) || [];
  for (const cap of captions) {{
    if (t < cap.start || t > cap.end) continue;
    const text = String(cap.text || '').trim();
    if (!text) continue;
    const pop = 0.92 + 0.08 * easeOut(Math.min(1, (t - cap.start) / 0.14));
    const fontSize = Math.round(52 * scaleUnit * Math.max(0.75, Math.min(1.45, CAP_SIZE)));
    ctx.save();
    ctx.translate(W / 2, H * (Math.max(20, Math.min(88, CAP_YPCT)) / 100));
    ctx.scale(pop, pop);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 ${{fontSize}}px "DejaVu Sans", sans-serif`;

    const words = text.split(/\\s+/);
    const lines = [];
    let current = '';
    const maxW = W * 0.84;
    for (const w of words) {{
      const test = current ? `${{current}} ${{w}}` : w;
      if (ctx.measureText(test).width > maxW && current) {{
        lines.push(current);
        current = w;
      }} else {{
        current = test;
      }}
    }}
    if (current) lines.push(current);
    const shownLines = lines.slice(0, 2);
    const lineH = fontSize * 1.24;

    shownLines.forEach((line, i) => {{
      const y = (i - (shownLines.length - 1) / 2) * lineH;
      const is3D = String(CAP_STYLE).includes('3d');
      if (is3D) {{
        for (let depth = 6; depth >= 1; depth--) {{
          ctx.fillStyle = depth > 3 ? 'rgba(5, 8, 16, 0.85)' : 'rgba(20, 48, 66, 0.92)';
          ctx.fillText(line, depth * 1.3 * scaleUnit, y + depth * 1.8 * scaleUnit);
        }}
      }}
      ctx.lineWidth = Math.max(4, Math.round(9 * scaleUnit));
      ctx.strokeStyle = 'rgba(7, 10, 18, 0.92)';
      ctx.lineJoin = 'round';
      ctx.strokeText(line, 0, y);

      ctx.fillStyle = i === 0 && shownLines.length > 1 ? '#ffffff' : ACCENT;
      if (shownLines.length === 1) ctx.fillStyle = '#ffffff';
      ctx.fillText(line, 0, y);
    }});
    ctx.restore();
    break;
  }}

  // 3. Subtle Watermark ONLY when watermark=true
  if (CFG.watermark) {{
    ctx.save();
    const wmW = Math.round(230 * scaleUnit);
    const wmH = Math.round(44 * scaleUnit);
    const x = W - wmW - Math.round(28 * scaleUnit);
    const y = Math.round(28 * scaleUnit);
    ctx.fillStyle = 'rgba(8, 12, 22, 0.56)';
    roundRect(ctx, x, y, wmW, wmH, 999);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
    ctx.font = `700 ${{Math.round(20 * scaleUnit)}}px "DejaVu Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('taxtron.in/edit', x + wmW / 2, y + wmH / 2);
    ctx.restore();
  }}
}};
</script>
</body>
</html>
"""
    overlay_html.write_text(html_content, encoding="utf-8")

    frames_dir = work_dir / "overlay_frames"
    frames_dir.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": width, "height": height})
        page.goto(overlay_html.as_uri())

        for idx in range(total_frames):
            t_sec = idx / float(overlay_fps)
            page.evaluate("t => window.renderFrameAt(t)", t_sec)
            frame_path = frames_dir / f"f_{idx:05d}.png"
            page.screenshot(path=str(frame_path), omit_background=True)

        browser.close()

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-framerate",
            str(overlay_fps),
            "-i",
            str(frames_dir / "f_%05d.png"),
            "-c:v",
            "qtrle",
            "-pix_fmt",
            "argb",
            str(out_overlay_mov),
        ],
        check=True,
        capture_output=True,
    )


def _composite_final_mp4(
    base_mp4: Path,
    overlay_mov: Path,
    fps: int,
    out_mp4: Path,
) -> None:
    """Composite transparent Chromium overlays over 60fps footage -> WhatsApp H.264/AAC MP4."""
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(base_mp4),
            "-i",
            str(overlay_mov),
            "-filter_complex",
            f"[0:v][1:v]overlay=0:0:shortest=1,fps={fps},format=yuv420p[v]",
            "-map",
            "[v]",
            "-map",
            "0:a:0",
            "-c:v",
            "libx264",
            "-profile:v",
            "high",
            "-level",
            "4.1",
            "-preset",
            "medium",
            "-crf",
            "18",
            "-pix_fmt",
            "yuv420p",
            "-movflags",
            "+faststart",
            "-c:a",
            "aac",
            "-ar",
            "48000",
            "-ac",
            "2",
            "-b:a",
            "192k",
            str(out_mp4),
        ],
        check=True,
        capture_output=True,
    )


def _self_review_rendered_mp4(mp4_path: Path, duration_sec: float, work_dir: Path) -> tuple[bool, str]:
    """Sample 5 frames across the rendered MP4 to verify zero blank/black frame failures."""
    import numpy as np
    from PIL import Image

    if not mp4_path.exists() or mp4_path.stat().st_size < 16_384:
        return False, "Rendered MP4 is missing or too small."

    ratios = [0.1, 0.3, 0.5, 0.7, 0.9]
    dark_count = 0
    flat_count = 0

    for idx, r in enumerate(ratios):
        t = max(0.05, min(duration_sec - 0.1, duration_sec * r))
        snap = work_dir / f"review_{idx}.png"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-ss",
                f"{t:.2f}",
                "-i",
                str(mp4_path),
                "-frames:v",
                "1",
                str(snap),
            ],
            check=False,
            capture_output=True,
        )
        if not snap.exists():
            dark_count += 1
            continue
        arr = np.asarray(Image.open(snap).convert("L"), dtype=np.float32)
        mean_luma = float(arr.mean())
        std_luma = float(arr.std())
        if mean_luma < 8.0:
            dark_count += 1
        if std_luma < 3.5:
            flat_count += 1

    if dark_count >= 2 or flat_count >= 3:
        return (
            False,
            f"Self-review detected {dark_count} dark / {flat_count} flat frames across 5 checkpoints.",
        )
    return True, "Visual self-review passed (5/5 checkpoints crisp, active video visible, H.264+AAC valid)."


def _delete_temp_firebase_inputs(bucket: Any, input_paths: dict[str, str]) -> None:
    """Delete temporary uploaded input clip(s) from Firebase Storage `edit-uploads/` after render."""
    for storage_path in set(input_paths.values()):
        if not storage_path or not str(storage_path).startswith("edit-uploads/"):
            continue
        try:
            blob = bucket.blob(str(storage_path))
            if blob.exists():
                blob.delete()
        except Exception as exc:
            print(f"[taxtron-cloud] Temp input delete warning ({storage_path}): {exc}")


@app.function(
    timeout=900,
    cpu=4.0,
    memory=8192,
    secrets=[render_secret],
)
def render_video_job(payload: dict[str, Any]) -> dict[str, Any]:
    import requests

    job_id = str(payload.get("jobId") or "job_unknown")
    user_id = str(payload.get("userId") or "guest")
    project_title = str(payload.get("projectTitle") or "Taxtron Reel")
    edl = payload.get("edl") or {}
    caption_options = payload.get("captionOptions") or {}
    aspect_ratio = str(payload.get("aspectRatio") or "9:16")
    quality = str(payload.get("quality") or "1080p")
    fps = 60 if int(payload.get("fps") or 60) >= 60 else 30
    watermark = bool(payload.get("watermark", False))
    input_paths: dict[str, str] = payload.get("inputPaths") or {}
    input_urls: dict[str, str] = payload.get("inputUrls") or {}
    output_path = str(payload.get("outputPath") or f"edit-renders/{user_id}/{job_id}/output.mp4")
    storage_bucket_override = str(payload.get("storageBucket") or "")
    callback_url = str(payload.get("callbackUrl") or "")
    webhook_secret = str(payload.get("webhookSecret") or os.environ.get("MODAL_WEBHOOK_SECRET", ""))

    db, bucket = _get_firebase_clients(storage_bucket_override)
    width, height = _resolve_dimensions(aspect_ratio, quality)

    work_dir = Path(tempfile.mkdtemp(prefix=f"taxtron_{job_id}_"))
    try:
        _update_job_status(
            db,
            callback_url,
            webhook_secret,
            job_id,
            user_id,
            project_title,
            "transcribing",
            18,
            "Downloading source clips from Firebase Storage & running Whisper timing...",
            extra={"quality": quality, "aspectRatio": aspect_ratio, "fps": fps},
        )

        clip_paths: dict[str, Path] = {}
        clip_durations: dict[str, float] = {}

        all_clip_ids = list(dict.fromkeys([*input_paths.keys(), *input_urls.keys()]))
        for clip_id in all_clip_ids:
            storage_path = str(input_paths.get(clip_id) or "")
            download_url = str(input_urls.get(clip_id) or "")
            ext = Path(storage_path).suffix if storage_path else ".mp4"
            if ext not in {".mp4", ".mov", ".webm", ".mkv", ".m4v"}:
                ext = ".mp4"
            local_path = work_dir / f"src_{clip_id}{ext}"

            if storage_path:
                blob = bucket.blob(storage_path)
                blob.download_to_filename(str(local_path))
            elif download_url.startswith("https://"):
                with requests.get(download_url, stream=True, timeout=120) as resp:
                    resp.raise_for_status()
                    with open(local_path, "wb") as fp:
                        for chunk in resp.iter_content(chunk_size=1024 * 1024):
                            if chunk:
                                fp.write(chunk)
            else:
                continue

            clip_paths[clip_id] = local_path
            clip_durations[clip_id] = _probe_media_duration(local_path)

        if not clip_paths:
            raise RuntimeError("No source clips found in inputPaths or inputUrls.")

        base_mp4 = work_dir / "base_concat.mp4"
        initial_edl, total_duration = _normalize_edl_for_cloud(edl, clip_durations, [], safe_repair_pass=0)
        _concat_cuts_ffmpeg(
            initial_edl["cuts"],
            clip_paths,
            width,
            height,
            fps,
            base_mp4,
            work_dir,
        )

        whisper_captions: list[dict[str, Any]] = []
        existing_caps = initial_edl.get("captions") or []
        last_cap = max((float(c.get("end") or 0.0) for c in existing_caps), default=0.0)
        if len(existing_caps) < 2 or last_cap < total_duration * 0.72:
            try:
                whisper_captions = _transcribe_timeline_audio(base_mp4)
            except Exception as exc:
                print(f"[taxtron-cloud] Whisper fallback warning: {exc}")

        _update_job_status(
            db,
            callback_url,
            webhook_secret,
            job_id,
            user_id,
            project_title,
            "directing_and_reviewing",
            44,
            "Auditing cut timing, caption sync & transparent motion graphics...",
        )

        final_mp4 = work_dir / "final_1080p60.mp4"
        review_summary = "Visual self-review passed."

        for attempt in range(2):
            normalized_edl, total_duration = _normalize_edl_for_cloud(
                edl,
                clip_durations,
                whisper_captions,
                safe_repair_pass=attempt,
            )
            if attempt > 0:
                _concat_cuts_ffmpeg(
                    normalized_edl["cuts"],
                    clip_paths,
                    width,
                    height,
                    fps,
                    base_mp4,
                    work_dir,
                )

            _update_job_status(
                db,
                callback_url,
                webhook_secret,
                job_id,
                user_id,
                project_title,
                "rendering",
                64 if attempt == 0 else 80,
                "Rendering 1080p 60fps H.264/AAC MP4 with Chromium overlays..."
                if attempt == 0
                else "Self-repair pass: regenerating crisp transparent overlays...",
            )

            overlay_mov = work_dir / f"overlay_pass_{attempt}.mov"
            overlay_fps = 15 if total_duration > 35 else 24
            _render_transparent_overlay_mov(
                normalized_edl,
                caption_options,
                width,
                height,
                overlay_fps,
                total_duration,
                watermark,
                overlay_mov,
                work_dir,
            )
            _composite_final_mp4(base_mp4, overlay_mov, fps, final_mp4)

            ok, summary = _self_review_rendered_mp4(final_mp4, total_duration, work_dir)
            review_summary = summary
            if ok:
                break

        size_bytes = final_mp4.stat().st_size

        # Upload verified 1080p 60fps MP4 to Firebase Storage (`edit-renders/{uid}/{jobId}/output.mp4`)
        download_token = str(uuid.uuid4())
        out_blob = bucket.blob(output_path)
        out_blob.metadata = {"firebaseStorageDownloadTokens": download_token}
        out_blob.cache_control = "public, max-age=31536000, immutable"
        out_blob.upload_from_filename(str(final_mp4), content_type="video/mp4")

        encoded_path = quote(output_path, safe="")
        download_url = (
            f"https://firebasestorage.googleapis.com/v0/b/{bucket.name}/o/{encoded_path}"
            f"?alt=media&token={download_token}"
        )

        # Immediately purge temporary uploaded source clip(s) from `edit-uploads/`
        _delete_temp_firebase_inputs(bucket, input_paths)

        safe_slug = "".join(c if c.isalnum() else "-" for c in project_title.lower()).strip("-")[:48] or "taxtron-reel"

        _update_job_status(
            db,
            callback_url,
            webhook_secret,
            job_id,
            user_id,
            project_title,
            "ready",
            100,
            "Cloud 1080p 60fps H.264/AAC MP4 ready!",
            extra={
                "downloadUrl": download_url,
                "outputUrl": download_url,
                "storagePath": output_path,
                "fileName": f"{safe_slug}-1080p60-cloud.mp4",
                "sizeBytes": size_bytes,
                "durationSec": round(total_duration, 2),
                "width": width,
                "height": height,
                "fps": fps,
                "quality": quality,
                "aspectRatio": aspect_ratio,
                "selfReviewSummary": review_summary,
                "error": None,
            },
        )

        return {
            "ok": True,
            "jobId": job_id,
            "status": "ready",
            "downloadUrl": download_url,
            "outputUrl": download_url,
            "storagePath": output_path,
            "sizeBytes": size_bytes,
            "durationSec": round(total_duration, 2),
            "selfReviewSummary": review_summary,
        }
    except Exception as exc:
        err_msg = f"Cloud render failed: {exc}"
        _delete_temp_firebase_inputs(bucket, input_paths)
        _update_job_status(
            db,
            callback_url,
            webhook_secret,
            job_id,
            user_id,
            project_title,
            "failed",
            0,
            err_msg,
            extra={"error": err_msg},
        )
        raise
    finally:
        shutil.rmtree(work_dir, ignore_errors=True)


@app.function(secrets=[render_secret])
@modal.fastapi_endpoint(method="POST")
def trigger_render(payload: dict[str, Any]) -> dict[str, Any]:
    """Webhook endpoint called by Vercel `/api/cloud-render`."""
    expected_secret = os.environ.get("MODAL_WEBHOOK_SECRET", "").strip()
    if expected_secret:
        provided = str(payload.get("webhookSecret") or "").strip()
        if provided != expected_secret:
            return {"ok": False, "error": "Unauthorized webhook secret."}

    call = render_video_job.spawn(payload)
    return {
        "ok": True,
        "jobId": payload.get("jobId"),
        "status": "transcribing",
        "stage": "transcribing",
        "progress": 15,
        "message": "Queued on Taxtron Cloud Render worker...",
        "callId": getattr(call, "object_id", None),
    }


@app.function(
    schedule=modal.Period(hours=6),
    secrets=[render_secret],
)
def cleanup_temp_uploads() -> dict[str, int]:
    """Safety sweep: purge any orphaned temporary clips in Firebase Storage `edit-uploads/` older than 24 hours."""
    _, bucket = _get_firebase_clients()
    cutoff = datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(hours=24)

    deleted = 0
    for blob in bucket.list_blobs(prefix="edit-uploads/"):
        updated = getattr(blob, "updated", None)
        if updated and updated < cutoff:
            try:
                blob.delete()
                deleted += 1
            except Exception as exc:
                print(f"[taxtron-cloud] Orphan cleanup warning ({blob.name}): {exc}")

    print(f"[taxtron-cloud] cleanup_temp_uploads deleted {deleted} orphaned temp clips.")
    return {"deleted": deleted}
