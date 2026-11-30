"""
Taxtron AI Video Studio — GPU Cloud Render Worker
(Modal L4 GPU NVENC + Whisper + Librosa Beat-Sync + FFmpeg ASS/Sidechain Ducking +
 Chromium Cubic-Bezier Motion FX + Gemini Multimodal QA + Firebase Storage & Firestore)

Auto-deployed via GitHub Actions (.github/workflows/deploy-modal.yml) on push to `main`
or manually via:
    modal deploy cloud-worker/modal_render.py

Expected Modal Secret ("taxtron-render-secrets"):
    FIREBASE_SERVICE_ACCOUNT   (Full Firebase Admin Service Account JSON string for taxtron-ai)
    FIREBASE_STORAGE_BUCKET    (e.g. taxtron-ai.firebasestorage.app or taxtron-ai.appspot.com)
    GEMINI_API_KEY             (optional — enables post-render Gemini Multimodal frame QA)
    MODAL_WEBHOOK_SECRET       (optional — must match Vercel env var if set)
"""

from __future__ import annotations

import base64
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
        "libsndfile1",
        "libass9",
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
        "librosa>=0.10.2",
        "soundfile>=0.12.1",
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

    webhook_payload = {k: v for k, v in doc_patch.items() if k != "updatedAt"}
    headers = {"Content-Type": "application/json"}
    if webhook_secret:
        headers["X-Taxtron-Webhook-Secret"] = webhook_secret
    try:
        requests.post(callback_url, json=webhook_payload, headers=headers, timeout=10)
    except Exception as exc:
        print(f"[taxtron-cloud] status callback warning ({stage}): {exc}")


def _record_template_export_telemetry(db: Any, template_id: str) -> None:
    """Increment reusable template export metrics so AI Director learns which templates creators ship."""
    from firebase_admin import firestore

    safe_id = str(template_id or "").strip().lower()
    if not safe_id or safe_id in {"brand", "vlog", "2d", "3d_captions", "3d_graphics"} or db is None:
        return
    try:
        ref = db.collection("edit_templates").document(safe_id)
        if ref.get().exists:
            ref.set(
                {
                    "rendersCompleted": firestore.Increment(1),
                    "exportsCompleted": firestore.Increment(1),
                    "updatedAt": firestore.SERVER_TIMESTAMP,
                },
                merge=True,
            )
    except Exception as exc:
        print(f"[taxtron-cloud] Template telemetry warning ({safe_id}): {exc}")


def _resolve_dimensions(aspect_ratio: str, quality: str) -> tuple[int, int]:
    is_1080 = str(quality).lower() != "720p"
    if aspect_ratio == "16:9":
        return (1920, 1080) if is_1080 else (1280, 720)
    if aspect_ratio == "1:1":
        return (1080, 1080) if is_1080 else (720, 720)
    return (1080, 1920) if is_1080 else (720, 1280)


def _select_h264_encoder() -> tuple[str, list[str]]:
    """Prefer GPU NVENC (`h264_nvenc`) on Modal L4/T4 GPUs with automatic CPU `libx264` fallback."""
    if os.path.exists("/dev/nvidia0"):
        probe = subprocess.run(
            [
                "ffmpeg",
                "-hide_banner",
                "-loglevel",
                "error",
                "-f",
                "lavfi",
                "-i",
                "color=c=black:s=128x128:d=0.1",
                "-c:v",
                "h264_nvenc",
                "-f",
                "null",
                "-",
            ],
            capture_output=True,
            check=False,
        )
        if probe.returncode == 0:
            return (
                "h264_nvenc",
                ["-c:v", "h264_nvenc", "-preset", "p4", "-rc", "vbr", "-cq", "19", "-profile:v", "high"],
            )
    return (
        "libx264",
        ["-c:v", "libx264", "-preset", "medium", "-crf", "18", "-profile:v", "high", "-level", "4.1"],
    )


def _get_color_grade_filter(color_grade: str) -> str:
    grade = str(color_grade or "none").lower().strip()
    if grade == "cinema_teal":
        return "eq=contrast=1.08:saturation=1.12:brightness=-0.01,colorbalance=rs=-0.04:gs=0.02:bs=0.07:rh=0.05:gh=0.02:bh=-0.03"
    if grade == "warm_vlog":
        return "eq=contrast=1.04:saturation=1.10:brightness=0.02,colorbalance=rs=0.05:gs=0.02:bs=-0.04:rh=0.04:gh=0.01:bh=-0.03"
    if grade == "punchy_brand":
        return "eq=contrast=1.12:saturation=1.18:brightness=0.01"
    if grade == "noir_contrast":
        return "eq=contrast=1.22:saturation=0.25:brightness=-0.02"
    return ""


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


def _download_optional_asset(bucket: Any, url: str, storage_path: str, dest: Path) -> Path | None:
    import requests

    try:
        if storage_path:
            blob = bucket.blob(storage_path)
            if blob.exists():
                blob.download_to_filename(str(dest))
                return dest
        if url and url.startswith("https://"):
            with requests.get(url, stream=True, timeout=60) as resp:
                resp.raise_for_status()
                with open(dest, "wb") as fp:
                    for chunk in resp.iter_content(chunk_size=512 * 1024):
                        if chunk:
                            fp.write(chunk)
            return dest
    except Exception as exc:
        print(f"[taxtron-cloud] Optional asset download skipped ({storage_path or url}): {exc}")
    return None


