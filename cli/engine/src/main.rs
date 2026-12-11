//! `belvoid-engine`: Belvoid Studio's timeline renderer without the app window.
//!
//! The render types and FFmpeg graph builders are the desktop app's own code
//! (`src-tauri/src/render_core.rs`), pulled in with `include!`, so a video rendered here
//! matches an export from Studio frame for frame. Output is JSON on stdout; progress is
//! one JSON object per line on stderr. Used by the `belvoid` CLI and the `belvoid-mcp` server.
#![allow(dead_code)]

use serde::{Deserialize, Serialize};
use std::collections::{HashMap, VecDeque};
use std::fs;
use std::io::{BufRead, BufReader, Read, Write};
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};
use std::time::{SystemTime, UNIX_EPOCH};

include!("../../../src-tauri/src/render_core.rs");

const ENGINE_VERSION: &str = env!("CARGO_PKG_VERSION");

// ------------------------------------------------------------------ ffmpeg

/// Find FFmpeg: `--ffmpeg`, `BELVOID_FFMPEG`, next to this program (how the installer ships it),
/// the installed Belvoid Studio app, then `ffmpeg` on PATH.
fn resolve_ffmpeg(flag: Option<&str>) -> Result<PathBuf, String> {
    if let Some(f) = flag.filter(|f| !f.trim().is_empty()) {
        let p = PathBuf::from(f.trim());
        return if p.is_file() { Ok(p) } else { Err(format!("--ffmpeg {} does not exist", p.display())) };
    }
    if let Ok(env_p) = std::env::var("BELVOID_FFMPEG") {
        let p = PathBuf::from(env_p.trim());
        if p.is_file() {
            return Ok(p);
        }
    }
    if let Some(p) = find_fallback_ffmpeg_path() {
        return Ok(p);
    }
    if let Ok(local) = std::env::var("LOCALAPPDATA") {
        for app_dir in ["Belvoid Studio", "Taxtron Studio"] {
            for name in ["ffmpeg.exe", "ffmpeg-x86_64-pc-windows-msvc.exe"] {
                let p = PathBuf::from(&local).join(app_dir).join(name);
                if p.is_file() {
                    return Ok(p);
                }
            }
        }
    }
    let exe_name = if cfg!(windows) { "ffmpeg.exe" } else { "ffmpeg" };
    if let Some(paths) = std::env::var_os("PATH") {
        for dir in std::env::split_paths(&paths) {
            let p = dir.join(exe_name);
            if p.is_file() {
                return Ok(p);
            }
        }
    }
    Err("FFmpeg was not found. Install Belvoid Studio (it ships FFmpeg), put ffmpeg on PATH, or set BELVOID_FFMPEG.".to_string())
}

fn ffmpeg_cmd(ffmpeg: &Path) -> Command {
    let mut c = Command::new(ffmpeg);
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        c.creation_flags(CREATE_NO_WINDOW);
    }
    c
}

fn run_ffmpeg(ffmpeg: &Path, args: &[String]) -> Result<(Option<i32>, String), String> {
    let out = ffmpeg_cmd(ffmpeg)
        .args(args)
        .stdin(Stdio::null())
        .output()
        .map_err(|e| format!("Could not start FFmpeg ({}): {e}", ffmpeg.display()))?;
    Ok((out.status.code(), String::from_utf8_lossy(&out.stderr).to_string()))
}

fn probe(ffmpeg: &Path, path: &str) -> MediaProbe {
    let args = vec!["-hide_banner".to_string(), "-i".to_string(), path.to_string()];
    match run_ffmpeg(ffmpeg, &args) {
        Ok((_, stderr)) => parse_media_probe(&stderr),
        Err(_) => MediaProbe::default(),
    }
}

/// Frame rate from the first video stream line ("29.97 fps" / "30 tbr").
fn parse_fps(stderr: &str) -> f64 {
    for line in stderr.lines() {
        if line.contains("Stream #") && line.contains("Video:") {
            for part in line.split(',') {
                let p = part.trim();
                if let Some(v) = p.strip_suffix(" fps").or_else(|| p.strip_suffix(" tbr")) {
                    if let Ok(f) = v.trim().parse::<f64>() {
                        return f;
                    }
                }
            }
        }
    }
    0.0
}

