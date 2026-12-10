use serde::{Deserialize, Serialize};
use std::collections::{HashMap, VecDeque};
use std::fs;
use std::io::{Read, Write};
use std::net::{TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant, SystemTime, UNIX_EPOCH};
use tauri::{AppHandle, Emitter, Manager, State};
use tauri_plugin_opener::OpenerExt;
use tauri_plugin_shell::process::{CommandChild, CommandEvent};
use tauri_plugin_shell::ShellExt;

/// Managed runtime state holding the active FFmpeg sidecar process (for cancellation)
/// and the cached hardware H.264 / HEVC encoder detection results.
#[derive(Default)]
pub struct RenderState {
    active_child: Mutex<Option<CommandChild>>,
    cancel_requested: Arc<AtomicBool>,
    detected_encoder: Mutex<Option<String>>,
    supported_encoders: Mutex<Option<Vec<String>>>,
}

/// RAII guard that removes temporary render/staging files when dropped unless disarmed.
struct TempFileGuard {
    path: Option<PathBuf>,
}

impl TempFileGuard {
    fn new(path: PathBuf) -> Self {
        Self { path: Some(path) }
    }

    fn disarm(&mut self) {
        self.path = None;
    }
}

impl Drop for TempFileGuard {
    fn drop(&mut self) {
        if let Some(p) = self.path.take() {
            let _ = fs::remove_file(p);
        }
    }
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
    video_codec: String,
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
    /// Project canvas reference width (posX/posY are authored in this pixel space).
    #[serde(default)]
    ref_width: u32,
    /// Optional constant-bitrate style target in kbps (0 = encoder quality mode).
    #[serde(default)]
    video_bitrate_kbps: u32,
    #[serde(default)]
    noise_gate: bool,
    #[serde(default = "default_gate_db")]
    noise_gate_db: f64,
    #[serde(default)]
    de_hum: bool,
    #[serde(default = "default_hum_freq")]
    hum_freq: f64,
    #[serde(default)]
    motion_graphics: Vec<MotionGraphicItem>,
}

/// One animated keyframe (`t` = seconds from the clip's timeline start).
#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Keyframe {
    #[serde(default)]
    t: f64,
    #[serde(default)]
    v: f64,
    /// "linear" | "easeIn" | "easeOut" | "spring" (applies to the segment leaving this key)
    #[serde(default)]
    ease: String,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct MotionGraphicItem {
    /// "intro" | "callout" | "lowerthird" | "progress" | "list" | "counter" | "endcard"
    #[serde(default, rename = "type")]
    kind: String,
    #[serde(default)]
    text: String,
    #[serde(default)]
    subtext: String,
    #[serde(default)]
    start_sec: f64,
    #[serde(default)]
    end_sec: f64,
    #[serde(default = "default_primary_hex")]
    color: String,
    #[serde(default = "default_highlight_hex")]
    accent: String,
    #[serde(default)]
    position: String,
    /// "list": up to 5 bullet lines under the title
    #[serde(default)]
    bullets: Vec<String>,
    /// "counter": counts from `from_value` to `to_value` with prefix / suffix (e.g. "₹", "% OFF")
    #[serde(default)]
    from_value: f64,
    #[serde(default)]
    to_value: f64,
    #[serde(default)]
    prefix: String,
    #[serde(default)]
    suffix: String,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ColorAdjust {
    #[serde(default)]
    brightness: f64,
    #[serde(default = "default_one")]
    contrast: f64,
    #[serde(default = "default_one")]
    saturation: f64,
    /// Exposure in EV stops (-2..2)
    #[serde(default)]
    exposure: f64,
    /// White balance shift (-1 cool .. +1 warm)
    #[serde(default)]
    temperature: f64,
    /// Tint (-1 green .. +1 magenta)
    #[serde(default)]
    tint: f64,
    /// Vignette strength (0..1)
    #[serde(default)]
    vignette: f64,
    /// Sharpen amount (0..1)
    #[serde(default)]
    sharpen: f64,
}

impl Default for ColorAdjust {
    fn default() -> Self {
        Self {
            brightness: 0.0,
            contrast: 1.0,
            saturation: 1.0,
            exposure: 0.0,
            temperature: 0.0,
            tint: 0.0,
            vignette: 0.0,
            sharpen: 0.0,
        }
    }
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
    #[allow(dead_code)]
    has_audio: Option<bool>,
    #[serde(default)]
    bg_removal: bool,
    #[serde(default)]
    face_mask: bool,
    #[serde(default)]
    rotation: f64,
    #[serde(default)]
    crop_l: f64,
    #[serde(default)]
    crop_r: f64,
    #[serde(default)]
    crop_t: f64,
    #[serde(default)]
    crop_b: f64,
    #[serde(default)]
    fade_in_sec: f64,
    #[serde(default)]
    fade_out_sec: f64,
    /// Transition INTO this clip from the previous V1 clip:
    /// "cut" | "dissolve" | "dip" | "whip" | "slide" | "zoom"
    #[serde(default)]
    transition: String,
    #[serde(default)]
    transition_dur: f64,
    #[serde(default = "default_true")]
    preserve_pitch: bool,
    #[serde(default)]
    keyframes: HashMap<String, Vec<Keyframe>>,
    /// Mirror the clip left-right.
    #[serde(default)]
    flip_h: bool,
    /// Mirror the clip upside-down.
    #[serde(default)]
    flip_v: bool,
    /// How a clip whose shape differs from the project frame is placed:
    /// "fill" (crop to fill, default) | "fit" (whole picture, dark bars) | "blur" (whole picture on a blurred copy).
    #[serde(default)]
    fit_mode: String,
    /// Freeze frame: hold the source frame at `start_sec` for the clip's length (no audio).
    #[serde(default)]
    freeze: bool,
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
    #[serde(default)]
    fade_in_sec: f64,
    #[serde(default)]
    fade_out_sec: f64,
    #[serde(default = "default_true")]
    preserve_pitch: bool,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct CaptionWord {
    #[serde(default)]
    text: String,
    #[serde(default)]
    highlight: bool,
    #[serde(default)]
    start_sec: Option<f64>,
    #[serde(default)]
    end_sec: Option<f64>,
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
    /// "classic" | "pop" | "lowerthird" | "typewriter"
    #[serde(default = "default_caption_preset")]
    preset: String,
    #[serde(default = "default_stroke_width")]
    stroke_width: f64,
    #[serde(default = "default_shadow")]
    shadow: f64,
    #[serde(default)]
    bg_pill: bool,
    #[serde(default = "default_pill_hex")]
    bg_color: String,
    #[serde(default = "default_pill_opacity")]
    bg_opacity: f64,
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
            preset: default_caption_preset(),
            stroke_width: default_stroke_width(),
            shadow: default_shadow(),
            bg_pill: false,
            bg_color: default_pill_hex(),
            bg_opacity: default_pill_opacity(),
        }
    }
}

fn default_gate_db() -> f64 {
    -42.0
}
fn default_hum_freq() -> f64 {
    50.0
}
fn default_caption_preset() -> String {
    "classic".to_string()
}
fn default_stroke_width() -> f64 {
    4.0
}
fn default_shadow() -> f64 {
    2.0
}
fn default_pill_hex() -> String {
    "#000000".to_string()
}
fn default_pill_opacity() -> f64 {
    0.6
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
    let mut candidates = Vec::new();
    if let Ok(local_app_data) = std::env::var("LOCALAPPDATA") {
        let trimmed = local_app_data.trim();
        if !trimmed.is_empty() {
            candidates.push(PathBuf::from(trimmed).join("TaxtronStudio"));
        }
    }
    if let Ok(xdg) = std::env::var("XDG_CACHE_HOME") {
        let trimmed = xdg.trim();
        if !trimmed.is_empty() {
            candidates.push(PathBuf::from(trimmed).join("TaxtronStudio"));
        }
    }
    if let Ok(home) = std::env::var("HOME") {
        let trimmed = home.trim();
        if !trimmed.is_empty() {
            candidates.push(
                PathBuf::from(trimmed)
                    .join(".local")
                    .join("share")
                    .join("TaxtronStudio"),
            );
        }
    }
    candidates.push(std::env::temp_dir().join("TaxtronStudio"));

    let mut last_err = String::new();
    for base in candidates {
        let target = base.join(subdir);
        match fs::create_dir_all(&target) {
            Ok(()) => return Ok(target),
            Err(e) => {
                last_err = format!("{} ({e})", target.display());
            }
        }
    }

    Err(format!(
        "Failed to create Taxtron storage directory ({subdir}): {last_err}"
    ))
}

fn is_image_path(path: &Path) -> bool {
    matches!(
        path.extension()
            .and_then(|e| e.to_str())
            .map(|e| e.to_ascii_lowercase())
            .as_deref(),
        Some("png" | "jpg" | "jpeg" | "webp" | "bmp")
    )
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
    let mut out = String::with_capacity(bytes.len().div_ceil(3) * 4);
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
    for token in line.split([',', ' ', '[', ']']) {
        let t = token.trim();
        if let Some((w_str, h_str)) = t.split_once('x') {
            if w_str.len() >= 2
                && h_str.len() >= 2
                && w_str.chars().all(|c| c.is_ascii_digit())
                && h_str.chars().all(|c| c.is_ascii_digit())
            {
                if let (Ok(w), Ok(h)) = (w_str.parse::<u32>(), h_str.parse::<u32>()) {
                    if (16..=16384).contains(&w) && (16..=16384).contains(&h) {
                        return Some((w, h));
                    }
                }
            }
        }
    }
    None
}

fn find_fallback_ffmpeg_path() -> Option<PathBuf> {
    let exe_dir = std::env::current_exe().ok()?.parent()?.to_path_buf();
    let candidates = [
        exe_dir.join("ffmpeg.exe"),
        exe_dir.join("ffmpeg-x86_64-pc-windows-msvc.exe"),
        exe_dir.join("binaries").join("ffmpeg-x86_64-pc-windows-msvc.exe"),
        exe_dir.join("binaries").join("ffmpeg.exe"),
        exe_dir.join("ffmpeg"),
    ];
    candidates.into_iter().find(|p| p.is_file())
}

fn ffmpeg_command(app: &AppHandle) -> Result<tauri_plugin_shell::process::Command, String> {
    match app.shell().sidecar("ffmpeg") {
        Ok(cmd) => Ok(cmd),
        Err(sidecar_err) => {
            if let Some(fallback_path) = find_fallback_ffmpeg_path() {
                Ok(app.shell().command(fallback_path))
            } else {
                Err(format!(
                    "Failed to locate bundled FFmpeg sidecar ({sidecar_err}). Reinstall Belvoid Studio or verify ffmpeg.exe is alongside the executable."
                ))
            }
        }
    }
}

