/* Belvoid offline switch (Vercel Routing Middleware, runs before every page and API).
 *
 * While the site is being redesigned (Dec 2026) every visitor gets a "not available right now" page
 * (HTTP 503, so search engines treat it as temporary) and every API call gets a 503 JSON answer, so
 * no payment, AI call or Studio feature can run.
 *
 * Still allowed: the Razorpay webhook (so refunds and auto-pay stop/cancel events are recorded),
 * favicon and robots.txt.
 *
 * To bring the site back: set BELVOID_SITE_OFFLINE=0 in Vercel and redeploy, or delete this file.
 */

const ALLOW = new Set(["/api/razorpay-webhook", "/favicon.ico", "/robots.txt"]);

const PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Belvoid is being rebuilt</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  html, body { margin: 0; height: 100%; }
  body {
    display: grid; place-items: center; padding: 24px;
    background: radial-gradient(ellipse at 50% 30%, #1d1530 0%, #0b0a10 60%);
    color: #ece8f4; font: 16px/1.6 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  }
  main { max-width: 520px; text-align: center; }
  .mark {
    width: 56px; height: 56px; margin: 0 auto 28px; border-radius: 50%;
    border: 1px solid #c9a24a; box-shadow: 0 0 40px rgba(201,162,74,.25);
    display: grid; place-items: center; color: #c9a24a; font-size: 22px; letter-spacing: .5px;
  }
  h1 { font-size: clamp(26px, 5vw, 36px); line-height: 1.2; margin: 0 0 14px; font-weight: 600; }
  p { margin: 0 0 12px; color: #b9b2c8; }
  a { color: #c9a24a; }
  small { display: block; margin-top: 28px; color: #7d768c; font-size: 13px; }
</style>
</head>
<body>
<main>
  <div class="mark" aria-hidden="true">B</div>
  <h1>Belvoid isn't available right now</h1>
  <p>We're rebuilding the whole site and Belvoid Studio from the ground up. The site, Studio, AI tools and payments are paused until then.</p>
  <p>Nothing will be charged while we're away. If you bought something earlier, it is safe.</p>
  <p>Questions? Write to <a href="mailto:bliss@belvoid.com">bliss@belvoid.com</a>.</p>
  <small>Thank you for waiting. We'll be back soon.</small>
</main>
</body>
</html>`;

function offline() {
  const v = String(process.env.BELVOID_SITE_OFFLINE ?? "1").trim().toLowerCase();
  return !["0", "false", "no", "off"].includes(v);
}

export default function middleware(request) {
  if (!offline()) return new Response(null, { headers: { "x-middleware-next": "1" } });

  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const isWebhook =
    path === "/api/export-payment" && (url.searchParams.get("action") || "").toLowerCase() === "webhook";
  if (ALLOW.has(path) || isWebhook) return new Response(null, { headers: { "x-middleware-next": "1" } });

  const common = { "Retry-After": "86400", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };
  if (path.startsWith("/api/") || path === "/api") {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: common });
    return new Response(
      JSON.stringify({ error: "Belvoid is paused while it is being rebuilt. Please try again later.", code: "SITE_OFFLINE" }),
      { status: 503, headers: { ...common, "Content-Type": "application/json; charset=utf-8" } }
    );
  }
  return new Response(request.method === "HEAD" ? null : PAGE, {
    status: 503,
    headers: { ...common, "Content-Type": "text/html; charset=utf-8" }
  });
}
