/**
 * Belvoid background removal — pure helpers (preview, export payload, tests).
 *
 * A clip's `bgKey` removes its background:
 *   mode "green" | "blue" | "color"  — green/blue screen or any solid colour (chroma key, free, on this PC)
 *   color      "#RRGGBB" key colour (green/blue modes pick the usual screen colour)
 *   similarity 0.05..0.6  how close a colour must be to the key to vanish (ffmpeg chromakey)
 *   blend      0..0.3     soft edge
 *   backdrop   "none" | "color" | "dark"   what shows where the background was.
 *              "none" leaves it see-through: on V2-V6 the tracks below show through (put the
 *              person on V2 above any video or photo on V1); on V1 it renders dark.
 *   backdropColor "#RRGGBB" for backdrop "color"
 *
 * The keying maths mirror ffmpeg's chromakey filter, so the preview matches the export.
 */

export const BG_KEY_MODES = Object.freeze(["green", "blue", "color"]);
export const BG_BACKDROPS = Object.freeze(["none", "color", "dark"]);
const DEFAULT_COLORS = Object.freeze({ green: "#00B140", blue: "#0047BB" });

function hex(c, fallback) {
  const s = String(c || "").trim();
  return /^#[0-9a-f]{6}$/i.test(s) ? s.toUpperCase() : fallback;
}

/** Clean `clip.bgKey`; null when the clip has no background removal. */
export function normalizeBgKey(raw) {
  if (!raw || typeof raw !== "object" || !BG_KEY_MODES.includes(raw.mode)) return null;
  const mode = raw.mode;
  const color = mode === "color" ? hex(raw.color, "#00B140") : hex(raw.color, DEFAULT_COLORS[mode]);
  const num = (v, d, lo, hi) => (Number.isFinite(Number(v)) ? Math.max(lo, Math.min(hi, Number(v))) : d);
  return {
    mode,
    color,
    similarity: Math.round(num(raw.similarity, 0.15, 0.05, 0.6) * 1000) / 1000,
    blend: Math.round(num(raw.blend, 0.08, 0, 0.3) * 1000) / 1000,
    backdrop: BG_BACKDROPS.includes(raw.backdrop) ? raw.backdrop : "none",
    backdropColor: hex(raw.backdropColor, "#101826")
  };
}

export function hexToRgb(h) {
  const s = hex(h, "#000000");
  return [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
}

/** BT.601 chroma (U, V) in 0..255, like ffmpeg's YUV formats. */
export function rgbToUv(r, g, b) {
  const u = -0.168736 * r - 0.331264 * g + 0.5 * b + 128;
  const v = 0.5 * r - 0.418688 * g - 0.081312 * b + 128;
  return [u, v];
}

/** 0 = fully removed, 1 = fully kept (ffmpeg chromakey formula). */
export function keyAlpha(r, g, b, key) {
  const [ku, kv] = key._uv || rgbToUv(...hexToRgb(key.color));
  const [u, v] = rgbToUv(r, g, b);
  const du = u - ku;
  const dv = v - kv;
  const diff = Math.sqrt((du * du + dv * dv) / (255 * 255 * 2));
  if (key.blend > 0.0001) return Math.max(0, Math.min(1, (diff - key.similarity) / key.blend));
  return diff > key.similarity ? 1 : 0;
}

/**
 * Key an RGBA pixel buffer in place (preview of V2-V6 clips). Also pulls the key colour's
 * spill out of edge pixels, like ffmpeg's despill.
 */
export function keyImageData(data, key) {
  const k = { ...key, _uv: rgbToUv(...hexToRgb(key.color)) };
  const [kr, kg, kb] = hexToRgb(key.color);
  const greenish = kg >= kr && kg >= kb;
  const bluish = !greenish && kb >= kr;
  for (let i = 0; i < data.length; i += 4) {
    const a = keyAlpha(data[i], data[i + 1], data[i + 2], k);
    if (a < 1) {
      if (greenish) data[i + 1] = Math.min(data[i + 1], Math.max(data[i], data[i + 2]));
      else if (bluish) data[i + 2] = Math.min(data[i + 2], Math.max(data[i], data[i + 1]));
    }
    data[i + 3] = Math.round(data[i + 3] * a);
  }
  return data;
}

/** The ffmpeg filters the export uses (kept here so tests can check the preview and Rust agree). */
export function ffmpegKeyFilter(key) {
  const k = normalizeBgKey(key);
  if (!k) return "";
  const despill = k.mode === "green" ? ",despill=type=green" : k.mode === "blue" ? ",despill=type=blue" : "";
  return `format=yuva444p,chromakey=color=0x${k.color.slice(1)}:similarity=${k.similarity}:blend=${k.blend}${despill},format=rgba`;
}

/**
 * Guess the key colour of a frame from its border pixels (a green screen fills the edges).
 * Returns { mode, color } or null when the edges are not one strong colour.
 */
export function guessKeyColor(data, width, height) {
  const samples = [];
  const take = (x, y) => {
    const i = (y * width + x) * 4;
    samples.push([data[i], data[i + 1], data[i + 2]]);
  };
  const step = Math.max(1, Math.floor(Math.min(width, height) / 24));
  for (let x = 0; x < width; x += step) {
    take(x, 0);
    take(x, height - 1);
  }
  for (let y = 0; y < height; y += step) {
    take(0, y);
    take(width - 1, y);
  }
  if (!samples.length) return null;
  const avg = [0, 1, 2].map((c) => samples.reduce((s, p) => s + p[c], 0) / samples.length);
  const [r, g, b] = avg;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max < 40 || (max - min) / max < 0.35) return null;
  const color = `#${avg.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
  if (g === max && g > r * 1.25 && g > b * 1.15) return { mode: "green", color };
  if (b === max && b > r * 1.25 && b > g * 1.1) return { mode: "blue", color };
  return { mode: "color", color };
}