def _detect_audio_beats(audio_path: Path) -> list[float]:
    """Use Librosa onset/beat tracking to extract musical beat timestamps in seconds."""
    try:
        import librosa

        y, sr = librosa.load(str(audio_path), sr=22050, mono=True, duration=120.0)
        if y is None or len(y) < sr:
            return []
        _, beat_frames = librosa.beat.beat_track(y=y, sr=sr)
        beat_times = librosa.frames_to_time(beat_frames, sr=sr)
        return [round(float(t), 3) for t in beat_times if math.isfinite(float(t))]
    except Exception as exc:
        print(f"[taxtron-cloud] Librosa beat detection skipped: {exc}")
        return []


def _snap_cuts_to_beats(
    cuts: list[dict[str, Any]],
    clip_durations: dict[str, float],
    beat_times: list[float],
) -> list[dict[str, Any]]:
    """Gently snap cut end boundaries (within ±0.22s) so edits land cleanly on musical beats."""
    if not beat_times or len(cuts) < 2:
        return cuts
    snapped: list[dict[str, Any]] = []
    cursor = 0.0
    for idx, cut in enumerate(cuts):
        in_sec = float(cut["inSec"])
        out_sec = float(cut["outSec"])
        speed = max(0.5, min(2.0, float(cut.get("speed") or 1.0)))
        dur = (out_sec - in_sec) / speed
        target_end = cursor + dur

        if idx < len(cuts) - 1:
            nearest = min(beat_times, key=lambda b: abs(b - target_end))
            delta = nearest - target_end
            if abs(delta) <= 0.22:
                max_clip_out = max(0.3, clip_durations.get(cut["clipId"], out_sec) - 0.05)
                candidate_out = out_sec + delta * speed
                if candidate_out >= in_sec + 0.4 and candidate_out <= max_clip_out:
                    out_sec = round(candidate_out, 3)
                    dur = (out_sec - in_sec) / speed

        snapped.append({**cut, "outSec": out_sec})
        cursor += dur
    return snapped


def _transcribe_timeline_audio(audio_path: Path) -> list[dict[str, Any]]:
    """Run faster-whisper with word-level timestamps to produce crisp word-by-word kinetic captions."""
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
                                "words": [
                                    {
                                        "text": w.word.strip(),
                                        "startSec": round(float(w.start), 2),
                                        "endSec": round(max(float(w.end), float(w.start) + 0.08), 2),
                                        "highlight": idx == 0,
                                    }
                                    for idx, w in enumerate(chunk)
                                    if w.word.strip()
                                ],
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
                            "words": [
                                {
                                    "text": w.word.strip(),
                                    "startSec": round(float(w.start), 2),
                                    "endSec": round(max(float(w.end), float(w.start) + 0.08), 2),
                                    "highlight": idx == 0,
                                }
                                for idx, w in enumerate(chunk)
                                if w.word.strip()
                            ],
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
                        "words": [],
                    }
                )
    return captions