/// Same order as the app: NVIDIA, AMD, Intel, then software x264.
fn detect_encoders(ffmpeg: &Path) -> Vec<String> {
    let mut supported = Vec::new();
    for enc in ["h264_nvenc", "h264_amf", "h264_qsv"] {
        let mut a: Vec<String> = [
            "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "color=c=black:s=256x256:d=0.08:r=30",
            "-frames:v", "2", "-pix_fmt", "yuv420p",
        ]
        .iter()
        .map(|s| s.to_string())
        .collect();
        a.extend(encoder_args_for_deliver(enc));
        a.extend(["-f".to_string(), "null".to_string(), "-".to_string()]);
        if let Ok((Some(0), _)) = run_ffmpeg(ffmpeg, &a) {
            supported.push(enc.to_string());
        }
    }
    supported.push("libx264".to_string());
    supported
}

// ------------------------------------------------------------------ args

struct Args {
    positional: Vec<String>,
    flags: HashMap<String, String>,
}

fn parse_args(raw: Vec<String>) -> Args {
    let mut positional = Vec::new();
    let mut flags = HashMap::new();
    let mut i = 0;
    while i < raw.len() {
        let a = &raw[i];
        if let Some(name) = a.strip_prefix("--") {
            if let Some((k, v)) = name.split_once('=') {
                flags.insert(k.to_string(), v.to_string());
            } else if i + 1 < raw.len() && !raw[i + 1].starts_with("--") {
                flags.insert(name.to_string(), raw[i + 1].clone());
                i += 1;
            } else {
                flags.insert(name.to_string(), "true".to_string());
            }
        } else {
            positional.push(a.clone());
        }
        i += 1;
    }
    Args { positional, flags }
}

impl Args {
    fn num(&self, k: &str) -> Option<f64> {
        self.flags.get(k).and_then(|v| v.parse::<f64>().ok()).filter(|v| v.is_finite())
    }
    fn pos(&self, i: usize, what: &str) -> Result<String, String> {
        self.positional.get(i).cloned().ok_or_else(|| format!("Missing {what}. Run `belvoid-engine help`."))
    }
}

fn read_edl(src: &str) -> Result<(TimelineEdl, String), String> {
    let text = if src == "-" {
        let mut s = String::new();
        std::io::stdin().read_to_string(&mut s).map_err(|e| format!("Could not read the EDL from stdin: {e}"))?;
        s
    } else {
        fs::read_to_string(src).map_err(|e| format!("Could not read {src}: {e}"))?
    };
    let edl: TimelineEdl = serde_json::from_str(&text).map_err(|e| format!("Invalid EDL JSON payload: {e}"))?;
    Ok((edl, text))
}

fn emit_progress(v: serde_json::Value) {
    let mut err = std::io::stderr().lock();
    let _ = writeln!(err, "{v}");
}

// ------------------------------------------------------------------ graph

struct PreparedGraph {
    input_paths: Vec<String>,
    graph: TimelineGraph,
    out_w: u32,
    out_h: u32,
    fps: u32,
    _ass_guard: Option<TempFileGuard>,
    ass_path: Option<String>,
}