async fn run_ffmpeg_output(app: &AppHandle, args: &[String]) -> Result<(Option<i32>, Vec<u8>, String), String> {
    let output = ffmpeg_command(app)?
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

/// Probe all hardware encoders (`h264_nvenc`, `hevc_nvenc`, `h264_amf`, `h264_qsv`) with
/// realistic deliver flags so unsupported GPU/driver combinations fail fast and fall back to `libx264`.
async fn detect_supported_encoders(app: &AppHandle, state: &RenderState) -> Vec<String> {
    if let Ok(guard) = state.supported_encoders.lock() {
        if let Some(list) = guard.as_ref() {
            return list.clone();
        }
    }

    let candidates = ["h264_nvenc", "h264_amf", "h264_qsv", "hevc_nvenc"];
    let mut supported = Vec::new();

    for enc in candidates {
        let mut probe_args = vec![
            "-hide_banner".to_string(),
            "-loglevel".to_string(),
            "error".to_string(),
            "-f".to_string(),
            "lavfi".to_string(),
            "-i".to_string(),
            "color=c=black:s=256x256:d=0.08:r=30".to_string(),
            "-frames:v".to_string(),
            "2".to_string(),
            "-pix_fmt".to_string(),
            "yuv420p".to_string(),
        ];
        probe_args.extend(encoder_args_for_deliver(enc));
        probe_args.extend(["-f".to_string(), "null".to_string(), "-".to_string()]);

        if let Ok((Some(0), _, _)) = run_ffmpeg_output(app, &probe_args).await {
            supported.push(enc.to_string());
        }
    }
    supported.push("libx264".to_string());

    if let Ok(mut guard) = state.supported_encoders.lock() {
        *guard = Some(supported.clone());
    }
    supported
}

/// Auto-detect an actually working hardware H.264 encoder on this machine
/// (`h264_nvenc` -> `h264_amf` -> `h264_qsv` -> `libx264` fallback).
async fn detect_hw_h264_encoder(app: &AppHandle, state: &RenderState) -> String {
    if let Ok(guard) = state.detected_encoder.lock() {
        if let Some(enc) = guard.as_ref() {
            return enc.clone();
        }
    }

    let supported = detect_supported_encoders(app, state).await;
    let chosen = supported
        .iter()
        .find(|e| matches!(e.as_str(), "h264_nvenc" | "h264_amf" | "h264_qsv"))
        .cloned()
        .unwrap_or_else(|| "libx264".to_string());

    if let Ok(mut guard) = state.detected_encoder.lock() {
        *guard = Some(chosen.clone());
    }
    chosen
}

fn mark_hw_encoder_failed(state: &RenderState, failed_enc: &str) {
    if failed_enc == "libx264" {
        return;
    }
    if let Ok(mut guard) = state.supported_encoders.lock() {
        if let Some(list) = guard.as_mut() {
            list.retain(|e| e != failed_enc);
        }
    }
    if let Ok(mut guard) = state.detected_encoder.lock() {
        if guard.as_deref() == Some(failed_enc) {
            *guard = Some("libx264".to_string());
        }
    }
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
        "hevc_nvenc" => vec![
            "-c:v".into(),
            "hevc_nvenc".into(),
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
        "hevc_nvenc" => vec![
            "-c:v".into(),
            "hevc_nvenc".into(),
            "-preset".into(),
            "p4".into(),
            "-rc".into(),
            "vbr".into(),
            "-cq".into(),
            "21".into(),
            "-b:v".into(),
            "0".into(),
            "-tag:v".into(),
            "hvc1".into(),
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
    let fb_cleaned = fallback.trim().trim_start_matches('#');
    let src = if cleaned.len() == 6 && cleaned.chars().all(|c| c.is_ascii_hexdigit()) {
        cleaned
    } else if fb_cleaned.len() == 6 && fb_cleaned.chars().all(|c| c.is_ascii_hexdigit()) {
        fb_cleaned
    } else {
        "FFFFFF"
    };
    let r = src.get(0..2).unwrap_or("FF");
    let g = src.get(2..4).unwrap_or("FF");
    let b = src.get(4..6).unwrap_or("FF");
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
    // Caption sizes are authored against a 1080px-wide canvas; scale for 720p / 4K deliveries.
    let size_mul = (width.min(height) as f64 / 1080.0).clamp(0.3, 4.0);
    let font_size = ((style.font_size.clamp(24, 140) as f64) * size_mul).round() as u32;
    let preset = style.preset.trim().to_lowercase();
    let stroke = (style.stroke_width.clamp(0.0, 14.0) * size_mul).round();
    let shadow = (style.shadow.clamp(0.0, 12.0) * size_mul).round();
    let font = style.font_name.replace(',', " ");

    // Background pill => libass opaque box (BorderStyle 3 draws the box with OutlineColour).
    let (border_style, outline_col, outline_w) = if style.bg_pill || preset == "lowerthird" {
        (
            3,
            hex_to_ass_color_alpha(&style.bg_color, "000000", style.bg_opacity.max(0.15)),
            (12.0 * size_mul).round(),
        )
    } else {
        (1, outline.clone(), stroke)
    };
    let (alignment, margin_l, cap_size) = if preset == "lowerthird" {
        (1, ((width as f64) * 0.06).round() as u32, ((font_size as f64) * 0.62).round() as u32)
    } else {
        (2, 48, font_size)
    };

    let mg_title = ((height.min(width) as f64) * 0.085).round() as u32;
    let mg_body = ((height.min(width) as f64) * 0.045).round() as u32;

    let mut ass = format!(
        "[Script Info]\nScriptType: v4.00+\nPlayResX: {width}\nPlayResY: {height}\nWrapStyle: 0\nScaledBorderAndShadow: yes\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n\
Style: Default,{font},{cap_size},{primary},{highlight},{outline_col},&H80000000,{bold_flag},0,0,0,100,100,0,0,{border_style},{outline_w},{shadow},{alignment},{margin_l},48,{margin_v},1\n\
Style: MGTitle,{font},{mg_title},&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,-1,0,0,0,100,100,0,0,1,{stroke},{shadow},5,40,40,40,1\n\
Style: MGBox,{font},{mg_body},&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,-1,0,0,0,100,100,0,0,3,{box},0,7,40,40,40,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n",
        box = (10.0 * size_mul).round()
    );

    let case = |raw: &str| -> String {
        if style.uppercase {
            raw.to_uppercase()
        } else {
            raw.to_string()
        }
    };
    let bold_reset = if style.bold { 1 } else { 0 };

    for cap in &edl.captions {
        if cap.end_sec <= cap.start_sec {
            continue;
        }
        let words = caption_word_timings(cap);

        if (preset == "pop" || preset == "typewriter") && !words.is_empty() {
            for (i, (_, ws, _, _)) in words.iter().enumerate() {
                let ev_start = ws.max(cap.start_sec);
                let ev_end = if i + 1 < words.len() {
                    words[i + 1].1.max(ev_start + 0.04)
                } else {
                    cap.end_sec
                };
                if ev_end <= ev_start {
                    continue;
                }
                let body = if preset == "pop" {
                    words
                        .iter()
                        .enumerate()
                        .map(|(j, (txt, _, _, _))| {
                            let esc = escape_ass_text(&case(txt));
                            if j == i {
                                format!("{{\\c{highlight}\\fscx118\\fscy118\\t(0,90,\\fscx100\\fscy100)}}{esc}{{\\r}}")
                            } else {
                                esc
                            }
                        })
                        .collect::<Vec<_>>()
                        .join(" ")
                } else {
                    words[..=i]
                        .iter()
                        .map(|(txt, _, _, hl)| {
                            let esc = escape_ass_text(&case(txt));
                            if *hl {
                                format!("{{\\c{highlight}}}{esc}{{\\c{primary}}}")
                            } else {
                                esc
                            }
                        })
                        .collect::<Vec<_>>()
                        .join(" ")
                };
                ass.push_str(&format!(
                    "Dialogue: 0,{},{},Default,,0,0,0,,{body}\n",
                    format_ass_time(ev_start),
                    format_ass_time(ev_end)
                ));
            }
            continue;
        }

        let start = format_ass_time(cap.start_sec);
        let end = format_ass_time(cap.end_sec);
        let body = if !cap.words.is_empty() {
            cap.words
                .iter()
                .map(|w| {
                    let escaped = escape_ass_text(case(&w.text).trim());
                    if w.highlight {
                        format!("{{\\c{highlight}\\b1}}{escaped}{{\\c{primary}\\b{bold_reset}}}")
                    } else {
                        escaped
                    }
                })
                .filter(|s| !s.is_empty())
                .collect::<Vec<_>>()
                .join(" ")
        } else {
            escape_ass_text(case(&cap.text).trim())
        };
        let prefix = if preset == "lowerthird" { "{\\fad(180,180)}" } else { "" };
        if !body.is_empty() {
            ass.push_str(&format!("Dialogue: 0,{start},{end},Default,,0,0,0,,{prefix}{body}\n"));
        }
    }

    // Motion graphics text layers (intros, callouts, lower-thirds). Progress bars are overlays.
    let w = width as f64;
    let h = height as f64;
    for mg in &edl.motion_graphics {
        if mg.end_sec <= mg.start_sec || mg.kind == "progress" {
            continue;
        }
        let start = format_ass_time(mg.start_sec);
        let end = format_ass_time(mg.end_sec);
        let col = hex_to_ass_color(&mg.color, "FFFFFF");
        let acc = hex_to_ass_color(&mg.accent, "38D6C4");
        let text = escape_ass_text(mg.text.trim());
        let sub = escape_ass_text(mg.subtext.trim());
        let sub_line = if sub.is_empty() {
            String::new()
        } else {
            format!("\\N{{\\fs{}\\c{acc}}}{sub}", (mg_title as f64 * 0.45).round())
        };
        // Boxed graphics (callout, lower third) sit on an accent-coloured box: their subtitle
        // uses the text colour at body size, or it would vanish into the box.
        let box_sub_line = if sub.is_empty() {
            String::new()
        } else {
            format!("\\N{{\\fs{:.0}\\b0\\c{col}}}{sub}", (mg_body as f64 * 0.8).round())
        };
        match mg.kind.as_str() {
            "intro" => {
                ass.push_str(&format!(
                    "Dialogue: 2,{start},{end},MGTitle,,0,0,0,,{{\\an5\\pos({:.0},{:.0})\\c{col}\\fad(250,300)\\fscx70\\fscy70\\t(0,350,\\fscx100\\fscy100)}}{text}{sub_line}\n",
                    w / 2.0,
                    h / 2.0
                ));
            }
            "lowerthird" => {
                let y = h * 0.80;
                let x = w * 0.06;
                ass.push_str(&format!(
                    "Dialogue: 2,{start},{end},MGBox,,0,0,0,,{{\\an1\\move({:.0},{y:.0},{x:.0},{y:.0},0,320)\\fad(0,250)\\3c{acc}\\c{col}}}{text}{box_sub_line}\n",
                    -w * 0.5
                ));
            }
            "list" => {
                // Title + bullet lines in one accent box (libass draws the box per line).
                let body_fs = (mg_body as f64).round();
                let bullets: Vec<String> = mg
                    .bullets
                    .iter()
                    .map(|b| escape_ass_text(b.trim()))
                    .filter(|b| !b.is_empty())
                    .take(5)
                    .map(|b| format!("\\N{{\\fs{:.0}\\b0}}•  {b}{{\\b1}}", body_fs * 0.86))
                    .collect();
                let sub_small = if sub.is_empty() {
                    String::new()
                } else {
                    format!("\\N{{\\fs{:.0}\\b0}}{sub}", body_fs * 0.72)
                };
                let (an, px, py) = mg_anchor(&mg.position, w, h, "center");
                ass.push_str(&format!(
                    "Dialogue: 2,{start},{end},MGBox,,0,0,0,,{{\\an{an}\\pos({px:.0},{py:.0})\\3c{acc}\\c{col}\\fad(160,200)\\fscx85\\fscy85\\t(0,220,\\fscx100\\fscy100)}}{text}{}{sub_small}\n",
                    bullets.join("")
                ));
            }
            "counter" => {
                // Count up in ~16 steps over the first 0.9 s (ease-out), then hold the final value.
                let dur = mg.end_sec - mg.start_sec;
                let count_len = (dur * 0.6).clamp(0.3, 0.9);
                let steps = 16usize;
                let (an, px, py) = mg_anchor(&mg.position, w, h, "center");
                let title_line = if text.is_empty() {
                    String::new()
                } else {
                    format!("{{\\fs{:.0}\\c{col}}}{text}\\N", (mg_title as f64 * 0.45).round())
                };
                let sub_tail = if sub.is_empty() {
                    String::new()
                } else {
                    format!("\\N{{\\fs{:.0}\\c{col}}}{sub}", (mg_title as f64 * 0.36).round())
                };
                let prefix = escape_ass_text(&mg.prefix);
                let suffix = escape_ass_text(&mg.suffix);
                let indian = mg.prefix.contains('₹');
                for k in 0..=steps {
                    let p = k as f64 / steps as f64;
                    let eased = 1.0 - (1.0 - p).powi(3);
                    let value = mg.from_value + (mg.to_value - mg.from_value) * eased;
                    let t0 = mg.start_sec + count_len * p;
                    let t1 = if k == steps { mg.end_sec } else { mg.start_sec + count_len * ((k + 1) as f64 / steps as f64) };
                    if t1 <= t0 {
                        continue;
                    }
                    let fade = if k == 0 {
                        "\\fad(120,0)"
                    } else if k == steps {
                        "\\fad(0,220)"
                    } else {
                        ""
                    };
                    let num = format_counter_value(value, mg.from_value, mg.to_value, indian);
                    ass.push_str(&format!(
                        "Dialogue: 2,{},{},MGTitle,,0,0,0,,{{\\an{an}\\pos({px:.0},{py:.0}){fade}}}{title_line}{{\\c{acc}}}{prefix}{num}{suffix}{sub_tail}\n",
                        format_ass_time(t0),
                        format_ass_time(t1)
                    ));
                }
            }
            "endcard" => {
                // Full-screen dim layer + centred title, for the last seconds of a video.
                ass.push_str(&format!(
                    "Dialogue: 1,{start},{end},MGBox,,0,0,0,,{{\\an7\\pos(0,0)\\bord0\\shad0\\1c&H000000&\\1a&H48&\\fad(300,250)\\p1}}m 0 0 l {w:.0} 0 {w:.0} {h:.0} 0 {h:.0}{{\\p0}}\n"
                ));
                let end_sub = if sub.is_empty() {
                    String::new()
                } else {
                    format!("\\N{{\\fs{}\\c{acc}}}{sub}", (mg_title as f64 * 0.42).round())
                };
                ass.push_str(&format!(
                    "Dialogue: 2,{start},{end},MGTitle,,0,0,0,,{{\\an5\\pos({:.0},{:.0})\\c{col}\\fad(350,250)\\fscx85\\fscy85\\t(0,400,\\fscx100\\fscy100)}}{text}{end_sub}\n",
                    w / 2.0,
                    h * 0.46
                ));
            }
            _ => {
                let (an, px, py) = match mg.position.as_str() {
                    "top" => (8, w * 0.5, h * 0.12),
                    "top-left" => (7, w * 0.08, h * 0.12),
                    "top-right" => (9, w * 0.92, h * 0.12),
                    "bottom" => (2, w * 0.5, h * 0.70),
                    "bottom-left" => (1, w * 0.08, h * 0.70),
                    "bottom-right" => (3, w * 0.92, h * 0.70),
                    _ => (5, w * 0.5, h * 0.40),
                };
                ass.push_str(&format!(
                    "Dialogue: 2,{start},{end},MGBox,,0,0,0,,{{\\an{an}\\pos({px:.0},{py:.0})\\3c{acc}\\c{col}\\fad(120,150)\\fscx40\\fscy40\\t(0,180,\\fscx108\\fscy108)\\t(180,260,\\fscx100\\fscy100)}}{text}{box_sub_line}\n"
                ));
            }
        }
    }

    ass
}

/// Anchor (ASS alignment, x, y) for a boxed motion graphic at a named position.
fn mg_anchor(position: &str, w: f64, h: f64, default: &str) -> (u8, f64, f64) {
    let pos = if position.is_empty() { default } else { position };
    match pos {
        "top" => (8, w * 0.5, h * 0.12),
        "top-left" => (7, w * 0.08, h * 0.12),
        "top-right" => (9, w * 0.92, h * 0.12),
        "bottom" => (2, w * 0.5, h * 0.70),
        "bottom-left" => (1, w * 0.08, h * 0.70),
        "bottom-right" => (3, w * 0.92, h * 0.70),
        _ => (5, w * 0.5, h * 0.42),
    }
}

/// Number shown by a counter graphic: whole numbers get thousands separators
/// (Indian lakh grouping when the prefix is ₹), others one decimal place.
fn format_counter_value(value: f64, from: f64, to: f64, indian: bool) -> String {
    let is_int = from.fract() == 0.0 && to.fract() == 0.0;
    if !is_int {
        return format!("{value:.1}");
    }
    let n = value.round() as i64;
    let neg = n < 0;
    let digits = n.unsigned_abs().to_string();
    let mut groups: Vec<String> = Vec::new();
    let mut rest = digits.as_str();
    if rest.len() > 3 {
        let (head, tail) = rest.split_at(rest.len() - 3);
        groups.push(tail.to_string());
        rest = head;
        let size = if indian { 2 } else { 3 };
        while rest.len() > size {
            let (h2, t2) = rest.split_at(rest.len() - size);
            groups.push(t2.to_string());
            rest = h2;
        }
    }
    groups.push(rest.to_string());
    groups.reverse();
    format!("{}{}", if neg { "-" } else { "" }, groups.join(","))
}

fn escape_ffmpeg_filter_path(path: &Path) -> String {
    let raw = path.to_string_lossy().replace('\\', "/");
    let mut out = String::with_capacity(raw.len() + 16);
    for ch in raw.chars() {
        match ch {
            ':' => out.push_str("\\\\:"),
            '\'' => out.push_str("\\\\\\'"),
            '[' => out.push_str("\\["),
            ']' => out.push_str("\\]"),
            ',' => out.push_str("\\,"),
            ';' => out.push_str("\\;"),
            '=' => out.push_str("\\="),
            ' ' => out.push_str("\\ "),
            _ => out.push(ch),
        }
    }
    out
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
        "clean_studio" => {
            parts.push("eq=contrast=1.05:saturation=1.06:brightness=0.02".to_string());
        }
        "film_grain" => {
            parts.push("eq=contrast=1.06:saturation=0.92".to_string());
            parts.push("noise=alls=8:allf=t+u".to_string());
        }
        _ => {}
    }

    let ev = adj.exposure.clamp(-2.0, 2.0);
    if ev.abs() > 0.005 {
        parts.push(format!("exposure=exposure={ev:.3}"));
    }

    let b = adj.brightness.clamp(-0.5, 0.5);
    let c = adj.contrast.clamp(0.4, 2.0);
    let s = adj.saturation.clamp(0.0, 2.5);
    if b.abs() > 0.005 || (c - 1.0).abs() > 0.005 || (s - 1.0).abs() > 0.005 {
        parts.push(format!("eq=brightness={b:.3}:contrast={c:.3}:saturation={s:.3}"));
    }

    // White balance: +1 = warm (3000K light simulation), -1 = cool (10000K)
    let temp = adj.temperature.clamp(-1.0, 1.0);
    if temp.abs() > 0.005 {
        let kelvin: f64 = 6500.0 - temp * 3500.0;
        parts.push(format!("colortemperature=temperature={:.0}:mix=0.85", kelvin.clamp(1000.0, 40000.0)));
    }

    let tint = adj.tint.clamp(-1.0, 1.0);
    if tint.abs() > 0.005 {
        parts.push(format!(
            "colorbalance=rm={:.3}:gm={:.3}:bm={:.3}",
            tint * 0.08,
            -tint * 0.15,
            tint * 0.08
        ));
    }

    let sharpen = adj.sharpen.clamp(0.0, 1.0);
    if sharpen > 0.005 {
        parts.push(format!("unsharp=5:5:{:.3}:5:5:0", sharpen * 1.5));
    }

    let vig = adj.vignette.clamp(0.0, 1.0);
    if vig > 0.005 {
        parts.push(format!("vignette=angle={:.4}", 0.15 + vig * 0.75));
    }

    if parts.is_empty() {
        None
    } else {
        Some(parts.join(","))
    }
}

/// Easing curve as an FFmpeg expression over progress `p` (0..1). Mirrors `desktop/keyframes.js`.
fn ease_expr(ease: &str, p: &str) -> String {
    match ease.trim() {
        "easeIn" => format!("pow({p},3)"),
        "easeOut" => format!("(1-pow(1-{p},3))"),
        "spring" => format!("(1-exp(-6*{p})*cos(12*{p}))"),
        _ => p.to_string(),
    }
}

/// Evaluate easing in Rust (used by tests and progress sampling).
#[allow(dead_code)]
fn ease_value(ease: &str, p: f64) -> f64 {
    let p = p.clamp(0.0, 1.0);
    match ease.trim() {
        "easeIn" => p.powi(3),
        "easeOut" => 1.0 - (1.0 - p).powi(3),
        "spring" => 1.0 - (-6.0 * p).exp() * (12.0 * p).cos(),
        _ => p,
    }
}

fn sorted_keys(keys: &[Keyframe]) -> Vec<Keyframe> {
    let mut sorted: Vec<Keyframe> = keys
        .iter()
        .filter(|k| k.t.is_finite() && k.v.is_finite())
        .cloned()
        .collect();
    sorted.sort_by(|a, b| a.t.partial_cmp(&b.t).unwrap_or(std::cmp::Ordering::Equal));
    sorted
}

/// Build a piecewise keyframe expression of time variable `tvar` (e.g. `t` or `T`),
/// where keyframe times are relative to `offset` seconds. Output value is multiplied by `mul`.
fn kf_expr(keys: &[Keyframe], default: f64, tvar: &str, offset: f64, mul: f64) -> String {
    let keys = sorted_keys(keys);
    if keys.is_empty() {
        return format!("{:.5}", default * mul);
    }
    if keys.len() == 1 {
        return format!("{:.5}", keys[0].v * mul);
    }
    let tl = if offset.abs() < 1e-9 {
        tvar.to_string()
    } else {
        format!("({tvar}-{offset:.4})")
    };
    let last = keys.len() - 1;
    let mut expr = format!("{:.5}", keys[last].v * mul);
    for i in (0..last).rev() {
        let a = &keys[i];
        let b = &keys[i + 1];
        let dt = (b.t - a.t).max(0.001);
        let p = format!("(({tl}-{:.4})/{:.4})", a.t, dt);
        let seg = format!(
            "({:.5}+({:.5})*{})",
            a.v * mul,
            (b.v - a.v) * mul,
            ease_expr(&a.ease, &p)
        );
        expr = format!("if(lt({tl},{:.4}),{seg},{expr})", b.t);
    }
    format!("if(lt({tl},{:.4}),{:.5},{expr})", keys[0].t, keys[0].v * mul)
}

fn clip_kf<'a>(clip: &'a VideoClipItem, prop: &str) -> Option<&'a Vec<Keyframe>> {
    clip.keyframes.get(prop).filter(|k| k.len() >= 2)
}

/// Map a UI transition name to an FFmpeg `xfade` transition.
fn xfade_name(transition: &str) -> Option<&'static str> {
    match transition.trim().to_lowercase().as_str() {
        "dissolve" | "crossfade" | "fade" => Some("fade"),
        "dip" | "dip_black" | "fadeblack" => Some("fadeblack"),
        "whip" | "whip_pan" => Some("smoothleft"),
        "slide" => Some("slideleft"),
        "zoom" | "zoomin" => Some("zoomin"),
        _ => None,
    }
}

/// Builds the per-clip "foreground" transform block (crop, animated crop/opacity mask, rotation,
/// scale) for a clip whose frames are RGBA. Keyframe times are relative to `kf_offset` seconds
/// on the clip's own PTS timeline.
fn build_clip_transform_block(clip: &VideoClipItem, kf_offset: f64, base_scale: f64) -> String {
    let mut out = String::new();
    let cl = clip.crop_l.clamp(0.0, 0.45);
    let cr = clip.crop_r.clamp(0.0, 0.45);
    let ct = clip.crop_t.clamp(0.0, 0.45);
    let cb = clip.crop_b.clamp(0.0, 0.45);
    let crop_kf = ["cropL", "cropR", "cropT", "cropB"]
        .iter()
        .any(|p| clip_kf(clip, p).is_some());
    let opacity_kf = clip_kf(clip, "opacity").is_some();

    if !crop_kf && (cl + cr + ct + cb) > 0.001 {
        let kw = (1.0 - cl - cr).max(0.1);
        let kh = (1.0 - ct - cb).max(0.1);
        out.push_str(&format!(
            ",crop=w='iw*{kw:.4}':h='ih*{kh:.4}':x='iw*{cl:.4}':y='ih*{ct:.4}',pad=w='iw/{kw:.4}':h='ih/{kh:.4}':x='iw/{kw:.4}*{cl:.4}':y='ih/{kh:.4}*{ct:.4}':color=black@0"
        ));
    }

    if crop_kf || opacity_kf {
        let ex = |prop: &str, def: f64| -> String {
            match clip_kf(clip, prop) {
                Some(k) => kf_expr(k, def, "T", kf_offset, 1.0),
                None => format!("{def:.4}"),
            }
        };
        let mut alpha = "alpha(X,Y)".to_string();
        if crop_kf {
            alpha.push_str(&format!(
                "*gte(X,W*({}))*lt(X,W*(1-({})))*gte(Y,H*({}))*lt(Y,H*(1-({})))",
                ex("cropL", cl),
                ex("cropR", cr),
                ex("cropT", ct),
                ex("cropB", cb)
            ));
        }
        if opacity_kf {
            alpha.push_str(&format!("*clip({},0,1)", ex("opacity", clip.opacity)));
        }
        out.push_str(&format!(
            ",geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='{alpha}'"
        ));
    }

    let rot_kf = clip_kf(clip, "rotation");
    if rot_kf.is_some() || clip.rotation.abs() > 0.01 {
        let angle = match rot_kf {
            Some(k) => kf_expr(k, clip.rotation, "t", kf_offset, 1.0),
            None => format!("{:.4}", clip.rotation),
        };
        out.push_str(&format!(
            ",rotate=a='({angle})*PI/180':c=none:ow='hypot(iw,ih)':oh=ow"
        ));
    }

    match clip_kf(clip, "scale") {
        Some(k) => {
            let sx = kf_expr(k, clip.scale, "t", kf_offset, base_scale);
            out.push_str(&format!(
                ",scale=w='max(2,iw*({sx}))':h='max(2,ih*({sx}))':eval=frame"
            ));
        }
        None => {
            let sx = (clip.scale * base_scale).clamp(0.05, 4.0);
            if (sx - 1.0).abs() > 0.001 {
                out.push_str(&format!(",scale=w='max(2,iw*{sx:.4})':h='max(2,ih*{sx:.4})'"));
            }
        }
    }

    if !opacity_kf {
        let op = clip.opacity.clamp(0.0, 1.0);
        if op < 0.999 {
            out.push_str(&format!(",colorchannelmixer=aa={op:.3}"));
        }
    }
    out
}

