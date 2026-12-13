import {
  EdlStore,
  VIDEO_TRACKS,
  AUDIO_TRACKS,
  MAX_UNDO_STEPS,
  ASPECT_PRESETS,
  nextId,
  rollInPlace,
  slideInPlace
} from "./edl-store.js";
import { resolveClipProps, clipTimelineDuration, allKeyTimes, setKeyframe, clipLocalTime } from "./keyframes.js";
import { transitionVisual, drawMotionGraphics } from "./transitions-mg.js";
import { createDeckPool } from "./playback-decks.js";
import { drawCaptions } from "./captions-engine.js";
import { normalizeBgKey, rgbToUv, hexToRgb, keyImageData } from "./bg-key-core.js";
import { installBelvoidStudio } from "./belvoid-studio.js";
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
  extractBrowserPeaksFallback,
  createSampleProjectClip,
  saveTempAudioAsset,
  revealInExplorer,
  listenDragDrop,
  pickLocalPackPath,
  loadLocalEditorPack,
  openExternalUrl,
  APP_VERSION
} from "./tauri-bridge.js";
import { FirebaseWalletClient, AI_API_BASE } from "./firebase-wallet.js";
import { autoCutEstimate, AUTO_CUT_CREDITS, AUTO_CUT_CAP_INR } from "./ai-prices.js";
import {
  BUILTIN_EDITOR_PACKS,
  applyEditorPackToStore,
  fetchGitHubEditorPack,
  parseLocalEditorPackPayload
} from "./editor-packs.js";
import {
  searchCommercialSafeAssets,
  cacheFetchedAssetToLocal,
  getSavedAssetApiKeys,
  saveAssetApiKeys
} from "./asset-fetcher.js";

const store = new EdlStore();
const walletClient = new FirebaseWalletClient();
const UI_MODE_STORAGE_KEY = "taxtron_ui_mode";

function readInitialUiMode() {
  try {
    return localStorage.getItem(UI_MODE_STORAGE_KEY) === "pro" ? "pro" : "creator";
  } catch {
    return "creator";
  }
}

const state = {
  uiMode: readInitialUiMode(),
  activePage: "edit",
  activeDock: "pool",
  activeTool: "select", // "select" | "blade" | "slip"
  selectedTier: "essential", // "essential" | "pro" | "ultra"
  selectedItemId: null,
  selectedMediaId: null,
  showSafeGuides: true,
  pxPerSec: 65,
  playheadSec: 0,
  shuttleSpeed: 0, // 0 paused, +1/+2/+4 forward, -1/-2/-4 reverse
  isRendering: false,
  isAiRunning: false,
  isImporting: false,
  onboardingDismissed: false,
  hasRunAiCut: false,
  hasExportedMp4: false,
  lastExportPath: "",
  lastApiRecovery: null,
  desktopInfo: null,
  editorPacks: [...BUILTIN_EDITOR_PACKS],
  activePackId: BUILTIN_EDITOR_PACKS[0].id,
  assetResults: [],
  isAssetSearching: false,
  mediaPool: new Map(), // id -> media asset
  mediaElements: new Map(), // id -> HTMLVideoElement | HTMLImageElement | HTMLAudioElement
  lastFrameTs: 0,
  lastAiRunId: null,
  lastTranscript: "",
  timelineInitialScrolled: false
};

// Host object shared with the Belvoid Studio modules (`studioHost.ai` = AI Studio, set on install).
let studioHost = null;

// AI Auto-Cut tiers. With a plan (₹150 / ₹200) a run costs the real provider price from the AI
// balance (estimate from ai-prices.js); without one, the welcome credits pay the old fixed price.
const TIER_META = {
  essential: { name: "Essential", short: "Essential", cost: AUTO_CUT_CREDITS.essential },
  pro: { name: "Pro Studio", short: "Pro Studio", cost: AUTO_CUT_CREDITS.pro },
  ultra: { name: "Ultra Self-Evolving", short: "Ultra", cost: AUTO_CUT_CREDITS.ultra }
};
function hasAiPlan() {
  return Boolean(studioHost?.ownAi?.atCost);
}
function tierPrice(tier) {
  return hasAiPlan() ? `${autoCutEstimate(tier).text} at cost` : `${TIER_META[tier].cost} cr`;
}
function tierLabel(tier, short = false) {
  return `${short ? TIER_META[tier].short : TIER_META[tier].name} • ${tierPrice(tier)}`;
}
function refreshTierLabels() {
  document.querySelectorAll(".tier-option[data-tier]").forEach((btn) => {
    const t = btn.dataset.tier;
    const el = btn.querySelector(".tier-cost");
    if (TIER_META[t] && el) el.textContent = el.hasAttribute("data-price-only") ? tierPrice(t) : tierLabel(t, true);
    if (TIER_META[t]) btn.title = hasAiPlan() ? `Real provider price, never more than ₹${AUTO_CUT_CAP_INR} a run, from your AI balance` : `${TIER_META[t].cost} welcome credits a run. Unlock AI at real prices on belvoid.com/pricing`;
  });
  if ($("aiCutTierBadge") && TIER_META[state.selectedTier]) $("aiCutTierBadge").textContent = tierLabel(state.selectedTier);
  if ($("aiCutUltraStatus")) $("aiCutUltraStatus").textContent = hasAiPlan() ? (studioHost?.byok?.plan === "own_ai" ? "Your own AI" : "AI at cost") : !walletClient?.user ? "Signed out" : "Welcome credits";
}

const $ = (id) => document.getElementById(id);