/// Mirror of the app's `render_timeline_edl` / `export_frame_png` preparation: dedupe inputs,
/// probe each one, write the `.ass` captions file, then build the shared filter graph.
fn prepare_graph(ffmpeg: &Path, edl: &TimelineEdl, out_path: Option<&Path>, video_only: bool) -> Result<PreparedGraph, String> {
    let mut video_clips = if !edl.video_clips.is_empty() { edl.video_clips.clone() } else { edl.cuts.clone() };
    video_clips.retain(|c| !c.source_path.trim().is_empty() && c.end_sec > c.start_sec);
    if video_clips.is_empty() {
        return Err("Timeline EDL must contain at least one valid video clip with a local sourcePath.".to_string());
    }
    let out_canonical = out_path.and_then(|o| {
        o.parent()
            .map(|p| if p.as_os_str().is_empty() { Path::new(".") } else { p })
            .and_then(|p| fs::canonicalize(p).ok())
            .zip(o.file_name().map(|f| f.to_os_string()))
            .map(|(dir, name)| dir.join(name))
    });

    let out_w = (edl.width.clamp(320, 3840) / 2) * 2;
    let out_h = (edl.height.clamp(320, 3840) / 2) * 2;
    let fps = edl.fps.clamp(24, 60);

    let mut input_paths: Vec<String> = Vec::new();
    let mut input_index_map: HashMap<String, usize> = HashMap::new();
    let mut probe_map: HashMap<String, MediaProbe> = HashMap::new();
    let mut add_input = |p: String, kind: &str| -> Result<(), String> {
        let src_p = Path::new(&p);
        if !src_p.exists() {
            return Err(format!("{kind} clip source file missing on disk: {p}"));
        }
        if let (Some(ref out_c), Ok(in_c)) = (&out_canonical, fs::canonicalize(src_p)) {
            if &in_c == out_c {
                return Err("Output path cannot overwrite one of the input media files. Choose a different filename.".to_string());
            }
        }
        if !input_index_map.contains_key(&p) {
            input_index_map.insert(p.clone(), input_paths.len());
            input_paths.push(p.clone());
            let mut pr = probe(ffmpeg, &p);
            if video_only {
                pr.has_audio = false;
            }
            probe_map.insert(p, pr);
        }
        Ok(())
    };
    for vc in &video_clips {
        add_input(vc.source_path.trim().to_string(), "Video")?;
    }
    let mut audio_clips: Vec<AudioClipItem> = if video_only {
        Vec::new()
    } else {
        edl.audio_clips
            .iter()
            .filter(|a| !a.mute && !a.source_path.trim().is_empty() && a.end_sec > a.start_sec)
            .cloned()
            .collect()
    };
    for ac in &audio_clips {
        add_input(ac.source_path.trim().to_string(), "Audio")?;
    }

    let mut ass_guard = None;
    let mut ass_path = None;
    let needs_ass = (edl.burn_captions && !edl.captions.is_empty())
        || edl.motion_graphics.iter().any(|m| m.kind != "progress" && m.end_sec > m.start_sec);
    if needs_ass {
        let dir = taxtron_storage_dir("renders")?;
        let now_ms = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_millis()).unwrap_or(0);
        let f = dir.join(format!(
            "cli_{}.ass",
            fnv1a_hex(&format!("{}|{}|{}|{now_ms}", edl.project_title, std::process::id(), edl.captions.len()))
        ));
        let mut ass_edl = edl.clone();
        if !edl.burn_captions {
            ass_edl.captions.clear();
        }
        fs::write(&f, build_ass_subtitles(&ass_edl, out_w, out_h)).map_err(|e| format!("Failed to write .ass subtitle file: {e}"))?;
        ass_path = Some(f.to_string_lossy().to_string());
        ass_guard = Some(TempFileGuard::new(f));
    }

    let graph = build_timeline_graph(
        edl,
        video_clips,
        &mut audio_clips,
        &input_index_map,
        &probe_map,
        out_w,
        out_h,
        fps,
        ass_path.as_deref().map(Path::new),
    )?;
    Ok(PreparedGraph { input_paths, graph, out_w, out_h, fps, _ass_guard: ass_guard, ass_path })
}

fn render_args(pg: &PreparedGraph, edl: &TimelineEdl, enc: &str, partial: &str, range: Option<(f64, f64)>) -> Vec<String> {
    let mut args = vec!["-y".to_string(), "-hide_banner".to_string(), "-nostats".to_string()];
    for p in &pg.input_paths {
        args.push("-i".to_string());
        args.push(p.clone());
    }
    args.push("-filter_complex".to_string());
    args.push(pg.graph.filter_parts.join(";"));
    args.extend(["-map".to_string(), "[vout]".to_string()]);
    if pg.graph.has_any_audio {
        args.extend(["-map".to_string(), "[aout]".to_string()]);
    }
    if let Some((s, d)) = range {
        args.extend(["-ss".to_string(), format!("{s:.3}"), "-t".to_string(), format!("{d:.3}")]);
    }
    args.extend(encoder_args_for_deliver_bitrate(enc, edl.video_bitrate_kbps));
    args.extend(["-r".to_string(), pg.fps.to_string()]);
    if pg.graph.has_any_audio {
        args.extend(["-c:a", "aac", "-b:a", "192k", "-ar", "48000"].iter().map(|s| s.to_string()));
    }
    args.extend(["-movflags", "+faststart", "-progress", "pipe:1"].iter().map(|s| s.to_string()));
    args.push(partial.to_string());
    args
}