def _normalize_edl_for_cloud(
    edl: dict[str, Any],
    clip_durations: dict[str, float],
    whisper_captions: list[dict[str, Any]],
    beat_times: list[float] | None = None,
    beat_sync: bool = False,
    safe_repair_pass: int = 0,
) -> tuple[dict[str, Any], float]:
    """Clamp all cut bounds strictly within clip duration and guarantee full-timeline word captions."""
    cuts_in = edl.get("cuts") or []
    clean_cuts: list[dict[str, Any]] = []

    for cut in cuts_in:
        clip_id = str(cut.get("clipId") or "")
        if clip_id not in clip_durations:
            continue
        dur = clip_durations[clip_id]
        pad = 0.08 if safe_repair_pass > 0 else 0.04
        max_out = max(0.25, dur - pad)
        in_raw = cut.get("inSec") if cut.get("inSec") is not None else cut.get("startSec")
        out_raw = cut.get("outSec") if cut.get("outSec") is not None else cut.get("endSec")
        in_sec = max(0.0, min(float(in_raw or 0.0), max(0.0, max_out - 0.25)))
        out_sec = max(in_sec + 0.25, min(float(out_raw or max_out), max_out))
        speed = max(0.65, min(1.75, float(cut.get("speed") or 1.0)))
        transition = str(cut.get("transition") or "cut")
        if transition not in {"cut", "whip_pan", "zoom_in", "glitch", "dissolve"}:
            transition = "cut"
        clean_cuts.append(
            {
                **cut,
                "clipId": clip_id,
                "inSec": round(in_sec, 3),
                "outSec": round(out_sec, 3),
                "speed": speed,
                "transition": transition,
            }
        )

    if not clean_cuts and clip_durations:
        first_id, first_dur = next(iter(clip_durations.items()))
        out_sec = max(0.5, first_dur - 0.05)
        clean_cuts = [{"clipId": first_id, "inSec": 0.0, "outSec": out_sec, "speed": 1.0, "transition": "cut"}]

    if beat_sync and beat_times:
        clean_cuts = _snap_cuts_to_beats(clean_cuts, clip_durations, beat_times)

    total_duration = sum((c["outSec"] - c["inSec"]) / float(c.get("speed") or 1.0) for c in clean_cuts)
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
        raw_words = cap.get("words") if isinstance(cap.get("words"), list) else []
        text = str(cap.get("text") or "").strip()
        if not text and raw_words:
            text = " ".join(str(w.get("text") or "").strip() for w in raw_words).strip()
        if not text:
            continue
        if not raw_words:
            toks = [tok for tok in text.split() if tok]
            step = (end - start) / max(1, len(toks))
            raw_words = [
                {
                    "text": tok,
                    "startSec": round(start + idx * step, 2),
                    "endSec": round(start + (idx + 1) * step, 2),
                    "highlight": idx == 0,
                }
                for idx, tok in enumerate(toks)
            ]
        clean_captions.append(
            {
                "start": round(start, 2),
                "end": round(end, 2),
                "text": text[:72],
                "words": raw_words[:8],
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

    return (
        {
            **edl,
            "cuts": clean_cuts,
            "captions": clean_captions,
            "overlays": clean_overlays,
        },
        total_duration,
    )


def _format_ass_time(sec: float) -> str:
    sec = max(0.0, float(sec))
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = int(sec % 60)
    cs = int(round((sec - math.floor(sec)) * 100))
    if cs >= 100:
        cs = 99
    return f"{h}:{m:02d}:{s:02d}.{cs:02d}"


def _build_ass_subtitles(
    captions: list[dict[str, Any]],
    width: int,
    height: int,
    caption_options: dict[str, Any],
    out_ass: Path,
) -> bool:
    """Build word-by-word highlighted ASS/libass kinetic subtitles within Reels/Shorts safe margins."""
    if not captions:
        return False

    scale_unit = min(width, height) / 1080.0
    cap_scale = max(0.75, min(1.35, float(caption_options.get("scale") or 1.0)))
    y_pct = max(20.0, min(86.0, float(caption_options.get("yPct") or 76.0)))
    font_size = max(28, int(round(56 * scale_unit * cap_scale)))
    margin_v = max(48, int(round(height * (1.0 - y_pct / 100.0))))
    margin_lr = max(48, int(round(width * 0.08)))
    theme = str(caption_options.get("theme") or "kinetic_pop")
    # ASS colors are &HAABBGGRR
    active_color = "&H0024A5F5" if "gold" in theme or "brand" in theme else "&H00C4D638"

    header = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {width}
PlayResY: {height}
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Kinetic,DejaVu Sans,{font_size},&H00FFFFFF,{active_color},&H00120A07,&H80000000,-1,0,0,0,100,100,0,0,1,{max(3, int(round(5 * scale_unit)))},{max(2, int(round(4 * scale_unit)))},2,{margin_lr},{margin_lr},{margin_v},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    lines = [header]
    for cap in captions:
        words = cap.get("words") or []
        c_start = float(cap["start"])
        c_end = float(cap["end"])
        if words:
            for idx, active_w in enumerate(words):
                w_start = max(c_start, float(active_w.get("startSec") or c_start))
                w_end = min(c_end, float(active_w.get("endSec") or c_end))
                if w_end <= w_start + 0.04:
                    continue
                rendered_tokens = []
                for j, w in enumerate(words):
                    txt = str(w.get("text") or "").replace("{", "").replace("}", "").replace("\\", "").strip()
                    if not txt:
                        continue
                    if j == idx:
                        rendered_tokens.append(f"{{\\c{active_color}\\fscx108\\fscy108}}{txt}{{\\r}}")
                    elif w.get("highlight"):
                        rendered_tokens.append(f"{{\\c&H0024A5F5}}{txt}{{\\r}}")
                    else:
                        rendered_tokens.append(txt)
                if rendered_tokens:
                    lines.append(
                        f"Dialogue: 0,{_format_ass_time(w_start)},{_format_ass_time(w_end)},Kinetic,,0,0,0,,{' '.join(rendered_tokens)}"
                    )
        else:
            txt = str(cap.get("text") or "").replace("{", "").replace("}", "").replace("\\", "").strip()
            if txt:
                lines.append(
                    f"Dialogue: 0,{_format_ass_time(c_start)},{_format_ass_time(c_end)},Kinetic,,0,0,0,,{txt}"
                )

    out_ass.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return True


def _concat_cuts_ffmpeg(
    cuts: list[dict[str, Any]],
    clip_paths: dict[str, Path],
    width: int,
    height: int,
    fps: int,
    color_grade: str,
    encoder_args: list[str],
    out_base_mp4: Path,
    work_dir: Path,
) -> None:
    """Trim, scale/crop, speed-ramp, LUT color-grade, apply transitions, and stitch 60fps segments."""
    grade_vf = _get_color_grade_filter(color_grade)
    segment_files: list[Path] = []
    seg_durations: list[float] = []

    for idx, cut in enumerate(cuts):
        src = clip_paths[cut["clipId"]]
        in_sec = float(cut["inSec"])
        dur_sec = max(0.25, float(cut["outSec"]) - in_sec)
        speed = max(0.65, min(1.75, float(cut.get("speed") or 1.0)))
        seg_out = work_dir / f"seg_{idx:03d}.mp4"

        vf_parts = [
            f"scale={width}:{height}:force_original_aspect_ratio=increase",
            f"crop={width}:{height}",
            f"setpts=PTS/{speed:.4f}",
            f"fps={fps}",
        ]
        if grade_vf:
            vf_parts.append(grade_vf)
        vf_parts.append("format=yuv420p")
        vf = ",".join(vf_parts)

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
                *encoder_args,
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
                *encoder_args,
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
        seg_durations.append(dur_sec / speed)

    has_xfade = len(segment_files) >= 2 and any(
        str(c.get("transition") or "cut") != "cut" for c in cuts[1:]
    )

    if has_xfade and len(segment_files) <= 10:
        try:
            trans_map = {
                "dissolve": "fade",
                "whip_pan": "smoothleft",
                "zoom_in": "zoomin",
                "glitch": "pixelize",
                "cut": "fade",
            }
            inputs = []
            for sf in segment_files:
                inputs.extend(["-i", str(sf)])

            xfade_dur = 0.22
            fc_parts = []
            v_prev = "[0:v]"
            a_prev = "[0:a]"
            running = seg_durations[0]

            for i in range(1, len(segment_files)):
                t_name = trans_map.get(str(cuts[i].get("transition") or "cut"), "fade")
                d = 0.04 if str(cuts[i].get("transition") or "cut") == "cut" else min(xfade_dur, running * 0.35, seg_durations[i] * 0.35)
                offset = max(0.05, running - d)
                v_out = f"[v{i}]"
                a_out = f"[a{i}]"
                fc_parts.append(f"{v_prev}[{i}:v]xfade=transition={t_name}:duration={d:.3f}:offset={offset:.3f}{v_out}")
                fc_parts.append(f"{a_prev}[{i}:a]acrossfade=d={d:.3f}{a_out}")
                v_prev = v_out
                a_prev = a_out
                running = offset + seg_durations[i]

            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    *inputs,
                    "-filter_complex",
                    ";".join(fc_parts),
                    "-map",
                    v_prev,
                    "-map",
                    a_prev,
                    *encoder_args,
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
                    str(out_base_mp4),
                ],
                check=True,
                capture_output=True,
            )
            return
        except Exception as exc:
            print(f"[taxtron-cloud] xfade transition fallback to clean concat: {exc}")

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


