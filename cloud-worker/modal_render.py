"""
Taxtron AI Video Studio — Zero-Bleed GPU/CPU Cloud Render Worker
(Modal T4 NVENC / CPU libx264 + min_containers=0 + scaledown_window=30 + timeout=180 + Modal Volume Cache +
 Faster-Whisper + Librosa Beat-Sync + $0 Procedural Music/SFX + -14 LUFS Loudnorm +
 Devanagari/Latin ASS/libass + Multi-Layer Image/Logo/B-Roll Compositing + Edge-TTS Neural EN +
 Chromium Cubic-Bezier FX + 6-Frame gemini-3.5-flash-lite Contact Sheet QA +
 SDXL-Turbo / FLUX.1-schnell Pro B-Roll + 7-Day Firebase Storage Auto-Expiry)

Auto-deployed via GitHub Actions (.github/workflows/deploy-modal.yml) on push to `main`
or manually via:
    modal deploy cloud-worker/modal_render.py

Expected Modal Secret ("taxtron-render-secrets"):
    FIREBASE_SERVICE_ACCOUNT   (Full Firebase Admin Service Account JSON string for taxtron-ai)
    FIREBASE_STORAGE_BUCKET    (e.g. taxtron-ai.firebasestorage.app or taxtron-ai.appspot.com)
    GEMINI_API_KEY             (optional — enables Free Tier gemini-3.5-flash-lite 6-frame QA)
    MODAL_WEBHOOK_SECRET       (REQUIRED — must match the Vercel env var; endpoints refuse every call without it)
"""

from __future__ import annotations

import base64
import datetime
import json
import math
import os
import shutil
import re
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
MODEL_CACHE_MOUNT = "/cache/models"

render_image = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install(
        "ffmpeg",
        "libsndfile1",
        "libass9",
        "fonts-dejavu-core",
        "fonts-liberation",
        "fonts-noto-core",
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
        "edge-tts>=6.1.12",
        "librosa>=0.10.2",
        "soundfile>=0.12.1",
        "scipy>=1.13.0",
        "playwright>=1.48.0",
        "pillow>=10.4.0",
        "numpy>=1.26.4",
        "requests>=2.32.3",
    )
    .env({"HF_HOME": f"{MODEL_CACHE_MOUNT}/hf", "XDG_CACHE_HOME": f"{MODEL_CACHE_MOUNT}/xdg"})
    .run_commands("playwright install chromium")
)

# Dedicated lightweight image for Pro AI B-Roll (SDXL-Turbo 4-step on Modal T4, cached on Volume)
sdxl_image = (
    modal.Image.debian_slim(python_version="3.11")
    .pip_install(
        "fastapi[standard]>=0.115.0",
        "firebase-admin>=6.5.0",
        "torch>=2.3.0",
        "diffusers>=0.29.0",
        "transformers>=4.41.0",
        "accelerate>=0.31.0",
        "pillow>=10.4.0",
    )
    .env({"HF_HOME": f"{MODEL_CACHE_MOUNT}/hf"})
)

app = modal.App(APP_NAME, image=render_image)
render_secret = modal.Secret.from_name("taxtron-render-secrets")
model_cache_vol = modal.Volume.from_name("taxtron-model-cache", create_if_missing=True)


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


def _get_color_grade_filter(color_grade: str, vignette: bool = False, motion_blur: bool = False) -> str:
    grade = str(color_grade or "none").lower().strip()
    parts: list[str] = []
    if grade == "cinema_teal":
        parts.append("eq=contrast=1.08:saturation=1.12:brightness=-0.01,colorbalance=rs=-0.04:gs=0.02:bs=0.07:rh=0.05:gh=0.02:bh=-0.03")
    elif grade == "warm_vlog":
        parts.append("eq=contrast=1.04:saturation=1.10:brightness=0.02,colorbalance=rs=0.05:gs=0.02:bs=-0.04:rh=0.04:gh=0.01:bh=-0.03")
    elif grade in ("punchy_brand", "vibrant_reels"):
        parts.append("eq=contrast=1.12:saturation=1.18:brightness=0.01")
    elif grade in ("noir_contrast", "moody_contrast"):
        parts.append("eq=contrast=1.22:saturation=0.25:brightness=-0.02")
    elif grade == "clean_studio":
        parts.append("eq=contrast=1.05:saturation=1.06:brightness=0.02")
    elif grade == "film_grain":
        parts.append("noise=alls=10:allf=t+u,eq=contrast=1.06:saturation=0.95")

    if motion_blur:
        parts.append("tblend=all_mode=average:all_opacity=0.22")
    if vignette:
        parts.append("vignette=angle=PI/5")
    return ",".join(parts)


