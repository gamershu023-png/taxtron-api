use serde::Serialize;
use std::collections::VecDeque;
use std::sync::Mutex;
use tauri::{AppHandle, Emitter, State};
use tauri_plugin_shell::process::{CommandChild, CommandEvent};
use tauri_plugin_shell::ShellExt;

/// Managed runtime state holding the currently active FFmpeg sidecar process
/// so `cancel_render` can terminate it cleanly from the frontend.
#[derive(Default)]
pub struct RenderState {
    active_child: Mutex<Option<CommandChild>>,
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

/// Execute the bundled `binaries/ffmpeg` sidecar with the provided FFmpeg CLI arguments.
/// Streams `CommandEvent::Stderr` lines live to the frontend via `"ffmpeg-progress"`
/// and keeps the `CommandChild` handle in managed `RenderState` for cancellation.
#[tauri::command]
async fn render_video(
    app: AppHandle,
    state: State<'_, RenderState>,
    args: Vec<String>,
) -> Result<RenderOutcome, String> {
    if args.is_empty() {
        return Err("FFmpeg arguments cannot be empty.".to_string());
    }

    // Prevent overlapping renders on the same managed slot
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

    // Store active child handle in managed state without holding the lock across `.await`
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

    // Always clear the active child handle when the process exits or errors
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
        let tail_summary = stderr_tail
            .into_iter()
            .collect::<Vec<_>>()
            .join(" | ");
        Err(format!(
            "FFmpeg exited with code {:?} (signal {:?}). {}",
            exit_code, exit_signal, tail_summary
        ))
    }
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

/// Lightweight desktop bridge health check for the frontend wrapper.
#[tauri::command]
fn get_desktop_info() -> serde_json::Value {
    serde_json::json!({
        "app": "Taxtron AI Video Studio Desktop",
        "version": env!("CARGO_PKG_VERSION"),
        "sidecar": "binaries/ffmpeg",
        "platform": std::env::consts::OS,
        "arch": std::env::consts::ARCH
    })
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .manage(RenderState::default())
        .invoke_handler(tauri::generate_handler![
            render_video,
            cancel_render,
            get_desktop_info
        ])
        .run(tauri::generate_context!())
        .expect("error while running Taxtron AI Video Studio desktop");
}
