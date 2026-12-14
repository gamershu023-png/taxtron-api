#!/usr/bin/env node
// Belvoid Studio live health check.
//
// Checks the live site the way a visitor's browser would: the pages open, every API
// function answers, the version numbers agree, and the Windows installer for the
// advertised version can be downloaded. With --ai it also runs one real AI Auto-Cut
// (costs about Rs 1 of Gemini usage) and checks the plan it returns.
//
//   node tests/smoke/live-check.mjs                 # https://taxtron.in
//   node tests/smoke/live-check.mjs --ai            # plus one real Auto-Cut
//   node tests/smoke/live-check.mjs --base https://belvoid.com --json out.json
//
// Exit code 0 = everything passed, 1 = something failed (each line says what).

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const BASE = opt("--base", process.env.BASE_URL || "https://taxtron.in").replace(/\/+$/, "");
const WEB_LITE_API = "https://project-0wxuy.vercel.app/api"; // the web editor's API host (edit/studio-app.js)
const REPO = "gamershu023-png/taxtron-api";
const RUN_AI = flag("--ai");
const JSON_OUT = opt("--json", "");

const results = [];
const record = (name, ok, detail = "") => {
  results.push({ name, ok: Boolean(ok), detail: String(detail) });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

async function get(url, init = {}, timeoutMs = 30000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  const t0 = Date.now();
  try {
    const res = await fetch(url, { redirect: "follow", ...init, signal: ctrl.signal });
    const text = await res.text();
    return { status: res.status, text, ms: Date.now() - t0 };
  } catch (err) {
    return { status: 0, text: String(err?.cause?.code || err?.message || err), ms: Date.now() - t0 };
  } finally {
    clearTimeout(timer);
  }
}

async function check(name, fn) {
  try {
    const out = await fn();
    record(name, out.ok, out.detail);
    return out;
  } catch (err) {
    record(name, false, err?.message || err);
    return { ok: false };
  }
}

// 1. Pages a visitor opens
const PAGES = [
  ["/", "Belvoid"],
  ["/studio", "Belvoid Studio"],
  ["/edit", "Web Lite"],
  ["/updates", "Updates"],
  ["/studio/auth", "<html"]
];
for (const [path, marker] of PAGES) {
  await check(`page ${path} opens`, async () => {
    const r = await get(`${BASE}${path}`);
    return { ok: r.status === 200 && r.text.includes(marker), detail: `HTTP ${r.status}, ${r.ms} ms` };
  });
}

// 2. Version numbers agree everywhere
let latest = "";
await check("update manifest (desktop/version.json)", async () => {
  const r = await get(`${BASE}/desktop/version.json`);
  const j = JSON.parse(r.text);
  latest = String(j.latestVersion || "");
  return { ok: r.status === 200 && /^\d+\.\d+\.\d+$/.test(latest), detail: `latest ${latest}` };
});
await check("update API (/api/desktop-version) matches", async () => {
  const r = await get(`${BASE}/api/desktop-version`);
  const v = JSON.parse(r.text).latestVersion;
  return { ok: r.status === 200 && v === latest, detail: `says ${v}` };
});
await check("web editor shows the same version", async () => {
  const r = await get(`${BASE}/edit`);
  return { ok: r.text.includes(`v${latest}`), detail: `looking for v${latest}` };
});

// 3. The installer for that version exists on GitHub
await check(`Windows installer for v${latest} is downloadable`, async () => {
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "belvoid-health-check" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const r = await get(`https://api.github.com/repos/${REPO}/releases/tags/v${latest}`, { headers });
  if (r.status === 404) {
    // A version bump pushed to main starts the installer build at the same moment as this check,
    // and the build takes ~20 minutes. While it is running that is expected, not a failure.
    const b = await get(`https://api.github.com/repos/${REPO}/actions/workflows/build-desktop.yml/runs?per_page=5`, { headers }).catch(() => null);
    const runs = b && b.status === 200 ? JSON.parse(b.text).workflow_runs || [] : [];
    const building = runs.find((x) => x.status === "queued" || x.status === "in_progress");
    if (building) return { ok: true, detail: `v${latest} installer is being built right now (run #${building.run_number})` };
    return { ok: false, detail: `no GitHub release v${latest} and no installer build running` };
  }
  const rel = JSON.parse(r.text);
  const asset = (rel.assets || []).find((a) => /x64-setup\.exe$/i.test(a.name));
  return {
    ok: r.status === 200 && !rel.draft && asset && asset.size > 5_000_000,
    detail: asset ? `${asset.name}, ${(asset.size / 1e6).toFixed(1)} MB, ${asset.download_count} downloads` : "release has no installer file"
  };
});

// 4. Every API function is deployed and answering (wrong-method calls must get 4xx, never 404/5xx)
const API_PROBES = [
  [`${BASE}/api/auto-edit`, 405],
  [`${BASE}/api/cloud-render`, 405],
  [`${BASE}/api/render-status`, 400],
  [`${BASE}/api/listen-analyze`, 405],
  [`${BASE}/api/upload-url`, 405],
  [`${BASE}/api/stock-broll`, 405],
  [`${BASE}/api/proof?action=config`, 200],
  [`${WEB_LITE_API}/auto-edit`, 405],
  [`${WEB_LITE_API}/desktop-version`, 200]
];
for (const [url, want] of API_PROBES) {
  await check(`API ${url.replace(/^https:\/\//, "")} answers`, async () => {
    const r = await get(url);
    return { ok: r.status === want, detail: `HTTP ${r.status} (expected ${want}), ${r.ms} ms` };
  });
}

// 5. Search engines and AI crawlers: robots, sitemap, llms.txt, and taxtron.in pages moving to belvoid.com
await check("robots.txt, sitemap.xml and llms.txt are served", async () => {
  const [r, s, l] = await Promise.all(["/robots.txt", "/sitemap.xml", "/llms.txt"].map((p) => get(`https://belvoid.com${p}`)));
  const ok = r.status === 200 && /Sitemap: https:\/\/belvoid\.com\/sitemap\.xml/.test(r.text) && /User-agent: GPTBot/.test(r.text) && s.status === 200 && s.text.includes("<urlset") && l.status === 200 && l.text.startsWith("# Belvoid");
  return { ok, detail: `HTTP ${r.status} / ${s.status} / ${l.status}` };
});
await check("taxtron.in pages redirect to belvoid.com, its API and app paths do not", async () => {
  const head = async (url) => {
    const res = await fetch(url, { redirect: "manual" }).catch((e) => ({ status: 0, headers: new Map(), e }));
    return { status: res.status, loc: res.headers.get ? res.headers.get("location") || "" : "" };
  };
  const page = await head("https://taxtron.in/pricing?ref=x");
  const manifest = await head("https://taxtron.in/desktop/version.json");
  const auth = await head("https://taxtron.in/studio/auth/");
  const ok = [301, 308].includes(page.status) && page.loc.startsWith("https://belvoid.com/pricing") && manifest.status === 200 && auth.status === 200;
  return { ok, detail: `/pricing ${page.status} -> ${page.loc || "-"}, version.json ${manifest.status}, studio/auth ${auth.status}` };
});

// 6. Optional: one real AI Auto-Cut, like the desktop app sends it (Essential tier, no sign-in)
if (RUN_AI) {
  await check("AI Auto-Cut returns a usable edit plan", async () => {
    const clipId = "health_check_clip";
    const payload = {
      clipsManifest: [{ clipId, fileName: "health-check.mp4", durationSec: 12, width: 1280, height: 720, audioOffsetSec: 0 }],
      prompt: "Health check: tight cuts, a hook zoom at the start, and short captions.",
      aspectRatio: "9:16",
      tier: "essential",
      runId: `health_${Date.now().toString(36)}`,
      audioBase64: null,
      audioDurationSec: 12
    };
    const r = await get(
      `${BASE}/api/auto-edit`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Taxtron-Tier": "essential", "X-Taxtron-Run-Id": payload.runId },
        body: JSON.stringify(payload)
      },
      140000
    );
    if (r.status !== 200) return { ok: false, detail: `HTTP ${r.status}: ${r.text.slice(0, 200)}` };
    const j = JSON.parse(r.text);
    const cuts = j.edl?.cuts || [];
    const sane = cuts.length > 0 && cuts.every((c) => c.clipId === clipId && c.endSec > c.startSec && c.endSec <= 12.05);
    const inr = j.costControl?.totalCostInr;
    return {
      ok: sane,
      detail: `${cuts.length} cuts, ${(j.edl?.captions || []).length} captions, model ${j.model}, ${(r.ms / 1000).toFixed(1)} s${inr != null ? `, cost Rs ${Number(inr).toFixed(2)}` : ""}`
    };
  });
}

const failed = results.filter((r) => !r.ok);
console.log(`\n${failed.length ? `${failed.length} of ${results.length} checks FAILED` : `All ${results.length} checks passed`} against ${BASE}`);

if (JSON_OUT) {
  const fs = await import("node:fs");
  fs.writeFileSync(JSON_OUT, JSON.stringify({ base: BASE, at: new Date().toISOString(), latest, results }, null, 2));
}
if (process.env.GITHUB_STEP_SUMMARY) {
  const fs = await import("node:fs");
  const rows = results.map((r) => `| ${r.ok ? "✅" : "❌"} | ${r.name} | ${r.detail.replace(/\|/g, "/")} |`).join("\n");
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Live site (${BASE})\n\n| | Check | Detail |\n|---|---|---|\n${rows}\n\n`);
}
process.exit(failed.length ? 1 : 0);