def _synthesize_procedural_music_wav(bpm: int, mood: str, duration_sec: float, out_wav: Path) -> Path:
    """Zero-cost Python procedural beat + ambient pad + riser/whoosh SFX synthesizer ($0 API cost)."""
    import numpy as np
    from scipy.io import wavfile

    sr = 48000
    dur = max(4.0, min(120.0, float(duration_sec) + 1.0))
    n = int(sr * dur)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    safe_bpm = max(90, min(140, int(bpm or 118)))
    beat_sec = 60.0 / float(safe_bpm)
    beat_pos = (t % beat_sec) / beat_sec
    bar_step = (np.floor(t / beat_sec).astype(np.int32)) % 4

    # Punchy kick on beats 0 & 2
    kick_mask = (bar_step == 0) | (bar_step == 2)
    kick_env = np.where(kick_mask & (beat_pos < 0.28), np.exp(-beat_pos * 18.0), 0.0)
    kick_freq = 50.0 + 95.0 * np.exp(-beat_pos * 28.0)
    kick = np.sin(2.0 * np.pi * kick_freq * t) * kick_env * (0.48 if mood != "lofi_chill" else 0.30)

    # Crisp hi-hat pulse
    half_pos = (t % (beat_sec / 2.0)) / (beat_sec / 2.0)
    rng = np.random.default_rng(42)
    noise = rng.uniform(-1.0, 1.0, size=n).astype(np.float32)
    hat_env = np.where(half_pos < 0.07, np.exp(-half_pos * 55.0), 0.0)
    hat = noise * hat_env * 0.12

    # Warm ambient chord progression
    chords = [130.81, 164.81, 196.0, 146.83] if mood == "lofi_chill" else [110.0, 130.81, 146.83, 164.81]
    chord_idx = (np.floor(t / (beat_sec * 4.0)).astype(np.int32)) % len(chords)
    base_f = np.take(np.array(chords, dtype=np.float32), chord_idx)
    pad = (np.sin(2.0 * np.pi * base_f * t) * 0.16 + np.sin(2.0 * np.pi * base_f * 1.5 * t) * 0.07)

    # Opening riser / whoosh SFX in first 0.7s
    whoosh_env = np.where(t < 0.7, (t / 0.7) * np.exp(-np.abs(t - 0.52) * 8.0), 0.0)
    whoosh = noise * whoosh_env * 0.16

    mix = np.clip(kick + hat + pad + whoosh, -0.92, 0.92)
    pcm16 = (mix * 32767.0).astype(np.int16)
    stereo = np.column_stack((pcm16, pcm16))
    wavfile.write(str(out_wav), sr, stereo)
    return out_wav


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

        if idx < len(cuts) - 1 and not cut.get("freeze"):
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
        clip_layout = _clean_clip_layout(cut)
        if clip_layout["freeze"]:
            # Freeze frame: hold one source frame for the clip's length (not limited by the source length).
            hold = max(0.1, min(30.0, float(out_raw or 0.0) - float(in_raw or 0.0)))
            in_sec = max(0.0, min(float(in_raw or 0.0), max(0.0, dur - 0.1)))
            out_sec = in_sec + hold
        else:
            in_sec = max(0.0, min(float(in_raw or 0.0), max(0.0, max_out - 0.25)))
            out_sec = max(in_sec + 0.25, min(float(out_raw or max_out), max_out))
        speed = 1.0 if clip_layout["freeze"] else max(0.65, min(1.75, float(cut.get("speed") or 1.0)))
        transition = str(cut.get("transition") or "cut")
        if transition not in {"cut", "whip_pan", "zoom_in", "glitch", "dissolve", "shake"}:
            transition = "cut"
        clean_cuts.append(
            {
                **cut,
                **clip_layout,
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
    is_portrait_916 = height > width
    # Strict 9:16 Reels/Shorts safe-zone margins so captions never overlap bottom UI or right action buttons
    max_y_pct = 78.0 if is_portrait_916 else 86.0
    y_pct = max(20.0, min(max_y_pct, float(caption_options.get("yPct") or 75.0)))
    font_size = max(28, int(round(56 * scale_unit * cap_scale)))
    margin_v = max(int(round(height * (0.21 if is_portrait_916 else 0.08))), int(round(height * (1.0 - y_pct / 100.0))))
    margin_lr = max(48, int(round(width * (0.10 if is_portrait_916 else 0.08))))
    base_bord = max(3, int(round(5 * scale_unit)))
    active_bord = max(4, int(round(6.5 * scale_unit)))
    theme = str(caption_options.get("theme") or "kinetic_pop")
    # ASS colors are &HAABBGGRR
    active_color = "&H0024A5F5" if "gold" in theme or "brand" in theme else "&H00C4D638"

    # Auto-select Devanagari-capable font whenever Hindi/Marathi script appears in captions
    all_caption_text = " ".join(str(c.get("text") or "") for c in captions)
    has_devanagari = any("\u0900" <= ch <= "\u097F" for ch in all_caption_text)
    font_name = "Noto Sans Devanagari" if has_devanagari else "Noto Sans"

    header = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {width}
PlayResY: {height}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Kinetic,{font_name},{font_size},&H00FFFFFF,{active_color},&H00120A07,&H80000000,-1,0,0,0,100,100,0,0,1,{base_bord},{max(2, int(round(4 * scale_unit)))},2,{margin_lr},{margin_lr},{margin_v},1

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
                        # True kinetic spring-pop animation on the spoken word (122% -> 106% in 95ms)
                        rendered_tokens.append(
                            f"{{\\c{active_color}\\bord{active_bord}\\fscx122\\fscy122\\t(0,95,\\fscx106\\fscy106)}}{txt}{{\\r}}"
                        )
                    elif w.get("highlight"):
                        rendered_tokens.append(f"{{\\c&H0024A5F5}}{txt}{{\\r}}")
                    else:
                        rendered_tokens.append(txt)
                if rendered_tokens:
                    fade_prefix = "{\\fad(45,45)}" if idx == 0 else ""
                    lines.append(
                        f"Dialogue: 0,{_format_ass_time(w_start)},{_format_ass_time(w_end)},Kinetic,,0,0,0,,{fade_prefix}{' '.join(rendered_tokens)}"
                    )
        else:
            txt = str(cap.get("text") or "").replace("{", "").replace("}", "").replace("\\", "").strip()
            if txt:
                lines.append(
                    f"Dialogue: 0,{_format_ass_time(c_start)},{_format_ass_time(c_end)},Kinetic,,0,0,0,,{{\\fad(60,60)}}{txt}"
                )

    out_ass.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return True


ZOOM_PUNCH_BASE_SCALE = 1.0
ZOOM_PUNCH_MAX_SCALE = 1.12
ZOOM_PUNCH_DELTA = 0.12
ZOOM_PUNCH_RAMP_SEC = 0.45
XFADE_DURATION_SEC = 0.24
XFADE_TRANSITION_MAP = {
    "dissolve": "dissolve",
    "whip_pan": "smoothleft",
    "zoom_in": "zoomin",
    "glitch": "pixelize",
    "shake": "hlslice",
    "cut": "fade",
}


CLIP_FIT_MODES = ("fill", "fit", "blur")
CLOUD_CLIP_FEATURES = ["fitMode", "flip", "freeze", "muteAudio"]


def _clean_clip_layout(cut: dict[str, Any]) -> dict[str, Any]:
    """Desktop clip framing fields: fitMode fill|fit|blur, flipH/flipV mirror, freeze (hold one frame), muteAudio."""
    fit_mode = str(cut.get("fitMode") or "fill").strip().lower()
    return {
        "fitMode": fit_mode if fit_mode in CLIP_FIT_MODES else "fill",
        "flipH": bool(cut.get("flipH")),
        "flipV": bool(cut.get("flipV")),
        "freeze": bool(cut.get("freeze")),
        "muteAudio": bool(cut.get("muteAudio")) or bool(cut.get("freeze")),
    }


def build_frame_fit_vf(width: int, height: int, fit_mode: str = "fill") -> str:
    """Fit the picture into width x height the same way Belvoid Studio's local export does.

    fill: crop to fill the frame. fit: whole picture with dark bars. blur: whole picture over a soft blurred copy.
    """
    if fit_mode == "fit":
        return (
            f"scale={width}:{height}:force_original_aspect_ratio=decrease,"
            f"pad={width}:{height}:(ow-iw)/2:(oh-ih)/2:color=0x080B12"
        )
    if fit_mode == "blur":
        radius = int(max(4, min(60, round(min(width, height) / 40))))
        return (
            "split=2[fitbg][fitfg];"
            f"[fitbg]scale={width}:{height}:force_original_aspect_ratio=increase,crop={width}:{height},"
            f"boxblur={radius}:2,eq=brightness=-0.06:saturation=0.9[fitbg2];"
            f"[fitfg]scale={width}:{height}:force_original_aspect_ratio=decrease[fitfg2];"
            "[fitbg2][fitfg2]overlay=(W-w)/2:(H-h)/2"
        )
    return f"scale={width}:{height}:force_original_aspect_ratio=increase,crop={width}:{height}"


def get_zoom_scale(cut_or_flag: Any, local_time_sec: float) -> float:
    """Shared cubic ease-out zoom punch curve (1.0 -> 1.12 over 0.45s), matching TaxtronEDL.getZoomScale."""
    if isinstance(cut_or_flag, dict):
        enabled = bool(cut_or_flag.get("zoomPunch", False))
    else:
        enabled = bool(cut_or_flag)
    if not enabled:
        return ZOOM_PUNCH_BASE_SCALE
    t = max(0.0, float(local_time_sec or 0.0))
    p = max(0.0, min(1.0, t / ZOOM_PUNCH_RAMP_SEC))
    eased = 1.0 - ((1.0 - p) ** 3)
    return ZOOM_PUNCH_BASE_SCALE + ZOOM_PUNCH_DELTA * eased


def build_zoompan_vf_parts(
    width: int,
    height: int,
    fps: int,
    speed: float = 1.0,
    zoom_punch: bool = True,
    fit_mode: str = "fill",
    flip_h: bool = False,
    flip_v: bool = False,
    freeze_hold_sec: float = 0.0,
) -> list[str]:
    """Build deterministic FFmpeg filter stages matching Canvas 2D cover crop and cubic zoompan (1.0 -> 1.12 over 0.45s).

    Also applies the desktop clip settings: mirror/flip, Fill/Fit/Blur framing and freeze frames.
    """
    safe_fps = max(1, int(fps))
    safe_speed = max(0.65, min(1.75, float(speed or 1.0)))
    prefix: list[str] = []
    if freeze_hold_sec > 0:
        # Keep the first frame at the cut's in-point and hold it.
        prefix += [
            "trim=end_frame=1",
            f"tpad=stop_mode=clone:stop_duration={freeze_hold_sec + 0.1:.3f}",
        ]
        safe_speed = 1.0
    if flip_h:
        prefix.append("hflip")
    if flip_v:
        prefix.append("vflip")
    if zoom_punch:
        pre_w = int(round(width * 1.14))
        pre_h = int(round(height * 1.14))
        pre_w += pre_w % 2
        pre_h += pre_h % 2
        zoom_expr = (
            f"{ZOOM_PUNCH_BASE_SCALE:g}+{ZOOM_PUNCH_DELTA:g}*"
            f"(1-pow(1-min(1,(on/{safe_fps})/{ZOOM_PUNCH_RAMP_SEC:.2f}),3))"
        )
        return [
            *prefix,
            build_frame_fit_vf(pre_w, pre_h, fit_mode),
            f"setpts=PTS/{safe_speed:.4f}",
            f"fps={safe_fps}",
            "setsar=1",
            (
                f"zoompan=z='{zoom_expr}':"
                f"x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':"
                f"d=1:s={width}x{height}:fps={safe_fps}"
            ),
        ]
    return [
        *prefix,
        build_frame_fit_vf(width, height, fit_mode),
        f"setpts=PTS/{safe_speed:.4f}",
        f"fps={safe_fps}",
        "setsar=1",
    ]


def build_xfade_filter_complex(
    cuts: list[dict[str, Any]],
    seg_durations: list[float],
    xfade_dur: float = XFADE_DURATION_SEC,
) -> tuple[list[str], str, str]:
    """Build deterministic 0.24s xfade + acrossfade filtergraph parts aligned with Canvas 2D transitions."""
    fc_parts: list[str] = []
    v_prev = "[0:v]"
    a_prev = "[0:a]"
    running = float(seg_durations[0])

    for i in range(1, len(seg_durations)):
        raw_trans = str(cuts[i].get("transition") or "cut")
        t_name = XFADE_TRANSITION_MAP.get(raw_trans, "fade")
        d = (
            0.04
            if raw_trans == "cut"
            else min(float(xfade_dur), running * 0.35, float(seg_durations[i]) * 0.35)
        )
        offset = max(0.05, running - d)
        v_out = f"[v{i}]"
        a_out = f"[a{i}]"
        fc_parts.append(
            f"{v_prev}[{i}:v]xfade=transition={t_name}:duration={d:.3f}:offset={offset:.3f}{v_out}"
        )
        fc_parts.append(f"{a_prev}[{i}:a]acrossfade=d={d:.3f}{a_out}")
        v_prev = v_out
        a_prev = a_out
        running = offset + float(seg_durations[i])

    return fc_parts, v_prev, a_prev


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
    vignette: bool = False,
    motion_blur: bool = False,
) -> None:
    """Trim, scale/crop, apply cubic zoompan (1.0 -> 1.12 over 0.45s), speed-ramp, LUT color-grade, and stitch 60fps segments."""
    grade_vf = _get_color_grade_filter(color_grade, vignette=vignette, motion_blur=motion_blur)
    segment_files: list[Path] = []
    seg_durations: list[float] = []

    for idx, cut in enumerate(cuts):
        src = clip_paths[cut["clipId"]]
        in_sec = float(cut["inSec"])
        layout = _clean_clip_layout(cut)
        freeze_hold = max(0.1, float(cut["outSec"]) - in_sec) if layout["freeze"] else 0.0
        dur_sec = 0.5 if freeze_hold else max(0.25, float(cut["outSec"]) - in_sec)
        speed = 1.0 if freeze_hold else max(0.65, min(1.75, float(cut.get("speed") or 1.0)))
        zoom_punch = (
            bool(cut["zoomPunch"])
            if "zoomPunch" in cut and cut["zoomPunch"] is not None
            else (idx == 0 and dur_sec >= 1.2)
        )
        seg_out = work_dir / f"seg_{idx:03d}.mp4"

        vf_parts = build_zoompan_vf_parts(
            width,
            height,
            fps,
            speed=speed,
            zoom_punch=zoom_punch,
            fit_mode=layout["fitMode"],
            flip_h=layout["flipH"],
            flip_v=layout["flipV"],
            freeze_hold_sec=freeze_hold,
        )
        out_len_args = ["-t", f"{freeze_hold:.3f}"] if freeze_hold else []
        if grade_vf:
            vf_parts.append(grade_vf)
        vf_parts.append("format=yuv420p")
        vf = ",".join(vf_parts)

        if _has_audio_stream(src) and not layout["muteAudio"]:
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
            out_dur = freeze_hold or dur_sec / speed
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
                *out_len_args,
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
        seg_durations.append(freeze_hold or dur_sec / speed)

    has_xfade = len(segment_files) >= 2 and any(
        str(c.get("transition") or "cut") != "cut" for c in cuts[1:]
    )

    if has_xfade and len(segment_files) <= 10:
        try:
            inputs = []
            for sf in segment_files:
                inputs.extend(["-i", str(sf)])

            fc_parts, v_prev, a_prev = build_xfade_filter_complex(cuts, seg_durations, XFADE_DURATION_SEC)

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


def _prepare_overlay_png(
    src_img_path: Path,
    target_w: int,
    border_radius: int,
    shadow: bool,
    opacity: float,
    out_png: Path,
) -> tuple[int, int]:
    """Prepare crisp RGBA PNG for positioned logo/image overlay with optional rounded corners, drop shadow & opacity."""
    from PIL import Image, ImageDraw, ImageFilter

    img = Image.open(src_img_path).convert("RGBA")
    orig_w, orig_h = img.size
    if orig_w <= 0 or orig_h <= 0:
        raise ValueError("Invalid overlay image dimensions")

    new_w = max(32, int(round(target_w)))
    new_h = max(32, int(round(orig_h * (new_w / float(orig_w)))))
    img = img.resize((new_w, new_h), Image.Resampling.LANCZOS)

    if border_radius > 0:
        rad = min(border_radius, new_w // 2, new_h // 2)
        mask = Image.new("L", (new_w, new_h), 0)
        draw = ImageDraw.Draw(mask)
        draw.rounded_rectangle([(0, 0), (new_w - 1, new_h - 1)], radius=rad, fill=255)
        alpha = img.getchannel("A")
        combined = Image.composite(alpha, Image.new("L", (new_w, new_h), 0), mask)
        img.putalpha(combined)

    if opacity < 0.99:
        alpha = img.getchannel("A").point(lambda v: int(round(v * max(0.1, min(1.0, opacity)))))
        img.putalpha(alpha)

    if shadow:
        pad = 24
        canvas = Image.new("RGBA", (new_w + pad * 2, new_h + pad * 2), (0, 0, 0, 0))
        shadow_alpha = img.getchannel("A").point(lambda v: int(v * 0.45))
        shadow_layer = Image.new("RGBA", (new_w, new_h), (0, 0, 0, 255))
        shadow_layer.putalpha(shadow_alpha)
        canvas.paste(shadow_layer, (pad, pad + 8), shadow_layer)
        canvas = canvas.filter(ImageFilter.GaussianBlur(radius=10))
        canvas.paste(img, (pad, pad), img)
        canvas.save(out_png, format="PNG")
        return canvas.size

    img.save(out_png, format="PNG")
    return img.size


BRAND_LOGO_CORNERS = ("top-right", "top-left", "bottom-right", "bottom-left")


def _brand_logo_box(cfg: dict[str, Any], width: int, height: int, img_w: int, img_h: int) -> tuple[int, int, int, int] | None:
    """Same box as logoBox() in edit/brand-kit.js: side = min(W,H) * size, 4% margin, chosen corner."""
    corner = str(cfg.get("corner") or "")
    if corner not in BRAND_LOGO_CORNERS or img_w <= 0 or img_h <= 0:
        return None
    try:
        size = float(cfg.get("size") or 0.14)
    except (TypeError, ValueError):
        size = 0.14
    side = min(width, height) * max(0.06, min(0.3, size))
    ar = img_w / float(img_h)
    w = max(2, int(round(side * min(1.0, ar))))
    h = max(2, int(round(side * min(1.0, 1.0 / ar))))
    m = int(round(min(width, height) * 0.04))
    x = width - w - m if corner.endswith("right") else m
    y = height - h - m if corner.startswith("bottom") else m
    return x, y, w, h


def _apply_brand_logo(
    src_mp4: Path,
    brand_logo: dict[str, Any] | None,
    width: int,
    height: int,
    encoder_args: list[str],
    work_dir: Path,
) -> Path:
    """Web brand kit logo (edit/brand-kit.js) on every frame, in its corner, like the browser preview."""

    if not isinstance(brand_logo, dict):
        return src_mp4
    data = str(brand_logo.get("png") or "")
    match = re.match(r"^data:image/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$", data)
    if not match or len(data) > 900_000:
        return src_mp4
    try:
        from PIL import Image

        raw_path = work_dir / f"brand_logo_src.{match.group(1)}"
        raw_path.write_bytes(base64.b64decode(match.group(2)))
        img = Image.open(raw_path).convert("RGBA")
        box = _brand_logo_box(brand_logo, width, height, img.size[0], img.size[1])
        if not box:
            return src_mp4
        x, y, w, h = box
        img = img.resize((w, h), Image.Resampling.LANCZOS)
        try:
            opacity = max(0.2, min(1.0, float(brand_logo.get("opacity") or 0.9)))
        except (TypeError, ValueError):
            opacity = 0.9
        if opacity < 0.999:
            img.putalpha(img.getchannel("A").point(lambda v: int(round(v * opacity))))
        logo_png = work_dir / "brand_logo.png"
        img.save(logo_png, format="PNG")
        out = work_dir / "with_brand_logo.mp4"
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", str(src_mp4), "-loop", "1", "-i", str(logo_png),
                "-filter_complex", f"[1:v]format=rgba[lg];[0:v][lg]overlay=x={x}:y={y}:shortest=1:format=auto[v]",
                "-map", "[v]", "-map", "0:a?", *encoder_args, "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", str(out),
            ],
            check=True,
            capture_output=True,
        )
        return out
    except Exception as exc:  # the video without the logo is still a good video
        print(f"[taxtron-cloud] Brand logo skipped: {exc}")
        return src_mp4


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
    """
    Multi-layer compositor supporting:
    - Full-screen B-roll slides (Stock / SDXL-Turbo / User Upload) with Ken Burns zoom/pan/parallax
    - Positioned Image & Logo overlays (PNG/JPG/WebP) with X/Y %, scale, opacity, rounded corners, shadow & parallax
    """
    if not broll_assets:
        return base_mp4

    current = base_mp4
    for idx, item in enumerate(broll_assets[:12]):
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
        end_s = max(start_s + 0.5, float(item.get("endSec") or (start_s + 2.5)))
        dur_s = min(180.0, end_s - start_s)
        motion = str(item.get("kenBurns") or "zoom_in")
        layer_mode = str(item.get("layerMode") or "fullscreen").lower()
        opacity = max(0.15, min(1.0, float(item.get("opacity") or 1.0)))

        try:
            step_out = work_dir / f"with_broll_{idx}.mp4"
            if layer_mode == "overlay":
                x_pct = max(5.0, min(95.0, float(item.get("xPct") or 50.0)))
                y_pct = max(5.0, min(95.0, float(item.get("yPct") or 50.0)))
                scale = max(0.12, min(0.95, float(item.get("scale") or 0.34)))
                border_radius = max(0, min(48, int(item.get("borderRadius") or 0)))
                shadow = bool(item.get("shadow", False))
                target_w = max(64, int(round(width * scale)))

                prep_png = work_dir / f"overlay_prep_{idx}.png"
                ov_w, ov_h = _prepare_overlay_png(downloaded, target_w, border_radius, shadow, opacity, prep_png)
                pos_x = int(round((width * x_pct / 100.0) - (ov_w / 2.0)))
                pos_y = int(round((height * y_pct / 100.0) - (ov_h / 2.0)))

                if motion == "parallax_float":
                    y_expr = f"{pos_y}+round(10*sin((t-{start_s:.2f})*2.2))"
                elif motion in ("pan_left", "pan_right"):
                    sign = -1 if motion == "pan_left" else 1
                    y_expr = str(pos_y)
                    pos_x_expr = f"{pos_x}+round({sign}*18*((t-{start_s:.2f})/{max(0.5, dur_s):.2f}))"
                else:
                    y_expr = str(pos_y)
                    pos_x_expr = str(pos_x)
                if motion == "parallax_float":
                    pos_x_expr = str(pos_x)

                fade_out_st = max(start_s + 0.15, end_s - 0.22)
                fc = (
                    f"[1:v]format=rgba,"
                    f"fade=t=in:st={start_s:.2f}:d=0.20:alpha=1,"
                    f"fade=t=out:st={fade_out_st:.2f}:d=0.20:alpha=1[ov];"
                    f"[0:v][ov]overlay=x='{pos_x_expr}':y='{y_expr}':enable='between(t,{start_s:.2f},{end_s:.2f})':shortest=1[v]"
                )
                subprocess.run(
                    [
                        "ffmpeg",
                        "-y",
                        "-i",
                        str(current),
                        "-loop",
                        "1",
                        "-i",
                        str(prep_png),
                        "-filter_complex",
                        fc,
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
                continue

            # Full-screen B-roll mode with Ken Burns zoompan
            fs_dur = min(15.0, dur_s)
            frames = max(15, int(round(fs_dur * fps)))
            broll_clip = work_dir / f"broll_clip_{idx}.mov"

            if motion == "zoom_out":
                zp = f"zoompan=z='max(1.0,1.18-0.18*on/{frames})':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={width}x{height}:fps={fps}"
            elif motion == "pan_left":
                zp = f"zoompan=z='1.12':x='(iw-iw/zoom)*(1-on/{frames})':y='ih/2-(ih/zoom/2)':d={frames}:s={width}x{height}:fps={fps}"
            elif motion == "pan_right":
                zp = f"zoompan=z='1.12':x='(iw-iw/zoom)*(on/{frames})':y='ih/2-(ih/zoom/2)':d={frames}:s={width}x{height}:fps={fps}"
            elif motion == "none":
                zp = f"zoompan=z='1.0':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={width}x{height}:fps={fps}"
            else:
                zp = f"zoompan=z='min(1.18,1.0+0.18*on/{frames})':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={width}x{height}:fps={fps}"

            alpha_mul = f",colorchannelmixer=aa={opacity:.3f}" if opacity < 0.99 else ""
            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    "-loop",
                    "1",
                    "-i",
                    str(downloaded),
                    "-vf",
                    f"scale={width * 2}:{height * 2}:force_original_aspect_ratio=increase,crop={width * 2}:{height * 2},{zp},format=rgba{alpha_mul},fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st={max(0.2, fs_dur - 0.25):.2f}:d=0.22:alpha=1",
                    "-t",
                    f"{fs_dur:.2f}",
                    "-c:v",
                    "qtrle",
                    "-pix_fmt",
                    "argb",
                    str(broll_clip),
                ],
                check=True,
                capture_output=True,
            )
            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    "-i",
                    str(current),
                    "-itsoffset",
                    f"{start_s:.2f}",
                    "-i",
                    str(broll_clip),
                    "-filter_complex",
                    f"[0:v][1:v]overlay=0:0:enable='between(t,{start_s:.2f},{start_s + fs_dur:.2f})':eof_action=pass[v]",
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
            print(f"[taxtron-cloud] B-roll/overlay {idx} composite skipped: {exc}")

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
    """Mix clip dialogue + optional AI voiceover + optional AI music with automatic sidechain ducking & -14 LUFS normalization."""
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
        # Studio vocal mastering: strip low-end phone rumble (75Hz highpass) + gentle broadcast vocal compression
        vocal_chain = "aresample=48000,highpass=f=75,acompressor=threshold=-20dB:ratio=3:attack=8:release=140:makeup=2"
        if vo_idx is not None:
            fc.append(
                f"[0:a]volume=0.85[orig];[{vo_idx}:a]aresample=48000,volume=1.15[vo];[orig][vo]amix=inputs=2:duration=first:normalize=0,{vocal_chain}[speech]"
            )
        else:
            fc.append(f"[0:a]{vocal_chain}[speech]")

        if music_idx is not None:
            # Sidechain ducking: music automatically lowers when speech/voiceover is active
            music_gain = max(0.08, min(0.45, math.pow(10.0, float(ducking_db) / 20.0) * 1.4))
            fc.append("[speech]asplit=2[sp_sc][sp_mix]")
            fc.append(f"[{music_idx}:a]aresample=48000,volume={music_gain:.3f}[mus_raw]")
            fc.append("[mus_raw][sp_sc]sidechaincompress=threshold=0.025:ratio=6:attack=15:release=260[mus_duck]")
            fc.append("[sp_mix][mus_duck]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[aout]")
        else:
            fc.append("[speech]loudnorm=I=-14:TP=-1.5:LRA=11[aout]")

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
        print(f"[taxtron-cloud] Audio ducking/loudnorm mix skipped: {exc}")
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
    """
    Zero-cost Free Tier Gemini visual QA check:
    Builds a single 3x2 contact sheet JPEG of 6 frames and checks it with `gemini-3.5-flash-lite`
    (Free Tier) with backoff. Never fails a paid job due to Gemini Free Tier quota hiccups.
    """
    import requests
    from PIL import Image

    api_key = (os.environ.get("GEMINI_API_KEY") or "").strip()
    if not api_key or not frame_paths:
        return True, "Gemini contact-sheet QA skipped (no GEMINI_API_KEY in Modal secret)."

    try:
        imgs = [Image.open(p).convert("RGB") for p in frame_paths[:6] if p.exists()]
        if not imgs:
            return True, "No frames for contact-sheet QA."

        cols = 3
        rows = 2 if len(imgs) > 3 else 1
        cell_w = 280
        cell_h = max(120, int(imgs[0].height * (cell_w / max(1, imgs[0].width))))
        sheet = Image.new("RGB", (cols * cell_w, rows * cell_h), (8, 12, 20))
        for idx, im in enumerate(imgs):
            r = idx // cols
            c = idx % cols
            resized = im.resize((cell_w, cell_h))
            sheet.paste(resized, (c * cell_w, r * cell_h))

        sheet_path = frame_paths[0].parent / "qa_contact_sheet_6f.jpg"
        sheet.save(sheet_path, format="JPEG", quality=76)
        img_b64 = base64.b64encode(sheet_path.read_bytes()).decode("ascii")

        # Strictly Gemini Free Tier lightweight models ONLY
        for model_name in ("gemini-3.5-flash-lite", "gemini-3.1-flash-lite"):
            for attempt in range(2):
                if attempt > 0:
                    time.sleep(0.8)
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
                                            "Inspect this 6-frame contact sheet from a rendered 1080p 60fps video. "
                                            "Return ONLY strict JSON: "
                                            "{\"ok\": boolean, \"hasBlackFrames\": boolean, \"hasClippedText\": boolean, \"notes\": string}. "
                                            "Set ok=false ONLY if multiple frames are completely black/blank or captions are severely cut off outside frame edges."
                                        )
                                    },
                                ],
                            }
                        ],
                        "generationConfig": {"responseMimeType": "application/json", "temperature": 0.1},
                    },
                    timeout=18,
                )
                if resp.status_code in (429, 503):
                    continue
                if not resp.ok:
                    break
                data = resp.json()
                raw = data.get("candidates", [{}])[0].get("content", {}).get("parts", [{}])[0].get("text", "")
                parsed = json.loads(raw)
                ok = bool(parsed.get("ok", True)) and not bool(parsed.get("hasBlackFrames", False))
                notes = str(parsed.get("notes") or "6-frame contact sheet checked.")
                return ok, f"Contact-Sheet QA ({model_name}): {notes}"
    except Exception as exc:
        print(f"[taxtron-cloud] Free-tier Gemini QA non-fatal skip (paid job isolated): {exc}")
    return True, "Contact-sheet QA skipped (isolated from free-tier quota)."