/// True when a V1 clip needs the composited (keyframes / rotation / crop / opacity / fit) render path.
fn clip_needs_composite(clip: &VideoClipItem) -> bool {
    !clip.keyframes.values().all(|k| k.len() < 2)
        || clip.rotation.abs() > 0.01
        || (clip.crop_l + clip.crop_r + clip.crop_t + clip.crop_b) > 0.001
        || clip.opacity < 0.999
        || clip_fit_mode(clip) != "fill"
        || clip_pans(clip)
}

/// True when a clip is moved off-centre (static position or position keyframes).
/// Such clips go through the composite path so the move reveals the rest of the shot.
fn clip_pans(clip: &VideoClipItem) -> bool {
    clip.pos_x.abs() > 0.5
        || clip.pos_y.abs() > 0.5
        || clip_kf(clip, "posX").is_some()
        || clip_kf(clip, "posY").is_some()
}

/// Normalised fit mode: "fill" | "fit" | "blur".
fn clip_fit_mode(clip: &VideoClipItem) -> &'static str {
    match clip.fit_mode.trim() {
        "fit" => "fit",
        "blur" => "blur",
        _ => "fill",
    }
}

/// ",hflip" / ",vflip" filters for a mirrored clip.
fn flip_filters(clip: &VideoClipItem) -> String {
    let mut out = String::new();
    if clip.flip_h {
        out.push_str(",hflip");
    }
    if clip.flip_v {
        out.push_str(",vflip");
    }
    out
}

/// Source trim for one clip. A freeze-frame clip grabs one frame at `start_sec` and holds it for `hold_sec`.
fn source_trim_chain(clip: &VideoClipItem, start: f64, end: f64, speed: f64, fps: u32, hold_sec: f64) -> String {
    if clip.freeze {
        let s = clip.start_sec.max(0.0);
        format!(
            "trim=start={s:.3}:duration=0.5,setpts=PTS-STARTPTS,fps={fps},trim=end_frame=1,tpad=stop_mode=clone:stop_duration={:.3},trim=duration={:.3},setpts=PTS-STARTPTS",
            hold_sec + 0.1,
            hold_sec.max(0.04)
        )
    } else {
        format!("trim=start={start:.3}:end={end:.3},setpts=(PTS-STARTPTS)/{speed:.4},fps={fps}")
    }
}

fn pos_expr(clip: &VideoClipItem, prop: &str, static_val: f64, offset: f64, pos_mul: f64) -> String {
    match clip_kf(clip, prop) {
        Some(k) => kf_expr(k, static_val, "t", offset, pos_mul),
        None => format!("{:.3}", static_val * pos_mul),
    }
}

/// Deliver encoder args, optionally targeting an explicit bitrate (kbps) instead of quality mode.
fn encoder_args_for_deliver_bitrate(encoder: &str, kbps: u32) -> Vec<String> {
    if kbps == 0 {
        return encoder_args_for_deliver(encoder);
    }
    let k = kbps.clamp(500, 150_000);
    let rate = format!("{k}k");
    let maxrate = format!("{}k", (k as f64 * 1.5).round() as u32);
    let bufsize = format!("{}k", k * 2);
    let mut args: Vec<String> = match encoder {
        "h264_nvenc" | "hevc_nvenc" => vec![
            "-c:v".into(),
            encoder.into(),
            "-preset".into(),
            "p4".into(),
            "-rc".into(),
            "vbr".into(),
        ],
        "h264_amf" => vec![
            "-c:v".into(),
            "h264_amf".into(),
            "-quality".into(),
            "balanced".into(),
            "-rc".into(),
            "vbr_peak".into(),
        ],
        "h264_qsv" => vec![
            "-c:v".into(),
            "h264_qsv".into(),
            "-preset".into(),
            "medium".into(),
        ],
        _ => vec![
            "-c:v".into(),
            "libx264".into(),
            "-preset".into(),
            "fast".into(),
        ],
    };
    args.extend([
        "-b:v".to_string(),
        rate,
        "-maxrate".to_string(),
        maxrate,
        "-bufsize".to_string(),
        bufsize,
    ]);
    if encoder == "hevc_nvenc" {
        args.extend(["-tag:v".to_string(), "hvc1".to_string()]);
    }
    args
}

fn ffmpeg_color_hex(hex: &str, fallback: &str) -> String {
    let cleaned = hex.trim().trim_start_matches('#');
    if cleaned.len() == 6 && cleaned.chars().all(|c| c.is_ascii_hexdigit()) {
        format!("0x{}", cleaned.to_uppercase())
    } else {
        format!("0x{}", fallback.trim_start_matches('#').to_uppercase())
    }
}

fn hex_to_ass_color_alpha(hex: &str, fallback: &str, opacity: f64) -> String {
    let base = hex_to_ass_color(hex, fallback);
    let alpha = ((1.0 - opacity.clamp(0.0, 1.0)) * 255.0).round() as u8;
    format!("&H{:02X}{}", alpha, &base[4..])
}

/// Word timings for kinetic caption presets: uses provided word times, else distributes evenly.
fn caption_word_timings(cap: &CaptionPhrase) -> Vec<(String, f64, f64, bool)> {
    let words: Vec<(String, Option<f64>, Option<f64>, bool)> = if cap.words.is_empty() {
        cap.text
            .split_whitespace()
            .map(|w| (w.to_string(), None, None, false))
            .collect()
    } else {
        cap.words
            .iter()
            .filter(|w| !w.text.trim().is_empty())
            .map(|w| (w.text.trim().to_string(), w.start_sec, w.end_sec, w.highlight))
            .collect()
    };
    if words.is_empty() {
        return Vec::new();
    }
    let span = (cap.end_sec - cap.start_sec).max(0.05);
    let n = words.len() as f64;
    let has_timing = words.iter().all(|w| {
        matches!((w.1, w.2), (Some(s), Some(e)) if e > s && s >= cap.start_sec - 0.05 && s <= cap.end_sec + 0.05)
    });
    words
        .into_iter()
        .enumerate()
        .map(|(i, (text, s, e, hl))| {
            if has_timing {
                (text, s.unwrap_or(cap.start_sec), e.unwrap_or(cap.end_sec), hl)
            } else {
                let ws = cap.start_sec + span * (i as f64) / n;
                (text, ws, ws + span / n, hl)
            }
        })
        .collect()
}

struct TimelineGraph {
    filter_parts: Vec<String>,
    total_duration_sec: f64,
    has_any_audio: bool,
    used_sidechain_ducking: bool,
    used_loudnorm: bool,
}

/// Length of the tiny fade every audio clip gets at a hard cut, so cuts never click or pop.
const DECLICK_SEC: f64 = 0.004;

fn build_audio_fades(fade_in: f64, fade_out: f64, dur: f64) -> Vec<String> {
    let mut out = Vec::new();
    let fi = fade_in.clamp(0.0, dur * 0.5);
    let fo = fade_out.clamp(0.0, dur * 0.5);
    // A cut in the middle of a waveform is a step = an audible click. Pro editors ramp a few ms.
    let fi = if fi > 0.01 { fi } else { DECLICK_SEC.min(dur * 0.25) };
    let fo = if fo > 0.01 { fo } else { DECLICK_SEC.min(dur * 0.25) };
    if fi > 0.0005 {
        out.push(format!("afade=t=in:st=0:d={fi:.3}"));
    }
    if fo > 0.0005 {
        out.push(format!("afade=t=out:st={:.3}:d={fo:.3}", (dur - fo).max(0.0)));
    }
    out
}

fn build_speed_audio(speed: f64, preserve_pitch: bool) -> String {
    if (speed - 1.0).abs() < 0.005 {
        return String::new();
    }
    if preserve_pitch {
        build_atempo_chain(speed)
    } else {
        // Tape-style speed change: pitch follows speed.
        format!("asetrate={:.0},aresample=48000", 48000.0 * speed.clamp(0.25, 4.0))
    }
}