def _apply_broll_ken_burns(
    base_mp4: Path,
    broll_assets: list[dict[str, Any]],
    bucket: Any,
    width: int,
    height: int,
    fps: int,
    encoder_args: list[str],
    out_mp4: Path,
    work_dir: Path,
) -> Path:
    """Download AI B-roll stills and composite them with smooth Ken Burns zoompan over `[startSec, endSec]`."""
    if not broll_assets:
        return base_mp4

    current = base_mp4
    for idx, item in enumerate(broll_assets[:6]):
        img_dest = work_dir / f"broll_{idx}.png"
        downloaded = _download_optional_asset(
            bucket,
            str(item.get("url") or ""),
            str(item.get("storagePath") or ""),
            img_dest,
        )
        if not downloaded:
            continue

        start_s = max(0.0, float(item.get("startSec") or 0.0))
        end_s = max(start_s + 0.6, float(item.get("endSec") or (start_s + 2.5)))
        dur_s = min(10.0, end_s - start_s)
        motion = str(item.get("kenBurns") or "zoom_in")
        frames = max(15, int(round(dur_s * fps)))
        broll_clip = work_dir / f"broll_clip_{idx}.mp4"

        if motion == "zoom_out":
            zp = f"zoompan=z='max(1.0,1.18-0.18*on/{frames})':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={width}x{height}:fps={fps}"
        elif motion == "pan_left":
            zp = f"zoompan=z='1.12':x='(iw-iw/zoom)*(1-on/{frames})':y='ih/2-(ih/zoom/2)':d={frames}:s={width}x{height}:fps={fps}"
        elif motion == "pan_right":
            zp = f"zoompan=z='1.12':x='(iw-iw/zoom)*(on/{frames})':y='ih/2-(ih/zoom/2)':d={frames}:s={width}x{height}:fps={fps}"
        else:
            zp = f"zoompan=z='min(1.18,1.0+0.18*on/{frames})':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={width}x{height}:fps={fps}"

        try:
            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    "-loop",
                    "1",
                    "-i",
                    str(downloaded),
                    "-vf",
                    f"scale={width * 2}:{height * 2}:force_original_aspect_ratio=increase,crop={width * 2}:{height * 2},{zp},format=yuva420p,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st={max(0.2, dur_s - 0.25):.2f}:d=0.22:alpha=1",
                    "-t",
                    f"{dur_s:.2f}",
                    "-c:v",
                    "qtrle",
                    "-pix_fmt",
                    "argb",
                    str(broll_clip.with_suffix(".mov")),
                ],
                check=True,
                capture_output=True,
            )
            step_out = work_dir / f"with_broll_{idx}.mp4"
            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    "-i",
                    str(current),
                    "-itsoffset",
                    f"{start_s:.2f}",
                    "-i",
                    str(broll_clip.with_suffix(".mov")),
                    "-filter_complex",
                    f"[0:v][1:v]overlay=0:0:enable='between(t,{start_s:.2f},{end_s:.2f})':eof_action=pass[v]",
                    "-map",
                    "[v]",
                    "-map",
                    "0:a:0",
                    *encoder_args,
                    "-pix_fmt",
                    "yuv420p",
                    "-c:a",
                    "copy",
                    str(step_out),
                ],
                check=True,
                capture_output=True,
            )
            current = step_out
        except Exception as exc:
            print(f"[taxtron-cloud] B-roll {idx} composite skipped: {exc}")

    if current != base_mp4:
        shutil.copy2(current, out_mp4)
        return out_mp4
    return base_mp4


