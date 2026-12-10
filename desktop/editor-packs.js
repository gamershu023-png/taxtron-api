/**
 * Taxtron Desktop NLE — Editor Packs & GitHub Repo Importer (`desktop/editor-packs.js`)
 *
 * Supports structured Editor Packs (`pack.json` / `style.json` + optional `prompt.md`)
 * with .ASS caption styling, LUT/color adjustments, pacing rules, and audio/overlay defaults.
 */

const VALID_COLOR_GRADES = new Set([
  "none",
  "cinema_teal",
  "warm_vlog",
  "punchy_brand",
  "noir_contrast",
  "film_grain",
  "clean_studio"
]);

const VALID_ASPECT_RATIOS = new Set(["9:16", "16:9", "1:1"]);
const VALID_FONTS = new Set(["Arial", "Impact", "Segoe UI", "Noto Sans Devanagari"]);

export const BUILTIN_EDITOR_PACKS = [
  {
    id: "pack-short-form-reel",
    name: "Short-Form Reel (Viral Hook)",
    category: "short-form",
    description: "Snappy 9:16 cut with 1.12x hook zoom punch, punchy color grade, bold yellow word-highlight captions, and even, streaming-ready loudness.",
    aspectRatio: "9:16",
    fps: 60,
    colorGrade: "punchy_brand",
    colorAdjust: { brightness: 0.01, contrast: 1.06, saturation: 1.12 },
    captionStyle: {
      fontName: "Impact",
      fontSize: 74,
      primaryColor: "#FFFFFF",
      highlightColor: "#FACC15",
      outlineColor: "#020617",
      yPct: 74,
      uppercase: true,
      bold: true
    },
    pacing: { avgCutSec: 1.8, hookZoomPunch: true, hookWindowSec: 2.8, silenceTrimSec: 0.25 },
    audioDefaults: { enableLoudnorm: true, targetLufs: -14, enableSidechainDucking: true, musicDuckingDb: -14 },
    overlayDefaults: { defaultScale: 0.92, defaultOpacity: 1.0, safeGuides: true },
    promptMd:
      "Short-Form Reel Pack: Trim opening dead air immediately, apply a 1.12x hook zoom punch in the first 2.8s, keep cuts tight (~1.8s average), use uppercase Impact captions with yellow power-word highlights, and duck background music by -14 dB under speech.",
    source: "builtin"
  },
  {
    id: "pack-podcast-viral",
    name: "Podcast Viral Clip",
    category: "podcast",
    description: "9:16 speaker-focused clip with crisp center-seam captions, gentle -18 dB music ducking, and active-speaker emphasis zoom.",
    aspectRatio: "9:16",
    fps: 60,
    colorGrade: "none",
    colorAdjust: { brightness: 0.01, contrast: 1.05, saturation: 1.06 },
    captionStyle: {
      fontName: "Arial",
      fontSize: 66,
      primaryColor: "#FFFFFF",
      highlightColor: "#38BDF8",
      outlineColor: "#0B1426",
      yPct: 54,
      uppercase: true,
      bold: true
    },
    pacing: { avgCutSec: 2.5, hookZoomPunch: true, hookWindowSec: 2.5, silenceTrimSec: 0.3 },
    audioDefaults: { enableLoudnorm: true, targetLufs: -14, enableSidechainDucking: true, musicDuckingDb: -18 },
    overlayDefaults: { defaultScale: 1.0, defaultOpacity: 1.0, safeGuides: true },
    promptMd:
      "Podcast Viral Clip Pack: Cut dead air between speaker turns, emphasize key punchlines with zoomPunch, place crisp center-seam captions (yPct 54) so faces stay unobstructed, and duck background music gently at -18 dB.",
    source: "builtin"
  },
  {
    id: "pack-explainer-tutorial",
    name: "Explainer / Tutorial (16:9)",
    category: "explainer",
    description: "Widescreen 16:9 Cinema Teal explainer with clean lower-third Segoe UI captions and measured documentary pacing.",
    aspectRatio: "16:9",
    fps: 60,
    colorGrade: "cinema_teal",
    colorAdjust: { brightness: -0.01, contrast: 1.05, saturation: 0.98 },
    captionStyle: {
      fontName: "Segoe UI",
      fontSize: 52,
      primaryColor: "#EEF5FC",
      highlightColor: "#38D6C4",
      outlineColor: "#020617",
      yPct: 84,
      uppercase: false,
      bold: true
    },
    pacing: { avgCutSec: 3.8, hookZoomPunch: false, hookWindowSec: 3.2, silenceTrimSec: 0.4 },
    audioDefaults: { enableLoudnorm: true, targetLufs: -14, enableSidechainDucking: true, musicDuckingDb: -16 },
    overlayDefaults: { defaultScale: 0.65, defaultOpacity: 0.96, safeGuides: false },
    promptMd:
      "Explainer / Tutorial Pack: Edit for 16:9 clarity with measured 3.5-4.0s pacing, Cinema Teal color grade, clean sentence-case lower-third captions, and -16 dB music ducking under narration.",
    source: "builtin"
  },
  {
    id: "pack-clean-talking-head",
    name: "Clean Talking Head",
    category: "talking-head",
    description: "Warm, natural creator look for camera-to-lens Reels & YouTube Shorts with balanced skin tones and readable captions.",
    aspectRatio: "9:16",
    fps: 30,
    colorGrade: "warm_vlog",
    colorAdjust: { brightness: 0.02, contrast: 1.04, saturation: 1.06 },
    captionStyle: {
      fontName: "Segoe UI",
      fontSize: 60,
      primaryColor: "#FFFFFF",
      highlightColor: "#38D6C4",
      outlineColor: "#0B1426",
      yPct: 78,
      uppercase: false,
      bold: true
    },
    pacing: { avgCutSec: 3.1, hookZoomPunch: true, hookWindowSec: 2.0, silenceTrimSec: 0.35 },
    audioDefaults: { enableLoudnorm: true, targetLufs: -14, enableSidechainDucking: true, musicDuckingDb: -15 },
    overlayDefaults: { defaultScale: 0.85, defaultOpacity: 1.0, safeGuides: true },
    promptMd:
      "Clean Talking Head Pack: Remove awkward breaths and pauses while preserving natural delivery cadence, apply subtle Warm Vlog grading, and render clean readable captions at yPct 78.",
    source: "builtin"
  },
  {
    id: "pack-hindi-devanagari",
    name: "Hindi / Hinglish Creator",
    category: "short-form",
    description: "9:16 creator preset configured with Noto Sans Devanagari typography, warm lighting boost, and high-contrast gold highlights.",
    aspectRatio: "9:16",
    fps: 60,
    colorGrade: "warm_vlog",
    colorAdjust: { brightness: 0.02, contrast: 1.06, saturation: 1.1 },
    captionStyle: {
      fontName: "Noto Sans Devanagari",
      fontSize: 62,
      primaryColor: "#FFFFFF",
      highlightColor: "#F5A524",
      outlineColor: "#0B1426",
      yPct: 76,
      uppercase: false,
      bold: true
    },
    pacing: { avgCutSec: 2.2, hookZoomPunch: true, hookWindowSec: 2.5, silenceTrimSec: 0.3 },
    audioDefaults: { enableLoudnorm: true, targetLufs: -14, enableSidechainDucking: true, musicDuckingDb: -15 },
    overlayDefaults: { defaultScale: 0.9, defaultOpacity: 1.0, safeGuides: true },
    promptMd:
      "Hindi / Hinglish Creator Pack: Preserve Devanagari script when Hindi is spoken, keep cuts crisp with an opening hook zoom, and highlight key numbers and action words in gold.",
    source: "builtin"
  }
];