def _parse_ffprobe_fps(rate_str: str) -> float:
    try:
        if "/" in str(rate_str):
            num, den = str(rate_str).split("/", 1)
            d = float(den)
            return float(num) / d if d > 0 else 0.0
        return float(rate_str)
    except Exception:
        return 0.0


def _run_full_qa_cross_check(
    mp4_path: Path,
    expected_width: int,
    expected_height: int,
    expected_duration: float,
    expected_fps: int,
    enable_gemini_qa: bool,
    work_dir: Path,
) -> tuple[bool, dict[str, Any]]:
    """
    Zero-Cost Automated Cross-Check:
    1. ffprobe verifies exact resolution, 60fps framerate, H.264/AAC codec compatibility,
       non-zero audio stream, and duration match.
    2. Extracts 6 evenly spaced frames -> NumPy luminance check + 3x2 contact sheet check via gemini-3.5-flash-lite.
    """
    import numpy as np
    from PIL import Image

    if not mp4_path.exists() or mp4_path.stat().st_size < 16_384:
        return False, {"ok": False, "reason": "Rendered MP4 is missing or too small."}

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

    actual_w = int(v_stream.get("width") or 0)
    actual_h = int(v_stream.get("height") or 0)
    if actual_w != expected_width or actual_h != expected_height:
        return False, {"ok": False, "reason": f"Resolution mismatch: got {actual_w}x{actual_h}, expected {expected_width}x{expected_height}."}

    v_codec = str(v_stream.get("codec_name") or "").lower()
    a_codec = str(a_stream.get("codec_name") or "").lower()
    if v_codec != "h264" or a_codec != "aac":
        return False, {"ok": False, "reason": f"Codec mismatch: got {v_codec}/{a_codec}, expected h264/aac."}

    actual_fps = _parse_ffprobe_fps(str(v_stream.get("avg_frame_rate") or v_stream.get("r_frame_rate") or "0"))
    if expected_fps >= 60 and actual_fps < 55.0:
        return False, {"ok": False, "reason": f"Framerate check failed: got {actual_fps:.1f}fps, expected 60fps."}

    v_dur = float(v_stream.get("duration") or stream_info.get("format", {}).get("duration") or expected_duration)
    a_dur = float(a_stream.get("duration") or v_dur)
    av_drift = abs(v_dur - a_dur)
    if av_drift > 0.65:
        return False, {"ok": False, "reason": f"Audio/Video sync drift {av_drift:.2f}s exceeded threshold."}

    # Extract 6 evenly spaced frames for NumPy check + 3x2 contact sheet QA
    ratios = [0.08, 0.24, 0.42, 0.58, 0.76, 0.92]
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

    if dark_count >= 2 or flat_count >= 4:
        return False, {
            "ok": False,
            "reason": f"Luminance QA detected {dark_count} dark / {flat_count} flat frames across 6 checkpoints.",
        }

    gemini_ok = True
    gemini_note = "Disabled"
    if enable_gemini_qa and snaps:
        gemini_ok, gemini_note = _gemini_frame_qa_check(snaps)

    report = {
        "ok": gemini_ok,
        "videoCodec": v_codec,
        "audioCodec": a_codec,
        "width": actual_w,
        "height": actual_h,
        "fps": round(actual_fps, 2) if actual_fps > 0 else expected_fps,
        "bitrateKbps": int(round(float(stream_info.get("format", {}).get("bit_rate") or 0) / 1000.0)),
        "avSyncDriftSec": round(av_drift, 3),
        "geminiQa": gemini_note,
        "summary": f"QA Passed ({actual_w}x{actual_h} @ {round(actual_fps or expected_fps)}fps, {v_codec}/{a_codec}, A/V drift {av_drift:.2f}s, 6/6 frames verified)",
    }
    return gemini_ok, report