fn run_render(ffmpeg: &Path, args: &[String], enc: &str, total: f64, quiet: bool) -> Result<(), String> {
    let mut child = ffmpeg_cmd(ffmpeg)
        .args(args)
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .map_err(|e| format!("Could not start FFmpeg ({}): {e}", ffmpeg.display()))?;
    let stderr = child.stderr.take();
    let tail_handle = std::thread::spawn(move || {
        let mut tail: VecDeque<String> = VecDeque::with_capacity(24);
        if let Some(s) = stderr {
            for line in BufReader::new(s).lines().map_while(Result::ok) {
                let l = line.trim().to_string();
                if l.is_empty() {
                    continue;
                }
                if tail.len() >= 20 {
                    tail.pop_front();
                }
                tail.push_back(l);
            }
        }
        tail
    });
    let mut cur = 0.0_f64;
    let mut speed = String::new();
    let mut last_pct = -10.0_f64;
    if let Some(out) = child.stdout.take() {
        for line in BufReader::new(out).lines().map_while(Result::ok) {
            if let Some((k, v)) = line.trim().split_once('=') {
                match k {
                    "out_time_us" | "out_time_ms" => {
                        if let Ok(us) = v.trim().parse::<i64>() {
                            cur = us.max(0) as f64 / 1_000_000.0;
                        }
                    }
                    "speed" => speed = v.trim().to_string(),
                    "progress" => {
                        let pct = if v.trim() == "end" { 100.0 } else { (cur / total.max(0.01) * 100.0).clamp(0.0, 99.5) };
                        if !quiet && (pct - last_pct >= 2.0 || pct >= 100.0) {
                            last_pct = pct;
                            emit_progress(serde_json::json!({
                                "type": "progress", "stage": "render", "encoder": enc,
                                "percent": (pct * 10.0).round() / 10.0,
                                "outTimeSec": (cur * 100.0).round() / 100.0,
                                "totalSec": (total * 100.0).round() / 100.0,
                                "speed": speed,
                            }));
                        }
                    }
                    _ => {}
                }
            }
        }
    }
    let status = child.wait().map_err(|e| format!("FFmpeg did not finish: {e}"))?;
    let tail = tail_handle.join().unwrap_or_default();
    if status.success() {
        Ok(())
    } else {
        Err(format!("FFmpeg exited with code {:?}: {}", status.code(), tail.into_iter().collect::<Vec<_>>().join(" | ")))
    }
}

// ------------------------------------------------------------------ commands

fn cmd_version(ffmpeg: Result<PathBuf, String>) -> Result<serde_json::Value, String> {
    let (path, ver) = match &ffmpeg {
        Ok(p) => {
            let v = ffmpeg_cmd(p)
                .arg("-version")
                .output()
                .ok()
                .and_then(|o| String::from_utf8_lossy(&o.stdout).lines().next().map(|s| s.to_string()))
                .unwrap_or_default();
            (Some(p.to_string_lossy().to_string()), v)
        }
        Err(_) => (None, String::new()),
    };
    Ok(serde_json::json!({
        "engine": "belvoid-engine",
        "version": ENGINE_VERSION,
        "ffmpeg": path,
        "ffmpegVersion": ver,
        "ffmpegError": ffmpeg.err(),
    }))
}

fn cmd_probe(ffmpeg: &Path, a: &Args) -> Result<serde_json::Value, String> {
    let file = a.pos(1, "media file")?;
    if !Path::new(&file).is_file() {
        return Err(format!("Media file not found: {file}"));
    }
    let (_, stderr) = run_ffmpeg(ffmpeg, &["-hide_banner".to_string(), "-i".to_string(), file.clone()])?;
    let p = parse_media_probe(&stderr);
    if !p.has_video && !p.has_audio {
        return Err(format!("FFmpeg could not read {file} as audio or video."));
    }
    Ok(serde_json::json!({
        "path": file,
        "durationSec": (p.duration_sec * 1000.0).round() / 1000.0,
        "width": p.width,
        "height": p.height,
        "fps": (parse_fps(&stderr) * 1000.0).round() / 1000.0,
        "hasVideo": p.has_video,
        "hasAudio": p.has_audio,
        "isImage": is_image_path(Path::new(&file)),
    }))
}