function escapeHtml(raw) {
  return String(raw ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 45_000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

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
  // `resHeight` is the delivery class (720 / 1080 / 2160) = the frame's SHORT side.
  const h = Number(resHeight) || 1080;
  const even = (n) => Math.round(n / 2) * 2;
  if (aspectRatio === "16:9") {
    return { width: even((h * 16) / 9), height: h };
  }
  if (aspectRatio === "1:1") {
    return { width: h, height: h };
  }
  if (aspectRatio === "4:5") {
    return { width: h, height: even((h * 5) / 4) };
  }
  // 9:16 vertical Reels/Shorts (1080x1920 when res=1080)
  return { width: h, height: even((h * 16) / 9) };
}

function aspectRatioNumber(aspectRatio) {
  const [a, b] = String(aspectRatio || "9:16").split(":").map(Number);
  return a > 0 && b > 0 ? a / b : 9 / 16;
}

// ============================================================================
// WebGL2 Real-Time Program Viewer (+ Automatic Safe Canvas 2D Fallback)
// ============================================================================
function getNaturalMediaDims(el) {
  if (!el) return { nw: 0, nh: 0 };
  if (el.tagName === "VIDEO") {
    return { nw: el.videoWidth || 0, nh: el.videoHeight || 0 };
  }
  if (el.tagName === "IMG") {
    return { nw: el.naturalWidth || 0, nh: el.naturalHeight || 0 };
  }
  if (el.tagName === "CANVAS") {
    return { nw: el.width || 0, nh: el.height || 0 };
  }
  return { nw: 0, nh: 0 };
}

function isMediaDrawable(el) {
  if (!el) return false;
  if (el.tagName === "VIDEO") {
    return el.readyState >= 2 && el.videoWidth > 0 && el.videoHeight > 0;
  }
  if (el.tagName === "IMG") {
    return el.complete && el.naturalWidth > 0 && el.naturalHeight > 0;
  }
  if (el.tagName === "CANVAS") {
    return el.width > 0 && el.height > 0;
  }
  return false;
}

const GRADE_LABELS = {
  none: "None",
  cinema_teal: "Cinema Teal",
  warm_vlog: "Warm Vlog",
  punchy_brand: "Punchy Brand",
  noir_contrast: "Noir Contrast",
  film_grain: "35mm Film Grain",
  clean_studio: "Clean Studio"
};

/** Friendly name for a color grade id (punchy_brand -> "Punchy Brand"). */
function gradeLabel(grade) {
  const key = String(grade || "none");
  return GRADE_LABELS[key] || key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Plain words for the export encoder FFmpeg picked (technical name goes in the tooltip). */
function encoderPlainName(encoder) {
  const e = String(encoder || "libx264").toLowerCase();
  if (e.includes("nvenc")) return { short: "Fast export: NVIDIA", long: "On, using your NVIDIA graphics card" };
  if (e.includes("amf")) return { short: "Fast export: AMD", long: "On, using your AMD graphics card" };
  if (e.includes("qsv")) return { short: "Fast export: Intel", long: "On, using your Intel graphics" };
  if (e.includes("videotoolbox")) return { short: "Fast export: Apple", long: "On, using your Mac's video engine" };
  if (e.includes("browser")) return { short: "Browser preview", long: "Not available in the browser preview" };
  return { short: "Export: CPU", long: "Off, using the processor (works on every PC)" };
}

function buildCssColorFilter(grade, adj) {
  const b = Math.max(-0.5, Math.min(0.5, Number(adj?.brightness) || 0));
  const c = Math.max(0.4, Math.min(2.0, Number.isFinite(Number(adj?.contrast)) ? Number(adj.contrast) : 1));
  const s = Math.max(0, Math.min(2.5, Number.isFinite(Number(adj?.saturation)) ? Number(adj.saturation) : 1));
  let bMul = Math.max(0.2, 1 + b);
  let cMul = c;
  let sMul = s;
  let extra = "";
  switch (grade) {
    case "cinema_teal":
      cMul *= 1.08;
      sMul *= 1.1;
      extra = " hue-rotate(-6deg)";
      break;
    case "warm_vlog":
      bMul *= 1.03;
      sMul *= 1.12;
      extra = " sepia(0.12)";
      break;
    case "punchy_brand":
      cMul *= 1.14;
      sMul *= 1.22;
      break;
    case "noir_contrast":
      cMul *= 1.28;
      sMul *= 0.18;
      break;
    case "film_grain":
      cMul *= 1.06;
      sMul *= 0.92;
      extra = " sepia(0.08)";
      break;
    case "clean_studio":
      bMul *= 1.02;
      cMul *= 1.05;
      sMul *= 1.06;
      break;
    default:
      break;
  }
  bMul *= Math.pow(2, Math.max(-2, Math.min(2, Number(adj?.exposure) || 0)));
  const temp = Math.max(-1, Math.min(1, Number(adj?.temperature) || 0));
  if (temp > 0.01) extra += ` sepia(${(temp * 0.35).toFixed(3)})`;
  else if (temp < -0.01) extra += ` hue-rotate(${(temp * 14).toFixed(1)}deg)`;
  const tint = Math.max(-1, Math.min(1, Number(adj?.tint) || 0));
  if (Math.abs(tint) > 0.01) extra += ` hue-rotate(${(tint * 10).toFixed(1)}deg)`;
  return `brightness(${bMul.toFixed(3)}) contrast(${cMul.toFixed(3)}) saturate(${sMul.toFixed(3)})${extra}`;
}

class ProgramViewerRenderer {
  constructor(glCanvas, fallback2dCanvas, overlayCanvas) {
    this.glCanvas = glCanvas;
    this.fallback2dCanvas = fallback2dCanvas;
    this.overlayCanvas = overlayCanvas;
    this.overlayCtx = overlayCanvas ? overlayCanvas.getContext("2d") : null;
    this.ctx2d = fallback2dCanvas ? fallback2dCanvas.getContext("2d") : null;
    this.gl = null;
    this.program = null;
    this.texture = null;
    this.uniforms = {};
    this.mode = "Canvas 2D";
    this.glContextLost = false;
    this.loggedGlFallbackIds = new Set();
    this.initWebGL2();
  }

  setActiveCanvasMode(use2d, labelOverride = null) {
    if (this.glCanvas && this.fallback2dCanvas) {
      this.glCanvas.style.display = use2d ? "none" : "block";
      this.fallback2dCanvas.style.display = use2d ? "block" : "none";
    }
    const nextMode = labelOverride || (use2d ? "Canvas 2D (Safe)" : "WebGL2");
    if (this.mode !== nextMode) {
      this.mode = nextMode;
      // Only say something when the preview had to fall back; the technical name lives in the tooltip.
      const modeEl = $("viewerRendererMode");
      const wrap = $("viewerRendererWrap");
      if (modeEl) modeEl.textContent = use2d ? "safe mode" : "fast";
      if (wrap) {
        wrap.hidden = !use2d;
        wrap.title = use2d
          ? `Your graphics card's fast preview isn't available, so a simpler preview is used. Exports are not affected. (${nextMode})`
          : "Fast graphics-card preview (WebGL2)";
      }
    }
  }

  initWebGL2() {
    try {
      const gl = this.glCanvas.getContext("webgl2", { preserveDrawingBuffer: true, alpha: false });
      if (!gl) throw new Error("WebGL2 unavailable");

      this.glCanvas.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        this.glContextLost = true;
        this.setActiveCanvasMode(true, "Canvas 2D (Recovered)");
        appendLog("mediaIngestLog", "[Viewer] WebGL2 context lost — switched to Canvas 2D safe preview.");
      });
      this.glCanvas.addEventListener("webglcontextrestored", () => {
        this.glContextLost = false;
        this.initWebGL2();
      });

      const vsSrc = `#version 300 es
        in vec2 aPos;
        in vec2 aUv;
        uniform vec2 uScale;
        uniform vec2 uOffset;
        uniform float uRot;
        uniform float uAspect;
        out vec2 vUv;
        out vec2 vScreenUv;
        void main() {
          vec2 p = aPos * uScale;
          p.x *= uAspect;
          float c = cos(uRot);
          float s = sin(uRot);
          p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
          p.x /= uAspect;
          vUv = aUv;
          vScreenUv = aPos * 0.5 + 0.5;
          gl_Position = vec4(p + uOffset, 0.0, 1.0);
        }`;

      const fsSrc = `#version 300 es
        precision mediump float;
        in vec2 vUv;
        in vec2 vScreenUv;
        uniform sampler2D uTex;
        uniform float uBrightness;
        uniform float uContrast;
        uniform float uSaturation;
        uniform int uGrade;
        uniform float uOpacity;
        uniform float uBgRemoval;
        uniform float uKeyOn;     // background removal (chroma key), mirrors ffmpeg chromakey
        uniform vec2 uKeyUV;      // key colour chroma, 0..255
        uniform float uKeySim;
        uniform float uKeyBlend;
        uniform float uKeyDespill; // 1 green, 2 blue
        uniform vec3 uKeyBack;     // what shows where the background was
        uniform float uFaceMask;
        uniform float uExposure;
        uniform float uTemp;
        uniform float uTint;
        uniform float uVignette;
        uniform float uSharpen;
        uniform vec2 uTexel;
        uniform vec2 uViewport;
        uniform float uSplit;
        uniform vec4 uCrop; // l, r, t, b
        uniform float uBlur; // 1 = soft blurred backdrop pass (Fit mode "Blur background")
        out vec4 fragColor;

        void main() {
          vec3 matteCol = vec3(0.03, 0.04, 0.07);
          if (uBlur < 0.5 && (vUv.x < uCrop.x || vUv.x > 1.0 - uCrop.y || vUv.y < uCrop.z || vUv.y > 1.0 - uCrop.w)) {
            fragColor = vec4(matteCol, 1.0);
            return;
          }
          vec4 c;
          if (uBlur > 0.5) {
            // Soft backdrop: average a tiny mip level over a wide, weighted kernel
            vec3 acc = vec3(0.0);
            float wsum = 0.0;
            for (int bx = -2; bx <= 2; bx++) {
              for (int by = -2; by <= 2; by++) {
                float wgt = exp(-float(bx * bx + by * by) / 4.5);
                acc += textureLod(uTex, clamp(vUv + vec2(float(bx), float(by)) * 0.03, 0.0, 1.0), 5.0).rgb * wgt;
                wsum += wgt;
              }
            }
            c = vec4(acc / wsum * 0.9, 1.0);
          } else {
            c = texture(uTex, vUv);
          }
          vec3 col = c.rgb;
          float keyA = 1.0;
          if (uKeyOn > 0.5 && uBlur < 0.5) {
            vec3 c255 = c.rgb * 255.0;
            float ku = -0.168736 * c255.r - 0.331264 * c255.g + 0.5 * c255.b + 128.0;
            float kv = 0.5 * c255.r - 0.418688 * c255.g - 0.081312 * c255.b + 128.0;
            vec2 d = vec2(ku, kv) - uKeyUV;
            float diff = sqrt(dot(d, d) / (255.0 * 255.0 * 2.0));
            keyA = uKeyBlend > 0.0001 ? clamp((diff - uKeySim) / uKeyBlend, 0.0, 1.0) : step(uKeySim, diff);
            if (keyA < 1.0 && uKeyDespill > 1.5) col.b = min(col.b, max(col.r, col.g));
            else if (keyA < 1.0 && uKeyDespill > 0.5) col.g = min(col.g, max(col.r, col.b));
          }
          vec2 screenUv = gl_FragCoord.xy / max(uViewport, vec2(1.0));
          bool before = uSplit > 0.0 && screenUv.x < uSplit;
          if (before) {
            col = mix(matteCol, clamp(col, 0.0, 1.0), clamp(uOpacity, 0.0, 1.0));
            fragColor = vec4(col, 1.0);
            return;
          }
          if (uSharpen > 0.001) {
            vec3 blur = (texture(uTex, vUv + vec2(uTexel.x, 0.0)).rgb + texture(uTex, vUv - vec2(uTexel.x, 0.0)).rgb +
                         texture(uTex, vUv + vec2(0.0, uTexel.y)).rgb + texture(uTex, vUv - vec2(0.0, uTexel.y)).rgb) * 0.25;
            col = col + (col - blur) * uSharpen * 1.5;
          }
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
          } else if (uGrade == 6) { // clean_studio
            col += 0.02;
            col = (col - 0.5) * 1.05 + 0.5;
            float lg = dot(col, vec3(0.2126, 0.7152, 0.0722));
            col = mix(vec3(lg), col, 1.06);
          }
          col *= pow(2.0, uExposure);
          col += uBrightness;
          col = (col - 0.5) * uContrast + 0.5;
          float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
          col = mix(vec3(luma), col, uSaturation);
          col.r += uTemp * 0.08;
          col.b -= uTemp * 0.08;
          col.g -= uTint * 0.06;
          col.r += uTint * 0.03;
          col.b += uTint * 0.03;
          if (uVignette > 0.001) {
            float vd = length((screenUv - 0.5) * vec2(1.0, 1.0));
            col *= 1.0 - smoothstep(0.25, 0.85, vd) * uVignette * 0.85;
          }

          // Background removal: what shows where the background was (export: chromakey + backdrop)
          if (keyA < 1.0) col = mix(uKeyBack, col, keyA);

          // Non-destructive AI Object / Face Mask subject focus vignette
          if (uFaceMask > 0.5) {
            vec2 fCenter = (vScreenUv - vec2(0.5, 0.44)) * vec2(1.25, 1.05);
            float fDist = length(fCenter);
            float vig = 1.0 - smoothstep(0.38, 0.92, fDist) * 0.48;
            col *= vig;
          }

          col = mix(matteCol, clamp(col, 0.0, 1.0), clamp(uOpacity, 0.0, 1.0));
          fragColor = vec4(col, 1.0);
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
        uScale: gl.getUniformLocation(prog, "uScale"),
        uOffset: gl.getUniformLocation(prog, "uOffset"),
        uBrightness: gl.getUniformLocation(prog, "uBrightness"),
        uContrast: gl.getUniformLocation(prog, "uContrast"),
        uSaturation: gl.getUniformLocation(prog, "uSaturation"),
        uGrade: gl.getUniformLocation(prog, "uGrade"),
        uOpacity: gl.getUniformLocation(prog, "uOpacity"),
        uBgRemoval: gl.getUniformLocation(prog, "uBgRemoval"),
        uKeyOn: gl.getUniformLocation(prog, "uKeyOn"),
        uKeyUV: gl.getUniformLocation(prog, "uKeyUV"),
        uKeySim: gl.getUniformLocation(prog, "uKeySim"),
        uKeyBlend: gl.getUniformLocation(prog, "uKeyBlend"),
        uKeyDespill: gl.getUniformLocation(prog, "uKeyDespill"),
        uKeyBack: gl.getUniformLocation(prog, "uKeyBack"),
        uFaceMask: gl.getUniformLocation(prog, "uFaceMask"),
        uRot: gl.getUniformLocation(prog, "uRot"),
        uAspect: gl.getUniformLocation(prog, "uAspect"),
        uExposure: gl.getUniformLocation(prog, "uExposure"),
        uTemp: gl.getUniformLocation(prog, "uTemp"),
        uTint: gl.getUniformLocation(prog, "uTint"),
        uVignette: gl.getUniformLocation(prog, "uVignette"),
        uSharpen: gl.getUniformLocation(prog, "uSharpen"),
        uTexel: gl.getUniformLocation(prog, "uTexel"),
        uViewport: gl.getUniformLocation(prog, "uViewport"),
        uSplit: gl.getUniformLocation(prog, "uSplit"),
        uCrop: gl.getUniformLocation(prog, "uCrop"),
        uBlur: gl.getUniformLocation(prog, "uBlur")
      };
      this.setActiveCanvasMode(false, "WebGL2");
    } catch {
      this.gl = null;
      this.setActiveCanvasMode(true, "Canvas 2D");
    }

    const modeEl = $("viewerRendererMode");
    if (modeEl) modeEl.textContent = this.mode;
  }

  resizeForAspect(aspectRatio) {
    const stage = $("viewerStage");
    const wrap = $("viewerCanvasWrap");
    if (!stage || !wrap) return;

    // Avoid collapsing the viewer to 0px while the Edit page is hidden (display:none)
    if (stage.clientWidth < 40 || stage.clientHeight < 40) return;

    const availW = Math.max(120, stage.clientWidth - 16);
    const availH = Math.max(100, stage.clientHeight - 16);
    const targetRatio = aspectRatioNumber(aspectRatio);

    let displayW = availW;
    let displayH = displayW / targetRatio;
    if (displayH > availH) {
      displayH = availH;
      displayW = displayH * targetRatio;
    }

    wrap.style.width = `${Math.max(80, Math.floor(displayW))}px`;
    wrap.style.height = `${Math.max(80, Math.floor(displayH))}px`;

    const internalW = aspectRatio === "16:9" ? 960 : 540;
    const internalH = Math.round(internalW / targetRatio);
    if (this.glCanvas.width !== internalW || this.glCanvas.height !== internalH) {
      this.glCanvas.width = internalW;
      this.glCanvas.height = internalH;
      if (this.fallback2dCanvas) {
        this.fallback2dCanvas.width = internalW;
        this.fallback2dCanvas.height = internalH;
      }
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
      film_grain: 5,
      clean_studio: 6
    };
    return map[name] ?? 0;
  }

  computeCoverTransform(sourceEl, canvasW, canvasH, clip, props = null, tv = null) {
    const { nw, nh } = getNaturalMediaDims(sourceEl);
    const srcRatio = nw > 0 && nh > 0 ? nw / nh : canvasW / canvasH;
    const dstRatio = canvasW / canvasH;
    let baseScaleX = 1;
    let baseScaleY = 1;
    const contain = !props?.forceCover && (clip?.fitMode === "fit" || clip?.fitMode === "blur");
    if (contain) {
      // Match FFmpeg `force_original_aspect_ratio=decrease`: the whole picture, bars around it
      if (srcRatio > dstRatio) baseScaleY = dstRatio / srcRatio;
      else if (srcRatio < dstRatio) baseScaleX = srcRatio / dstRatio;
    } else if (srcRatio > dstRatio) {
      // Match FFmpeg `force_original_aspect_ratio=increase` + crop cover framing
      baseScaleX = srcRatio / dstRatio;
    } else if (srcRatio < dstRatio) {
      baseScaleY = dstRatio / srcRatio;
    }
    const p = props?.forceCover ? { scale: 1, posX: 0, posY: 0, rotation: 0, opacity: 1 } : props || resolveClipProps(clip || {}, state.playheadSec);
    const userScale = Math.max(0.05, Number(p.scale) || 1.0);
    const punchMul = clip?.zoomPunch ? 1.12 : 1.0;
    const totalScale = userScale * punchMul * (tv?.scaleMul || 1);
    // posX/posY are authored in project reference pixels (edl.width wide)
    const refToCanvas = canvasW / Math.max(1, Number(store.edl.width) || canvasW);
    const pxX = (Number(p.posX) || 0) * refToCanvas + (tv?.offsetXFrac || 0) * canvasW;
    const pxY = (Number(p.posY) || 0) * refToCanvas;
    const offsetX = (pxX / Math.max(1, canvasW)) * 2;
    const offsetY = -(pxY / Math.max(1, canvasH)) * 2;
    return {
      props: p,
      rotationRad: ((Number(p.rotation) || 0) * Math.PI) / 180,
      scaleX: baseScaleX * totalScale,
      scaleY: baseScaleY * totalScale,
      offsetX,
      offsetY,
      drawW: canvasW * baseScaleX * totalScale,
      drawH: canvasH * baseScaleY * totalScale,
      drawX: (canvasW - canvasW * baseScaleX * totalScale) / 2 + pxX,
      drawY: (canvasH - canvasH * baseScaleY * totalScale) / 2 + pxY,
      flipX: clip?.flipH ? -1 : 1,
      flipY: clip?.flipV ? -1 : 1
    };
  }

  drawPrimaryOn2d(sourceEl, primaryClip, edl, w, h, hasDrawable, tv = null) {
    if (!this.ctx2d) return;
    const ctx = this.ctx2d;
    ctx.save();
    ctx.filter = "none";
    ctx.fillStyle = "#080b12";
    ctx.fillRect(0, 0, w, h);

    if (hasDrawable && sourceEl && primaryClip?.fitMode === "blur") {
      const bg = this.computeCoverTransform(sourceEl, w, h, primaryClip, { forceCover: true });
      ctx.filter = `${buildCssColorFilter(edl.colorGrade, edl.colorAdjust)} blur(${Math.round(Math.min(w, h) / 30)}px) brightness(0.9)`;
      ctx.translate(w / 2, h / 2);
      ctx.scale(bg.flipX, bg.flipY);
      ctx.drawImage(sourceEl, -bg.drawW / 2, -bg.drawH / 2, bg.drawW, bg.drawH);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.filter = "none";
    }
    if (hasDrawable && sourceEl) {
      const tf = this.computeCoverTransform(sourceEl, w, h, primaryClip, null, tv);
      const pr = tf.props;
      const opacity = Math.max(0, Math.min(1, (Number.isFinite(Number(pr.opacity)) ? Number(pr.opacity) : 1) * (tv?.alpha ?? 1)));
      ctx.globalAlpha = opacity;
      ctx.filter = buildCssColorFilter(edl.colorGrade, edl.colorAdjust);
      const { nw, nh } = getNaturalMediaDims(sourceEl);
      let cl = pr.cropL || 0;
      let cr = pr.cropR || 0;
      let ct = pr.cropT || 0;
      let cb = pr.cropB || 0;
      ctx.translate(tf.drawX + tf.drawW / 2, tf.drawY + tf.drawH / 2);
      ctx.rotate(tf.rotationRad);
      ctx.scale(tf.flipX, tf.flipY);
      // Export crops after mirroring: crop the mirrored side of the source
      if (tf.flipX < 0) [cl, cr] = [cr, cl];
      if (tf.flipY < 0) [ct, cb] = [cb, ct];
      ctx.drawImage(
        sourceEl,
        nw * cl, nh * ct, Math.max(1, nw * (1 - cl - cr)), Math.max(1, nh * (1 - ct - cb)),
        -tf.drawW / 2 + tf.drawW * cl, -tf.drawH / 2 + tf.drawH * ct,
        tf.drawW * (1 - cl - cr), tf.drawH * (1 - ct - cb)
      );
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.filter = "none";
      ctx.globalAlpha = 1;
      const vig = Math.max(0, Math.min(1, Number(edl.colorAdjust?.vignette) || 0));
      if (vig > 0.01) {
        const vg = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
        vg.addColorStop(0, "rgba(0,0,0,0)");
        vg.addColorStop(1, `rgba(0,0,0,${(vig * 0.8).toFixed(3)})`);
        ctx.fillStyle = vg;
        ctx.fillRect(0, 0, w, h);
      }


      if (primaryClip?.faceMask) {
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.44, Math.min(w, h) * 0.2, w * 0.5, h * 0.44, Math.max(w, h) * 0.62);
        grad.addColorStop(0, "rgba(0, 0, 0, 0)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0.48)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }
    }
    ctx.restore();
  }

  /** A V2-V6 frame with its background removed (preview at up to 640 px wide; export uses ffmpeg). */
  keyedFrame(el, nw, nh, key, cacheId) {
    try {
      const scale = Math.min(1, 640 / Math.max(1, nw));
      const cw = Math.max(2, Math.round(nw * scale));
      const ch = Math.max(2, Math.round(nh * scale));
      this.keyCanvases = this.keyCanvases || new Map();
      let cv = this.keyCanvases.get(cacheId);
      if (!cv) {
        cv = document.createElement("canvas");
        this.keyCanvases.set(cacheId, cv);
        if (this.keyCanvases.size > 8) this.keyCanvases.delete(this.keyCanvases.keys().next().value);
      }
      if (cv.width !== cw || cv.height !== ch) {
        cv.width = cw;
        cv.height = ch;
      }
      const kctx = cv.getContext("2d", { willReadFrequently: true });
      kctx.clearRect(0, 0, cw, ch);
      kctx.drawImage(el, 0, 0, cw, ch);
      const img = kctx.getImageData(0, 0, cw, ch);
      keyImageData(img.data, key);
      kctx.putImageData(img, 0, 0);
      return cv;
    } catch {
      return null; // tainted or not ready: draw the plain frame
    }
  }

  renderFrame(activeClips, edl, playheadSec) {
    const w = this.glCanvas.width;
    const h = this.glCanvas.height;
    const primaryClip = activeClips[0] || null;
    const primaryAsset = primaryClip ? state.mediaPool.get(primaryClip.mediaId) : null;
    const sourceEl = primaryClip
      ? (primaryClip.libAsset && globalThis.__belvoidLibraryFrame?.(primaryClip, playheadSec - (primaryClip.timelineStartSec || 0), w, h)) || mediaElementForClip(primaryClip)
      : null;
    const hasDrawable = isMediaDrawable(sourceEl);
    // While a video seeks (e.g. jumping over a cut) it is briefly not drawable: keep showing the
    // last frame uploaded from that same media (any of its decks) instead of flashing black.
    const holdFrame =
      !hasDrawable &&
      Boolean(sourceEl && sourceEl.tagName === "VIDEO" && sourceEl.videoWidth > 0 && !sourceEl.error) &&
      (this.lastGlSource === sourceEl || (primaryClip && this.lastGlMediaId === primaryClip.mediaId));
    let tv = null;
    if (primaryClip) {
      const v1Sorted = edl.videoClips
        .filter((c) => c.track === primaryClip.track)
        .sort((a, b) => (a.timelineStartSec || 0) - (b.timelineStartSec || 0));
      const idx = v1Sorted.findIndex((c) => c.id === primaryClip.id);
      tv = transitionVisual(primaryClip, idx >= 0 ? v1Sorted[idx + 1] : null, playheadSec, clipTimelineDuration(primaryClip));
    }
    const splitPos = state.splitView ? Math.max(0.02, Math.min(0.98, state.splitPos || 0.5)) : 0;

    let drewWithGl = false;
    const canTryGl = Boolean(this.gl && !this.glContextLost && !primaryAsset?.force2d);

    if (canTryGl) {
      const gl = this.gl;
      gl.viewport(0, 0, w, h);
      gl.clearColor(0.03, 0.04, 0.07, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (hasDrawable || holdFrame) {
        gl.useProgram(this.program);
        gl.bindTexture(gl.TEXTURE_2D, this.texture);
        try {
          if (hasDrawable) {
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceEl);
            this.lastGlSource = sourceEl;
            this.lastGlMediaId = primaryClip?.mediaId || "";
          }
          const tf = this.computeCoverTransform(sourceEl, w, h, primaryClip, null, tv);
          const pr = tf.props;
          const opacity = Math.max(0, Math.min(1, (Number.isFinite(Number(pr.opacity)) ? Number(pr.opacity) : 1) * (tv?.alpha ?? 1)));
          const adj = edl.colorAdjust || {};
          const bgTf = primaryClip?.fitMode === "blur" ? this.computeCoverTransform(sourceEl, w, h, primaryClip, { forceCover: true }) : null;
          const { nw, nh } = getNaturalMediaDims(sourceEl);
          gl.uniform1f(this.uniforms.uRot, -tf.rotationRad);
          gl.uniform1f(this.uniforms.uAspect, w / Math.max(1, h));
          gl.uniform1f(this.uniforms.uExposure, Number(adj.exposure) || 0);
          gl.uniform1f(this.uniforms.uTemp, Number(adj.temperature) || 0);
          gl.uniform1f(this.uniforms.uTint, Number(adj.tint) || 0);
          gl.uniform1f(this.uniforms.uVignette, Number(adj.vignette) || 0);
          gl.uniform1f(this.uniforms.uSharpen, Number(adj.sharpen) || 0);
          gl.uniform2f(this.uniforms.uTexel, 1 / Math.max(1, nw), 1 / Math.max(1, nh));
          gl.uniform2f(this.uniforms.uViewport, w, h);
          gl.uniform1f(this.uniforms.uSplit, splitPos);
          // Export crops after mirroring, so a mirrored clip crops the opposite source edge
          const [cropL, cropR] = tf.flipX < 0 ? [pr.cropR || 0, pr.cropL || 0] : [pr.cropL || 0, pr.cropR || 0];
          const [cropT, cropB] = tf.flipY < 0 ? [pr.cropB || 0, pr.cropT || 0] : [pr.cropT || 0, pr.cropB || 0];
          gl.uniform4f(this.uniforms.uCrop, cropL, cropR, cropT, cropB);
          gl.uniform1f(this.uniforms.uBrightness, Number(edl.colorAdjust?.brightness) || 0);
          gl.uniform1f(
            this.uniforms.uContrast,
            Number.isFinite(Number(edl.colorAdjust?.contrast)) ? Number(edl.colorAdjust.contrast) : 1
          );
          gl.uniform1f(
            this.uniforms.uSaturation,
            Number.isFinite(Number(edl.colorAdjust?.saturation)) ? Number(edl.colorAdjust.saturation) : 1
          );
          gl.uniform1i(this.uniforms.uGrade, this.gradeIndex(edl.colorGrade));
          gl.uniform1f(this.uniforms.uOpacity, opacity);
          gl.uniform1f(this.uniforms.uBgRemoval, 0.0); // old look-only flag; real removal is bgKey
          const bgKey = normalizeBgKey(primaryClip?.bgKey);
          gl.uniform1f(this.uniforms.uKeyOn, bgKey ? 1.0 : 0.0);
          if (bgKey) {
            const [ku, kv] = rgbToUv(...hexToRgb(bgKey.color));
            gl.uniform2f(this.uniforms.uKeyUV, ku, kv);
            gl.uniform1f(this.uniforms.uKeySim, bgKey.similarity);
            gl.uniform1f(this.uniforms.uKeyBlend, bgKey.blend);
            gl.uniform1f(this.uniforms.uKeyDespill, bgKey.mode === "green" ? 1 : bgKey.mode === "blue" ? 2 : 0);
            const back = bgKey.backdrop === "color" ? hexToRgb(bgKey.backdropColor) : [8, 11, 18];
            gl.uniform3f(this.uniforms.uKeyBack, back[0] / 255, back[1] / 255, back[2] / 255);
          }
          gl.uniform1f(this.uniforms.uFaceMask, primaryClip?.faceMask ? 1.0 : 0.0);
          if (bgTf) {
            // Blurred, full-frame copy behind the whole picture (sampled from small mip levels)
            gl.generateMipmap(gl.TEXTURE_2D);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
            gl.uniform1f(this.uniforms.uBlur, 1.0);
            gl.uniform1f(this.uniforms.uRot, 0);
            gl.uniform1f(this.uniforms.uOpacity, 1);
            gl.uniform2f(this.uniforms.uScale, bgTf.scaleX * bgTf.flipX, bgTf.scaleY * bgTf.flipY);
            gl.uniform2f(this.uniforms.uOffset, 0, 0);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            gl.uniform1f(this.uniforms.uRot, -tf.rotationRad);
            gl.uniform1f(this.uniforms.uOpacity, opacity);
          }
          if (bgTf) gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.uniform1f(this.uniforms.uBlur, 0.0);
          gl.uniform2f(this.uniforms.uScale, tf.scaleX * tf.flipX, tf.scaleY * tf.flipY);
          gl.uniform2f(this.uniforms.uOffset, tf.offsetX, tf.offsetY);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          this.setActiveCanvasMode(false, "WebGL2");
          drewWithGl = true;
        } catch (glErr) {
          // Cross-origin tainted media or driver upload error: fail over to Canvas 2D seamlessly
          if (primaryAsset) {
            primaryAsset.force2d = true;
            if (!this.loggedGlFallbackIds.has(primaryAsset.id)) {
              this.loggedGlFallbackIds.add(primaryAsset.id);
              const errMsg = glErr?.message || String(glErr);
              console.warn(`[Viewer] WebGL2 texture upload fallback for "${primaryAsset.name}":`, errMsg);
              appendLog(
                "mediaIngestLog",
                `[Viewer] Switched "${primaryAsset.name}" to Canvas 2D safe renderer (${errMsg}).`
              );
            }
          }
        }
      } else {
        this.setActiveCanvasMode(false, "WebGL2");
        drewWithGl = true;
      }
    }

    if (!drewWithGl) {
      this.setActiveCanvasMode(true, this.gl ? "Canvas 2D (Safe)" : "Canvas 2D");
      this.drawPrimaryOn2d(sourceEl, primaryClip, edl, w, h, hasDrawable, tv);
    }

    // 2D Overlay Layer: upper tracks (V2-V6), .ass captions, safe-area guides, diagnostics slate
    const ctx = this.overlayCtx;
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    if (!hasDrawable && !(holdFrame && drewWithGl)) {
      ctx.save();
      ctx.textAlign = "center";
      if (primaryClip && primaryAsset?.loadError) {
        ctx.fillStyle = "rgba(248, 113, 113, 0.92)";
        ctx.font = "700 15px Inter, sans-serif";
        ctx.fillText(`Media Load Error: ${primaryClip.name}`, w / 2, h / 2 - 14);
        ctx.font = "500 11.5px ui-monospace, monospace";
        ctx.fillStyle = "rgba(226, 232, 240, 0.85)";
        ctx.fillText(primaryAsset.loadError.slice(0, 64), w / 2, h / 2 + 8, w - 36);
      } else {
        ctx.fillStyle = "rgba(147, 167, 194, 0.82)";
        ctx.font = "600 17px Inter, sans-serif";
        ctx.fillText(
          primaryClip ? `Loading ${primaryClip.name}...` : "Drop or Import Local Media to Preview",
          w / 2,
          h / 2 - 8,
          w - 36
        );
        ctx.font = "500 12px ui-monospace, monospace";
        ctx.fillStyle = "rgba(56, 214, 196, 0.85)";
        ctx.fillText(formatTimecode(playheadSec, edl.fps || 60), w / 2, h / 2 + 18);
      }
      ctx.restore();
    }

    // Draw V2-V6 overlay clips (fit inside scale box, keyframes, rotation, crop, fades) — matches export
    const refToCanvas = w / Math.max(1, Number(edl.width) || w);
    for (let i = 1; i < activeClips.length; i++) {
      const ov = activeClips[i];
      // Belvoid Library items draw live from their spec (exact frame at the playhead); the saved .png/.apng is what export uses.
      const ovEl = (ov.libAsset && globalThis.__belvoidLibraryFrame?.(ov, playheadSec - (ov.timelineStartSec || 0), w, h)) || mediaElementForClip(ov);
      if (!isMediaDrawable(ovEl)) continue;
      const pr = resolveClipProps(ov, playheadSec);
      const { nw, nh } = getNaturalMediaDims(ovEl);
      const scale = Math.max(0.05, Number(pr.scale) || 1);
      const maxBoxW = w * scale;
      const maxBoxH = h * scale;
      const ar = nw > 0 && nh > 0 ? nw / nh : maxBoxW / maxBoxH;
      let drawW = maxBoxW;
      let drawH = drawW / ar;
      if (drawH > maxBoxH) {
        drawH = maxBoxH;
        drawW = drawH * ar;
      }
      const cx = w / 2 + (Number(pr.posX) || 0) * refToCanvas;
      const cy = h / 2 + (Number(pr.posY) || 0) * refToCanvas;
      const dur = clipTimelineDuration(ov);
      const local = playheadSec - (ov.timelineStartSec || 0);
      let fade = 1;
      const fi = Math.min(Number(ov.fadeInSec) || 0, dur / 2);
      const fo = Math.min(Number(ov.fadeOutSec) || 0, dur / 2);
      if (fi > 0.01 && local < fi) fade *= Math.max(0, local / fi);
      if (fo > 0.01 && local > dur - fo) fade *= Math.max(0, (dur - local) / fo);
      let cl = pr.cropL || 0;
      let cr = pr.cropR || 0;
      let ct = pr.cropT || 0;
      let cb = pr.cropB || 0;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, (Number.isFinite(Number(pr.opacity)) ? Number(pr.opacity) : 1) * fade));
      ctx.translate(cx, cy);
      ctx.rotate(((Number(pr.rotation) || 0) * Math.PI) / 180);
      ctx.scale(ov.flipH ? -1 : 1, ov.flipV ? -1 : 1);
      if (ov.flipH) [cl, cr] = [cr, cl];
      if (ov.flipV) [ct, cb] = [cb, ct];
      const ovKey = normalizeBgKey(ov.bgKey);
      const ovSrc = ovKey ? this.keyedFrame(ovEl, nw, nh, ovKey, ov.id) : null;
      const sx = ovSrc ? ovSrc.width / Math.max(1, nw) : 1;
      ctx.drawImage(
        ovSrc || ovEl,
        nw * cl * sx, nh * ct * sx, Math.max(1, nw * (1 - cl - cr) * sx), Math.max(1, nh * (1 - ct - cb) * sx),
        -drawW / 2 + drawW * cl, -drawH / 2 + drawH * ct,
        drawW * (1 - cl - cr), drawH * (1 - ct - cb)
      );
      ctx.restore();
    }

    // Motion graphics (intros, callouts, lower-thirds, progress bars)
    drawMotionGraphics(ctx, edl, playheadSec, w, h, store.getTotalDuration());

    // Kinetic captions (classic / pop / lower-third / typewriter) — mirrors the .ass export
    drawCaptions(ctx, edl, playheadSec, w, h);

    // Active AI visual effect badge indicator (subtle non-blocking HUD corner)
    if (primaryClip && primaryClip.faceMask) {
      ctx.save();
      const tags = [];
      if (primaryClip.faceMask) tags.push("AI FACE MASK");
      const label = tags.join(" · ");
      ctx.font = "700 10px ui-monospace, monospace";
      const tw = ctx.measureText(label).width + 14;
      ctx.fillStyle = "rgba(9, 14, 24, 0.72)";
      ctx.fillRect(10, 10, tw, 20);
      ctx.strokeStyle = "rgba(56, 214, 196, 0.6)";
      ctx.lineWidth = 1;
      ctx.strokeRect(10, 10, tw, 20);
      ctx.fillStyle = "#38d6c4";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(label, 17, 20);
      ctx.restore();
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

      // Platform UI danger zones (Shorts/Reels/TikTok captions + action rail; feed crop for 4:5)
      if (edl.aspectRatio === "9:16") {
        ctx.fillStyle = "rgba(248, 113, 113, 0.08)";
        ctx.fillRect(0, h * 0.84, w, h * 0.16);
        ctx.fillRect(w * 0.86, h * 0.42, w * 0.14, h * 0.42);
        ctx.fillRect(0, 0, w, h * 0.07);
      } else if (edl.aspectRatio === "4:5") {
        ctx.fillStyle = "rgba(248, 113, 113, 0.07)";
        ctx.fillRect(0, h * 0.9, w, h * 0.1);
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

    // Before / After split-view divider
    if (splitPos > 0) {
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(w * splitPos, 0);
      ctx.lineTo(w * splitPos, h);
      ctx.stroke();
      ctx.font = "700 11px Inter, sans-serif";
      ctx.fillStyle = "rgba(9,14,24,0.75)";
      ctx.fillRect(w * splitPos - 62, 10, 56, 18);
      ctx.fillRect(w * splitPos + 6, 10, 50, 18);
      ctx.fillStyle = "#fff";
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      ctx.fillText("BEFORE", w * splitPos - 34, 19);
      ctx.fillText("AFTER", w * splitPos + 31, 19);
      ctx.restore();
    }
  }
}

let viewerRenderer = null;
// Extra decoders per media file so cuts within one recording play without a seek stall
const playbackDecks = createDeckPool({
  getPrimary: (mediaId) => state.mediaElements.get(mediaId),
  createExtra: (mediaId) => {
    const asset = state.mediaPool.get(mediaId);
    return asset ? createMediaElement(asset, { disableCors: Boolean(asset.force2d) }) : null;
  },
  dispose: (el) => disposeMediaElement(el)
});

// ============================================================================
// Media Ingest (Native Dialog + Zero-Credit 720p Proxy + 16kHz Audio & Peaks)
// ============================================================================
function shouldUseCorsForUrl(url) {
  return /^(https?:|asset:)/i.test(String(url || ""));
}

function mountMediaElement(el) {
  const host = $("mediaElementHost");
  if (host && el && !el.parentElement) {
    host.appendChild(el);
  }
}

function disposeMediaElement(el) {
  if (!el) return;
  try {
    if (el.tagName === "VIDEO" || el.tagName === "AUDIO") {
      el.pause();
      el.removeAttribute("src");
      el.load();
    }
    el.remove();
  } catch {
    // Ignore cleanup errors
  }
}

function renderPreviewNow() {
  if (!viewerRenderer) return;
  const activeClips = syncMediaPlaybackAt(state.playheadSec, state.shuttleSpeed !== 0);
  viewerRenderer.renderFrame(activeClips, store.edl, state.playheadSec);
}

function createMediaElement(media, { urlOverride = null, disableCors = false } = {}) {
  const targetUrl = String(urlOverride || media.playbackUrl || "").trim();
  const useCors = !disableCors && shouldUseCorsForUrl(targetUrl);

  if (media.kind === "image") {
    const img = new Image();
    if (useCors) img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => {
      media.loadError = "";
      if (img.naturalWidth > 0) {
        media.width = img.naturalWidth;
        media.height = img.naturalHeight;
        media.durationProbed = true;
      }
      renderPreviewNow();
    };
    img.onerror = () => {
      if (useCors && !img.dataset.retriedNoCors) {
        img.dataset.retriedNoCors = "1";
        media.force2d = true;
        img.removeAttribute("crossorigin");
        img.src = targetUrl;
        appendLog("mediaIngestLog", `[Media] Image CORS retry (Canvas 2D safe mode): ${media.name}`);
        return;
      }
      media.loadError = `Failed to load image (${media.name})`;
      console.error("[Media] Image load error:", media.name, targetUrl);
      appendLog("mediaIngestLog", `[Media Error] ${media.loadError} — ${targetUrl}`);
      renderPreviewNow();
    };
    img.src = targetUrl;
    mountMediaElement(img);
    return img;
  }

  if (media.kind === "audio") {
    const audio = document.createElement("audio");
    if (useCors) audio.crossOrigin = "anonymous";
    audio.preload = "auto";
    audio.addEventListener("loadedmetadata", () => {
      media.loadError = "";
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        media.durationSec = audio.duration;
        media.durationProbed = true;
        syncMediaMetadataIntoTimeline(media);
        renderMediaViews();
      }
    });
    audio.addEventListener("error", () => {
      const code = audio.error?.code || 0;
      if (useCors && !audio.dataset.retriedNoCors) {
        audio.dataset.retriedNoCors = "1";
        audio.removeAttribute("crossorigin");
        audio.src = targetUrl;
        audio.load();
        return;
      }
      media.loadError = `Audio decode error (code ${code})`;
      console.error("[Media] Audio load error:", media.name, code, targetUrl);
      appendLog("mediaIngestLog", `[Media Error] ${media.name}: ${media.loadError}`);
    });
    audio.src = targetUrl;
    mountMediaElement(audio);
    return audio;
  }

  const vid = document.createElement("video");
  if (useCors) vid.crossOrigin = "anonymous";
  vid.preload = "auto";
  vid.playsInline = true;
  vid.muted = true; // Keep muted while decoding initial frame; syncMediaPlaybackAt sets live mute state

  vid.addEventListener("loadedmetadata", () => {
    media.loadError = "";
    if (Number.isFinite(vid.duration) && vid.duration > 0) {
      media.durationSec = vid.duration;
      media.durationProbed = true;
    }
    if (vid.videoWidth > 0 && vid.videoHeight > 0) {
      media.width = vid.videoWidth;
      media.height = vid.videoHeight;
    }
    syncMediaMetadataIntoTimeline(media);
    renderMediaViews();
    // Force WebView2 / Chromium to decode Frame 0 immediately even while paused
    if (vid.readyState < 2) {
      try {
        vid.currentTime = Math.min(0.01, (vid.duration || 1) * 0.01);
      } catch {
        // Ignore early seek restriction
      }
    }
    renderPreviewNow();
  });

  const onFrameReady = () => {
    media.loadError = "";
    renderPreviewNow();
  };
  vid.addEventListener("loadeddata", onFrameReady);
  vid.addEventListener("canplay", onFrameReady);
  vid.addEventListener("seeked", onFrameReady);

  vid.addEventListener("error", () => {
    const code = vid.error?.code || 0;
    const msg = vid.error?.message || `MediaError code ${code}`;
    if (useCors && !vid.dataset.retriedNoCors) {
      vid.dataset.retriedNoCors = "1";
      media.force2d = true;
      vid.removeAttribute("crossorigin");
      vid.src = targetUrl;
      vid.load();
      appendLog("mediaIngestLog", `[Media] Retrying "${media.name}" without CORS (Canvas 2D safe mode).`);
      return;
    }
    // If proxy failed to load, automatically fall back to original sourcePath
    const origUrl = media.sourcePath ? convertLocalFileSrc(media.sourcePath) : "";
    if (origUrl && origUrl !== targetUrl && !vid.dataset.retriedSource) {
      vid.dataset.retriedSource = "1";
      media.playbackUrl = origUrl;
      media.proxyStatus = "source-direct";
      vid.src = origUrl;
      vid.load();
      appendLog("mediaIngestLog", `[Media] Proxy load failed (${msg}); fell back to original source for "${media.name}".`);
      return;
    }
    media.loadError = msg;
    console.error("[Media] Video load error:", media.name, msg, targetUrl);
    appendLog("mediaIngestLog", `[Media Error] ${media.name}: ${msg} (${targetUrl})`);
    renderPreviewNow();
  });

  vid.src = targetUrl;
  mountMediaElement(vid);
  return vid;
}

/**
 * Preload a newly generated 720p proxy video offscreen and swap it into `state.mediaElements`
 * ONLY after `loadeddata` (`readyState >= 2`), preventing blank frames or ghost audio.
 */
function hotSwapProxyVideoElement(asset, proxyUrl) {
  if (!proxyUrl || asset.kind !== "video") return;
  const oldEl = state.mediaElements.get(asset.id);
  const staging = createMediaElement(asset, { urlOverride: proxyUrl, disableCors: Boolean(asset.force2d) });

  let settled = false;
  const timer = setTimeout(() => {
    if (settled) return;
    settled = true;
    disposeMediaElement(staging);
    appendLog("mediaIngestLog", `[Proxy] Preload timed out for ${asset.name}; keeping active source.`);
  }, 10000);

  const commitSwap = () => {
    if (settled) return;
    settled = true;
    clearTimeout(timer);
    if (!state.mediaPool.has(asset.id)) {
      disposeMediaElement(staging);
      return;
    }
    const prevTime = oldEl && oldEl.tagName === "VIDEO" ? oldEl.currentTime || 0 : 0;
    const wasPlaying = oldEl && oldEl.tagName === "VIDEO" ? !oldEl.paused : false;
    try {
      if (prevTime > 0 && Number.isFinite(staging.duration)) {
        staging.currentTime = Math.min(prevTime, Math.max(0, staging.duration - 0.05));
      }
    } catch {
      // Ignore seek mismatch
    }
    asset.playbackUrl = proxyUrl;
    state.mediaElements.set(asset.id, staging);
    disposeMediaElement(oldEl);
    playbackDecks.release(asset.id); // extra decks reopen on the proxy next time they are needed
    syncMediaMetadataIntoTimeline(asset);
    if (wasPlaying && state.shuttleSpeed > 0) {
      staging.play().catch(() => {});
    }
    renderPreviewNow();
  };

  if (staging.readyState >= 2) {
    commitSwap();
  } else {
    staging.addEventListener("loadeddata", commitSwap, { once: true });
    staging.addEventListener(
      "error",
      () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        disposeMediaElement(staging);
        asset.proxyStatus = "source-direct";
        renderMediaViews();
      },
      { once: true }
    );
  }
}

/** Remove every media asset and its decoder element (new project / open project). */
function clearMediaPool() {
  playbackDecks.release();
  for (const el of state.mediaElements.values()) disposeMediaElement(el);
  state.mediaElements.clear();
  state.mediaPool.clear();
  state.selectedMediaId = null;
  state.selectedItemId = null;
  renderMediaViews();
}

function addClipAndPreview(asset, targetTrack = null) {
  const newId = store.addMediaToTimeline(asset, targetTrack);
  state.selectedItemId = newId;
  const edl = store.edl;
  const clip =
    edl.videoClips.find((c) => c.id === newId) ||
    edl.audioClips.find((c) => c.id === newId);
  if (clip && getActiveVideoClipsAt(state.playheadSec).length === 0) {
    state.playheadSec = Math.max(0, Number(clip.timelineStartSec) || 0);
  }
  updatePlayheadUi();
  renderPreviewNow();
  return newId;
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

function updateOnboardingAndJourneyUi(statusOverride = null) {
  const hasMedia = state.mediaPool.size > 0;
  const hasTimelineClips = store.edl.videoClips.length > 0;
  const hasCaptions = store.edl.captions.length > 0;

  const onboardingEl = $("firstRunOnboarding");
  if (onboardingEl) {
    const shouldHide = state.onboardingDismissed || hasMedia || hasTimelineClips;
    onboardingEl.classList.toggle("hidden", shouldHide);
  }

  const sImport = $("journeyStepImport");
  const sAiCut = $("journeyStepAiCut");
  const sCap = $("journeyStepCaptions");
  const sExport = $("journeyStepExport");
  const sText = $("journeyStatusText");

  if (sImport) {
    sImport.classList.toggle("done", hasTimelineClips);
    sImport.classList.toggle("active", !hasTimelineClips);
  }
  if (sAiCut) {
    sAiCut.classList.toggle("done", state.hasRunAiCut);
    sAiCut.classList.toggle("active", hasTimelineClips && !state.hasRunAiCut);
  }
  if (sCap) {
    sCap.classList.toggle("done", hasCaptions);
    sCap.classList.toggle("active", hasTimelineClips && state.hasRunAiCut && !hasCaptions);
  }
  if (sExport) {
    sExport.classList.toggle("done", state.hasExportedMp4);
    sExport.classList.toggle("active", hasTimelineClips && hasCaptions && !state.hasExportedMp4);
  }
  if (sText) {
    if (statusOverride) {
      sText.textContent = statusOverride;
    } else if (state.hasExportedMp4) {
      sText.textContent = "Export complete! Your MP4 is saved.";
    } else if (state.isRendering) {
      sText.textContent = "Exporting your video…";
    } else if (state.isAiRunning) {
      sText.textContent = "AI is working on your video…";
    } else if (hasTimelineClips && hasCaptions) {
      sText.textContent = "Looks good? Press Export to save your MP4 (free).";
    } else if (hasTimelineClips) {
      sText.textContent = "Clip added. Next: Remove Silence, AI Auto-Cut or + Caption.";
    } else {
      sText.textContent = "Start by importing a video or trying the sample.";
    }
  }
}

async function ingestMediaEntries(entries, { autoPlace = true } = {}) {
  if (!Array.isArray(entries) || !entries.length) return [];
  const addedAssets = [];
  // Importing several clips into an empty project lines all of them up on the timeline, in order.
  const v1WasEmpty = store.edl.videoClips.length === 0;

  for (const entry of entries) {
    const id = entry.restoreId || nextId("media");
    const kind = ["video", "audio", "image"].includes(entry.kind) ? entry.kind : classifyMediaKind(entry.name);
    const asset = {
      id,
      name: entry.name,
      kind,
      sourcePath: entry.path,
      proxyPath: "",
      playbackUrl: entry.isNativePath ? convertLocalFileSrc(entry.path) : entry.objectUrl,
      audioPath: "",
      audioBase64: null,
      durationSec: entry.durationSec || (kind === "image" ? 5 : 10),
      durationProbed: Boolean(entry.durationProbed || kind === "image"),
      width: entry.width || 1080,
      height: entry.height || 1920,
      hasAudio: entry.hasAudio !== undefined ? Boolean(entry.hasAudio) : kind !== "image",
      peaks: Array.isArray(entry.peaks) ? entry.peaks : [],
      proxyStatus: entry.isNativePath && kind === "video" ? "generating" : "ready",
      encoder: "",
      force2d: false,
      loadError: "",
      licenseTag: entry.licenseTag || "",
      attribution: entry.attribution || ""
    };

    state.mediaPool.set(id, asset);
    state.selectedMediaId = id;
    state.mediaElements.set(id, createMediaElement(asset));
    addedAssets.push(asset);
    renderMediaViews();
    appendLog("mediaIngestLog", `Imported ${entry.name} (${kind}) — 0 credits`);

    if (entry.isNativePath && isTauriRuntime()) {
      // 1) Video -> zero-credit 720p proxy inside %LOCALAPPDATA%\TaxtronStudio\proxies
      if (kind === "video") {
        generateProxy(entry.path)
          .then((proxyRes) => {
            if (!state.mediaPool.has(id)) return;
            asset.proxyPath = proxyRes.proxyPath;
            const nextProxyUrl = convertLocalFileSrc(proxyRes.proxyPath);
            if (proxyRes.durationSec > 0) {
              asset.durationSec = proxyRes.durationSec;
              asset.durationProbed = true;
            }
            asset.width = proxyRes.width || asset.width;
            asset.height = proxyRes.height || asset.height;
            asset.hasAudio = Boolean(proxyRes.hasAudio);
            asset.encoder = proxyRes.encoder;
            asset.proxyStatus = proxyRes.cached ? "cached" : "ready";
            syncMediaMetadataIntoTimeline(asset);
            hotSwapProxyVideoElement(asset, nextProxyUrl);
            renderMediaViews();
            appendLog(
              "mediaIngestLog",
              `Proxy ready (${proxyRes.encoder}${proxyRes.cached ? ", cached" : ""}): ${proxyRes.proxyPath}`
            );
          })
          .catch((err) => {
            if (!state.mediaPool.has(id)) return;
            asset.proxyStatus = "source-direct";
            renderMediaViews();
            appendLog("mediaIngestLog", `Proxy warning (using original file): ${err}`);
          });
      }

      // 2) Video/Audio -> lightweight 16kHz mono MP3 + JSON peak array
      if (kind === "video" || kind === "audio") {
        extractAudioAndPeaks(entry.path)
          .then((audioRes) => {
            if (!state.mediaPool.has(id)) return;
            asset.audioPath = audioRes.audioPath;
            asset.audioBase64 = audioRes.audioBase64 || null;
            asset.hasAudio = Boolean(audioRes.hasAudio);
            if (audioRes.durationSec > 0) {
              asset.durationSec = audioRes.durationSec;
              asset.durationProbed = true;
            }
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
      asset.durationProbed = true;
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

    // Auto-append first imported video/image clip onto timeline if timeline is empty
    if (!autoPlace) {
      // Restored from a .belvoid project: clips already reference this media id
    } else if (v1WasEmpty && (kind === "video" || kind === "image")) {
      addClipAndPreview(asset, "V1");
    } else if (store.edl.audioClips.length === 0 && kind === "audio") {
      addClipAndPreview(asset, "A3");
    }
  }

  updateOnboardingAndJourneyUi();
  return addedAssets;
}

async function importLocalMedia() {
  if (state.isImporting) return;
  state.isImporting = true;
  try {
    const picked = await pickLocalMediaFiles();
    if (!picked.length) return;
    await ingestMediaEntries(picked);
    showToast(`Imported ${picked.length} local media file(s) (0 credits).`);
  } catch (err) {
    showToast(`Media import error: ${err?.message || err}`, "error");
  } finally {
    state.isImporting = false;
  }
}

async function loadSampleProjectAndGuide() {
  if (state.isImporting) return;
  state.isImporting = true;
  const sampleBtn = $("onboardingSampleBtn");
  if (sampleBtn) {
    sampleBtn.disabled = true;
    sampleBtn.textContent = "Generating Sample Reel...";
  }
  updateOnboardingAndJourneyUi("Generating 5s sample reel (0 credits)...");
  try {
    let added = [];
    if (isTauriRuntime()) {
      const samplePath = await createSampleProjectClip();
      added = await ingestMediaEntries([
        {
          isNativePath: true,
          path: samplePath,
          name: "Belvoid_Sample_Reel.mp4"
        }
      ]);
    } else {
      // Browser preview fallback: render a clean PNG frame + audio chime sample
      const c = document.createElement("canvas");
      c.width = 540;
      c.height = 960;
      const ctx = c.getContext("2d");
      if (ctx) {
        const g = ctx.createLinearGradient(0, 0, 540, 960);
        g.addColorStop(0, "#0b1426");
        g.addColorStop(0.5, "#133b4d");
        g.addColorStop(1, "#38d6c4");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 540, 960);
        ctx.fillStyle = "#eef4fc";
        ctx.font = "800 34px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("BELVOID STUDIO", 270, 420);
        ctx.font = "600 20px Inter, sans-serif";
        ctx.fillStyle = "#f5a524";
        ctx.fillText("SAMPLE AI CUT REEL", 270, 462);
      }
      const blob = await new Promise((resolve) => c.toBlob(resolve, "image/png"));
      const url = blob ? URL.createObjectURL(blob) : "";
      added = await ingestMediaEntries([
        {
          isNativePath: false,
          path: "Belvoid_Sample_Reel.png",
          name: "Belvoid_Sample_Reel.png",
          objectUrl: url,
          durationSec: 5,
          durationProbed: true,
          width: 540,
          height: 960,
          hasAudio: false
        }
      ]);
    }

    if (added.length > 0) {
      store.commit(
        (edl) => {
          edl.projectTitle = "Belvoid Sample AI Cut";
          const titleInput = $("projectTitleInput");
          if (titleInput) titleInput.value = edl.projectTitle;
          const v1 = edl.videoClips.find((c) => c.track === "V1");
          if (v1) {
            v1.zoomPunch = true;
            v1.scale = 1.08;
          }
          edl.burnCaptions = true;
          edl.captions = [
            {
              id: nextId("cap"),
              startSec: 0.2,
              endSec: 2.3,
              text: "ZERO CREDIT LOCAL CUT",
              words: [
                { text: "ZERO", startSec: 0.2, endSec: 0.9, highlight: false },
                { text: "CREDIT", startSec: 0.9, endSec: 1.5, highlight: false },
                { text: "LOCAL", startSec: 1.5, endSec: 1.9, highlight: false },
                { text: "CUT", startSec: 1.9, endSec: 2.3, highlight: true }
              ],
              userLocked: false
            },
            {
              id: nextId("cap"),
              startSec: 2.4,
              endSec: 4.8,
              text: "EXPORT MP4 READY NOW",
              words: [
                { text: "EXPORT", startSec: 2.4, endSec: 3.1, highlight: false },
                { text: "MP4", startSec: 3.1, endSec: 3.7, highlight: true },
                { text: "READY", startSec: 3.7, endSec: 4.2, highlight: false },
                { text: "NOW", startSec: 4.2, endSec: 4.8, highlight: false }
              ],
              userLocked: false
            }
          ];
        },
        { reason: "sample-project" }
      );
      state.hasRunAiCut = true;
      state.playheadSec = 0.5;
      updatePlayheadUi();
      renderPreviewNow();
      updateOnboardingAndJourneyUi("Sample cut with captions is ready. Press Play, then Export.");
      showToast("Sample loaded with captions. Press Play, then Export.");
    }
  } catch (err) {
    showToast(`Sample project error: ${err?.message || err}`, "error");
    updateOnboardingAndJourneyUi();
  } finally {
    state.isImporting = false;
    if (sampleBtn) {
      sampleBtn.disabled = false;
      sampleBtn.textContent = "Load Sample Clip & Try AI Cut";
    }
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
          if (asset.durationProbed && asset.durationSec > 0.25) {
            if (vc.provisionalDuration && !vc.userLocked) {
              vc.endSec = Math.round(asset.durationSec * 1000) / 1000;
              vc.provisionalDuration = false;
            } else if (vc.endSec > asset.durationSec) {
              vc.endSec = Math.round(asset.durationSec * 1000) / 1000;
              vc.startSec = Math.min(vc.startSec, Math.max(0, vc.endSec - 0.2));
            }
          }
        }
      }
      for (const ac of edl.audioClips) {
        if (ac.mediaId === asset.id) {
          ac.playbackUrl = asset.playbackUrl;
          if (asset.peaks.length) ac.peaks = asset.peaks;
          if (asset.durationProbed && asset.durationSec > 0.25) {
            if (ac.provisionalDuration && !ac.userLocked) {
              ac.endSec = Math.round(asset.durationSec * 1000) / 1000;
              ac.provisionalDuration = false;
            } else if (ac.endSec > asset.durationSec) {
              ac.endSec = Math.round(asset.durationSec * 1000) / 1000;
              ac.startSec = Math.min(ac.startSec, Math.max(0, ac.endSec - 0.2));
            }
          }
        }
      }
    },
    // Proxy/peaks/duration metadata arriving after import or project open is not a user edit:
    // don't flag the project as unsaved just because media finished loading.
    { reason: "media-sync", skipUndo: true, markDirty: false }
  );
}

// ============================================================================
// Waveform Canvas Drawing Helper
// ============================================================================
function drawWaveformPeaks(canvas, peaks, color = "#38d6c4") {
  if (!canvas || !Array.isArray(peaks) || !peaks.length) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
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
  const countLabel = $("poolCountLabel");
  if (countLabel) {
    countLabel.textContent = assets.length ? `${assets.length} file${assets.length === 1 ? "" : "s"}` : "No files yet";
  }

  // Edit Page Top-Left Media Pool
  const listEl = $("editMediaPoolList");
  if (listEl) {
    if (!assets.length) {
      listEl.innerHTML =
        '<div style="padding:16px 10px;text-align:center;color:var(--text-dim);border:1px dashed var(--border);border-radius:8px;display:flex;flex-direction:column;gap:8px;align-items:center;"><span>Click <strong>+ Import</strong> to open MP4, MOV, MP3, WAV, or PNG files locally (0 credits).</span><button type="button" class="btn btn-xs btn-gold" data-load-sample>Load Sample Clip (0 cr)</button></div>';
      const sampleBtn = listEl.querySelector("[data-load-sample]");
      if (sampleBtn) sampleBtn.addEventListener("click", loadSampleProjectAndGuide);
    } else {
      listEl.innerHTML = "";
      for (const item of assets) {
        const card = document.createElement("div");
        card.className = `media-card${state.selectedMediaId === item.id ? " selected" : ""}`;
        // Dragging to the timeline is handled with pointer events in ui-polish.js (works in WebView2 too).
        card.dataset.mediaId = item.id;
        card.dataset.kind = item.kind;
        const safeName = escapeHtml(item.name);
        const safeSub = escapeHtml(
          item.proxyStatus === "generating" ? "Preparing preview…" : item.proxyStatus === "source-direct" ? "Ready" : state.uiMode === "pro" ? item.encoder || item.proxyStatus : "Ready"
        );
        card.innerHTML = `
          <div class="media-thumb">${item.kind === "image" ? `<img src="${escapeHtml(item.playbackUrl)}" alt="" />` : escapeHtml(item.kind.toUpperCase())}</div>
          <div class="media-meta">
            <div class="media-name" title="${safeName}">${safeName}</div>
            <div class="media-sub">${item.durationSec.toFixed(1)}s · ${safeSub}</div>
          </div>
          <button type="button" class="btn btn-xs" title="Add to the timeline">+ Add</button>
        `;
        card.addEventListener("click", (e) => {
          if (e.target.tagName === "BUTTON") {
            const track = item.kind === "audio" ? "A3" : item.kind === "image" ? "V2" : "V1";
            addClipAndPreview(item, track);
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
        '<div style="grid-column:1/-1;padding:32px;text-align:center;color:var(--text-dim);border:1px dashed var(--border);border-radius:10px;display:flex;flex-direction:column;gap:10px;align-items:center;"><span>No local media imported yet. Click <strong>+ Open Local Files</strong> to load MP4, MOV, MP3, WAV, or PNG files offline (0 credits).</span><button type="button" class="btn btn-gold" data-load-sample>Load Built-In Sample Clip &amp; Try AI Cut</button></div>';
      const sampleBtn = gridEl.querySelector("[data-load-sample]");
      if (sampleBtn) sampleBtn.addEventListener("click", loadSampleProjectAndGuide);
    }
    for (const item of assets) {
      const tile = document.createElement("div");
      tile.className = `media-tile${state.selectedMediaId === item.id ? " selected" : ""}`;
      tile.dataset.mediaId = item.id;
      tile.dataset.kind = item.kind;
      const safeName = escapeHtml(item.name);
      tile.innerHTML = `
        <div class="media-tile-preview">
          ${item.kind === "image" ? `<img src="${escapeHtml(item.playbackUrl)}" style="width:100%;height:100%;object-fit:cover;" alt="" />` : `<canvas width="240" height="90"></canvas>`}
          <span class="badge badge-teal" style="position:absolute;top:6px;left:6px;">${escapeHtml(item.kind.toUpperCase())}</span>
          <span class="badge" style="position:absolute;bottom:6px;right:6px;">${item.durationSec.toFixed(1)}s</span>
        </div>
        <div class="media-name" title="${safeName}">${safeName}</div>
        <div class="media-sub" title="Preview copy (proxy): ${escapeHtml(item.proxyStatus)}">${item.width}×${item.height} · Preview copy: ${escapeHtml(item.proxyStatus)}</div>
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
          addClipAndPreview(item, targetTrack);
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
      '<h4>Selected File</h4><div style="color:var(--text-muted);font-size:11.5px;">Click a file to see its size, length, sound, and preview copy.</div>';
    return;
  }
  detail.innerHTML = `
    <h4>Selected File</h4>
    <div style="font-size:11.5px;color:var(--text-muted);line-height:1.6;">
      <div><strong>Name:</strong> <span style="color:var(--text);">${escapeHtml(item.name)}</span></div>
      ${item.licenseTag ? `<div><strong>License:</strong> <span class="badge-safe">${escapeHtml(item.licenseTag)}</span> ${escapeHtml(item.attribution || "")}</div>` : ""}
      <div><strong>Source:</strong> <span style="font-family:var(--font-mono);word-break:break-all;">${escapeHtml(item.sourcePath)}</span></div>
      <div title="Small 720p copy (proxy) used for smooth playback; exports use the original"><strong>Preview copy:</strong> <span style="font-family:var(--font-mono);color:var(--accent);word-break:break-all;">${escapeHtml(item.proxyPath || item.proxyStatus)}</span></div>
      <div><strong>Size / length:</strong> ${item.width}×${item.height} · ${item.durationSec.toFixed(2)}s</div>
      <div title="${item.peaks.length} waveform buckets${item.hasAudio ? ", 16 kHz audio index" : ""}"><strong>Sound:</strong> ${item.hasAudio ? "Yes, waveform ready" : "No sound"}</div>
    </div>
  `;
}

function renderRuler(canvas, totalSec, pxPerSec) {
  if (!canvas) return;
  const width = Math.max(canvas.parentElement?.clientWidth || 800, Math.ceil((totalSec + 10) * pxPerSec));
  canvas.width = width;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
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

// The bar's width is watched instead of read on every redraw: reading it forced a full layout of
// the timeline right after it was rebuilt (most of an edit's time on long timelines).
let viewerRulerWidth = 0;
let viewerRulerWatched = null;
function renderViewerRuler() {
  const canvas = $("viewerRulerCanvas");
  const bar = $("viewerRulerBar");
  if (!canvas || !bar) return;
  if (viewerRulerWatched !== bar) {
    viewerRulerWatched = bar;
    viewerRulerWidth = bar.clientWidth;
    if (typeof ResizeObserver === "function") {
      new ResizeObserver((entries) => {
        const w = Math.round(entries[0]?.contentRect?.width || 0);
        if (w && w !== viewerRulerWidth) {
          viewerRulerWidth = w;
          renderViewerRuler();
        }
      }).observe(bar);
    } else viewerRulerWidth = 0;
  }
  const width = Math.max(200, viewerRulerWidth || bar.clientWidth);
  if (canvas.width !== width) canvas.width = width;
  const w = canvas.width;
  const h = canvas.height;
  const total = Math.max(1, store.getTotalDuration());
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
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

const TIMELINE_VIRTUAL_AT = 250;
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
    { key: "GFX", type: "gfx", label: "GFX" },
    { key: "CAP", type: "cap", label: "Text" },
    ...[...VIDEO_TRACKS].reverse().map((k) => ({ key: k, type: "v", label: k })),
    ...AUDIO_TRACKS.map((k) => ({ key: k, type: "a", label: k }))
  ];

  // Long timelines: only items near the visible part are built (scrolling builds the rest), so an
  // edit on a 600-clip project doesn't lay out thousands of elements. The selected item is always built.
  const itemCount = edl.videoClips.length + edl.audioClips.length + edl.captions.length + (edl.motionGraphics || []).length;
  const scrollBox = $("timelineScroll");
  const viewW = (scrollBox && scrollBox.clientWidth) || 1600;
  const scrollX = scrollBox ? scrollBox.scrollLeft : 0;
  const win = itemCount > TIMELINE_VIRTUAL_AT ? { from: scrollX - viewW * 1.5, to: scrollX + viewW * 2.5, viewW } : null;
  state.timelineWindow = win;
  const inWindow = (id, leftPx, widthPx) => !win || id === state.selectedItemId || (leftPx + widthPx >= win.from && leftPx <= win.to);
  const clipInWindow = (clip) => {
    if (!win) return true;
    const dur = Math.max(0.15, (clip.endSec - clip.startSec) / Math.max(0.25, Number(clip.speed) || 1));
    return inWindow(clip.id, Math.max(0, clip.timelineStartSec || 0) * state.pxPerSec, Math.max(22, dur * state.pxPerSec));
  };

  headersCol.innerHTML = "";
  container.innerHTML = '<div class="playhead-line" id="timelinePlayhead"><div class="playhead-cap"></div></div>';
  container.style.width = `${trackWidth}px`;
  const rulerEl = $("timelineRuler");
  if (rulerEl) rulerEl.style.width = `${trackWidth}px`;

  for (const row of orderedRows) {
    const isProTrack =
      (row.type === "v" && !["V1", "V2"].includes(row.key)) ||
      (row.type === "a" && !["A1", "A2", "A3"].includes(row.key));
    const hdr = document.createElement("div");
    hdr.className = `track-header-row track-${row.type}${isProTrack ? " track-row-pro" : ""}`;
    const trkMeta = edl.tracks[row.key];
    hdr.innerHTML = `
      <span>${row.label}</span>
      ${
        trkMeta
          ? `<div style="display:flex;gap:3px;">
               <button type="button" class="track-mini-btn${trkMeta.muted ? " on" : ""}" data-mute="${row.key}" title="Mute ${row.key}">M</button>
               <button type="button" class="track-mini-btn solo${trkMeta.solo ? " on" : ""}" data-solo="${row.key}" title="Solo ${row.key}">S</button>
               <button type="button" class="track-mini-btn${trkMeta.locked ? " on" : ""}" data-lock="${row.key}" title="Lock ${row.key}">L</button>
             </div>`
          : `<span style="font-size:9.5px;color:var(--gold);">${row.type === "gfx" ? "MG" : "CAP"}</span>`
      }
    `;
    hdr.addEventListener("click", (e) => {
      const mKey = e.target?.dataset?.mute;
      const lKey = e.target?.dataset?.lock;
      const sKey = e.target?.dataset?.solo;
      if (sKey) {
        store.commit((d) => {
          d.tracks[sKey].solo = !d.tracks[sKey].solo;
        }, { reason: "track-solo" });
      } else if (mKey) {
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
    lane.className = `track-lane track-${row.type}${isProTrack ? " track-row-pro" : ""}`;
    lane.dataset.track = row.key;

    if (row.type === "v" || row.type === "a") {
      lane.addEventListener("dragover", (ev) => {
        ev.preventDefault();
        lane.classList.add("drop-hover");
      });
      lane.addEventListener("dragleave", () => {
        lane.classList.remove("drop-hover");
      });
      lane.addEventListener("drop", (ev) => {
        ev.preventDefault();
        lane.classList.remove("drop-hover");
        const mediaId =
          ev.dataTransfer?.getData("text/taxtron-media-id") ||
          ev.dataTransfer?.getData("text/plain");
        const asset = mediaId ? state.mediaPool.get(mediaId) : null;
        if (!asset) return;
        const targetTrack =
          asset.kind === "audio" && row.type === "v"
            ? "A3"
            : asset.kind !== "audio" && row.type === "a"
            ? "V1"
            : row.key;
        addClipAndPreview(asset, targetTrack);
        showToast(`Dropped ${asset.name} onto ${targetTrack}`);
      });
    }

    if (row.type === "gfx") {
      for (const mg of edl.motionGraphics || []) {
        const left = Math.max(0, Number(mg.startSec) || 0) * state.pxPerSec;
        const dur = Math.max(0.2, (Number(mg.endSec) || 1) - (Number(mg.startSec) || 0));
        if (!inWindow(mg.id, left, Math.max(24, dur * state.pxPerSec))) continue;
        const el = document.createElement("div");
        el.className = `timeline-clip gfx${state.selectedItemId === mg.id ? " selected" : ""}`;
        el.dataset.itemId = mg.id;
        el.style.left = `${left}px`;
        el.style.width = `${Math.max(24, dur * state.pxPerSec)}px`;
        el.innerHTML = `<span class="clip-label">${escapeHtml(mg.type === "progress" ? "Progress Bar" : mg.text || mg.type)}</span><div class="clip-trim-handle right" data-trim="right"></div>`;
        el.addEventListener("mousedown", (ev) => {
          ev.stopPropagation();
          state.selectedItemId = mg.id;
          renderTimeline();
          renderInspector();
          beginSpanDrag(ev, mg, "motionGraphics", ev.target?.dataset?.trim === "right" ? "right" : "move");
        });
        lane.appendChild(el);
      }
    } else if (row.type === "cap") {
      for (const cap of edl.captions) {
        const left = Math.max(0, Number(cap.startSec) || 0) * state.pxPerSec;
        const dur = Math.max(0.2, (Number(cap.endSec) || 1) - (Number(cap.startSec) || 0));
        const width = Math.max(24, dur * state.pxPerSec);
        if (!inWindow(cap.id, left, width)) continue;
        const el = document.createElement("div");
        el.className = `timeline-clip caption${state.selectedItemId === cap.id ? " selected" : ""}`;
        el.dataset.itemId = cap.id;
        el.style.left = `${left}px`;
        el.style.width = `${width}px`;
        el.innerHTML = `<span class="clip-label">${escapeHtml(cap.text || "Caption")}</span>`;
        el.addEventListener("mousedown", (ev) => {
          ev.stopPropagation();
          state.selectedItemId = cap.id;
          renderTimeline();
          renderInspector();
          beginSpanDrag(ev, cap, "captions", "move");
        });
        lane.appendChild(el);
      }
    } else if (row.type === "v") {
      const clips = edl.videoClips.filter((c) => c.track === row.key && clipInWindow(c));
      for (const clip of clips) {
        lane.appendChild(buildClipElement(clip, false));
      }
    } else if (row.type === "a") {
      const clips = edl.audioClips.filter((c) => c.track === row.key && clipInWindow(c));
      for (const clip of clips) {
        lane.appendChild(buildClipElement(clip, true));
      }
    }

    // Pending dead-air detections (red hatch) awaiting "Remove" confirmation
    if (state.silencePreview && (row.type === "v" || row.type === "a")) {
      for (const r of state.silencePreview.ranges || []) {
        if (r.track !== row.key) continue;
        const mark = document.createElement("div");
        mark.className = "silence-mark";
        mark.style.left = `${r.tlStart * state.pxPerSec}px`;
        mark.style.width = `${Math.max(2, (r.tlEnd - r.tlStart) * state.pxPerSec)}px`;
        mark.title = `Silence ${(r.tlEnd - r.tlStart).toFixed(2)}s`;
        lane.appendChild(mark);
      }
    }

    container.appendChild(lane);
  }

  updatePlayheadUi();
  updateHistoryButtons();
  document.dispatchEvent(new CustomEvent("belvoid:timeline-rendered"));

  // Center V1/A1 tracks in view on first layout so main clips are immediately visible on 1366x768 laptops
  if (!state.timelineInitialScrolled) {
    const scrollEl = $("timelineScroll");
    const v1Lane = container.querySelector('.track-lane[data-track="V1"]');
    const a1Lane = container.querySelector('.track-lane[data-track="A1"]') || v1Lane;
    if (scrollEl && v1Lane && scrollEl.clientHeight > 60) {
      state.timelineInitialScrolled = true;
      // Scroll only as far as needed to bring V1 and A1 into view (below the sticky ruler),
      // so the Text/GFX lanes above stay visible whenever there is room for them.
      const rulerH = $("timelineRuler")?.offsetHeight || 24;
      const a1Bottom = a1Lane.offsetTop + a1Lane.offsetHeight;
      const targetTop = Math.min(v1Lane.offsetTop, Math.max(0, rulerH + a1Bottom + 2 - scrollEl.clientHeight));
      scrollEl.scrollTop = targetTop;
      $("trackHeadersCol").scrollTop = targetTop;
    }
  }
}

/**
 * Magnetic snapping for clip moves: snaps either edge to the playhead, timeline start,
 * and other clip / caption / graphic edges within 8px.
 */
function snapTimelineSec(startSec, durSec, selfId) {
  const tol = 8 / Math.max(1, state.pxPerSec);
  const edges = [0, state.playheadSec];
  const pushClip = (c) => {
    if (c.id === selfId) return;
    const t0 = Number(c.timelineStartSec) || 0;
    edges.push(t0, t0 + clipTimelineDuration(c));
  };
  store.edl.videoClips.forEach(pushClip);
  store.edl.audioClips.forEach(pushClip);
  for (const c of [...store.edl.captions, ...(store.edl.motionGraphics || [])]) {
    if (c.id !== selfId) edges.push(Number(c.startSec) || 0, Number(c.endSec) || 0);
  }
  let best = startSec;
  let bestDist = tol;
  for (const e of edges) {
    const dStart = Math.abs(startSec - e);
    if (dStart < bestDist) {
      bestDist = dStart;
      best = e;
    }
    const dEnd = Math.abs(startSec + durSec - e);
    if (dEnd < bestDist) {
      bestDist = dEnd;
      best = e - durSec;
    }
  }
  return Math.max(0, best);
}

/** Drag a time-span item (caption cue or motion graphic): move, or trim its right edge. */
function beginSpanDrag(ev, item, listKey, mode) {
  const startX = ev.clientX;
  const s0 = Number(item.startSec) || 0;
  const e0 = Number(item.endSec) || s0 + 1;
  const words0 = Array.isArray(item.words) ? item.words.map((w) => ({ ...w })) : null;
  let moved = false;
  let snapped = false;
  const onMove = (mv) => {
    const dx = (mv.clientX - startX) / state.pxPerSec;
    if (Math.abs(dx) < 0.03) return;
    if (!snapped) {
      store.snapshotForUndo();
      snapped = true;
    }
    moved = true;
    const live = (store.edl[listKey] || []).find((x) => x.id === item.id);
    if (!live) return;
    if (mode === "right") {
      live.endSec = Math.round(Math.max(s0 + 0.2, e0 + dx) * 1000) / 1000;
    } else {
      let ns = Math.max(0, s0 + dx);
      if (store.edl.snapping && !mv.shiftKey) ns = snapTimelineSec(ns, e0 - s0, item.id);
      const delta = ns - s0;
      live.startSec = Math.round(ns * 1000) / 1000;
      live.endSec = Math.round((e0 + delta) * 1000) / 1000;
      if (words0 && Array.isArray(live.words)) {
        live.words.forEach((w, i) => {
          if (words0[i]) {
            w.startSec = Math.round(((Number(words0[i].startSec) || s0) + delta) * 1000) / 1000;
            w.endSec = Math.round(((Number(words0[i].endSec) || e0) + delta) * 1000) / 1000;
          }
        });
      }
    }
    renderTimeline();
    renderPreviewNow();
  };
  const onUp = () => {
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mouseup", onUp);
    if (moved) store.commit(() => {}, { reason: "span-drag", skipUndo: true, trackManualAction: "captionEdits" });
  };
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);
}

function buildClipElement(clip, isAudio) {
  const speed = Math.max(0.25, Number(clip.speed) || 1);
  const dur = Math.max(0.15, (clip.endSec - clip.startSec) / speed);
  const left = Math.max(0, clip.timelineStartSec || 0) * state.pxPerSec;
  const width = Math.max(22, dur * state.pxPerSec);

  const el = document.createElement("div");
  el.className = `timeline-clip${isAudio ? " audio" : ""}${clip.freeze ? " freeze" : ""}${state.selectedItemId === clip.id ? " selected" : ""}${state.activeTool === "blade" ? " blade-cursor" : ""}`;
  el.dataset.itemId = clip.id;
  el.style.left = `${left}px`;
  el.style.width = `${width}px`;
  const fadeInPx = Math.min(width / 2, (Number(clip.fadeInSec) || 0) * state.pxPerSec);
  const fadeOutPx = Math.min(width / 2, (Number(clip.fadeOutSec) || 0) * state.pxPerSec);
  const kfDots = !isAudio
    ? allKeyTimes(clip)
        .filter((t) => t <= dur + 0.001)
        .map((t) => `<span class="kf-dot" style="left:${Math.round(t * state.pxPerSec) - 4}px" title="Keyframe @ ${t.toFixed(2)}s"></span>`)
        .join("")
    : "";
  const transBadge =
    !isAudio && clip.transition && clip.transition !== "cut"
      ? `<span class="trans-badge" title="${escapeHtml(clip.transition)} ${Number(clip.transitionDur || 0.5).toFixed(2)}s">⧉ ${escapeHtml(clip.transition)}</span>`
      : "";
  el.innerHTML = `
    <canvas class="clip-waveform" width="${Math.min(600, Math.max(40, Math.round(width)))}" height="32"></canvas>
    <span class="clip-label">${clip.freeze ? "❄ " : ""}${escapeHtml(clip.name)}${clip.speed !== 1 && !clip.freeze ? ` (${clip.speed.toFixed(2)}x${clip.preservePitch === false ? " ♪" : ""})` : ""}${clip.zoomPunch ? " ⚡" : ""}${clip.flipH || clip.flipV ? " ⇋" : ""}${!isAudio && clip.muteAudio && !clip.freeze ? " 🔇" : ""}</span>
    ${transBadge}
    ${fadeInPx > 1 ? `<svg class="fade-ramp in" style="width:${fadeInPx}px" viewBox="0 0 10 10" preserveAspectRatio="none"><polygon points="0,10 10,0 0,0"/></svg>` : ""}
    ${fadeOutPx > 1 ? `<svg class="fade-ramp out" style="width:${fadeOutPx}px" viewBox="0 0 10 10" preserveAspectRatio="none"><polygon points="0,0 10,0 10,10"/></svg>` : ""}
    <div class="fade-handle in" data-fade="in" style="left:${Math.max(0, fadeInPx - 5)}px" title="Drag: fade in"></div>
    <div class="fade-handle out" data-fade="out" style="right:${Math.max(0, fadeOutPx - 5)}px" title="Drag: fade out"></div>
    ${kfDots}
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
    if (ev.button !== 0) return;
    const trkLocked = store.edl.tracks[clip.track]?.locked;
    if (state.activeTool === "blade") {
      if (trkLocked) {
        showToast(`Track ${clip.track} is locked.`, "error");
        return;
      }
      const rect = $("timelineTracksContainer").getBoundingClientRect();
      let clickSec = Math.max(0, (ev.clientX - rect.left) / state.pxPerSec);
      if (store.edl.snapping && !ev.shiftKey) clickSec = snapEdgeSec(clickSec, clip.id);
      const rightId = store.bladeSplitClip(clip.id, clickSec);
      if (rightId) {
        state.selectedItemId = rightId;
        showToast(`Blade split at ${formatTimecode(store.frame(clickSec), store.edl.fps || 30)}`);
      }
      return;
    }

    state.selectedItemId = clip.id;
    renderInspector();
    renderTimeline();

    if (trkLocked) return;
    beginClipGesture(ev, clip, isAudio);
  });

  return el;
}

/** Length of a media file in source seconds for trim limits (images / stills: unlimited). */
function mediaDurationFor(clip) {
  const media = state.mediaPool.get(clip.mediaId);
  if (!media || media.kind === "image" || clip.freeze) return Infinity;
  const d = Number(media.durationSec);
  return Number.isFinite(d) && d > 0 ? d : Infinity;
}

/** Snap a single edge time (trim / blade) to playhead, clip edges and markers, then to the frame grid. */
function snapEdgeSec(sec, selfId) {
  const snapped = snapTimelineSec(sec, 0, selfId);
  const markers = (store.edl.markers || []).map((m) => m.t);
  const tol = 8 / Math.max(1, state.pxPerSec);
  let best = snapped;
  if (Math.abs(snapped - sec) < 1e-9) {
    for (const t of markers) if (Math.abs(t - sec) < tol) best = t;
  }
  return store.frame(best);
}

/** The clip touching `clip` on the given side on the same track (for roll edits), if any. */
function touchingNeighbour(clip, side) {
  const list = (clip.track.startsWith("A") ? store.edl.audioClips : store.edl.videoClips).filter((c) => c.track === clip.track && c.id !== clip.id);
  const t0 = clip.timelineStartSec || 0;
  const t1 = t0 + clipTimelineDuration(clip);
  return side === "right"
    ? list.find((c) => Math.abs((c.timelineStartSec || 0) - t1) < 0.02) || null
    : list.find((c) => Math.abs((c.timelineStartSec || 0) + clipTimelineDuration(c) - t0) < 0.02) || null;
}

/**
 * One mouse gesture on a timeline clip, recorded as a single Undo step:
 * - drag body: move (and up / down to another track of the same kind; overlaps are overwritten on drop)
 * - Ctrl+drag body on V1: slide between neighbours · Alt+drag or Slip tool: slip
 * - drag an edge: trim (ripple on overlay tracks when Ripple is on) · Ctrl+drag an edge: roll the cut
 * - drag a corner dot: fade · Esc while dragging: cancel · Shift: no snapping
 */
function beginClipGesture(ev, clip, isAudio) {
  const speed = Math.max(0.25, Number(clip.speed) || 1);
  const trimSide = ev.target?.dataset?.trim;
  const fadeSide = ev.target?.dataset?.fade;
  const isSlip = !trimSide && !fadeSide && (ev.altKey || state.activeTool === "slip");
  const isSlide = !trimSide && !fadeSide && !isSlip && ev.ctrlKey && clip.track === "V1";
  const rollNb = trimSide && ev.ctrlKey ? touchingNeighbour(clip, trimSide) : null;
  const rollWith = rollNb
    ? { id: rollNb.id, startSec: rollNb.startSec, endSec: rollNb.endSec, timelineStartSec: rollNb.timelineStartSec, keyframes: JSON.parse(JSON.stringify(rollNb.keyframes || {})) }
    : null;
  const startX = ev.clientX;
  const origStart = clip.startSec;
  const origEnd = clip.endSec;
  const origTrack = clip.track;
  const origTlStart = clip.timelineStartSec || 0;
  const origFadeIn = Number(clip.fadeInSec) || 0;
  const origFadeOut = Number(clip.fadeOutSec) || 0;
  const origTlDur = (origEnd - origStart) / speed;
  const origKf = JSON.stringify(clip.keyframes || {});
  const listOf = (edl) => (isAudio ? edl.audioClips : edl.videoClips);
  const rippleFollowers = (store.edl.rippleEdit && clip.track !== "V1"
    ? listOf(store.edl).filter((c) => c.track === clip.track && c.id !== clip.id && (c.timelineStartSec || 0) >= origTlStart + origTlDur - 0.001)
    : []
  ).map((c) => ({ id: c.id, t0: c.timelineStartSec || 0 }));
  const sameKindTracks = isAudio ? ["A1", "A2", "A3", "A4", "A5", "A6"] : ["V1", "V2", "V3", "V4", "V5", "V6"];
  let moved = false;
  let snapshotTaken = false;

  const finish = (commit) => {
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mouseup", onUp);
    window.removeEventListener("keydown", onKey, true);
    document.body.classList.remove("bv-dragging");
    if (!snapshotTaken) return;
    if (!commit) {
      store.cancelGesture();
      showToast("Edit cancelled.");
      return;
    }
    store.endGesture(moved, {
      reason: "drag-trim",
      trackManualAction: "cutsTrimmed",
      mutator: (edl) => {
        const c = listOf(edl).find((x) => x.id === clip.id);
        if (!c) return;
        c.userLocked = true;
        // Overwrite edit: whatever the moved / trimmed clip now covers on its track is cut away
        if (!isSlip && !fadeSide && !rollWith) store.resolveOverlaps(clip.id, edl);
      }
    });
  };
  const onUp = () => finish(true);
  const onKey = (k) => {
    if (k.key === "Escape") {
      k.preventDefault();
      k.stopPropagation();
      finish(false);
    }
  };

  const onMove = (moveEv) => {
    const dxSec = (moveEv.clientX - startX) / state.pxPerSec;
    const laneTrack = isSlip || trimSide || fadeSide || isSlide ? null : document.elementFromPoint(moveEv.clientX, moveEv.clientY)?.closest?.(".track-lane")?.dataset?.track;
    const wantsTrack = laneTrack && sameKindTracks.includes(laneTrack) && laneTrack !== origTrack && !store.edl.tracks[laneTrack]?.locked ? laneTrack : null;
    if (!moved && Math.abs(dxSec) < 0.03 && !wantsTrack) return;
    if (!snapshotTaken) {
      store.beginGesture();
      snapshotTaken = true;
      document.body.classList.add("bv-dragging");
    }
    moved = true;
    const liveClip = listOf(store.edl).find((c) => c.id === clip.id);
    if (!liveClip) return;
    const noSnap = !store.edl.snapping || moveEv.shiftKey;

    if (fadeSide === "in") {
      liveClip.fadeInSec = Math.round(Math.max(0, Math.min(origTlDur / 2, origFadeIn + dxSec)) * 100) / 100;
    } else if (fadeSide === "out") {
      liveClip.fadeOutSec = Math.round(Math.max(0, Math.min(origTlDur / 2, origFadeOut - dxSec)) * 100) / 100;
    } else if (isSlip) {
      const maxDur = mediaDurationFor(liveClip);
      const len = origEnd - origStart;
      const cap = Number.isFinite(maxDur) ? maxDur - len : origStart + 3600;
      const nextStart = Math.max(0, Math.min(cap, origStart + store.frame(dxSec) * speed));
      liveClip.startSec = Math.round(nextStart * 1000) / 1000;
      liveClip.endSec = Math.round((nextStart + len) * 1000) / 1000;
      showToast(`Slip: in ${liveClip.startSec.toFixed(2)}s · out ${liveClip.endSec.toFixed(2)}s`);
    } else if (rollWith) {
      // Reset both sides, then roll the cut by the (snapped) distance
      const live = store.findItem(rollWith.id)?.item;
      if (!live) return;
      Object.assign(liveClip, { startSec: origStart, endSec: origEnd, timelineStartSec: origTlStart, keyframes: JSON.parse(origKf) });
      Object.assign(live, { startSec: rollWith.startSec, endSec: rollWith.endSec, timelineStartSec: rollWith.timelineStartSec, keyframes: JSON.parse(JSON.stringify(rollWith.keyframes)) });
      const cut0 = trimSide === "right" ? origTlStart + origTlDur : origTlStart;
      const cut = noSnap ? store.frame(cut0 + dxSec) : snapEdgeSec(cut0 + dxSec, clip.id);
      const [leftId, rightId] = trimSide === "right" ? [clip.id, rollWith.id] : [rollWith.id, clip.id];
      rollInPlace(store.edl, leftId, rightId, cut - cut0, mediaDurationFor);
      showToast(`Roll: cut at ${formatTimecode(cut, store.edl.fps || 30)}`);
    } else if (isSlide) {
      const live = listOf(store.edl);
      // Start from the original V1 state each move so the slide is exact
      const before = store._gesture?.before;
      if (before) {
        for (const c of live) {
          const b = before.videoClips.find((x) => x.id === c.id);
          if (b && c.track === "V1") Object.assign(c, { startSec: b.startSec, endSec: b.endSec, timelineStartSec: b.timelineStartSec, keyframes: JSON.parse(JSON.stringify(b.keyframes || {})) });
        }
      }
      const d = noSnap ? store.frame(dxSec) : snapEdgeSec(origTlStart + dxSec, clip.id) - origTlStart;
      slideInPlace(store.edl, clip.id, d, mediaDurationFor);
    } else if (trimSide === "left") {
      let edge = origTlStart + dxSec;
      edge = noSnap ? store.frame(edge) : snapEdgeSec(edge, clip.id);
      const nextStart = Math.max(0, Math.min(origEnd - 0.1 * speed, origStart + (edge - origTlStart) * speed));
      if (liveClip.freeze) {
        liveClip.endSec = Math.round(Math.max(origStart + 0.1, origEnd - (edge - origTlStart)) * 1000) / 1000;
      } else {
        liveClip.startSec = Math.round(nextStart * 1000) / 1000;
      }
      if (liveClip.track !== "V1") {
        const realShift = liveClip.freeze ? origEnd - liveClip.endSec : (liveClip.startSec - origStart) / speed;
        liveClip.timelineStartSec = Math.max(0, Math.round((origTlStart + realShift) * 1000) / 1000);
      }
    } else if (trimSide === "right") {
      const maxDur = mediaDurationFor(liveClip);
      let edge = origTlStart + origTlDur + dxSec;
      edge = noSnap ? store.frame(edge) : snapEdgeSec(edge, clip.id);
      const nextEnd = Math.max(origStart + 0.1 * speed, Math.min(maxDur, origStart + (edge - origTlStart) * speed));
      liveClip.endSec = Math.round(nextEnd * 1000) / 1000;
      // Ripple trim: following clips on this track move with the new out point
      const deltaTl = (liveClip.endSec - origEnd) / speed;
      for (const f of rippleFollowers) {
        const c = listOf(store.edl).find((x) => x.id === f.id);
        if (c) c.timelineStartSec = Math.max(0, Math.round((f.t0 + deltaTl) * 1000) / 1000);
      }
    } else {
      let nextT = Math.max(0, origTlStart + dxSec);
      nextT = noSnap ? store.frame(nextT) : store.frame(snapTimelineSec(nextT, origTlDur, clip.id));
      liveClip.timelineStartSec = Math.round(nextT * 1000) / 1000;
      if (wantsTrack || laneTrack === origTrack) liveClip.track = wantsTrack || origTrack;
    }

    if (liveClip.track === "V1" || origTrack === "V1") store.compactMagneticV1();
    renderTimeline();
    renderPreviewNow();
  };

  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);
  window.addEventListener("keydown", onKey, true);
}

function findSelectedItem() {
  if (!state.selectedItemId) return null;
  const v = store.edl.videoClips.find((c) => c.id === state.selectedItemId);
  if (v) return { kind: "video", item: v };
  const a = store.edl.audioClips.find((c) => c.id === state.selectedItemId);
  if (a) return { kind: "audio", item: a };
  const cap = store.edl.captions.find((c) => c.id === state.selectedItemId);
  if (cap) return { kind: "caption", item: cap };
  const mg = (store.edl.motionGraphics || []).find((c) => c.id === state.selectedItemId);
  if (mg) return { kind: "graphic", item: mg };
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
    titleEl.textContent = "Project Settings";
    clipBox.style.display = "none";
    capBox.style.display = "none";
  } else if (sel.kind === "graphic") {
    titleEl.textContent = `Graphic — ${sel.item.type}`;
    clipBox.style.display = "none";
    capBox.style.display = "none";
  } else if (sel.kind === "caption") {
    titleEl.textContent = "Caption";
    clipBox.style.display = "none";
    capBox.style.display = "block";
    $("inspCaptionText").value = sel.item.text || "";
    $("inspCapStart").value = Number(sel.item.startSec || 0).toFixed(2);
    $("inspCapEnd").value = Number(sel.item.endSec || 1).toFixed(2);
  } else {
    titleEl.textContent = `Clip — ${sel.item.name.slice(0, 22)}${state.uiMode === "pro" ? ` (${sel.item.track})` : ""}`;
    clipBox.style.display = "block";
    capBox.style.display = "none";
    const isAud = sel.kind === "audio";
    $("inspScale").disabled = isAud;
    $("inspPosX").disabled = isAud;
    $("inspPosY").disabled = isAud;
    $("inspOpacity").disabled = isAud;
    $("inspZoomPunch").disabled = isAud;
    if ($("inspBgRemoval")) $("inspBgRemoval").disabled = isAud;
    if ($("inspFaceMask")) $("inspFaceMask").disabled = isAud;

    $("inspScale").value = sel.item.scale ?? 1.0;
    $("inspScaleVal").textContent = `${Number(sel.item.scale ?? 1).toFixed(2)}x`;
    $("inspPosX").value = sel.item.posX ?? 0;
    $("inspPosXVal").textContent = `${Math.round(sel.item.posX ?? 0)}px`;
    $("inspPosY").value = sel.item.posY ?? 0;
    $("inspPosYVal").textContent = `${Math.round(sel.item.posY ?? 0)}px`;
    $("inspOpacity").value = sel.item.opacity ?? 1;
    $("inspOpacityVal").textContent = `${Math.round((sel.item.opacity ?? 1) * 100)}%`;
    $("inspZoomPunch").checked = Boolean(sel.item.zoomPunch);
    if ($("inspBgRemoval")) $("inspBgRemoval").checked = Boolean(sel.item.bgRemoval);
    if ($("inspFaceMask")) $("inspFaceMask").checked = Boolean(sel.item.faceMask);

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

  document.dispatchEvent(new CustomEvent("belvoid:inspector", { detail: sel }));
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
      ? `<strong>Learning your style:</strong> ${delta.manualEditsCount} change(s) since the AI cut · ${delta.cutsSplit} split · ${delta.cutsDeleted} deleted · average cut ${delta.avgCutSecDelta >= 0 ? "+" : ""}${delta.avgCutSecDelta}s · look: ${escapeHtml(gradeLabel(delta.preferredColorGrade))}. Ultra will use this next time.`
      : `<strong>Learning your style:</strong> run an AI cut first. Changes you make afterwards teach Ultra how you like to edit.`;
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
              <span><strong>Cut ${i + 1}:</strong> ${escapeHtml(c.name)} [${c.startSec.toFixed(2)}s &rarr; ${c.endSec.toFixed(2)}s]</span>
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
function dbToLinearGain(db) {
  const clamped = Math.max(-36, Math.min(12, Number(db) || 0));
  return Math.max(0, Math.min(1, Math.pow(10, clamped / 20)));
}

function isTrackAudible(trackKey) {
  const tracks = store.edl.tracks || {};
  if (tracks[trackKey]?.muted) return false;
  const group = trackKey.startsWith("V") ? VIDEO_TRACKS : AUDIO_TRACKS;
  const anySolo = group.some((t) => tracks[t]?.solo);
  return !anySolo || Boolean(tracks[trackKey]?.solo);
}

/** Fade-in/out gain multiplier (0..1) for a clip at timeline `sec`. */
function clipFadeGain(clip, sec) {
  const dur = clipTimelineDuration(clip);
  const local = sec - (clip.timelineStartSec || 0);
  let g = 1;
  const fi = Math.min(Number(clip.fadeInSec) || 0, dur / 2);
  const fo = Math.min(Number(clip.fadeOutSec) || 0, dur / 2);
  if (fi > 0.01 && local < fi) g *= Math.max(0, local / fi);
  if (fo > 0.01 && local > dur - fo) g *= Math.max(0, (dur - local) / fo);
  return g;
}

/** Source-level peak (0..1) of a clip at timeline `sec`, from extracted waveform peaks. */
function clipPeakAt(clip, sec) {
  const media = state.mediaPool.get(clip.mediaId);
  const peaks = (media && media.peaks && media.peaks.length ? media.peaks : clip.peaks) || [];
  const mediaDur = Number(media?.durationSec) || 0;
  if (!peaks.length || mediaDur <= 0) return 0;
  const srcSec = clip.startSec + (sec - (clip.timelineStartSec || 0)) * Math.max(0.25, clip.speed || 1);
  const idx = Math.floor((srcSec / mediaDur) * peaks.length);
  return Math.max(0, Math.min(1, Number(peaks[Math.max(0, Math.min(peaks.length - 1, idx))]) || 0));
}

function getActiveVideoClipsAt(sec) {
  const edl = store.edl;
  const total = store.getTotalDuration();
  const lookupSec = total > 0 && sec >= total ? Math.max(0, total - 0.001) : Math.max(0, sec);
  const active = [];
  for (const clip of edl.videoClips) {
    if (!isTrackAudible(clip.track)) continue;
    const speed = Math.max(0.25, Number(clip.speed) || 1);
    const dur = Math.max(0.05, (clip.endSec - clip.startSec) / speed);
    const t0 = clip.timelineStartSec || 0;
    if (lookupSec >= t0 && lookupSec < t0 + dur) {
      active.push(clip);
    }
  }
  // Sort bottom-to-top (V1 first, then V2..V6)
  active.sort(
    (a, b) =>
      (Number(String(a.track || "V1").slice(1)) || 1) -
      (Number(String(b.track || "V1").slice(1)) || 1)
  );
  return active;
}

function getActiveAudioClipsAt(sec) {
  const edl = store.edl;
  const active = [];
  for (const clip of edl.audioClips) {
    if (clip.mute || !isTrackAudible(clip.track)) continue;
    const speed = Math.max(0.25, Number(clip.speed) || 1);
    const dur = Math.max(0.05, (clip.endSec - clip.startSec) / speed);
    const t0 = clip.timelineStartSec || 0;
    if (sec >= t0 && sec < t0 + dur) {
      active.push(clip);
    }
  }
  return active;
}

/**
 * Seek a media element toward `target` (source seconds) without fighting an in-flight seek.
 * During playback the timeline clock keeps moving while the decoder seeks, so re-seeking on every
 * frame (the old behaviour) restarted the seek forever and left the viewer black after each cut.
 * Now: never interrupt a pending seek unless it is far off, and aim ahead by the measured seek latency.
 */
function seekMediaElementToward(el, target, isPlaying, tolerance, maxSec) {
  if (!el || el.readyState < 1) return;
  if (!el._bvSeekHooked) {
    el._bvSeekHooked = true;
    el._bvSeekLatency = 0;
    el.addEventListener("seeked", () => {
      if (el._bvSeekStartedAt) {
        const lat = (performance.now() - el._bvSeekStartedAt) / 1000;
        el._bvSeekLatency = Math.max(0, Math.min(1.2, lat));
        el._bvSeekStartedAt = 0;
      }
    });
  }
  const drift = Math.abs((el.currentTime || 0) - target);
  if (drift <= tolerance) return;
  if (el.seeking && drift < 1.5) return;
  const lead = isPlaying ? (el._bvSeekLatency || 0) * Math.max(0.25, el.playbackRate || 1) : 0;
  const aim = Math.max(0, Math.min(Number.isFinite(maxSec) ? maxSec : target + lead, target + lead));
  try {
    el._bvSeekStartedAt = performance.now();
    el.currentTime = aim;
  } catch {
    // Ignore seek before metadata ready
  }
}

/** Seekable timeline clips (video files and audio), for the deck planner. */
function seekableTimelineClips() {
  const out = [];
  for (const c of store.edl.videoClips) {
    if (!isTrackAudible(c.track)) continue;
    const m = state.mediaPool.get(c.mediaId);
    if (m && m.kind !== "image") out.push(c);
  }
  for (const c of store.edl.audioClips) {
    if (!c.mute && isTrackAudible(c.track)) out.push(c);
  }
  return out;
}

/** The decoder element that plays `clip` right now (a pre-rolled deck after a cut). */
function mediaElementForClip(clip) {
  if (!clip) return null;
  return playbackDecks ? playbackDecks.elementFor(clip) || state.mediaElements.get(clip.mediaId) : state.mediaElements.get(clip.mediaId);
}

/**
 * Keep a playing element locked to the timeline clock. Small drift is corrected by nudging the
 * playback rate (inaudible, no stutter); only a large jump seeks.
 */
function steerPlayback(el, targetSrcSec, baseRate, maxSec) {
  const drift = targetSrcSec - (el.currentTime || 0); // > 0: element is behind
  if (Math.abs(drift) > 0.35 || el.paused) {
    seekMediaElementToward(el, targetSrcSec, true, 0.35, maxSec);
    el.playbackRate = baseRate;
    return;
  }
  const correction = Math.abs(drift) > 0.025 ? Math.max(-0.06, Math.min(0.06, drift * 0.5)) : 0;
  el.playbackRate = Math.min(4, Math.max(0.25, baseRate * (1 + correction)));
}

function syncMediaPlaybackAt(sec, isPlaying) {
  const activeVideo = getActiveVideoClipsAt(sec);
  const activeAudio = getActiveAudioClipsAt(sec);
  const total = store.getTotalDuration();
  const lookupSec = total > 0 && sec >= total ? Math.max(0, total - 0.001) : Math.max(0, sec);
  const forward = isPlaying && state.shuttleSpeed > 0;
  const seekable = playbackDecks ? seekableTimelineClips() : [];
  if (playbackDecks) playbackDecks.update(seekable, lookupSec, forward);
  const usedEls = new Set();

  for (const clip of activeVideo) {
    const el = mediaElementForClip(clip);
    if (!el || el.tagName !== "VIDEO") continue;
    usedEls.add(el);
    const speed = Math.max(0.25, Number(clip.speed) || 1);
    const clipStart = clip.timelineStartSec || 0;
    const relSec = Math.max(0, sec - clipStart);
    const rawTarget = clip.freeze ? clip.startSec : clip.startSec + relSec * speed;
    const maxSrc = Number.isFinite(el.duration) && el.duration > 0 ? Math.max(0, el.duration - 0.02) : clip.endSec;
    const targetSrcSec = Math.max(0, Math.min(rawTarget, Math.min(clip.endSec, maxSrc)));

    const trkGain = clip.track === "V1" ? store.edl.tracks.A1?.gainDb || 0 : -6;
    el.volume = Math.max(0, Math.min(1, dbToLinearGain((clip.gainDb || 0) + trkGain) * clipFadeGain(clip, sec)));
    el.muted = Boolean(clip.muteAudio || clip.freeze || state.voRecording || (clip.track === "V1" && !isTrackAudible("A1")) || state.shuttleSpeed <= 0);
    if ("preservesPitch" in el) el.preservesPitch = clip.preservePitch !== false;
    if (clip.freeze) {
      seekMediaElementToward(el, targetSrcSec, false, 0.05, Math.min(clip.endSec, maxSrc));
      if (!el.paused) el.pause();
    } else if (forward) {
      steerPlayback(el, targetSrcSec, Math.min(4, Math.max(0.25, speed * state.shuttleSpeed)), Math.min(clip.endSec, maxSrc));
      if (el.paused) el.play().catch(() => {});
    } else {
      seekMediaElementToward(el, targetSrcSec, isPlaying, isPlaying ? 0.28 : 0.05, Math.min(clip.endSec, maxSrc));
      if (!el.paused) el.pause();
    }
  }

  // Sync independent A1-A6 audio tracks (voiceover, music, SFX)
  for (const aclip of activeAudio) {
    const el = mediaElementForClip(aclip);
    if (!el || (el.tagName !== "AUDIO" && el.tagName !== "VIDEO")) continue;
    usedEls.add(el);
    const speed = Math.max(0.25, Number(aclip.speed) || 1);
    const targetSrcSec = Math.max(0, aclip.startSec + (sec - (aclip.timelineStartSec || 0)) * speed);
    const trkCfg = store.edl.tracks[aclip.track] || {};
    // Auto-ducking: lower music only while dialogue/voiceover is actually speaking (peak-gated)
    const isMusic = trkCfg.role === "music" || aclip.role === "music";
    let voiceActive = false;
    if (isMusic && store.edl.enableSidechainDucking) {
      const dialogue = [
        ...activeVideo.filter((c) => c.track === "V1" && !c.muteAudio && isTrackAudible("A1")),
        ...activeAudio.filter((c) => (store.edl.tracks[c.track]?.role || c.role) === "dialogue")
      ];
      voiceActive = dialogue.some((c) => clipPeakAt(c, sec) > 0.06);
    }
    const duckBonus = voiceActive ? Math.min(0, Number(store.edl.musicDuckingDb) || -14) : 0;
    el.volume = Math.max(0, Math.min(1, dbToLinearGain((aclip.gainDb || 0) + (trkCfg.gainDb || 0) + duckBonus) * clipFadeGain(aclip, sec)));
    el.muted = Boolean(aclip.mute || state.voRecording || !isTrackAudible(aclip.track) || state.shuttleSpeed <= 0);
    if ("preservesPitch" in el) el.preservesPitch = aclip.preservePitch !== false;
    if (forward) {
      steerPlayback(el, targetSrcSec, Math.min(4, Math.max(0.25, speed * state.shuttleSpeed)), aclip.endSec);
      if (el.paused) el.play().catch(() => {});
    } else {
      seekMediaElementToward(el, targetSrcSec, isPlaying, isPlaying ? 0.28 : 0.08, aclip.endSec);
      if (!el.paused) el.pause();
    }
  }

  // Park the decks of clips that start within the pre-roll window on their first frame
  if (playbackDecks && forward) {
    for (const up of playbackDecks.upcomingClips(seekable)) {
      const el = mediaElementForClip(up);
      if (!el || usedEls.has(el)) continue;
      usedEls.add(el);
      el.muted = true;
      if (!el.paused) el.pause();
      seekMediaElementToward(el, Math.max(0, up.startSec), false, 0.04, up.endSec);
    }
  }

  // Pause every element that is not playing a clip right now
  for (const el of state.mediaElements.values()) {
    if ((el.tagName === "VIDEO" || el.tagName === "AUDIO") && !usedEls.has(el) && !el.paused) el.pause();
  }
  if (playbackDecks) {
    for (const { el } of playbackDecks.allExtras()) {
      if (!usedEls.has(el) && !el.paused) el.pause();
    }
  }

  return activeVideo;
}

/**
 * While playing forward, follow the main picture's own clock so the playhead never drifts away
 * from what is on screen (the frame clock alone drifts on a busy PC).
 */
function masterClockSec(fallbackSec) {
  if (state.shuttleSpeed <= 0) return fallbackSec;
  const primary = getActiveVideoClipsAt(fallbackSec).find((c) => c.track === "V1" && !c.freeze);
  if (!primary) return fallbackSec;
  const el = mediaElementForClip(primary);
  if (!el || el.tagName !== "VIDEO" || el.paused || el.seeking || el.readyState < 3) return fallbackSec;
  const speed = Math.max(0.25, Number(primary.speed) || 1);
  const src = el.currentTime || 0;
  if (src < primary.startSec - 0.01 || src > primary.endSec + 0.01) return fallbackSec;
  const tl = (primary.timelineStartSec || 0) + (src - primary.startSec) / speed;
  // Only trust it when it is close (a fresh cut / seek is handled by the frame clock)
  return Math.abs(tl - fallbackSec) < 0.15 ? fallbackSec + (tl - fallbackSec) * 0.5 : fallbackSec;
}

function animationTick(ts) {
  if (!state.lastFrameTs) state.lastFrameTs = ts;
  const dt = Math.min(0.1, (ts - state.lastFrameTs) / 1000);
  state.lastFrameTs = ts;

  const total = store.getTotalDuration();
  if (state.shuttleSpeed !== 0 && total > 0) {
    state.playheadSec = masterClockSec(state.playheadSec + dt * state.shuttleSpeed);
    if (state.playheadSec >= total) {
      state.playheadSec = total;
      state.shuttleSpeed = 0;
    } else if (state.playheadSec < 0) {
      state.playheadSec = 0;
      state.shuttleSpeed = 0;
    }
    updatePlayheadUi();
  }

  // While paused and nothing changed, redraw a few times a second instead of every frame: a full
  // GPU upload of the frame 60 times a second while idle kept the CPU busy on PCs without a fast
  // GPU (and made the Library robot time out in CI). Seeks that settle later still show within 0.2 s.
  const idleKey = state.shuttleSpeed === 0 ? `${state.playheadSec}|${store.revision}|${state.splitView ? state.splitPos : 0}|${state.selectedItemId || ""}` : "";
  if (!idleKey || idleKey !== state.lastIdleKey || ts - (state.lastIdleDrawTs || 0) > 200) {
    state.lastIdleKey = idleKey;
    state.lastIdleDrawTs = ts;
    const activeClips = syncMediaPlaybackAt(state.playheadSec, state.shuttleSpeed !== 0);
    if (viewerRenderer) {
      viewerRenderer.renderFrame(activeClips, store.edl, state.playheadSec);
    }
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
// Turn a server or parser error into one plain sentence (no JSON or "AI Director" jargon).
function plainAutoCutError(err) {
  let msg = String(err?.message || err || "").replace(/^\s*\[AI Director Error\]:\s*/i, "").trim();
  if (!msg || /JSON|SyntaxError|position \d+|array element|Unexpected (token|end)|AI Director/i.test(msg)) {
    msg = "The AI couldn't finish planning this edit. Please run Auto-Cut again. Any unused credits go back to your wallet.";
  }
  return /[.!?]$/.test(msg) ? msg : `${msg}.`;
}

// Taxtron Cloud AI Auto-Edit (https://taxtron.in/api/auto-edit + Bearer Token)
// ============================================================================
function setSelectedTier(tier) {
  if (!TIER_META[tier]) return;
  state.selectedTier = tier;
  document.querySelectorAll(".tier-option").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tier === tier);
  });
  refreshTierLabels();
}

// Credit packs are no longer sold (2.12.0). "Get AI" opens AI & costs (plans + AI balance), or the
// pricing page when that window isn't loaded. [data-buy-credits] is kept so older markup still works.
const PRICING_URL = "https://belvoid.com/pricing/#plans";

function openBuyCredits() {
  if (studioHost?.ownAi?.open) {
    studioHost.ownAi.open();
    return;
  }
  openExternalUrl(PRICING_URL).catch((err) => {
    showToast(`Could not open the browser: ${err?.message || err}. Go to belvoid.com/pricing.`, "error");
  });
  showToast("Unlock AI once on belvoid.com/pricing with the same Google account. It shows up here by itself.", "info");
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest?.("[data-buy-credits]");
  if (!btn) return;
  e.preventDefault();
  openBuyCredits();
});

// Coming back from the browser after paying: re-read the wallet in case the live listener lagged.
window.addEventListener("focus", () => {
  if (walletClient?.user) walletClient.refreshWallet?.().catch?.(() => {});
  refreshTierLabels();
});


function showApiRecovery(title, message, { offerBuy = false } = {}) {
  state.lastApiRecovery = { title, message };
  document.querySelectorAll(".recovery-banner [data-buy-credits]").forEach((b) => (b.style.display = offerBuy ? "" : "none"));
  for (const [boxId, titleId, msgId] of [
    ["copilotApiRecovery", "copilotApiRecoveryTitle", "copilotApiRecoveryMsg"],
    ["aiCutApiRecovery", "aiCutApiRecoveryTitle", "aiCutApiRecoveryMsg"]
  ]) {
    const box = $(boxId);
    const tEl = $(titleId);
    const mEl = $(msgId);
    if (box) box.style.display = "flex";
    if (tEl) tEl.textContent = title;
    if (mEl) mEl.textContent = message;
  }
}

function clearApiRecovery() {
  state.lastApiRecovery = null;
  for (const boxId of ["copilotApiRecovery", "aiCutApiRecovery"]) {
    const box = $(boxId);
    if (box) box.style.display = "none";
  }
}

function showAuthRecovery(title, message) {
  for (const [boxId, titleId, msgId] of [
    ["copilotAuthRecovery", "copilotAuthRecoveryTitle", "copilotAuthRecoveryMsg"],
    ["aiCutAuthRecovery", "aiCutAuthRecoveryTitle", "aiCutAuthRecoveryMsg"]
  ]) {
    const box = $(boxId);
    const tEl = $(titleId);
    const mEl = $(msgId);
    if (box) box.style.display = "flex";
    if (tEl) tEl.textContent = title;
    if (mEl) mEl.textContent = message;
  }
}

function clearAuthRecovery() {
  for (const boxId of ["copilotAuthRecovery", "aiCutAuthRecovery"]) {
    const box = $(boxId);
    if (box) box.style.display = "none";
  }
}

async function blobToBase64(blob) {
  const buf = await blob.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

async function runCloudAiAutoEdit(promptOverride = null) {
  if (state.isAiRunning) return;
  const videoAssets = [...state.mediaPool.values()].filter((m) => m.kind === "video");
  if (!videoAssets.length) {
    showToast("Import at least one local video clip (or load the sample reel) before running Cloud AI Auto-Edit.", "error");
    return;
  }

  const tier = state.selectedTier;
  let token = await walletClient.getBearerToken(false);
  if (!token && (tier === "pro" || tier === "ultra")) {
    showAuthRecovery(
      "Sign In Required",
      `Sign in with Google to run ${tierLabel(tier)}, or switch to Essential / Local Peak Cut (0 cr).`
    );
    showToast(`Sign in with Firebase Auth first to run ${tierLabel(tier)}.`, "error");
    return;
  }

  if (navigator.onLine === false) {
    showApiRecovery(
      "Offline — Timeline Preserved",
      "You appear to be offline. Your clips, edits, and prompt are safe; reconnect to run Cloud AI or use Local Peak Cut (0 cr)."
    );
    showToast("Offline: reconnect for Cloud AI or use Local Peak Cut (0 cr).", "error");
    return;
  }

  clearApiRecovery();
  state.isAiRunning = true;
  if ($("copilotRunAiBtn")) $("copilotRunAiBtn").disabled = true;
  if ($("aiCutRunBtn")) $("aiCutRunBtn").disabled = true;
  if ($("aiCutStatusBadge")) $("aiCutStatusBadge").textContent = `Running ${tierLabel(tier)}...`;
  updateOnboardingAndJourneyUi(`Running Cloud AI (${tierLabel(tier)})...`);

  try {
    const rawPromptText =
      (promptOverride !== null ? promptOverride : $("copilotPromptInput")?.value || $("aiCutPromptInput")?.value || "").trim();
    const activePack = getActivePack();
    const packPromptPrefix = activePack?.promptMd ? `[Editor Pack: ${activePack.name}]\n${activePack.promptMd}` : "";
    const promptText = [packPromptPrefix, rawPromptText].filter(Boolean).join("\n\n");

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
      ...(tier === "ultra" ? { editDeltaSummary, styleProfile: walletClient.wallet.styleProfile } : {}),
      ...(studioHost?.ai?.directorTranscript() ? { listenAnalysis: { timedTranscript: studioHost.ai.directorTranscript() } } : {})
    };

    const callAutoEdit = async (bearer) => {
      const headers = {
        "Content-Type": "application/json",
        "X-Taxtron-Tier": tier,
        "X-Taxtron-Run-Id": runId
      };
      if (bearer) {
        headers.Authorization = `Bearer ${bearer}`;
      }
      return fetchWithTimeout(
        `${AI_API_BASE}/auto-edit`,
        {
          method: "POST",
          headers,
          body: JSON.stringify(payload)
        },
        130_000
      );
    };

    let res = await callAutoEdit(token);

    // If Firebase ID token expired mid-session, force-refresh once and retry seamlessly
    if (res.status === 401 && walletClient.user) {
      const refreshed = await walletClient.getBearerToken(true);
      if (refreshed) {
        token = refreshed;
        res = await callAutoEdit(token);
      }
    }

    const data = await res.json().catch(() => ({}));

    if (res.status === 401) {
      const wasSignedIn = Boolean(walletClient.user);
      const msg = wasSignedIn
        ? "Your sign-in token expired. Please click Sign In again — your timeline clips and prompt are preserved."
        : "Sign in with Google to run Cloud AI. Your clips and prompt are kept — or use Local Peak Cut (0 cr) without an account.";
      walletClient.setAuthError(msg);
      showApiRecovery(wasSignedIn ? "Session Expired (401)" : "Sign In Required", msg);
      if ($("aiCutStatusBadge")) $("aiCutStatusBadge").textContent = wasSignedIn ? "Session Expired — Sign In" : "Sign In Required";
      showToast(msg, "error");
      return;
    }

    if (res.status === 402) {
      const lowBalance = data.code === "AI_BALANCE_LOW";
      const msg = lowBalance
        ? `${data.error || "Your AI balance is too low for this run."} Your timeline is preserved.`
        : `${TIER_META[tier].name} needs ${data.required ?? TIER_META[tier].cost} credits and you have ${data.balance ?? 0}. Your timeline is preserved.`;
      const next = lowBalance
        ? "Add AI balance in AI & costs, or keep editing and exporting on this PC for free."
        : "Unlock Belvoid AI at cost (₹150 once, real provider prices) in AI & costs, or keep editing and exporting on this PC for free.";
      showApiRecovery(lowBalance ? "AI balance too low" : "Not enough credits", `${msg} ${next}`, { offerBuy: true });
      showToast(msg, "error");
      if ($("aiCutStatusBadge")) $("aiCutStatusBadge").textContent = lowBalance ? "AI balance too low" : "Not enough credits";
      return;
    }

    if (!res.ok) {
      throw new Error(data.error || `AI Director failed (HTTP ${res.status})`);
    }

    if (data.wallet || data.styleProfile) {
      walletClient.applyServerWalletUpdate(data.wallet, data.styleProfile);
    }
    if (data.billing === "at_cost" && data.cost) {
      showToast(`${TIER_META[tier].name} done · real cost ₹${Number(data.cost.inr || 0).toFixed(2)} from your AI balance (now ₹${Number(data.aiBalanceInr || 0).toFixed(2)}).`, "success");
      studioHost?.byok?.refreshPass?.({ force: true })?.catch?.(() => {});
    }

    if (data.edl) {
      store.applyAiDirectorEdl(data.edl, state.mediaPool);
      const captionText = (data.edl.captions || [])
        .map((c) => c.text || (Array.isArray(c.words) ? c.words.map((w) => w.text).join(" ") : ""))
        .join(" ");
      if (/[\u0900-\u097F]/.test(captionText)) {
        store.commit((d) => {
          d.captionStyle.fontName = "Noto Sans Devanagari";
        }, { reason: "devanagari-font", skipUndo: true });
      }
      // With a word-by-word transcript, captions follow the real voice instead of the AI's guess.
      const voiceCaptions = Boolean(studioHost?.ai?.afterAutoCut());
      state.lastAiRunId = runId;
      state.hasRunAiCut = true;
      state.playheadSec = 0;
      const resolvedTranscript = data.transcript ? String(data.transcript) : captionText;
      if (resolvedTranscript) {
        state.lastTranscript = resolvedTranscript;
        if ($("aiTranscriptBox")) $("aiTranscriptBox").textContent = resolvedTranscript;
      }
      renderPreviewNow();
      showToast(
        `AI Cut applied (${data.model || tier})${data.usedCreatorDna ? " + Creator DNA synced" : ""}${voiceCaptions ? ". Captions follow your voice word by word" : ""}!`
      );
      if ($("aiCutStatusBadge")) $("aiCutStatusBadge").textContent = `Done (${data.model || tier})`;
    }
  } catch (err) {
    const isTimeout = err?.name === "AbortError";
    const isNetwork = isTimeout || err?.name === "TypeError" || navigator.onLine === false;
    const humanMsg = isTimeout
      ? "Cloud AI timed out after 2 minutes. Your clips and prompt are preserved; any unexecuted server credits are automatically refunded."
      : isNetwork
      ? "Network connection dropped during Cloud AI Auto-Edit. Your timeline state is preserved and unexecuted credits are refunded."
      : `${plainAutoCutError(err)} Your timeline is unchanged.`;
    showApiRecovery(isTimeout ? "Request Timed Out" : isNetwork ? "Network Interrupted" : "Auto-Cut didn't finish", humanMsg);
    showToast(humanMsg, "error");
    if ($("aiCutStatusBadge")) $("aiCutStatusBadge").textContent = isTimeout ? "Timed Out" : "Error";
    walletClient.refreshWallet().catch(() => {});
  } finally {
    state.isAiRunning = false;
    if ($("copilotRunAiBtn")) $("copilotRunAiBtn").disabled = false;
    if ($("aiCutRunBtn")) $("aiCutRunBtn").disabled = false;
    updateOnboardingAndJourneyUi();
  }
}

// ============================================================================
// Integrated 8 AI Tools Suite (Live Preview + EDL + FFmpeg Parity)
// ============================================================================
function getTargetVideoClipForTool() {
  const sel = findSelectedItem();
  if (sel && sel.kind === "video") return sel.item;
  const under = getActiveVideoClipsAt(state.playheadSec)[0];
  if (under) return under;
  return store.edl.videoClips[0] || null;
}

function buildSynthesizedVoiceoverWavBlob(durationSec = 2.6) {
  const sampleRate = 22050;
  const numSamples = Math.floor(sampleRate * Math.max(1, durationSec));
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);
  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, numSamples * 2, true);

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const env = Math.sin(Math.min(1, t / 0.15) * (Math.PI / 2)) * Math.sin(Math.min(1, (durationSec - t) / 0.25) * (Math.PI / 2));
    const cadence = 0.5 + 0.5 * Math.sin(2 * Math.PI * 3.2 * t);
    const val = (Math.sin(2 * Math.PI * 220 * t) * 0.16 + Math.sin(2 * Math.PI * 440 * t) * 0.08) * env * cadence;
    view.setInt16(44 + i * 2, Math.max(-32767, Math.min(32767, Math.round(val * 32767))), true);
  }
  return new Blob([buffer], { type: "audio/wav" });
}

function base64ToBlob(base64, mimeType = "audio/wav") {
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mimeType });
}

function sampleActiveFrameLumaSat() {
  try {
    const clip = getTargetVideoClipForTool();
    const el = clip ? state.mediaElements.get(clip.mediaId) : null;
    if (!isMediaDrawable(el)) return null;
    const c = document.createElement("canvas");
    c.width = 24;
    c.height = 24;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(el, 0, 0, 24, 24);
    const data = ctx.getImageData(0, 0, 24, 24).data;
    let lumaSum = 0;
    let satSum = 0;
    const n = data.length / 4;
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i] / 255;
      const g = data[i + 1] / 255;
      const b = data[i + 2] / 255;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      lumaSum += 0.2126 * r + 0.7152 * g + 0.0722 * b;
      satSum += max > 0 ? (max - min) / max : 0;
    }
    return { avgLuma: lumaSum / n, avgSat: satSum / n };
  } catch {
    return null;
  }
}

function syncAiToolButtonStates() {
  const clip = getTargetVideoClipForTool();
  const edl = store.edl;
  const activeMap = {
    bg_removal: Boolean(clip?.bgKey?.mode),
    face_mask: Boolean(clip?.faceMask),
    color_assist: edl.colorGrade !== "none",
    audio_enhance: Boolean(edl.enableLoudnorm && edl.enableSidechainDucking),
    captions: edl.captions.length > 0
  };
  document.querySelectorAll(".ai-tool-btn").forEach((btn) => {
    const key = btn.dataset.aiTool;
    btn.classList.toggle("btn-active", Boolean(activeMap[key]));
  });
}

async function runAiTool(toolId) {
  // 2.9.0: real AI voiceover (Sarvam + Gemini, on credits) and background removal have their own panels.
  const bvModules = window.__TAXTRON_DESKTOP__ || {};
  if (toolId === "voiceover" && bvModules.voiceover?.open) return bvModules.voiceover.open($("copilotPromptInput")?.value || "");
  if (toolId === "bg_removal" && bvModules.bgRemove?.open) return bvModules.bgRemove.open();
  if (state.isAiRunning) {
    showToast("Another AI action is currently running...");
    return;
  }

  const videoClip = getTargetVideoClipForTool();
  const hasAnyVideo = store.edl.videoClips.length > 0 || [...state.mediaPool.values()].some((m) => m.kind === "video" || m.kind === "image");

  try {
    if (toolId === "cut") {
      if (!hasAnyVideo) {
        showToast("Import a video clip first (or click Load Sample Clip) to run AI Cut.", "error");
        return;
      }
      if (store.edl.videoClips.length === 0) {
        const firstAsset = [...state.mediaPool.values()].find((m) => m.kind === "video" || m.kind === "image");
        if (firstAsset) addClipAndPreview(firstAsset, "V1");
      }
      // If signed in & online with video asset, invoke Cloud AI Director; otherwise smart local peak cut
      const token = await walletClient.getBearerToken();
      const hasVideoAsset = [...state.mediaPool.values()].some((m) => m.kind === "video");
      if (token && hasVideoAsset && navigator.onLine !== false) {
        await runCloudAiAutoEdit();
        return;
      }
      store.commit(
        (edl) => {
          const target = edl.videoClips.find((c) => c.track === "V1") || edl.videoClips[0];
          if (!target) return;
          const dur = Math.max(0.5, target.endSec - target.startSec);
          target.zoomPunch = true;
          target.scale = Math.max(1.06, Number(target.scale) || 1.0);
          if (dur > 3.0) {
            const trimEdge = Math.min(0.35, dur * 0.06);
            target.startSec = Math.round((target.startSec + trimEdge) * 1000) / 1000;
            target.endSec = Math.round((target.endSec - trimEdge) * 1000) / 1000;
          }
        },
        { reason: "ai-tool-cut", trackManualAction: "cutsTrimmed" }
      );
      state.hasRunAiCut = true;
      state.playheadSec = 0;
      renderPreviewNow();
      updateOnboardingAndJourneyUi("Free offline cut applied. Check it, then Export.");
      showToast("Free quick trim applied (trimmed edges + zoom-in hook). Sign in for the full AI Auto-Cut.");
      return;
    }

    if (toolId === "stt" && studioHost?.ai) {
      // Word-by-word transcript (any length) in the Transcript editor.
      studioHost.ai.openDrawer();
      if (!studioHost.ai.hasTranscript()) await studioHost.ai.transcribeAll();
      const words = studioHost.ai.timelineWords();
      if (words.length) {
        state.lastTranscript = words.map((w) => w.t).join(" ");
        if ($("aiTranscriptBox")) $("aiTranscriptBox").textContent = state.lastTranscript;
      }
      return;
    }

    if (toolId === "stt") {
      const mediaWithAudio = [...state.mediaPool.values()].find((m) => m.audioBase64 || m.hasAudio);
      if (!mediaWithAudio && !videoClip) {
        showToast("Import a video or audio clip first to run Speech-to-Text.", "error");
        return;
      }
      state.isAiRunning = true;
      if ($("aiCutStatusBadge")) $("aiCutStatusBadge").textContent = "Running STT...";
      let transcriptText = "";
      let phrases = [];
      let sttWarning = "";

      if (mediaWithAudio?.audioBase64 && navigator.onLine !== false) {
        try {
          let token = await walletClient.getBearerToken();
          const callStt = (bearer) =>
            fetchWithTimeout(
              `${AI_API_BASE}/listen-analyze`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  ...(bearer ? { Authorization: `Bearer ${bearer}` } : {})
                },
                body: JSON.stringify({
                  audioBase64: mediaWithAudio.audioBase64,
                  audioMimeType: "audio/mpeg",
                  clipsManifest: [
                    {
                      clipId: mediaWithAudio.id,
                      fileName: mediaWithAudio.name,
                      durationSec: mediaWithAudio.durationSec || 10
                    }
                  ]
                })
              },
              35_000
            );

          let res = await callStt(token);
          if (res.status === 401 && walletClient.user) {
            const refreshed = await walletClient.getBearerToken(true);
            if (refreshed) {
              token = refreshed;
              res = await callStt(token);
            }
          }
          const data = await res.json().catch(() => ({}));
          if (res.status === 401) {
            sttWarning = "Sign-in token expired; timeline preserved with local 16kHz audio index.";
            walletClient.setAuthError("Your session expired during transcription. Click Sign In to reconnect.");
          } else if (!res.ok) {
            sttWarning = data.error || `Cloud transcription isn't available right now (error ${res.status}), so a basic offline transcript was used.`;
          } else if (data.transcript) {
            transcriptText = String(data.transcript);
            phrases = Array.isArray(data.phrases) ? data.phrases : [];
          }
        } catch (sttErr) {
          sttWarning =
            sttErr?.name === "AbortError"
              ? "Cloud transcription timed out — timeline preserved with local 16kHz audio index."
              : "Network drop during cloud transcription — timeline preserved with local 16kHz audio index.";
          appendLog("mediaIngestLog", `[STT] ${sttWarning} (${sttErr?.message || sttErr})`);
        }
      }

      if (!transcriptText) {
        const total = Math.max(2, store.getTotalDuration() || mediaWithAudio?.durationSec || 5);
        transcriptText = `[Offline — ${mediaWithAudio?.name || videoClip?.name}] 0.0s–${total.toFixed(1)}s: speech found and ready for captions. Sign in for a full word-by-word transcript.`;
      }

      state.lastTranscript = transcriptText;
      if ($("aiTranscriptBox")) $("aiTranscriptBox").textContent = transcriptText;

      if (phrases.length > 0) {
        store.commit((edl) => {
          edl.burnCaptions = true;
          edl.captions = phrases.map((p) => {
            const hl = new Set((p.highlightWords || []).map((w) => String(w).toLowerCase()));
            const words = String(p.text || "")
              .trim()
              .split(/\s+/)
              .filter(Boolean)
              .map((w) => ({
                text: w,
                startSec: Number(p.startSec) || 0,
                endSec: Number(p.endSec) || 1,
                highlight: hl.has(w.toLowerCase())
              }));
            return {
              id: nextId("cap"),
              startSec: Math.max(0, Number(p.startSec) || 0),
              endSec: Math.max((Number(p.startSec) || 0) + 0.3, Number(p.endSec) || 1.2),
              text: String(p.text || ""),
              words,
              userLocked: false
            };
          });
          if (/[\u0900-\u097F]/.test(transcriptText)) {
            edl.captionStyle.fontName = "Noto Sans Devanagari";
          }
        }, { reason: "ai-tool-stt", trackManualAction: "captionEdits" });
      }
      if ($("aiCutStatusBadge")) $("aiCutStatusBadge").textContent = sttWarning ? "STT Fallback" : "STT Ready";
      renderPreviewNow();
      if (sttWarning) {
        showToast(sttWarning, "error");
      } else {
        showToast(phrases.length ? `STT complete: ${phrases.length} timed caption phrases synced!` : "STT transcript indexed.");
      }
      return;
    }

    if (toolId === "captions" && studioHost?.ai) {
      // Captions come from the real voice (word timing), never from the prompt text.
      if (!store.edl.videoClips.length) {
        showToast("Add a video with speech to the timeline first.", "error");
        return;
      }
      if (!studioHost.ai.hasTranscript()) {
        studioHost.ai.openDrawer();
        if (!(await studioHost.ai.transcribeAll())) return;
      }
      studioHost.ai.makeCaptions();
      return;
    }

    if (toolId === "captions") {
      const total = Math.max(2.5, store.getTotalDuration());
      const promptSeed = ($("copilotPromptInput")?.value || $("aiCutPromptInput")?.value || state.lastTranscript || "").trim();
      const rawWords = promptSeed
        ? promptSeed.replace(/\[[^\]]+\]/g, "").trim().split(/\s+/).filter(Boolean).slice(0, 18)
        : ["WATCH", "THIS", "STUDIO", "CUT", "IN", "REAL", "TIME", "NOW"];
      const chunkSize = 3;
      const chunks = [];
      for (let i = 0; i < rawWords.length; i += chunkSize) {
        chunks.push(rawWords.slice(i, i + chunkSize));
      }
      const segDur = Math.max(0.8, Math.min(2.5, total / Math.max(1, chunks.length)));
      const hasDevanagari = /[\u0900-\u097F]/.test(rawWords.join(" "));

      store.commit(
        (edl) => {
          edl.burnCaptions = true;
          edl.captionStyle.yPct = Math.max(20, Math.min(88, Number(edl.captionStyle.yPct) || 78));
          if (hasDevanagari) edl.captionStyle.fontName = "Noto Sans Devanagari";
          edl.captions = chunks.map((wordsArr, idx) => {
            const s = Math.round(idx * segDur * 100) / 100;
            const e = Math.round(Math.min(total, (idx + 1) * segDur) * 100) / 100;
            return {
              id: nextId("cap"),
              startSec: s,
              endSec: Math.max(s + 0.35, e),
              text: wordsArr.join(" "),
              words: wordsArr.map((w, wi) => ({
                text: w,
                startSec: s,
                endSec: Math.max(s + 0.35, e),
                highlight: wi === wordsArr.length - 1
              })),
              userLocked: false
            };
          });
        },
        { reason: "ai-tool-captions", trackManualAction: "captionEdits" }
      );
      if (state.playheadSec > total) state.playheadSec = 0;
      renderPreviewNow();
      showToast(`Captions added (${chunks.length} lines). Press Play to check them.`);
      return;
    }

    if (toolId === "voiceover") {
      const scriptText =
        ($("copilotPromptInput")?.value || $("aiCutPromptInput")?.value || "").trim() ||
        "Welcome to Belvoid Studio (Taxtron Engine).";
      state.isAiRunning = true;
      if ($("aiCutStatusBadge")) $("aiCutStatusBadge").textContent = "Generating Voiceover...";
      let audioBlob = null;
      let audioB64 = "";
      let mimeType = "audio/wav";
      let voLabel = "AI_Voiceover_A2.wav";

      if (navigator.onLine !== false) {
        try {
          const isDevanagari = /[\u0900-\u097F]/.test(scriptText);
          const res = await fetchWithTimeout(
            `${AI_API_BASE}/generate-audio`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                mode: isDevanagari ? "tts_sarvam" : "tts_edge",
                text: scriptText.slice(0, 480),
                languageCode: isDevanagari ? "hi-IN" : "en-IN"
              })
            },
            25_000
          );
          const data = await res.json().catch(() => ({}));
          if (res.ok && data.audioBase64) {
            mimeType = data.mimeType || "audio/mpeg";
            audioB64 = String(data.audioBase64);
            audioBlob = base64ToBlob(audioB64, mimeType);
            voLabel = isDevanagari ? "Sarvam_Voiceover.wav" : "AI_Voiceover.mp3";
          }
        } catch (voErr) {
          appendLog("mediaIngestLog", `[Voiceover] Cloud TTS fallback to local preview track: ${voErr?.message || voErr}`);
        }
      }

      if (!audioBlob) {
        // No fake tone track: tell the creator what happened instead.
        if ($("aiCutStatusBadge")) $("aiCutStatusBadge").textContent = "Voiceover failed";
        showToast(
          navigator.onLine === false
            ? "AI Voiceover needs the internet. You can record your own voice with Clip → Record Voiceover."
            : "AI Voiceover could not be made right now. Please try again, or record your own voice with Clip → Record Voiceover.",
          "error"
        );
        return;
      }
      let voDurationSec = Math.max(1, Math.min(60, scriptText.length * 0.065));
      try {
        const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        const decoded = await new Ctx(1, 22050, 22050).decodeAudioData(await audioBlob.arrayBuffer());
        if (decoded.duration > 0.2) voDurationSec = decoded.duration;
      } catch {
        // keep the estimate
      }

      let diskAudioPath = voLabel;
      if (isTauriRuntime() && audioB64) {
        try {
          diskAudioPath = await saveTempAudioAsset(voLabel, audioB64);
        } catch (saveErr) {
          appendLog("mediaIngestLog", `[Voiceover] Disk cache note: ${saveErr}`);
        }
      }

      const objectUrl = URL.createObjectURL(audioBlob);
      const voId = nextId("media");
      const voAsset = {
        id: voId,
        name: voLabel,
        kind: "audio",
        sourcePath: diskAudioPath,
        proxyPath: "",
        playbackUrl: objectUrl,
        audioPath: diskAudioPath,
        audioBase64: null,
        durationSec: voDurationSec,
        durationProbed: true,
        width: 0,
        height: 0,
        hasAudio: true,
        peaks: [0.3, 0.72, 0.55, 0.88, 0.44, 0.65, 0.81, 0.35, 0.62, 0.48, 0.75, 0.28],
        proxyStatus: "ready",
        encoder: "TTS",
        force2d: false,
        loadError: ""
      };
      state.mediaPool.set(voId, voAsset);
      state.mediaElements.set(voId, createMediaElement(voAsset));
      store.addMediaToTimeline(voAsset, "A2");
      renderMediaViews();
      renderPreviewNow();
      if ($("aiCutStatusBadge")) $("aiCutStatusBadge").textContent = "Voiceover Added";
      showToast(`AI Voiceover placed on A2 (${voLabel}) — video preview preserved.`);
      return;
    }

    if (toolId === "bg_removal") {
      if (!videoClip) {
        showToast("Add a video or image clip to the timeline first to toggle Background Remover.", "error");
        return;
      }
      const nextVal = !Boolean(videoClip.bgRemoval);
      store.commit(
        (edl) => {
          const target = edl.videoClips.find((c) => c.id === videoClip.id);
          if (target) {
            target.bgRemoval = nextVal;
            target.userLocked = true;
          }
        },
        { reason: "ai-tool-bg-removal", trackManualAction: "transformEdits" }
      );
      renderPreviewNow();
      showToast(`AI Background Isolation ${nextVal ? "ON" : "OFF"} for ${videoClip.name}.`);
      return;
    }

    if (toolId === "face_mask") {
      if (!videoClip) {
        showToast("Add a video or image clip to the timeline first to toggle Object / Face Masking.", "error");
        return;
      }
      const nextVal = !Boolean(videoClip.faceMask);
      store.commit(
        (edl) => {
          const target = edl.videoClips.find((c) => c.id === videoClip.id);
          if (target) {
            target.faceMask = nextVal;
            if (nextVal) {
              target.posX = 0;
              target.posY = 0;
            }
            target.userLocked = true;
          }
        },
        { reason: "ai-tool-face-mask", trackManualAction: "transformEdits" }
      );
      renderPreviewNow();
      showToast(`AI Object / Face Masking ${nextVal ? "ON (centered focus)" : "OFF"} for ${videoClip.name}.`);
      return;
    }

    if (toolId === "color_assist") {
      const sample = sampleActiveFrameLumaSat();
      let grade = "cinema_teal";
      let brightness = 0.02;
      let contrast = 1.08;
      let saturation = 1.1;
      if (sample) {
        if (sample.avgLuma < 0.32) {
          grade = "warm_vlog";
          brightness = 0.08;
          contrast = 1.1;
          saturation = 1.12;
        } else if (sample.avgSat < 0.22) {
          grade = "punchy_brand";
          brightness = 0.01;
          contrast = 1.14;
          saturation = 1.2;
        } else if (sample.avgLuma > 0.72) {
          grade = "film_grain";
          brightness = -0.04;
          contrast = 1.08;
          saturation = 0.96;
        }
      }
      store.commit(
        (edl) => {
          edl.colorGrade = grade;
          edl.colorAdjust = { brightness, contrast, saturation };
        },
        { reason: "ai-tool-color-assist", trackManualAction: "colorEdits" }
      );
      renderPreviewNow();
      showToast(`AI Color applied the "${gradeLabel(grade)}" look. The export will match the preview.`);
      return;
    }

    if (toolId === "audio_enhance") {
      store.commit(
        (edl) => {
          edl.enableLoudnorm = true;
          edl.targetLufs = -14;
          edl.enableSidechainDucking = true;
          edl.musicDuckingDb = -14;
          if (edl.tracks.A1) edl.tracks.A1.gainDb = 1.5;
          if (edl.tracks.A2) edl.tracks.A2.gainDb = 1.5;
          if (edl.tracks.A3) edl.tracks.A3.gainDb = -10;
          if (edl.tracks.A4) edl.tracks.A4.gainDb = -12;
        },
        { reason: "ai-tool-audio-enhance", trackManualAction: "audioEdits" }
      );
      renderPreviewNow();
      showToast("AI Audio Enhancement active: -14 LUFS Loudnorm + -14 dB Sidechain Ducking.");
    }
  } catch (err) {
    console.error(`[AI Tool:${toolId}] Error:`, err);
    showToast(`AI Tool error (${toolId}): ${err?.message || err}`, "error");
  } finally {
    state.isAiRunning = false;
    syncAiToolButtonStates();
  }
}