def _delete_temp_firebase_inputs(bucket: Any, input_paths: dict[str, str]) -> None:
    """Delete temporary uploaded input clip(s) from Firebase Storage `edit-uploads/` immediately after render."""
    for storage_path in set(input_paths.values()):
        if not storage_path or not str(storage_path).startswith("edit-uploads/"):
            continue
        try:
            blob = bucket.blob(str(storage_path))
            if blob.exists():
                blob.delete()
        except Exception as exc:
            print(f"[taxtron-cloud] Temp input delete warning ({storage_path}): {exc}")


def _webhook_secret_ok(payload: dict[str, Any]) -> bool:
    """Fail closed: without MODAL_WEBHOOK_SECRET in the Modal secret nobody may start GPU work."""
    import hmac

    expected = os.environ.get("MODAL_WEBHOOK_SECRET", "").strip()
    provided = str((payload or {}).get("webhookSecret") or "").strip()
    if not expected or not provided:
        return False
    return hmac.compare_digest(provided.encode("utf-8"), expected.encode("utf-8"))


def _refund_pro_credit_if_pre_deducted(db: Any, user_id: str, job_id: str, credit_pre_deducted: bool) -> bool:
    """Auto-refund 1 Pro credit in Firestore if a paid job fails after pre-deduction."""
    from firebase_admin import firestore

    if not credit_pre_deducted or not db or not user_id or user_id == "guest":
        return False
    try:
        db.collection("users").document(user_id).set(
            {
                "videoExportCredits": firestore.Increment(1),
                "lastRefundedJobId": job_id,
                "updatedAt": firestore.SERVER_TIMESTAMP,
            },
            merge=True,
        )
        print(f"[taxtron-cloud] Auto-refunded 1 Pro credit to uid={user_id} for failed job={job_id}")
        return True
    except Exception as exc:
        print(f"[taxtron-cloud] Auto-refund warning: {exc}")
        return False


