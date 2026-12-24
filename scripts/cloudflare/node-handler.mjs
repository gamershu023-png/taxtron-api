/** Runs a Vercel-style handler(req, res) for a web Request and gives back a web Response. */
import { Buffer } from "node:buffer";

const MAX_BODY = 4.5 * 1024 * 1024; // the same limit as on Vercel

export async function runHandler(handler, request, url) {
  const rawBody = Buffer.from(await request.arrayBuffer());
  if (rawBody.length > MAX_BODY) return Response.json({ error: "Too large." }, { status: 413 });

  const headers = {};
  for (const [k, v] of request.headers) {
    // Only this server may say where a visitor is.
    if (!/^(x-vercel-|x-real-ip$|x-forwarded-|cf-)/.test(k)) headers[k] = v;
  }
  headers["x-real-ip"] = request.headers.get("cf-connecting-ip") || "";
  headers["x-vercel-ip-country"] = request.cf?.country || request.headers.get("cf-ipcountry") || "";
  headers["x-forwarded-host"] = url.host;

  const req = {
    method: request.method,
    url: url.pathname + url.search,
    headers,
    query: Object.fromEntries(url.searchParams),
    rawBody
  };
  const type = (headers["content-type"] || "").split(";")[0].trim().toLowerCase();
  // Read on first use, as on Vercel: the webhook checks the raw bytes and must not depend on parsing.
  let parsed, done = false;
  Object.defineProperty(req, "body", {
    get() {
      if (done) return parsed;
      const text = rawBody.toString("utf8");
      if (type === "application/json") {
        try { parsed = text ? JSON.parse(text) : undefined; } catch { throw Object.assign(new Error("Invalid JSON"), { statusCode: 400 }); }
      } else if (type === "application/x-www-form-urlencoded") parsed = Object.fromEntries(new URLSearchParams(text));
      else parsed = text || undefined;
      done = true;
      return parsed;
    }
  });

  const out = new Headers();
  let status = 200, body = null, finish;
  const finished = new Promise((r) => { finish = r; });
  const res = {
    headersSent: false,
    get statusCode() { return status; },
    set statusCode(v) { status = v; },
    status(v) { status = v; return res; },
    setHeader(k, v) { out.delete(k); for (const one of [].concat(v)) out.append(k, String(one)); return res; },
    getHeader: (k) => out.get(k) ?? undefined,
    removeHeader: (k) => out.delete(k),
    json(v) { if (!out.has("content-type")) out.set("Content-Type", "application/json; charset=utf-8"); return res.end(JSON.stringify(v)); },
    send(v) { return v !== null && typeof v === "object" && !Buffer.isBuffer(v) ? res.json(v) : res.end(v); },
    end(v) { if (!res.headersSent) { res.headersSent = true; body = v ?? null; finish(); } return res; }
  };
  await Promise.race([Promise.resolve(handler(req, res)), finished]);
  if (!res.headersSent) throw new Error("The handler ended without an answer");
  const empty = status === 204 || status === 304 || request.method === "HEAD";
  return new Response(empty ? null : body, { status, headers: out });
}