// ============================================================================
// Deliver: Zero-Credit Bundled Local FFmpeg Render
// ============================================================================
/**
 * Local FFmpeg render. `opts` (from the Export modal) override the Deliver page fields:
 * { outputPath, resHeight, fps, bitrateKbps, codec, burnCaptions }. Resolves to the outcome or null.
 */
async function startLocalDeliverRender(opts = {}) {
  if (state.isRendering) return null;
  if (!store.edl.videoClips.length) {
    showToast("Add at least one video clip to the timeline before rendering.", "error");
    return null;
  }
  if (opts.resHeight) $("deliverResolution").value = String(opts.resHeight);
  if (opts.fps) $("deliverFps").value = String(opts.fps);
  if (typeof opts.burnCaptions === "boolean") $("deliverBurnCaptions").checked = opts.burnCaptions;
  if (opts.bitrateKbps !== undefined && $("deliverBitrate")) $("deliverBitrate").value = String(opts.bitrateKbps);

  let outputPath = String(opts.outputPath || $("deliverOutputPath").value || "").trim();
  if (!outputPath) {
    const safeTitle = (store.edl.projectTitle || "Belvoid_Export").replace(/[^a-zA-Z0-9_-]+/g, "_");
    outputPath = await pickExportOutputPath(`${safeTitle}_${$("deliverResolution").value}p.mp4`);
    if (!outputPath) return null;
  }
  $("deliverOutputPath").value = outputPath;

  if (!isTauriRuntime()) {
    appendLog(
      "deliverConsoleLog",
      "Browser Preview Mode: Launch the Windows desktop app to invoke the bundled local FFmpeg sidecar (0 credits)."
    );
    showToast("Exporting an MP4 needs the Belvoid Studio desktop app.", "error");
    return null;
  }

  const resH = Number($("deliverResolution").value) || 1080;
  const fps = Number($("deliverFps").value) || 60;
  const dims = getAspectDimensions(store.edl.aspectRatio, resH);

  store.commit((d) => {
    d.burnCaptions = $("deliverBurnCaptions").checked;
  }, { skipUndo: true });

  const bitrateKbps = Number($("deliverBitrate")?.value) || 0;
  const renderPayload = store.toRustRenderPayload({
    width: dims.width,
    height: dims.height,
    fps,
    videoBitrateKbps: bitrateKbps,
    videoCodec: opts.codec || ""
  });

  state.isRendering = true;
  $("startLocalRenderBtn").disabled = true;
  $("cancelLocalRenderBtn").disabled = false;
  $("deliverProgressFill").style.width = "2%";
  $("deliverProgressPct").textContent = "2.0%";
  $("deliverProgressMeta").textContent = "Starting export…";
  appendLog(
    "deliverConsoleLog",
    `Starting 0-credit local render -> ${outputPath} (${dims.width}×${dims.height} @ ${fps}fps, ${bitrateKbps ? `${bitrateKbps} kbps` : "CRF"}, loudnorm=${renderPayload.enableLoudnorm}, sidechainDucking=${renderPayload.enableSidechainDucking})`
  );

  try {
    const outcome = await renderTimelineEdl(renderPayload, outputPath);
    state.hasExportedMp4 = true;
    state.lastExportPath = outcome.outputPath || outputPath;
    if ($("deliverProgressFill")) $("deliverProgressFill").style.width = "100%";
    if ($("deliverProgressPct")) $("deliverProgressPct").textContent = "100.0%";
    if ($("deliverProgressMeta")) $("deliverProgressMeta").textContent = `Complete (${outcome.encoder})`;
    if ($("revealExportBtn")) $("revealExportBtn").style.display = "";
    appendLog("deliverConsoleLog", `Render complete! ${JSON.stringify(outcome)}`);
    showToast(`Local export complete (${outcome.encoder}, 0 credits)!`);
    return outcome;
  } catch (err) {
    if ($("deliverProgressMeta")) $("deliverProgressMeta").textContent = "Failed / Canceled";
    appendLog("deliverConsoleLog", `Render error: ${err}`);
    showToast(`Local render failed: ${err}`, "error");
    throw err;
  } finally {
    state.isRendering = false;
    if ($("startLocalRenderBtn")) $("startLocalRenderBtn").disabled = false;
    if ($("cancelLocalRenderBtn")) $("cancelLocalRenderBtn").disabled = true;
    updateOnboardingAndJourneyUi();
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
    requestAnimationFrame(() => {
      viewerRenderer.resizeForAspect(store.edl.aspectRatio);
      renderTimeline();
      renderPreviewNow();
    });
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
  $("toolSelectBtn")?.classList.toggle("btn-active", tool === "select");
  $("toolBladeBtn")?.classList.toggle("btn-active", tool === "blade");
  $("toolSlipBtn")?.classList.toggle("btn-active", tool === "slip");
  renderTimeline();
  document.dispatchEvent(new CustomEvent("belvoid:tool", { detail: tool }));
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
      d.projectTitle = e.target.value.trim() || "Untitled Belvoid Cut";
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
        addClipAndPreview(m, "V1");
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
        text: "Your text here",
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
  let windowRefresh = false;
  $("timelineScroll").addEventListener("scroll", (e) => {
    $("trackHeadersCol").scrollTop = e.target.scrollTop;
    const win = state.timelineWindow;
    if (!win || windowRefresh) return;
    const x = e.target.scrollLeft;
    if (x < win.from + win.viewW * 0.5 || x + win.viewW > win.to - win.viewW * 0.5) {
      windowRefresh = true;
      requestAnimationFrame(() => {
        windowRefresh = false;
        renderTimeline();
      });
    }
  });
  $("trackHeadersCol").addEventListener(
    "wheel",
    (e) => {
      $("timelineScroll").scrollTop += e.deltaY;
    },
    { passive: true }
  );

  // Timeline Tools & Zoom
  $("toolSelectBtn").addEventListener("click", () => setActiveTool("select"));
  $("toolBladeBtn").addEventListener("click", () => setActiveTool("blade"));
  $("timelineZoomSlider").addEventListener("input", (e) => {
    state.pxPerSec = Number(e.target.value) || 65;
    renderTimeline();
  });

  $("splitAtPlayheadBtn").addEventListener("click", () => {
    const active = findSelectedItem();
    const t = state.playheadSec;
    const covers = (c) => t > (c.timelineStartSec || 0) + 0.12 && t < (c.timelineStartSec || 0) + clipTimelineDuration(c) - 0.12;
    // The selected clip when the playhead is over it, else the top unlocked video clip there, else an audio clip
    let targetId = active && (active.kind === "video" || active.kind === "audio") && covers(active.item) && !store.isItemLocked(active.item.id) ? active.item.id : null;
    if (!targetId) {
      const under = [...getActiveVideoClipsAt(t)].reverse().find((c) => covers(c) && !store.isItemLocked(c.id)) ||
        getActiveAudioClipsAt(t).find((c) => covers(c) && !store.isItemLocked(c.id));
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
    if (store.edl.rippleEdit) store.rippleDeleteItem(state.selectedItemId);
    else store.deleteItem(state.selectedItemId);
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
          // Auto-key: once a property is animated, edits write a keyframe at the playhead
          if (sel.kind === "video" && Array.isArray(c.keyframes?.[prop]) && c.keyframes[prop].length >= 1) {
            setKeyframe(c, prop, Math.max(0, clipLocalTime(c, state.playheadSec)), val, "linear");
            if (c.keyframes[prop].length === 1) c[prop] = val;
          } else {
            c[prop] = val;
          }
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
  if ($("inspBgRemoval")) {
    bindClipProp("inspBgRemoval", "bgRemoval", (t) => Boolean(t.checked), "transformEdits");
  }
  if ($("inspFaceMask")) {
    bindClipProp("inspFaceMask", "faceMask", (t) => Boolean(t.checked), "transformEdits");
  }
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

  // Cloud AI Auto-Edit buttons & 8 AI Tools Suite
  $("copilotRunAiBtn").addEventListener("click", () => runCloudAiAutoEdit($("copilotPromptInput").value));
  $("aiCutRunBtn").addEventListener("click", () => runCloudAiAutoEdit($("aiCutPromptInput").value));
  document.querySelectorAll(".ai-tool-btn").forEach((btn) => {
    btn.addEventListener("click", () => runAiTool(btn.dataset.aiTool));
  });

  // Firebase Auth Sign-In / Cancel / Sign-Out / Switch Account
  const handleAuthClick = async () => {
    try {
      if (walletClient.user) {
        await walletClient.signOut();
        showToast("Signed out. Editing and exporting still work offline.");
      } else if (walletClient.signInPending) {
        await walletClient.cancelSignIn();
        showToast("Browser sign-in canceled. Click Sign In whenever you're ready.");
      } else {
        if (isTauriRuntime()) {
          showToast("Opening Google Sign-In in your default browser (click again to cancel)...");
        }
        const signedInUser = await walletClient.signIn();
        if (signedInUser) {
          showToast(`Signed in as ${signedInUser.email || signedInUser.displayName || "Creator"}.`);
        }
      }
    } catch (err) {
      const msg = err?.message || String(err || "Authentication failed.");
      if (/popup-closed-by-user|canceled|superseded/i.test(msg)) {
        showToast("Google Sign-In canceled.");
      } else {
        showToast(msg, "error");
      }
    }
  };
  const handleSwitchAccount = async () => {
    try {
      if (isTauriRuntime()) {
        showToast("Switching Google account in your default browser...");
      }
      const nextUser = await walletClient.switchAccount();
      if (nextUser) {
        showToast(`Switched to ${nextUser.email || nextUser.displayName || "Creator"}.`);
      }
    } catch (err) {
      const msg = err?.message || String(err || "Account switch failed.");
      if (/popup-closed-by-user|canceled|superseded/i.test(msg)) {
        showToast("Account switch canceled.");
      } else {
        showToast(msg, "error");
      }
    }
  };
  $("authActionBtn")?.addEventListener("click", handleAuthClick);
  $("copilotSignInBtn")?.addEventListener("click", handleAuthClick);
  $("aiCutSignInBtn")?.addEventListener("click", handleAuthClick);
  if ($("copilotSwitchAccountBtn")) $("copilotSwitchAccountBtn").addEventListener("click", handleSwitchAccount);
  if ($("aiCutSwitchAccountBtn")) $("aiCutSwitchAccountBtn").addEventListener("click", handleSwitchAccount);
  document.querySelectorAll("[data-auth-retry]").forEach((btn) => {
    btn.addEventListener("click", () => {
      walletClient.clearAuthError();
      handleAuthClick();
    });
  });
  document.querySelectorAll("[data-auth-offline]").forEach((btn) => {
    btn.addEventListener("click", () => {
      walletClient.cancelSignIn().catch(() => {});
      walletClient.clearAuthError();
      clearAuthRecovery();
      showToast("Offline mode: importing, cutting, captions and MP4 export still work, free.");
    });
  });

  // ============================================================================
  // Spasta Roop Mode Switcher (Creator Mode vs Pro Editor Mode)
  // ============================================================================
  $("modeCreatorBtn")?.addEventListener("click", () => applyUiMode("creator"));
  $("modeProBtn")?.addEventListener("click", () => applyUiMode("pro"));
  $("creatorQuickCutBtn")?.addEventListener("click", () => {
    document.querySelector('.dock-tab[data-dock="copilot"]')?.click();
  });
  $("creatorQuickExportBtn")?.addEventListener("click", () => switchPage("deliver"));

  // Editor Packs & Commercial-Safe Asset Fetcher
  $("activePackQuickSelect")?.addEventListener("change", (e) => {
    selectAndApplyPack(e.target.value);
  });
  $("importPackFolderBtn")?.addEventListener("click", () => handleImportLocalPack(true));
  $("importPackJsonBtn")?.addEventListener("click", () => handleImportLocalPack(false));
  $("importGithubPackBtn")?.addEventListener("click", handleImportGithubPack);
  $("githubPackUrlInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleImportGithubPack();
    }
  });

  $("assetSearchBtn")?.addEventListener("click", runCommercialAssetSearch);
  $("assetSearchInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommercialAssetSearch();
    }
  });
  $("saveAssetKeysBtn")?.addEventListener("click", () => {
    saveAssetApiKeys({
      pexelsKey: $("pexelsApiKeyInput")?.value || "",
      pixabayKey: $("pixabayApiKeyInput")?.value || ""
    });
    showToast("Saved Pexels / Pixabay API keys locally.");
    runCommercialAssetSearch();
  });

  // Onboarding & Recovery Banner Controls
  $("onboardingImportBtn")?.addEventListener("click", importLocalMedia);
  $("onboardingSampleBtn")?.addEventListener("click", loadSampleProjectAndGuide);
  $("dismissOnboardingBtn")?.addEventListener("click", () => {
    state.onboardingDismissed = true;
    updateOnboardingAndJourneyUi();
  });

  document.querySelectorAll("[data-ai-retry]").forEach((btn) => {
    btn.addEventListener("click", () => {
      clearApiRecovery();
      runCloudAiAutoEdit();
    });
  });
  document.querySelectorAll("[data-ai-local-cut]").forEach((btn) => {
    btn.addEventListener("click", () => {
      clearApiRecovery();
      runAiTool("cut");
    });
  });
  document.querySelectorAll("[data-ai-recovery-dismiss]").forEach((btn) => {
    btn.addEventListener("click", clearApiRecovery);
  });

  // Deliver page controls
  $("chooseOutputPathBtn")?.addEventListener("click", async () => {
    try {
      const safeTitle = (store.edl.projectTitle || "Belvoid_Export").replace(/[^a-zA-Z0-9_-]+/g, "_");
      const chosen = await pickExportOutputPath(`${safeTitle}_${$("deliverResolution")?.value || "1080"}p.mp4`);
      if (chosen && $("deliverOutputPath")) $("deliverOutputPath").value = chosen;
    } catch (err) {
      showToast(`Could not open save dialog: ${err?.message || err}`, "error");
    }
  });
  $("startLocalRenderBtn")?.addEventListener("click", () => startLocalDeliverRender().catch(() => {}));
  $("cancelLocalRenderBtn")?.addEventListener("click", async () => {
    try {
      const killed = await cancelLocalRender();
      appendLog("deliverConsoleLog", killed ? "Active local FFmpeg render canceled." : "No active render.");
    } catch (err) {
      showToast(`Cancel render error: ${err?.message || err}`, "error");
    }
  });
  $("revealExportBtn")?.addEventListener("click", async () => {
    if (!state.lastExportPath) return;
    try {
      await revealInExplorer(state.lastExportPath);
    } catch (err) {
      showToast(`Could not open folder: ${err?.message || err}`, "error");
    }
  });
  $("clearRenderLogBtn")?.addEventListener("click", () => {
    if ($("deliverConsoleLog")) $("deliverConsoleLog").textContent = "Console cleared.";
  });

  // Prevent accidental WebView2 file navigation if a user drags a file outside timeline lanes
  window.addEventListener("dragover", (e) => {
    e.preventDefault();
  });
  window.addEventListener("drop", (e) => {
    if (!e.target?.closest?.(".track-lane")) {
      e.preventDefault();
    }
  });

  // Keyboard shortcuts & Ctrl+K command palette are owned by `shortcuts.js` / `command-palette.js`.

  window.addEventListener("resize", () => {
    viewerRenderer?.resizeForAspect(store.edl.aspectRatio);
    renderViewerRuler();
  });
}