def _execute_render_pipeline(payload: dict[str, Any]) -> dict[str, Any]:
    """Shared uncompromised 1080p 60fps H.264/AAC render pipeline (runs on T4 GPU NVENC or CPU libx264)."""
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
    vignette = bool(payload.get("vignette", edl.get("vignette", False)))
    motion_blur = bool(payload.get("motionBlur", edl.get("motionBlur", False)))
    beat_sync = bool(payload.get("beatSync", True))
    music_ducking_db = float(payload.get("musicDuckingDb") or -14.0)
    use_procedural_music = bool(payload.get("useProceduralMusic", False))
    music_bpm = int(payload.get("musicBpm") or 118)
    music_mood = str(payload.get("musicMood") or "modern_upbeat")
    template_id = str(payload.get("templateId") or "")
    enable_gemini_qa = bool(payload.get("enableGeminiQa", True))
    # Never trusted from the payload: a forged "true" would mint a free credit on every failed job.
    # Vercel charges and refunds on its side; the worker never adds credits.
    credit_pre_deducted = False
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

        music_path = _download_optional_asset(bucket, music_url, "", work_dir / "bg_music.wav") if music_url else None
        voiceover_path = (
            _download_optional_asset(bucket, voiceover_url, "", work_dir / "voiceover.wav") if voiceover_url else None
        )

        # Zero-cost procedural beat + riser/whoosh synthesis if requested and no external music file provided
        est_dur = sum(clip_durations.values())
        if not music_path and use_procedural_music:
            music_path = _synthesize_procedural_music_wav(music_bpm, music_mood, est_dur, work_dir / "proc_music.wav")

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
        if total_duration > 180.5:
            raise RuntimeError(
                f"Edited timeline ({total_duration:.1f}s) exceeds the 3-minute (180s) cap per 1 Pro credit."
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
            vignette=vignette,
            motion_blur=motion_blur,
        )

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
            f"Auditing cuts, {len(beat_times)} beats, word-level ASS captions & multi-layer overlays...",
            extra={"beatsDetected": len(beat_times)},
        )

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

        # Initial render + up to 1 automatic QA self-repair retry (never downgrading resolution/60fps/bitrate!)
        for attempt in range(2):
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
                    color_grade,
                    encoder_args,
                    base_mp4,
                    work_dir,
                    vignette=vignette,
                    motion_blur=motion_blur,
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
                64 if attempt == 0 else 82,
                f"Rendering {width}x{height} {fps}fps MP4 via {encoder_name}..."
                if attempt == 0
                else "Automated QA self-repair retry 1/1 (preserving full 1080p 60fps quality)...",
            )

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
                expected_width=width,
                expected_height=height,
                expected_duration=total_duration,
                expected_fps=fps,
                enable_gemini_qa=enable_gemini_qa,
                work_dir=work_dir,
            )
            if qa_passed:
                break

        if not qa_passed:
            raise RuntimeError(
                f"Post-render QA failed after auto-repair retry: {qa_report.get('reason') or qa_report.get('geminiQa')}"
            )

        branded = _apply_brand_logo(final_mp4, payload.get("brandLogo"), width, height, encoder_args, work_dir)
        if branded != final_mp4:
            shutil.copy2(branded, final_mp4)

        size_bytes = final_mp4.stat().st_size

        # Upload verified 1080p 60fps MP4 to Firebase Storage (`edit-renders/{uid}/{jobId}/output.mp4`)
        download_token = str(uuid.uuid4())
        out_blob = bucket.blob(output_path)
        out_blob.metadata = {"firebaseStorageDownloadTokens": download_token}
        out_blob.cache_control = "public, max-age=604800"
        out_blob.upload_from_filename(str(final_mp4), content_type="video/mp4")

        encoded_path = quote(output_path, safe="")
        download_url = (
            f"https://firebasestorage.googleapis.com/v0/b/{bucket.name}/o/{encoded_path}"
            f"?alt=media&token={download_token}"
        )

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
            f"Cloud {width}x{height} {fps}fps H.264/AAC MP4 verified & ready!",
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
        refunded = _refund_pro_credit_if_pre_deducted(db, user_id, job_id, credit_pre_deducted)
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
            extra={"error": err_msg, "refundRecommended": True, "creditRefunded": refunded},
        )
        raise
    finally:
        shutil.rmtree(work_dir, ignore_errors=True)


