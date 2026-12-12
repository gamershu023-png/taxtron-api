/**
 * GET /api/desktop-version — Belvoid Studio desktop release manifest.
 *
 * Serves `desktop/version.json` (the single source of truth that `desktop/index.html`,
 * `studio/index.html` and `updates/index.html` also read) with CORS for the desktop app
 * (http://tauri.localhost), belvoid.com and taxtron.in, and a short shared cache.
 */
import { readFile } from "node:fs/promises";
import { setCors } from "./_lib/cors.js";

const MANIFEST_URL = new URL("../desktop/version.json", import.meta.url);

// Last-resort copy so the endpoint never 500s if the static file is missing from the bundle.
const FALLBACK_MANIFEST = Object.freeze({
  product: "Belvoid Studio",
  latestVersion: "2.10.0",
  minSupportedVersion: "1.0.0",
  releaseDate: "",
  title: "Belvoid Studio",
  highlights: [],
  downloadUrl: "https://github.com/gamershu023-png/taxtron-api/releases/latest",
  mandatory: false
});

const REQUIRED_FIELDS = ["latestVersion", "minSupportedVersion", "downloadUrl"];
const SEMVER = /^\d+\.\d+\.\d+([-.][0-9A-Za-z.]+)?$/;

export function validateManifest(m) {
  if (!m || typeof m !== "object") return "Manifest is not an object.";
  for (const f of REQUIRED_FIELDS) if (!m[f]) return `Manifest missing ${f}.`;
  if (!SEMVER.test(String(m.latestVersion))) return "latestVersion is not semver.";
  if (!SEMVER.test(String(m.minSupportedVersion))) return "minSupportedVersion is not semver.";
  if (!/^https:\/\//i.test(String(m.downloadUrl))) return "downloadUrl must be https.";
  if (m.highlights !== undefined && !Array.isArray(m.highlights)) return "highlights must be an array.";
  return "";
}

export async function loadManifest() {
  try {
    const parsed = JSON.parse(await readFile(MANIFEST_URL, "utf8"));
    const problem = validateManifest(parsed);
    if (problem) throw new Error(problem);
    return { manifest: parsed, source: "file" };
  } catch (err) {
    console.error("[desktop-version] Using fallback manifest:", err?.message || err);
    return { manifest: FALLBACK_MANIFEST, source: "fallback" };
  }
}

export default async function handler(req, res) {
  setCors(req, res, { methods: "GET, HEAD, OPTIONS", maxAge: 3600, anyOrigin: true });
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET" && req.method !== "HEAD") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }
  const { manifest, source } = await loadManifest();
  res.setHeader("Cache-Control", "public, max-age=60, s-maxage=300, stale-while-revalidate=600");
  res.setHeader("X-Belvoid-Manifest-Source", source);
  if (req.method === "HEAD") return res.status(200).end();
  return res.status(200).json(manifest);
}