// ============================================================================
// Bootstrap Belvoid Studio Desktop Workstation
// ============================================================================
async function bootstrap() {
  viewerRenderer = new ProgramViewerRenderer(
    $("programGlCanvas"),
    $("program2dCanvas"),
    $("programOverlayCanvas")
  );
  viewerRenderer.resizeForAspect(store.edl.aspectRatio);

  if (typeof ResizeObserver === "function" && $("viewerStage")) {
    const viewerRo = new ResizeObserver(() => {
      viewerRenderer?.resizeForAspect(store.edl.aspectRatio);
      renderViewerRuler();
      renderPreviewNow();
    });
    viewerRo.observe($("viewerStage"));
  }

  wireEvents();

  store.subscribe(() => {
    const total = store.getTotalDuration();
    if (total <= 0) {
      state.playheadSec = 0;
      state.shuttleSpeed = 0;
    } else if (state.playheadSec > total) {
      state.playheadSec = Math.max(0, total - 0.01);
    }
    renderTimeline();
    renderInspector();
    renderColorAndAudioPage();
    renderAiCutPage();
    syncAiToolButtonStates();
    updatePlayheadUi();
    updateOnboardingAndJourneyUi();
    renderPreviewNow();
  });

  walletClient.subscribe((snap) => {
    const balText = snap.wallet.balance !== null ? `${snap.wallet.balance} credits` : snap.user ? "…" : "Sign in";
    if ($("copilotWalletBalance")) $("copilotWalletBalance").textContent = balText;
    if ($("aiCutWalletBalance")) $("aiCutWalletBalance").textContent = balText;

    const showSwitch = Boolean(snap.user && !snap.signInPending);
    if ($("copilotSwitchAccountBtn")) $("copilotSwitchAccountBtn").style.display = showSwitch ? "" : "none";
    if ($("aiCutSwitchAccountBtn")) $("aiCutSwitchAccountBtn").style.display = showSwitch ? "" : "none";

    if (snap.user) {
      if ($("topWalletBadge")) $("topWalletBadge").textContent = `Wallet: ${balText}`;
      if ($("authActionBtn")) {
        $("authActionBtn").textContent = "Sign Out";
        $("authActionBtn").title = `Signed in as ${snap.user.email || snap.user.displayName}`;
      }
      if ($("copilotSignInBtn")) $("copilotSignInBtn").textContent = "Sign Out";
      if ($("aiCutSignInBtn")) $("aiCutSignInBtn").textContent = "Sign Out";
      if ($("copilotAuthStatus")) $("copilotAuthStatus").textContent = snap.user.email || snap.user.displayName;
      clearAuthRecovery();
    } else if (snap.signInPending) {
      if ($("topWalletBadge")) $("topWalletBadge").textContent = "Sign-In Pending...";
      if ($("authActionBtn")) {
        $("authActionBtn").textContent = "Cancel Sign-In";
        $("authActionBtn").title = "Complete Google Sign-In in your browser, or click to cancel";
      }
      if ($("copilotSignInBtn")) $("copilotSignInBtn").textContent = "Cancel";
      if ($("aiCutSignInBtn")) $("aiCutSignInBtn").textContent = "Cancel";
      if ($("copilotAuthStatus")) $("copilotAuthStatus").textContent = "Check Browser";
      clearAuthRecovery();
    } else {
      if ($("topWalletBadge")) $("topWalletBadge").textContent = snap.offline ? "Offline mode" : "Credits: sign in";
      if ($("authActionBtn")) {
        $("authActionBtn").textContent = "Sign In";
        $("authActionBtn").title = "Sign in with Google via system browser";
      }
      if ($("copilotSignInBtn")) $("copilotSignInBtn").textContent = "Sign In";
      if ($("aiCutSignInBtn")) $("aiCutSignInBtn").textContent = "Sign In";
      if ($("copilotAuthStatus")) $("copilotAuthStatus").textContent = snap.offline ? "Offline Mode" : "Signed Out";
      if (snap.lastAuthError) {
        showAuthRecovery("Sign-In Recovery", snap.lastAuthError);
      } else {
        clearAuthRecovery();
      }
    }
    if ($("aiCutDnaJson")) $("aiCutDnaJson").textContent = JSON.stringify(snap.wallet.styleProfile || {}, null, 2);
    refreshTierLabels();
  });

  // Connect Tauri v2 Desktop Runtime & FFmpeg progress listener
  try {
    const info = await getDesktopInfo();
    state.desktopInfo = info;
    $("runtimeBadge").textContent = isTauriRuntime() ? `Desktop · v${info.version}` : `Web Preview · v${info.version}`;
    $("runtimeBadge").title = isTauriRuntime() ? `Belvoid Studio desktop app (Tauri v2) · v${info.version}` : "Browser preview";
    const enc = encoderPlainName(info.encoder);
    $("encoderBadge").textContent = enc.short;
    $("encoderBadge").title = `Export encoder: ${info.encoder || "libx264"}`;
    $("mediaHwLabel").textContent = enc.long;
    $("mediaHwLabel").title = `Encoder: ${info.encoder || "libx264"} (auto-detected)`;
    if (info.proxyDir) $("proxyDirLabel").textContent = info.proxyDir;
  } catch (err) {
    $("runtimeBadge").textContent = `Works offline · v${APP_VERSION}`;
    appendLog("deliverConsoleLog", `Desktop info note: ${err}`);
  }

  try {
    await listenEvent("ffmpeg-progress", (payload) => {
      if (payload && typeof payload === "object") {
        if (payload.stage === "proxy") {
          appendLog("mediaIngestLog", payload.line || JSON.stringify(payload));
        } else {
          const pct = Math.max(0, Math.min(100, Number(payload.percent) || 0));
          if ($("deliverProgressFill")) $("deliverProgressFill").style.width = `${pct}%`;
          if ($("deliverProgressPct")) $("deliverProgressPct").textContent = `${pct.toFixed(1)}%`;
          if ($("deliverProgressMeta")) {
            $("deliverProgressMeta").textContent =
              `${payload.speed || ""} · ${payload.fps ? `${payload.fps} fps` : ""}`.trim() || "Encoding...";
          }
          if (payload.line) appendLog("deliverConsoleLog", payload.line);
        }
      } else if (payload) {
        appendLog("deliverConsoleLog", String(payload));
      }
    });

    await listenEvent("ffmpeg-terminated", (payload) => {
      appendLog("deliverConsoleLog", `[ffmpeg-terminated] ${JSON.stringify(payload)}`);
    });

    await listenDragDrop(async (payload) => {
      const paths = Array.isArray(payload?.paths) ? payload.paths : Array.isArray(payload) ? payload : [];
      const validPaths = paths
        .map((p) => String(p || "").trim())
        .filter((p) => /\.(mp4|mov|mkv|webm|mp3|wav|m4a|aac|ogg|png|jpe?g|webp)$/i.test(p));
      if (!validPaths.length) return;
      try {
        await ingestMediaEntries(
          validPaths.map((p) => ({
            isNativePath: true,
            path: p,
            name: p.split(/[\\/]/).pop() || "media"
          }))
        );
        showToast(`Imported ${validPaths.length} dropped media file(s) (0 credits).`);
      } catch (dropErr) {
        showToast(`Drag-drop import error: ${dropErr?.message || dropErr}`, "error");
      }
    });
  } catch (listenErr) {
    appendLog("deliverConsoleLog", `Runtime event listener note: ${listenErr}`);
  }

  // Initialize Firebase wallet lazily (non-blocking for instant offline boot)
  walletClient.init().catch(() => {});

  const savedKeys = getSavedAssetApiKeys();
  if ($("pexelsApiKeyInput")) $("pexelsApiKeyInput").value = savedKeys.pexelsKey;
  if ($("pixabayApiKeyInput")) $("pixabayApiKeyInput").value = savedKeys.pixabayKey;

  applyUiMode(state.uiMode, { silent: true });
  renderEditorPacksUi();
  renderMediaViews();
  renderTimeline();
  renderInspector();
  renderColorAndAudioPage();
  renderAiCutPage();
  syncAiToolButtonStates();
  updateOnboardingAndJourneyUi();
  runCommercialAssetSearch().catch(() => {});
  requestAnimationFrame(animationTick);

  // Expose lightweight runtime diagnostics for automated QA and DevTools debugging
  if (typeof window !== "undefined") {
    window.__TAXTRON_DESKTOP__ = {
      store,
      walletClient,
      state,
      applyUiMode,
      selectAndApplyPack,
      runCommercialAssetSearch,
      addClipAndPreview,
      createMediaElement,
      runAiTool,
      loadSampleProjectAndGuide,
      renderPreviewNow,
      switchPage
    };
  }

  // Belvoid Studio modules: shell, command palette, shortcuts, pro tools, projects, export, updates
  installBelvoidStudio(studioHost = {
    store,
    state,
    walletClient,
    $,
    escapeHtml,
    showToast,
    appendLog,
    formatTimecode,
    fetchWithTimeout,
    getAspectDimensions,
    isTauriRuntime,
    matchEditorPackToAspect,
    getViewer: () => viewerRenderer,
    renderTimeline,
    renderInspector,
    renderPreviewNow,
    renderMediaViews,
    renderColorAndAudioPage,
    updatePlayheadUi,
    updateOnboardingAndJourneyUi,
    findSelectedItem,
    mediaDurationFor,
    getActiveVideoClipsAt,
    getActiveAudioClipsAt,
    clipPeakAt,
    isTrackAudible,
    togglePlayPause,
    shuttleJ,
    shuttleK,
    shuttleL,
    setActiveTool,
    switchPage,
    applyUiMode,
    importLocalMedia,
    ingestMediaEntries,
    clearMediaPool,
    addClipAndPreview,
    startLocalDeliverRender,
    runAiTool,
    loadSampleProjectAndGuide,
    splitAtPlayhead: () => $("splitAtPlayheadBtn")?.click(),
    setAspect: (ar) => {
      const sel = $("aspectSelect");
      if (sel) {
        sel.value = ar;
        sel.dispatchEvent(new Event("change"));
      }
    }
  });
  // AI Auto-Cut prices follow the plan: real cost with a plan, welcome credits without.
  studioHost.byok?.onChange?.(() => refreshTierLabels());
  refreshTierLabels();
}

