/**
 * Shared CORS helper for Belvoid · Taxtron API serverless endpoints.
 * Lives in `api/_lib/` (underscore prefix -> NOT counted as a Vercel serverless function).
 *
 * Explicitly allows:
 *   - https://belvoid.com (and subdomains)
 *   - https://taxtron.in (and subdomains)
 *   - http://tauri.localhost (Tauri v2 Windows WebView2)
 *   - tauri://localhost (Tauri macOS/Linux WebView)
 *
 * Read-only public endpoints (e.g. GET /api/desktop-version, the Belvoid Studio update manifest)
 * pass `{ methods: "GET, HEAD, OPTIONS", anyOrigin: true }`; preflights are cached for `maxAge` seconds.
 * Every other endpoint answers only the origins above, so other websites cannot use these
 * APIs (and their AI budget) through their visitors' browsers. Native apps send no Origin
 * header and are unaffected.
 */

export const ALLOWED_ORIGINS = Object.freeze([
  "https://belvoid.com",
  "https://www.belvoid.com",
  "https://taxtron.in",
  "https://www.taxtron.in",
  "http://tauri.localhost",
  "https://tauri.localhost",
  "tauri://localhost"
]);

const ALLOWED_ORIGIN_PATTERNS = [
  /^https:\/\/([a-z0-9-]+\.)?belvoid\.com$/i,
  /^https:\/\/([a-z0-9-]+\.)?taxtron\.in$/i,
  // Only this project's own Vercel URLs (production + preview), not every *.vercel.app site.
  /^https:\/\/project-0wxuy(-[a-z0-9-]+)?\.vercel\.app$/i,
  /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i
];

export function isAllowedOrigin(origin) {
  const clean = String(origin || "").trim();
  if (!clean) return false;
  if (ALLOWED_ORIGINS.includes(clean)) return true;
  return ALLOWED_ORIGIN_PATTERNS.some((rx) => rx.test(clean));
}

/** The request comes from a page on another website. No Origin (native apps, scripts) or "null" (privacy tools) is not proof of that. */
export function isForeignPage(req) {
  const origin = String(req?.headers?.origin || "").trim();
  return Boolean(origin) && origin !== "null" && !isAllowedOrigin(origin);
}

/**
 * Apply standardized CORS headers on a Vercel API response.
 * Supports both `setCors(req, res, opts)` and legacy `setCors(res)` signatures.
 */
export function setCors(reqOrRes, maybeRes, options = {}) {
  const hasReq = Boolean(maybeRes && typeof maybeRes.setHeader === "function");
  const req = hasReq ? reqOrRes : null;
  const res = hasReq ? maybeRes : reqOrRes;
  const opts = hasReq ? options : maybeRes || {};

  if (!res || typeof res.setHeader !== "function") return;

  const origin = String(req?.headers?.origin || "").trim();
  if (origin && isAllowedOrigin(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Vary", "Origin");
  } else {
    if (opts.anyOrigin) res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Vary", "Origin");
  }

  const methods = opts.methods || "POST, OPTIONS";
  const baseHeaders = [
    "Content-Type",
    "Authorization",
    "X-Taxtron-Tier",
    "X-Taxtron-Run-Id"
  ];
  const extraHeaders = Array.isArray(opts.extraHeaders) ? opts.extraHeaders : [];
  const allHeaders = [...new Set([...baseHeaders, ...extraHeaders])].join(", ");

  res.setHeader("Access-Control-Allow-Methods", methods);
  res.setHeader("Access-Control-Allow-Headers", allHeaders);
  const maxAge = Number.isFinite(Number(opts.maxAge)) ? Math.max(0, Math.round(Number(opts.maxAge))) : 600;
  res.setHeader("Access-Control-Max-Age", String(maxAge));
}