function sanitizeHexColor(hex, fallback) {
  const s = String(hex || "").trim();
  return /^#[0-9a-fA-F]{6}$/.test(s) ? s.toUpperCase() : fallback;
}

function clampNum(val, min, max, fallback) {
  const n = Number(val);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
}

/**
 * Validate and normalize an imported `pack.json` / `style.json` (or legacy studio template JSON)
 * into a safe Editor Pack object. Throws a clear human-readable Error on malformed manifests.
 */
export function validateAndNormalizeEditorPack(rawInput, { promptMd = "", source = "local", sourceUrl = "" } = {}) {
  if (!rawInput || typeof rawInput !== "object" || Array.isArray(rawInput)) {
    throw new Error("Editor Pack JSON must be a JSON object.");
  }

  // Support multi-template wrappers like `{ templates: [...] }` (such as studio-pc-templates.json)
  let raw = rawInput;
  if (Array.isArray(rawInput.templates) && rawInput.templates.length > 0 && !rawInput.captionStyle && !rawInput.edlPreset) {
    raw = rawInput.templates[0];
  }

  const edlSrc = raw.edlPreset && typeof raw.edlPreset === "object" ? raw.edlPreset : raw;
  const name = String(raw.name || edlSrc.projectTitle || "").trim().slice(0, 80);
  if (!name) {
    throw new Error("Editor Pack is missing a required `name` (or `projectTitle`) field.");
  }

  const aspectRatio = VALID_ASPECT_RATIOS.has(edlSrc.aspectRatio) ? edlSrc.aspectRatio : "9:16";
  const fps = clampNum(edlSrc.fps, 24, 60, 60);
  const rawGrade = String(edlSrc.colorGrade || raw.colorGrade || "none").trim().toLowerCase();
  const colorGrade = VALID_COLOR_GRADES.has(rawGrade) ? rawGrade : "none";

  const adjSrc = edlSrc.colorAdjust && typeof edlSrc.colorAdjust === "object" ? edlSrc.colorAdjust : {};
  const colorAdjust = {
    brightness: clampNum(adjSrc.brightness, -0.35, 0.35, 0),
    contrast: clampNum(adjSrc.contrast, 0.5, 1.8, 1.0),
    saturation: clampNum(adjSrc.saturation, 0, 2.0, 1.0)
  };

  const capSrc = edlSrc.captionStyle && typeof edlSrc.captionStyle === "object" ? edlSrc.captionStyle : {};
  const fontName = VALID_FONTS.has(capSrc.fontName) ? capSrc.fontName : "Arial";
  const captionStyle = {
    fontName,
    fontSize: Math.round(clampNum(capSrc.fontSize, 32, 110, 64)),
    primaryColor: sanitizeHexColor(capSrc.primaryColor, "#FFFFFF"),
    highlightColor: sanitizeHexColor(capSrc.highlightColor, "#38D6C4"),
    outlineColor: sanitizeHexColor(capSrc.outlineColor, "#0B1426"),
    yPct: Math.round(clampNum(capSrc.yPct, 20, 88, 78)),
    uppercase: typeof capSrc.uppercase === "boolean" ? capSrc.uppercase : true,
    bold: typeof capSrc.bold === "boolean" ? capSrc.bold : true
  };

  const pacingSrc = raw.pacing || raw.pacingRule || raw.slotRules?.V1 || {};
  const pacing = {
    avgCutSec: clampNum(pacingSrc.avgCutSec ?? pacingSrc.targetAvgCutSec, 0.8, 10, 2.5),
    hookZoomPunch: Boolean(pacingSrc.hookZoomPunch ?? pacingSrc.hookZoom ?? true),
    hookWindowSec: clampNum(pacingSrc.hookWindowSec ?? pacingSrc.introHookSec, 0.5, 8, 2.8),
    silenceTrimSec: clampNum(pacingSrc.silenceTrimSec, 0.1, 2.0, 0.3)
  };

  const audSrc = raw.audioDefaults && typeof raw.audioDefaults === "object" ? raw.audioDefaults : edlSrc;
  const audioDefaults = {
    enableLoudnorm: typeof audSrc.enableLoudnorm === "boolean" ? audSrc.enableLoudnorm : true,
    targetLufs: clampNum(audSrc.targetLufs, -24, -8, -14),
    enableSidechainDucking:
      typeof audSrc.enableSidechainDucking === "boolean" ? audSrc.enableSidechainDucking : true,
    musicDuckingDb: clampNum(audSrc.musicDuckingDb, -24, -4, -14)
  };

  const ovSrc = raw.overlayDefaults && typeof raw.overlayDefaults === "object" ? raw.overlayDefaults : {};
  const overlayDefaults = {
    defaultScale: clampNum(ovSrc.defaultScale, 0.2, 2.0, 0.95),
    defaultOpacity: clampNum(ovSrc.defaultOpacity, 0.1, 1.0, 1.0),
    safeGuides: typeof ovSrc.safeGuides === "boolean" ? ovSrc.safeGuides : aspectRatio === "9:16"
  };

  const idSlug = String(raw.id || name)
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  const combinedPrompt = String(promptMd || raw.promptMd || raw.prompt || "").trim().slice(0, 2400);

  return {
    id: idSlug || `pack-${Date.now().toString(36)}`,
    name,
    category: String(raw.category || "custom").slice(0, 32),
    description: String(raw.description || "Custom imported Editor Pack").slice(0, 280),
    aspectRatio,
    fps,
    colorGrade,
    colorAdjust,
    captionStyle,
    pacing,
    audioDefaults,
    overlayDefaults,
    promptMd: combinedPrompt,
    source,
    sourceUrl: String(sourceUrl || "")
  };
}