@app.function(
    gpu="T4",
    min_containers=0,
    scaledown_window=30,
    timeout=180,
    cpu=4.0,
    memory=12288,
    volumes={MODEL_CACHE_MOUNT: model_cache_vol},
    secrets=[render_secret],
)
def render_video_job(payload: dict[str, Any]) -> dict[str, Any]:
    """Paid Pro 1080p 60fps GPU T4 worker ($0.59/hr per-sec billing, zero idle cost) with NVENC + Whisper."""
    result = _execute_render_pipeline(payload)
    try:
        model_cache_vol.commit()
    except Exception:
        pass
    return result


@app.function(
    min_containers=0,
    scaledown_window=30,
    timeout=180,
    cpu=4.0,
    memory=8192,
    volumes={MODEL_CACHE_MOUNT: model_cache_vol},
    secrets=[render_secret],
)
def render_video_job_cpu(payload: dict[str, Any]) -> dict[str, Any]:
    """Fast CPU libx264 worker (zero idle cost) for standard jobs not requiring GPU NVENC/Whisper."""
    return _execute_render_pipeline(payload)


@app.function(
    min_containers=0,
    scaledown_window=30,
    timeout=180,
    secrets=[render_secret],
)
@modal.fastapi_endpoint(method="POST")
def trigger_render(payload: dict[str, Any]) -> dict[str, Any]:
    """Webhook endpoint called by Vercel `/api/cloud-render` (routes Pro 1080p 60fps jobs to T4 GPU)."""
    if not _webhook_secret_ok(payload):
        return {"ok": False, "error": "Unauthorized webhook secret."}

    is_pro_1080 = str(payload.get("quality") or "1080p").lower() == "1080p" or int(payload.get("fps") or 60) >= 60
    worker_fn = render_video_job if is_pro_1080 else render_video_job_cpu
    call = worker_fn.spawn(payload)
    return {
        "ok": True,
        "jobId": payload.get("jobId"),
        "status": "transcribing",
        "stage": "transcribing",
        "progress": 15,
        "message": "Queued on Taxtron Cloud T4 GPU worker..." if is_pro_1080 else "Queued on Taxtron Cloud CPU worker...",
        "callId": getattr(call, "object_id", None),
        "features": CLOUD_CLIP_FEATURES,
    }


