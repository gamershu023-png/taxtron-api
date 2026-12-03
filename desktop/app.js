import {
  EdlStore,
  VIDEO_TRACKS,
  AUDIO_TRACKS,
  MAX_UNDO_STEPS,
  nextId
} from "./edl-store.js";
import {
  isTauriRuntime,
  getDesktopInfo,
  pickLocalMediaFiles,
  pickExportOutputPath,
  generateProxy,
  extractAudioAndPeaks,
  renderTimelineEdl,
  cancelLocalRender,
  convertLocalFileSrc,
  listenEvent,
  extractBrowserPeaksFallback
} from "./tauri-bridge.js";
import { FirebaseWalletClient, AI_API_BASE } from "./firebase-wallet.js";

const store = new EdlStore();
const walletClient = new FirebaseWalletClient();

const state = {
  activePage: "edit",
  activeDock: "pool",
  activeTool: "select", // "select" | "blade"
  selectedTier: "essential", // "essential" | "pro" | "ultra"
  selectedItemId: null,
  selectedMediaId: null,
  showSafeGuides: true,
  pxPerSec: 65,
  playheadSec: 0,
  shuttleSpeed: 0, // 0 paused, +1/+2/+4 forward, -1/-2/-4 reverse
  isRendering: false,
  isAiRunning: false,
  desktopInfo: null,
  mediaPool: new Map(), // id -> media asset
  mediaElements: new Map(), // id -> HTMLVideoElement | HTMLImageElement | HTMLAudioElement
  lastFrameTs: 0,
  lastAiRunId: null
};

const TIER_META = {
  essential: { label: "Essential • 12 cr", cost: 12 },
  pro: { label: "Pro Studio • 45 cr", cost: 45 },
  ultra: { label: "Ultra Self-Evolving • 90 cr", cost: 90 }
};

const $ = (id) => document.getElementById(id);

// ============================================================================
// Toast & Formatting Utilities
// ============================================================================
let toastTimer = null;
function showToast(msg, type = "info") {
  const el = $("studioToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.toggle("error", type === "error");
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3600);
}

function formatTimecode(sec, fps = 60) {
  const s = Math.max(0, Number(sec) || 0);
  const totalFrames = Math.floor(s * fps);
  const ff = totalFrames % fps;
  const totalSec = Math.floor(s);
  const ss = totalSec % 60;
  const totalMin = Math.floor(totalSec / 60);
  const mm = totalMin % 60;
  const hh = Math.floor(totalMin / 60);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}

function appendLog(elId, line) {
  const el = $(elId);
  if (!el) return;
  const ts = new Date().toLocaleTimeString();
  el.textContent += `\n[${ts}] ${line}`;
  el.scrollTop = el.scrollHeight;
}

function classifyMediaKind(fileName) {
  const ext = String(fileName || "").split(".").pop().toLowerCase();
  if (["mp3", "wav", "m4a", "aac", "ogg", "flac"].includes(ext)) return "audio";
  if (["png", "jpg", "jpeg", "webp"].includes(ext)) return "image";
  return "video";
}

function getAspectDimensions(aspectRatio, resHeight = 1080) {
  const h = Number(resHeight) || 1080;
  if (aspectRatio === "16:9") {
    return { width: Math.round((h * 16) / 9 / 2) * 2, height: h };
  }
  if (aspectRatio === "1:1") {
    return { width: h, height: h };
  }
  // 9:16 vertical Reels/Shorts (1080x1920 when res=1080)
  return { width: h, height: Math.round((h * 16) / 9 / 2) * 2 };
}

// ============================================================================
// WebGL2 Real-Time Program Viewer (+ Automatic 2D Fallback)
// ============================================================================
class ProgramViewerRenderer {
  constructor(glCanvas, overlayCanvas) {
    this.glCanvas = glCanvas;
    this.overlayCanvas = overlayCanvas;
    this.overlayCtx = overlayCanvas.getContext("2d");
    this.gl = null;
    this.ctx2d = null;
    this.program = null;
    this.texture = null;
    this.uniforms = {};
    this.mode = "2D";
    this.initWebGL2();
  }

  initWebGL2() {
    try {
      const gl = this.glCanvas.getContext("webgl2", { preserveDrawingBuffer: true, alpha: false });
      if (!gl) throw new Error("WebGL2 unavailable");

      const vsSrc = `#version 300 es
        in vec2 aPos;
        in vec2 aUv;
        out vec2 vUv;
        void main() {
          vUv = aUv;
          gl_Position = vec4(aPos, 0.0, 1.0);
        }`;

      const fsSrc = `#version 300 es
        precision mediump float;
        in vec2 vUv;
        uniform sampler2D uTex;
        uniform float uBrightness;
        uniform float uContrast;
        uniform float uSaturation;
        uniform int uGrade;
        uniform float uOpacity;
        out vec4 fragColor;

        void main() {
          vec4 c = texture(uTex, vUv);
          vec3 col = c.rgb;
          if (uGrade == 1) { // cinema_teal
            col.b += 0.04;
            col.r *= 1.04;
            col = (col - 0.5) * 1.08 + 0.5;
          } else if (uGrade == 2) { // warm_vlog
            col.r += 0.04;
            col.g += 0.02;
            col.b -= 0.03;
          } else if (uGrade == 3) { // punchy_brand
            col = (col - 0.5) * 1.15 + 0.5;
          } else if (uGrade == 4) { // noir_contrast
            float g = dot(col, vec3(0.299, 0.587, 0.114));
            col = mix(vec3(g), col, 0.18);
            col = (col - 0.5) * 1.28 + 0.5;
          } else if (uGrade == 5) { // film_grain
            col = (col - 0.5) * 1.06 + 0.5;
            col *= vec3(0.99, 0.98, 0.94);
          }
          col += uBrightness;
          col = (col - 0.5) * uContrast + 0.5;
          float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
          col = mix(vec3(luma), col, uSaturation);
          fragColor = vec4(clamp(col, 0.0, 1.0), c.a * uOpacity);
        }`;

      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          throw new Error(gl.getShaderInfoLog(s) || "shader compile error");
        }
        return s;
      };