/**
 * Apply an Editor Pack non-destructively onto the single-source EdlStore.
 */
export function applyEditorPackToStore(store, pack, getAspectDimsFn) {
  if (!store || !pack) return;
  const dims = typeof getAspectDimsFn === "function"
    ? getAspectDimsFn(pack.aspectRatio, 1080)
    : { width: pack.aspectRatio === "16:9" ? 1920 : 1080, height: pack.aspectRatio === "16:9" ? 1080 : pack.aspectRatio === "1:1" ? 1080 : 1920 };

  store.commit(
    (edl) => {
      edl.aspectRatio = pack.aspectRatio;
      edl.width = dims.width;
      edl.height = dims.height;
      edl.fps = pack.fps || 60;
      edl.colorGrade = pack.colorGrade || "none";
      edl.colorAdjust = { ...pack.colorAdjust };
      edl.captionStyle = { ...edl.captionStyle, ...pack.captionStyle };
      edl.enableLoudnorm = Boolean(pack.audioDefaults?.enableLoudnorm ?? true);
      edl.targetLufs = Number(pack.audioDefaults?.targetLufs ?? -14);
      edl.enableSidechainDucking = Boolean(pack.audioDefaults?.enableSidechainDucking ?? true);
      edl.musicDuckingDb = Number(pack.audioDefaults?.musicDuckingDb ?? -14);

      if (pack.pacing?.hookZoomPunch && edl.videoClips.length > 0) {
        const firstV1 = edl.videoClips.find((c) => c.track === "V1") || edl.videoClips[0];
        if (firstV1 && !firstV1.userLocked) {
          firstV1.zoomPunch = true;
          firstV1.scale = Math.max(1.06, Number(firstV1.scale) || 1.0);
        }
      }
    },
    { reason: "apply-editor-pack", trackManualAction: "colorEdits" }
  );
}

