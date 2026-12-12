/**
 * Belvoid Studio (Taxtron Engine) — Tauri v2 Native Bridge (`desktop/tauri-bridge.js`)
 *
 * Wraps Tauri v2 global IPC (`window.__TAURI__`), native file open/save dialogs,
 * asset protocol local playback URLs, and bundled zero-credit FFmpeg sidecar commands.
 * Gracefully falls back to browser file inputs when previewed outside Tauri WebView.
 */

/** Fallback app version used in browser preview (Tauri reads the real one from tauri.conf.json). */
export const APP_VERSION = "2.11.0";
export const APP_NAME = "Belvoid Studio";

function getTauriGlobal() {
  return typeof window !== "undefined" ? window.__TAURI__ || null : null;
}

export function isTauriRuntime() {
  const t = getTauriGlobal();
  return Boolean(t && t.core && typeof t.core.invoke === "function");
}

export async function invokeCommand(cmd, args = {}) {
  const t = getTauriGlobal();
  if (!t?.core?.invoke) {
    throw new Error(`Tauri IPC unavailable for command "${cmd}". Run inside Taxtron Desktop.`);
  }
  return t.core.invoke(cmd, args);
}

export function convertLocalFileSrc(localPath) {
  if (!localPath) return "";
  const trimmed = String(localPath).trim();
  if (!trimmed) return "";
  if (/^(blob:|https?:|data:|asset:)/i.test(trimmed)) return trimmed;
  const t = getTauriGlobal();
  if (t?.core?.convertFileSrc) {
    try {
      return t.core.convertFileSrc(trimmed);
    } catch (err) {
      console.warn("[TauriBridge] convertFileSrc failed for path:", trimmed, err);
    }
  }
  return trimmed;
}

export async function listenEvent(eventName, handler) {
  const t = getTauriGlobal();
  if (!t?.event?.listen) return () => {};
  return t.event.listen(eventName, (ev) => handler(ev.payload));
}

export async function getDesktopInfo() {
  if (!isTauriRuntime()) {
    return {
      app: "Belvoid Studio (Browser Preview)",
      version: APP_VERSION,
      encoder: "browser-preview",
      proxyDir: "Browser Memory",
      platform: "web",
      arch: "wasm",
      offlineCapable: true
    };
  }
  return invokeCommand("get_desktop_info");
}

/**
 * Open native Windows/OS multi-file picker for MP4, MOV, MP3, WAV, PNG (via tauri-plugin-dialog).
 * Falls back to `<input type="file">` in regular browser preview.
 */
export async function pickLocalMediaFiles() {
  const t = getTauriGlobal();
  if (isTauriRuntime() && t.dialog && typeof t.dialog.open === "function") {
    const selected = await t.dialog.open({
      title: "Import Local Media — Belvoid Studio",
      multiple: true,
      filters: [
        {
          name: "Studio Media (MP4, MOV, MP3, WAV, PNG)",
          extensions: ["mp4", "mov", "mp3", "wav", "png", "jpg", "jpeg", "webp"]
        },
        { name: "Video", extensions: ["mp4", "mov", "mkv", "webm"] },
        { name: "Audio", extensions: ["mp3", "wav", "m4a", "aac", "ogg"] },
        { name: "Images", extensions: ["png", "jpg", "jpeg", "webp"] }
      ]
    });
    if (!selected) return [];
    const paths = Array.isArray(selected) ? selected : [selected];
    return paths.map((p) => ({
      isNativePath: true,
      path: String(p),
      name: String(p).split(/[\\/]/).pop() || "media"
    }));
  }

  // Fallback for browser preview testing
  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.multiple = true;
    input.accept = ".mp4,.mov,.mp3,.wav,.png,.jpg,.jpeg,.webp,video/*,audio/*,image/*";
    let settled = false;
    const finish = (files) => {
      if (settled) return;
      settled = true;
      resolve(
        files.map((file) => ({
          isNativePath: false,
          file,
          path: file.name,
          name: file.name,
          objectUrl: URL.createObjectURL(file)
        }))
      );
    };
    input.onchange = () => finish(Array.from(input.files || []));
    input.addEventListener("cancel", () => finish([]));
    input.click();
  });
}

/**
 * Open native OS save dialog for local MP4 export path (via tauri-plugin-dialog).
 */
export async function pickExportOutputPath(defaultName = "Belvoid_Export_1080p.mp4") {
  const t = getTauriGlobal();
  if (isTauriRuntime() && t.dialog && typeof t.dialog.save === "function") {
    const chosen = await t.dialog.save({
      title: "Export Local Render (0 Credits)",
      defaultPath: defaultName,
      filters: [{ name: "MP4 Video (H.264/AAC)", extensions: ["mp4"] }]
    });
    return chosen ? String(chosen) : "";
  }
  return defaultName;
}