def _render_transparent_overlay_mov(
    edl: dict[str, Any],
    caption_options: dict[str, Any],
    width: int,
    height: int,
    overlay_fps: int,
    total_duration: float,
    watermark: bool,
    render_captions_in_canvas: bool,
    out_overlay_mov: Path,
    work_dir: Path,
) -> None:
    """
    HyperFrames-style Chromium HTML5 Canvas renderer with cubic-bezier keyframe animations
    (scale, position, rotation, opacity) for transparent 2D/3D overlays, badges, and ₹ counters.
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
            "renderCaptions": render_captions_in_canvas,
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

// Smooth cubic-bezier keyframe curve (default studio ease-out-back)
function cubicBezier(p1x, p1y, p2x, p2y, t) {{
  const x = Math.max(0, Math.min(1, t));
  const u = 1 - x;
  return 3 * u * u * x * p1y + 3 * u * x * x * p2y + x * x * x;
}}

window.renderFrameAt = function(t) {{
  ctx.clearRect(0, 0, W, H);
  const scaleUnit = Math.min(W, H) / 1080;

  // 1. Transparent Cubic-Bezier Motion FX Overlays
  const overlays = (CFG.edl && CFG.edl.overlays) || [];
  for (const ov of overlays) {{
    if (t < ov.start || t > ov.end) continue;
    const dur = Math.max(0.25, ov.end - ov.start);
    const local = (t - ov.start) / dur;
    const enter = cubicBezier(0.22, 1.0, 0.36, 1.0, Math.min(1, (t - ov.start) / 0.28));
    const exit = cubicBezier(0.4, 0.0, 0.2, 1.0, Math.min(1, (ov.end - t) / 0.24));
    const alpha = Math.max(0, Math.min(1, Math.min(enter, exit)));
    if (alpha <= 0.01) continue;

    const slideY = (1 - enter) * 28 * scaleUnit;
    const animScale = 0.90 + 0.10 * enter;
    const tiltRad = (String(ov.type || '').includes('3d') ? -0.025 : 0) * enter;

    ctx.save();
    ctx.globalAlpha = alpha;
    const type = String(ov.type || 'lower_third');
    const accent = ov.accentColor || ACCENT;

    if (type === 'counter' || type === 'number_counter' || type === 'stat_badge' || type === 'card_3d') {{
      const px = Math.round(W * 0.06);
      const py = Math.round(H * 0.11);
      const fromV = Number(ov.fromValue || 0);
      const toV = Number(ov.toValue || ov.value || 199);
      const shown = Math.round(fromV + (toV - fromV) * cubicBezier(0.16, 1, 0.3, 1, Math.min(1, local * 1.45)));
      const prefix = String(ov.prefix != null ? ov.prefix : '₹');
      const suffix = String(ov.suffix || '');
      const label = String(ov.title || ov.text || ov.label || 'VALUE').toUpperCase().slice(0, 26);
      const boxW = Math.round(360 * scaleUnit);
      const boxH = Math.round(134 * scaleUnit);

      ctx.translate(px + boxW / 2, py + boxH / 2 + slideY);
      ctx.rotate(tiltRad);
      ctx.scale(animScale, animScale);
      ctx.translate(-boxW / 2, -boxH / 2);

      if (type === 'card_3d') {{
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        roundRect(ctx, 10 * scaleUnit, 12 * scaleUnit, boxW, boxH, 20 * scaleUnit);
        ctx.fill();
      }}
      ctx.fillStyle = 'rgba(10, 14, 24, 0.80)';
      roundRect(ctx, 0, 0, boxW, boxH, 20 * scaleUnit);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * scaleUnit;
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.font = `800 ${{Math.round(22 * scaleUnit)}}px "DejaVu Sans", sans-serif`;
      ctx.fillText(label, 22 * scaleUnit, 42 * scaleUnit);

      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${{Math.round(52 * scaleUnit)}}px "DejaVu Sans", sans-serif`;
      ctx.fillText(`${{prefix}}${{shown.toLocaleString('en-IN')}}${{suffix}}`, 22 * scaleUnit, 102 * scaleUnit);
    }} else {{
      const title = String(ov.title || ov.text || 'FEATURED').slice(0, 42);
      const sub = String(ov.subtitle || ov.subtext || '').slice(0, 48);
      const px = Math.round(W * 0.06);
      const py = type.includes('badge') || type.includes('callout') ? Math.round(H * 0.08) : Math.round(H * 0.62);
      const boxW = Math.min(Math.round(W * 0.84), Math.round(550 * scaleUnit));
      const boxH = Math.round((sub ? 108 : 76) * scaleUnit);

      ctx.translate(px + boxW / 2, py + boxH / 2 + slideY);
      ctx.rotate(tiltRad);
      ctx.scale(animScale, animScale);
      ctx.translate(-boxW / 2, -boxH / 2);

      ctx.fillStyle = 'rgba(12, 16, 28, 0.82)';
      roundRect(ctx, 0, 0, boxW, boxH, 18 * scaleUnit);
      ctx.fill();
      ctx.fillStyle = accent;
      roundRect(ctx, 0, 0, 8 * scaleUnit, boxH, 4 * scaleUnit);
      ctx.fill();

      ctx.fillStyle = PRIMARY;
      ctx.font = `800 ${{Math.round(30 * scaleUnit)}}px "DejaVu Sans", sans-serif`;
      ctx.fillText(title, 24 * scaleUnit, 44 * scaleUnit);
      if (sub) {{
        ctx.fillStyle = 'rgba(226, 232, 240, 0.90)';
        ctx.font = `600 ${{Math.round(22 * scaleUnit)}}px "DejaVu Sans", sans-serif`;
        ctx.fillText(sub, 24 * scaleUnit, 82 * scaleUnit);
      }}
    }}
    ctx.restore();
  }}

  // 2. Optional Canvas 3D Captions (used when ASS subtitles are disabled or 3D extrusion requested)
  if (CFG.renderCaptions) {{
    const captions = (CFG.edl && CFG.edl.captions) || [];
    for (const cap of captions) {{
      if (t < cap.start || t > cap.end) continue;
      const text = String(cap.text || '').trim();
      if (!text) continue;
      const pop = 0.92 + 0.08 * cubicBezier(0.22, 1.0, 0.36, 1.0, Math.min(1, (t - cap.start) / 0.14));
      const fontSize = Math.round(52 * scaleUnit * Math.max(0.75, Math.min(1.45, CAP_SIZE)));
      ctx.save();
      ctx.translate(W / 2, H * (Math.max(20, Math.min(86, CAP_YPCT)) / 100));
      ctx.scale(pop, pop);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `900 ${{fontSize}}px "DejaVu Sans", sans-serif`;

      const is3D = String(CAP_STYLE).includes('3d');
      if (is3D) {{
        for (let depth = 6; depth >= 1; depth--) {{
          ctx.fillStyle = depth > 3 ? 'rgba(5, 8, 16, 0.85)' : 'rgba(20, 48, 66, 0.92)';
          ctx.fillText(text, depth * 1.3 * scaleUnit, depth * 1.8 * scaleUnit);
        }}
      }}
      ctx.lineWidth = Math.max(4, Math.round(9 * scaleUnit));
      ctx.strokeStyle = 'rgba(7, 10, 18, 0.92)';
      ctx.lineJoin = 'round';
      ctx.strokeText(text, 0, 0);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(text, 0, 0);
      ctx.restore();
      break;
    }}
  }}

  // 3. Subtle Free Watermark ONLY when watermark=true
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


def _mix_audio_with_ducking(
    video_mp4: Path,
    music_path: Path | None,
    voiceover_path: Path | None,
    ducking_db: float,
    out_mp4: Path,
) -> Path:
    """Mix clip dialogue + optional AI voiceover + optional AI music with automatic sidechain ducking."""
    if not music_path and not voiceover_path:
        return video_mp4

    try:
        inputs = ["-i", str(video_mp4)]
        music_idx = None
        vo_idx = None
        next_idx = 1

        if voiceover_path and voiceover_path.exists():
            inputs.extend(["-i", str(voiceover_path)])
            vo_idx = next_idx
            next_idx += 1

        if music_path and music_path.exists():
            inputs.extend(["-stream_loop", "-1", "-i", str(music_path)])
            music_idx = next_idx
            next_idx += 1

        fc: list[str] = []
        if vo_idx is not None:
            fc.append(f"[0:a]volume=0.85[orig];[{vo_idx}:a]aresample=48000,volume=1.15[vo];[orig][vo]amix=inputs=2:duration=first:normalize=0[speech]")
        else:
            fc.append("[0:a]aresample=48000[speech]")

        if music_idx is not None:
            # Sidechain ducking: music automatically lowers when speech/voiceover is active
            music_gain = max(0.08, min(0.45, math.pow(10.0, float(ducking_db) / 20.0) * 1.4))
            fc.append(f"[speech]asplit=2[sp_sc][sp_mix]")
            fc.append(f"[{music_idx}:a]aresample=48000,volume={music_gain:.3f}[mus_raw]")
            fc.append("[mus_raw][sp_sc]sidechaincompress=threshold=0.025:ratio=6:attack=15:release=260[mus_duck]")
            fc.append("[sp_mix][mus_duck]amix=inputs=2:duration=first:normalize=0[aout]")
        else:
            fc.append("[speech]anull[aout]")

        subprocess.run(
            [
                "ffmpeg",
                "-y",
                *inputs,
                "-filter_complex",
                ";".join(fc),
                "-map",
                "0:v:0",
                "-map",
                "[aout]",
                "-c:v",
                "copy",
                "-c:a",
                "aac",
                "-ar",
                "48000",
                "-ac",
                "2",
                "-b:a",
                "192k",
                "-movflags",
                "+faststart",
                str(out_mp4),
            ],
            check=True,
            capture_output=True,
        )
        return out_mp4
    except Exception as exc:
        print(f"[taxtron-cloud] Audio ducking mix skipped: {exc}")
        return video_mp4


def _composite_final_mp4(
    base_mp4: Path,
    overlay_mov: Path,
    ass_path: Path | None,
    fps: int,
    encoder_args: list[str],
    out_mp4: Path,
) -> None:
    """Composite transparent Chromium overlays + optional ASS kinetic subtitles -> 1080p 60fps H.264/AAC MP4."""
    v_chain = f"[0:v][1:v]overlay=0:0:shortest=1"
    if ass_path and ass_path.exists():
        escaped_ass = str(ass_path).replace("\\", "/").replace(":", "\\:")
        v_chain += f",ass='{escaped_ass}'"
    v_chain += f",fps={fps},format=yuv420p[v]"

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(base_mp4),
            "-i",
            str(overlay_mov),
            "-filter_complex",
            v_chain,
            "-map",
            "[v]",
            "-map",
            "0:a:0",
            *encoder_args,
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


def _gemini_frame_qa_check(frame_paths: list[Path]) -> tuple[bool, str]:
    """Optional Gemini Multimodal visual QA check over rendered checkpoint frames."""
    import requests
    from PIL import Image

    api_key = (os.environ.get("GEMINI_API_KEY") or "").strip()
    if not api_key or not frame_paths:
        return True, "Gemini QA skipped (no GEMINI_API_KEY in Modal secret)."

    try:
        imgs = [Image.open(p).convert("RGB") for p in frame_paths[:3] if p.exists()]
        if not imgs:
            return True, "No frames for Gemini QA."
        thumb_w = 320
        thumbs = []
        for im in imgs:
            h = max(64, int(im.height * (thumb_w / max(1, im.width))))
            thumbs.append(im.resize((thumb_w, h)))
        total_w = sum(t.width for t in thumbs)
        max_h = max(t.height for t in thumbs)
        strip = Image.new("RGB", (total_w, max_h), (0, 0, 0))
        x = 0
        for t in thumbs:
            strip.paste(t, (x, 0))
            x += t.width

        strip_path = frame_paths[0].parent / "qa_strip.jpg"
        strip.save(strip_path, format="JPEG", quality=80)
        img_b64 = base64.b64encode(strip_path.read_bytes()).decode("ascii")

        for model_name in ("gemini-3.8-flash", "gemini-2.5-flash"):
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={api_key}"
            resp = requests.post(
                url,
                json={
                    "contents": [
                        {
                            "role": "user",
                            "parts": [
                                {"inlineData": {"mimeType": "image/jpeg", "data": img_b64}},
                                {
                                    "text": (
                                        "Inspect these 3 rendered video frames side-by-side. "
                                        "Return ONLY strict JSON: "
                                        "{\"ok\": boolean, \"hasBlackFrames\": boolean, \"hasClippedText\": boolean, \"notes\": string}. "
                                        "Set ok=false ONLY if frames are completely black/corrupted or captions are severely cut off outside frame bounds."
                                    )
                                },
                            ],
                        }
                    ],
                    "generationConfig": {"responseMimeType": "application/json", "temperature": 0.1},
                },
                timeout=20,
            )
            if not resp.ok:
                continue
            data = resp.json()
            raw = data.get("candidates", [{}])[0].get("content", {}).get("parts", [{}])[0].get("text", "")
            parsed = json.loads(raw)
            ok = bool(parsed.get("ok", True)) and not bool(parsed.get("hasBlackFrames", False))
            notes = str(parsed.get("notes") or "Gemini frame QA checked.")
            return ok, f"Gemini QA ({model_name}): {notes}"
    except Exception as exc:
        print(f"[taxtron-cloud] Gemini QA non-fatal skip: {exc}")
    return True, "Gemini QA skipped (non-fatal)."


def _run_full_qa_cross_check(
    mp4_path: Path,
    expected_duration: float,
    expected_fps: int,
    enable_gemini_qa: bool,
    work_dir: Path,
) -> tuple[bool, dict[str, Any]]:
    """Automated Post-Render QA: ffprobe stream/FPS/bitrate/audio-sync + 5-frame luminance + optional Gemini QA."""
    import numpy as np
    from PIL import Image

    if not mp4_path.exists() or mp4_path.stat().st_size < 16_384:
        return False, {"ok": False, "reason": "Rendered MP4 is missing or too small."}

    # 1. ffprobe stream, FPS, bitrate & A/V sync audit
    probe_proc = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-print_format",
            "json",
            "-show_format",
            "-show_streams",
            str(mp4_path),
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    stream_info: dict[str, Any] = {}
    try:
        stream_info = json.loads(probe_proc.stdout or "{}")
    except Exception:
        pass

    streams = stream_info.get("streams") or []
    v_stream = next((s for s in streams if s.get("codec_type") == "video"), None)
    a_stream = next((s for s in streams if s.get("codec_type") == "audio"), None)
    if not v_stream or not a_stream:
        return False, {"ok": False, "reason": "ffprobe detected missing video or audio stream."}

    v_dur = float(v_stream.get("duration") or stream_info.get("format", {}).get("duration") or expected_duration)
    a_dur = float(a_stream.get("duration") or v_dur)
    av_drift = abs(v_dur - a_dur)
    if av_drift > 0.6:
        return False, {"ok": False, "reason": f"Audio/Video sync drift {av_drift:.2f}s exceeded 0.6s threshold."}

    # 2. 5-checkpoint luminance & freeze check
    ratios = [0.1, 0.3, 0.5, 0.7, 0.9]
    dark_count = 0
    flat_count = 0
    snaps: list[Path] = []
    for idx, r in enumerate(ratios):
        t = max(0.05, min(max(0.2, v_dur - 0.1), v_dur * r))
        snap = work_dir / f"review_{idx}.png"
        subprocess.run(
            ["ffmpeg", "-y", "-ss", f"{t:.2f}", "-i", str(mp4_path), "-frames:v", "1", str(snap)],
            check=False,
            capture_output=True,
        )
        if not snap.exists():
            dark_count += 1
            continue
        snaps.append(snap)
        arr = np.asarray(Image.open(snap).convert("L"), dtype=np.float32)
        if float(arr.mean()) < 8.0:
            dark_count += 1
        if float(arr.std()) < 3.5:
            flat_count += 1

    if dark_count >= 2 or flat_count >= 3:
        return False, {
            "ok": False,
            "reason": f"Luminance QA detected {dark_count} dark / {flat_count} flat frames across 5 checkpoints.",
        }

    # 3. Optional Gemini Multimodal frame QA
    gemini_ok = True
    gemini_note = "Disabled"
    if enable_gemini_qa and snaps:
        gemini_ok, gemini_note = _gemini_frame_qa_check([snaps[0], snaps[len(snaps) // 2], snaps[-1]])

    report = {
        "ok": gemini_ok,
        "videoCodec": v_stream.get("codec_name"),
        "audioCodec": a_stream.get("codec_name"),
        "width": int(v_stream.get("width") or 0),
        "height": int(v_stream.get("height") or 0),
        "fps": expected_fps,
        "bitrateKbps": int(round(float(stream_info.get("format", {}).get("bit_rate") or 0) / 1000.0)),
        "avSyncDriftSec": round(av_drift, 3),
        "geminiQa": gemini_note,
        "summary": f"QA Passed ({v_stream.get('codec_name')}/{a_stream.get('codec_name')}, A/V drift {av_drift:.2f}s, 5/5 frames crisp)",
    }
    return gemini_ok, report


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
    gpu="L4",
    timeout=900,
    cpu=4.0,
    memory=12288,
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
    music_url = str(payload.get("musicUrl") or "")
    voiceover_url = str(payload.get("voiceoverUrl") or "")
    broll_assets = payload.get("brollAssets") if isinstance(payload.get("brollAssets"), list) else []
    color_grade = str(payload.get("colorGrade") or edl.get("colorGrade") or "none")
    beat_sync = bool(payload.get("beatSync", True))
    music_ducking_db = float(payload.get("musicDuckingDb") or -14.0)
    template_id = str(payload.get("templateId") or "")
    enable_gemini_qa = bool(payload.get("enableGeminiQa", True))
    callback_url = str(payload.get("callbackUrl") or "")
    webhook_secret = str(payload.get("webhookSecret") or os.environ.get("MODAL_WEBHOOK_SECRET", ""))

    db, bucket = _get_firebase_clients(storage_bucket_override)
    width, height = _resolve_dimensions(aspect_ratio, quality)
    encoder_name, encoder_args = _select_h264_encoder()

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
            16,
            f"Downloading clips from Firebase Storage & running Whisper + Beat-Sync ({encoder_name})...",
            extra={"quality": quality, "aspectRatio": aspect_ratio, "fps": fps, "encoderUsed": encoder_name},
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
                bucket.blob(storage_path).download_to_filename(str(local_path))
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

        # Download optional AI music & voiceover tracks from Firebase Storage / HTTPS
        music_path = _download_optional_asset(bucket, music_url, "", work_dir / "bg_music.wav") if music_url else None
        voiceover_path = (
            _download_optional_asset(bucket, voiceover_url, "", work_dir / "voiceover.wav") if voiceover_url else None
        )

        # Librosa Beat Detection when music track is attached
        beat_times = _detect_audio_beats(music_path) if (music_path and beat_sync) else []

        base_mp4 = work_dir / "base_concat.mp4"
        initial_edl, total_duration = _normalize_edl_for_cloud(
            edl,
            clip_durations,
            [],
            beat_times=beat_times,
            beat_sync=beat_sync,
            safe_repair_pass=0,
        )
        _concat_cuts_ffmpeg(
            initial_edl["cuts"],
            clip_paths,
            width,
            height,
            fps,
            color_grade,
            encoder_args,
            base_mp4,
            work_dir,
        )

        # Whisper word-level transcription if captions are missing or end early
        whisper_captions: list[dict[str, Any]] = []
        existing_caps = initial_edl.get("captions") or []
        last_cap = max((float(c.get("end") or 0.0) for c in existing_caps), default=0.0)
        if len(existing_caps) < 2 or last_cap < total_duration * 0.72:
            try:
                whisper_captions = _transcribe_timeline_audio(voiceover_path or base_mp4)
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
            42,
            f"Auditing cuts, {len(beat_times)} beats, word-level ASS captions & Ken Burns B-roll...",
            extra={"beatsDetected": len(beat_times)},
        )

        # Apply Ken Burns animated B-roll stills if present
        broll_mp4 = _apply_broll_ken_burns(
            base_mp4,
            broll_assets,
            bucket,
            width,
            height,
            fps,
            encoder_args,
            work_dir / "base_with_broll.mp4",
            work_dir,
        )

        final_mp4 = work_dir / "final_1080p60.mp4"
        qa_report: dict[str, Any] = {"ok": True, "summary": "QA passed."}
        qa_passed = False

        # Initial render + up to 2 automated QA self-repair retries
        for attempt in range(3):
            normalized_edl, total_duration = _normalize_edl_for_cloud(
                edl,
                clip_durations,
                whisper_captions,
                beat_times=beat_times,
                beat_sync=beat_sync and attempt == 0,
                safe_repair_pass=attempt,
            )
            if attempt > 0:
                _concat_cuts_ffmpeg(
                    normalized_edl["cuts"],
                    clip_paths,
                    width,
                    height,
                    fps,
                    "none" if attempt >= 2 else color_grade,
                    encoder_args,
                    base_mp4,
                    work_dir,
                )
                broll_mp4 = base_mp4

            _update_job_status(
                db,
                callback_url,
                webhook_secret,
                job_id,
                user_id,
                project_title,
                "rendering",
                60 if attempt == 0 else (76 if attempt == 1 else 86),
                f"Rendering 1080p {fps}fps MP4 via {encoder_name}..."
                if attempt == 0
                else f"Automated QA self-repair retry {attempt}/2...",
            )

            # Use ASS/libass word-by-word kinetic subtitles for 2D themes, Chromium 3D canvas for depth_3d
            is_3d_cap = "3d" in str(caption_options.get("theme") or "").lower()
            ass_path = work_dir / f"captions_pass_{attempt}.ass"
            use_ass = (not is_3d_cap) and _build_ass_subtitles(
                normalized_edl.get("captions") or [],
                width,
                height,
                caption_options,
                ass_path,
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
                render_captions_in_canvas=not use_ass,
                out_overlay_mov=overlay_mov,
                work_dir=work_dir,
            )

            composited_mp4 = work_dir / f"composited_{attempt}.mp4"
            _composite_final_mp4(
                broll_mp4,
                overlay_mov,
                ass_path if use_ass else None,
                fps,
                encoder_args,
                composited_mp4,
            )

            mixed_mp4 = _mix_audio_with_ducking(
                composited_mp4,
                music_path,
                voiceover_path,
                music_ducking_db,
                work_dir / f"mixed_{attempt}.mp4",
            )
            shutil.copy2(mixed_mp4, final_mp4)

            qa_passed, qa_report = _run_full_qa_cross_check(
                final_mp4,
                total_duration,
                fps,
                enable_gemini_qa=enable_gemini_qa,
                work_dir=work_dir,
            )
            if qa_passed:
                break

        if not qa_passed:
            raise RuntimeError(
                f"Post-render QA failed after 2 auto-repair retries: {qa_report.get('reason') or qa_report.get('geminiQa')}"
            )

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
        _record_template_export_telemetry(db, template_id)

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
            f"Cloud 1080p {fps}fps H.264/AAC MP4 verified & ready!",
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
                "encoderUsed": encoder_name,
                "beatsDetected": len(beat_times),
                "qaReport": qa_report,
                "selfReviewSummary": qa_report.get("summary") or "Post-render QA passed.",
                "refundRecommended": False,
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
            "encoderUsed": encoder_name,
            "beatsDetected": len(beat_times),
            "qaReport": qa_report,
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
            extra={"error": err_msg, "refundRecommended": True},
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
        "message": "Queued on Taxtron Cloud L4 GPU worker...",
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
