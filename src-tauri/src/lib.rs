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

// Pure render types and graph builders live in render_core.rs (shared with the headless CLI).
include!("render_core.rs");

mod web_media;
mod byok;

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
    match run_ffmpeg_output(app, &args).await {
        Ok((_, _, stderr)) => parse_media_probe(&stderr),
        Err(_) => MediaProbe::default(),
    }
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
            push_input_args(&mut args, path);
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
        // Provenance note for AI labelling rules (India IT Rules 2026, platform AI-content policies).
        args.extend(["-metadata".to_string(), format!("comment={BELVOID_EXPORT_COMMENT}"), "-metadata".to_string(), "encoded_by=Belvoid Studio".to_string()]);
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
                "mp4" | "mov" | "webm" | "png" | "apng" | "jpg" | "jpeg" | "webp" | "wav" | "mp3" | "m4a" | "ogg" | "aac"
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

/// Written into every exported file's metadata so viewers and platforms can tell AI tools were available.
pub const BELVOID_EXPORT_COMMENT: &str = "Made with Belvoid Studio (belvoid.com). May contain AI-generated or AI-edited elements.";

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
        push_input_args(&mut args, path);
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




// ---------------------------------------------------------------- AI person cut-out (2.12.0)
// The app finds the person in every frame on this PC (MediaPipe selfie segmenter in the WebView)
// and sends one small grey mask picture per frame (white = person). FFmpeg then puts the original
// pixels where the mask is white over a flat Belvoid green (#00B140), so the existing chroma-key
// path (bgKey) removes it in the preview and the export. Photos become a PNG with real transparency.

fn cutout_job_dir(job_id: &str) -> Result<PathBuf, String> {
    let clean: String = job_id.chars().filter(|c| c.is_ascii_alphanumeric() || *c == '_' || *c == '-').take(48).collect();
    if clean.is_empty() {
        return Err("Missing cut-out job id.".to_string());
    }
    Ok(taxtron_storage_dir("cutout")?.join(clean))
}

/// Save mask picture `index` (PNG, grey) of a cut-out job.
#[tauri::command]
fn save_cutout_mask(job_id: String, index: u32, png_base64: String) -> Result<(), String> {
    let dir = cutout_job_dir(&job_id)?;
    fs::create_dir_all(&dir).map_err(|e| format!("Failed to create cut-out folder: {e}"))?;
    let bytes = base64_decode(&png_base64)?;
    if bytes.len() < 8 || &bytes[1..4] != b"PNG" {
        return Err("Mask frames must be PNG pictures.".to_string());
    }
    fs::write(dir.join(format!("m_{index:06}.png")), bytes).map_err(|e| format!("Failed to save mask frame: {e}"))
}

/// FFmpeg arguments for a cut-out. Video: [start, start+dur) of `source` at `fps`, person over
/// #00B140 green, original sound kept. Photo (`is_image`): PNG with transparency.
fn person_cutout_args(source: &str, mask_pattern: &str, start_sec: f64, dur_sec: f64, fps: u32, soft_px: u32, is_image: bool, out: &str) -> Vec<String> {
    let s = |v: &str| v.to_string();
    let soft = if soft_px > 0 { format!(",boxblur={}:1", soft_px.min(8)) } else { String::new() };
    if is_image {
        return vec![
            s("-y"), s("-hide_banner"), s("-nostats"), s("-i"), s(source), s("-i"), s(mask_pattern),
            s("-filter_complex"),
            format!("[1:v][0:v]scale2ref=flags=bicubic[m0][v0];[m0]format=gray{soft}[m1];[v0]format=rgba[v1];[v1][m1]alphamerge[out]"),
            s("-map"), s("[out]"), s("-frames:v"), s("1"), s(out),
        ];
    }
    let fps = fps.clamp(5, 60);
    vec![
        s("-y"), s("-hide_banner"), s("-nostats"),
        s("-ss"), format!("{:.3}", start_sec.max(0.0)), s("-t"), format!("{:.3}", dur_sec.max(0.1)), s("-i"), s(source),
        s("-framerate"), fps.to_string(), s("-start_number"), s("0"), s("-i"), s(mask_pattern),
        s("-filter_complex"),
        format!(
            "[0:v]fps={fps},setpts=PTS-STARTPTS[v0];[1:v]setpts=PTS-STARTPTS[m0];[m0][v0]scale2ref=flags=bicubic[m1][v1];[m1]format=gray{soft}[m2];[v1]format=yuva444p[v2];[v2][m2]alphamerge[fg];color=c=0x00B140:r={fps}[g];[g][fg]scale2ref[g2][fg2];[g2][fg2]overlay=shortest=1,format=yuv420p[out]"
        ),
        s("-map"), s("[out]"), s("-map"), s("0:a?"),
        s("-c:v"), s("libx264"), s("-preset"), s("veryfast"), s("-crf"), s("17"),
        s("-c:a"), s("aac"), s("-b:a"), s("192k"), s("-shortest"), s(out),
    ]
}