export async function generateProxy(inputPath) {
  return invokeCommand("generate_proxy", { inputPath });
}

export async function extractAudioAndPeaks(inputPath) {
  return invokeCommand("extract_audio_and_peaks", { inputPath });
}

export async function renderTimelineEdl(edlObj, outputPath) {
  return invokeCommand("render_timeline_edl", {
    edlJson: JSON.stringify(edlObj),
    outputPath
  });
}

export async function cancelLocalRender() {
  if (!isTauriRuntime()) return false;
  return invokeCommand("cancel_render");
}

/**
 * Launch the system browser to Taxtron's auth handoff page and wait for the
 * local 127.0.0.1 loopback callback with Google OAuth / Firebase credentials.
 */
export async function startDesktopGoogleAuth(authPageUrl = "https://taxtron.in/studio/auth/") {
  if (!isTauriRuntime()) {
    throw new Error("Desktop browser auth handoff is only available inside Tauri.");
  }
  return invokeCommand("start_desktop_google_auth", { authPageUrl });
}

export async function cancelDesktopGoogleAuth() {
  if (!isTauriRuntime()) return false;
  return invokeCommand("cancel_desktop_google_auth");
}

export async function createSampleProjectClip() {
  if (!isTauriRuntime()) {
    throw new Error("Sample MP4 generator requires Tauri desktop runtime.");
  }
  return invokeCommand("create_sample_project_clip");
}

export async function saveTempAudioAsset(fileName, audioBase64) {
  if (!isTauriRuntime()) return "";
  return invokeCommand("save_temp_audio_asset", { fileName, audioBase64 });
}

export async function revealInExplorer(path) {
  if (!isTauriRuntime()) return;
  return invokeCommand("reveal_in_explorer", { path });
}

export async function listenDragDrop(handler) {
  const t = getTauriGlobal();
  if (!t?.event?.listen) return () => {};
  return t.event.listen("tauri://drag-drop", (ev) => handler(ev.payload));
}

export async function pickLocalPackPath(selectFolder = false) {
  const t = getTauriGlobal();
  if (isTauriRuntime() && t.dialog && typeof t.dialog.open === "function") {
    const selected = await t.dialog.open({
      title: selectFolder ? "Select Editor Pack Folder (pack.json / style.json)" : "Select Editor Pack JSON",
      directory: Boolean(selectFolder),
      multiple: false,
      filters: selectFolder ? undefined : [{ name: "Editor Pack JSON", extensions: ["json"] }]
    });
    if (!selected) return null;
    const pathStr = Array.isArray(selected) ? String(selected[0] || "") : String(selected);
    return pathStr ? { isNativePath: true, path: pathStr } : null;
  }

  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    let settled = false;
    const finish = (file) => {
      if (settled) return;
      settled = true;
      resolve(file ? { isNativePath: false, file, path: file.name } : null);
    };
    input.onchange = () => finish((input.files && input.files[0]) || null);
    input.addEventListener("cancel", () => finish(null));
    input.click();
  });
}

export async function loadLocalEditorPack(path) {
  if (!isTauriRuntime()) {
    throw new Error("Native folder pack loading requires Tauri desktop runtime.");
  }
  return invokeCommand("load_local_editor_pack", { path });
}

export async function saveCachedAsset(fileName, dataBase64, cacheKey = null) {
  if (!isTauriRuntime()) {
    return { localPath: fileName, cached: false, sizeBytes: 0 };
  }
  return invokeCommand("save_cached_asset", { fileName, dataBase64, cacheKey });
}

/**
 * Download a picture / video / music file from the internet into the local asset cache
 * (Rust `download_web_media`: https only, private networks blocked, real file type checked,
 * size cap). A web page link downloads the page's main picture or video.
 * Returns { localPath, cached, sizeBytes, kind, ext, finalUrl, pageUrl }.
 */
export async function downloadWebMedia(url, fileName = null, maxMb = null, cacheKey = null) {
  if (!isTauriRuntime()) throw new Error("Downloading from the internet needs the Belvoid Studio app.");
  return invokeCommand("download_web_media", { url, fileName, maxMb, cacheKey });
}

/**
 * Browser-preview fallback waveform peak extractor using Web Audio API.
 */