      const prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(prog) || "program link error");
      }

      const quad = new Float32Array([
        -1, -1, 0, 1,
        1, -1, 1, 1,
        -1, 1, 0, 0,
        1, 1, 1, 0
      ]);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);

      gl.useProgram(prog);
      const aPos = gl.getAttribLocation(prog, "aPos");
      const aUv = gl.getAttribLocation(prog, "aUv");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 16, 0);
      gl.enableVertexAttribArray(aUv);
      gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 16, 8);

      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      this.gl = gl;
      this.program = prog;
      this.texture = tex;
      this.uniforms = {
        uBrightness: gl.getUniformLocation(prog, "uBrightness"),
        uContrast: gl.getUniformLocation(prog, "uContrast"),
        uSaturation: gl.getUniformLocation(prog, "uSaturation"),
        uGrade: gl.getUniformLocation(prog, "uGrade"),
        uOpacity: gl.getUniformLocation(prog, "uOpacity")
      };
      this.mode = "WebGL2";
    } catch {
      this.gl = null;
      this.ctx2d = this.glCanvas.getContext("2d");
      this.mode = "Canvas 2D";
    }

    const modeEl = $("viewerRendererMode");
    if (modeEl) modeEl.textContent = this.mode;
  }

  resizeForAspect(aspectRatio) {
    const stage = $("viewerStage");
    const wrap = $("viewerCanvasWrap");
    if (!stage || !wrap) return;

    const availW = Math.max(200, stage.clientWidth - 20);
    const availH = Math.max(180, stage.clientHeight - 20);
    const targetRatio = aspectRatio === "16:9" ? 16 / 9 : aspectRatio === "1:1" ? 1 : 9 / 16;

    let displayW = availW;
    let displayH = displayW / targetRatio;
    if (displayH > availH) {
      displayH = availH;
      displayW = displayH * targetRatio;
    }

    wrap.style.width = `${Math.floor(displayW)}px`;
    wrap.style.height = `${Math.floor(displayH)}px`;

    const internalW = aspectRatio === "16:9" ? 960 : 540;
    const internalH = aspectRatio === "16:9" ? 540 : aspectRatio === "1:1" ? 540 : 960;
    if (this.glCanvas.width !== internalW || this.glCanvas.height !== internalH) {
      this.glCanvas.width = internalW;
      this.glCanvas.height = internalH;
      this.overlayCanvas.width = internalW;
      this.overlayCanvas.height = internalH;
    }
  }

  gradeIndex(name) {
    const map = {
      none: 0,
      cinema_teal: 1,
      warm_vlog: 2,
      punchy_brand: 3,
      noir_contrast: 4,
      film_grain: 5
    };
    return map[name] ?? 0;
  }

  renderFrame(activeClips, edl, playheadSec) {
    const w = this.glCanvas.width;
    const h = this.glCanvas.height;
    const primaryClip = activeClips[0] || null;
    const sourceEl = primaryClip ? state.mediaElements.get(primaryClip.mediaId) : null;
    const hasDrawable =
      sourceEl &&
      ((sourceEl.tagName === "VIDEO" && sourceEl.readyState >= 2) ||
        (sourceEl.tagName === "IMG" && sourceEl.complete && sourceEl.naturalWidth > 0));

    if (this.gl) {
      const gl = this.gl;
      gl.viewport(0, 0, w, h);
      gl.clearColor(0.03, 0.04, 0.07, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (hasDrawable) {
        gl.useProgram(this.program);
        gl.bindTexture(gl.TEXTURE_2D, this.texture);
        try {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceEl);
        } catch {
          // Ignore cross-origin/frame race during seek
        }
        gl.uniform1f(this.uniforms.uBrightness, Number(edl.colorAdjust?.brightness) || 0);
        gl.uniform1f(this.uniforms.uContrast, Number(edl.colorAdjust?.contrast) || 1);
        gl.uniform1f(this.uniforms.uSaturation, Number(edl.colorAdjust?.saturation) || 1);
        gl.uniform1i(this.uniforms.uGrade, this.gradeIndex(edl.colorGrade));
        gl.uniform1f(this.uniforms.uOpacity, Number(primaryClip?.opacity) || 1);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    } else if (this.ctx2d) {
      this.ctx2d.fillStyle = "#080b12";
      this.ctx2d.fillRect(0, 0, w, h);
      if (hasDrawable) {
        this.ctx2d.save();
        this.ctx2d.globalAlpha = Number(primaryClip?.opacity) || 1;
        this.ctx2d.drawImage(sourceEl, 0, 0, w, h);
        this.ctx2d.restore();
      }
    }

    // 2D Overlay Layer: upper tracks (V2-V6), .ass captions, safe-area guides, empty slate
    const ctx = this.overlayCtx;
    ctx.clearRect(0, 0, w, h);

    if (!hasDrawable) {
      ctx.fillStyle = "rgba(147, 167, 194, 0.72)";
      ctx.font = "600 18px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        primaryClip ? `Loading ${primaryClip.name}...` : "Drop or Import Local Media to Preview",
        w / 2,
        h / 2 - 8
      );
      ctx.font = "500 12px ui-monospace, monospace";
      ctx.fillStyle = "rgba(56, 214, 196, 0.8)";
      ctx.fillText(formatTimecode(playheadSec, edl.fps || 60), w / 2, h / 2 + 18);
    }

    // Draw V2-V6 overlay clips
    for (let i = 1; i < activeClips.length; i++) {
      const ov = activeClips[i];
      const ovEl = state.mediaElements.get(ov.mediaId);
      const ok =
        ovEl &&
        ((ovEl.tagName === "VIDEO" && ovEl.readyState >= 2) ||
          (ovEl.tagName === "IMG" && ovEl.complete && ovEl.naturalWidth > 0));
      if (!ok) continue;
      const scale = Math.max(0.1, Number(ov.scale) || 1);
      const drawW = w * scale * 0.65;
      const drawH = h * scale * 0.65;
      const dx = (w - drawW) / 2 + (Number(ov.posX) || 0) * 0.5;
      const dy = (h - drawH) / 2 + (Number(ov.posY) || 0) * 0.5;
      ctx.save();
      ctx.globalAlpha = Math.max(0.05, Math.min(1, Number(ov.opacity) || 1));
      ctx.drawImage(ovEl, dx, dy, drawW, drawH);
      ctx.restore();
    }

    // Draw active .ass caption preview
    if (edl.burnCaptions && Array.isArray(edl.captions)) {
      const activeCap = edl.captions.find(
        (c) => playheadSec >= Number(c.startSec) && playheadSec <= Number(c.endSec)
      );
      if (activeCap) {
        const st = edl.captionStyle || {};
        const fontPx = Math.max(16, Math.round((Number(st.fontSize) || 64) * (w / 1080)));
        const yPos = Math.round(((Number(st.yPct) || 78) / 100) * h);
        const rawText = activeCap.text || (activeCap.words || []).map((x) => x.text).join(" ");
        const displayText = st.uppercase ? rawText.toUpperCase() : rawText;

        ctx.save();
        ctx.font = `${st.bold !== false ? "800" : "600"} ${fontPx}px ${st.fontName || "Arial"}, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineJoin = "round";
        ctx.lineWidth = Math.max(3, Math.round(fontPx * 0.14));
        ctx.strokeStyle = st.outlineColor || "#0b1426";
        ctx.strokeText(displayText, w / 2, yPos, w - 48);
        ctx.fillStyle = st.primaryColor || "#ffffff";
        ctx.fillText(displayText, w / 2, yPos, w - 48);
        ctx.restore();
      }
    }

    // Safe-area guides (Action Safe 90%, Title Safe 80%, 9:16 Reels HUD safe bounds)
    if (state.showSafeGuides) {
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1;

      // Action Safe (90%)
      ctx.strokeStyle = "rgba(56, 214, 196, 0.38)";
      ctx.strokeRect(w * 0.05, h * 0.05, w * 0.9, h * 0.9);

      // Title Safe (80%)
      ctx.strokeStyle = "rgba(245, 165, 36, 0.45)";
      ctx.strokeRect(w * 0.1, h * 0.1, w * 0.8, h * 0.8);

      // 9:16 Reels bottom/right HUD danger markers
      if (edl.aspectRatio === "9:16") {
        ctx.fillStyle = "rgba(248, 113, 113, 0.08)";
        ctx.fillRect(0, h * 0.84, w, h * 0.16);
        ctx.fillRect(w * 0.86, h * 0.42, w * 0.14, h * 0.42);
      }

      // Center crosshair
      ctx.setLineDash([]);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
      ctx.beginPath();
      ctx.moveTo(w / 2 - 8, h / 2);
      ctx.lineTo(w / 2 + 8, h / 2);
      ctx.moveTo(w / 2, h / 2 - 8);
      ctx.lineTo(w / 2, h / 2 + 8);
      ctx.stroke();
      ctx.restore();
    }
  }
}

let viewerRenderer = null;

// ============================================================================
// Media Ingest (Native Dialog + Zero-Credit 720p Proxy + 16kHz Audio & Peaks)
// ============================================================================
function createMediaElement(media) {
  if (media.kind === "image") {
    const img = new Image();
    img.src = media.playbackUrl;
    return img;
  }
  if (media.kind === "audio") {
    const audio = document.createElement("audio");
    audio.src = media.playbackUrl;
    audio.preload = "auto";
    return audio;
  }
  const vid = document.createElement("video");
  vid.src = media.playbackUrl;
  vid.preload = "auto";
  vid.playsInline = true;
  vid.muted = false;
  return vid;
}

function readBrowserMediaMetadata(url, kind) {
  return new Promise((resolve) => {
    if (kind === "image") {
      const img = new Image();
      img.onload = () => resolve({ durationSec: 5, width: img.naturalWidth, height: img.naturalHeight, hasAudio: false });
      img.onerror = () => resolve({ durationSec: 5, width: 1080, height: 1920, hasAudio: false });
      img.src = url;
      return;
    }
    const el = document.createElement(kind === "audio" ? "audio" : "video");
    el.preload = "metadata";
    el.onloadedmetadata = () => {
      resolve({
        durationSec: Number.isFinite(el.duration) && el.duration > 0 ? el.duration : 5,
        width: el.videoWidth || 1080,
        height: el.videoHeight || 1920,
        hasAudio: true
      });
    };
    el.onerror = () => resolve({ durationSec: 5, width: 1080, height: 1920, hasAudio: kind === "audio" });
    el.src = url;
  });
}

async function importLocalMedia() {
  try {
    const picked = await pickLocalMediaFiles();
    if (!picked.length) return;

    for (const entry of picked) {
      const id = nextId("media");
      const kind = classifyMediaKind(entry.name);
      const asset = {
        id,
        name: entry.name,
        kind,
        sourcePath: entry.path,
        proxyPath: "",
        playbackUrl: entry.isNativePath ? convertLocalFileSrc(entry.path) : entry.objectUrl,
        audioPath: "",
        audioBase64: null,
        durationSec: kind === "image" ? 5 : 10,
        width: 1080,
        height: 1920,
        hasAudio: kind !== "image",
        peaks: [],
        proxyStatus: entry.isNativePath && kind === "video" ? "generating" : "ready",
        encoder: ""
      };

      state.mediaPool.set(id, asset);
      state.selectedMediaId = id;
      state.mediaElements.set(id, createMediaElement(asset));
      renderMediaViews();
      appendLog("mediaIngestLog", `Imported ${entry.name} (${kind}) — 0 credits`);

      if (entry.isNativePath && isTauriRuntime()) {
        // 1) Video -> zero-credit 720p proxy inside %LOCALAPPDATA%\TaxtronStudio\proxies
        if (kind === "video") {
          generateProxy(entry.path)
            .then((proxyRes) => {
              asset.proxyPath = proxyRes.proxyPath;
              asset.playbackUrl = convertLocalFileSrc(proxyRes.proxyPath);
              asset.durationSec = proxyRes.durationSec || asset.durationSec;
              asset.width = proxyRes.width || asset.width;
              asset.height = proxyRes.height || asset.height;
              asset.hasAudio = Boolean(proxyRes.hasAudio);
              asset.encoder = proxyRes.encoder;
              asset.proxyStatus = proxyRes.cached ? "cached" : "ready";
              state.mediaElements.set(id, createMediaElement(asset));
              syncMediaMetadataIntoTimeline(asset);
              renderMediaViews();
              appendLog(
                "mediaIngestLog",
                `Proxy ready (${proxyRes.encoder}${proxyRes.cached ? ", cached" : ""}): ${proxyRes.proxyPath}`
              );
            })
            .catch((err) => {
              asset.proxyStatus = "source-direct";
              renderMediaViews();
              appendLog("mediaIngestLog", `Proxy warning (using original file): ${err}`);
            });
        }

        // 2) Video/Audio -> lightweight 16kHz mono MP3 + JSON peak array
        if (kind === "video" || kind === "audio") {
          extractAudioAndPeaks(entry.path)
            .then((audioRes) => {
              asset.audioPath = audioRes.audioPath;
              asset.audioBase64 = audioRes.audioBase64 || null;
              asset.hasAudio = Boolean(audioRes.hasAudio);
              if (audioRes.durationSec > 0) asset.durationSec = audioRes.durationSec;
              asset.peaks = Array.isArray(audioRes.peaks) ? audioRes.peaks : [];
              syncMediaMetadataIntoTimeline(asset);
              renderMediaViews();
              renderTimeline();
              renderAiCutPage();
              appendLog(
                "mediaIngestLog",
                `Extracted 16kHz MP3 + ${asset.peaks.length} waveform peaks for ${entry.name}`
              );
            })
            .catch((err) => {
              appendLog("mediaIngestLog", `Audio/peaks warning: ${err}`);
            });
        }
      } else if (entry.file) {
        // Browser preview fallback
        const meta = await readBrowserMediaMetadata(asset.playbackUrl, kind);
        asset.durationSec = meta.durationSec;
        asset.width = meta.width;
        asset.height = meta.height;
        asset.hasAudio = meta.hasAudio;
        if (kind === "audio" || kind === "video") {
          const pk = await extractBrowserPeaksFallback(entry.file);
          asset.peaks = pk.peaks;
        }
        syncMediaMetadataIntoTimeline(asset);
        renderMediaViews();
        renderTimeline();
        renderAiCutPage();
      }

      // Auto-append first imported video/audio clip onto timeline if timeline is empty
      if (store.edl.videoClips.length === 0 && kind === "video") {
        store.addMediaToTimeline(asset, "V1");
      }
    }

    showToast(`Imported ${picked.length} local media file(s) (0 credits).`);
  } catch (err) {
    showToast(`Media import error: ${err?.message || err}`, "error");
  }
}

function syncMediaMetadataIntoTimeline(asset) {
  store.commit(
    (edl) => {
      for (const vc of edl.videoClips) {
        if (vc.mediaId === asset.id) {
          vc.playbackUrl = asset.playbackUrl;
          vc.proxyPath = asset.proxyPath;
          vc.hasAudio = asset.hasAudio;
          if (asset.peaks.length) vc.peaks = asset.peaks;
          if (vc.endSec <= 0.5 && asset.durationSec > 0.5) vc.endSec = asset.durationSec;
        }
      }
      for (const ac of edl.audioClips) {
        if (ac.mediaId === asset.id) {
          ac.playbackUrl = asset.playbackUrl;
          if (asset.peaks.length) ac.peaks = asset.peaks;
          if (ac.endSec <= 0.5 && asset.durationSec > 0.5) ac.endSec = asset.durationSec;
        }
      }
    },
    { reason: "media-sync", skipUndo: true }
  );
}

// ============================================================================
// Waveform Canvas Drawing Helper
// ============================================================================
function drawWaveformPeaks(canvas, peaks, color = "#38d6c4") {
  if (!canvas || !Array.isArray(peaks) || !peaks.length) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = color;

  const barCount = Math.min(peaks.length, Math.max(24, Math.floor(w / 2)));
  const step = peaks.length / barCount;
  const barW = Math.max(1, w / barCount - 0.5);
  const mid = h / 2;

  for (let i = 0; i < barCount; i++) {
    const peak = Math.max(0.04, Math.min(1, Number(peaks[Math.floor(i * step)]) || 0));
    const amp = peak * (h * 0.44);
    ctx.fillRect(i * (w / barCount), mid - amp, barW, amp * 2);
  }
}

// ============================================================================
// Rendering Views: Media Pool, Timeline (V1-V6, A1-A6), Inspector, Mixer, AI Cut
// ============================================================================
function renderMediaViews() {
  const assets = [...state.mediaPool.values()];
  $("poolCountLabel").textContent = `${assets.length} local asset${assets.length === 1 ? "" : "s"}`;

  // Edit Page Top-Left Media Pool
  const listEl = $("editMediaPoolList");
  if (listEl) {
    if (!assets.length) {
      listEl.innerHTML =
        '<div style="padding:18px 10px;text-align:center;color:var(--text-dim);border:1px dashed var(--border);border-radius:8px;">Click <strong>+ Import</strong> to open MP4, MOV, MP3, WAV, or PNG files locally (0 credits).</div>';
    } else {
      listEl.innerHTML = "";
      for (const item of assets) {
        const card = document.createElement("div");
        card.className = `media-card${state.selectedMediaId === item.id ? " selected" : ""}`;
        card.innerHTML = `
          <div class="media-thumb">${item.kind === "image" ? `<img src="${item.playbackUrl}" alt="" />` : item.kind.toUpperCase()}</div>
          <div class="media-meta">
            <div class="media-name" title="${item.name}">${item.name}</div>
            <div class="media-sub">${item.durationSec.toFixed(1)}s · ${item.proxyStatus === "generating" ? "Proxy..." : item.encoder || item.proxyStatus}</div>
          </div>
          <button type="button" class="btn btn-xs">+ TL</button>
        `;
        card.addEventListener("click", (e) => {
          if (e.target.tagName === "BUTTON") {
            const track = item.kind === "audio" ? "A3" : item.kind === "image" ? "V2" : "V1";
            const newId = store.addMediaToTimeline(item, track);
            state.selectedItemId = newId;
            showToast(`Added ${item.name} to ${track}`);
            return;
          }
          state.selectedMediaId = item.id;
          renderMediaViews();
        });
        listEl.appendChild(card);
      }
    }
  }

  // Page 1: Full Media Bin Grid
  const gridEl = $("mediaPageGrid");
  if (gridEl) {
    gridEl.innerHTML = "";
    if (!assets.length) {
      gridEl.innerHTML =
        '<div style="grid-column:1/-1;padding:36px;text-align:center;color:var(--text-dim);border:1px dashed var(--border);border-radius:10px;">No local media imported yet. Click <strong>+ Open Local Files</strong> to load MP4, MOV, MP3, WAV, or PNG files offline (0 credits).</div>';
    }
    for (const item of assets) {
      const tile = document.createElement("div");
      tile.className = "media-tile";
      tile.innerHTML = `
        <div class="media-tile-preview">
          ${item.kind === "image" ? `<img src="${item.playbackUrl}" style="width:100%;height:100%;object-fit:cover;" alt="" />` : `<canvas width="240" height="90"></canvas>`}
          <span class="badge badge-teal" style="position:absolute;top:6px;left:6px;">${item.kind.toUpperCase()}</span>
          <span class="badge" style="position:absolute;bottom:6px;right:6px;">${item.durationSec.toFixed(1)}s</span>
        </div>
        <div class="media-name" title="${item.name}">${item.name}</div>
        <div class="media-sub">${item.width}×${item.height} · Proxy: ${item.proxyStatus}</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          ${
            item.kind === "audio"
              ? `<button type="button" class="btn btn-xs" data-add="A1">+ A1 Voice</button><button type="button" class="btn btn-xs" data-add="A3">+ A3 Music</button><button type="button" class="btn btn-xs" data-add="A5">+ A5 SFX</button>`
              : `<button type="button" class="btn btn-xs btn-primary" data-add="V1">+ V1 Main</button><button type="button" class="btn btn-xs" data-add="V2">+ V2 Overlay</button>`
          }
        </div>
      `;
      const waveCanvas = tile.querySelector("canvas");
      if (waveCanvas) {
        drawWaveformPeaks(
          waveCanvas,
          item.peaks.length ? item.peaks : [0.2, 0.4, 0.6, 0.35, 0.5, 0.25, 0.7, 0.3],
          item.kind === "audio" ? "#38d6c4" : "#60a5fa"
        );
      }
      tile.addEventListener("click", (e) => {
        const targetTrack = e.target?.dataset?.add;
        if (targetTrack) {
          const cid = store.addMediaToTimeline(item, targetTrack);
          state.selectedItemId = cid;
          showToast(`Added ${item.name} to ${targetTrack}`);
        }
        state.selectedMediaId = item.id;
        renderSelectedMediaDetail();
      });
      gridEl.appendChild(tile);
    }
  }
  renderSelectedMediaDetail();
}

function renderSelectedMediaDetail() {
  const detail = $("mediaSelectedDetail");
  if (!detail) return;
  const item = state.selectedMediaId ? state.mediaPool.get(state.selectedMediaId) : null;
  if (!item) {
    detail.innerHTML =
      '<h4>Selected Asset</h4><div style="color:var(--text-muted);font-size:11.5px;">Select an imported asset to inspect resolution, proxy status, waveform peaks, and track placement.</div>';
    return;
  }
  detail.innerHTML = `
    <h4>Selected Asset</h4>
    <div style="font-size:11.5px;color:var(--text-muted);line-height:1.6;">
      <div><strong>Name:</strong> <span style="color:var(--text);">${item.name}</span></div>
      <div><strong>Source:</strong> <span style="font-family:var(--font-mono);word-break:break-all;">${item.sourcePath}</span></div>
      <div><strong>720p Proxy:</strong> <span style="font-family:var(--font-mono);color:var(--accent);word-break:break-all;">${item.proxyPath || item.proxyStatus}</span></div>
      <div><strong>Dimensions / Dur:</strong> ${item.width}×${item.height} · ${item.durationSec.toFixed(2)}s</div>
      <div><strong>Waveform Peaks:</strong> ${item.peaks.length} buckets (${item.hasAudio ? "16kHz MP3 ready" : "Silent"})</div>
    </div>
  `;
}

function renderRuler(canvas, totalSec, pxPerSec) {
  if (!canvas) return;
  const width = Math.max(canvas.parentElement?.clientWidth || 800, Math.ceil((totalSec + 10) * pxPerSec));
  canvas.width = width;
  const ctx = canvas.getContext("2d");
  const h = canvas.height;
  ctx.clearRect(0, 0, width, h);
  ctx.fillStyle = "#101624";
  ctx.fillRect(0, 0, width, h);
  ctx.strokeStyle = "#2b3954";
  ctx.fillStyle = "#8fa3bf";
  ctx.font = "600 10px ui-monospace, monospace";

  const secStep = pxPerSec < 35 ? 5 : pxPerSec < 75 ? 2 : 1;
  const maxSec = Math.ceil(width / pxPerSec);
  for (let s = 0; s <= maxSec; s += secStep) {
    const x = Math.round(s * pxPerSec) + 0.5;
    ctx.beginPath();
    ctx.moveTo(x, h - 10);
    ctx.lineTo(x, h);
    ctx.stroke();
    ctx.fillText(`${s}s`, x + 3, 11);
  }
}

function renderViewerRuler() {
  const canvas = $("viewerRulerCanvas");
  const bar = $("viewerRulerBar");
  if (!canvas || !bar) return;
  canvas.width = Math.max(200, bar.clientWidth);
  const w = canvas.width;
  const h = canvas.height;
  const total = Math.max(1, store.getTotalDuration());
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0b0f18";
  ctx.fillRect(0, 0, w, h);

  // Subtle tick marks
  ctx.strokeStyle = "#26334d";
  for (let i = 0; i <= 20; i++) {
    const x = (i / 20) * w;
    ctx.beginPath();
    ctx.moveTo(x, i % 5 === 0 ? 4 : 11);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Playhead indicator
  const px = Math.max(0, Math.min(w, (state.playheadSec / total) * w));
  ctx.fillStyle = "rgba(56, 214, 196, 0.2)";
  ctx.fillRect(0, 0, px, h);
  ctx.fillStyle = "#ff4d4f";
  ctx.fillRect(px - 1, 0, 2, h);
}

function renderTimeline() {
  const edl = store.edl;
  const headersCol = $("trackHeadersCol");
  const container = $("timelineTracksContainer");
  const totalSec = Math.max(20, store.getTotalDuration() + 8);
  const trackWidth = Math.max(900, Math.ceil(totalSec * state.pxPerSec));

  renderRuler($("timelineRulerCanvas"), totalSec, state.pxPerSec);
  renderViewerRuler();

  // Track order: Captions, V6..V1, A1..A6 (DaVinci Resolve stacking: video builds upward from V1, audio downward from A1)
  const orderedRows = [
    { key: "CAP", type: "cap", label: "ASS Cap" },
    ...[...VIDEO_TRACKS].reverse().map((k) => ({ key: k, type: "v", label: k })),
    ...AUDIO_TRACKS.map((k) => ({ key: k, type: "a", label: k }))
  ];

  headersCol.innerHTML = "";
  container.innerHTML = '<div class="playhead-line" id="timelinePlayhead"><div class="playhead-cap"></div></div>';
  container.style.width = `${trackWidth}px`;

  for (const row of orderedRows) {
    const hdr = document.createElement("div");
    hdr.className = `track-header-row track-${row.type}`;
    const trkMeta = edl.tracks[row.key];
    hdr.innerHTML = `
      <span>${row.label}</span>
      ${
        trkMeta
          ? `<div style="display:flex;gap:3px;">
               <button type="button" class="track-mini-btn${trkMeta.muted ? " on" : ""}" data-mute="${row.key}" title="Mute ${row.key}">M</button>
               <button type="button" class="track-mini-btn${trkMeta.locked ? " on" : ""}" data-lock="${row.key}" title="Lock ${row.key}">L</button>
             </div>`
          : `<span style="font-size:9.5px;color:var(--gold);">.ASS</span>`
      }
    `;
    hdr.addEventListener("click", (e) => {
      const mKey = e.target?.dataset?.mute;
      const lKey = e.target?.dataset?.lock;
      if (mKey) {
        store.commit((d) => {
          d.tracks[mKey].muted = !d.tracks[mKey].muted;
        }, { reason: "track-mute", trackManualAction: "audioEdits" });
      } else if (lKey) {
        store.commit((d) => {
          d.tracks[lKey].locked = !d.tracks[lKey].locked;
        }, { reason: "track-lock" });
      }
    });
    headersCol.appendChild(hdr);

    const lane = document.createElement("div");
    lane.className = `track-lane track-${row.type}`;
    lane.dataset.track = row.key;

    if (row.type === "cap") {
      for (const cap of edl.captions) {
        const left = Math.max(0, Number(cap.startSec) || 0) * state.pxPerSec;
        const dur = Math.max(0.2, (Number(cap.endSec) || 1) - (Number(cap.startSec) || 0));
        const width = Math.max(24, dur * state.pxPerSec);
        const el = document.createElement("div");
        el.className = `timeline-clip caption${state.selectedItemId === cap.id ? " selected" : ""}`;
        el.style.left = `${left}px`;
        el.style.width = `${width}px`;
        el.innerHTML = `<span class="clip-label">${cap.text || "Caption"}</span>`;
        el.addEventListener("mousedown", (ev) => {
          ev.stopPropagation();
          state.selectedItemId = cap.id;
          renderTimeline();
          renderInspector();
        });
        lane.appendChild(el);
      }
    } else if (row.type === "v") {
      const clips = edl.videoClips.filter((c) => c.track === row.key);
      for (const clip of clips) {
        lane.appendChild(buildClipElement(clip, false));
      }
    } else if (row.type === "a") {
      const clips = edl.audioClips.filter((c) => c.track === row.key);
      for (const clip of clips) {
        lane.appendChild(buildClipElement(clip, true));
      }
    }

    container.appendChild(lane);
  }

  updatePlayheadUi();
  updateHistoryButtons();
}

function buildClipElement(clip, isAudio) {
  const speed = Math.max(0.25, Number(clip.speed) || 1);
  const dur = Math.max(0.15, (clip.endSec - clip.startSec) / speed);
  const left = Math.max(0, clip.timelineStartSec || 0) * state.pxPerSec;
  const width = Math.max(22, dur * state.pxPerSec);

  const el = document.createElement("div");
  el.className = `timeline-clip${isAudio ? " audio" : ""}${state.selectedItemId === clip.id ? " selected" : ""}${state.activeTool === "blade" ? " blade-cursor" : ""}`;
  el.style.left = `${left}px`;
  el.style.width = `${width}px`;
  el.innerHTML = `
    <canvas class="clip-waveform" width="${Math.min(600, Math.max(40, Math.round(width)))}" height="32"></canvas>
    <span class="clip-label">${clip.name}${clip.speed !== 1 ? ` (${clip.speed.toFixed(2)}x)` : ""}${clip.zoomPunch ? " ⚡" : ""}</span>
    <div class="clip-trim-handle left" data-trim="left"></div>
    <div class="clip-trim-handle right" data-trim="right"></div>
  `;

  if (Array.isArray(clip.peaks) && clip.peaks.length > 0) {
    drawWaveformPeaks(
      el.querySelector("canvas"),
      clip.peaks,
      isAudio ? "rgba(94, 234, 212, 0.85)" : "rgba(186, 230, 253, 0.55)"
    );
  }

  el.addEventListener("mousedown", (ev) => {
    ev.stopPropagation();
    const trkLocked = store.edl.tracks[clip.track]?.locked;
    if (state.activeTool === "blade") {
      if (trkLocked) {
        showToast(`Track ${clip.track} is locked.`, "error");
        return;
      }
      const rect = $("timelineTracksContainer").getBoundingClientRect();
      const clickSec = Math.max(0, (ev.clientX - rect.left) / state.pxPerSec);
      const rightId = store.bladeSplitClip(clip.id, clickSec);
      if (rightId) {
        state.selectedItemId = rightId;
        showToast(`Blade split at ${clickSec.toFixed(2)}s`);
      }
      return;
    }

    state.selectedItemId = clip.id;
    renderInspector();
    renderTimeline();

    if (trkLocked) return;

    const trimSide = ev.target?.dataset?.trim;
    const startX = ev.clientX;
    const origStart = clip.startSec;
    const origEnd = clip.endSec;
    const origTlStart = clip.timelineStartSec || 0;
    let moved = false;

    const onMove = (moveEv) => {
      const dxSec = (moveEv.clientX - startX) / state.pxPerSec;
      if (Math.abs(dxSec) < 0.03) return;
      moved = true;
      const targetList = isAudio ? store.edl.audioClips : store.edl.videoClips;
      const liveClip = targetList.find((c) => c.id === clip.id);
      if (!liveClip) return;

      if (trimSide === "left") {
        const nextStart = Math.max(0, Math.min(origEnd - 0.25, origStart + dxSec * speed));
        liveClip.startSec = Math.round(nextStart * 1000) / 1000;
        if (liveClip.track !== "V1") {
          liveClip.timelineStartSec = Math.max(0, Math.round((origTlStart + (nextStart - origStart) / speed) * 1000) / 1000);
        }
      } else if (trimSide === "right") {
        const media = state.mediaPool.get(liveClip.mediaId);
        const maxDur = media ? media.durationSec : 300;
        const nextEnd = Math.max(origStart + 0.25, Math.min(maxDur, origEnd + dxSec * speed));
        liveClip.endSec = Math.round(nextEnd * 1000) / 1000;
      } else {
        liveClip.timelineStartSec = Math.max(0, Math.round((origTlStart + dxSec) * 1000) / 1000);
      }

      if (liveClip.track === "V1") store.compactMagneticV1();
      renderTimeline();
    };

    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      if (moved) {
        // Push undo snapshot cleanly via commit with current state preserved
        store.commit(
          (edl) => {
            const list = isAudio ? edl.audioClips : edl.videoClips;
            const c = list.find((x) => x.id === clip.id);
            if (c) c.userLocked = true;
          },
          { reason: "drag-trim", trackManualAction: "cutsTrimmed" }
        );
      }
    };

    store.snapshotForUndo();
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  });

  return el;
}

function findSelectedItem() {
  if (!state.selectedItemId) return null;
  const v = store.edl.videoClips.find((c) => c.id === state.selectedItemId);
  if (v) return { kind: "video", item: v };
  const a = store.edl.audioClips.find((c) => c.id === state.selectedItemId);
  if (a) return { kind: "audio", item: a };
  const cap = store.edl.captions.find((c) => c.id === state.selectedItemId);
  if (cap) return { kind: "caption", item: cap };
  return null;
}

function renderInspector() {
  const sel = findSelectedItem();
  const clipBox = $("inspectorClipControls");
  const capBox = $("inspectorCaptionItemBox");
  const delBtn = $("inspectorDeleteBtn");
  const titleEl = $("inspectorTitle");

  delBtn.disabled = !sel;

  if (!sel) {
    titleEl.textContent = "Inspector (Global .ASS)";
    clipBox.style.display = "none";
    capBox.style.display = "none";
  } else if (sel.kind === "caption") {
    titleEl.textContent = "Inspector — Caption";
    clipBox.style.display = "none";
    capBox.style.display = "block";
    $("inspCaptionText").value = sel.item.text || "";
    $("inspCapStart").value = Number(sel.item.startSec || 0).toFixed(2);
    $("inspCapEnd").value = Number(sel.item.endSec || 1).toFixed(2);
  } else {
    titleEl.textContent = `Inspector — ${sel.item.track} (${sel.item.name.slice(0, 14)})`;
    clipBox.style.display = "block";
    capBox.style.display = "none";
    const isAud = sel.kind === "audio";
    $("inspScale").disabled = isAud;
    $("inspPosX").disabled = isAud;
    $("inspPosY").disabled = isAud;
    $("inspOpacity").disabled = isAud;
    $("inspZoomPunch").disabled = isAud;

    $("inspScale").value = sel.item.scale ?? 1.0;
    $("inspScaleVal").textContent = `${Number(sel.item.scale ?? 1).toFixed(2)}x`;
    $("inspPosX").value = sel.item.posX ?? 0;
    $("inspPosXVal").textContent = `${Math.round(sel.item.posX ?? 0)}px`;
    $("inspPosY").value = sel.item.posY ?? 0;
    $("inspPosYVal").textContent = `${Math.round(sel.item.posY ?? 0)}px`;
    $("inspOpacity").value = sel.item.opacity ?? 1;
    $("inspOpacityVal").textContent = `${Math.round((sel.item.opacity ?? 1) * 100)}%`;
    $("inspZoomPunch").checked = Boolean(sel.item.zoomPunch);

    $("inspSpeed").value = sel.item.speed ?? 1;
    $("inspSpeedVal").textContent = `${Number(sel.item.speed ?? 1).toFixed(2)}x`;
    $("inspGainDb").value = sel.item.gainDb ?? 0;
    $("inspGainDbVal").textContent = `${Number(sel.item.gainDb ?? 0).toFixed(1)} dB`;
    $("inspMuteClip").checked = Boolean(isAud ? sel.item.mute : sel.item.muteAudio);
  }

  // Sync global caption style controls
  const st = store.edl.captionStyle;
  $("capFontName").value = st.fontName;
  $("capFontSize").value = st.fontSize;
  $("capFontSizeVal").textContent = `${st.fontSize}px`;
  $("capYPct").value = st.yPct;
  $("capYPctVal").textContent = `${st.yPct}%`;
  $("capPrimaryColor").value = st.primaryColor;
  $("capHighlightColor").value = st.highlightColor;
  $("capUppercase").checked = Boolean(st.uppercase);
}

function renderColorAndAudioPage() {
  const edl = store.edl;
  document.querySelectorAll("#lutGrid .lut-card").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.grade === edl.colorGrade);
  });
  $("colorBrightness").value = edl.colorAdjust.brightness;
  $("colorBrightnessVal").textContent = Number(edl.colorAdjust.brightness).toFixed(2);
  $("colorContrast").value = edl.colorAdjust.contrast;
  $("colorContrastVal").textContent = Number(edl.colorAdjust.contrast).toFixed(2);
  $("colorSaturation").value = edl.colorAdjust.saturation;
  $("colorSaturationVal").textContent = Number(edl.colorAdjust.saturation).toFixed(2);

  $("enableLoudnormCheck").checked = Boolean(edl.enableLoudnorm);
  $("enableDuckingCheck").checked = Boolean(edl.enableSidechainDucking);
  $("musicDuckingSlider").value = edl.musicDuckingDb;
  $("musicDuckingVal").textContent = `${edl.musicDuckingDb} dB`;

  const mixer = $("audioMixerGrid");
  if (mixer) {
    mixer.innerHTML = "";
    for (const trk of AUDIO_TRACKS) {
      const cfg = edl.tracks[trk];
      const ch = document.createElement("div");
      ch.className = "mixer-channel";
      ch.innerHTML = `
        <strong style="color:var(--accent);">${trk}</strong>
        <span style="font-size:10px;color:var(--text-muted);">${cfg.role}</span>
        <input type="range" class="mixer-fader" min="-24" max="12" step="1" value="${cfg.gainDb}" data-trk="${trk}" />
        <span style="font-family:var(--font-mono);font-size:10.5px;">${cfg.gainDb} dB</span>
        <button type="button" class="track-mini-btn${cfg.muted ? " on" : ""}" data-mute="${trk}">M</button>
      `;
      ch.querySelector("input").addEventListener("input", (e) => {
        const val = Number(e.target.value);
        store.commit((d) => {
          d.tracks[trk].gainDb = val;
        }, { reason: "mixer-gain", trackManualAction: "audioEdits" });
      });
      ch.querySelector("button").addEventListener("click", () => {
        store.commit((d) => {
          d.tracks[trk].muted = !d.tracks[trk].muted;
        }, { reason: "mixer-mute", trackManualAction: "audioEdits" });
      });
      mixer.appendChild(ch);
    }
  }
}

function renderAiCutPage() {
  const delta = store.computeEditDeltaSummary();
  const deltaStr = JSON.stringify(delta, null, 2);
  const deltaPre = $("aiCutDeltaJson");
  if (deltaPre) deltaPre.textContent = deltaStr;

  const copilotDelta = $("copilotDeltaSummary");
  if (copilotDelta) {
    copilotDelta.innerHTML = delta.hasBaseline
      ? `<strong>Post-AI Manual Edit Delta (Ultra Sync Ready):</strong> ${delta.manualEditsCount} manual tweak(s) · Splits: ${delta.cutsSplit} · Deleted: ${delta.cutsDeleted} · Avg Cut Δ: ${delta.avgCutSecDelta >= 0 ? "+" : ""}${delta.avgCutSecDelta}s · Grade: <code>${delta.preferredColorGrade}</code>`
      : `<strong>Post-AI Manual Edit Delta:</strong> Run AI Auto-Edit once to establish a baseline; subsequent manual edits automatically sync to <code>styleProfile</code> on Ultra runs.`;
  }

  // Draw combined waveform overview on AI Cut page
  const waveCanvas = $("aiCutWaveCanvas");
  if (waveCanvas) {
    const firstWithPeaks = [...state.mediaPool.values()].find((m) => m.peaks && m.peaks.length > 0);
    if (firstWithPeaks) {
      drawWaveformPeaks(waveCanvas, firstWithPeaks.peaks, "#38d6c4");
    }
  }

  const list = $("aiCutSummaryList");
  if (list) {
    const v1 = store.edl.videoClips.filter((c) => c.track === "V1");
    if (!v1.length && !store.edl.captions.length) {
      list.innerHTML = "Import media and run AI Auto-Edit (or cut manually on Edit) to review cuts and kinetic captions.";
    } else {
      list.innerHTML = v1
        .map(
          (c, i) =>
            `<div style="padding:6px 8px;background:var(--bg-panel-alt);border:1px solid var(--border);border-radius:6px;display:flex;justify-content:space-between;">
              <span><strong>Cut ${i + 1}:</strong> ${c.name} [${c.startSec.toFixed(2)}s &rarr; ${c.endSec.toFixed(2)}s]</span>
              <span style="font-family:var(--font-mono);color:var(--accent);">${c.speed}x${c.zoomPunch ? " · Zoom Punch" : ""}</span>
            </div>`
        )
        .join("");
    }
  }
}

function updateHistoryButtons() {
  $("undoBtn").disabled = !store.canUndo();
  $("redoBtn").disabled = !store.canRedo();
  $("historyBadge").textContent = `${store.undoStack.length} / ${MAX_UNDO_STEPS}`;
}

function updatePlayheadUi() {
  const fps = store.edl.fps || 60;
  const total = store.getTotalDuration();
  $("timecodeDisplay").textContent = formatTimecode(state.playheadSec, fps);
  $("durationDisplay").textContent = `DUR ${formatTimecode(total, fps)}`;
  $("shuttleSpeedBadge").textContent = `${state.shuttleSpeed}x`;
  $("playPauseBtn").textContent = state.shuttleSpeed !== 0 ? "⏸ Pause" : "▶ Play";

  const ph = $("timelinePlayhead");
  if (ph) {
    ph.style.left = `${Math.max(0, state.playheadSec * state.pxPerSec)}px`;
  }
  renderViewerRuler();
}

// ============================================================================
// Playback Loop (J / K / L Shuttle + Synchronized Video/Audio)
// ============================================================================
function getActiveVideoClipsAt(sec) {
  const edl = store.edl;
  const active = [];
  for (const clip of edl.videoClips) {
    if (edl.tracks[clip.track]?.muted) continue;
    const speed = Math.max(0.25, Number(clip.speed) || 1);
    const dur = (clip.endSec - clip.startSec) / speed;
    const t0 = clip.timelineStartSec || 0;
    if (sec >= t0 && sec < t0 + dur) {
      active.push(clip);
    }
  }
  // Sort bottom-to-top (V1 first, then V2..V6)
  active.sort((a, b) => Number(a.track.slice(1)) - Number(b.track.slice(1)));
  return active;
}

function syncMediaPlaybackAt(sec, isPlaying) {
  const activeVideo = getActiveVideoClipsAt(sec);
  const activeIds = new Set(activeVideo.map((c) => c.mediaId));

  for (const clip of activeVideo) {
    const el = state.mediaElements.get(clip.mediaId);
    if (!el || el.tagName !== "VIDEO") continue;
    const speed = Math.max(0.25, Number(clip.speed) || 1);
    const targetSrcSec = clip.startSec + (sec - (clip.timelineStartSec || 0)) * speed;
    if (Math.abs((el.currentTime || 0) - targetSrcSec) > (isPlaying ? 0.28 : 0.06)) {
      try {
        el.currentTime = Math.max(0, targetSrcSec);
      } catch {
        // Ignore seek before metadata ready
      }
    }
    el.muted = Boolean(clip.muteAudio || store.edl.tracks.A1?.muted || state.shuttleSpeed < 0);
    if (isPlaying && state.shuttleSpeed > 0) {
      el.playbackRate = Math.min(4, Math.max(0.25, speed * state.shuttleSpeed));
      if (el.paused) el.play().catch(() => {});
    } else if (!el.paused) {
      el.pause();
    }
  }

  // Pause non-active video elements
  for (const [mediaId, el] of state.mediaElements.entries()) {
    if (el.tagName === "VIDEO" && !activeIds.has(mediaId) && !el.paused) {
      el.pause();
    }
  }

  return activeVideo;
}

function animationTick(ts) {
  if (!state.lastFrameTs) state.lastFrameTs = ts;
  const dt = Math.min(0.1, (ts - state.lastFrameTs) / 1000);
  state.lastFrameTs = ts;

  const total = store.getTotalDuration();
  if (state.shuttleSpeed !== 0 && total > 0) {
    state.playheadSec += dt * state.shuttleSpeed;
    if (state.playheadSec >= total) {
      state.playheadSec = total;
      state.shuttleSpeed = 0;
    } else if (state.playheadSec < 0) {
      state.playheadSec = 0;
      state.shuttleSpeed = 0;
    }
    updatePlayheadUi();
  }

  const activeClips = syncMediaPlaybackAt(state.playheadSec, state.shuttleSpeed !== 0);
  if (viewerRenderer) {
    viewerRenderer.renderFrame(activeClips, store.edl, state.playheadSec);
  }

  requestAnimationFrame(animationTick);
}

function shuttleJ() {
  if (state.shuttleSpeed > 0) state.shuttleSpeed = -1;
  else if (state.shuttleSpeed === 0) state.shuttleSpeed = -1;
  else if (state.shuttleSpeed === -1) state.shuttleSpeed = -2;
  else state.shuttleSpeed = -4;
  updatePlayheadUi();
}

function shuttleK() {
  state.shuttleSpeed = 0;
  updatePlayheadUi();
}

function shuttleL() {
  if (state.shuttleSpeed < 0) state.shuttleSpeed = 1;
  else if (state.shuttleSpeed === 0) state.shuttleSpeed = 1;
  else if (state.shuttleSpeed === 1) state.shuttleSpeed = 2;
  else state.shuttleSpeed = 4;
  updatePlayheadUi();
}

function togglePlayPause() {
  state.shuttleSpeed = state.shuttleSpeed === 0 ? 1 : 0;
  updatePlayheadUi();
}

// ============================================================================
// Taxtron Cloud AI Auto-Edit (https://taxtron.in/api/auto-edit + Bearer Token)
// ============================================================================
function setSelectedTier(tier) {
  if (!TIER_META[tier]) return;
  state.selectedTier = tier;
  document.querySelectorAll(".tier-option").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tier === tier);
  });
  $("aiCutTierBadge").textContent = TIER_META[tier].label;
}

async function runCloudAiAutoEdit(promptOverride = null) {
  if (state.isAiRunning) return;
  const videoAssets = [...state.mediaPool.values()].filter((m) => m.kind === "video");
  if (!videoAssets.length) {
    showToast("Import at least one local video clip before running Cloud AI Auto-Edit.", "error");
    return;
  }

  const tier = state.selectedTier;
  const token = await walletClient.getBearerToken();
  if (!token && (tier === "pro" || tier === "ultra")) {
    showToast(`Sign in with Firebase Auth first to run ${TIER_META[tier].label}.`, "error");
    return;
  }

  state.isAiRunning = true;
  $("copilotRunAiBtn").disabled = true;
  $("aiCutRunBtn").disabled = true;
  $("aiCutStatusBadge").textContent = `Running ${TIER_META[tier].label}...`;

  try {
    const promptText =
      (promptOverride !== null ? promptOverride : $("copilotPromptInput").value || $("aiCutPromptInput").value || "").trim();

    let offset = 0;
    const clipsManifest = videoAssets.map((m) => {
      const entry = {
        clipId: m.id,
        fileName: m.name,
        durationSec: Math.max(0.5, Number(m.durationSec) || 5),
        width: m.width || 1080,
        height: m.height || 1920,
        audioOffsetSec: offset
      };
      offset += entry.durationSec;
      return entry;
    });

    const firstAudioClip = videoAssets.find((m) => m.audioBase64);
    const runId = `desktop_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    const editDeltaSummary = store.computeEditDeltaSummary();

    const payload = {
      clipsManifest,
      prompt: promptText,
      aspectRatio: store.edl.aspectRatio,
      tier,
      runId,
      uid: walletClient.user?.uid || "",
      audioBase64: firstAudioClip ? firstAudioClip.audioBase64 : null,
      audioMimeType: "audio/mpeg",
      audioSampleRate: 16000,
      audioDurationSec: firstAudioClip ? firstAudioClip.durationSec : offset,
      ...(tier === "ultra" ? { editDeltaSummary, styleProfile: walletClient.wallet.styleProfile } : {})
    };

    const headers = {
      "Content-Type": "application/json",
      "X-Taxtron-Tier": tier,
      "X-Taxtron-Run-Id": runId
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(`${AI_API_BASE}/auto-edit`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));

    if (res.status === 402) {
      showToast(
        `Insufficient credits for ${tier}: needs ${data.required ?? TIER_META[tier].cost} cr, balance is ${data.balance ?? 0} cr.`,
        "error"
      );
      $("aiCutStatusBadge").textContent = "HTTP 402 — Top Up Required";
      return;
    }

    if (!res.ok) {
      throw new Error(data.error || `AI Director failed (HTTP ${res.status})`);
    }

    if (data.wallet || data.styleProfile) {
      walletClient.applyServerWalletUpdate(data.wallet, data.styleProfile);
    }

    if (data.edl) {
      store.applyAiDirectorEdl(data.edl, state.mediaPool);
      state.lastAiRunId = runId;
      state.playheadSec = 0;
      showToast(
        `AI Cut applied (${data.model || tier})${data.usedCreatorDna ? " + Creator DNA synced" : ""}!`
      );
      $("aiCutStatusBadge").textContent = `Done (${data.model || tier})`;
    }
  } catch (err) {
    showToast(`Cloud AI error: ${err?.message || err}`, "error");
    $("aiCutStatusBadge").textContent = "Error";
  } finally {
    state.isAiRunning = false;
    $("copilotRunAiBtn").disabled = false;
    $("aiCutRunBtn").disabled = false;
  }
}

// ============================================================================
// Deliver: Zero-Credit Bundled Local FFmpeg Render
// ============================================================================
async function startLocalDeliverRender() {
  if (state.isRendering) return;
  if (!store.edl.videoClips.length) {
    showToast("Add at least one video clip to the timeline before rendering.", "error");
    return;
  }

  let outputPath = $("deliverOutputPath").value.trim();
  if (!outputPath) {
    const safeTitle = (store.edl.projectTitle || "Taxtron_Export").replace(/[^a-zA-Z0-9_-]+/g, "_");
    outputPath = await pickExportOutputPath(`${safeTitle}_${$("deliverResolution").value}p.mp4`);
    if (!outputPath) return;
    $("deliverOutputPath").value = outputPath;
  }

  if (!isTauriRuntime()) {
    appendLog(
      "deliverConsoleLog",
      "Browser Preview Mode: Launch the Windows desktop app to invoke the bundled local FFmpeg sidecar (0 credits)."
    );
    showToast("Run inside Taxtron Desktop app to execute local FFmpeg render.", "error");
    return;
  }

  const resH = Number($("deliverResolution").value) || 1080;
  const fps = Number($("deliverFps").value) || 60;
  const dims = getAspectDimensions(store.edl.aspectRatio, resH);

  store.commit((d) => {
    d.burnCaptions = $("deliverBurnCaptions").checked;
  }, { skipUndo: true });

  const renderPayload = store.toRustRenderPayload({
    width: dims.width,
    height: dims.height,
    fps
  });

  state.isRendering = true;
  $("startLocalRenderBtn").disabled = true;
  $("cancelLocalRenderBtn").disabled = false;
  $("deliverProgressFill").style.width = "2%";
  $("deliverProgressPct").textContent = "2.0%";
  $("deliverProgressMeta").textContent = "Starting local FFmpeg...";
  appendLog(
    "deliverConsoleLog",
    `Starting 0-credit local render -> ${outputPath} (${dims.width}×${dims.height} @ ${fps}fps, loudnorm=${renderPayload.enableLoudnorm}, sidechainDucking=${renderPayload.enableSidechainDucking})`
  );

  try {
    const outcome = await renderTimelineEdl(renderPayload, outputPath);
    $("deliverProgressFill").style.width = "100%";
    $("deliverProgressPct").textContent = "100.0%";
    $("deliverProgressMeta").textContent = `Complete (${outcome.encoder})`;
    appendLog("deliverConsoleLog", `Render complete! ${JSON.stringify(outcome)}`);
    showToast(`Local export complete (${outcome.encoder}, 0 credits)!`);
  } catch (err) {
    $("deliverProgressMeta").textContent = "Failed / Canceled";
    appendLog("deliverConsoleLog", `Render error: ${err}`);
    showToast(`Local render failed: ${err}`, "error");
  } finally {
    state.isRendering = false;
    $("startLocalRenderBtn").disabled = false;
    $("cancelLocalRenderBtn").disabled = true;
  }
}

// ============================================================================
// Page Switching & Event Wiring
// ============================================================================
function switchPage(pageKey) {
  state.activePage = pageKey;
  document.querySelectorAll(".page").forEach((p) => {
    p.classList.toggle("active", p.dataset.page === pageKey);
  });
  document.querySelectorAll(".page-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.target === pageKey);
  });
  if (pageKey === "edit" && viewerRenderer) {
    viewerRenderer.resizeForAspect(store.edl.aspectRatio);
    renderTimeline();
  } else if (pageKey === "color") {
    renderColorAndAudioPage();
  } else if (pageKey === "aicut") {
    renderAiCutPage();
  } else if (pageKey === "media") {
    renderMediaViews();
  }
}

