// Serves this repository's files to Playwright at http://app.localhost (no web server needed),
// so the web pages can be tested exactly as they are in the working copy.
// API calls go to `apiStub(route, url)` (or answer 503 when there is none).
// Set FIREBASE_SDK_DIR to a folder holding firebase-app.js etc. to serve the Firebase SDK
// locally when www.gstatic.com can't be reached; set OFFLINE=1 to block every other host.
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "../../..");
const TYPES = {
  ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp",
  ".woff2": "font/woff2", ".mp4": "video/mp4", ".gif": "image/gif", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".ico": "image/x-icon", ".mp3": "audio/mpeg", ".wav": "audio/wav"
};
const API_HOSTS = /(^|\.)(taxtron\.in|belvoid\.com)$|^project-0wxuy\.vercel\.app$/;

async function serveRepo(context, { apiStub } = {}) {
  await context.route("**/*", async (route) => {
    const u = new URL(route.request().url());
    const answerApi = () => (apiStub ? apiStub(route, u) : route.fulfill({ status: 503, body: "{}" }));
    if (u.hostname === "app.localhost") {
      const p = decodeURIComponent(u.pathname);
      if (p.startsWith("/api/")) return answerApi();
      let f = path.join(ROOT, p);
      if (!f.startsWith(ROOT)) return route.fulfill({ status: 403, body: "" });
      if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
      else if (!fs.existsSync(f) && fs.existsSync(`${f}.html`)) f += ".html";
      if (!fs.existsSync(f)) return route.fulfill({ status: 404, body: "not found" });
      return route.fulfill({
        status: 200,
        body: fs.readFileSync(f),
        headers: { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }
      });
    }
    if (API_HOSTS.test(u.hostname) && u.pathname.startsWith("/api/")) return answerApi();
    const sdk = process.env.FIREBASE_SDK_DIR;
    if (sdk && u.hostname === "www.gstatic.com" && u.pathname.startsWith("/firebasejs/")) {
      const f = path.join(sdk, path.basename(u.pathname));
      if (fs.existsSync(f)) return route.fulfill({ status: 200, body: fs.readFileSync(f), headers: { "content-type": "text/javascript" } });
    }
    if (process.env.OFFLINE === "1") return route.abort();
    return route.continue();
  });
}

module.exports = { serveRepo, ROOT };