fn cmd_silence(ffmpeg: &Path, a: &Args) -> Result<serde_json::Value, String> {
    let file = a.pos(1, "media file")?;
    if !Path::new(&file).is_file() {
        return Err(format!("Media file not found: {file}"));
    }
    let thr = a.num("threshold-db").unwrap_or(-35.0).clamp(-80.0, -10.0);
    let min_d = a.num("min-sec").unwrap_or(0.5).clamp(0.05, 10.0);
    let s0 = a.num("start").unwrap_or(0.0).max(0.0);
    let mut args = vec!["-hide_banner".to_string(), "-nostats".to_string()];
    if s0 > 0.0 {
        args.extend(["-ss".to_string(), format!("{s0:.3}")]);
    }
    args.extend(["-i".to_string(), file.clone()]);
    let mut seg_len = None;
    if let Some(e) = a.num("end") {
        if e > s0 {
            seg_len = Some(e - s0);
            args.extend(["-t".to_string(), format!("{:.3}", e - s0)]);
        }
    }
    args.extend([
        "-vn".to_string(),
        "-af".to_string(),
        format!("aformat=channel_layouts=mono,silencedetect=noise={thr:.1}dB:d={min_d:.3}"),
        "-f".to_string(),
        "null".to_string(),
        "-".to_string(),
    ]);
    let (code, stderr) = run_ffmpeg(ffmpeg, &args)?;
    if code != Some(0) && !stderr.contains("silence_") {
        return Err("Silence detection failed (does this file have an audio stream?).".to_string());
    }
    let media_end = seg_len.unwrap_or_else(|| parse_media_probe(&stderr).duration_sec - s0).max(0.0);
    let ranges: Vec<serde_json::Value> = parse_silencedetect(&stderr, media_end)
        .into_iter()
        .map(|r| {
            serde_json::json!({
                "startSec": ((r.start_sec + s0) * 1000.0).round() / 1000.0,
                "endSec": ((r.end_sec + s0) * 1000.0).round() / 1000.0,
            })
        })
        .collect();
    let total: f64 = ranges
        .iter()
        .map(|r| r["endSec"].as_f64().unwrap_or(0.0) - r["startSec"].as_f64().unwrap_or(0.0))
        .sum();
    Ok(serde_json::json!({
        "path": file,
        "thresholdDb": thr,
        "minSilenceSec": min_d,
        "silences": ranges,
        "totalSilenceSec": (total * 1000.0).round() / 1000.0,
    }))
}

fn cmd_audio_chunk(ffmpeg: &Path, a: &Args) -> Result<serde_json::Value, String> {
    let file = a.pos(1, "media file")?;
    let out = a.pos(2, "output .mp3 path")?;
    if !Path::new(&file).is_file() {
        return Err(format!("Media file not found: {file}"));
    }
    let start = a.num("start").unwrap_or(0.0).max(0.0);
    let dur = a.num("dur").unwrap_or(120.0).clamp(0.2, 185.0);
    let args: Vec<String> = vec![
        "-y", "-hide_banner", "-loglevel", "error", "-ss", &format!("{start:.3}"), "-t", &format!("{dur:.3}"), "-i", &file,
        "-vn", "-ac", "1", "-ar", "16000",
    ]
    .iter()
    .map(|s| s.to_string())
    .collect();
    let mut args = args;
    // .wav = 16-bit PCM (for the speech mask); anything else = the small MP3 the AI route takes.
    if out.to_ascii_lowercase().ends_with(".wav") {
        args.extend(["-c:a".to_string(), "pcm_s16le".to_string()]);
    } else {
        args.extend(["-c:a".to_string(), "libmp3lame".to_string(), "-b:a".to_string(), "32k".to_string()]);
    }
    args.push(out.clone());
    let (code, stderr) = run_ffmpeg(ffmpeg, &args)?;
    if code != Some(0) || fs::metadata(&out).map(|m| m.len() == 0).unwrap_or(true) {
        return Err(format!("Could not read the audio at {start:.1}s: {}", stderr.lines().rev().take(3).collect::<Vec<_>>().join(" | ")));
    }
    Ok(serde_json::json!({ "path": out, "startSec": start, "durSec": dur }))
}

