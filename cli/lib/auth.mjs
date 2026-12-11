/**
 * `belvoid login`: the same browser sign-in the desktop app uses (taxtron.in/studio/auth hands a
 * Google credential to a 127.0.0.1 loopback port), turned into a Firebase session with the
 * public Identity Toolkit REST API. Only the refresh token is kept, in the user's own config
 * folder, readable by the user only. AI steps send a short-lived ID token as `Bearer`.
 */
import http from "node:http";
import crypto from "node:crypto";
import os from "node:os";
import path from "node:path";
import { promises as fs } from "node:fs";
import { spawn } from "node:child_process";

// Public web config (the same key the app and website ship; it identifies the project, it is not a secret).
export const FIREBASE_API_KEY = "AIzaSyAi0b3zJoFQBt_9izjsbJTLvQh3ZQoOpuI";
export const AUTH_PAGE = "https://taxtron.in/studio/auth/";
export const API_BASE = (process.env.BELVOID_API || "https://taxtron.in/api").replace(/\/+$/, "");
const LOGIN_TIMEOUT_MS = 180_000;

export function configDir(env = process.env) {
  if (env.BELVOID_HOME) return env.BELVOID_HOME;
  if (process.platform === "win32" && env.APPDATA) return path.join(env.APPDATA, "Belvoid");
  return path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "belvoid");
}
const credFile = () => path.join(configDir(), "credentials.json");

export async function readCredentials() {
  try {
    return JSON.parse(await fs.readFile(credFile(), "utf8"));
  } catch {
    return null;
  }
}

async function writeCredentials(c) {
  await fs.mkdir(configDir(), { recursive: true });
  await fs.writeFile(credFile(), JSON.stringify(c, null, 2), { encoding: "utf8", mode: 0o600 });
}

export async function logout() {
  await fs.rm(credFile(), { force: true });
}

async function postForm(url, form) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Referer: "https://taxtron.in/" },
    body: new URLSearchParams(form).toString()
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error?.message || `Sign-in service answered ${res.status}`);
  return data;
}

async function postJson(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: "https://taxtron.in/" },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error?.message || `Sign-in service answered ${res.status}`);
  return data;
}

/** Google credential from the auth page -> Firebase session. */
export async function exchangeGoogleCredential({ idToken = "", accessToken = "" }) {
  const postBody = idToken ? `id_token=${encodeURIComponent(idToken)}&providerId=google.com` : `access_token=${encodeURIComponent(accessToken)}&providerId=google.com`;
  const data = await postJson(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=${FIREBASE_API_KEY}`, {
    postBody,
    requestUri: "http://localhost",
    returnSecureToken: true,
    returnIdpCredential: false
  });
  return {
    uid: data.localId,
    email: data.email || "",
    displayName: data.displayName || "",
    idToken: data.idToken,
    refreshToken: data.refreshToken,
    expiresAt: Date.now() + (Number(data.expiresIn) || 3600) * 1000
  };
}

/** A valid Firebase ID token, refreshed when it is close to expiry. `BELVOID_TOKEN` overrides. */
export async function getIdToken({ force = false } = {}) {
  if (process.env.BELVOID_TOKEN) return process.env.BELVOID_TOKEN;
  const c = await readCredentials();
  if (!c?.refreshToken) return "";
  if (!force && c.idToken && Date.now() < (c.expiresAt || 0) - 120_000) return c.idToken;
  const data = await postForm(`https://securetoken.googleapis.com/v1/token?key=${FIREBASE_API_KEY}`, {
    grant_type: "refresh_token",
    refresh_token: c.refreshToken
  });
  const next = { ...c, idToken: data.id_token, refreshToken: data.refresh_token || c.refreshToken, expiresAt: Date.now() + (Number(data.expires_in) || 3600) * 1000 };
  await writeCredentials(next);
  return next.idToken;
}

export function openBrowser(url) {
  try {
    const [cmd, args] =
      process.platform === "win32" ? ["rundll32", ["url.dll,FileProtocolHandler", url]] : process.platform === "darwin" ? ["open", [url]] : ["xdg-open", [url]];
    const child = spawn(cmd, args, { stdio: "ignore", detached: true, windowsHide: true });
    child.on("error", () => {});
    child.unref();
    return true;
  } catch {
    return false;
  }
}

const ALLOWED_ORIGINS = new Set(["https://taxtron.in", "https://www.taxtron.in"]);
function corsHeaders(origin) {
  const o = ALLOWED_ORIGINS.has(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin || "") ? origin : "https://taxtron.in";
  return {
    "Access-Control-Allow-Origin": o,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Private-Network": "true",
    Vary: "Origin"
  };
}

const page = (title, msg) =>
  `<!doctype html><meta charset="utf-8"><title>${title}</title><body style="font-family:system-ui;background:#0b0b10;color:#eee;display:grid;place-items:center;height:100vh;margin:0"><div style="max-width:440px;text-align:center"><h2>${title}</h2><p>${msg}</p></div>`;

