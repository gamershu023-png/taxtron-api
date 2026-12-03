use serde::{Deserialize, Serialize};
use std::collections::{HashMap, VecDeque};
use std::fs;
use std::io::{Read, Write};
use std::net::{TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant, SystemTime, UNIX_EPOCH};
use tauri::{AppHandle, Emitter, Manager, State};
use tauri_plugin_opener::OpenerExt;
use tauri_plugin_shell::process::{CommandChild, CommandEvent};
use tauri_plugin_shell::ShellExt;

/// Managed runtime state holding the active FFmpeg sidecar process (for cancellation)
/// and the cached hardware H.264 encoder detection result.
#[derive(Default)]
pub struct RenderState {
    active_child: Mutex<Option<CommandChild>>,
    detected_encoder: Mutex<Option<String>>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct RenderOutcome {
    pub exit_code: Option<i32>,
    pub signal: Option<i32>,
    pub stderr_lines: usize,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct TerminatedPayload {
    code: Option<i32>,
    signal: Option<i32>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct FfmpegProgressPayload {
    pub stage: String,
    pub percent: f64,
    pub out_time_sec: f64,
    pub total_duration_sec: f64,
    pub speed: String,
    pub fps: String,
    pub line: String,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ProxyResult {
    pub input_path: String,
    pub proxy_path: String,
    pub encoder: String,
    pub cached: bool,
    pub duration_sec: f64,
    pub width: u32,
    pub height: u32,
    pub has_audio: bool,
    pub file_size_bytes: u64,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AudioPeaksResult {
    pub input_path: String,
    pub audio_path: String,
    pub audio_mime_type: String,
    pub sample_rate: u32,
    pub duration_sec: f64,
    pub has_audio: bool,
    pub peaks: Vec<f32>,
    pub peaks_per_sec: f64,
    pub audio_base64: Option<String>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct EdlRenderOutcome {
    pub output_path: String,
    pub encoder: String,
    pub total_duration_sec: f64,
    pub ass_path: Option<String>,
    pub used_sidechain_ducking: bool,
    pub used_loudnorm: bool,
    pub exit_code: Option<i32>,
}

#[derive(Debug, Clone, Default)]
struct MediaProbe {
    duration_sec: f64,
    width: u32,
    height: u32,
    has_audio: bool,
    has_video: bool,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct TimelineEdl {
    #[serde(default)]
    project_title: String,
    #[serde(default = "default_width")]
    width: u32,
    #[serde(default = "default_height")]
    height: u32,
    #[serde(default = "default_fps")]
    fps: u32,
    #[serde(default)]
    color_grade: String,
    #[serde(default)]
    color_adjust: ColorAdjust,
    #[serde(default = "default_ducking_db")]
    music_ducking_db: f64,
    #[serde(default = "default_lufs")]
    target_lufs: f64,
    #[serde(default = "default_true")]
    enable_loudnorm: bool,
    #[serde(default = "default_true")]
    enable_sidechain_ducking: bool,
    #[serde(default = "default_true")]
    burn_captions: bool,
    #[serde(default)]
    video_clips: Vec<VideoClipItem>,
    #[serde(default)]
    audio_clips: Vec<AudioClipItem>,
    #[serde(default)]
    cuts: Vec<VideoClipItem>,
    #[serde(default)]
    captions: Vec<CaptionPhrase>,
    #[serde(default)]
    caption_style: CaptionStyleConfig,
}

#[derive(Debug, Clone, Default, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ColorAdjust {
    #[serde(default)]
    brightness: f64,
    #[serde(default = "default_one")]
    contrast: f64,
    #[serde(default = "default_one")]
    saturation: f64,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct VideoClipItem {
    #[serde(default)]
    source_path: String,
    #[serde(default = "default_v1")]
    track: String,
    #[serde(default)]
    start_sec: f64,
    #[serde(default)]
    end_sec: f64,
    #[serde(default)]
    timeline_start_sec: Option<f64>,
    #[serde(default = "default_one")]
    speed: f64,
    #[serde(default)]
    zoom_punch: bool,
    #[serde(default = "default_one")]
    scale: f64,
    #[serde(default)]
    pos_x: f64,
    #[serde(default)]
    pos_y: f64,
    #[serde(default = "default_one")]
    opacity: f64,
    #[serde(default)]
    gain_db: f64,
    #[serde(default)]
    mute_audio: bool,
    #[serde(default)]
    has_audio: Option<bool>,
    #[serde(default)]
    bg_removal: bool,
    #[serde(default)]
    face_mask: bool,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AudioClipItem {
    #[serde(default)]
    source_path: String,
    #[serde(default = "default_a1")]
    track: String,
    #[serde(default = "default_audio_role")]
    role: String,
    #[serde(default)]
    start_sec: f64,
    #[serde(default)]
    end_sec: f64,
    #[serde(default)]
    timeline_start_sec: f64,
    #[serde(default = "default_one")]
    speed: f64,
    #[serde(default)]
    gain_db: f64,
    #[serde(default)]
    mute: bool,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct CaptionWord {
    #[serde(default)]
    text: String,
    #[serde(default)]
    highlight: bool,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct CaptionPhrase {
    #[serde(default)]
    start_sec: f64,
    #[serde(default)]
    end_sec: f64,
    #[serde(default)]
    text: String,
    #[serde(default)]
    words: Vec<CaptionWord>,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct CaptionStyleConfig {
    #[serde(default = "default_font")]
    font_name: String,
    #[serde(default = "default_font_size")]
    font_size: u32,
    #[serde(default = "default_primary_hex")]
    primary_color: String,
    #[serde(default = "default_highlight_hex")]
    highlight_color: String,
    #[serde(default = "default_outline_hex")]
    outline_color: String,
    #[serde(default = "default_y_pct")]
    y_pct: f64,
    #[serde(default = "default_true")]
    uppercase: bool,
    #[serde(default = "default_true")]
    bold: bool,
}

impl Default for CaptionStyleConfig {
    fn default() -> Self {
        Self {
            font_name: default_font(),
            font_size: default_font_size(),
            primary_color: default_primary_hex(),
            highlight_color: default_highlight_hex(),
            outline_color: default_outline_hex(),
            y_pct: default_y_pct(),
            uppercase: true,
            bold: true,
        }
    }
}

fn default_width() -> u32 {
    1080
}
fn default_height() -> u32 {
    1920
}
fn default_fps() -> u32 {
    60
}
fn default_ducking_db() -> f64 {
    -14.0
}
fn default_lufs() -> f64 {
    -14.0
}
fn default_true() -> bool {
    true
}
fn default_one() -> f64 {
    1.0
}
fn default_v1() -> String {
    "V1".to_string()
}
fn default_a1() -> String {
    "A1".to_string()
}
fn default_audio_role() -> String {
    "dialogue".to_string()
}
fn default_font() -> String {
    "Arial".to_string()
}
fn default_font_size() -> u32 {
    64
}
fn default_primary_hex() -> String {
    "#FFFFFF".to_string()
}
fn default_highlight_hex() -> String {
    "#38D6C4".to_string()
}
fn default_outline_hex() -> String {
    "#0B1426".to_string()
}
fn default_y_pct() -> f64 {
    78.0
}

fn taxtron_storage_dir(subdir: &str) -> Result<PathBuf, String> {
    let base = if let Ok(local_app_data) = std::env::var("LOCALAPPDATA") {
        let trimmed = local_app_data.trim();
        if !trimmed.is_empty() {
            PathBuf::from(trimmed).join("TaxtronStudio")
        } else {
            std::env::temp_dir().join("TaxtronStudio")
        }
    } else if let Ok(xdg) = std::env::var("XDG_CACHE_HOME") {
        PathBuf::from(xdg).join("TaxtronStudio")
    } else if let Ok(home) = std::env::var("HOME") {
        PathBuf::from(home)
            .join(".local")
            .join("share")
            .join("TaxtronStudio")
    } else {
        std::env::temp_dir().join("TaxtronStudio")
    };

    let target = base.join(subdir);
    fs::create_dir_all(&target)
        .map_err(|e| format!("Failed to create Taxtron storage dir {}: {e}", target.display()))?;
    Ok(target)
}

fn fnv1a_hex(input: &str) -> String {
    let mut hash: u64 = 0xcbf29ce484222325;
    for byte in input.as_bytes() {
        hash ^= *byte as u64;
        hash = hash.wrapping_mul(0x100000001b3);
    }
    format!("{hash:016x}")
}

fn file_cache_key(path: &Path) -> String {
    let canonical = fs::canonicalize(path).unwrap_or_else(|_| path.to_path_buf());
    let meta = fs::metadata(path).ok();
    let len = meta.as_ref().map(|m| m.len()).unwrap_or(0);
    let mtime = meta
        .and_then(|m| m.modified().ok())
        .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
        .map(|d| d.as_secs())
        .unwrap_or(0);
    fnv1a_hex(&format!("{}|{}|{}", canonical.to_string_lossy(), len, mtime))
}

fn sanitize_stem(path: &Path) -> String {
    let raw = path
        .file_stem()
        .and_then(|s| s.to_str())
        .unwrap_or("clip");
    let cleaned: String = raw
        .chars()
        .map(|c| if c.is_ascii_alphanumeric() { c } else { '_' })
        .take(36)
        .collect();
    if cleaned.is_empty() {
        "clip".to_string()
    } else {
        cleaned
    }
}

fn base64_encode(bytes: &[u8]) -> String {
    const TABLE: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut out = String::with_capacity(((bytes.len() + 2) / 3) * 4);
    for chunk in bytes.chunks(3) {
        let b0 = chunk[0] as u32;
        let b1 = if chunk.len() > 1 { chunk[1] as u32 } else { 0 };
        let b2 = if chunk.len() > 2 { chunk[2] as u32 } else { 0 };
        let triple = (b0 << 16) | (b1 << 8) | b2;
        out.push(TABLE[((triple >> 18) & 0x3f) as usize] as char);
        out.push(TABLE[((triple >> 12) & 0x3f) as usize] as char);
        if chunk.len() > 1 {
            out.push(TABLE[((triple >> 6) & 0x3f) as usize] as char);
        } else {
            out.push('=');
        }
        if chunk.len() > 2 {
            out.push(TABLE[(triple & 0x3f) as usize] as char);
        } else {
            out.push('=');
        }
    }
    out
}

fn parse_hms_to_seconds(hms: &str) -> Option<f64> {
    let parts: Vec<&str> = hms.trim().split(':').collect();
    if parts.len() != 3 {
        return None;
    }
    let h: f64 = parts[0].parse().ok()?;
    let m: f64 = parts[1].parse().ok()?;
    let s: f64 = parts[2].parse().ok()?;
    Some(h * 3600.0 + m * 60.0 + s)
}

fn parse_dimensions_from_video_line(line: &str) -> Option<(u32, u32)> {
    for token in line.split(|c: char| c == ',' || c == ' ' || c == '[' || c == ']') {
        let t = token.trim();
        if let Some((w_str, h_str)) = t.split_once('x') {
            if w_str.len() >= 2
                && h_str.len() >= 2
                && w_str.chars().all(|c| c.is_ascii_digit())
                && h_str.chars().all(|c| c.is_ascii_digit())
            {
                if let (Ok(w), Ok(h)) = (w_str.parse::<u32>(), h_str.parse::<u32>()) {
                    if (64..=16384).contains(&w) && (64..=16384).contains(&h) {
                        return Some((w, h));
                    }
                }
            }
        }
    }
    None
}

async fn run_ffmpeg_output(app: &AppHandle, args: &[String]) -> Result<(Option<i32>, Vec<u8>, String), String> {
    let output = app
        .shell()
        .sidecar("ffmpeg")
        .map_err(|e| format!("Failed to locate bundled FFmpeg sidecar: {e}"))?
        .args(args)
        .output()
        .await
        .map_err(|e| format!("Failed to execute bundled FFmpeg sidecar: {e}"))?;

    let stderr = String::from_utf8_lossy(&output.stderr).to_string();
    Ok((output.status.code(), output.stdout, stderr))
}

async fn probe_media_via_ffmpeg(app: &AppHandle, input_path: &str) -> MediaProbe {
    let args = vec![
        "-hide_banner".to_string(),
        "-i".to_string(),
        input_path.to_string(),
    ];
    let mut probe = MediaProbe::default();
    if let Ok((_, _, stderr)) = run_ffmpeg_output(app, &args).await {
        for line in stderr.lines() {
            let trimmed = line.trim();
            if let Some(rest) = trimmed.strip_prefix("Duration:") {
                if let Some(dur_token) = rest.split(',').next() {
                    if let Some(sec) = parse_hms_to_seconds(dur_token) {
                        probe.duration_sec = sec;
                    }
                }
            }
            if trimmed.contains("Stream #") && trimmed.contains("Video:") {
                probe.has_video = true;
                if probe.width == 0 {
                    if let Some((w, h)) = parse_dimensions_from_video_line(trimmed) {
                        probe.width = w;
                        probe.height = h;
                    }
                }
            }
            if trimmed.contains("Stream #") && trimmed.contains("Audio:") {
                probe.has_audio = true;
            }
        }
    }
    probe
}

/// Auto-detect an actually working hardware H.264 encoder on this machine
/// (`h264_nvenc` -> `h264_amf` -> `h264_qsv` -> `libx264` fallback).
async fn detect_hw_h264_encoder(app: &AppHandle, state: &State<'_, RenderState>) -> String {
    if let Ok(guard) = state.detected_encoder.lock() {
        if let Some(enc) = guard.as_ref() {
            return enc.clone();
        }
    }

    let candidates = ["h264_nvenc", "h264_amf", "h264_qsv"];
    let mut chosen = "libx264".to_string();

    for enc in candidates {
        let probe_args = vec![
            "-hide_banner".to_string(),
            "-loglevel".to_string(),
            "error".to_string(),
            "-f".to_string(),
            "lavfi".to_string(),
            "-i".to_string(),
            "color=c=black:s=128x128:d=0.05".to_string(),
            "-frames:v".to_string(),
            "1".to_string(),
            "-c:v".to_string(),
            enc.to_string(),
            "-f".to_string(),
            "null".to_string(),
            "-".to_string(),
        ];

        if let Ok((Some(0), _, _)) = run_ffmpeg_output(app, &probe_args).await {
            chosen = enc.to_string();
            break;
        }
    }

    if let Ok(mut guard) = state.detected_encoder.lock() {
        *guard = Some(chosen.clone());
    }
    chosen
}

fn encoder_args_for_proxy(encoder: &str) -> Vec<String> {
    match encoder {
        "h264_nvenc" => vec![
            "-c:v".into(),
            "h264_nvenc".into(),
            "-preset".into(),
            "p1".into(),
            "-rc".into(),
            "vbr".into(),
            "-cq".into(),
            "28".into(),
            "-b:v".into(),
            "0".into(),
        ],
        "h264_amf" => vec![
            "-c:v".into(),
            "h264_amf".into(),
            "-quality".into(),
            "speed".into(),
            "-rc".into(),
            "cqp".into(),
            "-qp_i".into(),
            "26".into(),
            "-qp_p".into(),
            "28".into(),
        ],
        "h264_qsv" => vec![
            "-c:v".into(),
            "h264_qsv".into(),
            "-preset".into(),
            "veryfast".into(),
            "-global_quality".into(),
            "26".into(),
        ],
        _ => vec![
            "-c:v".into(),
            "libx264".into(),
            "-preset".into(),
            "ultrafast".into(),
            "-crf".into(),
            "26".into(),
            "-tune".into(),
            "fastdecode".into(),
        ],
    }
}

fn encoder_args_for_deliver(encoder: &str) -> Vec<String> {
    match encoder {
        "h264_nvenc" => vec![
            "-c:v".into(),
            "h264_nvenc".into(),
            "-preset".into(),
            "p4".into(),
            "-rc".into(),
            "vbr".into(),
            "-cq".into(),
            "19".into(),
            "-b:v".into(),
            "0".into(),
        ],
        "h264_amf" => vec![
            "-c:v".into(),
            "h264_amf".into(),
            "-quality".into(),
            "balanced".into(),
            "-rc".into(),
            "cqp".into(),
            "-qp_i".into(),
            "19".into(),
            "-qp_p".into(),
            "21".into(),
        ],
        "h264_qsv" => vec![
            "-c:v".into(),
            "h264_qsv".into(),
            "-preset".into(),
            "medium".into(),
            "-global_quality".into(),
            "20".into(),
        ],
        _ => vec![
            "-c:v".into(),
            "libx264".into(),
            "-preset".into(),
            "fast".into(),
            "-crf".into(),
            "19".into(),
        ],
    }
}

fn hex_to_ass_color(hex: &str, fallback: &str) -> String {
    let cleaned = hex.trim().trim_start_matches('#');
    let src = if cleaned.len() == 6 && cleaned.chars().all(|c| c.is_ascii_hexdigit()) {
        cleaned
    } else {
        fallback.trim_start_matches('#')
    };
    let r = &src[0..2];
    let g = &src[2..4];
    let b = &src[4..6];
    format!("&H00{}{}{}", b.to_uppercase(), g.to_uppercase(), r.to_uppercase())
}

fn format_ass_time(sec: f64) -> String {
    let clamped = sec.max(0.0);
    let total_cs = (clamped * 100.0).round() as u64;
    let cs = total_cs % 100;
    let total_sec = total_cs / 100;
    let s = total_sec % 60;
    let total_min = total_sec / 60;
    let m = total_min % 60;
    let h = total_min / 60;
    format!("{h}:{m:02}:{s:02}.{cs:02}")
}

fn escape_ass_text(text: &str) -> String {
    text.replace('\\', "\\\\")
        .replace('{', "\\{")
        .replace('}', "\\}")
        .replace('\n', "\\N")
}

fn build_ass_subtitles(edl: &TimelineEdl, width: u32, height: u32) -> String {
    let style = &edl.caption_style;
    let primary = hex_to_ass_color(&style.primary_color, "FFFFFF");
    let highlight = hex_to_ass_color(&style.highlight_color, "38D6C4");
    let outline = hex_to_ass_color(&style.outline_color, "0B1426");
    let y_pct = style.y_pct.clamp(15.0, 90.0);
    let margin_v = (((100.0 - y_pct) / 100.0) * (height as f64)).round().max(24.0) as u32;
    let bold_flag = if style.bold { -1 } else { 0 };
    let font_size = style.font_size.clamp(24, 140);

    let mut ass = format!(
        "[Script Info]\nScriptType: v4.00+\nPlayResX: {width}\nPlayResY: {height}\nWrapStyle: 2\nScaledBorderAndShadow: yes\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: Default,{},{font_size},{primary},{highlight},{outline},&H80000000,{bold_flag},0,0,0,100,100,0,0,1,4,2,2,48,48,{margin_v},1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n",
        style.font_name.replace(',', " ")
    );

    for cap in &edl.captions {
        if cap.end_sec <= cap.start_sec {
            continue;
        }
        let start = format_ass_time(cap.start_sec);
        let end = format_ass_time(cap.end_sec);

        let body = if !cap.words.is_empty() {
            cap.words
                .iter()
                .map(|w| {
                    let raw = if style.uppercase {
                        w.text.to_uppercase()
                    } else {
                        w.text.clone()
                    };
                    let escaped = escape_ass_text(raw.trim());
                    if w.highlight {
                        format!("{{\\c{highlight}\\b1}}{escaped}{{\\c{primary}\\b{}}}", if style.bold { 1 } else { 0 })
                    } else {
                        escaped
                    }
                })
                .filter(|s| !s.is_empty())
                .collect::<Vec<_>>()
                .join(" ")
        } else {
            let raw = if style.uppercase {
                cap.text.to_uppercase()
            } else {
                cap.text.clone()
            };
            escape_ass_text(raw.trim())
        };

        if !body.is_empty() {
            ass.push_str(&format!("Dialogue: 0,{start},{end},Default,,0,0,0,,{body}\n"));
        }
    }

    ass
}

fn escape_ffmpeg_filter_path(path: &Path) -> String {
    let raw = path.to_string_lossy().replace('\\', "/");
    raw.replace(':', "\\:").replace('\'', "\\'")
}

fn build_atempo_chain(speed: f64) -> String {
    let mut s = speed.clamp(0.25, 4.0);
    let mut filters = Vec::new();
    while s > 2.0 {
        filters.push("atempo=2.0".to_string());
        s /= 2.0;
    }
    while s < 0.5 {
        filters.push("atempo=0.5".to_string());
        s /= 0.5;
    }
    if (s - 1.0).abs() > 0.005 {
        filters.push(format!("atempo={s:.4}"));
    }
    filters.join(",")
}

fn build_color_filter(grade: &str, adj: &ColorAdjust) -> Option<String> {
    let mut parts = Vec::new();
    match grade.trim().to_lowercase().as_str() {
        "cinema_teal" => {
            parts.push("colorbalance=bs=0.06:gs=0.02:rh=0.05:rm=0.02".to_string());
            parts.push("eq=contrast=1.08:saturation=1.10".to_string());
        }
        "warm_vlog" => {
            parts.push("colorbalance=rs=0.04:rm=0.05:bh=-0.04".to_string());
            parts.push("eq=brightness=0.02:saturation=1.12".to_string());
        }
        "punchy_brand" => {
            parts.push("eq=contrast=1.14:saturation=1.22:brightness=0.01".to_string());
        }
        "noir_contrast" => {
            parts.push("eq=contrast=1.28:saturation=0.18:brightness=-0.02".to_string());
        }
        "film_grain" => {
            parts.push("eq=contrast=1.06:saturation=0.92".to_string());
            parts.push("noise=alls=8:allf=t+u".to_string());
        }
        _ => {}
    }

    let b = adj.brightness.clamp(-0.5, 0.5);
    let c = adj.contrast.clamp(0.4, 2.0);
    let s = adj.saturation.clamp(0.0, 2.5);
    if b.abs() > 0.005 || (c - 1.0).abs() > 0.005 || (s - 1.0).abs() > 0.005 {
        parts.push(format!("eq=brightness={b:.3}:contrast={c:.3}:saturation={s:.3}"));
    }

    if parts.is_empty() {
        None
    } else {
        Some(parts.join(","))
    }
}

fn track_order(track: &str) -> u32 {
    track
        .trim()
        .trim_start_matches(['V', 'v', 'A', 'a'])
        .parse::<u32>()
        .unwrap_or(1)
}

/// Execute the bundled `binaries/ffmpeg` sidecar with the provided FFmpeg CLI arguments.
/// Streams `CommandEvent::Stderr` and `CommandEvent::Stdout` lines live to the frontend via
/// `"ffmpeg-progress"` and keeps the `CommandChild` handle in managed `RenderState` for cancellation.
#[tauri::command]
async fn render_video(
    app: AppHandle,
    state: State<'_, RenderState>,
    args: Vec<String>,
) -> Result<RenderOutcome, String> {
    if args.is_empty() {
        return Err("FFmpeg arguments cannot be empty.".to_string());
    }

    {
        let guard = state
            .active_child
            .lock()
            .map_err(|_| "Failed to lock render state.".to_string())?;
        if guard.is_some() {
            return Err(
                "Another local FFmpeg render is already running. Cancel it before starting a new render."
                    .to_string(),
            );
        }
    }

    let sidecar_cmd = app
        .shell()
        .sidecar("ffmpeg")
        .map_err(|e| format!("Failed to locate bundled FFmpeg sidecar: {e}"))?
        .args(&args);

    let (mut rx, child) = sidecar_cmd
        .spawn()
        .map_err(|e| format!("Failed to spawn bundled FFmpeg sidecar: {e}"))?;

    {
        let mut guard = state
            .active_child
            .lock()
            .map_err(|_| "Failed to lock render state.".to_string())?;
        *guard = Some(child);
    }

    let mut stderr_tail: VecDeque<String> = VecDeque::with_capacity(24);
    let mut stderr_lines: usize = 0;
    let mut exit_code: Option<i32> = None;
    let mut exit_signal: Option<i32> = None;
    let mut spawn_err: Option<String> = None;

    while let Some(event) = rx.recv().await {
        match event {
            CommandEvent::Stderr(bytes) => {
                let raw = String::from_utf8_lossy(&bytes);
                for segment in raw.split(['\r', '\n']) {
                    let line = segment.trim();
                    if line.is_empty() {
                        continue;
                    }
                    stderr_lines += 1;
                    if stderr_tail.len() >= 20 {
                        stderr_tail.pop_front();
                    }
                    stderr_tail.push_back(line.to_string());
                    let _ = app.emit("ffmpeg-progress", line.to_string());
                }
            }
            CommandEvent::Stdout(bytes) => {
                let raw = String::from_utf8_lossy(&bytes);
                for segment in raw.split(['\r', '\n']) {
                    let line = segment.trim();
                    if !line.is_empty() {
                        let _ = app.emit("ffmpeg-progress", line.to_string());
                    }
                }
            }
            CommandEvent::Error(err) => {
                spawn_err = Some(format!("FFmpeg process stream error: {err}"));
                break;
            }
            CommandEvent::Terminated(payload) => {
                exit_code = payload.code;
                exit_signal = payload.signal;
                let _ = app.emit(
                    "ffmpeg-terminated",
                    TerminatedPayload {
                        code: payload.code,
                        signal: payload.signal,
                    },
                );
                break;
            }
            _ => {}
        }
    }

    if let Ok(mut guard) = state.active_child.lock() {
        *guard = None;
    }

    if let Some(err) = spawn_err {
        return Err(err);
    }

    if exit_code == Some(0) {
        Ok(RenderOutcome {
            exit_code,
            signal: exit_signal,
            stderr_lines,
        })
    } else {
        let tail_summary = stderr_tail.into_iter().collect::<Vec<_>>().join(" | ");
        Err(format!(
            "FFmpeg exited with code {:?} (signal {:?}). {}",
            exit_code, exit_signal, tail_summary
        ))
    }
}

/// Transcode a source video into a lightweight 720p proxy inside `%LOCALAPPDATA%\TaxtronStudio\proxies`
/// (0 credits; auto-detects `h264_nvenc` / `h264_amf` / `h264_qsv` with `libx264 -preset ultrafast` fallback).
#[tauri::command]
async fn generate_proxy(
    app: AppHandle,
    state: State<'_, RenderState>,
    input_path: String,
) -> Result<ProxyResult, String> {
    let src_path = PathBuf::from(input_path.trim());
    if !src_path.exists() {
        return Err(format!("Source file does not exist: {}", src_path.display()));
    }

    let proxy_dir = taxtron_storage_dir("proxies")?;
    let stem = sanitize_stem(&src_path);
    let key = file_cache_key(&src_path);
    let proxy_path = proxy_dir.join(format!("{stem}_{key}_720p.mp4"));
    let proxy_str = proxy_path.to_string_lossy().to_string();

    let probe = probe_media_via_ffmpeg(&app, &input_path).await;
    let detected = detect_hw_h264_encoder(&app, &state).await;

    if proxy_path.exists() {
        if let Ok(meta) = fs::metadata(&proxy_path) {
            if meta.len() > 1024 {
                return Ok(ProxyResult {
                    input_path,
                    proxy_path: proxy_str,
                    encoder: detected,
                    cached: true,
                    duration_sec: probe.duration_sec,
                    width: probe.width,
                    height: probe.height,
                    has_audio: probe.has_audio,
                    file_size_bytes: meta.len(),
                });
            }
        }
    }

    let scale_filter =
        "scale='if(gte(iw,ih),-2,min(720,iw))':'if(gte(iw,ih),min(720,ih),-2)',scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p";

    let build_proxy_args = |enc: &str| -> Vec<String> {
        let mut args = vec![
            "-y".to_string(),
            "-hide_banner".to_string(),
            "-i".to_string(),
            input_path.clone(),
            "-vf".to_string(),
            scale_filter.to_string(),
        ];
        args.extend(encoder_args_for_proxy(enc));
        if probe.has_audio {
            args.extend([
                "-c:a".to_string(),
                "aac".to_string(),
                "-b:a".to_string(),
                "96k".to_string(),
                "-ac".to_string(),
                "2".to_string(),
            ]);
        } else {
            args.push("-an".to_string());
        }
        args.extend([
            "-movflags".to_string(),
            "+faststart".to_string(),
            proxy_str.clone(),
        ]);
        args
    };

    let mut active_encoder = detected.clone();
    let _ = app.emit(
        "ffmpeg-progress",
        FfmpegProgressPayload {
            stage: "proxy".to_string(),
            percent: 10.0,
            out_time_sec: 0.0,
            total_duration_sec: probe.duration_sec,
            speed: "".to_string(),
            fps: "".to_string(),
            line: format!("Generating 720p proxy ({active_encoder}) for {stem}..."),
        },
    );

    let (code, _, stderr) = run_ffmpeg_output(&app, &build_proxy_args(&active_encoder)).await?;
    if code != Some(0) && active_encoder != "libx264" {
        active_encoder = "libx264".to_string();
        let (fb_code, _, fb_stderr) =
            run_ffmpeg_output(&app, &build_proxy_args(&active_encoder)).await?;
        if fb_code != Some(0) {
            return Err(format!(
                "Proxy generation failed with both {detected} and libx264 fallback: {}",
                fb_stderr.lines().rev().take(6).collect::<Vec<_>>().join(" | ")
            ));
        }
    } else if code != Some(0) {
        return Err(format!(
            "Proxy generation failed: {}",
            stderr.lines().rev().take(6).collect::<Vec<_>>().join(" | ")
        ));
    }

    let file_size_bytes = fs::metadata(&proxy_path).map(|m| m.len()).unwrap_or(0);
    let _ = app.emit(
        "ffmpeg-progress",
        FfmpegProgressPayload {
            stage: "proxy".to_string(),
            percent: 100.0,
            out_time_sec: probe.duration_sec,
            total_duration_sec: probe.duration_sec,
            speed: "done".to_string(),
            fps: "".to_string(),
            line: format!("720p proxy ready ({active_encoder}): {proxy_str}"),
        },
    );

    Ok(ProxyResult {
        input_path,
        proxy_path: proxy_str,
        encoder: active_encoder,
        cached: false,
        duration_sec: probe.duration_sec,
        width: probe.width,
        height: probe.height,
        has_audio: probe.has_audio,
        file_size_bytes,
    })
}

/// Extract a lightweight 16kHz mono `.mp3` for fast cloud AI transcription
/// plus a normalized JSON peak array for timeline audio waveforms (0 credits).
#[tauri::command]
async fn extract_audio_and_peaks(
    app: AppHandle,
    input_path: String,
) -> Result<AudioPeaksResult, String> {
    let src_path = PathBuf::from(input_path.trim());
    if !src_path.exists() {
        return Err(format!("Source file does not exist: {}", src_path.display()));
    }

    let probe = probe_media_via_ffmpeg(&app, &input_path).await;
    if !probe.has_audio {
        return Ok(AudioPeaksResult {
            input_path,
            audio_path: String::new(),
            audio_mime_type: "audio/mpeg".to_string(),
            sample_rate: 16000,
            duration_sec: probe.duration_sec,
            has_audio: false,
            peaks: vec![0.0; 64],
            peaks_per_sec: if probe.duration_sec > 0.0 {
                64.0 / probe.duration_sec
            } else {
                10.0
            },
            audio_base64: None,
        });
    }

    let audio_dir = taxtron_storage_dir("audio")?;
    let stem = sanitize_stem(&src_path);
    let key = file_cache_key(&src_path);
    let mp3_path = audio_dir.join(format!("{stem}_{key}_16k.mp3"));
    let mp3_str = mp3_path.to_string_lossy().to_string();

    if !mp3_path.exists() || fs::metadata(&mp3_path).map(|m| m.len()).unwrap_or(0) < 256 {
        let mp3_args = vec![
            "-y".to_string(),
            "-hide_banner".to_string(),
            "-i".to_string(),
            input_path.clone(),
            "-vn".to_string(),
            "-ac".to_string(),
            "1".to_string(),
            "-ar".to_string(),
            "16000".to_string(),
            "-c:a".to_string(),
            "libmp3lame".to_string(),
            "-b:a".to_string(),
            "32k".to_string(),
            mp3_str.clone(),
        ];
        let (code, _, stderr) = run_ffmpeg_output(&app, &mp3_args).await?;
        if code != Some(0) {
            return Err(format!(
                "Failed to extract 16kHz mono MP3: {}",
                stderr.lines().rev().take(6).collect::<Vec<_>>().join(" | ")
            ));
        }
    }

    // Extract 8kHz mono s16le PCM to compute crisp timeline waveform peaks
    let pcm_args = vec![
        "-hide_banner".to_string(),
        "-loglevel".to_string(),
        "error".to_string(),
        "-i".to_string(),
        mp3_str.clone(),
        "-ac".to_string(),
        "1".to_string(),
        "-ar".to_string(),
        "8000".to_string(),
        "-f".to_string(),
        "s16le".to_string(),
        "pipe:1".to_string(),
    ];
    let (_, pcm_bytes, _) = run_ffmpeg_output(&app, &pcm_args).await?;

    let sample_count = pcm_bytes.len() / 2;
    let computed_dur = if probe.duration_sec > 0.0 {
        probe.duration_sec
    } else {
        (sample_count as f64) / 8000.0
    };

    let target_buckets = ((computed_dur * 12.0).round() as usize).clamp(64, 480);
    let mut peaks = Vec::with_capacity(target_buckets);
    if sample_count > 0 {
        let samples_per_bucket = (sample_count / target_buckets).max(1);
        for b in 0..target_buckets {
            let start = b * samples_per_bucket;
            if start >= sample_count {
                peaks.push(0.0);
                continue;
            }
            let end = ((b + 1) * samples_per_bucket).min(sample_count);
            let mut max_amp: i32 = 0;
            for idx in start..end {
                let byte_idx = idx * 2;
                let sample = i16::from_le_bytes([pcm_bytes[byte_idx], pcm_bytes[byte_idx + 1]]);
                let amp = (sample as i32).abs();
                if amp > max_amp {
                    max_amp = amp;
                }
            }
            let norm = ((max_amp as f32) / 32768.0).clamp(0.0, 1.0);
            peaks.push((norm * 1000.0).round() / 1000.0);
        }
    } else {
        peaks = vec![0.0; target_buckets];
    }

    let audio_base64 = fs::read(&mp3_path).ok().and_then(|raw| {
        if !raw.is_empty() && raw.len() <= 3_300_000 {
            Some(base64_encode(&raw))
        } else {
            None
        }
    });

    let peaks_per_sec = if computed_dur > 0.0 {
        (peaks.len() as f64) / computed_dur
    } else {
        12.0
    };

    Ok(AudioPeaksResult {
        input_path,
        audio_path: mp3_str,
        audio_mime_type: "audio/mpeg".to_string(),
        sample_rate: 16000,
        duration_sec: computed_dur,
        has_audio: true,
        peaks,
        peaks_per_sec,
        audio_base64,
    })
}

/// Compile a multi-track NLE EDL (`V1-V6`, `A1-A6`), burned-in `.ass` captions,
/// `-14 LUFS` `loudnorm`, and `sidechaincompress` music ducking into FFmpeg with
/// `-progress pipe:1`, emitting structured `ffmpeg-progress` events to the frontend (0 credits).
#[tauri::command]
async fn render_timeline_edl(
    app: AppHandle,
    state: State<'_, RenderState>,
    edl_json: String,
    output_path: String,
) -> Result<EdlRenderOutcome, String> {
    if output_path.trim().is_empty() {
        return Err("Output path cannot be empty.".to_string());
    }

    let edl: TimelineEdl =
        serde_json::from_str(&edl_json).map_err(|e| format!("Invalid EDL JSON payload: {e}"))?;

    let mut video_clips = if !edl.video_clips.is_empty() {
        edl.video_clips.clone()
    } else {
        edl.cuts.clone()
    };
    video_clips.retain(|c| !c.source_path.trim().is_empty() && c.end_sec > c.start_sec);

    if video_clips.is_empty() {
        return Err("Timeline EDL must contain at least one valid video clip with a local sourcePath.".to_string());
    }

    {
        let guard = state
            .active_child
            .lock()
            .map_err(|_| "Failed to lock render state.".to_string())?;
        if guard.is_some() {
            return Err("Another local FFmpeg render is already running. Cancel it first.".to_string());
        }
    }

    let out_w = (edl.width.clamp(320, 3840) / 2) * 2;
    let out_h = (edl.height.clamp(320, 3840) / 2) * 2;
    let fps = edl.fps.clamp(24, 60);

    // Deduplicate unique local source files into FFmpeg `-i` inputs
    let mut input_paths: Vec<String> = Vec::new();
    let mut input_index_map: HashMap<String, usize> = HashMap::new();
    let mut probe_map: HashMap<String, MediaProbe> = HashMap::new();

    for vc in &video_clips {
        let p = vc.source_path.trim().to_string();
        if !Path::new(&p).exists() {
            return Err(format!("Video clip source file missing on disk: {p}"));
        }
        if !input_index_map.contains_key(&p) {
            let idx = input_paths.len();
            input_paths.push(p.clone());
            input_index_map.insert(p.clone(), idx);
            probe_map.insert(p.clone(), probe_media_via_ffmpeg(&app, &p).await);
        }
    }

    let mut audio_clips: Vec<AudioClipItem> = edl
        .audio_clips
        .iter()
        .filter(|a| !a.mute && !a.source_path.trim().is_empty() && a.end_sec > a.start_sec)
        .cloned()
        .collect();

    for ac in &audio_clips {
        let p = ac.source_path.trim().to_string();
        if !Path::new(&p).exists() {
            return Err(format!("Audio clip source file missing on disk: {p}"));
        }
        if !input_index_map.contains_key(&p) {
            let idx = input_paths.len();
            input_paths.push(p.clone());
            input_index_map.insert(p.clone(), idx);
            probe_map.insert(p.clone(), probe_media_via_ffmpeg(&app, &p).await);
        }
    }

    // Separate V1 base track clips from V2-V6 overlay tracks
    let mut v1_clips: Vec<VideoClipItem> = Vec::new();
    let mut overlay_clips: Vec<VideoClipItem> = Vec::new();
    for vc in video_clips {
        if track_order(&vc.track) <= 1 {
            v1_clips.push(vc);
        } else {
            overlay_clips.push(vc);
        }
    }
    if v1_clips.is_empty() {
        // Promote lowest track to base if user placed clips only on V2+
        overlay_clips.sort_by_key(|c| track_order(&c.track));
        let min_track = track_order(&overlay_clips[0].track);
        let mut remaining = Vec::new();
        for c in overlay_clips {
            if track_order(&c.track) == min_track {
                v1_clips.push(c);
            } else {
                remaining.push(c);
            }
        }
        overlay_clips = remaining;
    }

    v1_clips.sort_by(|a, b| {
        a.timeline_start_sec
            .unwrap_or(0.0)
            .partial_cmp(&b.timeline_start_sec.unwrap_or(0.0))
            .unwrap_or(std::cmp::Ordering::Equal)
    });
    overlay_clips.sort_by_key(|c| track_order(&c.track));

    let mut filter_parts: Vec<String> = Vec::new();
    let mut v1_labels: Vec<String> = Vec::new();
    let mut voice_audio_labels: Vec<String> = Vec::new();
    let mut music_audio_labels: Vec<String> = Vec::new();
    let mut sfx_audio_labels: Vec<String> = Vec::new();

    let mut running_timeline_sec = 0.0_f64;

    for (idx, clip) in v1_clips.iter().enumerate() {
        let in_idx = input_index_map[clip.source_path.trim()];
        let speed = clip.speed.clamp(0.25, 4.0);
        let clip_dur = ((clip.end_sec - clip.start_sec).max(0.05)) / speed;
        let clip_tl_start = clip.timeline_start_sec.unwrap_or(running_timeline_sec);
        let v_label = format!("v1_seg_{idx}");

        let zoom_scale = if clip.zoom_punch {
            (clip.scale * 1.12).clamp(1.0, 2.5)
        } else {
            clip.scale.clamp(0.5, 2.5)
        };
        let scaled_w = (((out_w as f64) * zoom_scale).round() as u32).max(out_w);
        let scaled_h = (((out_h as f64) * zoom_scale).round() as u32).max(out_h);
        let scaled_w = (scaled_w / 2) * 2;
        let scaled_h = (scaled_h / 2) * 2;
        let max_dx = ((scaled_w - out_w) / 2) as i32;
        let max_dy = ((scaled_h - out_h) / 2) as i32;
        let crop_x = (max_dx - (clip.pos_x.round() as i32)).clamp(0, (scaled_w - out_w) as i32);
        let crop_y = (max_dy - (clip.pos_y.round() as i32)).clamp(0, (scaled_h - out_h) as i32);
        let mut extra_fx = String::new();
        if clip.face_mask {
            extra_fx.push_str(",vignette=PI/5");
        }
        if clip.bg_removal {
            extra_fx.push_str(",eq=contrast=1.06:saturation=1.04");
        }

        filter_parts.push(format!(
            "[{in_idx}:v]trim=start={:.3}:end={:.3},setpts=(PTS-STARTPTS)/{:.4},fps={fps},scale={scaled_w}:{scaled_h}:force_original_aspect_ratio=increase,crop={out_w}:{out_h}:{crop_x}:{crop_y},setsar=1{extra_fx},format=rgba[{v_label}]",
            clip.start_sec.max(0.0),
            clip.end_sec.max(clip.start_sec + 0.05),
            speed
        ));
        v1_labels.push(format!("[{v_label}]"));

        let source_has_audio = clip.has_audio.unwrap_or_else(|| {
            probe_map
                .get(clip.source_path.trim())
                .map(|p| p.has_audio)
                .unwrap_or(false)
        });
        if source_has_audio && !clip.mute_audio {
            let a_label = format!("v1_aud_{idx}");
            let delay_ms = (clip_tl_start.max(0.0) * 1000.0).round() as u64;
            let atempo = build_atempo_chain(speed);
            let mut chain = vec![
                format!(
                    "atrim=start={:.3}:end={:.3}",
                    clip.start_sec.max(0.0),
                    clip.end_sec.max(clip.start_sec + 0.05)
                ),
                "asetpts=PTS-STARTPTS".to_string(),
                "aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo".to_string(),
            ];
            if !atempo.is_empty() {
                chain.push(atempo);
            }
            if clip.gain_db.abs() > 0.05 {
                chain.push(format!("volume={:.2}dB", clip.gain_db.clamp(-36.0, 24.0)));
            }
            if delay_ms > 0 {
                chain.push(format!("adelay={delay_ms}|{delay_ms}"));
            }
            filter_parts.push(format!("[{in_idx}:a]{}[{a_label}]", chain.join(",")));
            voice_audio_labels.push(format!("[{a_label}]"));
        }

        running_timeline_sec = (clip_tl_start + clip_dur).max(running_timeline_sec + clip_dur);
    }

    let total_duration_sec = running_timeline_sec.max(0.5);

    // Concatenate V1 segments into [v_base]
    if v1_labels.len() == 1 {
        let single = v1_labels[0].trim_matches(['[', ']']);
        filter_parts.push(format!("[{single}]null[v_base]"));
    } else {
        filter_parts.push(format!(
            "{}concat=n={}:v=1:a=0[v_base]",
            v1_labels.join(""),
            v1_labels.len()
        ));
    }

    // Composite V2-V6 overlay tracks sequentially on top of [v_base]
    let mut current_v = "v_base".to_string();
    for (idx, ov) in overlay_clips.iter().enumerate() {
        let in_idx = input_index_map[ov.source_path.trim()];
        let speed = ov.speed.clamp(0.25, 4.0);
        let dur = ((ov.end_sec - ov.start_sec).max(0.05)) / speed;
        let t0 = ov.timeline_start_sec.unwrap_or(0.0).max(0.0);
        let t1 = (t0 + dur).min(total_duration_sec + 0.1);
        let ov_w = ((((out_w as f64) * ov.scale.clamp(0.1, 2.0)).round() as u32).max(32) / 2) * 2;
        let ov_h = ((((out_h as f64) * ov.scale.clamp(0.1, 2.0)).round() as u32).max(32) / 2) * 2;
        let alpha = ov.opacity.clamp(0.05, 1.0);
        let ov_label = format!("ov_src_{idx}");
        let next_v = format!("v_comp_{idx}");

        let pos_x = ((out_w as f64 - ov_w as f64) / 2.0 + ov.pos_x).round() as i32;
        let pos_y = ((out_h as f64 - ov_h as f64) / 2.0 + ov.pos_y).round() as i32;

        filter_parts.push(format!(
            "[{in_idx}:v]trim=start={:.3}:end={:.3},setpts=(PTS-STARTPTS)/{:.4}+{:.3}/TB,scale={ov_w}:{ov_h}:force_original_aspect_ratio=decrease,format=rgba,colorchannelmixer=aa={alpha:.3}[{ov_label}]",
            ov.start_sec.max(0.0),
            ov.end_sec.max(ov.start_sec + 0.05),
            speed,
            t0
        ));
        filter_parts.push(format!(
            "[{current_v}][{ov_label}]overlay=x={pos_x}:y={pos_y}:enable='between(t,{t0:.3},{t1:.3})':eof_action=pass[{next_v}]"
        ));
        current_v = next_v;
    }

    // Apply color grading / adjustments
    if let Some(color_expr) = build_color_filter(&edl.color_grade, &edl.color_adjust) {
        filter_parts.push(format!("[{current_v}]{color_expr}[v_graded]"));
        current_v = "v_graded".to_string();
    }

    // Generate & burn in .ass subtitles when captions exist
    let mut ass_path_out: Option<String> = None;
    if edl.burn_captions && !edl.captions.is_empty() {
        let render_dir = taxtron_storage_dir("renders")?;
        let job_hash = fnv1a_hex(&format!(
            "{}|{}|{}",
            edl.project_title,
            output_path,
            edl.captions.len()
        ));
        let ass_file = render_dir.join(format!("captions_{job_hash}.ass"));
        let ass_content = build_ass_subtitles(&edl, out_w, out_h);
        fs::write(&ass_file, ass_content)
            .map_err(|e| format!("Failed to write .ass subtitle file: {e}"))?;
        let escaped = escape_ffmpeg_filter_path(&ass_file);
        filter_parts.push(format!("[{current_v}]ass='{escaped}'[v_subbed]"));
        current_v = "v_subbed".to_string();
        ass_path_out = Some(ass_file.to_string_lossy().to_string());
    }

    filter_parts.push(format!("[{current_v}]format=yuv420p[vout]"));

    // Compile A1-A6 audio tracks (dialogue vs music vs SFX)
    audio_clips.sort_by_key(|c| track_order(&c.track));
    for (idx, ac) in audio_clips.iter().enumerate() {
        let in_idx = input_index_map[ac.source_path.trim()];
        let has_aud = probe_map
            .get(ac.source_path.trim())
            .map(|p| p.has_audio)
            .unwrap_or(true);
        if !has_aud {
            continue;
        }
        let speed = ac.speed.clamp(0.25, 4.0);
        let atempo = build_atempo_chain(speed);
        let delay_ms = (ac.timeline_start_sec.max(0.0) * 1000.0).round() as u64;
        let label = format!("a_trk_{idx}");
        let mut chain = vec![
            format!(
                "atrim=start={:.3}:end={:.3}",
                ac.start_sec.max(0.0),
                ac.end_sec.max(ac.start_sec + 0.05)
            ),
            "asetpts=PTS-STARTPTS".to_string(),
            "aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo".to_string(),
        ];
        if !atempo.is_empty() {
            chain.push(atempo);
        }
        if ac.gain_db.abs() > 0.05 {
            chain.push(format!("volume={:.2}dB", ac.gain_db.clamp(-36.0, 24.0)));
        }
        if delay_ms > 0 {
            chain.push(format!("adelay={delay_ms}|{delay_ms}"));
        }
        filter_parts.push(format!("[{in_idx}:a]{}[{label}]", chain.join(",")));

        let role = ac.role.trim().to_lowercase();
        let trk_num = track_order(&ac.track);
        if role == "music" || role == "bgm" || (role.is_empty() && (trk_num == 3 || trk_num == 4)) {
            music_audio_labels.push(format!("[{label}]"));
        } else if role == "sfx" || (role.is_empty() && trk_num >= 5) {
            sfx_audio_labels.push(format!("[{label}]"));
        } else {
            voice_audio_labels.push(format!("[{label}]"));
        }
    }

    let mut used_sidechain_ducking = false;
    let mut used_loudnorm = false;
    let has_any_audio =
        !voice_audio_labels.is_empty() || !music_audio_labels.is_empty() || !sfx_audio_labels.is_empty();

    if has_any_audio {
        if !voice_audio_labels.is_empty() {
            if voice_audio_labels.len() == 1 {
                let l = voice_audio_labels[0].trim_matches(['[', ']']);
                filter_parts.push(format!("[{l}]anull[voice_bus]"));
            } else {
                filter_parts.push(format!(
                    "{}amix=inputs={}:duration=longest:dropout_transition=0:normalize=0[voice_bus]",
                    voice_audio_labels.join(""),
                    voice_audio_labels.len()
                ));
            }
        }

        if !music_audio_labels.is_empty() {
            if music_audio_labels.len() == 1 {
                let l = music_audio_labels[0].trim_matches(['[', ']']);
                filter_parts.push(format!("[{l}]anull[music_bus]"));
            } else {
                filter_parts.push(format!(
                    "{}amix=inputs={}:duration=longest:dropout_transition=0:normalize=0[music_bus]",
                    music_audio_labels.join(""),
                    music_audio_labels.len()
                ));
            }
        }

        if !sfx_audio_labels.is_empty() {
            if sfx_audio_labels.len() == 1 {
                let l = sfx_audio_labels[0].trim_matches(['[', ']']);
                filter_parts.push(format!("[{l}]anull[sfx_bus]"));
            } else {
                filter_parts.push(format!(
                    "{}amix=inputs={}:duration=longest:dropout_transition=0:normalize=0[sfx_bus]",
                    sfx_audio_labels.join(""),
                    sfx_audio_labels.len()
                ));
            }
        }

        let mut master_inputs: Vec<String> = Vec::new();
        if !voice_audio_labels.is_empty() && !music_audio_labels.is_empty() && edl.enable_sidechain_ducking {
            used_sidechain_ducking = true;
            let duck_ratio = ((-edl.music_ducking_db).clamp(4.0, 24.0) / 2.2).clamp(2.5, 12.0);
            filter_parts.push("[voice_bus]asplit=2[voice_main][voice_sc]".to_string());
            filter_parts.push(format!(
                "[music_bus][voice_sc]sidechaincompress=threshold=0.03:ratio={duck_ratio:.2}:attack=25:release=260:makeup=1[music_ducked]"
            ));
            master_inputs.push("[voice_main]".to_string());
            master_inputs.push("[music_ducked]".to_string());
        } else {
            if !voice_audio_labels.is_empty() {
                master_inputs.push("[voice_bus]".to_string());
            }
            if !music_audio_labels.is_empty() {
                master_inputs.push("[music_bus]".to_string());
            }
        }
        if !sfx_audio_labels.is_empty() {
            master_inputs.push("[sfx_bus]".to_string());
        }

        if master_inputs.len() == 1 {
            let l = master_inputs[0].trim_matches(['[', ']']);
            filter_parts.push(format!("[{l}]anull[master_pre]"));
        } else {
            filter_parts.push(format!(
                "{}amix=inputs={}:duration=longest:dropout_transition=0:normalize=0[master_pre]",
                master_inputs.join(""),
                master_inputs.len()
            ));
        }

        if edl.enable_loudnorm {
            used_loudnorm = true;
            let lufs = edl.target_lufs.clamp(-24.0, -8.0);
            filter_parts.push(format!(
                "[master_pre]loudnorm=I={lufs:.1}:TP=-1.5:LRA=11,atrim=0:{total_duration_sec:.3}[aout]"
            ));
        } else {
            filter_parts.push(format!("[master_pre]atrim=0:{total_duration_sec:.3}[aout]"));
        }
    }

    let filter_complex = filter_parts.join(";");
    let detected = detect_hw_h264_encoder(&app, &state).await;

    let build_render_args = |enc: &str| -> Vec<String> {
        let mut args = vec!["-y".to_string(), "-hide_banner".to_string(), "-nostats".to_string()];
        for path in &input_paths {
            args.push("-i".to_string());
            args.push(path.clone());
        }
        args.push("-filter_complex".to_string());
        args.push(filter_complex.clone());
        args.push("-map".to_string());
        args.push("[vout]".to_string());
        if has_any_audio {
            args.push("-map".to_string());
            args.push("[aout]".to_string());
        }
        args.extend(encoder_args_for_deliver(enc));
        args.extend(["-r".to_string(), fps.to_string()]);
        if has_any_audio {
            args.extend([
                "-c:a".to_string(),
                "aac".to_string(),
                "-b:a".to_string(),
                "192k".to_string(),
                "-ar".to_string(),
                "48000".to_string(),
            ]);
        }
        args.extend([
            "-movflags".to_string(),
            "+faststart".to_string(),
            "-progress".to_string(),
            "pipe:1".to_string(),
            output_path.clone(),
        ]);
        args
    };

    async fn execute_streaming_edl_ffmpeg(
        app: &AppHandle,
        state: &RenderState,
        enc: &str,
        args: &[String],
        total_duration_sec: f64,
    ) -> Result<Option<i32>, String> {
        let sidecar_cmd = app
            .shell()
            .sidecar("ffmpeg")
            .map_err(|e| format!("Failed to locate bundled FFmpeg sidecar: {e}"))?
            .args(args);

        let (mut rx, child) = sidecar_cmd
            .spawn()
            .map_err(|e| format!("Failed to spawn FFmpeg sidecar: {e}"))?;

        {
            let mut guard = state
                .active_child
                .lock()
                .map_err(|_| "Failed to lock render state.".to_string())?;
            *guard = Some(child);
        }

        let mut stderr_tail: VecDeque<String> = VecDeque::with_capacity(24);
        let mut cur_speed = String::new();
        let mut cur_fps = String::new();
        let mut cur_out_sec = 0.0_f64;
        let mut exit_code: Option<i32> = None;
        let mut spawn_err: Option<String> = None;

        while let Some(event) = rx.recv().await {
            match event {
                CommandEvent::Stdout(bytes) => {
                    let raw = String::from_utf8_lossy(&bytes);
                    for line in raw.lines() {
                        let trimmed = line.trim();
                        if let Some((k, v)) = trimmed.split_once('=') {
                            match k {
                                "out_time_us" | "out_time_ms" => {
                                    if let Ok(us) = v.trim().parse::<i64>() {
                                        cur_out_sec = (us.max(0) as f64) / 1_000_000.0;
                                    }
                                }
                                "speed" => cur_speed = v.trim().to_string(),
                                "fps" => cur_fps = v.trim().to_string(),
                                "progress" => {
                                    let pct = if v.trim() == "end" {
                                        100.0
                                    } else {
                                        ((cur_out_sec / total_duration_sec) * 100.0).clamp(0.0, 99.5)
                                    };
                                    let _ = app.emit(
                                        "ffmpeg-progress",
                                        FfmpegProgressPayload {
                                            stage: "deliver".to_string(),
                                            percent: (pct * 10.0).round() / 10.0,
                                            out_time_sec: (cur_out_sec * 100.0).round() / 100.0,
                                            total_duration_sec: (total_duration_sec * 100.0).round() / 100.0,
                                            speed: cur_speed.clone(),
                                            fps: cur_fps.clone(),
                                            line: format!(
                                                "Rendering {enc}: {:.1}% ({:.1}s / {:.1}s) speed={} fps={}",
                                                pct, cur_out_sec, total_duration_sec, cur_speed, cur_fps
                                            ),
                                        },
                                    );
                                }
                                _ => {}
                            }
                        }
                    }
                }
                CommandEvent::Stderr(bytes) => {
                    let raw = String::from_utf8_lossy(&bytes);
                    for seg in raw.split(['\r', '\n']) {
                        let line = seg.trim();
                        if line.is_empty() {
                            continue;
                        }
                        if stderr_tail.len() >= 20 {
                            stderr_tail.pop_front();
                        }
                        stderr_tail.push_back(line.to_string());
                    }
                }
                CommandEvent::Error(err) => {
                    spawn_err = Some(format!("FFmpeg stream error: {err}"));
                    break;
                }
                CommandEvent::Terminated(payload) => {
                    exit_code = payload.code;
                    let _ = app.emit(
                        "ffmpeg-terminated",
                        TerminatedPayload {
                            code: payload.code,
                            signal: payload.signal,
                        },
                    );
                    break;
                }
                _ => {}
            }
        }

        if let Ok(mut guard) = state.active_child.lock() {
            *guard = None;
        }

        if let Some(err) = spawn_err {
            return Err(err);
        }
        if exit_code == Some(0) {
            Ok(exit_code)
        } else {
            Err(format!(
                "FFmpeg exited with code {:?}: {}",
                exit_code,
                stderr_tail.into_iter().collect::<Vec<_>>().join(" | ")
            ))
        }
    }

    let mut used_encoder = detected.clone();
    let initial_args = build_render_args(&used_encoder);
    let result = match execute_streaming_edl_ffmpeg(
        &app,
        state.inner(),
        &used_encoder,
        &initial_args,
        total_duration_sec,
    )
    .await
    {
        Ok(code) => Ok(code),
        Err(first_err) if used_encoder != "libx264" => {
            used_encoder = "libx264".to_string();
            let _ = app.emit(
                "ffmpeg-progress",
                FfmpegProgressPayload {
                    stage: "deliver".to_string(),
                    percent: 0.0,
                    out_time_sec: 0.0,
                    total_duration_sec,
                    speed: "".to_string(),
                    fps: "".to_string(),
                    line: format!("Hardware encoder {detected} failed ({first_err}); retrying with libx264..."),
                },
            );
            let fallback_args = build_render_args(&used_encoder);
            execute_streaming_edl_ffmpeg(
                &app,
                state.inner(),
                &used_encoder,
                &fallback_args,
                total_duration_sec,
            )
            .await
        }
        Err(err) => Err(err),
    }?;

    Ok(EdlRenderOutcome {
        output_path,
        encoder: used_encoder,
        total_duration_sec,
        ass_path: ass_path_out,
        used_sidechain_ducking,
        used_loudnorm,
        exit_code: result,
    })
}

/// Kill the active FFmpeg sidecar process cleanly if one is running.
#[tauri::command]
fn cancel_render(app: AppHandle, state: State<'_, RenderState>) -> Result<bool, String> {
    let maybe_child = {
        let mut guard = state
            .active_child
            .lock()
            .map_err(|_| "Failed to lock render state.".to_string())?;
        guard.take()
    };

    if let Some(child) = maybe_child {
        child
            .kill()
            .map_err(|e| format!("Failed to kill active FFmpeg process: {e}"))?;
        let _ = app.emit("ffmpeg-progress", "[taxtron-desktop] Render canceled by user.");
        Ok(true)
    } else {
        Ok(false)
    }
}

/// Shared generation counter to cleanly cancel stale pending browser auth listeners.
#[derive(Default)]
pub struct DesktopAuthState {
    generation: Arc<AtomicU64>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DesktopAuthCallbackResult {
    pub id_token: Option<String>,
    pub access_token: Option<String>,
    pub custom_token: Option<String>,
    pub email: Option<String>,
    pub display_name: Option<String>,
    pub photo_url: Option<String>,
}

#[derive(Debug, Default, Deserialize)]
struct DesktopAuthIncoming {
    #[serde(default)]
    state: String,
    #[serde(default, alias = "idToken")]
    id_token: Option<String>,
    #[serde(default, alias = "accessToken")]
    access_token: Option<String>,
    #[serde(default, alias = "customToken")]
    custom_token: Option<String>,
    #[serde(default)]
    email: Option<String>,
    #[serde(default, alias = "displayName")]
    display_name: Option<String>,
    #[serde(default, alias = "photoURL", alias = "photoUrl")]
    photo_url: Option<String>,
    #[serde(default)]
    error: Option<String>,
}

fn generate_auth_state_nonce(gen_id: u64) -> String {
    let now_ns = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_nanos())
        .unwrap_or(0);
    let pid = std::process::id();
    let part_a = fnv1a_hex(&format!("taxtron-auth-a|{now_ns}|{pid}|{gen_id}"));
    let part_b = fnv1a_hex(&format!(
        "taxtron-auth-b|{}|{}|{}",
        now_ns.wrapping_mul(2654435761),
        pid.wrapping_add(17),
        gen_id.wrapping_mul(11400714819323198485)
    ));
    format!("{part_a}{part_b}")
}

fn percent_decode(input: &str) -> String {
    let bytes = input.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        match bytes[i] {
            b'+' => {
                out.push(b' ');
                i += 1;
            }
            b'%' if i + 2 < bytes.len() => {
                let hex = std::str::from_utf8(&bytes[i + 1..i + 3]).unwrap_or("");
                if let Ok(val) = u8::from_str_radix(hex, 16) {
                    out.push(val);
                    i += 3;
                } else {
                    out.push(bytes[i]);
                    i += 1;
                }
            }
            b => {
                out.push(b);
                i += 1;
            }
        }
    }
    String::from_utf8_lossy(&out).to_string()
}

fn parse_urlencoded_pairs(input: &str) -> HashMap<String, String> {
    let mut map = HashMap::new();
    for pair in input.split('&') {
        if pair.is_empty() {
            continue;
        }
        if let Some((k, v)) = pair.split_once('=') {
            map.insert(percent_decode(k), percent_decode(v));
        } else {
            map.insert(percent_decode(pair), String::new());
        }
    }
    map
}

fn non_empty_opt(val: Option<String>) -> Option<String> {
    val.and_then(|s| {
        let trimmed = s.trim();
        if trimmed.is_empty() {
            None
        } else {
            Some(trimmed.to_string())
        }
    })
}

fn allowed_cors_origin(origin: Option<&str>) -> String {
    if let Some(orig) = origin {
        let trimmed = orig.trim();
        if trimmed == "https://taxtron.in"
            || trimmed == "https://www.taxtron.in"
            || trimmed.starts_with("http://localhost:")
            || trimmed.starts_with("http://127.0.0.1:")
            || trimmed == "http://localhost"
            || trimmed == "http://127.0.0.1"
        {
            return trimmed.to_string();
        }
    }
    "https://taxtron.in".to_string()
}

fn write_http_response(
    stream: &mut TcpStream,
    status: &str,
    content_type: &str,
    cors_origin: &str,
    body: &str,
) {
    let is_no_content = status.starts_with("204");
    let resp = if is_no_content {
        format!(
            "HTTP/1.1 {status}\r\n\
             Access-Control-Allow-Origin: {cors_origin}\r\n\
             Vary: Origin\r\n\
             Access-Control-Allow-Methods: POST, GET, OPTIONS\r\n\
             Access-Control-Allow-Headers: Content-Type, Accept\r\n\
             Access-Control-Allow-Private-Network: true\r\n\
             Access-Control-Max-Age: 600\r\n\
             Cache-Control: no-store\r\n\
             Connection: close\r\n\r\n"
        )
    } else {
        format!(
            "HTTP/1.1 {status}\r\n\
             Content-Type: {content_type}\r\n\
             Content-Length: {}\r\n\
             Access-Control-Allow-Origin: {cors_origin}\r\n\
             Vary: Origin\r\n\
             Access-Control-Allow-Methods: POST, GET, OPTIONS\r\n\
             Access-Control-Allow-Headers: Content-Type, Accept\r\n\
             Access-Control-Allow-Private-Network: true\r\n\
             Cache-Control: no-store\r\n\
             Connection: close\r\n\r\n\
             {body}",
            body.as_bytes().len()
        )
    };
    let _ = stream.write_all(resp.as_bytes());
    let _ = stream.flush();
}

fn html_success_page(account_label: &str) -> String {
    let safe_label = account_label
        .replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;");
    format!(
        r#"<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Taxtron Studio PC — Signed In</title>
  <style>
    body {{ margin:0; min-height:100vh; display:grid; place-items:center; padding:24px; background:#060911; color:#eef4fc; font-family:Inter,system-ui,sans-serif; }}
    .card {{ max-width:420px; width:100%; padding:28px; border-radius:18px; background:rgba(12,19,34,.94); border:1px solid rgba(56,214,196,.4); text-align:center; box-shadow:0 24px 60px rgba(0,0,0,.55); }}
    .badge {{ display:inline-block; padding:4px 10px; border-radius:999px; font-size:11px; font-weight:700; color:#38d6c4; background:rgba(56,214,196,.12); border:1px solid rgba(56,214,196,.35); margin-bottom:12px; }}
    h1 {{ margin:0 0 10px; font-size:22px; }}
    p {{ margin:0; font-size:14px; color:#9db2ce; line-height:1.55; }}
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">TAXTRON STUDIO PC</span>
    <h1>Signed In Successfully</h1>
    <p>Connected as <strong>{safe_label}</strong>. Your credit wallet is syncing inside Taxtron Studio PC — you can safely close this browser tab.</p>
  </div>
  <script>setTimeout(function(){{ try {{ window.close(); }} catch (e) {{}} }}, 1100);</script>
</body>
</html>"#
    )
}

fn handle_loopback_auth_connection(
    mut stream: TcpStream,
    expected_state: &str,
) -> Option<Result<DesktopAuthCallbackResult, String>> {
    let _ = stream.set_read_timeout(Some(Duration::from_secs(3)));
    let _ = stream.set_write_timeout(Some(Duration::from_secs(3)));

    let mut raw = Vec::with_capacity(4096);
    let mut buf = [0u8; 2048];
    let header_end = loop {
        match stream.read(&mut buf) {
            Ok(0) => return None,
            Ok(n) => {
                raw.extend_from_slice(&buf[..n]);
                if let Some(pos) = raw.windows(4).position(|w| w == b"\r\n\r\n") {
                    break pos + 4;
                }
                if raw.len() > 65_536 {
                    return None;
                }
            }
            Err(_) => return None,
        }
    };

    let header_text = String::from_utf8_lossy(&raw[..header_end]).to_string();
    let mut lines = header_text.lines();
    let request_line = lines.next().unwrap_or("");
    let mut req_parts = request_line.split_whitespace();
    let method = req_parts.next().unwrap_or("").to_uppercase();
    let target = req_parts.next().unwrap_or("/");

    let mut headers: HashMap<String, String> = HashMap::new();
    for line in lines {
        if let Some((k, v)) = line.split_once(':') {
            headers.insert(k.trim().to_ascii_lowercase(), v.trim().to_string());
        }
    }

    let cors_origin = allowed_cors_origin(headers.get("origin").map(|s| s.as_str()));

    if method == "OPTIONS" {
        write_http_response(&mut stream, "204 No Content", "text/plain", &cors_origin, "");
        return None;
    }

    let (path, query) = target.split_once('?').unwrap_or((target, ""));
    if path != "/callback" && path != "/auth/callback" {
        write_http_response(
            &mut stream,
            "404 Not Found",
            "text/plain",
            &cors_origin,
            "Not Found",
        );
        return None;
    }

    let content_length = headers
        .get("content-length")
        .and_then(|v| v.parse::<usize>().ok())
        .unwrap_or(0)
        .min(131_072);

    while raw.len() < header_end + content_length {
        match stream.read(&mut buf) {
            Ok(0) => break,
            Ok(n) => raw.extend_from_slice(&buf[..n]),
            Err(_) => break,
        }
    }

    let body_bytes = if raw.len() >= header_end {
        let end = (header_end + content_length).min(raw.len());
        &raw[header_end..end]
    } else {
        &[]
    };
    let body_str = String::from_utf8_lossy(body_bytes).to_string();
    let content_type = headers
        .get("content-type")
        .map(|s| s.to_ascii_lowercase())
        .unwrap_or_default();
    let is_json = content_type.contains("application/json");

    let incoming: DesktopAuthIncoming = if method == "POST" && is_json {
        match serde_json::from_str(&body_str) {
            Ok(parsed) => parsed,
            Err(_) => {
                write_http_response(
                    &mut stream,
                    "400 Bad Request",
                    "application/json",
                    &cors_origin,
                    r#"{"ok":false,"error":"Invalid JSON payload"}"#,
                );
                return None;
            }
        }
    } else {
        let source = if method == "POST" && !body_str.trim().is_empty() {
            body_str.as_str()
        } else {
            query
        };
        let pairs = parse_urlencoded_pairs(source);
        DesktopAuthIncoming {
            state: pairs.get("state").cloned().unwrap_or_default(),
            id_token: pairs
                .get("idToken")
                .or_else(|| pairs.get("id_token"))
                .cloned(),
            access_token: pairs
                .get("accessToken")
                .or_else(|| pairs.get("access_token"))
                .cloned(),
            custom_token: pairs
                .get("customToken")
                .or_else(|| pairs.get("custom_token"))
                .cloned(),
            email: pairs.get("email").cloned(),
            display_name: pairs
                .get("displayName")
                .or_else(|| pairs.get("display_name"))
                .cloned(),
            photo_url: pairs
                .get("photoURL")
                .or_else(|| pairs.get("photoUrl"))
                .cloned(),
            error: pairs.get("error").cloned(),
        }
    };

    if incoming.state.trim() != expected_state {
        write_http_response(
            &mut stream,
            "403 Forbidden",
            if is_json {
                "application/json"
            } else {
                "text/plain; charset=utf-8"
            },
            &cors_origin,
            if is_json {
                r#"{"ok":false,"error":"State mismatch"}"#
            } else {
                "Invalid or expired sign-in state. Please retry from Taxtron Studio PC."
            },
        );
        return None;
    }

    if let Some(err_msg) = non_empty_opt(incoming.error) {
        write_http_response(
            &mut stream,
            "200 OK",
            if is_json {
                "application/json"
            } else {
                "text/plain; charset=utf-8"
            },
            &cors_origin,
            if is_json {
                r#"{"ok":false}"#
            } else {
                "Sign-in canceled. You can close this browser tab."
            },
        );
        return Some(Err(err_msg));
    }

    let result = DesktopAuthCallbackResult {
        id_token: non_empty_opt(incoming.id_token),
        access_token: non_empty_opt(incoming.access_token),
        custom_token: non_empty_opt(incoming.custom_token),
        email: non_empty_opt(incoming.email),
        display_name: non_empty_opt(incoming.display_name),
        photo_url: non_empty_opt(incoming.photo_url),
    };

    if result.id_token.is_none() && result.access_token.is_none() && result.custom_token.is_none() {
        write_http_response(
            &mut stream,
            "400 Bad Request",
            if is_json {
                "application/json"
            } else {
                "text/plain; charset=utf-8"
            },
            &cors_origin,
            if is_json {
                r#"{"ok":false,"error":"Missing auth token"}"#
            } else {
                "Missing authentication token. Please retry Sign In."
            },
        );
        return None;
    }

    if is_json {
        write_http_response(
            &mut stream,
            "200 OK",
            "application/json",
            &cors_origin,
            r#"{"ok":true}"#,
        );
    } else {
        let label = result
            .email
            .as_deref()
            .or(result.display_name.as_deref())
            .unwrap_or("Taxtron Creator");
        let html = html_success_page(label);
        write_http_response(
            &mut stream,
            "200 OK",
            "text/html; charset=utf-8",
            &cors_origin,
            &html,
        );
    }

    Some(Ok(result))
}

/// Open the user's real system browser to `https://taxtron.in/studio/auth` with an ephemeral
/// `127.0.0.1` loopback listener, eliminating WebView2 `auth/popup-blocked` failures.
#[tauri::command]
async fn start_desktop_google_auth(
    app: AppHandle,
    auth_state: State<'_, DesktopAuthState>,
    auth_page_url: Option<String>,
) -> Result<DesktopAuthCallbackResult, String> {
    let my_gen = auth_state.generation.fetch_add(1, Ordering::SeqCst) + 1;
    let shared_gen = Arc::clone(&auth_state.generation);

    let listener = TcpListener::bind("127.0.0.1:0")
        .map_err(|e| format!("Failed to start local sign-in listener: {e}"))?;
    let port = listener
        .local_addr()
        .map_err(|e| format!("Failed to read local sign-in port: {e}"))?
        .port();
    listener
        .set_nonblocking(true)
        .map_err(|e| format!("Failed to configure sign-in listener: {e}"))?;

    let expected_state = generate_auth_state_nonce(my_gen);
    let base_url = auth_page_url
        .as_deref()
        .map(str::trim)
        .filter(|s| {
            s.starts_with("https://taxtron.in/")
                || s.starts_with("https://www.taxtron.in/")
                || s.starts_with("http://localhost")
                || s.starts_with("http://127.0.0.1")
        })
        .unwrap_or("https://taxtron.in/studio/auth/");
    let sep = if base_url.contains('?') { '&' } else { '?' };
    let launch_url = format!("{base_url}{sep}port={port}&state={expected_state}");

    app.opener()
        .open_url(&launch_url, None::<&str>)
        .map_err(|e| format!("Failed to open system browser for Google Sign-In: {e}"))?;

    let app_for_focus = app.clone();
    let outcome = tauri::async_runtime::spawn_blocking(move || {
        let deadline = Instant::now() + Duration::from_secs(120);
        loop {
            if shared_gen.load(Ordering::SeqCst) != my_gen {
                return Err("Sign-in canceled or superseded by a newer request.".to_string());
            }
            if Instant::now() >= deadline {
                return Err("Browser sign-in timed out after 2 minutes. Please click Sign In again.".to_string());
            }

            match listener.accept() {
                Ok((stream, _addr)) => {
                    if let Some(res) = handle_loopback_auth_connection(stream, &expected_state) {
                        return res;
                    }
                }
                Err(ref e) if e.kind() == std::io::ErrorKind::WouldBlock => {
                    std::thread::sleep(Duration::from_millis(50));
                }
                Err(e) => {
                    return Err(format!("Local sign-in listener error: {e}"));
                }
            }
        }
    })
    .await
    .map_err(|e| format!("Desktop sign-in task interrupted: {e}"))?;

    if outcome.is_ok() {
        if let Some(win) = app_for_focus.get_webview_window("main") {
            let _ = win.unminimize();
            let _ = win.set_focus();
        }
    }

    outcome
}

/// Cancel any currently pending desktop browser sign-in listener.
#[tauri::command]
fn cancel_desktop_google_auth(auth_state: State<'_, DesktopAuthState>) -> bool {
    auth_state.generation.fetch_add(1, Ordering::SeqCst);
    true
}

/// Desktop workstation runtime health & hardware capability info.
#[tauri::command]
async fn get_desktop_info(
    app: AppHandle,
    state: State<'_, RenderState>,
) -> Result<serde_json::Value, String> {
    let proxy_dir = taxtron_storage_dir("proxies")
        .map(|p| p.to_string_lossy().to_string())
        .unwrap_or_default();
    let encoder = detect_hw_h264_encoder(&app, &state).await;

    Ok(serde_json::json!({
        "app": "Taxtron AI Video Studio Desktop NLE",
        "version": env!("CARGO_PKG_VERSION"),
        "sidecar": "binaries/ffmpeg",
        "proxyDir": proxy_dir,
        "encoder": encoder,
        "platform": std::env::consts::OS,
        "arch": std::env::consts::ARCH,
        "capabilities": ["dialog", "fs", "opener", "browser-google-auth", "ffmpeg-sidecar", "local-zero-credit-render"]
    }))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_opener::init())
        .manage(RenderState::default())
        .manage(DesktopAuthState::default())
        .invoke_handler(tauri::generate_handler![
            render_video,
            cancel_render,
            get_desktop_info,
            generate_proxy,
            extract_audio_and_peaks,
            render_timeline_edl,
            start_desktop_google_auth,
            cancel_desktop_google_auth
        ])
        .run(tauri::generate_context!())
        .expect("error while running Taxtron AI Video Studio desktop");
}