export async function extractBrowserPeaksFallback(file, targetBuckets = 160) {
  try {
    const arr = await file.arrayBuffer();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return { peaks: new Array(64).fill(0.25), durationSec: 5, hasAudio: false };
    const ctx = new AudioCtx();
    const decoded = await ctx.decodeAudioData(arr.slice(0));
    const ch = decoded.getChannelData(0);
    const step = Math.max(1, Math.floor(ch.length / targetBuckets));
    const peaks = [];
    for (let i = 0; i < targetBuckets; i++) {
      let max = 0;
      const start = i * step;
      const end = Math.min(ch.length, start + step);
      for (let j = start; j < end; j++) {
        const v = Math.abs(ch[j]);
        if (v > max) max = v;
      }
      peaks.push(Math.round(max * 1000) / 1000);
    }
    await ctx.close();
    return { peaks, durationSec: decoded.duration || 5, hasAudio: true };
  } catch {
    return { peaks: new Array(64).fill(0.15), durationSec: 5, hasAudio: false };
  }
}


// ============================================================================
// Belvoid Studio additions: app version, projects, autosave, relink, dialogs,
// frame grabs, silence detection, subtitles and safe external links.
// ============================================================================

/** Current app version: Tauri `getVersion()` (tauri.conf.json), then Rust info, then fallback. */
export async function getAppVersion() {
  const t = getTauriGlobal();
  try {
    if (t?.app?.getVersion) {
      const v = await t.app.getVersion();
      if (v) return String(v);
    }
  } catch {
    // fall through
  }
  if (isTauriRuntime()) {
    try {
      const info = await invokeCommand("get_desktop_info");
      if (info?.version) return String(info.version);
    } catch {
      // fall through
    }
  }
  return APP_VERSION;
}

export async function pickSavePath({ title, defaultPath, filters }) {
  const t = getTauriGlobal();
  if (isTauriRuntime() && t.dialog && typeof t.dialog.save === "function") {
    const chosen = await t.dialog.save({ title, defaultPath, filters });
    return chosen ? String(chosen) : "";
  }
  return "";
}

export async function pickOpenPath({ title, filters, directory = false }) {
  const t = getTauriGlobal();
  if (isTauriRuntime() && t.dialog && typeof t.dialog.open === "function") {
    const chosen = await t.dialog.open({ title, multiple: false, directory, filters });
    if (!chosen) return "";
    return String(Array.isArray(chosen) ? chosen[0] : chosen);
  }
  return "";
}

/** Browser fallback: let the user pick one file via a hidden input. */
export function pickBrowserFile(accept) {
  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = accept || "";
    input.style.display = "none";
    input.addEventListener("change", () => {
      resolve(input.files && input.files[0] ? input.files[0] : null);
      input.remove();
    }, { once: true });
    document.body.appendChild(input);
    input.click();
  });
}

/** Browser fallback: download a Blob / text as a file. */
export function downloadBlob(data, fileName, mime = "application/octet-stream") {
  const blob = data instanceof Blob ? data : new Blob([data], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export async function saveProjectFile(path, contents) {
  return invokeCommand("save_project_file", { path, contents });
}

export async function readProjectFile(path) {
  return invokeCommand("read_project_file", { path });
}

export async function writeAutosave(contents) {
  return invokeCommand("write_autosave", { contents });
}

export async function readAutosave() {
  return invokeCommand("read_autosave");
}

export async function clearAutosave() {
  return invokeCommand("clear_autosave");
}

export async function checkPathsExist(paths) {
  if (!isTauriRuntime()) return paths.map(() => false);
  return invokeCommand("check_paths_exist", { paths });
}

/** Open an allow-listed https link in the system browser (falls back to window.open). */
export async function openExternalUrl(url) {
  if (isTauriRuntime()) {
    return invokeCommand("open_external_url", { url });
  }
  window.open(url, "_blank", "noopener");
  return null;
}

export async function exportFramePng(edlObj, atSec, outputPath) {
  return invokeCommand("export_frame_png", { edlJson: JSON.stringify(edlObj), atSec, outputPath });
}

export async function detectSilence(inputPath, thresholdDb, minSilenceSec, startSec = null, endSec = null) {
  return invokeCommand("detect_silence", { inputPath, thresholdDb, minSilenceSec, startSec, endSec });
}

export async function saveTextExport(path, contents) {
  return invokeCommand("save_text_export", { path, contents });
}

export async function readTextImport(path) {
  return invokeCommand("read_text_import", { path });
}

/** Read a local file's bytes through the Tauri fs plugin (cloud render uploads). */
export async function readLocalFileBytes(path) {
  const t = getTauriGlobal();
  if (!t?.fs?.readFile) throw new Error("Local file reading is unavailable in this runtime.");
  return t.fs.readFile(path);
}

export async function statLocalFile(path) {
  const t = getTauriGlobal();
  if (!t?.fs?.stat) return null;
  try {
    return await t.fs.stat(path);
  } catch {
    return null;
  }
}