function getActivePack() {
  if (state.activePackId === "none") return null;
  return state.editorPacks.find((p) => p.id === state.activePackId) || state.editorPacks[0] || null;
}

/**
 * Keep the editing style in step with a new project's shape: a 16:9 project should not
 * keep a 9:16 "Short-Form Reel" style (its label, look and AI prompt). Picks the first
 * style made for that aspect, or "Basic (no style)" when none exists (1:1, 4:5).
 */
function matchEditorPackToAspect(aspect) {
  const active = getActivePack();
  if (!active || active.aspectRatio !== aspect) {
    const match = state.editorPacks.find((p) => p.aspectRatio === aspect);
    if (match) {
      state.activePackId = match.id;
      applyEditorPackToStore(store, match, getAspectDimensions);
      store.undoStack.length = 0;
      store.markSaved();
    } else {
      state.activePackId = "none";
    }
  }
  renderEditorPacksUi();
}

function applyUiMode(mode, { silent = false } = {}) {
  const next = mode === "pro" ? "pro" : "creator";
  state.uiMode = next;
  try {
    localStorage.setItem(UI_MODE_STORAGE_KEY, next);
  } catch {
    // Ignore storage error
  }
  document.body.classList.toggle("mode-creator", next === "creator");
  document.body.classList.toggle("mode-pro", next === "pro");

  $("modeCreatorBtn")?.classList.toggle("active", next === "creator");
  $("modeProBtn")?.classList.toggle("active", next === "pro");

  if (next === "creator") {
    if ($("tabEditBtn")) $("tabEditBtn").textContent = "1. Import & Preview";
    if ($("tabAiCutBtn")) $("tabAiCutBtn").textContent = "2. AI Auto-Cut";
    if ($("tabDeliverBtn")) $("tabDeliverBtn").textContent = "3. Preview & Export";
    if (state.activePage === "media" || state.activePage === "color") {
      switchPage("edit");
    }
    if (state.selectedTier === "ultra") {
      setSelectedTier("essential");
    }
  } else {
    if ($("tabMediaBtn")) $("tabMediaBtn").textContent = "1. Media";
    // Numbers follow the on-screen tab order: Media, Edit, AI Cut, Color & Audio, Deliver.
    if ($("tabEditBtn")) $("tabEditBtn").textContent = "2. Edit";
    if ($("tabAiCutBtn")) $("tabAiCutBtn").textContent = "3. AI Cut";
    if ($("tabColorBtn")) $("tabColorBtn").textContent = "4. Color & Audio";
    if ($("tabDeliverBtn")) $("tabDeliverBtn").textContent = "5. Deliver";
  }

  // Pro shows extra tracks (GFX, V2-V6, A2-A6): re-center the V1/A1 lanes so the main clips stay in view.
  state.timelineInitialScrolled = false;

  requestAnimationFrame(() => {
    viewerRenderer?.resizeForAspect(store.edl.aspectRatio);
    renderTimeline();
    renderPreviewNow();
  });

  if (!silent) {
    showToast(next === "creator" ? "Creator Mode: simple 3-step editing." : "Pro Editor: all 12 tracks, Color & Audio page, and custom style packs.");
  }
}

