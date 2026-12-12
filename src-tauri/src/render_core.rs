// Belvoid render core: pure (no Tauri) types and FFmpeg graph builders.
// Shared by the desktop app (src-tauri/src/lib.rs) and the headless `belvoid-engine`
// program (cli/engine) through `include!`, so both render with exactly the same code.
// This file has no `use` lines on purpose: each includer imports std, serde and serde_json.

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
    /// "Clear voice": FFT noise reduction on dialogue (fans, AC, street noise), 0 = off, 1-3 = strength.
    #[serde(default)]
    voice_denoise: u8,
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
    #[allow(dead_code)]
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
    /// Background removal (green/blue screen or any solid colour), see desktop/bg-key-core.js.
    #[serde(default)]
    bg_key: Option<BgKey>,
}

/// Background removal settings for one clip (chroma key + what shows behind it).
#[derive(Debug, Clone, Deserialize, Default)]
#[serde(rename_all = "camelCase")]
pub(crate) struct BgKey {
    #[serde(default)]
    mode: String,
    #[serde(default)]
    color: String,
    #[serde(default)]
    similarity: f64,
    #[serde(default)]
    blend: f64,
    #[serde(default)]
    backdrop: String,
    #[serde(default)]
    backdrop_color: String,
}

fn clean_hex(c: &str, fallback: &str) -> String {
    let t = c.trim().trim_start_matches('#');
    if t.len() == 6 && t.chars().all(|ch| ch.is_ascii_hexdigit()) {
        t.to_ascii_uppercase()
    } else {
        fallback.to_string()
    }
}

/// The clip's chroma key, cleaned like normalizeBgKey() in desktop/bg-key-core.js.
fn bg_key_of(clip: &VideoClipItem) -> Option<BgKey> {
    let k = clip.bg_key.as_ref()?;
    let mode = k.mode.trim();
    if !matches!(mode, "green" | "blue" | "color") {
        return None;
    }
    let default_color = match mode {
        "blue" => "0047BB",
        _ => "00B140",
    };
    let backdrop = match k.backdrop.trim() {
        "color" | "dark" | "none" => k.backdrop.trim().to_string(),
        _ => "none".to_string(),
    };
    Some(BgKey {
        mode: mode.to_string(),
        color: clean_hex(&k.color, default_color),
        similarity: if k.similarity > 0.0 { k.similarity.clamp(0.05, 0.6) } else { 0.15 },
        blend: if k.blend.is_finite() { k.blend.clamp(0.0, 0.3) } else { 0.08 },
        backdrop,
        backdrop_color: clean_hex(&k.backdrop_color, "101826"),
    })
}

/// ffmpeg filters that turn the key colour see-through (same text as ffmpegKeyFilter() in JS).
fn bg_key_filter(k: &BgKey) -> String {
    let despill = match k.mode.as_str() {
        "green" => ",despill=type=green",
        "blue" => ",despill=type=blue",
        _ => "",
    };
    format!(
        "format=yuva444p,chromakey=color=0x{}:similarity={}:blend={}{despill},format=rgba",
        k.color,
        fmt_num(k.similarity),
        fmt_num(k.blend)
    )
}

/// Shortest decimal text for a number (0.22 -> "0.22", 0.1 -> "0.1"), like JS String(n).
fn fmt_num(v: f64) -> String {
    let r = (v * 1000.0).round() / 1000.0;
    let s = format!("{r:.3}");
    let s = s.trim_end_matches('0').trim_end_matches('.');
    if s.is_empty() { "0".to_string() } else { s.to_string() }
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

/// FFmpeg input arguments for one media file. Animated PNGs (Belvoid Library items, `.apng`)
/// loop for as long as their clip lasts; everything else is a plain `-i path`.
pub fn push_input_args(args: &mut Vec<String>, path: &str) {
    if path.to_ascii_lowercase().ends_with(".apng") {
        args.push("-ignore_loop".to_string());
        args.push("0".to_string());
    }
    args.push("-i".to_string());
    args.push(path.to_string());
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
        || bg_key_of(clip).is_some()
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
        // `bg_removal` (old flag) was a look only; real background removal is `bg_key`.
        let key = bg_key_of(clip);
        let key_fx = key.as_ref().map(|k| format!(",{}", bg_key_filter(k))).unwrap_or_default();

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
                    "[{main_src}]{frame_fit},setsar=1{extra_fx}{key_fx},format=rgba{}[{src_label}]",
                    build_clip_transform_block(clip, head, punch)
                ));
            } else {
                filter_parts.push(format!(
                    "{src_chain},{frame_fit},setsar=1{extra_fx}{key_fx},format=rgba{}[{src_label}]",
                    build_clip_transform_block(clip, head, punch)
                ));
                let back = match key.as_ref() {
                    Some(k) if k.backdrop == "color" => k.backdrop_color.clone(),
                    _ => "080B12".to_string(),
                };
                filter_parts.push(format!(
                    "color=c=0x{back}:s={out_w}x{out_h}:r={fps}:d={seg_len:.3},format=rgba[{bg_label}]"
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
            "[{in_idx}:v]{img_loop_prefix}{ov_trim}{},scale={ov_w}:{ov_h}:force_original_aspect_ratio=decrease{},format=rgba{transform}{fades}[{ov_label}]",
            flip_filters(ov),
            bg_key_of(ov).map(|k| format!(",{}", bg_key_filter(&k))).unwrap_or_default()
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
            if edl.voice_denoise > 0 {
                // afftdn learns the noise floor and removes steady noise under speech;
                // stronger levels remove more but can sound slightly "underwater".
                let (nr, nf) = match edl.voice_denoise.min(3) {
                    1 => (10, -45),
                    2 => (16, -40),
                    _ => (24, -35),
                };
                clean.push(format!("afftdn=nr={nr}:nf={nf}:tn=1"));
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

/// Read duration, size and stream kinds from `ffmpeg -hide_banner -i <file>` stderr.
fn parse_media_probe(stderr: &str) -> MediaProbe {
    let mut probe = MediaProbe::default();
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
    probe
}