/// Build the cut-out file from the saved masks; returns its path. The mask folder is removed.
#[tauri::command]
async fn build_person_cutout(
    app: AppHandle,
    job_id: String,
    source_path: String,
    start_sec: f64,
    dur_sec: f64,
    fps: u32,
    soft_px: u32,
    is_image: bool,
) -> Result<String, String> {
    let src = source_path.trim().to_string();
    if !Path::new(&src).is_file() {
        return Err(format!("The clip's file is missing: {src}"));
    }
    let dir = cutout_job_dir(&job_id)?;
    if !dir.join("m_000000.png").is_file() {
        return Err("No mask frames were saved for this cut-out.".to_string());
    }
    let out_dir = taxtron_storage_dir("cutout")?;
    let stem = sanitize_stem(Path::new(&src));
    let hash = fnv1a_hex(&format!("{src}|{start_sec:.3}|{dur_sec:.3}|{job_id}"));
    let out = out_dir.join(format!("{stem}_person_{hash}.{}", if is_image { "png" } else { "mp4" }));
    let pattern = dir.join("m_%06d.png");
    let args = person_cutout_args(&src, &pattern.to_string_lossy(), start_sec, dur_sec, fps, soft_px, is_image, &out.to_string_lossy());
    let result = run_ffmpeg_output(&app, &args).await;
    let _ = fs::remove_dir_all(&dir);
    let (code, _, stderr) = result?;
    if code != Some(0) || !out.is_file() {
        let tail: Vec<&str> = stderr.lines().rev().take(6).collect();
        return Err(format!("Cut-out failed: {}", tail.into_iter().rev().collect::<Vec<_>>().join(" | ")));
    }
    Ok(out.to_string_lossy().to_string())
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
            read_text_import,
            save_cutout_mask,
            build_person_cutout,
            web_media::download_web_media,
            byok::byok_key_status,
            byok::byok_save_key,
            byok::byok_clear_key,
            byok::byok_call,
            byok::byok_list_models,
            byok::byok_openrouter_connect,
            byok::byok_openrouter_cancel
        ])
        .run(tauri::generate_context!())
        .expect("error while running Belvoid Studio desktop");
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::thread;

    #[test]
    fn test_person_cutout_args_make_green_video_and_alpha_png() {
        let dir = std::env::temp_dir().join(format!("bv_cutout_test_{}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(dir.join("m")).unwrap();
        let ff = |args: &[String]| std::process::Command::new("ffmpeg").args(args).output();
        if ff(&["-version".to_string()]).is_err() {
            eprintln!("ffmpeg not on PATH: skipping");
            return;
        }
        let p = |n: &str| dir.join(n).to_string_lossy().to_string();
        let sv = |v: &[&str]| v.iter().map(|x| x.to_string()).collect::<Vec<String>>();
        // 2 s red clip with sound, and masks: white box in the middle (the "person").
        assert!(ff(&sv(&["-y", "-loglevel", "error", "-f", "lavfi", "-i", "color=c=red:s=320x180:d=2:r=25", "-f", "lavfi", "-i", "sine=d=2", "-c:v", "libx264", "-c:a", "aac", "-shortest", &p("src.mp4")])).unwrap().status.success());
        assert!(ff(&sv(&["-y", "-loglevel", "error", "-f", "lavfi", "-i", "color=c=black:s=160x90:d=1:r=10,drawbox=x=60:y=20:w=40:h=50:color=white:t=fill", "-start_number", "0", &p("m/m_%06d.png")])).unwrap().status.success());
        let args = person_cutout_args(&p("src.mp4"), &p("m/m_%06d.png"), 0.5, 1.0, 10, 1, false, &p("out.mp4"));
        let o = ff(&args).unwrap();
        assert!(o.status.success(), "{}", String::from_utf8_lossy(&o.stderr));
        // Corner is green, centre keeps the red person.
        let px = |x: u32, y: u32| {
            let o = ff(&sv(&["-loglevel", "error", "-ss", "0.5", "-i", &p("out.mp4"), "-vf", &format!("crop=2:2:{x}:{y}"), "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"])).unwrap();
            (o.stdout[0], o.stdout[1], o.stdout[2])
        };
        let corner = px(4, 4);
        let centre = px(158, 88);
        assert!(corner.1 > 150 && corner.0 < 40, "corner {corner:?}");
        assert!(centre.0 > 200 && centre.1 < 60, "centre {centre:?}");
        let probe = ff(&sv(&["-i", &p("out.mp4")])).unwrap();
        assert!(String::from_utf8_lossy(&probe.stderr).contains("Audio:"), "sound kept");
        // Photo: PNG with transparency.
        assert!(ff(&sv(&["-y", "-loglevel", "error", "-f", "lavfi", "-i", "color=c=blue:s=320x180:d=1", "-frames:v", "1", &p("photo.png")])).unwrap().status.success());
        let args = person_cutout_args(&p("photo.png"), &p("m/m_000000.png"), 0.0, 1.0, 10, 0, true, &p("cut.png"));
        assert!(ff(&args).unwrap().status.success());
        let o = ff(&sv(&["-loglevel", "error", "-i", &p("cut.png"), "-vf", "crop=2:2:4:4", "-f", "rawvideo", "-pix_fmt", "rgba", "-"])).unwrap();
        assert_eq!(o.stdout[3], 0, "photo background is see-through");
        let _ = fs::remove_dir_all(&dir);
    }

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
    fn test_green_screen_key_renders_with_real_ffmpeg() {
        use std::process::Command;
        if Command::new("ffmpeg").arg("-version").output().is_err() {
            eprintln!("ffmpeg not found; skipping green screen test");
            return;
        }
        let dir = std::env::temp_dir().join(format!("belvoid_key_test_{}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).unwrap();
        // "Person" = a red box in the middle of a green screen; background = solid blue.
        let gs = dir.join("greenscreen.mp4");
        let bg = dir.join("blue.mp4");
        for (out, src) in [
            (&gs, "color=c=0x00B140:s=320x180:d=3:r=30,drawbox=x=120:y=50:w=80:h=80:color=red:t=fill"),
            (&bg, "color=c=blue:s=320x180:d=3:r=30"),
        ] {
            let st = Command::new("ffmpeg")
                .args(["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", src, "-c:v", "libx264", "-pix_fmt", "yuv420p", out.to_str().unwrap()])
                .output()
                .unwrap();
            assert!(st.status.success(), "{}", String::from_utf8_lossy(&st.stderr));
        }
        let g = gs.to_string_lossy().replace('\\', "\\\\");
        let b = bg.to_string_lossy().replace('\\', "\\\\");
        // 0-1 s: blue V1 with the keyed clip on V2 (blue shows through). 1-2 s: keyed clip on V1 with an orange backdrop.
        let json = format!(r##"{{
          "width":320,"height":180,"fps":30,"enableLoudnorm":false,"enableSidechainDucking":false,
          "videoClips":[
            {{"sourcePath":"{b}","track":"V1","startSec":0,"endSec":1,"timelineStartSec":0}},
            {{"sourcePath":"{g}","track":"V1","startSec":1,"endSec":2,"timelineStartSec":1,"bgKey":{{"mode":"green","color":"#00B140","similarity":0.2,"blend":0.05,"backdrop":"color","backdropColor":"#FF8800"}}}},
            {{"sourcePath":"{g}","track":"V2","startSec":0,"endSec":1,"timelineStartSec":0,"bgKey":{{"mode":"green","similarity":0.2,"blend":0.05,"backdrop":"none"}}}}
          ],
          "audioClips":[]
        }}"##);
        let edl: TimelineEdl = serde_json::from_str(&json).expect("edl parses");
        let (rg, rb) = (g.replace("\\\\", "\\"), b.replace("\\\\", "\\"));
        let mut idx_map = HashMap::new();
        idx_map.insert(rb.clone(), 0usize);
        idx_map.insert(rg.clone(), 1usize);
        let mut probes = HashMap::new();
        for p in [&rb, &rg] {
            probes.insert(p.clone(), MediaProbe { duration_sec: 3.0, width: 320, height: 180, has_audio: false, has_video: true });
        }
        let mut audio = edl.audio_clips.clone();
        let graph = build_timeline_graph(&edl, edl.video_clips.clone(), &mut audio, &idx_map, &probes, 320, 180, 30, None).expect("graph builds");
        let joined = graph.filter_parts.join(";");
        assert!(joined.contains("chromakey=color=0x00B140:similarity=0.2:blend=0.05,despill=type=green"), "{joined}");
        assert!(joined.contains("color=c=0xFF8800"), "{joined}");
        let out = dir.join("out.mp4");
        let res = Command::new("ffmpeg")
            .args(["-y", "-hide_banner", "-loglevel", "error", "-i", &rb, "-i", &rg, "-filter_complex", &joined, "-map", "[vout]", "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", out.to_str().unwrap()])
            .output()
            .unwrap();
        assert!(res.status.success(), "render failed: {}\nGRAPH: {}", String::from_utf8_lossy(&res.stderr), graph.filter_parts.join(";\n"));
        let px = |t: f64, x: u32, y: u32| -> (u8, u8, u8) {
            let o = Command::new("ffmpeg")
                .args(["-hide_banner", "-loglevel", "error", "-ss", &format!("{t:.2}"), "-i", out.to_str().unwrap(), "-frames:v", "1", "-vf", &format!("crop=2:2:{x}:{y}"), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"])
                .output()
                .unwrap();
            assert!(o.stdout.len() >= 3, "pixel grab failed: {}", String::from_utf8_lossy(&o.stderr));
            (o.stdout[0], o.stdout[1], o.stdout[2])
        };
        let corner = px(0.5, 20, 20);
        assert!(corner.2 > 180 && corner.1 < 80, "green should be gone and blue V1 show through, got {corner:?}");
        let person = px(0.5, 160, 90);
        assert!(person.0 > 180 && person.1 < 80 && person.2 < 80, "the red 'person' stays, got {person:?}");
        let backdrop = px(1.5, 20, 20);
        assert!(backdrop.0 > 200 && backdrop.1 > 100 && backdrop.1 < 170 && backdrop.2 < 60, "orange backdrop on V1, got {backdrop:?}");
        let person2 = px(1.5, 160, 90);
        assert!(person2.0 > 180 && person2.1 < 80, "person on V1 stays, got {person2:?}");
        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn test_library_apng_overlay_loops_with_alpha_in_real_ffmpeg() {
        use std::process::Command;
        if Command::new("ffmpeg").arg("-version").output().is_err() {
            eprintln!("ffmpeg not found; skipping APNG test");
            return;
        }
        let dir = std::env::temp_dir().join(format!("belvoid_apng_test_{}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).unwrap();
        // 1 s animated PNG: a red square sliding right over transparency (a Belvoid Library sticker).
        let anim = dir.join("sticker.apng");
        let bg = dir.join("blue.mp4");
        let st = Command::new("ffmpeg")
            .args(["-y", "-hide_banner", "-loglevel", "error", "-filter_complex",
                "color=c=black@0.0:s=320x180:r=30:d=1,format=rgba[bg];color=c=red:s=40x40:r=30:d=1,format=rgba[sq];[bg][sq]overlay=x='t*200':y=70:format=auto,format=rgba",
                "-plays", "0", "-f", "apng", anim.to_str().unwrap()])
            .output()
            .unwrap();
        assert!(st.status.success(), "{}", String::from_utf8_lossy(&st.stderr));
        let st = Command::new("ffmpeg")
            .args(["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "color=c=blue:s=320x180:d=3:r=30", "-c:v", "libx264", "-pix_fmt", "yuv420p", bg.to_str().unwrap()])
            .output()
            .unwrap();
        assert!(st.status.success());
        let (ra, rb) = (anim.to_string_lossy().to_string(), bg.to_string_lossy().to_string());
        let (a, b) = (ra.replace('\\', "\\\\"), rb.replace('\\', "\\\\"));
        // The sticker clip is 3 s long on V2: the 1 s animation must loop, and stay see-through.
        let json = format!(r##"{{
          "width":320,"height":180,"fps":30,"enableLoudnorm":false,"enableSidechainDucking":false,
          "videoClips":[
            {{"sourcePath":"{b}","track":"V1","startSec":0,"endSec":3,"timelineStartSec":0}},
            {{"sourcePath":"{a}","track":"V2","startSec":0,"endSec":3,"timelineStartSec":0,"scale":1}}
          ],
          "audioClips":[]
        }}"##);
        let edl: TimelineEdl = serde_json::from_str(&json).expect("edl parses");
        let mut idx_map = HashMap::new();
        idx_map.insert(rb.clone(), 0usize);
        idx_map.insert(ra.clone(), 1usize);
        let mut probes = HashMap::new();
        probes.insert(rb.clone(), MediaProbe { duration_sec: 3.0, width: 320, height: 180, has_audio: false, has_video: true });
        probes.insert(ra.clone(), MediaProbe { duration_sec: 1.0, width: 320, height: 180, has_audio: false, has_video: true });
        let mut audio = edl.audio_clips.clone();
        let graph = build_timeline_graph(&edl, edl.video_clips.clone(), &mut audio, &idx_map, &probes, 320, 180, 30, None).expect("graph builds");
        let out = dir.join("out.mp4");
        let mut args: Vec<String> = vec!["-y".into(), "-hide_banner".into(), "-loglevel".into(), "error".into()];
        for p in [&rb, &ra] {
            push_input_args(&mut args, p);
        }
        assert!(args.iter().any(|x| x == "-ignore_loop"), "apng inputs loop");
        args.extend(["-filter_complex".into(), graph.filter_parts.join(";"), "-map".into(), "[vout]".into(), "-an".into(), "-c:v".into(), "libx264".into(), "-pix_fmt".into(), "yuv420p".into(), out.to_string_lossy().to_string()]);
        let res = Command::new("ffmpeg").args(&args).output().unwrap();
        assert!(res.status.success(), "render failed: {}", String::from_utf8_lossy(&res.stderr));
        let px = |t: f64, x: u32, y: u32| -> (u8, u8, u8) {
            let o = Command::new("ffmpeg")
                .args(["-hide_banner", "-loglevel", "error", "-ss", &format!("{t:.2}"), "-i", out.to_str().unwrap(), "-frames:v", "1", "-vf", &format!("crop=2:2:{x}:{y}"), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"])
                .output()
                .unwrap();
            (o.stdout[0], o.stdout[1], o.stdout[2])
        };
        let corner = px(0.5, 300, 10);
        assert!(corner.2 > 180 && corner.0 < 60, "transparent part shows the blue video, got {corner:?}");
        let early = px(0.05, 20, 90);
        assert!(early.0 > 180 && early.2 < 80, "square at the left at the start, got {early:?}");
        let looped = px(2.05, 20, 90);
        assert!(looped.0 > 180 && looped.2 < 80, "animation loops in the 3rd second, got {looped:?}");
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