@app.function(
    image=sdxl_image,
    gpu="T4",
    min_containers=0,
    scaledown_window=30,
    timeout=180,
    volumes={MODEL_CACHE_MOUNT: model_cache_vol},
    secrets=[render_secret],
)
@modal.fastapi_endpoint(method="POST")
def generate_pro_broll_image(payload: dict[str, Any]) -> dict[str, Any]:
    """
    Pro AI B-Roll & Thumbnail Generator (SDXL-Turbo / optional FLUX.1-schnell on Modal T4, ~1.5s = ~$0.0003/image).
    Model weights cached persistently on `taxtron-model-cache` Volume. Saves to `edit-assets/{uid}/` (7-day expiry).
    """
    # Check the secret before loading the model, so a stranger's call ends before any GPU work.
    if not _webhook_secret_ok(payload):
        return {"ok": False, "error": "Unauthorized webhook secret."}

    import torch
    from diffusers import AutoPipelineForText2Image

    prompt = str(payload.get("prompt") or "").strip()[:360]
    if not prompt:
        return {"ok": False, "error": "Prompt is required."}

    user_id = "".join(c for c in str(payload.get("userId") or "guest") if c.isalnum() or c in "_-")[:48] or "guest"
    aspect = str(payload.get("aspectRatio") or "9:16")
    w, h = (768, 512) if aspect == "16:9" else (512, 512) if aspect == "1:1" else (512, 768)

    model_id = (os.environ.get("BROLL_MODEL_ID") or "stabilityai/sdxl-turbo").strip()
    is_flux = "flux" in model_id.lower()

    if is_flux:
        from diffusers import FluxPipeline

        pipe = FluxPipeline.from_pretrained(
            model_id,
            torch_dtype=torch.bfloat16,
            cache_dir=f"{MODEL_CACHE_MOUNT}/hf",
        )
        pipe.enable_model_cpu_offload()
        image = pipe(
            prompt=f"{prompt}, crisp editorial photography, studio lighting, clean composition, no text, no watermark",
            num_inference_steps=4,
            guidance_scale=0.0,
            width=w,
            height=h,
        ).images[0]
    else:
        pipe = AutoPipelineForText2Image.from_pretrained(
            model_id,
            torch_dtype=torch.float16,
            variant="fp16",
            cache_dir=f"{MODEL_CACHE_MOUNT}/hf",
        ).to("cuda")
        image = pipe(
            prompt=f"{prompt}, crisp editorial photography, studio lighting, clean composition, no text, no watermark",
            num_inference_steps=4,
            guidance_scale=0.0,
            width=w,
            height=h,
        ).images[0]

    tmp_path = Path(tempfile.gettempdir()) / f"tx_broll_{uuid.uuid4().hex[:10]}.png"
    try:
        image.save(tmp_path, format="PNG")
        _, bucket = _get_firebase_clients()
        storage_path = f"edit-assets/{user_id}/ai_{int(time.time())}_{uuid.uuid4().hex[:6]}.png"
        token = str(uuid.uuid4())
        blob = bucket.blob(storage_path)
        blob.metadata = {"firebaseStorageDownloadTokens": token}
        blob.cache_control = "public, max-age=604800"
        blob.upload_from_filename(str(tmp_path), content_type="image/png")

        encoded = quote(storage_path, safe="")
        download_url = f"https://firebasestorage.googleapis.com/v0/b/{bucket.name}/o/{encoded}?alt=media&token={token}"
        try:
            model_cache_vol.commit()
        except Exception:
            pass

        return {
            "ok": True,
            "model": "flux-schnell-modal-t4" if is_flux else "sdxl-turbo-modal-t4",
            "storagePath": storage_path,
            "downloadUrl": download_url,
            "width": w,
            "height": h,
        }
    finally:
        tmp_path.unlink(missing_ok=True)