/**
 * Parse a public GitHub repo / tree / blob / raw URL into raw.githubusercontent.com candidates.
 */
export function parseGitHubPackUrl(rawUrl) {
  const input = String(rawUrl || "").trim();
  if (!input) {
    throw new Error("Enter a public GitHub repository, folder, or pack.json URL.");
  }

  let parsed;
  try {
    parsed = new URL(input);
  } catch {
    throw new Error("Invalid URL format. Example: https://github.com/user/my-taxtron-pack");
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("GitHub URL must start with https://.");
  }

  const host = parsed.hostname.toLowerCase();
  if (host === "raw.githubusercontent.com") {
    const parts = parsed.pathname.split("/").filter(Boolean);
    if (parts.length < 4) {
      throw new Error("Incomplete raw.githubusercontent.com URL.");
    }
    const [owner, repo, branch, ...rest] = parts;
    const filePath = rest.join("/");
    const folderPath = rest.slice(0, -1).join("/");
    const rawBase = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}${folderPath ? `/${folderPath}` : ""}`;
    return {
      mode: "direct-file",
      owner,
      repo,
      branchCandidates: [branch],
      directJsonUrl: `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${filePath}`,
      folderBaseForBranch: () => rawBase
    };
  }

  if (host !== "github.com" && host !== "www.github.com") {
    throw new Error("URL must point to github.com or raw.githubusercontent.com.");
  }

  const parts = parsed.pathname.replace(/\.git$/i, "").split("/").filter(Boolean);
  if (parts.length < 2) {
    throw new Error("GitHub URL must include owner and repository name (e.g. https://github.com/owner/repo).");
  }

  const owner = parts[0];
  const repo = parts[1];
  const kind = parts[2] || "";

  if (kind === "blob" && parts.length >= 5) {
    const branch = parts[3];
    const fileParts = parts.slice(4);
    const folderParts = fileParts.slice(0, -1);
    return {
      mode: "direct-file",
      owner,
      repo,
      branchCandidates: [branch],
      directJsonUrl: `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${fileParts.join("/")}`,
      folderBaseForBranch: () =>
        `https://raw.githubusercontent.com/${owner}/${repo}/${branch}${folderParts.length ? `/${folderParts.join("/")}` : ""}`
    };
  }

  let branchCandidates = ["main", "master"];
  let subPath = "";
  if (kind === "tree" && parts.length >= 4) {
    branchCandidates = [parts[3]];
    subPath = parts.slice(4).join("/");
  }

  return {
    mode: "folder",
    owner,
    repo,
    branchCandidates,
    directJsonUrl: "",
    folderBaseForBranch: (branch) =>
      `https://raw.githubusercontent.com/${owner}/${repo}/${branch}${subPath ? `/${subPath}` : ""}`
  };
}