fn cmd_graph(ffmpeg: &Path, a: &Args) -> Result<serde_json::Value, String> {
    let (edl, _) = read_edl(&a.pos(1, "EDL JSON file (or -)")?)?;
    let pg = prepare_graph(ffmpeg, &edl, None, false)?;
    let args = render_args(&pg, &edl, "libx264", "out.mp4", None);
    Ok(serde_json::json!({
        "width": pg.out_w, "height": pg.out_h, "fps": pg.fps,
        "totalDurationSec": pg.graph.total_duration_sec,
        "hasAudio": pg.graph.has_any_audio,
        "usedSidechainDucking": pg.graph.used_sidechain_ducking,
        "usedLoudnorm": pg.graph.used_loudnorm,
        "ffmpegArgs": args,
    }))
}

fn cmd_render(ffmpeg: &Path, a: &Args) -> Result<serde_json::Value, String> {
    let (edl, _) = read_edl(&a.pos(1, "EDL JSON file (or -)")?)?;
    let output = a.pos(2, "output .mp4 path")?;
    let quiet = a.flags.contains_key("quiet");
    let out_path = PathBuf::from(output.trim());
    if let Some(parent) = out_path.parent() {
        if !parent.as_os_str().is_empty() && !parent.exists() {
            fs::create_dir_all(parent).map_err(|e| format!("Failed to create output folder {}: {e}", parent.display()))?;
        }
    }
    let partial = {
        let stem = out_path.file_stem().map(|s| s.to_string_lossy().to_string()).unwrap_or_else(|| "export".to_string());
        let ext = out_path.extension().map(|s| s.to_string_lossy().to_string()).unwrap_or_else(|| "mp4".to_string());
        out_path.with_file_name(format!("{stem}.partial.{ext}")).to_string_lossy().to_string()
    };
    let pg = prepare_graph(ffmpeg, &edl, Some(&out_path), false)?;
    // Optional preview window: --start / --duration render only part of the timeline.
    let range = a.num("start").or_else(|| a.num("duration").map(|_| 0.0)).map(|s| {
        let s = s.clamp(0.0, (pg.graph.total_duration_sec - 0.05).max(0.0));
        (s, a.num("duration").unwrap_or(pg.graph.total_duration_sec - s).clamp(0.05, pg.graph.total_duration_sec - s))
    });
    let total = range.map(|r| r.1).unwrap_or(pg.graph.total_duration_sec);

    let wanted = a.flags.get("encoder").cloned().unwrap_or_else(|| "auto".to_string());
    let mut candidates: Vec<String> = if wanted == "auto" {
        let mut list: Vec<String> = detect_encoders(ffmpeg).into_iter().filter(|e| e != "libx264").take(1).collect();
        list.push("libx264".to_string());
        list
    } else if wanted == "libx264" {
        vec!["libx264".to_string()]
    } else {
        vec![wanted.clone(), "libx264".to_string()]
    };
    candidates.dedup();

    let started = std::time::Instant::now();
    let mut last_err = String::new();
    let mut used = String::new();
    for enc in &candidates {
        if !quiet {
            emit_progress(serde_json::json!({"type": "start", "encoder": enc, "totalSec": total, "output": output}));
        }
        let args = render_args(&pg, &edl, enc, &partial, range);
        match run_render(ffmpeg, &args, enc, total, quiet) {
            Ok(()) => {
                used = enc.clone();
                break;
            }
            Err(e) => {
                let _ = fs::remove_file(&partial);
                last_err = e;
                if !quiet && enc != "libx264" {
                    emit_progress(serde_json::json!({"type": "fallback", "from": enc, "to": "libx264", "reason": last_err}));
                }
            }
        }
    }
    if used.is_empty() {
        return Err(last_err);
    }
    if let Err(e) = fs::rename(&partial, &output) {
        let _ = fs::remove_file(&partial);
        return Err(format!("The video rendered but could not be saved as {output} ({e}). Is the file open in another app?"));
    }
    let size = fs::metadata(&output).map(|m| m.len()).unwrap_or(0);
    Ok(serde_json::json!({
        "outputPath": output,
        "encoder": used,
        "totalDurationSec": (total * 1000.0).round() / 1000.0,
        "width": pg.out_w,
        "height": pg.out_h,
        "fps": pg.fps,
        "bytes": size,
        "usedSidechainDucking": pg.graph.used_sidechain_ducking,
        "usedLoudnorm": pg.graph.used_loudnorm,
        "burnedCaptions": pg.ass_path.is_some(),
        "elapsedSec": (started.elapsed().as_secs_f64() * 10.0).round() / 10.0,
    }))
}

