/**
 * belvoid.com on Cloudflare Workers.
 *
 * It runs the same middleware.js, vercel.json rules and api/export-payment.js as Vercel, so there is one copy of the
 * site and either host can serve it. Only the shops, the visit counter and the Razorpay webhook run here: they are the
 * only API calls middleware.js lets through. The retired Studio (ENABLE_LEGACY_SITE) can't run on this host.
 */
import middleware from "../../middleware.js";
import payments from "../../api/export-payment.js";
import { NOT_FOUND_HTML } from "../../guard/not-found.js";
import { headersFor, redirectFor, rewriteFor } from "./vercel-rules.mjs";
import { runHandler } from "./node-handler.mjs";

const LIVE_HOSTS = new Set(["belvoid.com", "www.belvoid.com", "taxtron.in", "www.taxtron.in"]);
const LOCAL = /^(localhost|127\.0\.0\.1)$/;

async function asset(request, env, url, path) {
  const file = await env.ASSETS.fetch(new Request(new URL(path, url), { method: request.method === "HEAD" ? "HEAD" : "GET", headers: request.headers }));
  if (file.status === 404) {
    return new Response(request.method === "HEAD" ? null : NOT_FOUND_HTML, { status: 404, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, nofollow" } });
  }
  const res = new Response(file.body, file);
  res.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  return res;
}

async function api(request, url) {
  const target = rewriteFor(url);
  if (target.pathname !== "/api/export-payment") return Response.json({ error: "Not found" }, { status: 404 });
  const live = LIVE_HOSTS.has(url.hostname);
  // Visits to a test address must not end up in the real totals.
  if (!live && target.searchParams.get("action") === "count" && request.method === "POST") return new Response(null, { status: 204 });
  // The shops answer belvoid.com only. A test address may call its own API, so its own pages count as ours.
  if (!live && request.headers.get("origin") === url.origin) {
    request = new Request(request);
    request.headers.set("origin", "https://belvoid.com");
  }
  return runHandler(payments, request, target);
}

async function answer(request, env, url) {
  if (url.protocol === "http:" && !LOCAL.test(url.hostname)) {
    url.protocol = "https:";
    return new Response(null, { status: 308, headers: { Location: url.href } });
  }
  if (url.hostname === "www.belvoid.com") {
    url.hostname = "belvoid.com";
    return new Response(null, { status: 308, headers: { Location: url.href } });
  }
  const redirect = redirectFor(url);
  if (redirect) return new Response(null, { status: redirect.status, headers: { Location: redirect.location } });

  const mw = middleware(request);
  const rewrite = mw.headers.get("x-middleware-rewrite");
  if (!rewrite && mw.headers.get("x-middleware-next") !== "1") return new Response(mw.body, mw);

  if (!rewrite && url.pathname.startsWith("/api/")) return api(request, url);

  if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
  const res = await asset(request, env, url, rewrite ? new URL(rewrite).pathname : url.pathname);
  for (const [k, v] of mw.headers) if (!k.startsWith("x-middleware-")) res.headers.set(k, v);
  return res;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url), original = new URL(url);
    let res;
    try {
      res = await answer(request, env, url);
    } catch (err) {
      console.error("[worker]", err?.stack || err);
      res = Response.json({ error: "Something went wrong. Please try again." }, { status: 500, headers: { "Cache-Control": "no-store" } });
    }
    const page = res.headers.get("Cache-Control") === "public, max-age=0, must-revalidate";
    for (const [k, v] of Object.entries(headersFor(original))) if (page || !res.headers.has(k)) res.headers.set(k, v);
    if (!LIVE_HOSTS.has(original.hostname)) res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }
};
