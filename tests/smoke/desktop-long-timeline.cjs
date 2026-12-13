#!/usr/bin/env node
// Belvoid Studio (desktop UI in a browser) — long timeline speed and memory robot.
// A 600-clip project with 200 graphics, 1,200 captions and a 20,000-word transcript: each edit,
// Undo and scroll must stay quick, only the visible part of the timeline is built, Undo steps share
// the transcript instead of copying it, and scrolling to the end shows the last clips.
//
//   bash tests/smoke/make-media.sh && node tests/smoke/desktop-long-timeline.cjs
const path = require("path");
const { chromium } = require("playwright");
const { serveRepo } = require("./lib/serve-repo.cjs");

const MEDIA = process.env.SMOKE_MEDIA || path.join(__dirname, ".media");
const SLOW = Number(process.env.PERF_SLACK || 1); // CI machines are slower: PERF_SLACK=2
const results = [];
const ok = (name, pass, detail = "") => {
  results.push({ name, ok: Boolean(pass) });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

(async () => {
  const browser = await chromium.launch({ args: ["--enable-precise-memory-info", "--js-flags=--expose-gc"] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await serveRepo(ctx, { apiStub: (r) => r.fulfill({ status: 503, contentType: "application/json", body: "{}" }) });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/desktop/index.html");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__?.store, null, { timeout: 30000 });
  await page.evaluate(() => {
    document.querySelector(".bv-welcome-backdrop, .bv-welcome")?.remove();
    document.body.classList.remove("bv-welcome-open");
    document.querySelectorAll(".bv-modal-backdrop").forEach((m) => m.remove());
    window.__TAXTRON_DESKTOP__.applyUiMode?.("pro");
  });
  const [ch] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await ch.setFiles([path.join(MEDIA, "talk.mp4")]);
  await page.waitForFunction(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const m = [...d.state.mediaPool.values()][0];
    return d.store.edl.videoClips.length > 0 && m && m.durationSec > 11;
  }, null, { timeout: 20000 });

  const r = await page.evaluate(async () => {
    const N = 600;
    const d = window.__TAXTRON_DESKTOP__;
    const s = d.store;
    const base = s.edl.videoClips[0];
    const frame = () => new Promise((res) => requestAnimationFrame(() => res()));
    const mem = () => (performance.memory?.usedJSHeapSize || 0) / 1e6;
    const t0 = performance.now();
    s.commit((e) => {
      e.videoClips = [];
      for (let i = 0; i < N; i++) e.videoClips.push({ ...base, id: `c${i}`, track: i % 5 === 0 ? "V2" : "V1", startSec: i % 10, endSec: (i % 10) + 1.5, timelineStartSec: i * 1.2 });
      e.motionGraphics = [];
      for (let i = 0; i < N / 3; i++) e.motionGraphics.push({ id: `mg${i}`, type: "callout", text: `T${i}`, startSec: i * 3, endSec: i * 3 + 2, position: "top" });
      e.captions = [];
      for (let i = 0; i < N * 2; i++) e.captions.push({ id: `cap${i}`, text: `word word ${i}`, startSec: i * 0.5, endSec: i * 0.5 + 0.5, words: [{ t: "word", s: i * 0.5, e: i * 0.5 + 0.2 }] });
      const words = [];
      for (let i = 0; i < 20000; i++) words.push({ t: `w${i}`, s: i * 0.3, e: i * 0.3 + 0.25 });
      e.transcripts = { ...(e.transcripts || {}), [base.mediaId]: { words } };
    }, { reason: "long-load" });
    await frame();
    const load = performance.now() - t0;
    if (window.gc) window.gc();
    const heap0 = mem();
    const edits = [];
    for (let k = 0; k < 30; k++) {
      const t = performance.now();
      s.commit((e) => { e.videoClips[k].speed = 1.1; }, { reason: "long-edit" });
      await frame();
      edits.push(performance.now() - t);
    }
    if (window.gc) window.gc();
    const heap1 = mem();
    const tu = performance.now();
    for (let k = 0; k < 10; k++) s.undo();
    await frame();
    const undo10 = performance.now() - tu;
    edits.sort((a, b) => a - b);
    const sharedTranscript = s.undoStack.length > 1 && s.undoStack[s.undoStack.length - 1].transcripts?.[base.mediaId] === s.edl.transcripts?.[base.mediaId];
    return {
      load: Math.round(load), editMedian: Math.round(edits[15]), undo10: Math.round(undo10),
      heapGrowth: Math.round(heap1 - heap0), hasHeap: Boolean(performance.memory),
      built: document.querySelectorAll("#timelineTracksContainer .timeline-clip").length,
      lastBuilt: Boolean(document.querySelector('.timeline-clip[data-item-id="c599"]')),
      sharedTranscript, total: s.edl.videoClips.length
    };
  });
  ok("600-clip project loads", r.total === 600 && r.load < 1500 * SLOW, `${r.load} ms`);
  ok("an edit on a long timeline is quick", r.editMedian < 250 * SLOW, `median ${r.editMedian} ms`);
  ok("10 Undos are quick", r.undo10 < 1200 * SLOW, `${r.undo10} ms`);
  ok("only the visible part of the timeline is built", r.built > 20 && r.built < 900 && !r.lastBuilt, `${r.built} of 2,400 items`);
  ok("Undo steps share the transcript", r.sharedTranscript);
  ok("memory stays flat over 30 edits", !r.hasHeap || r.heapGrowth < 60, r.hasHeap ? `+${r.heapGrowth} MB` : "no heap info");

  // Scroll to the end: the last clips get built.
  await page.evaluate(() => { const sc = document.getElementById("timelineScroll"); sc.scrollLeft = sc.scrollWidth; });
  await page.waitForFunction(() => document.querySelector('.timeline-clip[data-item-id="c599"]'), null, { timeout: 5000 }).catch(() => {});
  const end = await page.evaluate(() => ({ last: Boolean(document.querySelector('.timeline-clip[data-item-id="c599"]')), first: Boolean(document.querySelector('.timeline-clip[data-item-id="c1"]')) }));
  ok("scrolling to the end builds the last clips", end.last && !end.first);

  // The selected clip stays on the timeline even when far away.
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.state.selectedItemId = "c3";
    d.store.commit((e) => { e.videoClips[3].speed = 1.3; }, { reason: "long-edit" });
  });
  await page.waitForTimeout(100);
  ok("the selected clip is always on the timeline", await page.evaluate(() => Boolean(document.querySelector('.timeline-clip.selected[data-item-id="c3"]'))));

  // Scroll back: filmstrips get drawn for clips in view.
  await page.evaluate(() => { document.getElementById("timelineScroll").scrollLeft = 0; });
  await page.waitForFunction(() => document.querySelector('.timeline-clip[data-item-id="c1"]'), null, { timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(600);
  const strips = await page.evaluate(() => document.querySelectorAll("#timelineTracksContainer canvas.bv-filmstrip").length);
  ok("filmstrips drawn only near the view", strips > 0 && strips < 400, `${strips}`);

  // Profile a few edits: no layout per clip any more.
  const cdp = await ctx.newCDPSession(page);
  await cdp.send("Profiler.enable");
  await cdp.send("Profiler.start");
  await page.evaluate(async () => {
    const s = window.__TAXTRON_DESKTOP__.store;
    for (let k = 0; k < 10; k++) {
      s.commit((e) => { e.videoClips[k].speed = 1.2; }, { reason: "long-edit2" });
      await new Promise((r) => requestAnimationFrame(r));
    }
  });
  const { profile } = await cdp.send("Profiler.stop");
  const byId = new Map(profile.nodes.map((n) => [n.id, n]));
  let bcr = 0;
  profile.samples.forEach((id, i) => { if (byId.get(id)?.callFrame.functionName === "getBoundingClientRect") bcr += profile.timeDeltas[i] || 0; });
  ok("no layout storm while editing", bcr / 1000 < 200 * SLOW, `getBoundingClientRect ${Math.round(bcr / 1000)} ms over 10 edits`);

  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((x) => !x.ok).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