function renderEditorPacksUi() {
  const select = $("activePackQuickSelect");
  const meta = $("activePackQuickMeta");
  const list = $("editorPacksList");
  const active = getActivePack();

  if (select) {
    select.innerHTML = `<option value="none"${state.activePackId === "none" ? " selected" : ""}>Basic (no style)</option>` + state.editorPacks
      .map(
        (p) =>
          `<option value="${escapeHtml(p.id)}"${p.id === state.activePackId ? " selected" : ""}>${escapeHtml(p.name)} (${escapeHtml(p.aspectRatio)} · ${escapeHtml(p.source)})</option>`
      )
      .join("");
  }
  if (meta && !active) meta.textContent = "";
  if (meta && active) {
    meta.textContent = `${active.aspectRatio} · ${active.fps}fps · Look: ${gradeLabel(active.colorGrade)} · Avg cut: ${active.pacing?.avgCutSec || 2.5}s`;
  }

  if (list) {
    list.innerHTML = "";
    for (const pack of state.editorPacks) {
      const card = document.createElement("div");
      card.className = `pack-card${pack.id === state.activePackId ? " active" : ""}`;
      card.innerHTML = `
        <div class="pack-card-head">
          <span class="pack-name" title="${escapeHtml(pack.name)}">${escapeHtml(pack.name)}</span>
          <span class="badge">${escapeHtml(pack.aspectRatio)}</span>
        </div>
        <div class="pack-desc">${escapeHtml(pack.description)}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:2px;">
          <span style="font-size:10px;color:var(--text-dim);">${escapeHtml(pack.source.toUpperCase())} · ${escapeHtml(pack.captionStyle?.fontName || "Arial")}</span>
          <button type="button" class="btn btn-xs ${pack.id === state.activePackId ? "btn-active" : "btn-primary"}">${pack.id === state.activePackId ? "Active" : "Apply"}</button>
        </div>
      `;
      card.querySelector("button")?.addEventListener("click", () => selectAndApplyPack(pack.id));
      list.appendChild(card);
    }
  }
}