function setActiveTool(tool) {
  state.activeTool = tool;
  $("toolSelectBtn").classList.toggle("btn-active", tool === "select");
  $("toolBladeBtn").classList.toggle("btn-active", tool === "blade");
  renderTimeline();
}

function wireEvents() {
  // 5-Tab Bottom Workspace Switcher
  document.querySelectorAll(".page-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchPage(btn.dataset.target));
  });

  // Top-Left Dock Sub-Tabs (Media Pool / AI Copilot)
  document.querySelectorAll(".dock-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeDock = btn.dataset.dock;
      document.querySelectorAll(".dock-tab").forEach((t) => t.classList.toggle("active", t === btn));
      document.querySelectorAll(".dock-pane").forEach((p) => p.classList.toggle("active", p.id === `dock-${btn.dataset.dock}`));
    });
  });

  // Project Title & Aspect Ratio
  $("projectTitleInput").addEventListener("change", (e) => {
    store.commit((d) => {
      d.projectTitle = e.target.value.trim() || "Untitled Taxtron Cut";
    }, { reason: "title" });
  });

  $("aspectSelect").addEventListener("change", (e) => {
    const ar = e.target.value;
    const dims = getAspectDimensions(ar, 1080);
    store.commit((d) => {
      d.aspectRatio = ar;
      d.width = dims.width;
      d.height = dims.height;
    }, { reason: "aspect" });
    viewerRenderer?.resizeForAspect(ar);
  });

  $("toggleSafeGuidesBtn").addEventListener("click", () => {
    state.showSafeGuides = !state.showSafeGuides;
    $("toggleSafeGuidesBtn").classList.toggle("btn-active", state.showSafeGuides);
  });

  // Undo / Redo (100 steps)
  $("undoBtn").addEventListener("click", () => store.undo());
  $("redoBtn").addEventListener("click", () => store.redo());

  // Media Import buttons
  $("topImportBtn").addEventListener("click", importLocalMedia);
  $("editImportBtn").addEventListener("click", importLocalMedia);
  $("mediaImportBtn").addEventListener("click", importLocalMedia);
  $("mediaAddAllV1Btn").addEventListener("click", () => {
    let added = 0;
    for (const m of state.mediaPool.values()) {
      if (m.kind === "video") {
        store.addMediaToTimeline(m, "V1");
        added += 1;
      }
    }
    showToast(added ? `Appended ${added} video clip(s) to V1.` : "No video clips in Media Pool.");
  });

  // Add manual caption cue at playhead
  $("addCaptionBtn").addEventListener("click", () => {
    const t0 = Math.round(state.playheadSec * 100) / 100;
    const id = nextId("cap");
    store.commit((d) => {
      d.captions.push({
        id,
        startSec: t0,
        endSec: Math.round((t0 + 2.5) * 100) / 100,
        text: "NEW KINETIC CAPTION",
        words: [],
        userLocked: true
      });
    }, { reason: "add-caption", trackManualAction: "captionEdits" });
    state.selectedItemId = id;
    renderInspector();
    renderTimeline();
  });

  // Transport controls
  $("stepBackBtn").addEventListener("click", () => {
    state.playheadSec = 0;
    state.shuttleSpeed = 0;
    updatePlayheadUi();
  });
  $("shuttleRevBtn").addEventListener("click", shuttleJ);
  $("playPauseBtn").addEventListener("click", togglePlayPause);
  $("shuttleFwdBtn").addEventListener("click", shuttleL);

  // Viewer Ruler & Timeline Ruler scrubbing
  const bindScrub = (el, calcSec) => {
    el.addEventListener("mousedown", (ev) => {
      const apply = (e) => {
        state.playheadSec = Math.max(0, calcSec(e));
        updatePlayheadUi();
      };
      apply(ev);
      const onMove = (m) => apply(m);
      const onUp = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    });
  };

  bindScrub($("viewerRulerBar"), (e) => {
    const rect = $("viewerRulerBar").getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    return frac * Math.max(1, store.getTotalDuration());
  });

  bindScrub($("timelineRuler"), (e) => {
    const rect = $("timelineTracksContainer").getBoundingClientRect();
    return (e.clientX - rect.left) / state.pxPerSec;
  });

  // Sync vertical scrolling between track headers & timeline lanes
  $("timelineScroll").addEventListener("scroll", (e) => {
    $("trackHeadersCol").scrollTop = e.target.scrollTop;
  });

  // Timeline Tools & Zoom
  $("toolSelectBtn").addEventListener("click", () => setActiveTool("select"));
  $("toolBladeBtn").addEventListener("click", () => setActiveTool("blade"));
  $("timelineZoomSlider").addEventListener("input", (e) => {
    state.pxPerSec = Number(e.target.value) || 65;
    renderTimeline();
  });

  $("splitAtPlayheadBtn").addEventListener("click", () => {
    const active = findSelectedItem();
    let targetId = active && (active.kind === "video" || active.kind === "audio") ? active.item.id : null;
    if (!targetId) {
      const under = getActiveVideoClipsAt(state.playheadSec)[0];
      if (under) targetId = under.id;
    }
    if (!targetId) {
      showToast("Move playhead over a clip to split.", "error");
      return;
    }
    const rightId = store.bladeSplitClip(targetId, state.playheadSec);
    if (rightId) {
      state.selectedItemId = rightId;
      showToast(`Split clip at ${state.playheadSec.toFixed(2)}s`);
    }
  });

  // Context-Aware Inspector Controls
  $("inspectorDeleteBtn").addEventListener("click", () => {
    if (!state.selectedItemId) return;
    store.deleteItem(state.selectedItemId);
    state.selectedItemId = null;
    renderInspector();
  });

  const bindClipProp = (inputId, prop, parseFn, manualAction) => {
    $(inputId).addEventListener("input", (e) => {
      const sel = findSelectedItem();
      if (!sel || sel.kind === "caption") return;
      const val = parseFn(e.target);
      store.commit((d) => {
        const list = sel.kind === "audio" ? d.audioClips : d.videoClips;
        const c = list.find((x) => x.id === sel.item.id);
        if (c) {
          c[prop] = val;
          c.userLocked = true;
        }
      }, { reason: "inspector", trackManualAction: manualAction });
    });
  };

  bindClipProp("inspScale", "scale", (t) => Number(t.value), "transformEdits");
  bindClipProp("inspPosX", "posX", (t) => Number(t.value), "transformEdits");
  bindClipProp("inspPosY", "posY", (t) => Number(t.value), "transformEdits");
  bindClipProp("inspOpacity", "opacity", (t) => Number(t.value), "transformEdits");
  bindClipProp("inspZoomPunch", "zoomPunch", (t) => Boolean(t.checked), "transformEdits");
  bindClipProp("inspSpeed", "speed", (t) => Number(t.value), "speedEdits");
  bindClipProp("inspGainDb", "gainDb", (t) => Number(t.value), "audioEdits");
  $("inspMuteClip").addEventListener("change", (e) => {
    const sel = findSelectedItem();
    if (!sel || sel.kind === "caption") return;
    store.commit((d) => {
      if (sel.kind === "audio") {
        const c = d.audioClips.find((x) => x.id === sel.item.id);
        if (c) c.mute = e.target.checked;
      } else {
        const c = d.videoClips.find((x) => x.id === sel.item.id);
        if (c) c.muteAudio = e.target.checked;
      }
    }, { reason: "mute", trackManualAction: "audioEdits" });
  });

  // Caption cue editor
  const updateSelectedCaption = () => {
    const sel = findSelectedItem();
    if (!sel || sel.kind !== "caption") return;
    store.commit((d) => {
      const cap = d.captions.find((x) => x.id === sel.item.id);
      if (!cap) return;
      cap.text = $("inspCaptionText").value;
      cap.startSec = Math.max(0, Number($("inspCapStart").value) || 0);
      cap.endSec = Math.max(cap.startSec + 0.2, Number($("inspCapEnd").value) || cap.startSec + 1);
      cap.words = [];
      cap.userLocked = true;
    }, { reason: "caption-edit", trackManualAction: "captionEdits" });
  };
  $("inspCaptionText").addEventListener("change", updateSelectedCaption);
  $("inspCapStart").addEventListener("change", updateSelectedCaption);
  $("inspCapEnd").addEventListener("change", updateSelectedCaption);

  // Global .ass Caption Style controls
  const bindCapStyle = (id, key, parseFn) => {
    $(id).addEventListener("input", (e) => {
      store.commit((d) => {
        d.captionStyle[key] = parseFn(e.target);
      }, { reason: "caption-style", trackManualAction: "captionEdits" });
    });
  };
  bindCapStyle("capFontName", "fontName", (t) => t.value);
  bindCapStyle("capFontSize", "fontSize", (t) => Number(t.value));
  bindCapStyle("capYPct", "yPct", (t) => Number(t.value));
  bindCapStyle("capPrimaryColor", "primaryColor", (t) => t.value);
  bindCapStyle("capHighlightColor", "highlightColor", (t) => t.value);
  bindCapStyle("capUppercase", "uppercase", (t) => Boolean(t.checked));

  // Color & Audio page controls
  document.querySelectorAll("#lutGrid .lut-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.commit((d) => {
        d.colorGrade = btn.dataset.grade;
      }, { reason: "color-grade", trackManualAction: "colorEdits" });
    });
  });

  const bindColorAdj = (id, key) => {
    $(id).addEventListener("input", (e) => {
      store.commit((d) => {
        d.colorAdjust[key] = Number(e.target.value);
      }, { reason: "color-adj", trackManualAction: "colorEdits" });
    });
  };
  bindColorAdj("colorBrightness", "brightness");
  bindColorAdj("colorContrast", "contrast");
  bindColorAdj("colorSaturation", "saturation");

  $("resetColorBtn").addEventListener("click", () => {
    store.commit((d) => {
      d.colorGrade = "none";
      d.colorAdjust = { brightness: 0, contrast: 1.0, saturation: 1.0 };
    }, { reason: "color-reset", trackManualAction: "colorEdits" });
  });

  $("enableLoudnormCheck").addEventListener("change", (e) => {
    store.commit((d) => {
      d.enableLoudnorm = e.target.checked;
    }, { reason: "loudnorm", trackManualAction: "audioEdits" });
  });
  $("enableDuckingCheck").addEventListener("change", (e) => {
    store.commit((d) => {
      d.enableSidechainDucking = e.target.checked;
    }, { reason: "ducking", trackManualAction: "audioEdits" });
  });
  $("musicDuckingSlider").addEventListener("input", (e) => {
    store.commit((d) => {
      d.musicDuckingDb = Number(e.target.value);
    }, { reason: "ducking-db", trackManualAction: "audioEdits" });
  });

  // Tier selectors (Copilot Dock & AI Cut page stay synchronized)
  document.querySelectorAll(".tier-option").forEach((btn) => {
    btn.addEventListener("click", () => setSelectedTier(btn.dataset.tier));
  });

  // Cloud AI Auto-Edit buttons
  $("copilotRunAiBtn").addEventListener("click", () => runCloudAiAutoEdit($("copilotPromptInput").value));
  $("aiCutRunBtn").addEventListener("click", () => runCloudAiAutoEdit($("aiCutPromptInput").value));

  // Firebase Auth Sign-In / Sign-Out
  const handleAuthClick = async () => {
    try {
      if (walletClient.user) {
        await walletClient.signOut();
        showToast("Signed out (offline NLE mode still active).");
      } else {
        if (walletClient.signInPending) {
          showToast("Complete Google Sign-In in the browser window that just opened.");
          return;
        }
        if (isTauriRuntime()) {
          showToast("Opening Google Sign-In in your default browser...");
        }
        const signedInUser = await walletClient.signIn();
        if (signedInUser) {
          showToast(`Signed in as ${signedInUser.email || signedInUser.displayName || "Creator"}.`);
        }
      }
    } catch (err) {
      const msg = err?.message || String(err || "Authentication failed.");
      if (/popup-closed-by-user|canceled/i.test(msg)) {
        showToast("Google Sign-In canceled.");
      } else {
        showToast(msg, "error");
      }
    }
  };
  $("authActionBtn").addEventListener("click", handleAuthClick);
  $("copilotSignInBtn").addEventListener("click", handleAuthClick);
  $("aiCutSignInBtn").addEventListener("click", handleAuthClick);

  // Deliver page controls
  $("chooseOutputPathBtn").addEventListener("click", async () => {
    const safeTitle = (store.edl.projectTitle || "Taxtron_Export").replace(/[^a-zA-Z0-9_-]+/g, "_");
    const chosen = await pickExportOutputPath(`${safeTitle}_${$("deliverResolution").value}p.mp4`);
    if (chosen) $("deliverOutputPath").value = chosen;
  });
  $("startLocalRenderBtn").addEventListener("click", startLocalDeliverRender);
  $("cancelLocalRenderBtn").addEventListener("click", async () => {
    const killed = await cancelLocalRender();
    appendLog("deliverConsoleLog", killed ? "Active local FFmpeg render canceled." : "No active render.");
  });
  $("clearRenderLogBtn").addEventListener("click", () => {
    $("deliverConsoleLog").textContent = "Console cleared.";
  });

  // Keyboard shortcuts (J/K/L playback, B blade cut, V select, Ctrl+Z / Ctrl+Shift+Z Undo/Redo, Space, Delete)
  window.addEventListener("keydown", (e) => {
    const tag = (e.target?.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;

    const key = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && key === "z") {
      e.preventDefault();
      if (e.shiftKey) store.redo();
      else store.undo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && key === "y") {
      e.preventDefault();
      store.redo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && key === "b") {
      e.preventDefault();
      $("splitAtPlayheadBtn").click();
      return;
    }

    if (key === "j") {
      e.preventDefault();
      shuttleJ();
    } else if (key === "k") {
      e.preventDefault();
      shuttleK();
    } else if (key === "l") {
      e.preventDefault();
      shuttleL();
    } else if (e.code === "Space") {
      e.preventDefault();
      togglePlayPause();
    } else if (key === "b") {
      e.preventDefault();
      setActiveTool("blade");
      showToast("Blade Cut Tool (B) active — click any clip to split.");
    } else if (key === "v") {
      e.preventDefault();
      setActiveTool("select");
    } else if (key === "delete" || key === "backspace") {
      if (state.selectedItemId) {
        e.preventDefault();
        store.deleteItem(state.selectedItemId);
        state.selectedItemId = null;
        renderInspector();
      }
    }
  });

  window.addEventListener("resize", () => {
    viewerRenderer?.resizeForAspect(store.edl.aspectRatio);
    renderViewerRuler();
  });
}