/**
 * Fetch and validate an Editor Pack from a public GitHub URL (supports `pack.json`, `style.json`, and optional `prompt.md`).
 */
export async function fetchGitHubEditorPack(rawUrl, fetchFn = fetch) {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new Error("You are offline. Connect to the internet to import a GitHub Editor Pack.");
  }

  const spec = parseGitHubPackUrl(rawUrl);

  const fetchTextWithStatus = async (url) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12_000);
    try {
      const res = await fetchFn(url, { signal: controller.signal });
      if (res.status === 404) return { ok: false, status: 404, text: "" };
      if (res.status === 401 || res.status === 403) {
        return {
          ok: false,
          status: res.status,
          error: "Repository is private or GitHub rate limit was reached. Only public repositories can be imported."
        };
      }
      if (res.status === 429) {
        return { ok: false, status: 429, error: "GitHub rate limit reached (429). Please retry in a minute." };
      }
      if (!res.ok) {
        return { ok: false, status: res.status, error: `GitHub returned HTTP ${res.status}.` };
      }
      const text = await res.text();
      return { ok: true, status: 200, text };
    } catch (err) {
      if (err?.name === "AbortError") {
        throw new Error("GitHub request timed out after 12s. Check your network connection and retry.");
      }
      throw new Error(`Network error while reaching GitHub: ${err?.message || err}`);
    } finally {
      clearTimeout(timer);
    }
  };

  let manifestText = "";
  let resolvedFolderBase = "";
  let lastError = "";

  if (spec.mode === "direct-file") {
    const res = await fetchTextWithStatus(spec.directJsonUrl);
    if (!res.ok) {
      throw new Error(res.error || `Could not find ${spec.directJsonUrl} (HTTP ${res.status}).`);
    }
    manifestText = res.text;
    resolvedFolderBase = spec.folderBaseForBranch(spec.branchCandidates[0]);
  } else {
    outer: for (const branch of spec.branchCandidates) {
      const base = spec.folderBaseForBranch(branch);
      for (const fileName of ["pack.json", "style.json"]) {
        const res = await fetchTextWithStatus(`${base}/${fileName}`);
        if (res.ok) {
          manifestText = res.text;
          resolvedFolderBase = base;
          break outer;
        }
        if (res.error) {
          throw new Error(res.error);
        }
        lastError = `HTTP ${res.status} at ${base}/${fileName}`;
      }
    }
  }

  if (!manifestText) {
    throw new Error(
      `No pack.json or style.json found at that GitHub location (${lastError || "404 Not Found"}). Make sure the repository is public and contains pack.json or style.json.`
    );
  }

  let parsedJson;
  try {
    parsedJson = JSON.parse(manifestText);
  } catch (jsonErr) {
    throw new Error(`Malformed pack JSON in GitHub repo: ${jsonErr?.message || jsonErr}`);
  }

  let promptMd = "";
  if (resolvedFolderBase) {
    for (const pName of ["prompt.md", "PROMPT.md"]) {
      const pRes = await fetchTextWithStatus(`${resolvedFolderBase}/${pName}`).catch(() => ({ ok: false }));
      if (pRes.ok && pRes.text) {
        promptMd = pRes.text;
        break;
      }
    }
  }

  return validateAndNormalizeEditorPack(parsedJson, {
    promptMd,
    source: "github",
    sourceUrl: String(rawUrl).trim()
  });
}

export function parseLocalEditorPackPayload(manifestJson, promptMd = "", sourcePath = "") {
  let parsedJson;
  try {
    parsedJson = JSON.parse(String(manifestJson || ""));
  } catch (err) {
    throw new Error(`Malformed Editor Pack JSON: ${err?.message || err}`);
  }
  return validateAndNormalizeEditorPack(parsedJson, {
    promptMd: promptMd || "",
    source: "local",
    sourceUrl: sourcePath
  });
}