function selectAndApplyPack(packId) {
  if (packId === "none") {
    state.activePackId = "none";
    renderEditorPacksUi();
    return;
  }
  const pack = state.editorPacks.find((p) => p.id === packId);
  if (!pack) return;
  state.activePackId = pack.id;
  applyEditorPackToStore(store, pack, getAspectDimensions);
  if ($("aspectSelect")) $("aspectSelect").value = pack.aspectRatio;
  state.showSafeGuides = Boolean(pack.overlayDefaults?.safeGuides ?? true);
  $("toggleSafeGuidesBtn")?.classList.toggle("btn-active", state.showSafeGuides);
  viewerRenderer?.resizeForAspect(pack.aspectRatio);
  renderEditorPacksUi();
  renderPreviewNow();
  showToast(`Applied Editor Pack: ${pack.name}`);
}

async function handleImportLocalPack(selectFolder = false) {
  const statusEl = $("packImportStatus");
  try {
    const picked = await pickLocalPackPath(selectFolder);
    if (!picked) return;

    let pack;
    if (picked.isNativePath && isTauriRuntime()) {
      const payload = await loadLocalEditorPack(picked.path);
      pack = parseLocalEditorPackPayload(payload.manifestJson, payload.promptMd || "", payload.sourcePath);
    } else if (picked.file) {
      const text = await picked.file.text();
      pack = parseLocalEditorPackPayload(text, "", picked.path);
    } else {
      throw new Error("Could not read selected Editor Pack.");
    }

    const existingIdx = state.editorPacks.findIndex((p) => p.id === pack.id);
    if (existingIdx !== -1) state.editorPacks.splice(existingIdx, 1, pack);
    else state.editorPacks.unshift(pack);

    selectAndApplyPack(pack.id);
    if (statusEl) {
      statusEl.textContent = `Loaded local pack "${pack.name}"${pack.promptMd ? " (+ prompt.md)" : ""}.`;
    }
  } catch (err) {
    const msg = err?.message || String(err || "Invalid local pack.");
    if (statusEl) statusEl.textContent = `Pack error: ${msg}`;
    showToast(`Editor Pack error: ${msg}`, "error");
  }
}