/// Pure FFmpeg filter-graph builder for the desktop timeline (no I/O), shared by full renders
/// and single-frame PNG grabs. Inputs must already be indexed in `input_index_map`.
#[allow(clippy::too_many_arguments)]
fn build_timeline_graph(
    edl: &TimelineEdl,
    video_clips: Vec<VideoClipItem>,
    audio_clips: &mut Vec<AudioClipItem>,
    input_index_map: &HashMap<String, usize>,
    probe_map: &HashMap<String, MediaProbe>,
    out_w: u32,
    out_h: u32,
    fps: u32,
    ass_path: Option<&Path>,
) -> Result<TimelineGraph, String> {
    let ref_w = if edl.ref_width >= 160 { edl.ref_width } else { out_w };
    let pos_mul = out_w as f64 / ref_w as f64;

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
        overlay_clips.sort_by_key(|c| track_order(&c.track));
        if let Some(first_ov) = overlay_clips.first() {
            let min_track = track_order(&first_ov.track);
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
    }
    if v1_clips.is_empty() {
        return Err("Timeline EDL must contain at least one valid video clip.".to_string());
    }

    v1_clips.sort_by(|a, b| {
        a.timeline_start_sec
            .unwrap_or(0.0)
            .partial_cmp(&b.timeline_start_sec.unwrap_or(0.0))
            .unwrap_or(std::cmp::Ordering::Equal)
    });
    overlay_clips.sort_by_key(|c| track_order(&c.track));

    let input_of = |path: &str| -> Result<usize, String> {
        input_index_map
            .get(path.trim())
            .copied()
            .ok_or_else(|| format!("Internal EDL error: missing input index for {}", path.trim()))
    };

    let mut filter_parts: Vec<String> = Vec::new();
    let mut voice_audio_labels: Vec<String> = Vec::new();
    let mut music_audio_labels: Vec<String> = Vec::new();
    let mut sfx_audio_labels: Vec<String> = Vec::new();

    // Per-clip timeline durations and transition half-widths ("handles").
    let durs: Vec<f64> = v1_clips
        .iter()
        .map(|c| ((c.end_sec - c.start_sec).max(0.05)) / c.speed.clamp(0.25, 4.0))
        .collect();
    let mut heads: Vec<f64> = vec![0.0; v1_clips.len()];
    let mut xfades: Vec<Option<&'static str>> = vec![None; v1_clips.len()];
    for i in 1..v1_clips.len() {
        if let Some(name) = xfade_name(&v1_clips[i].transition) {
            let want = if v1_clips[i].transition_dur > 0.0 {
                v1_clips[i].transition_dur
            } else {
                0.5
            };
            let max_d = durs[i - 1].min(durs[i]) * 0.9;
            let d = want.clamp(0.1, 2.0).min(max_d);
            if d >= 0.08 {
                heads[i] = d / 2.0;
                xfades[i] = Some(name);
            }
        }
    }

    let mut timeline_starts: Vec<f64> = Vec::with_capacity(v1_clips.len());
    let mut running_timeline_sec = 0.0_f64;
    let mut seg_labels: Vec<String> = Vec::new();

    for (idx, clip) in v1_clips.iter().enumerate() {
        let src_key = clip.source_path.trim();
        let in_idx = input_of(src_key)?;
        let speed = clip.speed.clamp(0.25, 4.0);
        let clip_dur = durs[idx];
        let head = heads[idx];
        let tail = if idx + 1 < v1_clips.len() { heads[idx + 1] } else { 0.0 };
        let seg_len = head + clip_dur + tail;
        let v1_seg_start = running_timeline_sec;
        timeline_starts.push(v1_seg_start);
        let is_image = is_image_path(Path::new(src_key));
        let media_dur = probe_map
            .get(src_key)
            .map(|p| p.duration_sec)
            .filter(|d| *d > 0.05 && !is_image)
            .unwrap_or(f64::INFINITY);

        // Source range including transition handles; shortfalls are frame-held via tpad.
        let want_start = clip.start_sec.max(0.0) - head * speed;
        let avail_start = want_start.max(0.0);
        let pad_head = ((avail_start - want_start) / speed).max(0.0);
        let want_end = clip.end_sec.max(clip.start_sec + 0.05) + tail * speed;
        let avail_end = want_end.min(media_dur).max(avail_start + 0.05);
        let pad_tail = ((want_end - avail_end) / speed).max(0.0);
        let tpad = if pad_head > 0.001 || pad_tail > 0.001 {
            format!(
                ",tpad=start_mode=clone:start_duration={pad_head:.3}:stop_mode=clone:stop_duration={pad_tail:.3}"
            )
        } else {
            String::new()
        };

        let img_loop_prefix = if is_image {
            format!("loop=loop=-1:size=1:start=0,setpts=N/({fps}*TB),")
        } else {
            String::new()
        };
        let mut extra_fx = String::new();
        if clip.face_mask {
            extra_fx.push_str(",vignette=PI/5");
        }
        if clip.bg_removal {
            extra_fx.push_str(",eq=contrast=1.06:saturation=1.04");
        }

        let fi = clip.fade_in_sec.clamp(0.0, clip_dur * 0.5);
        let fo = clip.fade_out_sec.clamp(0.0, clip_dur * 0.5);
        let mut fades = String::new();
        if fi > 0.01 {
            fades.push_str(&format!(",fade=t=in:st={head:.3}:d={fi:.3}"));
        }
        if fo > 0.01 {
            fades.push_str(&format!(",fade=t=out:st={:.3}:d={fo:.3}", head + clip_dur - fo));
        }

        let v_label = format!("v1_seg_{idx}");
        let trim_chain = source_trim_chain(clip, avail_start, avail_end, speed, fps, seg_len);
        let tpad = if clip.freeze { String::new() } else { tpad };
        let src_chain = format!("[{in_idx}:v]{img_loop_prefix}{trim_chain}{tpad}{}", flip_filters(clip));

        if clip_needs_composite(clip) {
            let punch = if clip.zoom_punch { 1.12 } else { 1.0 };
            let src_label = format!("v1_src_{idx}");
            let bg_label = format!("v1_bg_{idx}");
            let fit_mode = clip_fit_mode(clip);
            let frame_fit = if fit_mode == "fill" && clip_pans(clip) {
                // Panned fill (Smart Reframe / manual position): keep the whole cover-scaled picture
                // so moving it reveals the rest of the shot, exactly like the preview. The overlay
                // onto the canvas does the cropping.
                format!("scale={out_w}:{out_h}:force_original_aspect_ratio=increase")
            } else if fit_mode == "fill" {
                format!("scale={out_w}:{out_h}:force_original_aspect_ratio=increase,crop={out_w}:{out_h}")
            } else {
                format!("scale={out_w}:{out_h}:force_original_aspect_ratio=decrease")
            };
            if fit_mode == "blur" {
                // Same picture twice: a soft, darkened full-frame copy behind the whole picture.
                let blur_src = format!("v1_bsrc_{idx}");
                let main_src = format!("v1_msrc_{idx}");
                let blur_r = ((out_w.min(out_h) as f64) / 40.0).round().clamp(4.0, 60.0) as u32;
                filter_parts.push(format!("{src_chain},split=2[{blur_src}][{main_src}]"));
                filter_parts.push(format!(
                    "[{blur_src}]scale={out_w}:{out_h}:force_original_aspect_ratio=increase,crop={out_w}:{out_h},setsar=1,boxblur={blur_r}:2,eq=brightness=-0.06:saturation=0.9,format=rgba[{bg_label}]"
                ));
                filter_parts.push(format!(
                    "[{main_src}]{frame_fit},setsar=1{extra_fx},format=rgba{}[{src_label}]",
                    build_clip_transform_block(clip, head, punch)
                ));
            } else {
                filter_parts.push(format!(
                    "{src_chain},{frame_fit},setsar=1{extra_fx},format=rgba{}[{src_label}]",
                    build_clip_transform_block(clip, head, punch)
                ));
                filter_parts.push(format!(
                    "color=c=0x080B12:s={out_w}x{out_h}:r={fps}:d={seg_len:.3},format=rgba[{bg_label}]"
                ));
            }
            let px = pos_expr(clip, "posX", clip.pos_x, head, pos_mul);
            let py = pos_expr(clip, "posY", clip.pos_y, head, pos_mul);
            filter_parts.push(format!(
                "[{bg_label}][{src_label}]overlay=x='(W-w)/2+({px})':y='(H-h)/2+({py})':eval=frame:shortest=1{fades},format=yuv420p,settb=AVTB[{v_label}]"
            ));
        } else {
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
            let crop_x = (max_dx - ((clip.pos_x * pos_mul).round() as i32)).clamp(0, (scaled_w - out_w) as i32);
            let crop_y = (max_dy - ((clip.pos_y * pos_mul).round() as i32)).clamp(0, (scaled_h - out_h) as i32);
            filter_parts.push(format!(
                "{src_chain},scale={scaled_w}:{scaled_h}:force_original_aspect_ratio=increase,crop={out_w}:{out_h}:{crop_x}:{crop_y},setsar=1{extra_fx}{fades},format=yuv420p,settb=AVTB[{v_label}]"
            ));
        }
        seg_labels.push(v_label);

        let probed_has_audio = probe_map.get(src_key).map(|p| p.has_audio).unwrap_or(false);
        if probed_has_audio && !clip.mute_audio && !clip.freeze {
            let a_label = format!("v1_aud_{idx}");
            let delay_ms = (v1_seg_start.max(0.0) * 1000.0).round() as u64;
            let mut chain = vec![
                format!(
                    "atrim=start={:.3}:end={:.3}",
                    clip.start_sec.max(0.0),
                    clip.end_sec.max(clip.start_sec + 0.05)
                ),
                "asetpts=PTS-STARTPTS".to_string(),
                "aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo".to_string(),
            ];
            let tempo = build_speed_audio(speed, clip.preserve_pitch);
            if !tempo.is_empty() {
                chain.push(tempo);
            }
            if clip.gain_db.abs() > 0.05 {
                chain.push(format!("volume={:.2}dB", clip.gain_db.clamp(-36.0, 24.0)));
            }
            chain.extend(build_audio_fades(clip.fade_in_sec, clip.fade_out_sec, clip_dur));
            if delay_ms > 0 {
                chain.push(format!("adelay={delay_ms}|{delay_ms}"));
            }
            filter_parts.push(format!("[{in_idx}:a]{}[{a_label}]", chain.join(",")));
            voice_audio_labels.push(format!("[{a_label}]"));
        }

        running_timeline_sec += clip_dur;
    }

    let total_duration_sec = running_timeline_sec.max(0.5);

    // Join V1 segments: xfade where a transition is set (using handles), concat otherwise.
    let mut acc = seg_labels[0].clone();
    for i in 1..seg_labels.len() {
        let next = format!("v1_join_{i}");
        match xfades[i] {
            Some(name) => {
                let d = heads[i] * 2.0;
                let offset = (timeline_starts[i] - heads[i]).max(0.0);
                filter_parts.push(format!(
                    "[{acc}][{}]xfade=transition={name}:duration={d:.3}:offset={offset:.3}[{next}]",
                    seg_labels[i]
                ));
            }
            None => {
                filter_parts.push(format!("[{acc}][{}]concat=n=2:v=1:a=0[{next}]", seg_labels[i]));
            }
        }
        acc = next;
    }
    filter_parts.push(format!("[{acc}]null[v_base]"));

    // Composite V2-V6 overlay tracks sequentially on top of [v_base]
    let mut current_v = "v_base".to_string();
    for (idx, ov) in overlay_clips.iter().enumerate() {
        let src_key = ov.source_path.trim();
        let in_idx = input_of(src_key)?;
        let speed = ov.speed.clamp(0.25, 4.0);
        let dur = ((ov.end_sec - ov.start_sec).max(0.05)) / speed;
        let t0 = ov.timeline_start_sec.unwrap_or(0.0).max(0.0);
        let t1 = (t0 + dur).min(total_duration_sec + 0.1);
        let has_scale_kf = clip_kf(ov, "scale").is_some();
        let box_scale = if has_scale_kf { 1.0 } else { ov.scale.clamp(0.1, 2.0) };
        let ov_w = ((((out_w as f64) * box_scale).round() as u32).max(32) / 2) * 2;
        let ov_h = ((((out_h as f64) * box_scale).round() as u32).max(32) / 2) * 2;
        let ov_label = format!("ov_src_{idx}");
        let next_v = format!("v_comp_{idx}");
        let img_loop_prefix = if is_image_path(Path::new(src_key)) {
            format!("loop=loop=-1:size=1:start=0,setpts=N/({fps}*TB),")
        } else {
            String::new()
        };

        // Transform block applies scale relative to the fitted box (scale already in the box when static).
        let mut tf_clip = ov.clone();
        if !has_scale_kf {
            tf_clip.scale = 1.0;
        }
        let transform = build_clip_transform_block(&tf_clip, t0, 1.0);
        let fi = ov.fade_in_sec.clamp(0.0, dur * 0.5);
        let fo = ov.fade_out_sec.clamp(0.0, dur * 0.5);
        let mut fades = String::new();
        if fi > 0.01 {
            fades.push_str(&format!(",fade=t=in:st={t0:.3}:d={fi:.3}:alpha=1"));
        }
        if fo > 0.01 {
            fades.push_str(&format!(",fade=t=out:st={:.3}:d={fo:.3}:alpha=1", t0 + dur - fo));
        }

        let ov_trim = if ov.freeze {
            format!(
                "{},setpts=PTS-STARTPTS+{t0:.3}/TB",
                source_trim_chain(ov, 0.0, 0.0, speed, fps, dur)
            )
        } else {
            format!(
                "trim=start={:.3}:end={:.3},setpts=(PTS-STARTPTS)/{:.4}+{:.3}/TB",
                ov.start_sec.max(0.0),
                ov.end_sec.max(ov.start_sec + 0.05),
                speed,
                t0
            )
        };
        filter_parts.push(format!(
            "[{in_idx}:v]{img_loop_prefix}{ov_trim}{},scale={ov_w}:{ov_h}:force_original_aspect_ratio=decrease,format=rgba{transform}{fades}[{ov_label}]",
            flip_filters(ov)
        ));
        let px = pos_expr(ov, "posX", ov.pos_x, t0, pos_mul);
        let py = pos_expr(ov, "posY", ov.pos_y, t0, pos_mul);
        filter_parts.push(format!(
            "[{current_v}][{ov_label}]overlay=x='(W-w)/2+({px})':y='(H-h)/2+({py})':eval=frame:enable='between(t,{t0:.3},{t1:.3})':eof_action=pass[{next_v}]"
        ));
        current_v = next_v;

        // Overlay clips with audio contribute to the SFX/B-roll bus unless muted.
        let has_aud = probe_map.get(src_key).map(|p| p.has_audio).unwrap_or(false);
        if has_aud && !ov.mute_audio && !ov.freeze && !is_image_path(Path::new(src_key)) {
            let a_label = format!("ov_aud_{idx}");
            let delay_ms = (t0 * 1000.0).round() as u64;
            let mut chain = vec![
                format!("atrim=start={:.3}:end={:.3}", ov.start_sec.max(0.0), ov.end_sec.max(ov.start_sec + 0.05)),
                "asetpts=PTS-STARTPTS".to_string(),
                "aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo".to_string(),
            ];
            let tempo = build_speed_audio(speed, ov.preserve_pitch);
            if !tempo.is_empty() {
                chain.push(tempo);
            }
            chain.push(format!("volume={:.2}dB", ov.gain_db.clamp(-36.0, 24.0) - 6.0));
            chain.extend(build_audio_fades(ov.fade_in_sec, ov.fade_out_sec, dur));
            if delay_ms > 0 {
                chain.push(format!("adelay={delay_ms}|{delay_ms}"));
            }
            filter_parts.push(format!("[{in_idx}:a]{}[{a_label}]", chain.join(",")));
            sfx_audio_labels.push(format!("[{a_label}]"));
        }
    }

    // Apply color grading / adjustments
    if let Some(color_expr) = build_color_filter(&edl.color_grade, &edl.color_adjust) {
        filter_parts.push(format!("[{current_v}]{color_expr}[v_graded]"));
        current_v = "v_graded".to_string();
    }

    // Motion-graphics progress bars (animated overlay of a solid bar)
    let bar_h = ((out_h.min(out_w) as f64) * 0.012).round().max(4.0) as u32;
    for (i, mg) in edl.motion_graphics.iter().enumerate() {
        if mg.kind != "progress" || mg.end_sec <= mg.start_sec {
            continue;
        }
        let s0 = mg.start_sec.max(0.0);
        let s1 = mg.end_sec.min(total_duration_sec + 0.1).max(s0 + 0.1);
        let col = ffmpeg_color_hex(&mg.accent, "38D6C4");
        let bar = format!("pb_src_{i}");
        let next = format!("pb_comp_{i}");
        let y = if mg.position == "top" { "0".to_string() } else { "H-h".to_string() };
        filter_parts.push(format!(
            "color=c={col}:s={out_w}x{bar_h}:r={fps}:d={:.3}[{bar}]",
            total_duration_sec + 0.5
        ));
        filter_parts.push(format!(
            "[{current_v}][{bar}]overlay=x='-w+w*clip((t-{s0:.3})/{:.3},0,1)':y={y}:eval=frame:enable='between(t,{s0:.3},{s1:.3})':shortest=1[{next}]",
            s1 - s0
        ));
        current_v = next;
    }

    if let Some(ass_file) = ass_path {
        let escaped = escape_ffmpeg_filter_path(ass_file);
        filter_parts.push(format!("[{current_v}]ass=filename={escaped}[v_subbed]"));
        current_v = "v_subbed".to_string();
    }

    filter_parts.push(format!("[{current_v}]format=yuv420p[vout]"));

    // Compile A1-A6 audio tracks (dialogue vs music vs SFX)
    audio_clips.sort_by_key(|c| track_order(&c.track));
    for (idx, ac) in audio_clips.iter().enumerate() {
        let src_key = ac.source_path.trim();
        let in_idx = input_of(src_key)?;
        let has_aud = probe_map.get(src_key).map(|p| p.has_audio).unwrap_or(false);
        if !has_aud {
            continue;
        }
        let speed = ac.speed.clamp(0.25, 4.0);
        let dur = ((ac.end_sec - ac.start_sec).max(0.05)) / speed;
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
        let tempo = build_speed_audio(speed, ac.preserve_pitch);
        if !tempo.is_empty() {
            chain.push(tempo);
        }
        if ac.gain_db.abs() > 0.05 {
            chain.push(format!("volume={:.2}dB", ac.gain_db.clamp(-36.0, 24.0)));
        }
        chain.extend(build_audio_fades(ac.fade_in_sec, ac.fade_out_sec, dur));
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

    let mix_bus = |labels: &[String], out: &str, parts: &mut Vec<String>| {
        if labels.len() == 1 {
            let l = labels[0].trim_matches(['[', ']']);
            parts.push(format!("[{l}]anull[{out}]"));
        } else {
            parts.push(format!(
                "{}amix=inputs={}:duration=longest:dropout_transition=0:normalize=0[{out}]",
                labels.join(""),
                labels.len()
            ));
        }
    };

    if has_any_audio {
        if !voice_audio_labels.is_empty() {
            mix_bus(&voice_audio_labels, "voice_raw", &mut filter_parts);
            // Dialogue clean-up chain: de-hum (mains + 1st harmonic) and noise gate.
            let mut clean: Vec<String> = Vec::new();
            if edl.de_hum {
                let hz = if edl.hum_freq >= 55.0 { 60.0 } else { 50.0 };
                clean.push("highpass=f=70".to_string());
                clean.push(format!("bandreject=f={hz:.0}:width_type=q:w=8"));
                clean.push(format!("bandreject=f={:.0}:width_type=q:w=8", hz * 2.0));
            }
            if edl.noise_gate {
                let thr = 10f64.powf(edl.noise_gate_db.clamp(-70.0, -10.0) / 20.0);
                clean.push(format!("agate=threshold={thr:.5}:ratio=6:attack=5:release=150:range=0.06"));
            }
            if clean.is_empty() {
                filter_parts.push("[voice_raw]anull[voice_bus]".to_string());
            } else {
                filter_parts.push(format!("[voice_raw]{}[voice_bus]", clean.join(",")));
            }
        }
        if !music_audio_labels.is_empty() {
            mix_bus(&music_audio_labels, "music_bus", &mut filter_parts);
        }
        if !sfx_audio_labels.is_empty() {
            mix_bus(&sfx_audio_labels, "sfx_bus", &mut filter_parts);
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

        mix_bus(&master_inputs, "master_pre", &mut filter_parts);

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

    Ok(TimelineGraph {
        filter_parts,
        total_duration_sec,
        has_any_audio,
        used_sidechain_ducking,
        used_loudnorm,
    })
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

    state.cancel_requested.store(false, Ordering::SeqCst);

    let sidecar_cmd = ffmpeg_command(&app)?.args(&args);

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
    let proxy_tmp_path = proxy_dir.join(format!("{stem}_{key}_720p.tmp.mp4"));
    let proxy_tmp_str = proxy_tmp_path.to_string_lossy().to_string();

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

    let mut tmp_guard = TempFileGuard::new(proxy_tmp_path.clone());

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
            proxy_tmp_str.clone(),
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
        let failed_enc = active_encoder.clone();
        mark_hw_encoder_failed(state.inner(), &failed_enc);
        active_encoder = "libx264".to_string();
        let _ = app.emit(
            "ffmpeg-progress",
            FfmpegProgressPayload {
                stage: "proxy".to_string(),
                percent: 20.0,
                out_time_sec: 0.0,
                total_duration_sec: probe.duration_sec,
                speed: "".to_string(),
                fps: "".to_string(),
                line: format!("Hardware encoder {failed_enc} unavailable for proxy; falling back to libx264..."),
            },
        );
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

    if proxy_path.exists() {
        let _ = fs::remove_file(&proxy_path);
    }
    fs::rename(&proxy_tmp_path, &proxy_path)
        .map_err(|e| format!("Failed to finalize 720p proxy file {}: {e}", proxy_path.display()))?;
    tmp_guard.disarm();

    let file_size_bytes = fs::metadata(&proxy_path)
        .map_err(|e| format!("Failed to inspect generated proxy {}: {e}", proxy_path.display()))?
        .len();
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
    let mp3_tmp_path = audio_dir.join(format!("{stem}_{key}_16k.tmp.mp3"));
    let mp3_tmp_str = mp3_tmp_path.to_string_lossy().to_string();

    if !mp3_path.exists() || fs::metadata(&mp3_path).map(|m| m.len()).unwrap_or(0) < 256 {
        let mut mp3_tmp_guard = TempFileGuard::new(mp3_tmp_path.clone());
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
            mp3_tmp_str,
        ];
        let (code, _, stderr) = run_ffmpeg_output(&app, &mp3_args).await?;
        if code != Some(0) {
            return Err(format!(
                "Failed to extract 16kHz mono MP3: {}",
                stderr.lines().rev().take(6).collect::<Vec<_>>().join(" | ")
            ));
        }
        if mp3_path.exists() {
            let _ = fs::remove_file(&mp3_path);
        }
        fs::rename(&mp3_tmp_path, &mp3_path)
            .map_err(|e| format!("Failed to finalize 16kHz MP3 {}: {e}", mp3_path.display()))?;
        mp3_tmp_guard.disarm();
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
    let (pcm_code, pcm_bytes, pcm_stderr) = run_ffmpeg_output(&app, &pcm_args).await?;
    if pcm_code != Some(0) && pcm_bytes.is_empty() {
        let _ = app.emit(
            "ffmpeg-progress",
            format!(
                "[taxtron-desktop] Waveform peak extraction warning: {}",
                pcm_stderr.lines().next().unwrap_or("PCM decode returned non-zero status")
            ),
        );
    }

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

/// One piece of a file's audio as a 16 kHz mono MP3 (base64) for cloud transcription of long
/// videos: the app sends ~2-minute pieces so every request stays small and fast (0 credits).
#[tauri::command]
async fn extract_audio_chunk(
    app: AppHandle,
    input_path: String,
    start_sec: f64,
    dur_sec: f64,
) -> Result<String, String> {
    let src_path = PathBuf::from(input_path.trim());
    if !src_path.exists() {
        return Err(format!("Source file does not exist: {}", src_path.display()));
    }
    let start = if start_sec.is_finite() { start_sec.max(0.0) } else { 0.0 };
    let dur = if dur_sec.is_finite() { dur_sec.clamp(0.2, 185.0) } else { 120.0 };
    let tmp_dir = taxtron_storage_dir("audio")?;
    let tmp_path = tmp_dir.join(format!("chunk_{}_{}.mp3", std::process::id(), (start * 1000.0).round() as u64));
    let tmp_str = tmp_path.to_string_lossy().to_string();
    let _guard = TempFileGuard::new(tmp_path.clone());
    let args = vec![
        "-y".to_string(),
        "-hide_banner".to_string(),
        "-loglevel".to_string(),
        "error".to_string(),
        "-ss".to_string(),
        format!("{start:.3}"),
        "-t".to_string(),
        format!("{dur:.3}"),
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
        tmp_str,
    ];
    let (code, _, stderr) = run_ffmpeg_output(&app, &args).await?;
    if code != Some(0) {
        return Err(format!(
            "Could not read the audio at {start:.1}s: {}",
            stderr.lines().rev().take(3).collect::<Vec<_>>().join(" | ")
        ));
    }
    let raw = fs::read(&tmp_path).map_err(|e| format!("Could not read the audio piece: {e}"))?;
    if raw.is_empty() {
        return Err("The audio piece was empty.".to_string());
    }
    Ok(base64_encode(&raw))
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
    state.cancel_requested.store(false, Ordering::SeqCst);

    let out_path_buf = PathBuf::from(output_path.trim());
    if let Some(parent) = out_path_buf.parent() {
        if !parent.as_os_str().is_empty() && !parent.exists() {
            fs::create_dir_all(parent)
                .map_err(|e| format!("Failed to create output folder {}: {e}", parent.display()))?;
        }
    }
    // Render into `<name>.partial.<ext>` and only replace the real file once FFmpeg succeeds, so a
    // failed or cancelled export never destroys the previous good export.
    let partial_path = {
        let stem = out_path_buf.file_stem().map(|s| s.to_string_lossy().to_string()).unwrap_or_else(|| "export".to_string());
        let ext = out_path_buf.extension().map(|s| s.to_string_lossy().to_string()).unwrap_or_else(|| "mp4".to_string());
        out_path_buf.with_file_name(format!("{stem}.partial.{ext}")).to_string_lossy().to_string()
    };
    let out_canonical = out_path_buf
        .parent()
        .and_then(|p| fs::canonicalize(p).ok())
        .zip(out_path_buf.file_name().map(|f| f.to_os_string()))
        .map(|(dir, name)| dir.join(name));

    let out_w = (edl.width.clamp(320, 3840) / 2) * 2;
    let out_h = (edl.height.clamp(320, 3840) / 2) * 2;
    let fps = edl.fps.clamp(24, 60);

    // Deduplicate unique local source files into FFmpeg `-i` inputs
    let mut input_paths: Vec<String> = Vec::new();
    let mut input_index_map: HashMap<String, usize> = HashMap::new();
    let mut probe_map: HashMap<String, MediaProbe> = HashMap::new();

    for vc in &video_clips {
        let p = vc.source_path.trim().to_string();
        let src_p = Path::new(&p);
        if !src_p.exists() {
            return Err(format!("Video clip source file missing on disk: {p}"));
        }
        if let (Some(ref out_c), Ok(in_c)) = (&out_canonical, fs::canonicalize(src_p)) {
            if &in_c == out_c {
                return Err("Output path cannot overwrite one of the input media files. Choose a different filename.".to_string());
            }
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
        let src_p = Path::new(&p);
        if !src_p.exists() {
            return Err(format!("Audio clip source file missing on disk: {p}"));
        }
        if let (Some(ref out_c), Ok(in_c)) = (&out_canonical, fs::canonicalize(src_p)) {
            if &in_c == out_c {
                return Err("Output path cannot overwrite one of the input audio files. Choose a different filename.".to_string());
            }
        }
        if !input_index_map.contains_key(&p) {
            let idx = input_paths.len();
            input_paths.push(p.clone());
            input_index_map.insert(p.clone(), idx);
            probe_map.insert(p.clone(), probe_media_via_ffmpeg(&app, &p).await);
        }
    }

    // Generate the .ass file (captions + motion-graphics text) before building the graph.
    let mut ass_path_out: Option<String> = None;
    let mut _ass_cleanup_guard: Option<TempFileGuard> = None;
    let needs_ass = (edl.burn_captions && !edl.captions.is_empty())
        || edl
            .motion_graphics
            .iter()
            .any(|m| m.kind != "progress" && m.end_sec > m.start_sec);
    if needs_ass {
        let render_dir = taxtron_storage_dir("renders")?;
        let now_ms = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map(|d| d.as_millis())
            .unwrap_or(0);
        let job_hash = fnv1a_hex(&format!(
            "{}|{}|{}|{}",
            edl.project_title,
            output_path,
            edl.captions.len(),
            now_ms
        ));
        let ass_file = render_dir.join(format!("captions_{job_hash}.ass"));
        let mut ass_edl = edl.clone();
        if !edl.burn_captions {
            ass_edl.captions.clear();
        }
        let ass_content = build_ass_subtitles(&ass_edl, out_w, out_h);
        fs::write(&ass_file, ass_content)
            .map_err(|e| format!("Failed to write .ass subtitle file: {e}"))?;
        ass_path_out = Some(ass_file.to_string_lossy().to_string());
        _ass_cleanup_guard = Some(TempFileGuard::new(ass_file));
    }

    let graph = build_timeline_graph(
        &edl,
        video_clips,
        &mut audio_clips,
        &input_index_map,
        &probe_map,
        out_w,
        out_h,
        fps,
        ass_path_out.as_deref().map(Path::new),
    )?;
    let filter_parts = graph.filter_parts;
    let total_duration_sec = graph.total_duration_sec;
    let has_any_audio = graph.has_any_audio;
    let used_sidechain_ducking = graph.used_sidechain_ducking;
    let used_loudnorm = graph.used_loudnorm;

    let filter_complex = filter_parts.join(";");
    let supported_encoders = detect_supported_encoders(&app, state.inner()).await;
    let detected = detect_hw_h264_encoder(&app, &state).await;
    let want_hevc = edl.video_codec.trim().eq_ignore_ascii_case("hevc")
        && supported_encoders.iter().any(|e| e == "hevc_nvenc");
    let preferred_encoder = if want_hevc {
        "hevc_nvenc".to_string()
    } else {
        detected.clone()
    };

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
        args.extend(encoder_args_for_deliver_bitrate(enc, edl.video_bitrate_kbps));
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
            partial_path.clone(),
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
        let sidecar_cmd = ffmpeg_command(app)?.args(args);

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

    let mut used_encoder = preferred_encoder.clone();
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
        Err(_first_err) if state.cancel_requested.load(Ordering::SeqCst) => {
            let _ = fs::remove_file(&partial_path);
            Err("Render canceled by user.".to_string())
        }
        Err(first_err) if used_encoder != "libx264" => {
            let failed_enc = used_encoder.clone();
            mark_hw_encoder_failed(state.inner(), &failed_enc);
            used_encoder = "libx264".to_string();
            let _ = fs::remove_file(&partial_path);
            let _ = app.emit(
                "ffmpeg-progress",
                FfmpegProgressPayload {
                    stage: "deliver".to_string(),
                    percent: 0.0,
                    out_time_sec: 0.0,
                    total_duration_sec,
                    speed: "".to_string(),
                    fps: "".to_string(),
                    line: format!("Hardware encoder {failed_enc} unavailable ({first_err}); falling back to libx264..."),
                },
            );
            let fallback_args = build_render_args(&used_encoder);
            match execute_streaming_edl_ffmpeg(
                &app,
                state.inner(),
                &used_encoder,
                &fallback_args,
                total_duration_sec,
            )
            .await
            {
                Ok(code) => Ok(code),
                Err(fb_err) => {
                    let _ = fs::remove_file(&partial_path);
                    Err(fb_err)
                }
            }
        }
        Err(err) => {
            let _ = fs::remove_file(&partial_path);
            Err(err)
        }
    }?;

    if let Err(e) = fs::rename(&partial_path, &output_path) {
        let _ = fs::remove_file(&partial_path);
        return Err(format!(
            "The video rendered but could not be saved as {output_path} ({e}). Is the file open in another app?"
        ));
    }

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
    state.cancel_requested.store(true, Ordering::SeqCst);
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

/// Generate (and cache) a real 5-second vertical sample clip in `%LOCALAPPDATA%\TaxtronStudio\samples`
/// using the bundled FFmpeg sidecar so brand-new users can test AI Cut, .ASS captions, and MP4 export immediately.
#[tauri::command]
async fn create_sample_project_clip(app: AppHandle) -> Result<String, String> {
    let sample_dir = taxtron_storage_dir("samples")?;
    let sample_path = sample_dir.join("taxtron_sample_reel_v1.mp4");
    if sample_path.exists() && fs::metadata(&sample_path).map(|m| m.len()).unwrap_or(0) > 10_240 {
        return Ok(sample_path.to_string_lossy().to_string());
    }

    let tmp_path = sample_dir.join("taxtron_sample_reel_v1.tmp.mp4");
    let mut tmp_guard = TempFileGuard::new(tmp_path.clone());
    let tmp_str = tmp_path.to_string_lossy().to_string();

    let args = vec![
        "-y".to_string(),
        "-hide_banner".to_string(),
        "-loglevel".to_string(),
        "error".to_string(),
        "-f".to_string(),
        "lavfi".to_string(),
        "-i".to_string(),
        "gradients=s=540x960:r=30:d=5:speed=0.04:c0=0x0B1426:c1=0x133B4D:c2=0x38D6C4:c3=0xF5A524".to_string(),
        "-f".to_string(),
        "lavfi".to_string(),
        "-i".to_string(),
        "sine=frequency=261.63:sample_rate=48000:duration=5".to_string(),
        "-c:v".to_string(),
        "libx264".to_string(),
        "-preset".to_string(),
        "ultrafast".to_string(),
        "-pix_fmt".to_string(),
        "yuv420p".to_string(),
        "-c:a".to_string(),
        "aac".to_string(),
        "-b:a".to_string(),
        "128k".to_string(),
        "-movflags".to_string(),
        "+faststart".to_string(),
        tmp_str,
    ];

    let (code, _, stderr) = run_ffmpeg_output(&app, &args).await?;
    if code != Some(0) {
        return Err(format!(
            "Failed to generate sample clip: {}",
            stderr.lines().rev().take(4).collect::<Vec<_>>().join(" | ")
        ));
    }

    if sample_path.exists() {
        let _ = fs::remove_file(&sample_path);
    }
    fs::rename(&tmp_path, &sample_path)
        .map_err(|e| format!("Failed to save sample clip {}: {e}", sample_path.display()))?;
    tmp_guard.disarm();

    Ok(sample_path.to_string_lossy().to_string())
}

fn base64_decode(input: &str) -> Result<Vec<u8>, String> {
    let clean: Vec<u8> = input
        .bytes()
        .filter(|b| !b.is_ascii_whitespace())
        .collect();
    if !clean.len().is_multiple_of(4) {
        return Err("Invalid base64 payload length.".to_string());
    }
    let val = |c: u8| -> Result<u8, String> {
        match c {
            b'A'..=b'Z' => Ok(c - b'A'),
            b'a'..=b'z' => Ok(c - b'a' + 26),
            b'0'..=b'9' => Ok(c - b'0' + 52),
            b'+' => Ok(62),
            b'/' => Ok(63),
            _ => Err("Invalid character in base64 payload.".to_string()),
        }
    };
    let mut out = Vec::with_capacity((clean.len() / 4) * 3);
    for chunk in clean.as_chunks::<4>().0 {
        let a = val(chunk[0])?;
        let b = val(chunk[1])?;
        out.push((a << 2) | (b >> 4));
        if chunk[2] != b'=' {
            let c = val(chunk[2])?;
            out.push((b << 4) | (c >> 2));
            if chunk[3] != b'=' {
                let d = val(chunk[3])?;
                out.push((c << 6) | d);
            }
        }
    }
    Ok(out)
}

/// Persist a generated TTS / voiceover audio clip to `%LOCALAPPDATA%\TaxtronStudio\audio`
/// so local FFmpeg timeline renders can include it cleanly.
#[tauri::command]
fn save_temp_audio_asset(file_name: String, audio_base64: String) -> Result<String, String> {
    let audio_dir = taxtron_storage_dir("audio")?;
    let raw_bytes = base64_decode(&audio_base64)?;
    if raw_bytes.is_empty() {
        return Err("Audio payload cannot be empty.".to_string());
    }
    let ext = Path::new(&file_name)
        .extension()
        .and_then(|e| e.to_str())
        .map(|e| e.to_ascii_lowercase())
        .filter(|e| matches!(e.as_str(), "wav" | "mp3" | "m4a" | "ogg" | "webm"))
        .unwrap_or_else(|| "wav".to_string());
    let stem = sanitize_stem(Path::new(&file_name));
    let hash = fnv1a_hex(&format!(
        "{}|{}|{}",
        stem,
        raw_bytes.len(),
        SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map(|d| d.as_nanos())
            .unwrap_or(0)
    ));
    let target = audio_dir.join(format!("{stem}_{hash}.{ext}"));
    fs::write(&target, &raw_bytes)
        .map_err(|e| format!("Failed to write audio asset {}: {e}", target.display()))?;
    Ok(target.to_string_lossy().to_string())
}

/// Reveal an exported video or media file in Windows Explorer / OS file manager.
#[tauri::command]
fn reveal_in_explorer(app: AppHandle, path: String) -> Result<(), String> {
    let p = PathBuf::from(path.trim());
    if !p.exists() {
        return Err(format!("File does not exist: {}", p.display()));
    }
    app.opener()
        .reveal_item_in_dir(&p)
        .map_err(|e| format!("Failed to reveal file in folder: {e}"))
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct LocalEditorPackPayload {
    pub manifest_json: String,
    pub prompt_md: Option<String>,
    pub source_path: String,
    pub manifest_file_name: String,
}

/// Load a local Editor Pack from a `.json` manifest file or a folder containing `pack.json` / `style.json`
/// (and optional sibling `prompt.md`).
#[tauri::command]
fn load_local_editor_pack(path: String) -> Result<LocalEditorPackPayload, String> {
    let trimmed = path.trim();
    if trimmed.is_empty() {
        return Err("Pack path cannot be empty.".to_string());
    }
    let target = PathBuf::from(trimmed);
    if !target.exists() {
        return Err(format!("Editor Pack path does not exist: {}", target.display()));
    }

    let (manifest_path, folder_path) = if target.is_dir() {
        let candidates = ["pack.json", "style.json"];
        let found = candidates
            .iter()
            .map(|name| target.join(name))
            .find(|p| p.is_file())
            .ok_or_else(|| {
                format!(
                    "Folder {} does not contain pack.json or style.json.",
                    target.display()
                )
            })?;
        (found, target.clone())
    } else if target.is_file() {
        let parent = target
            .parent()
            .map(Path::to_path_buf)
            .unwrap_or_else(|| PathBuf::from("."));
        (target.clone(), parent)
    } else {
        return Err(format!("Unsupported pack path type: {}", target.display()));
    };

    let meta = fs::metadata(&manifest_path)
        .map_err(|e| format!("Failed to inspect pack file {}: {e}", manifest_path.display()))?;
    if meta.len() > 512 * 1024 {
        return Err("Editor Pack manifest exceeds 512 KB size limit.".to_string());
    }

    let manifest_json = fs::read_to_string(&manifest_path)
        .map_err(|e| format!("Failed to read Editor Pack {}: {e}", manifest_path.display()))?;

    let prompt_candidates = ["prompt.md", "PROMPT.md", "prompt.txt"];
    let prompt_md = prompt_candidates
        .iter()
        .map(|name| folder_path.join(name))
        .find(|p| p.is_file())
        .and_then(|p| {
            let len = fs::metadata(&p).map(|m| m.len()).unwrap_or(u64::MAX);
            if len <= 128 * 1024 {
                fs::read_to_string(p).ok()
            } else {
                None
            }
        });

    let manifest_file_name = manifest_path
        .file_name()
        .and_then(|n| n.to_str())
        .unwrap_or("pack.json")
        .to_string();

    Ok(LocalEditorPackPayload {
        manifest_json,
        prompt_md,
        source_path: manifest_path.to_string_lossy().to_string(),
        manifest_file_name,
    })
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct CachedAssetResult {
    pub local_path: String,
    pub cached: bool,
    pub size_bytes: u64,
}

/// Cache a fetched commercial-safe B-roll or SFX asset inside `%LOCALAPPDATA%\TaxtronStudio\assets`
/// using atomic `.tmp` -> rename writes so partial downloads never corrupt local renders.
#[tauri::command]
fn save_cached_asset(
    file_name: String,
    data_base64: String,
    cache_key: Option<String>,
) -> Result<CachedAssetResult, String> {
    let assets_dir = taxtron_storage_dir("assets")?;
    let raw_bytes = base64_decode(&data_base64)?;
    if raw_bytes.is_empty() {
        return Err("Cached asset payload cannot be empty.".to_string());
    }
    if raw_bytes.len() > 48 * 1024 * 1024 {
        return Err("Asset exceeds 48 MB local cache limit.".to_string());
    }

    let ext = Path::new(&file_name)
        .extension()
        .and_then(|e| e.to_str())
        .map(|e| e.to_ascii_lowercase())
        .filter(|e| {
            matches!(
                e.as_str(),
                "mp4" | "mov" | "webm" | "png" | "jpg" | "jpeg" | "webp" | "wav" | "mp3" | "m4a" | "ogg" | "aac"
            )
        })
        .unwrap_or_else(|| "bin".to_string());
    let stem = sanitize_stem(Path::new(&file_name));
    let digest = match cache_key.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
        Some(k) => fnv1a_hex(k),
        None => {
            let preview_slice = &raw_bytes[..raw_bytes.len().min(4096)];
            fnv1a_hex(&format!(
                "{}|{}|{}",
                stem,
                raw_bytes.len(),
                base64_encode(preview_slice)
            ))
        }
    };

    let target = assets_dir.join(format!("{stem}_{digest}.{ext}"));
    if target.is_file() {
        if let Ok(meta) = fs::metadata(&target) {
            if meta.len() > 64 {
                return Ok(CachedAssetResult {
                    local_path: target.to_string_lossy().to_string(),
                    cached: true,
                    size_bytes: meta.len(),
                });
            }
        }
    }

    let tmp_path = assets_dir.join(format!("{stem}_{digest}.tmp.{ext}"));
    let mut tmp_guard = TempFileGuard::new(tmp_path.clone());
    fs::write(&tmp_path, &raw_bytes)
        .map_err(|e| format!("Failed to stage cached asset {}: {e}", tmp_path.display()))?;
    if target.exists() {
        let _ = fs::remove_file(&target);
    }
    fs::rename(&tmp_path, &target)
        .map_err(|e| format!("Failed to finalize cached asset {}: {e}", target.display()))?;
    tmp_guard.disarm();

    let size_bytes = fs::metadata(&target).map(|m| m.len()).unwrap_or(raw_bytes.len() as u64);
    Ok(CachedAssetResult {
        local_path: target.to_string_lossy().to_string(),
        cached: false,
        size_bytes,
    })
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
            body.len()
        )
    };
    let _ = stream.write_all(resp.as_bytes());
    let _ = stream.flush();
}

fn html_escape(input: &str) -> String {
    input
        .replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
}

fn html_success_page(account_label: &str) -> String {
    let safe_label = html_escape(account_label);
    format!(
        r#"<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Belvoid Studio — Signed In</title>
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
    <span class="badge">BELVOID STUDIO</span>
    <h1>Signed In Successfully</h1>
    <p>Connected as <strong>{safe_label}</strong>. Your credit wallet is syncing inside Belvoid Studio — you can safely close this browser tab.</p>
  </div>
  <script>setTimeout(function(){{ try {{ window.close(); }} catch (e) {{}} }}, 1100);</script>
</body>
</html>"#
    )
}

fn html_notice_page(title: &str, message: &str, is_error: bool) -> String {
    let safe_title = html_escape(title);
    let safe_message = html_escape(message);
    let border_col = if is_error {
        "rgba(248,113,113,.45)"
    } else {
        "rgba(245,165,36,.45)"
    };
    let badge_col = if is_error { "#f87171" } else { "#f5a524" };
    format!(
        r#"<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Belvoid Studio — {safe_title}</title>
  <style>
    body {{ margin:0; min-height:100vh; display:grid; place-items:center; padding:24px; background:#060911; color:#eef4fc; font-family:Inter,system-ui,sans-serif; }}
    .card {{ max-width:440px; width:100%; padding:28px; border-radius:18px; background:rgba(12,19,34,.94); border:1px solid {border_col}; text-align:center; box-shadow:0 24px 60px rgba(0,0,0,.55); }}
    .badge {{ display:inline-block; padding:4px 10px; border-radius:999px; font-size:11px; font-weight:700; color:{badge_col}; background:rgba(255,255,255,.06); border:1px solid {border_col}; margin-bottom:12px; }}
    h1 {{ margin:0 0 10px; font-size:21px; }}
    p {{ margin:0; font-size:14px; color:#9db2ce; line-height:1.55; }}
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">BELVOID STUDIO</span>
    <h1>{safe_title}</h1>
    <p>{safe_message}</p>
  </div>
</body>
</html>"#
    )
}

fn handle_loopback_auth_connection(
    mut stream: TcpStream,
    expected_state: &str,
) -> Option<Result<DesktopAuthCallbackResult, String>> {
    // Accepted sockets on Windows can inherit non-blocking mode from the listener;
    // switch back to blocking with explicit timeouts so slow browser writes never drop on WouldBlock.
    let _ = stream.set_nonblocking(false);
    let _ = stream.set_read_timeout(Some(Duration::from_secs(4)));
    let _ = stream.set_write_timeout(Some(Duration::from_secs(4)));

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
        if is_json {
            write_http_response(
                &mut stream,
                "403 Forbidden",
                "application/json",
                &cors_origin,
                r#"{"ok":false,"error":"State mismatch"}"#,
            );
        } else {
            let html = html_notice_page(
                "Sign-In Session Expired",
                "This sign-in link has expired or was replaced by a newer request. Return to Belvoid Studio and click Sign In again.",
                true,
            );
            write_http_response(
                &mut stream,
                "403 Forbidden",
                "text/html; charset=utf-8",
                &cors_origin,
                &html,
            );
        }
        return None;
    }

    if let Some(err_msg) = non_empty_opt(incoming.error) {
        if is_json {
            write_http_response(
                &mut stream,
                "200 OK",
                "application/json",
                &cors_origin,
                r#"{"ok":false}"#,
            );
        } else {
            let html = html_notice_page(
                "Sign-In Canceled",
                "Sign-in was canceled. You can close this tab and return to Belvoid Studio.",
                false,
            );
            write_http_response(
                &mut stream,
                "200 OK",
                "text/html; charset=utf-8",
                &cors_origin,
                &html,
            );
        }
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
        if is_json {
            write_http_response(
                &mut stream,
                "400 Bad Request",
                "application/json",
                &cors_origin,
                r#"{"ok":false,"error":"Missing auth token"}"#,
            );
        } else {
            let html = html_notice_page(
                "Missing Auth Token",
                "No Google authentication token was received. Return to Belvoid Studio and click Sign In to retry.",
                true,
            );
            write_http_response(
                &mut stream,
                "400 Bad Request",
                "text/html; charset=utf-8",
                &cors_origin,
                &html,
            );
        }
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

fn bind_loopback_listener_with_retry() -> Result<TcpListener, String> {
    let mut last_err = String::new();
    for attempt in 0..3 {
        match TcpListener::bind("127.0.0.1:0") {
            Ok(listener) => return Ok(listener),
            Err(e) => {
                last_err = e.to_string();
                if attempt < 2 {
                    std::thread::sleep(Duration::from_millis(80));
                }
            }
        }
    }
    Err(format!(
        "Could not bind local sign-in loopback listener on 127.0.0.1 ({last_err}). Check Windows Firewall/antivirus rules or continue in Offline NLE mode."
    ))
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

    let listener = bind_loopback_listener_with_retry()?;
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


// ============================================================================
// Belvoid Studio: `.belvoid` project files, auto-save / crash recovery, relink,
// single-frame PNG grabs, and safe external links (update popup / downloads).
// ============================================================================

const MAX_PROJECT_BYTES: u64 = 64 * 1024 * 1024;

fn atomic_write_text(target: &Path, contents: &str) -> Result<(), String> {
    if let Some(parent) = target.parent() {
        if !parent.as_os_str().is_empty() && !parent.exists() {
            fs::create_dir_all(parent)
                .map_err(|e| format!("Failed to create folder {}: {e}", parent.display()))?;
        }
    }
    let tmp = target.with_extension(format!(
        "{}.tmp",
        target.extension().and_then(|e| e.to_str()).unwrap_or("belvoid")
    ));
    {
        let mut f = fs::File::create(&tmp).map_err(|e| format!("Failed to write {}: {e}", tmp.display()))?;
        f.write_all(contents.as_bytes())
            .map_err(|e| format!("Failed to write {}: {e}", tmp.display()))?;
        let _ = f.sync_all();
    }
    // `fs::rename` replaces an existing file in one step (MoveFileExW REPLACE_EXISTING on Windows),
    // so the old project stays intact until the new one is fully on disk.
    match fs::rename(&tmp, target) {
        Ok(()) => Ok(()),
        Err(first) => {
            // Rare (e.g. target locked by a sync tool): move the old file aside, then retry.
            let aside = target.with_extension("replace-old");
            if target.exists() && fs::rename(target, &aside).is_ok() {
                match fs::rename(&tmp, target) {
                    Ok(()) => {
                        let _ = fs::remove_file(&aside);
                        return Ok(());
                    }
                    Err(e) => {
                        let _ = fs::rename(&aside, target);
                        let _ = fs::remove_file(&tmp);
                        return Err(format!("Failed to finalize {}: {e}", target.display()));
                    }
                }
            }
            let _ = fs::remove_file(&tmp);
            Err(format!("Failed to finalize {}: {first}", target.display()))
        }
    }
}

/// `project.belvoid` -> `project.belvoid.bak` (the previous save, kept as a safety copy).
fn project_backup_path(target: &Path) -> PathBuf {
    let mut name = target.file_name().map(|n| n.to_os_string()).unwrap_or_default();
    name.push(".bak");
    target.with_file_name(name)
}

fn validate_project_json(contents: &str) -> Result<(), String> {
    if contents.len() as u64 > MAX_PROJECT_BYTES {
        return Err("Project is larger than 64 MB; refusing to save.".to_string());
    }
    let parsed: serde_json::Value =
        serde_json::from_str(contents).map_err(|e| format!("Project JSON is invalid: {e}"))?;
    if parsed.get("format").and_then(|v| v.as_str()) != Some("belvoid-project") {
        return Err("Not a Belvoid Studio project (missing format: belvoid-project).".to_string());
    }
    Ok(())
}

/// Save a `.belvoid` project JSON atomically (write temp + rename) to a user-chosen path.
#[tauri::command]
fn save_project_file(path: String, contents: String) -> Result<String, String> {
    let trimmed = path.trim();
    if trimmed.is_empty() {
        return Err("Project path cannot be empty.".to_string());
    }
    validate_project_json(&contents)?;
    let mut target = PathBuf::from(trimmed);
    if target.extension().and_then(|e| e.to_str()).map(|e| e.to_lowercase()) != Some("belvoid".to_string()) {
        target.set_extension("belvoid");
    }
    // Keep the previous good save as `<name>.belvoid.bak` before replacing it.
    if target.is_file() {
        if let Ok(prev) = fs::read_to_string(&target) {
            if validate_project_json(&prev).is_ok() {
                let _ = atomic_write_text(&project_backup_path(&target), &prev);
            }
        }
    }
    atomic_write_text(&target, &contents)?;
    Ok(target.to_string_lossy().to_string())
}

/// Read a `.belvoid` project JSON from disk.
#[tauri::command]
fn read_project_file(path: String) -> Result<String, String> {
    let p = PathBuf::from(path.trim());
    let meta = fs::metadata(&p).map_err(|e| format!("Cannot open project {}: {e}", p.display()))?;
    if meta.len() > MAX_PROJECT_BYTES {
        return Err("Project file is larger than 64 MB.".to_string());
    }
    let contents = fs::read_to_string(&p).map_err(|e| format!("Cannot read project {}: {e}", p.display()))?;
    if let Err(err) = validate_project_json(&contents) {
        let bak = project_backup_path(&p);
        if bak.is_file() {
            return Err(format!(
                "{err} A backup of the previous save is at {} (open that file instead).",
                bak.display()
            ));
        }
        return Err(err);
    }
    Ok(contents)
}

fn autosave_path() -> Result<PathBuf, String> {
    Ok(taxtron_storage_dir("projects")?.join("autosave.belvoid"))
}

/// Write the rolling crash-recovery snapshot (`%LOCALAPPDATA%/TaxtronStudio/projects/autosave.belvoid`).
#[tauri::command]
fn write_autosave(contents: String) -> Result<String, String> {
    validate_project_json(&contents)?;
    let target = autosave_path()?;
    atomic_write_text(&target, &contents)?;
    Ok(target.to_string_lossy().to_string())
}

/// Read the crash-recovery snapshot, if one exists.
#[tauri::command]
fn read_autosave() -> Result<Option<serde_json::Value>, String> {
    let target = autosave_path()?;
    if !target.is_file() {
        return Ok(None);
    }
    let contents = fs::read_to_string(&target).map_err(|e| format!("Cannot read auto-save: {e}"))?;
    if validate_project_json(&contents).is_err() {
        return Ok(None);
    }
    let modified_ms = fs::metadata(&target)
        .and_then(|m| m.modified())
        .ok()
        .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
        .map(|d| d.as_millis() as u64)
        .unwrap_or(0);
    Ok(Some(serde_json::json!({
        "contents": contents,
        "modifiedMs": modified_ms,
        "path": target.to_string_lossy()
    })))
}

/// Delete the crash-recovery snapshot (after a clean save or an explicit discard).
#[tauri::command]
fn clear_autosave() -> Result<bool, String> {
    let target = autosave_path()?;
    if target.is_file() {
        fs::remove_file(&target).map_err(|e| format!("Cannot remove auto-save: {e}"))?;
        return Ok(true);
    }
    Ok(false)
}

/// Report which media paths still exist on disk (missing-media relink dialog).
#[tauri::command]
fn check_paths_exist(paths: Vec<String>) -> Vec<bool> {
    paths
        .iter()
        .map(|p| {
            let t = p.trim();
            !t.is_empty() && Path::new(t).is_file()
        })
        .collect()
}

fn is_safe_external_url(url: &str) -> bool {
    let u = url.trim();
    if !u.starts_with("https://") || u.len() > 2048 || u.chars().any(|c| c.is_whitespace() || c.is_control()) {
        return false;
    }
    let host = u["https://".len()..]
        .split(['/', '?', '#'])
        .next()
        .unwrap_or("")
        .to_lowercase();
    let allowed = [
        "belvoid.com",
        "taxtron.in",
        "github.com",
        "objects.githubusercontent.com",
        "firebasestorage.googleapis.com",
    ];
    allowed
        .iter()
        .any(|d| host == *d || host.ends_with(&format!(".{d}")))
}

/// Open an allow-listed https link (belvoid.com, taxtron.in, GitHub releases, cloud-render downloads) in the system browser.
#[tauri::command]
fn open_external_url(app: AppHandle, url: String) -> Result<(), String> {
    if !is_safe_external_url(&url) {
        return Err("Only https links on belvoid.com, taxtron.in, github.com or Firebase Storage can be opened.".to_string());
    }
    app.opener()
        .open_url(url.trim().to_string(), None::<String>)
        .map_err(|e| format!("Failed to open link: {e}"))
}

/// Grab one full-resolution frame of the rendered timeline (captions, grade, overlays) as PNG.
#[tauri::command]
async fn export_frame_png(
    app: AppHandle,
    edl_json: String,
    at_sec: f64,
    output_path: String,
) -> Result<String, String> {
    let out = output_path.trim().to_string();
    if out.is_empty() {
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
        return Err("Add at least one video clip before grabbing a frame.".to_string());
    }
    let mut audio_clips: Vec<AudioClipItem> = Vec::new();

    let mut input_paths: Vec<String> = Vec::new();
    let mut input_index_map: HashMap<String, usize> = HashMap::new();
    let mut probe_map: HashMap<String, MediaProbe> = HashMap::new();
    for vc in &video_clips {
        let p = vc.source_path.trim().to_string();
        if !Path::new(&p).exists() {
            return Err(format!("Video clip source file missing on disk: {p}"));
        }
        if !input_index_map.contains_key(&p) {
            input_index_map.insert(p.clone(), input_paths.len());
            input_paths.push(p.clone());
            let mut probe = probe_media_via_ffmpeg(&app, &p).await;
            probe.has_audio = false; // video-only graph for frame grabs
            probe_map.insert(p, probe);
        }
    }

    let out_w = (edl.width.clamp(320, 3840) / 2) * 2;
    let out_h = (edl.height.clamp(320, 3840) / 2) * 2;
    let fps = edl.fps.clamp(24, 60);

    let mut _guard: Option<TempFileGuard> = None;
    let mut ass_file: Option<PathBuf> = None;
    let needs_ass = (edl.burn_captions && !edl.captions.is_empty())
        || edl.motion_graphics.iter().any(|m| m.kind != "progress" && m.end_sec > m.start_sec);
    if needs_ass {
        let dir = taxtron_storage_dir("renders")?;
        let f = dir.join(format!("frame_{}.ass", fnv1a_hex(&format!("{out}|{at_sec}"))));
        let mut ass_edl = edl.clone();
        if !edl.burn_captions {
            ass_edl.captions.clear();
        }
        fs::write(&f, build_ass_subtitles(&ass_edl, out_w, out_h))
            .map_err(|e| format!("Failed to write caption file: {e}"))?;
        _guard = Some(TempFileGuard::new(f.clone()));
        ass_file = Some(f);
    }

    let graph = build_timeline_graph(
        &edl,
        video_clips,
        &mut audio_clips,
        &input_index_map,
        &probe_map,
        out_w,
        out_h,
        fps,
        ass_file.as_deref(),
    )?;
    let at = at_sec.clamp(0.0, (graph.total_duration_sec - 0.02).max(0.0));

    let mut args = vec!["-y".to_string(), "-hide_banner".to_string(), "-nostats".to_string()];
    for path in &input_paths {
        args.push("-i".to_string());
        args.push(path.clone());
    }
    args.extend([
        "-filter_complex".to_string(),
        graph.filter_parts.join(";"),
        "-map".to_string(),
        "[vout]".to_string(),
        "-ss".to_string(),
        format!("{at:.3}"),
        "-frames:v".to_string(),
        "1".to_string(),
        "-update".to_string(),
        "1".to_string(),
        out.clone(),
    ]);
    let (code, _, stderr) = run_ffmpeg_output(&app, &args).await?;
    if code != Some(0) || !Path::new(&out).is_file() {
        let tail: Vec<&str> = stderr.lines().rev().take(6).collect();
        return Err(format!("Frame export failed: {}", tail.into_iter().rev().collect::<Vec<_>>().join(" | ")));
    }
    Ok(out)
}


#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SilenceRange {
    pub start_sec: f64,
    pub end_sec: f64,
}

/// Parse FFmpeg `silencedetect` stderr into closed silence ranges (source seconds).
fn parse_silencedetect(stderr: &str, media_end: f64) -> Vec<SilenceRange> {
    let mut out = Vec::new();
    let mut open: Option<f64> = None;
    for line in stderr.lines() {
        if let Some(pos) = line.find("silence_start:") {
            let v = line[pos + "silence_start:".len()..].trim().split_whitespace().next().unwrap_or("");
            if let Ok(t) = v.parse::<f64>() {
                open = Some(t.max(0.0));
            }
        } else if let Some(pos) = line.find("silence_end:") {
            let v = line[pos + "silence_end:".len()..].trim().split_whitespace().next().unwrap_or("");
            if let (Ok(t), Some(st)) = (v.trim_end_matches('|').trim().parse::<f64>(), open.take()) {
                if t > st {
                    out.push(SilenceRange { start_sec: st, end_sec: t });
                }
            }
        }
    }
    if let Some(st) = open {
        if media_end > st {
            out.push(SilenceRange { start_sec: st, end_sec: media_end });
        }
    }
    out
}

/// One-click dead-air detection: run FFmpeg `silencedetect` (RMS-style level threshold in dB)
/// over `[start_sec, end_sec]` of a local media file and return silent ranges in source seconds.
#[tauri::command]
async fn detect_silence(
    app: AppHandle,
    input_path: String,
    threshold_db: f64,
    min_silence_sec: f64,
    start_sec: Option<f64>,
    end_sec: Option<f64>,
) -> Result<Vec<SilenceRange>, String> {
    let path = input_path.trim().to_string();
    if !Path::new(&path).is_file() {
        return Err(format!("Media file not found: {path}"));
    }
    let thr = threshold_db.clamp(-80.0, -10.0);
    let min_d = min_silence_sec.clamp(0.05, 10.0);
    let s0 = start_sec.unwrap_or(0.0).max(0.0);
    let mut args = vec!["-hide_banner".to_string(), "-nostats".to_string()];
    if s0 > 0.0 {
        args.extend(["-ss".to_string(), format!("{s0:.3}")]);
    }
    args.extend(["-i".to_string(), path.clone()]);
    let mut seg_len = None;
    if let Some(e) = end_sec {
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
    let (code, _, stderr) = run_ffmpeg_output(&app, &args).await?;
    if code != Some(0) && !stderr.contains("silence_") {
        return Err("Silence detection failed (does this file have an audio stream?).".to_string());
    }
    let media_end = seg_len.unwrap_or_else(|| {
        stderr
            .lines()
            .find_map(|l| l.trim().strip_prefix("Duration:").and_then(|r| r.split(',').next()).and_then(parse_hms_to_seconds))
            .map(|d| (d - s0).max(0.0))
            .unwrap_or(0.0)
    });
    Ok(parse_silencedetect(&stderr, media_end)
        .into_iter()
        .map(|r| SilenceRange {
            start_sec: r.start_sec + s0,
            end_sec: r.end_sec + s0,
        })
        .collect())
}

fn text_ext_allowed(path: &Path, allowed: &[&str]) -> bool {
    path.extension()
        .and_then(|e| e.to_str())
        .map(|e| allowed.contains(&e.to_lowercase().as_str()))
        .unwrap_or(false)
}

/// Save a text export (subtitles `.srt` / `.vtt`, `.txt`, `.json`) chosen via the save dialog.
#[tauri::command]
fn save_text_export(path: String, contents: String) -> Result<String, String> {
    let target = PathBuf::from(path.trim());
    if !text_ext_allowed(&target, &["srt", "vtt", "txt", "json"]) {
        return Err("Only .srt, .vtt, .txt or .json exports are allowed.".to_string());
    }
    if contents.len() > 16 * 1024 * 1024 {
        return Err("Export is too large.".to_string());
    }
    atomic_write_text(&target, &contents)?;
    Ok(target.to_string_lossy().to_string())
}

/// Read a subtitle / text import (`.srt`, `.vtt`, `.txt`) up to 8 MB.
#[tauri::command]
fn read_text_import(path: String) -> Result<String, String> {
    let p = PathBuf::from(path.trim());
    if !text_ext_allowed(&p, &["srt", "vtt", "txt"]) {
        return Err("Only .srt, .vtt or .txt files can be imported.".to_string());
    }
    let meta = fs::metadata(&p).map_err(|e| format!("Cannot open {}: {e}", p.display()))?;
    if meta.len() > 8 * 1024 * 1024 {
        return Err("Subtitle file is larger than 8 MB.".to_string());
    }
    let bytes = fs::read(&p).map_err(|e| format!("Cannot read {}: {e}", p.display()))?;
    Ok(String::from_utf8_lossy(&bytes).trim_start_matches('\u{feff}').to_string())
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
    let assets_dir = taxtron_storage_dir("assets")
        .map(|p| p.to_string_lossy().to_string())
        .unwrap_or_default();
    let supported_encoders = detect_supported_encoders(&app, state.inner()).await;
    let encoder = detect_hw_h264_encoder(&app, &state).await;
    let hevc_supported = supported_encoders.iter().any(|e| e == "hevc_nvenc");

    Ok(serde_json::json!({
        "app": "Belvoid Studio",
        "engine": "Taxtron Engine",
        "version": env!("CARGO_PKG_VERSION"),
        "sidecar": "binaries/ffmpeg",
        "proxyDir": proxy_dir,
        "assetsDir": assets_dir,
        "encoder": encoder,
        "supportedEncoders": supported_encoders,
        "hevcSupported": hevc_supported,
        "platform": std::env::consts::OS,
        "arch": std::env::consts::ARCH,
        "capabilities": ["dialog", "fs", "opener", "browser-google-auth", "ffmpeg-sidecar", "local-zero-credit-render", "editor-packs", "cached-assets", "belvoid-projects", "autosave", "frame-png", "keyframes", "transitions"]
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
            extract_audio_chunk,
            render_timeline_edl,
            create_sample_project_clip,
            save_temp_audio_asset,
            save_cached_asset,
            load_local_editor_pack,
            reveal_in_explorer,
            start_desktop_google_auth,
            cancel_desktop_google_auth,
            save_project_file,
            read_project_file,
            write_autosave,
            read_autosave,
            clear_autosave,
            check_paths_exist,
            open_external_url,
            export_frame_png,
            detect_silence,
            save_text_export,
            read_text_import
        ])
        .run(tauri::generate_context!())
        .expect("error while running Belvoid Studio desktop");
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::thread;

    #[test]
    fn test_escape_ffmpeg_filter_path_handles_spaces_quotes_brackets_and_unicode() {
        let p = Path::new(r"C:\Users\O'Brien [Work]\सैंपल\cap's [1].ass");
        let escaped = escape_ffmpeg_filter_path(p);
        assert!(escaped.contains(r"C\\:/Users/O\\\'Brien\ \[Work\]/सैंपल/cap\\\'s\ \[1\].ass"));
    }

    #[test]
    fn test_hex_to_ass_color_handles_valid_and_malformed_inputs() {
        assert_eq!(hex_to_ass_color("#38d6c4", "FFFFFF"), "&H00C4D638");
        assert_eq!(hex_to_ass_color("bad", "0B1426"), "&H0026140B");
        assert_eq!(hex_to_ass_color("short", "xx"), "&H00FFFFFF");
    }

    #[test]
    fn test_build_atempo_chain_handles_range() {
        assert_eq!(build_atempo_chain(1.0), "");
        assert_eq!(build_atempo_chain(4.0), "atempo=2.0,atempo=2.0000");
        assert_eq!(build_atempo_chain(0.25), "atempo=0.5,atempo=0.5000");
    }

    #[test]
    fn test_base64_roundtrip() {
        let raw = b"Taxtron Studio PC WAV header test 123!";
        let encoded = base64_encode(raw);
        let decoded = base64_decode(&encoded).expect("decode should succeed");
        assert_eq!(decoded, raw);
    }

    #[test]
    fn test_loopback_auth_handles_valid_and_state_mismatch() {
        let listener = TcpListener::bind("127.0.0.1:0").expect("bind loopback");
        let port = listener.local_addr().unwrap().port();
        listener.set_nonblocking(true).unwrap();

        let expected = "state_nonce_12345678";
        let client_handle = thread::spawn(move || {
            // 1. State mismatch should receive 403
            let mut s1 = TcpStream::connect(("127.0.0.1", port)).unwrap();
            let bad_body = r#"{"state":"wrong_state","idToken":"tok123"}"#;
            let req1 = format!(
                "POST /callback HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\nContent-Type: application/json\r\nContent-Length: {}\r\n\r\n{bad_body}",
                bad_body.len()
            );
            s1.write_all(req1.as_bytes()).unwrap();
            let mut resp1 = String::new();
            s1.read_to_string(&mut resp1).unwrap();
            assert!(resp1.starts_with("HTTP/1.1 403 Forbidden"));

            // 2. Valid JSON callback should receive 200
            let mut s2 = TcpStream::connect(("127.0.0.1", port)).unwrap();
            let ok_body = r#"{"state":"state_nonce_12345678","idToken":"id_ok","email":"test@taxtron.in"}"#;
            let req2 = format!(
                "POST /callback HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\nContent-Type: application/json\r\nContent-Length: {}\r\n\r\n{ok_body}",
                ok_body.len()
            );
            s2.write_all(req2.as_bytes()).unwrap();
            let mut resp2 = String::new();
            s2.read_to_string(&mut resp2).unwrap();
            assert!(resp2.starts_with("HTTP/1.1 200 OK"));
        });

        let mut accepted = 0;
        let mut final_res = None;
        let deadline = Instant::now() + Duration::from_secs(5);
        while Instant::now() < deadline && final_res.is_none() {
            match listener.accept() {
                Ok((stream, _)) => {
                    accepted += 1;
                    if let Some(res) = handle_loopback_auth_connection(stream, expected) {
                        final_res = Some(res);
                    }
                }
                Err(ref e) if e.kind() == std::io::ErrorKind::WouldBlock => {
                    thread::sleep(Duration::from_millis(10));
                }
                Err(e) => panic!("accept failed: {e}"),
            }
        }

        client_handle.join().unwrap();
        assert_eq!(accepted, 2);
        let parsed = final_res.expect("expected auth result").expect("expected Ok");
        assert_eq!(parsed.id_token.as_deref(), Some("id_ok"));
        assert_eq!(parsed.email.as_deref(), Some("test@taxtron.in"));
    }

    #[test]
    fn test_load_local_editor_pack_folder_and_missing_error() {
        let missing = load_local_editor_pack("Z:\\non_existent_taxtron_pack_dir_999".to_string());
        assert!(missing.is_err());

        let tmp = std::env::temp_dir().join(format!("taxtron_pack_test_{}", std::process::id()));
        let _ = fs::remove_dir_all(&tmp);
        fs::create_dir_all(&tmp).unwrap();
        fs::write(tmp.join("style.json"), r#"{"name":"Test Pack","aspectRatio":"9:16"}"#).unwrap();
        fs::write(tmp.join("prompt.md"), "Keep cuts snappy.").unwrap();

        let loaded = load_local_editor_pack(tmp.to_string_lossy().to_string()).expect("should load folder pack");
        assert_eq!(loaded.manifest_file_name, "style.json");
        assert!(loaded.manifest_json.contains("Test Pack"));
        assert_eq!(loaded.prompt_md.as_deref(), Some("Keep cuts snappy."));

        let _ = fs::remove_dir_all(&tmp);
    }

    #[test]
    fn test_save_cached_asset_atomic_and_reuses_cache() {
        let payload = vec![b'A'; 128];
        let b64 = base64_encode(&payload);
        let key = format!("unit_test_asset_{}", std::process::id());
        let first = save_cached_asset("whoosh.wav".to_string(), b64.clone(), Some(key.clone()))
            .expect("first cache save should succeed");
        assert!(!first.cached);
        assert_eq!(first.size_bytes, 128);
        assert!(Path::new(&first.local_path).is_file());

        let second = save_cached_asset("whoosh.wav".to_string(), b64, Some(key))
            .expect("second save should reuse cache");
        assert!(second.cached);
        assert_eq!(first.local_path, second.local_path);

        let _ = fs::remove_file(&first.local_path);
    }

    #[test]
    fn test_kf_expr_and_ease_values() {
        let keys = vec![
            Keyframe { t: 0.0, v: 1.0, ease: "linear".into() },
            Keyframe { t: 2.0, v: 2.0, ease: "easeOut".into() },
            Keyframe { t: 3.0, v: 1.5, ease: String::new() },
        ];
        let e = kf_expr(&keys, 1.0, "t", 0.5, 1.0);
        assert!(e.starts_with("if(lt((t-0.5000),0.0000)"));
        assert!(e.contains("pow"));
        assert_eq!(kf_expr(&[], 0.7, "t", 0.0, 2.0), "1.40000");
        assert!((ease_value("spring", 1.0) - 1.0).abs() < 0.01);
        assert!((ease_value("easeIn", 0.5) - 0.125).abs() < 1e-9);
        assert_eq!(xfade_name("whip"), Some("smoothleft"));
        assert_eq!(xfade_name("cut"), None);
    }

    #[test]
    fn test_safe_external_url_allowlist() {
        assert!(is_safe_external_url("https://belvoid.com/desktop/"));
        assert!(is_safe_external_url("https://github.com/gamershu023-png/taxtron-api/releases/latest"));
        assert!(!is_safe_external_url("http://belvoid.com/"));
        assert!(!is_safe_external_url("https://evil.com/belvoid.com"));
        assert!(!is_safe_external_url("https://belvoid.com.evil.com/"));
        assert!(!is_safe_external_url("file:///C:/Windows"));
        assert!(is_safe_external_url("https://firebasestorage.googleapis.com/v0/b/x/o/y?alt=media"));
        assert!(!is_safe_external_url("https://evil.googleapis.com/"));
    }

    #[test]
    fn test_project_file_roundtrip_and_validation() {
        let dir = std::env::temp_dir().join(format!("belvoid_proj_test_{}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        let path = dir.join("My Cut");
        let bad = save_project_file(path.to_string_lossy().to_string(), "{\"x\":1}".into());
        assert!(bad.is_err());
        let good = r#"{"format":"belvoid-project","version":1,"edl":{}}"#;
        let saved = save_project_file(path.to_string_lossy().to_string(), good.into()).unwrap();
        assert!(saved.ends_with(".belvoid"));
        assert_eq!(read_project_file(saved.clone()).unwrap(), good);
        let exists = check_paths_exist(vec![saved.clone(), dir.join("nope.mp4").to_string_lossy().to_string()]);
        assert_eq!(exists, vec![true, false]);
        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn test_ass_kinetic_presets_and_motion_graphics() {
        let json = r##"{
          "captions":[{"startSec":0.5,"endSec":2.0,"text":"hello big world","words":[]}],
          "captionStyle":{"preset":"pop","bgPill":true},
          "motionGraphics":[
            {"type":"intro","text":"Belvoid","subtext":"Studio","startSec":0,"endSec":1.5},
            {"type":"callout","text":"Subscribe","startSec":1,"endSec":2,"position":"top-right"},
            {"type":"lowerthird","text":"Raghav","subtext":"Creator","startSec":2,"endSec":3},
            {"type":"progress","startSec":0,"endSec":3}
          ]
        }"##;
        let edl: TimelineEdl = serde_json::from_str(json).unwrap();
        let ass = build_ass_subtitles(&edl, 1080, 1920);
        assert_eq!(ass.matches("Style: Default").count(), 1);
        // pop preset: one event per word
        assert_eq!(ass.matches(",Default,,").count(), 3);
        assert!(ass.contains("\\fscx118"));
        assert!(ass.contains("MGTitle"));
        assert!(ass.contains("\\move("));
        assert!(ass.contains("\\an9"));
    }

    /// Template graphics from the shared template library (2.2.0): list cards, counters,
    /// end cards and the "top" position all reach the .ass layer; libass accepts the file.
    #[test]
    fn test_ass_template_graphics() {
        let json = r##"{
          "captions":[],
          "colorGrade":"clean_studio",
          "motionGraphics":[
            {"type":"list","text":"Quick recap","subtext":"Save & share","bullets":["Cut the pauses","Hook in {2} seconds",""],"startSec":0,"endSec":2,"accent":"#F5A524"},
            {"type":"counter","text":"NOW ONLY","prefix":"₹","toValue":149999,"startSec":1,"endSec":3},
            {"type":"counter","text":"Rating","toValue":4.5,"suffix":" / 5","startSec":0.2,"endSec":2.2},
            {"type":"endcard","text":"Follow for more","subtext":"@yourname","startSec":2,"endSec":4},
            {"type":"callout","text":"TIP 1","subtext":"Cut the pauses","startSec":0.5,"endSec":1.5,"position":"top"}
          ]
        }"##;
        let edl: TimelineEdl = serde_json::from_str(json).unwrap();
        let ass = build_ass_subtitles(&edl, 1080, 1920);
        assert!(ass.contains("•  Cut the pauses"));
        assert!(ass.contains("Hook in \\{2\\} seconds"), "braces escaped");
        assert_eq!(ass.matches("•  ").count(), 2, "empty bullets dropped");
        assert!(ass.contains("₹1,49,999"), "Indian grouping for rupees");
        assert!(ass.contains("4.5 / 5"));
        assert!(ass.matches("NOW ONLY").count() >= 10, "counter steps");
        assert!(ass.contains("\\p1}m 0 0 l 1080 0 1080 1920 0 1920"), "end card dim layer");
        assert!(ass.contains("\\an8\\pos(540,230)"), "top position is top-centre");
        assert!(ass.contains("TIP 1\\N{\\fs39\\b0\\c&H00FFFFFF}Cut the pauses"), "badge subtitle readable on its box");
        assert!(build_color_filter("clean_studio", &ColorAdjust::default()).is_some());
        assert_eq!(format_counter_value(1234567.0, 0.0, 1234567.0, false), "1,234,567");
        assert_eq!(format_counter_value(1234567.0, 0.0, 1234567.0, true), "12,34,567");
        assert_eq!(format_counter_value(999.0, 0.0, 999.0, true), "999");
        assert_eq!(format_counter_value(-5000.0, 0.0, -5000.0, false), "-5,000");

        use std::process::Command;
        if Command::new("ffmpeg").arg("-version").output().is_err() {
            eprintln!("ffmpeg not found; skipping libass check");
            return;
        }
        let dir = std::env::temp_dir().join(format!("belvoid_tpl_ass_{}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).unwrap();
        let ass_path = dir.join("t.ass");
        fs::write(&ass_path, &ass).unwrap();
        let out = dir.join("f.png");
        let vf = format!("ass=filename={}", escape_ffmpeg_filter_path(&ass_path));
        let st = Command::new("ffmpeg")
            .args(["-y", "-hide_banner", "-f", "lavfi", "-i", "color=c=gray:s=540x960:d=4:r=10", "-vf"])
            .arg(vf.replace("\\\\:", "\\:"))
            .args(["-ss", "2.5", "-frames:v", "1"])
            .arg(&out)
            .output()
            .unwrap();
        assert!(st.status.success(), "{}", String::from_utf8_lossy(&st.stderr));
        assert!(out.exists());
        let _ = fs::remove_dir_all(&dir);
    }

    /// End-to-end: build real filter graphs (transitions, keyframes, crop, fades, overlays,
    /// motion graphics, audio chain, kinetic captions) and run them through FFmpeg.
    /// Skipped automatically when no `ffmpeg` binary is on PATH (e.g. Windows CI builds).
    #[test]
    fn test_timeline_graph_renders_with_real_ffmpeg() {
        use std::process::Command;
        if Command::new("ffmpeg").arg("-version").output().is_err() {
            eprintln!("ffmpeg not found; skipping render integration test");
            return;
        }
        let dir = std::env::temp_dir().join(format!("belvoid_graph_test_{}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).unwrap();
        let vid = dir.join("src.mp4");
        let img = dir.join("logo.png");
        let wav = dir.join("music.wav");
        let ok = |args: &[&str]| {
            let st = Command::new("ffmpeg").args(args).output().unwrap();
            assert!(st.status.success(), "{}", String::from_utf8_lossy(&st.stderr));
        };
        ok(&["-y", "-hide_banner", "-f", "lavfi", "-i", "testsrc2=s=640x360:d=6:r=30", "-f", "lavfi", "-i", "sine=f=440:d=6", "-shortest", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", vid.to_str().unwrap()]);
        ok(&["-y", "-hide_banner", "-f", "lavfi", "-i", "color=c=red:s=200x200:d=1", "-frames:v", "1", img.to_str().unwrap()]);
        ok(&["-y", "-hide_banner", "-f", "lavfi", "-i", "sine=f=220:d=6", wav.to_str().unwrap()]);

        let v = vid.to_string_lossy().replace('\\', "\\\\");
        let i = img.to_string_lossy().replace('\\', "\\\\");
        let a = wav.to_string_lossy().replace('\\', "\\\\");
        for trans in ["dissolve", "dip", "whip", "slide", "zoom"] {
            let json = format!(r##"{{
              "width":360,"height":640,"fps":30,"refWidth":1080,"videoBitrateKbps":2500,
              "colorGrade":"cinema_teal",
              "colorAdjust":{{"brightness":0.02,"contrast":1.1,"saturation":1.1,"exposure":0.3,"temperature":0.4,"tint":-0.2,"vignette":0.5,"sharpen":0.4}},
              "noiseGate":true,"deHum":true,"humFreq":60,
              "captions":[{{"startSec":0.2,"endSec":1.8,"text":"kinetic caption test","words":[]}}],
              "captionStyle":{{"preset":"typewriter","bgPill":true}},
              "motionGraphics":[{{"type":"progress","startSec":0,"endSec":3.5,"accent":"#38d6c4"}},{{"type":"intro","text":"Hi","startSec":0,"endSec":1}}],
              "videoClips":[
                {{"sourcePath":"{v}","track":"V1","startSec":0.5,"endSec":2.5,"timelineStartSec":0,"speed":1,"fadeInSec":0.3}},
                {{"sourcePath":"{v}","track":"V1","startSec":3,"endSec":4.5,"timelineStartSec":2,"speed":1.5,"preservePitch":false,
                  "transition":"{trans}","transitionDur":0.6,"rotation":5,"cropL":0.1,"fadeOutSec":0.3,
                  "keyframes":{{"scale":[{{"t":0,"v":1,"ease":"spring"}},{{"t":0.8,"v":1.3}}],"posX":[{{"t":0,"v":0,"ease":"easeOut"}},{{"t":0.8,"v":120}}],"opacity":[{{"t":0,"v":0.4}},{{"t":0.5,"v":1}}]}}}},
                {{"sourcePath":"{i}","track":"V2","startSec":0,"endSec":1.5,"timelineStartSec":0.5,"scale":0.3,"posY":-200,"fadeInSec":0.2,
                  "keyframes":{{"rotation":[{{"t":0,"v":0}},{{"t":1.5,"v":90}}],"cropT":[{{"t":0,"v":0}},{{"t":1,"v":0.3}}]}}}}
              ],
              "audioClips":[{{"sourcePath":"{a}","track":"A3","role":"music","startSec":0,"endSec":3,"timelineStartSec":0,"gainDb":-8,"fadeInSec":0.5,"fadeOutSec":0.5}}]
            }}"##);
            let edl: TimelineEdl = serde_json::from_str(&json).expect("edl parses");
            let mut input_paths: Vec<String> = Vec::new();
            let mut idx_map = HashMap::new();
            let mut probes = HashMap::new();
            for (p, has_audio, dur) in [(&v, true, 6.0), (&i, false, 0.04), (&a, true, 6.0)] {
                let real = p.replace("\\\\", "\\");
                idx_map.insert(real.clone(), input_paths.len());
                input_paths.push(real.clone());
                probes.insert(real, MediaProbe { duration_sec: dur, width: 640, height: 360, has_audio, has_video: true });
            }
            let ass_file = dir.join(format!("caps_{trans}.ass"));
            fs::write(&ass_file, build_ass_subtitles(&edl, 360, 640)).unwrap();
            let mut audio = edl.audio_clips.clone();
            let graph = build_timeline_graph(&edl, edl.video_clips.clone(), &mut audio, &idx_map, &probes, 360, 640, 30, Some(&ass_file)).expect("graph builds");
            assert!((graph.total_duration_sec - 3.0).abs() < 0.01, "timeline duration preserved with handles");
            assert!(graph.used_sidechain_ducking && graph.used_loudnorm);
            let out = dir.join(format!("out_{trans}.mp4"));
            let mut args: Vec<String> = vec!["-y".into(), "-hide_banner".into(), "-loglevel".into(), "error".into()];
            for p in &input_paths {
                args.push("-i".into());
                args.push(p.clone());
            }
            args.extend(["-filter_complex".into(), graph.filter_parts.join(";"), "-map".into(), "[vout]".into(), "-map".into(), "[aout]".into()]);
            args.extend(encoder_args_for_deliver_bitrate("libx264", edl.video_bitrate_kbps));
            args.extend(["-c:a".into(), "aac".into(), out.to_string_lossy().to_string()]);
            let res = Command::new("ffmpeg").args(&args).output().unwrap();
            assert!(res.status.success(), "transition {trans} failed: {}\nGRAPH: {}", String::from_utf8_lossy(&res.stderr), graph.filter_parts.join(";\n"));
            let probe = Command::new("ffmpeg").args(["-hide_banner", "-i", out.to_str().unwrap()]).output().unwrap();
            let info = String::from_utf8_lossy(&probe.stderr).to_string();
            let dur_line = info.lines().find(|l| l.trim().starts_with("Duration:")).unwrap_or("");
            let dur = parse_hms_to_seconds(dur_line.trim().trim_start_matches("Duration:").split(',').next().unwrap_or("")).unwrap_or(0.0);
            assert!((dur - 3.0).abs() < 0.25, "output duration {dur} for {trans}");
        }
        if std::env::var("BELVOID_KEEP_TEST_OUT").is_err() {
            let _ = fs::remove_dir_all(&dir);
        }
    }

    #[test]
    fn test_reframe_pan_reveals_side_of_wide_shot_with_real_ffmpeg() {
        use std::process::Command;
        if Command::new("ffmpeg").arg("-version").output().is_err() {
            eprintln!("ffmpeg not found; skipping reframe integration test");
            return;
        }
        let dir = std::env::temp_dir().join(format!("belvoid_reframe_test_{}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).unwrap();
        let vid = dir.join("wide.mp4");
        // 16:9 shot: red on the left half, blue on the right half.
        let st = Command::new("ffmpeg")
            .args(["-y", "-hide_banner", "-f", "lavfi", "-i", "color=c=red:s=320x360:d=3:r=30", "-f", "lavfi", "-i", "color=c=blue:s=320x360:d=3:r=30", "-filter_complex", "[0:v][1:v]hstack=inputs=2[v]", "-map", "[v]", "-c:v", "libx264", "-pix_fmt", "yuv420p", vid.to_str().unwrap()])
            .output()
            .unwrap();
        assert!(st.status.success(), "{}", String::from_utf8_lossy(&st.stderr));
        let v = vid.to_string_lossy().replace('\\', "\\\\");
        // Clip 1 pans to the right side (posX < 0), clip 2 eases from the left side to the right.
        let json = format!(r##"{{
          "width":360,"height":640,"fps":30,"refWidth":1080,
          "videoClips":[
            {{"sourcePath":"{v}","track":"V1","startSec":0,"endSec":1,"timelineStartSec":0,"posX":-1000}},
            {{"sourcePath":"{v}","track":"V1","startSec":1,"endSec":3,"timelineStartSec":1,"keyframes":{{"posX":[{{"t":0,"v":1000}},{{"t":0.5,"v":1000,"ease":"easeOut"}},{{"t":1.2,"v":-1000}}]}}}}
          ],
          "audioClips":[]
        }}"##);
        let edl: TimelineEdl = serde_json::from_str(&json).expect("edl parses");
        assert!(clip_pans(&edl.video_clips[0]) && clip_needs_composite(&edl.video_clips[0]));
        let real = v.replace("\\\\", "\\");
        let mut idx_map = HashMap::new();
        idx_map.insert(real.clone(), 0usize);
        let mut probes = HashMap::new();
        probes.insert(real.clone(), MediaProbe { duration_sec: 3.0, width: 640, height: 360, has_audio: false, has_video: true });
        let mut audio = edl.audio_clips.clone();
        let graph = build_timeline_graph(&edl, edl.video_clips.clone(), &mut audio, &idx_map, &probes, 360, 640, 30, None).expect("graph builds");
        let joined = graph.filter_parts.join(";");
        let out = dir.join("out.mp4");
        let mut args: Vec<String> = vec!["-y".into(), "-hide_banner".into(), "-loglevel".into(), "error".into(), "-i".into(), real.clone()];
        args.extend(["-filter_complex".into(), joined.clone(), "-map".into(), "[vout]".into()]);
        args.extend(encoder_args_for_deliver_bitrate("libx264", 0));
        args.push(out.to_string_lossy().to_string());
        let res = Command::new("ffmpeg").args(&args).output().unwrap();
        assert!(res.status.success(), "render failed: {}\nGRAPH: {}", String::from_utf8_lossy(&res.stderr), graph.filter_parts.join(";\n"));
        let px = |t: f64| -> (u8, u8, u8) {
            let o = Command::new("ffmpeg")
                .args(["-hide_banner", "-loglevel", "error", "-ss", &format!("{t:.2}"), "-i", out.to_str().unwrap(), "-frames:v", "1", "-vf", "crop=2:2:179:319", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"])
                .output()
                .unwrap();
            assert!(o.stdout.len() >= 3, "pixel grab failed: {}", String::from_utf8_lossy(&o.stderr));
            (o.stdout[0], o.stdout[1], o.stdout[2])
        };
        let right = px(0.5);
        assert!(right.2 > 150 && right.0 < 80, "posX<0 should show the right (blue) side, got {right:?}");
        let left = px(1.3);
        assert!(left.0 > 150 && left.2 < 80, "posX>0 should show the left (red) side, got {left:?}");
        let moved = px(2.7);
        assert!(moved.2 > 150 && moved.0 < 80, "keyframes should pan back to blue, got {moved:?}");
        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn test_fit_blur_flip_freeze_render_with_real_ffmpeg() {
        use std::process::Command;
        if Command::new("ffmpeg").arg("-version").output().is_err() {
            eprintln!("ffmpeg not found; skipping render integration test");
            return;
        }
        let dir = std::env::temp_dir().join(format!("belvoid_fit_test_{}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).unwrap();
        let vid = dir.join("src.mp4");
        let st = Command::new("ffmpeg")
            .args(["-y", "-hide_banner", "-f", "lavfi", "-i", "testsrc2=s=640x360:d=6:r=30", "-f", "lavfi", "-i", "sine=f=440:d=6", "-shortest", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", vid.to_str().unwrap()])
            .output()
            .unwrap();
        assert!(st.status.success());
        let v = vid.to_string_lossy().replace('\\', "\\\\");
        let json = format!(r##"{{
          "width":360,"height":640,"fps":30,"refWidth":1080,
          "videoClips":[
            {{"sourcePath":"{v}","track":"V1","startSec":0,"endSec":1,"timelineStartSec":0,"fitMode":"fit","flipH":true}},
            {{"sourcePath":"{v}","track":"V1","startSec":2,"endSec":3.5,"timelineStartSec":1,"freeze":true,"fitMode":"blur"}},
            {{"sourcePath":"{v}","track":"V1","startSec":4,"endSec":5,"timelineStartSec":2.5,"fitMode":"blur","transition":"dissolve","transitionDur":0.4}},
            {{"sourcePath":"{v}","track":"V2","startSec":1,"endSec":2,"timelineStartSec":0.5,"scale":0.3,"flipV":true,"freeze":true}}
          ],
          "audioClips":[]
        }}"##);
        let edl: TimelineEdl = serde_json::from_str(&json).expect("edl parses");
        assert!(edl.video_clips[0].flip_h && edl.video_clips[1].freeze && edl.video_clips[3].flip_v);
        let real = v.replace("\\\\", "\\");
        let mut idx_map = HashMap::new();
        idx_map.insert(real.clone(), 0usize);
        let mut probes = HashMap::new();
        probes.insert(real.clone(), MediaProbe { duration_sec: 6.0, width: 640, height: 360, has_audio: true, has_video: true });
        let mut audio = edl.audio_clips.clone();
        let graph = build_timeline_graph(&edl, edl.video_clips.clone(), &mut audio, &idx_map, &probes, 360, 640, 30, None).expect("graph builds");
        assert!((graph.total_duration_sec - 3.5).abs() < 0.01);
        let joined = graph.filter_parts.join(";");
        assert!(joined.contains("hflip") && joined.contains("vflip") && joined.contains("boxblur") && joined.contains("tpad=stop_mode=clone"));
        let out = dir.join("out.mp4");
        let mut args: Vec<String> = vec!["-y".into(), "-hide_banner".into(), "-loglevel".into(), "error".into(), "-i".into(), real.clone()];
        args.extend(["-filter_complex".into(), joined.clone(), "-map".into(), "[vout]".into(), "-map".into(), "[aout]".into()]);
        args.extend(encoder_args_for_deliver_bitrate("libx264", 0));
        args.extend(["-c:a".into(), "aac".into(), out.to_string_lossy().to_string()]);
        let res = Command::new("ffmpeg").args(&args).output().unwrap();
        assert!(res.status.success(), "render failed: {}\nGRAPH: {}", String::from_utf8_lossy(&res.stderr), graph.filter_parts.join(";\n"));
        // Grab one RGB pixel near the top centre at a time: dark bars for "fit", picture for "blur".
        let px = |t: f64| -> (u8, u8, u8) {
            let o = Command::new("ffmpeg")
                .args(["-hide_banner", "-loglevel", "error", "-ss", &format!("{t:.2}"), "-i", out.to_str().unwrap(), "-frames:v", "1", "-vf", "crop=2:2:180:20", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"])
                .output()
                .unwrap();
            assert!(o.stdout.len() >= 3, "pixel grab failed: {}", String::from_utf8_lossy(&o.stderr));
            (o.stdout[0], o.stdout[1], o.stdout[2])
        };
        let fit = px(0.3);
        assert!(fit.0 < 30 && fit.1 < 30 && fit.2 < 40, "fit mode should leave dark bars, got {fit:?}");
        let blur = px(3.2);
        assert!(blur.0 as u32 + blur.1 as u32 + blur.2 as u32 > 60, "blur mode should fill the bars, got {blur:?}");
        // Freeze frame: two frames 0.6s apart inside the frozen clip are identical.
        let grab = |t: f64| Command::new("ffmpeg")
            .args(["-hide_banner", "-loglevel", "error", "-ss", &format!("{t:.2}"), "-i", out.to_str().unwrap(), "-frames:v", "1", "-vf", "crop=200:200:80:220", "-f", "rawvideo", "-pix_fmt", "gray", "-"])
            .output()
            .unwrap()
            .stdout;
        let (a, b) = (grab(1.6), grab(2.2));
        let diff: u64 = a.iter().zip(b.iter()).map(|(x, y)| (*x as i64 - *y as i64).unsigned_abs()).sum();
        assert!(!a.is_empty() && diff / (a.len() as u64) < 3, "freeze frame should hold still (mean diff {})", diff / (a.len().max(1) as u64));
        if std::env::var("BELVOID_KEEP_TEST_OUT").is_err() {
            let _ = fs::remove_dir_all(&dir);
        }
    }

    #[test]
    fn test_audio_cuts_get_declick_fades() {
        let f = build_audio_fades(0.0, 0.0, 2.0);
        assert_eq!(f.len(), 2, "hard cuts still get tiny in/out ramps: {f:?}");
        assert!(f[0].contains("afade=t=in:st=0:d=0.004"));
        assert!(f[1].contains("afade=t=out:st=1.996:d=0.004"));
        let f = build_audio_fades(0.5, 1.0, 4.0);
        assert!(f[0].contains("d=0.500") && f[1].contains("st=3.000:d=1.000"), "user fades unchanged: {f:?}");
        // very short clip: ramps never exceed a quarter of it
        let f = build_audio_fades(0.0, 0.0, 0.008);
        assert!(f.iter().all(|x| x.contains("d=0.002")), "{f:?}");
    }

    #[test]
    fn test_project_save_keeps_backup_and_replaces_atomically() {
        let dir = std::env::temp_dir().join(format!("belvoid_save_test_{}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).unwrap();
        let path = dir.join("My Cut.belvoid");
        let v1 = r#"{"format":"belvoid-project","n":1}"#;
        let v2 = r#"{"format":"belvoid-project","n":2}"#;
        save_project_file(path.to_string_lossy().to_string(), v1.to_string()).unwrap();
        assert!(!project_backup_path(&path).exists(), "no backup on first save");
        save_project_file(path.to_string_lossy().to_string(), v2.to_string()).unwrap();
        assert_eq!(fs::read_to_string(&path).unwrap(), v2);
        assert_eq!(fs::read_to_string(project_backup_path(&path)).unwrap(), v1);
        assert_eq!(project_backup_path(&path).file_name().unwrap().to_string_lossy(), "My Cut.belvoid.bak");
        // no temp files left behind
        let leftovers: Vec<_> = fs::read_dir(&dir).unwrap().filter_map(|e| e.ok()).map(|e| e.file_name().to_string_lossy().to_string()).filter(|n| n.contains("tmp")).collect();
        assert!(leftovers.is_empty(), "{leftovers:?}");
        // a damaged project points the user at the backup
        fs::write(&path, "{not json").unwrap();
        let err = read_project_file(path.to_string_lossy().to_string()).unwrap_err();
        assert!(err.contains(".bak"), "{err}");
        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn test_cut_audio_has_no_click_with_real_ffmpeg() {
        use std::process::Command;
        if Command::new("ffmpeg").arg("-version").output().is_err() {
            eprintln!("ffmpeg not found; skipping declick test");
            return;
        }
        let dir = std::env::temp_dir().join(format!("belvoid_declick_test_{}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).unwrap();
        let vid = dir.join("tone.mp4");
        let st = Command::new("ffmpeg")
            .args(["-y", "-hide_banner", "-f", "lavfi", "-i", "color=c=gray:s=320x180:d=5:r=30", "-f", "lavfi", "-i", "sine=f=440:d=5:sample_rate=48000", "-af", "volume=6", "-shortest", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "pcm_s16le", dir.join("tone.mov").to_str().unwrap()])
            .output()
            .unwrap();
        assert!(st.status.success(), "{}", String::from_utf8_lossy(&st.stderr));
        fs::rename(dir.join("tone.mov"), &vid).unwrap();
        let v = vid.to_string_lossy().replace('\\', "\\\\");
        // Two cuts from one tone with a phase jump at 1.0 s (0.4 of a cycle)
        let json = format!(r##"{{
          "width":320,"height":180,"fps":30,"enableLoudnorm":false,"enableSidechainDucking":false,
          "videoClips":[
            {{"sourcePath":"{v}","track":"V1","startSec":0,"endSec":1,"timelineStartSec":0}},
            {{"sourcePath":"{v}","track":"V1","startSec":2.31,"endSec":3.31,"timelineStartSec":1}}
          ],
          "audioClips":[]
        }}"##);
        let edl: TimelineEdl = serde_json::from_str(&json).expect("edl parses");
        let real = v.replace("\\\\", "\\");
        let mut idx_map = HashMap::new();
        idx_map.insert(real.clone(), 0usize);
        let mut probes = HashMap::new();
        probes.insert(real.clone(), MediaProbe { duration_sec: 5.0, width: 320, height: 180, has_audio: true, has_video: true });
        let mut audio = edl.audio_clips.clone();
        let graph = build_timeline_graph(&edl, edl.video_clips.clone(), &mut audio, &idx_map, &probes, 320, 180, 30, None).expect("graph builds");
        let out = dir.join("out.wav");
        let res = Command::new("ffmpeg")
            .args(["-y", "-hide_banner", "-loglevel", "error", "-i", &real, "-filter_complex", &graph.filter_parts.join(";"), "-map", "[aout]", "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", out.to_str().unwrap(), "-map", "[vout]", "-f", "null", "-"])
            .output()
            .unwrap();
        assert!(res.status.success(), "{}", String::from_utf8_lossy(&res.stderr));
        let raw = Command::new("ffmpeg")
            .args(["-hide_banner", "-loglevel", "error", "-i", out.to_str().unwrap(), "-f", "s16le", "-ac", "1", "-ar", "48000", "-"])
            .output()
            .unwrap()
            .stdout;
        let samples: Vec<i32> = raw.chunks_exact(2).map(|b| i16::from_le_bytes([b[0], b[1]]) as i32).collect();
        assert!(samples.len() > 90_000, "got {} samples", samples.len());
        let max_step = |a: usize, b: usize| samples[a..b].windows(2).map(|w| (w[1] - w[0]).abs()).max().unwrap_or(0);
        let normal = max_step(10_000, 20_000); // inside the first clip
        let at_cut = max_step(48_000 - 400, 48_000 + 400);
        assert!(normal > 200, "tone too quiet to test ({normal})");
        assert!(at_cut <= normal + normal / 4, "cut at 1.0 s clicks: step {at_cut} vs normal {normal}");
        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn test_parse_silencedetect_output() {
        let log = "[silencedetect @ 0x1] silence_start: 1.2\n[silencedetect @ 0x1] silence_end: 2.5 | silence_duration: 1.3\n[silencedetect @ 0x1] silence_start: 7.75\n";
        let r = parse_silencedetect(log, 9.0);
        assert_eq!(r.len(), 2);
        assert!((r[0].start_sec - 1.2).abs() < 1e-9 && (r[0].end_sec - 2.5).abs() < 1e-9);
        assert!((r[1].end_sec - 9.0).abs() < 1e-9);
    }
}