fn cmd_frame(ffmpeg: &Path, a: &Args) -> Result<serde_json::Value, String> {
    let (edl, _) = read_edl(&a.pos(1, "EDL JSON file (or -)")?)?;
    let at_sec: f64 = a.pos(2, "time in seconds")?.parse().map_err(|_| "The time must be a number of seconds.".to_string())?;
    let out = a.pos(3, "output .png/.jpg path")?;
    let pg = prepare_graph(ffmpeg, &edl, Some(Path::new(&out)), true)?;
    let at = at_sec.clamp(0.0, (pg.graph.total_duration_sec - 0.02).max(0.0));
    let mut args = vec!["-y".to_string(), "-hide_banner".to_string(), "-nostats".to_string()];
    for p in &pg.input_paths {
        args.push("-i".to_string());
        args.push(p.clone());
    }
    // A smaller preview (for agents to look at) is scaled inside the same graph.
    let mut graph = pg.graph.filter_parts.join(";");
    let mut map = "[vout]".to_string();
    if let Some(w) = a.num("max-width") {
        let w = (w.clamp(64.0, 3840.0) as u32 / 2) * 2;
        if w < pg.out_w {
            graph.push_str(&format!(";[vout]scale={w}:-2[vsmall]"));
            map = "[vsmall]".to_string();
        }
    }
    args.extend([
        "-filter_complex".to_string(),
        graph,
        "-map".to_string(),
        map,
        "-ss".to_string(),
        format!("{at:.3}"),
        "-frames:v".to_string(),
        "1".to_string(),
        "-update".to_string(),
        "1".to_string(),
    ]);
    args.push(out.clone());
    let (code, stderr) = run_ffmpeg(ffmpeg, &args)?;
    if code != Some(0) || !Path::new(&out).is_file() {
        let tail: Vec<&str> = stderr.lines().rev().take(6).collect();
        return Err(format!("Frame export failed: {}", tail.into_iter().rev().collect::<Vec<_>>().join(" | ")));
    }
    Ok(serde_json::json!({ "path": out, "atSec": at, "width": pg.out_w, "height": pg.out_h }))
}

const HELP: &str = "belvoid-engine: Belvoid Studio's renderer without the app window

  belvoid-engine version
  belvoid-engine probe <media>
  belvoid-engine silence <media> [--threshold-db -35] [--min-sec 0.5] [--start s] [--end s]
  belvoid-engine audio-chunk <media> <out.mp3> [--start s] [--dur s]
  belvoid-engine render <edl.json|-> <out.mp4> [--encoder auto|libx264|h264_nvenc] [--start s --duration s] [--quiet]
  belvoid-engine frame <edl.json|-> <seconds> <out.png> [--max-width px]
  belvoid-engine graph <edl.json|->

  Every command prints one JSON object on stdout. Render progress is JSON lines on stderr.
  Global: --ffmpeg <path> (or BELVOID_FFMPEG) picks the FFmpeg program.
  The EDL is the JSON the app sends to its renderer (EdlStore.toRustRenderPayload).";

fn main() {
    let a = parse_args(std::env::args().skip(1).collect());
    let cmd = a.positional.first().cloned().unwrap_or_else(|| "help".to_string());
    if matches!(cmd.as_str(), "help" | "-h") || a.flags.contains_key("help") {
        println!("{HELP}");
        return;
    }
    let ffmpeg = resolve_ffmpeg(a.flags.get("ffmpeg").map(|s| s.as_str()));
    let result = if cmd == "version" || a.flags.contains_key("version") {
        cmd_version(ffmpeg)
    } else {
        match ffmpeg {
            Err(e) => Err(e),
            Ok(ff) => match cmd.as_str() {
                "probe" => cmd_probe(&ff, &a),
                "silence" => cmd_silence(&ff, &a),
                "audio-chunk" => cmd_audio_chunk(&ff, &a),
                "graph" => cmd_graph(&ff, &a),
                "render" => cmd_render(&ff, &a),
                "frame" => cmd_frame(&ff, &a),
                other => Err(format!("Unknown command `{other}`. Run `belvoid-engine help`.")),
            },
        }
    };
    match result {
        Ok(v) => println!("{v}"),
        Err(e) => {
            println!("{}", serde_json::json!({ "error": e }));
            std::process::exit(1);
        }
    }
}