async function handleImportGithubPack() {
  const input = $("githubPackUrlInput");
  const btn = $("importGithubPackBtn");
  const statusEl = $("packImportStatus");
  const url = input?.value?.trim() || "";
  if (!url) {
    showToast("Paste a public GitHub repository or pack folder URL first.", "error");
    return;
  }

  if (btn) btn.disabled = true;
  if (statusEl) statusEl.textContent = "Fetching pack.json / style.json from GitHub...";
  try {
    const pack = await fetchGitHubEditorPack(url);
    const existingIdx = state.editorPacks.findIndex((p) => p.id === pack.id);
    if (existingIdx !== -1) state.editorPacks.splice(existingIdx, 1, pack);
    else state.editorPacks.unshift(pack);

    selectAndApplyPack(pack.id);
    if (statusEl) {
      statusEl.textContent = `Imported GitHub pack "${pack.name}"${pack.promptMd ? " (+ prompt.md)" : ""}.`;
    }
  } catch (err) {
    const msg = err?.message || String(err || "Failed to import GitHub pack.");
    if (statusEl) statusEl.textContent = `GitHub import failed: ${msg}`;
    showToast(`GitHub Pack error: ${msg}`, "error");
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function runCommercialAssetSearch() {
  if (state.isAssetSearching) return;
  state.isAssetSearching = true;
  const btn = $("assetSearchBtn");
  const noticeEl = $("assetFetcherNotice");
  if (btn) btn.disabled = true;
  if (noticeEl) noticeEl.textContent = "Searching commercial-safe B-roll & CC0 SFX...";

  try {
    const query = $("assetSearchInput")?.value || "";
    const category = $("assetCategorySelect")?.value || "all";
    const { results, notices } = await searchCommercialSafeAssets({
      query,
      category,
      aspectRatio: store.edl.aspectRatio
    });
    state.assetResults = results;
    if (noticeEl) {
      noticeEl.textContent = notices[0] || `Found ${results.length} Commercial-Safe asset(s).`;
    }
    renderAssetSearchResults();
  } catch (err) {
    const msg = err?.message || String(err || "Asset search failed.");
    if (noticeEl) noticeEl.textContent = `Search fallback: ${msg}`;
    showToast(`Asset search error: ${msg}`, "error");
  } finally {
    state.isAssetSearching = false;
    if (btn) btn.disabled = false;
  }
}

function renderAssetSearchResults() {
  const container = $("assetFetcherResults");
  if (!container) return;
  container.innerHTML = "";
  if (!state.assetResults.length) {
    container.innerHTML =
      '<div style="font-size:11px;color:var(--text-dim);padding:8px;border:1px dashed var(--border);border-radius:6px;">No matching commercial-safe assets found. Try "studio", "whoosh", or "city".</div>';
    return;
  }

  for (const item of state.assetResults) {
    const card = document.createElement("div");
    card.className = "asset-card";
    card.innerHTML = `
      <div class="asset-card-row">
        <div class="asset-thumb">
          ${item.thumbnailUrl ? `<img src="${escapeHtml(item.thumbnailUrl)}" alt="" />` : escapeHtml(item.kind.toUpperCase())}
        </div>
        <div style="min-width:0;">
          <div class="asset-card-head">
            <span class="asset-title" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</span>
            <span class="badge-safe">${escapeHtml(item.licenseTag || "Commercial Safe")}</span>
          </div>
          <div class="asset-meta">${escapeHtml(item.attribution || item.source)} · ${item.kind === "audio" ? `${Number(item.durationSec || 1).toFixed(1)}s SFX` : `${item.width || 1080}×${item.height || 1920}`}</div>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:5px;margin-top:2px;">
        <button type="button" class="btn btn-xs btn-primary" title="Saves a copy on this PC and adds it to the timeline">+ Add to ${escapeHtml(item.trackHint || "V2")}</button>
      </div>
    `;
    const addBtn = card.querySelector("button");
    addBtn?.addEventListener("click", async () => {
      if (!addBtn) return;
      addBtn.disabled = true;
      addBtn.textContent = "Caching...";
      try {
        const cachedEntry = await cacheFetchedAssetToLocal(item);
        const added = await ingestMediaEntries([cachedEntry]);
        if (added[0]) {
          addClipAndPreview(added[0], item.trackHint || (item.kind === "audio" ? "A5" : "V2"));
          showToast(`Cached & added "${item.title}" (${item.licenseTag || "Commercial Safe"}) to ${item.trackHint || "timeline"}.`);
        }
      } catch (err) {
        showToast(`Asset cache error: ${err?.message || err}`, "error");
      } finally {
        addBtn.disabled = false;
        addBtn.textContent = state.uiMode === "pro" ? `+ Add to ${item.trackHint || "V2"}` : "+ Add";
      }
    });
    container.appendChild(card);
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("unhandledrejection", (ev) => {
    const msg = ev?.reason?.message || String(ev?.reason || "Unexpected async error");
    console.error("[StudioPC] Unhandled rejection:", ev?.reason);
    appendLog("deliverConsoleLog", `[Unhandled Rejection] ${msg}`);
  });
  window.addEventListener("error", (ev) => {
    const msg = ev?.error?.message || ev?.message || "Unexpected UI error";
    console.error("[StudioPC] Window error:", ev?.error || ev);
    appendLog("deliverConsoleLog", `[UI Error] ${msg}`);
  });
}

bootstrap().catch((err) => {
  console.error("[StudioPC] Bootstrap failed:", err);
  showToast(`Startup error: ${err?.message || err}`, "error");
});