/**
 * Wait for the auth page to hand back a Google credential. Resolves with the incoming payload.
 * `onUrl(url)` is called with the address to open (the caller opens the browser).
 */
export function waitForBrowserCredential({ onUrl, timeoutMs = LOGIN_TIMEOUT_MS, authPage = AUTH_PAGE } = {}) {
  const state = crypto.randomBytes(18).toString("base64url");
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const origin = req.headers.origin || "";
      if (req.method === "OPTIONS") {
        res.writeHead(204, corsHeaders(origin));
        return res.end();
      }
      const url = new URL(req.url, "http://127.0.0.1");
      if (!["/callback", "/auth/callback"].includes(url.pathname)) {
        res.writeHead(404, corsHeaders(origin));
        return res.end("Not Found");
      }
      let body = "";
      req.setEncoding("utf8");
      req.on("data", (d) => {
        body += d;
        if (body.length > 131072) req.destroy();
      });
      req.on("end", () => {
        const isJson = /application\/json/i.test(req.headers["content-type"] || "");
        let p = {};
        try {
          p = isJson ? JSON.parse(body || "{}") : Object.fromEntries(new URLSearchParams(req.method === "POST" && body ? body : url.search.slice(1)));
        } catch {
          res.writeHead(400, { ...corsHeaders(origin), "Content-Type": "application/json" });
          return res.end('{"ok":false,"error":"Invalid JSON payload"}');
        }
        if (String(p.state || "").trim() !== state) {
          res.writeHead(403, { ...corsHeaders(origin), "Content-Type": isJson ? "application/json" : "text/html" });
          return res.end(isJson ? '{"ok":false,"error":"State mismatch"}' : page("Sign-in expired", "Run <b>belvoid login</b> again."));
        }
        if (p.error) {
          res.writeHead(200, { ...corsHeaders(origin), "Content-Type": isJson ? "application/json" : "text/html" });
          res.end(isJson ? '{"ok":false}' : page("Sign-in failed", String(p.error).slice(0, 200).replace(/[<>&]/g, "")));
          finish(new Error(`Sign-in failed: ${p.error}`));
          return;
        }
        res.writeHead(200, { ...corsHeaders(origin), "Content-Type": isJson ? "application/json" : "text/html" });
        res.end(isJson ? '{"ok":true}' : page("Belvoid CLI is signed in", "You can close this tab and go back to your terminal or agent."));
        finish(null, { idToken: p.idToken || p.id_token || "", accessToken: p.accessToken || p.access_token || "", customToken: p.customToken || "", email: p.email || "", displayName: p.displayName || "" });
      });
    });
    let done = false;
    const timer = setTimeout(() => finish(new Error("Browser sign-in timed out. Run belvoid login again.")), timeoutMs);
    function finish(err, val) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      setTimeout(() => server.close(), 300);
      err ? reject(err) : resolve(val);
    }
    server.on("error", (e) => finish(new Error(`Could not open the local sign-in port: ${e.message}`)));
    server.listen(0, "127.0.0.1", () => {
      const port = server.address().port;
      const sep = authPage.includes("?") ? "&" : "?";
      onUrl?.(`${authPage}${sep}port=${port}&state=${state}`, { port, state });
    });
  });
}

export async function login({ log = console.error, open = true } = {}) {
  const incoming = await waitForBrowserCredential({
    onUrl: (url) => {
      log(`Opening your browser to sign in to Belvoid. If it does not open, visit:\n  ${url}`);
      if (open) openBrowser(url);
    }
  });
  if (!incoming.idToken && !incoming.accessToken) throw new Error("The sign-in page did not return a Google credential.");
  const session = await exchangeGoogleCredential(incoming);
  await writeCredentials({ ...session, savedAt: new Date().toISOString() });
  return { uid: session.uid, email: session.email || incoming.email, displayName: session.displayName || incoming.displayName };
}

/** POST to a Belvoid AI route with the signed-in user's token (one retry after a 401). */
export async function postAi(route, body, { timeoutMs = 120_000 } = {}) {
  let token = await getIdToken();
  if (!token) {
    const e = new Error("Sign in first: run `belvoid login` (AI steps such as transcripts use your Belvoid credits).");
    e.status = 401;
    throw e;
  }
  const send = async (tok) => {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), timeoutMs);
    try {
      return await fetch(`${API_BASE}/${route}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${tok}`, "X-Belvoid-Client": "belvoid-cli" },
        body: JSON.stringify(body),
        signal: ctl.signal
      });
    } finally {
      clearTimeout(t);
    }
  };
  let res = await send(token);
  if (res.status === 401 && !process.env.BELVOID_TOKEN) {
    token = await getIdToken({ force: true });
    if (token) res = await send(token);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `The Belvoid AI service answered ${res.status}.`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}