// ============================================================================
// Bootstrap Desktop Workstation v1.1.0
// ============================================================================
async function bootstrap() {
  viewerRenderer = new ProgramViewerRenderer($("programGlCanvas"), $("programOverlayCanvas"));
  viewerRenderer.resizeForAspect(store.edl.aspectRatio);

  wireEvents();

  store.subscribe(() => {
    renderTimeline();
    renderInspector();
    renderColorAndAudioPage();
    renderAiCutPage();
    updatePlayheadUi();
  });

  walletClient.subscribe((snap) => {
    const balText = snap.wallet.balance !== null ? `${snap.wallet.balance} cr` : "-- cr";
    $("copilotWalletBalance").textContent = balText;
    $("aiCutWalletBalance").textContent = balText;

    if (snap.user) {
      $("topWalletBadge").textContent = `Wallet: ${balText}`;
      $("authActionBtn").textContent = "Sign Out";
      $("copilotSignInBtn").textContent = "Sign Out";
      $("aiCutSignInBtn").textContent = "Sign Out";
      $("copilotAuthStatus").textContent = snap.user.email || snap.user.displayName;
      $("aiCutUltraStatus").textContent = snap.wallet.ultraUnlocked ? "Ultra Unlocked" : "Standard";
    } else if (snap.signInPending) {
      $("topWalletBadge").textContent = "Sign-In Pending...";
      $("authActionBtn").textContent = "Complete in Browser...";
      $("copilotSignInBtn").textContent = "Waiting...";
      $("aiCutSignInBtn").textContent = "Waiting...";
      $("copilotAuthStatus").textContent = "Check Browser";
    } else {
      $("topWalletBadge").textContent = snap.offline ? "Offline NLE Mode" : "Wallet: Sign In";
      $("authActionBtn").textContent = "Sign In (Cloud AI)";
      $("copilotSignInBtn").textContent = "Sign In";
      $("aiCutSignInBtn").textContent = "Sign In";
      $("copilotAuthStatus").textContent = snap.offline ? "Offline Mode" : "Signed Out";
    }
    $("aiCutDnaJson").textContent = JSON.stringify(snap.wallet.styleProfile || {}, null, 2);
  });

  // Connect Tauri v2 Desktop Runtime & FFmpeg progress listener
  try {
    const info = await getDesktopInfo();
    state.desktopInfo = info;
    $("runtimeBadge").textContent = isTauriRuntime() ? `Tauri v2 · v${info.version}` : `Web Preview · v${info.version}`;
    $("encoderBadge").textContent = `HW: ${info.encoder || "libx264"}`;
    $("mediaHwLabel").textContent = `${info.encoder || "libx264"} (auto-detected)`;
    if (info.proxyDir) $("proxyDirLabel").textContent = info.proxyDir;
  } catch (err) {
    $("runtimeBadge").textContent = "Offline NLE v1.1.0";
    appendLog("deliverConsoleLog", `Desktop info note: ${err}`);
  }

  await listenEvent("ffmpeg-progress", (payload) => {
    if (payload && typeof payload === "object") {
      if (payload.stage === "proxy") {
        appendLog("mediaIngestLog", payload.line || JSON.stringify(payload));
      } else {
        const pct = Math.max(0, Math.min(100, Number(payload.percent) || 0));
        $("deliverProgressFill").style.width = `${pct}%`;
        $("deliverProgressPct").textContent = `${pct.toFixed(1)}%`;
        $("deliverProgressMeta").textContent = `${payload.speed || ""} · ${payload.fps ? `${payload.fps} fps` : ""}`.trim() || "Encoding...";
        if (payload.line) appendLog("deliverConsoleLog", payload.line);
      }
    } else if (payload) {
      appendLog("deliverConsoleLog", String(payload));
    }
  });

  await listenEvent("ffmpeg-terminated", (payload) => {
    appendLog("deliverConsoleLog", `[ffmpeg-terminated] ${JSON.stringify(payload)}`);
  });

  // Initialize Firebase wallet lazily (non-blocking for instant offline boot)
  walletClient.init();

  renderMediaViews();
  renderTimeline();
  renderInspector();
  renderColorAndAudioPage();
  renderAiCutPage();
  requestAnimationFrame(animationTick);
}

bootstrap();