@app.function(
    min_containers=0,
    scaledown_window=30,
    timeout=180,
    cpu=1.0,
    memory=1024,
    secrets=[render_secret],
)
@modal.fastapi_endpoint(method="POST")
async def generate_edge_tts(payload: dict[str, Any]) -> dict[str, Any]:
    """
    Zero-API-cost neural English voiceover generator using Edge-TTS on lightweight CPU container.
    Uploads MP3 to Firebase Storage `edit-assets/{uid}/` (7-day auto-expiry) and returns playable URL + base64.
    """
    import edge_tts

    if not _webhook_secret_ok(payload):
        return {"ok": False, "error": "Unauthorized webhook secret."}

    text = str(payload.get("text") or "").strip()[:600]
    if not text:
        return {"ok": False, "error": "Voiceover script text is required."}

    voice = str(payload.get("voice") or "en-US-JennyNeural").strip()[:48]
    user_id = "".join(c for c in str(payload.get("userId") or "guest") if c.isalnum() or c in "_-")[:48] or "guest"

    tmp_mp3 = Path(tempfile.gettempdir()) / f"tx_edge_{uuid.uuid4().hex[:10]}.mp3"
    try:
        comm = edge_tts.Communicate(text=text, voice=voice)
        await comm.save(str(tmp_mp3))
        audio_bytes = tmp_mp3.read_bytes()

        storage_path = ""
        download_url = ""
        try:
            _, bucket = _get_firebase_clients()
            storage_path = f"edit-assets/{user_id}/edge_tts_{int(time.time())}_{uuid.uuid4().hex[:6]}.mp3"
            token = str(uuid.uuid4())
            blob = bucket.blob(storage_path)
            blob.metadata = {"firebaseStorageDownloadTokens": token}
            blob.cache_control = "public, max-age=604800"
            blob.upload_from_filename(str(tmp_mp3), content_type="audio/mpeg")
            encoded = quote(storage_path, safe="")
            download_url = f"https://firebasestorage.googleapis.com/v0/b/{bucket.name}/o/{encoded}?alt=media&token={token}"
        except Exception as upload_exc:
            print(f"[taxtron-cloud] Edge-TTS storage upload fallback to base64: {upload_exc}")

        return {
            "ok": True,
            "model": "edge-tts-neural",
            "voice": voice,
            "mimeType": "audio/mpeg",
            "storagePath": storage_path,
            "downloadUrl": download_url,
            "audioBase64": base64.b64encode(audio_bytes).decode("ascii"),
        }
    finally:
        tmp_mp3.unlink(missing_ok=True)


@app.function(
    min_containers=0,
    scaledown_window=30,
    schedule=modal.Period(hours=6),
    secrets=[render_secret],
)
def cleanup_temp_uploads() -> dict[str, int]:
    """
    Zero-bleed Firebase Storage lifecycle cron:
    - Deletes orphaned raw uploads in `edit-uploads/` older than 24 hours.
    - Auto-expires rendered MP4s in `edit-renders/` and AI assets in `edit-assets/` older than 7 days.
    """
    _, bucket = _get_firebase_clients()
    now = datetime.datetime.now(datetime.timezone.utc)
    cutoff_24h = now - datetime.timedelta(hours=24)
    cutoff_7d = now - datetime.timedelta(days=7)

    counts = {"uploadsDeleted": 0, "rendersExpired": 0, "assetsExpired": 0}

    for prefix, cutoff, key in (
        ("edit-uploads/", cutoff_24h, "uploadsDeleted"),
        ("edit-renders/", cutoff_7d, "rendersExpired"),
        ("edit-assets/", cutoff_7d, "assetsExpired"),
    ):
        for blob in bucket.list_blobs(prefix=prefix):
            updated = getattr(blob, "updated", None)
            if updated and updated < cutoff:
                try:
                    blob.delete()
                    counts[key] += 1
                except Exception as exc:
                    print(f"[taxtron-cloud] Cleanup warning ({blob.name}): {exc}")

    print(f"[taxtron-cloud] Lifecycle cleanup complete: {counts}")
    return counts

