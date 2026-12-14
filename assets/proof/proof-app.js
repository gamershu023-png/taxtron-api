/* Belvoid Proof recorder (/proof).
   Live camera only: getUserMedia -> canvas (Belvoid code + server-synced clock drawn into every frame)
   -> MediaRecorder. The browser takes the SHA-256 fingerprint, keeps the recording in IndexedDB until
   it is sealed, uploads it to private storage, and the server re-hashes and signs it. */
import * as core from "./proof-core.js";
import { buildProofPdf } from "./proof-pdf.js";
import { onUser, signIn, signOut, idToken } from "./proof-auth.js";

const API = "/api/proof";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

const state = {
  user: null,
  config: null,
  scenario: null,
  facing: "environment",
  stream: null,
  composed: null,
  drawing: false,
  raf: 0,
  recorder: null,
  chunks: [],
  bytes: 0,
  recStart: 0,
  timer: 0,
  session: null,
  clockOffset: 0,
  ticks: new Map(),
  geo: null,
  stamp: "none",
  mime: "",
  blob: null,
  durationSec: 0,
  sha256: "",
  poster: null,
  sealed: null,
  wakeLock: null,
  formShownAt: Date.now(),
  turnstileToken: "",
  turnstileId: null
};
window.__proofState = state; // read by the robot test

/* ---------------------------------------------------------------- small helpers */
function show(step) {
  for (const el of $$(".proof-step")) el.hidden = el.id !== step;
  document.documentElement.dataset.proofStep = step;
}

function msg(text, kind = "") {
  const el = $("#proofMsg");
  if (!text) {
    el.hidden = true;
    return;
  }
  el.textContent = text;
  el.className = `proof-msg${kind ? ` is-${kind}` : ""}`;
  el.hidden = false;
}

async function api(action, body = null, { method = "POST", query = {} } = {}) {
  const headers = { "Content-Type": "application/json" };
  const tok = state.user ? await idToken().catch(() => "") : "";
  if (tok) headers.Authorization = `Bearer ${tok}`;
  const qs = new URLSearchParams({ action, ...query }).toString();
  const res = await fetch(`${API}?${qs}`, method === "GET" ? { headers } : { method, headers, body: JSON.stringify({ action, ...(body || {}) }) });
  let data = {};
  try {
    data = await res.json();
  } catch {
    /* empty body */
  }
  if (!res.ok || data.ok === false) {
    const err = new Error(data.error || `Request failed (${res.status}).`);
    err.status = res.status;
    err.code = data.code;
    throw err;
  }
  return data;
}

function download(bytes, name, type) {
  const url = URL.createObjectURL(new Blob([bytes], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

async function copyText(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  if (btn) {
    const old = btn.textContent;
    btn.textContent = "Copied";
    setTimeout(() => (btn.textContent = old), 1600);
  }
}

/* ---------------------------------------------------------------- IndexedDB: keep the recording until sealed */
function idb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("no indexedDB"));
    const req = indexedDB.open("belvoid-proof", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("pending", { keyPath: "id" });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function idbDo(mode, fn) {
  const db = await idb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("pending", mode);
    const r = fn(tx.objectStore("pending"));
    tx.oncomplete = () => resolve(r && "result" in r ? r.result : undefined);
    tx.onerror = () => reject(tx.error);
  });
}
const savePending = (rec) => idbDo("readwrite", (s) => s.put(rec)).catch(() => {});
const dropPending = (id) => idbDo("readwrite", (s) => s.delete(id)).catch(() => {});
const listPending = () => idbDo("readonly", (s) => s.getAll()).catch(() => []);

/* ---------------------------------------------------------------- setup step */
function renderScenarios() {
  const grid = $("#scenarioGrid");
  grid.innerHTML = "";
  for (const s of core.SCENARIOS) {
    const label = document.createElement("label");
    label.className = "scenario-card";
    label.innerHTML = `<input type="radio" name="scenario" value="${s.id}" /><strong></strong><span></span>`;
    label.querySelector("strong").textContent = s.name;
    label.querySelector("span").textContent = s.short;
    grid.appendChild(label);
  }
  grid.addEventListener("change", (e) => {
    state.scenario = core.scenarioById(e.target.value);
  });
  const pre = new URLSearchParams(location.search).get("for");
  if (pre && core.scenarioById(pre)) {
    const input = grid.querySelector(`input[value="${pre}"]`);
    input.checked = true;
    state.scenario = core.scenarioById(pre);
  }
}

function renderQuota(q) {
  const el = $("#quotaLine");
  if (!q) return;
  el.innerHTML = q.unlimited ? "<strong>Unlimited</strong> proofs on this account" : `<strong>${q.left}</strong> of ${q.limit} free proofs left this month`;
}

function renderUser() {
  const u = state.user;
  $("#signedOut").hidden = Boolean(u);
  $("#signedIn").hidden = !u;
  if (u) $("#whoName").textContent = u.displayName || u.email || "your account";
  $("#openCamBtn").textContent = u ? "Open the camera" : "Sign in with Google and open the camera";
}

async function loadTurnstile() {
  const key = state.config?.turnstileSiteKey;
  if (!key) return;
  await new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = resolve;
    s.onerror = resolve;
    document.head.appendChild(s);
  });
  if (!window.turnstile) return;
  state.turnstileId = window.turnstile.render("#turnstileSlot", {
    sitekey: key,
    theme: "dark",
    callback: (t) => (state.turnstileToken = t),
    "expired-callback": () => (state.turnstileToken = "")
  });
}

/* ---------------------------------------------------------------- camera */
function browserCanRecord() {
  return Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
}

async function getCamera(facing) {
  const video = { facingMode: { ideal: facing }, width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30, max: 30 } };
  try {
    return await navigator.mediaDevices.getUserMedia({ video, audio: { echoCancellation: true, noiseSuppression: true } });
  } catch (err) {
    if (err && (err.name === "NotFoundError" || err.name === "NotReadableError" || err.name === "OverconstrainedError")) {
      // no microphone (or it is busy): record without sound rather than not at all
      return navigator.mediaDevices.getUserMedia({ video, audio: false });
    }
    throw err;
  }
}

function stopStream() {
  if (state.stream) for (const t of state.stream.getTracks()) t.stop();
  state.stream = null;
  state.drawing = false;
  cancelAnimationFrame(state.raf);
}

function serverNow() {
  return Date.now() + state.clockOffset;
}

const stampFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZoneName: "short" });

function drawFrame() {
  if (!state.drawing) return;
  const v = $("#camRaw");
  const c = $("#camCanvas");
  const ctx = c.getContext("2d");
  if (v.videoWidth) {
    const scale = Math.min(1, 1280 / Math.max(v.videoWidth, v.videoHeight));
    const w = Math.round((v.videoWidth * scale) / 2) * 2;
    const h = Math.round((v.videoHeight * scale) / 2) * 2;
    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h;
      $("#camStage").classList.toggle("portrait", h > w);
    }
    ctx.drawImage(v, 0, 0, w, h);
    const band = Math.max(26, Math.round(h * 0.055));
    ctx.fillStyle = "rgba(12, 11, 10, 0.78)";
    ctx.fillRect(0, h - band, w, band);
    ctx.fillStyle = "#d6aa5c";
    ctx.fillRect(0, h - band, w, Math.max(1, Math.round(band * 0.05)));
    const fs = Math.round(band * 0.46);
    ctx.font = `600 ${fs}px ui-monospace, "Geist Mono", Menlo, Consolas, monospace`;
    ctx.textBaseline = "middle";
    const y = h - band / 2;
    const left = state.session ? `BELVOID PROOF  ${state.session.code}` : "BELVOID PROOF  press record for your code";
    ctx.fillStyle = "#f3ecdf";
    ctx.fillText(left, Math.round(band * 0.4), y);
    if (state.session) {
      const right = stampFmt.format(new Date(serverNow())).replace(/ at /, " ");
      const tw = ctx.measureText(right).width;
      ctx.fillStyle = "#d6aa5c";
      if (tw + ctx.measureText(left).width + band < w) ctx.fillText(right, w - tw - Math.round(band * 0.4), y);
      else ctx.fillText(right, Math.round(band * 0.4), h - band - fs);
    }
  }
  state.raf = requestAnimationFrame(drawFrame);
}

async function openCamera() {
  msg("");
  if (!state.scenario) {
    msg("Pick what you are recording first.", "error");
    $("#scenarioGrid").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  if (!state.config?.enabled) {
    msg(state.config?.paused ? "New recordings are paused for a short while. Please try again later." : "Belvoid Proof is being set up. Please try again soon.", "error");
    return;
  }
  if (!browserCanRecord()) {
    msg("This browser cannot record video. On iPhone, use Safari on iOS 14.5 or newer. On Android, use Chrome.", "error");
    return;
  }
  if (!state.user) {
    try {
      await signIn();
    } catch (err) {
      if (err?.code !== "auth/popup-closed-by-user") msg("Sign-in did not finish. Please try again.", "error");
      return;
    }
    if (!state.user) return;
  }
  if ($("#wantGeo").checked) requestGeo();
  try {
    state.stream = await getCamera(state.facing);
  } catch (err) {
    const denied = err && (err.name === "NotAllowedError" || err.name === "SecurityError");
    msg(denied ? "Belvoid needs your camera to record. Allow camera access in your browser's site settings, then try again." : "The camera could not start. Close other apps using it and try again.", "error");
    return;
  }
  const v = $("#camRaw");
  v.srcObject = state.stream;
  v.muted = true;
  v.setAttribute("playsinline", "");
  await v.play().catch(() => {});
  state.drawing = true;
  drawFrame();
  renderChecklist();
  $("#recBtn").disabled = false;
  $("#recBtn").classList.remove("is-rec");
  $("#recBtn").setAttribute("aria-label", "Start recording");
  $("#hudTime").textContent = `0:00 / ${core.formatClock(core.MAX_SECONDS)}`;
  $("#hudState").textContent = "Ready";
  $("#hudState").classList.remove("rec");
  $("#codeBox").innerHTML = "Your Belvoid code appears when you press record.";
  $("#flipBtn").disabled = false;
  show("stepCamera");
  $("#camStage").scrollIntoView({ behavior: "smooth", block: "start" });
}

function requestGeo() {
  state.geo = null;
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(
    (pos) => (state.geo = { lat: pos.coords.latitude, lng: pos.coords.longitude, accuracyM: pos.coords.accuracy }),
    () => (state.geo = null),
    { enableHighAccuracy: true, timeout: 20000, maximumAge: 60000 }
  );
}

async function flipCamera() {
  if (state.recorder) return;
  state.facing = state.facing === "environment" ? "user" : "environment";
  stopStream();
  try {
    state.stream = await getCamera(state.facing);
    $("#camRaw").srcObject = state.stream;
    await $("#camRaw").play().catch(() => {});
    state.drawing = true;
    drawFrame();
  } catch {
    msg("Could not switch the camera.", "error");
  }
}

function renderChecklist() {
  const list = $("#checkList");
  list.innerHTML = "";
  state.ticks = new Map();
  for (const item of state.scenario.items) {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.item = item.id;
    b.disabled = true;
    b.innerHTML = `<span></span><span class="at"></span>`;
    b.firstChild.textContent = item.label;
    b.addEventListener("click", () => {
      if (!state.recorder) return;
      if (state.ticks.has(item.id)) {
        state.ticks.delete(item.id);
        b.classList.remove("done");
        b.lastChild.textContent = "";
      } else {
        const at = (performance.now() - state.recStart) / 1000;
        state.ticks.set(item.id, at);
        b.classList.add("done");
        b.lastChild.textContent = core.formatClock(at);
      }
    });
    li.appendChild(b);
    list.appendChild(li);
  }
  $("#checkTitle").textContent = state.scenario.name;
}

function composedStream() {
  const c = $("#camCanvas");
  if (typeof c.captureStream !== "function") return null;
  try {
    const out = c.captureStream(30);
    for (const t of state.stream.getAudioTracks()) out.addTrack(t);
    return out.getVideoTracks().length ? out : null;
  } catch {
    return null;
  }
}

function makeRecorder(stream, mime) {
  const opts = { videoBitsPerSecond: core.VIDEO_BITS_PER_SECOND, audioBitsPerSecond: 96000 };
  if (mime) opts.mimeType = mime;
  try {
    return new MediaRecorder(stream, opts);
  } catch {
    try {
      return new MediaRecorder(stream);
    } catch {
      return null;
    }
  }
}

async function startRecording() {
  const btn = $("#recBtn");
  btn.disabled = true;
  $("#flipBtn").disabled = true;
  msg("");
  const mime = core.pickMimeType((t) => MediaRecorder.isTypeSupported(t));
  let session;
  try {
    const t0 = Date.now();
    session = await api("start", {
      scenario: state.scenario.id,
      title: $("#proofTitle").value,
      mime,
      _ts: state.formShownAt,
      website: $("#hpField").value,
      turnstileToken: state.turnstileToken
    });
    const t1 = Date.now();
    state.clockOffset = session.serverNow - (t0 + t1) / 2;
  } catch (err) {
    btn.disabled = false;
    $("#flipBtn").disabled = false;
    msg(err.message, "error");
    if (err.code === "PROOF_LIMIT") renderQuota({ left: 0, limit: state.config.freePerMonth });
    return;
  } finally {
    if (state.turnstileId != null && window.turnstile) {
      window.turnstile.reset(state.turnstileId);
      state.turnstileToken = "";
    }
  }
  state.session = session;
  renderQuota(session.quota);
  $("#codeBox").innerHTML = `Belvoid code <b></b> is drawn into the video with the server clock.`;
  $("#codeBox b").textContent = session.code;

  let stream = composedStream();
  state.stamp = stream ? "burned-in" : "none";
  let rec = stream ? makeRecorder(stream, mime) : null;
  if (!rec) {
    // Fallback for browsers that cannot record a canvas: the plain camera, with the code shown on screen.
    state.stamp = "none";
    stream = state.stream;
    rec = makeRecorder(stream, mime);
    $("#camRaw").classList.add("show");
    $("#codeBox").innerHTML = `Say this code out loud at the start: <b></b>`;
    $("#codeBox b").textContent = session.code;
  }
  if (!rec) {
    msg("This browser could not start recording. Try Chrome on Android or Safari on iPhone.", "error");
    btn.disabled = false;
    return;
  }
  state.recorder = rec;
  state.mime = rec.mimeType || mime || "video/webm";
  state.chunks = [];
  state.bytes = 0;
  state.poster = null;
  rec.ondataavailable = (e) => {
    if (e.data && e.data.size) {
      state.chunks.push(e.data);
      state.bytes += e.data.size;
      if (state.bytes > core.MAX_BYTES * 0.97) stopRecording("The recording reached 300 MB, so it stopped.");
    }
  };
  rec.onstop = finishRecording;
  rec.start(1000);
  state.recStart = performance.now();
  btn.classList.add("is-rec");
  btn.setAttribute("aria-label", "Stop recording");
  btn.disabled = false;
  $("#hudState").textContent = "Recording";
  $("#hudState").classList.add("rec");
  for (const b of $$("#checkList button")) b.disabled = false;
  state.timer = setInterval(tick, 250);
  setTimeout(capturePoster, 1200);
  try {
    state.wakeLock = await navigator.wakeLock?.request("screen");
  } catch {
    /* not supported */
  }
}

function tick() {
  const sec = (performance.now() - state.recStart) / 1000;
  $("#hudTime").textContent = `${core.formatClock(sec)} / ${core.formatClock(core.MAX_SECONDS)}`;
  if (sec >= core.MAX_SECONDS) stopRecording("Recordings can be up to 5 minutes, so it stopped at 5:00.");
}

function capturePoster() {
  try {
    const src = state.stamp === "burned-in" ? $("#camCanvas") : $("#camRaw");
    const sw = src.width || src.videoWidth;
    const sh = src.height || src.videoHeight;
    if (!sw || !sh) return;
    const w = 480;
    const h = Math.round((w * sh) / sw);
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    c.getContext("2d").drawImage(src, 0, 0, w, h);
    for (const q of [0.72, 0.55, 0.4]) {
      const url = c.toDataURL("image/jpeg", q);
      if (url.length < 150000) {
        state.poster = url;
        return;
      }
    }
  } catch {
    /* poster is optional */
  }
}

function stopRecording(note) {
  if (!state.recorder || state.recorder.state === "inactive") return;
  state.durationSec = Math.round(((performance.now() - state.recStart) / 1000) * 10) / 10;
  clearInterval(state.timer);
  state.recorder.stop();
  if (note) msg(note);
}

async function finishRecording() {
  state.wakeLock?.release?.().catch(() => {});
  state.wakeLock = null;
  const type = core.baseMime(state.mime) || "video/webm";
  state.blob = new Blob(state.chunks, { type });
  state.chunks = [];
  state.recorder = null;
  stopStream();
  $("#camRaw").classList.remove("show");
  if (!state.poster) state.poster = null;
  const v = $("#reviewVideo");
  v.src = URL.createObjectURL(state.blob);
  $("#reviewFacts").innerHTML = "";
  const facts = [
    ["Length", core.formatClock(state.durationSec)],
    ["Size", core.formatBytes(state.blob.size)],
    ["Code", state.session.code],
    ["Ticked", `${state.ticks.size} of ${state.scenario.items.length}`]
  ];
  for (const [k, val] of facts) {
    const s = document.createElement("span");
    s.innerHTML = `${k} <b></b>`;
    s.querySelector("b").textContent = val;
    $("#reviewFacts").appendChild(s);
  }
  show("stepReview");
  $("#sealBtn").disabled = true;
  $("#sealBtn").textContent = "Taking fingerprint...";
  state.sha256 = await core.sha256OfBlob(state.blob);
  $("#sealBtn").disabled = false;
  $("#sealBtn").textContent = "Seal this recording";
  await savePending({ id: state.session.id, uid: state.user?.uid || "", blob: state.blob, meta: pendingMeta(), savedAt: Date.now() });
}

function pendingMeta() {
  return {
    sha256: state.sha256,
    size: state.blob.size,
    durationSec: state.durationSec,
    checklist: [...state.ticks].map(([id, atSec]) => ({ id, atSec })),
    geo: state.geo ? { device: state.geo } : {},
    stamp: state.stamp,
    poster: state.poster,
    mime: state.mime,
    scenario: state.scenario.id,
    code: state.session.code
  };
}

/* ---------------------------------------------------------------- upload + seal */
function putFile(target, blob, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(target.method || "PUT", target.url);
    for (const [k, v] of Object.entries(target.headers || {})) xhr.setRequestHeader(k, v);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total);
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`Upload failed (${xhr.status}).`)));
    xhr.onerror = () => reject(new Error("The connection dropped during upload."));
    xhr.ontimeout = () => reject(new Error("The upload timed out."));
    xhr.send(blob);
  });
}

function setProgress(stepKey, status, pct) {
  const li = $(`#sealSteps [data-k="${stepKey}"]`);
  if (!li) return;
  li.className = status;
  const p = li.querySelector(".pct");
  if (p) p.textContent = pct == null ? "" : `${Math.round(pct * 100)}%`;
  if (stepKey === "upload" && pct != null) $("#uploadBar").style.width = `${Math.round(pct * 100)}%`;
}

async function seal({ id, blob, meta, upload }) {
  show("stepSealing");
  msg("");
  for (const k of ["hash", "upload", "check", "sign"]) setProgress(k, "", null);
  setProgress("hash", "done", null);
  let target = upload;
  let lastErr = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      if (!target) target = (await api("upload", { id })).upload;
      setProgress("upload", "active", 0);
      await putFile(target, blob, (p) => setProgress("upload", "active", p));
      lastErr = null;
      break;
    } catch (err) {
      lastErr = err;
      target = null;
      if (err.code === "SESSION_EXPIRED" || err.code === "ALREADY_SEALED") break;
      await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
    }
  }
  if (lastErr) {
    show("stepReview");
    msg(`${lastErr.message} Your recording is saved on this device. Tap Seal again when you are back online.`, "error");
    return;
  }
  setProgress("upload", "done", 1);
  setProgress("check", "active", null);
  try {
    const res = await api("seal", { id, sha256: meta.sha256, size: meta.size, durationSec: meta.durationSec, checklist: meta.checklist, geo: meta.geo, stamp: meta.stamp, poster: meta.poster });
    setProgress("check", "done", null);
    setProgress("sign", "done", null);
    await dropPending(id);
    state.sealed = { ...res, poster: meta.poster };
    showDone();
    loadMine();
  } catch (err) {
    if (err.code === "HASH_MISMATCH" || err.code === "SIZE_MISMATCH") await dropPending(id);
    show("stepReview");
    msg(err.message, "error");
  }
}

function showDone() {
  const r = state.sealed;
  $("#doneLink").textContent = r.link;
  $("#openLinkBtn").href = r.link.replace("https://belvoid.com", "");
  $("#doneWhen").textContent = core.formatWhen(r.payload.sealedAt);
  $("#shareBtn").hidden = !navigator.share;
  show("stepDone");
  msg("");
}

function pdfFor(r) {
  const bytes = buildProofPdf({ payload: r.payload, signature: r.signature, publicKey: r.publicKey, link: r.link, posterDataUrl: r.poster, timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone });
  download(bytes, `belvoid-proof-${r.payload.id}.pdf`, "application/pdf");
}

/* ---------------------------------------------------------------- unfinished recordings on this device */
async function checkPending() {
  const card = $("#pendingCard");
  const recs = (await listPending()).filter((r) => !state.user || !r.uid || r.uid === state.user.uid);
  if (!recs.length) {
    card.hidden = true;
    return;
  }
  const r = recs.sort((a, b) => b.savedAt - a.savedAt)[0];
  card.hidden = false;
  $("#pendingText").textContent = `A ${core.formatClock(r.meta.durationSec)} recording from ${new Date(r.savedAt).toLocaleString()} is saved on this device but not sealed yet.`;
  $("#pendingSeal").onclick = () => {
    card.hidden = true;
    seal({ id: r.id, blob: r.blob, meta: r.meta, upload: null });
  };
  $("#pendingDrop").onclick = async () => {
    await dropPending(r.id);
    checkPending();
  };
}

/* ---------------------------------------------------------------- your proofs */
async function loadMine() {
  const box = $("#mineBox");
  if (!state.user) {
    box.hidden = true;
    return;
  }
  box.hidden = false;
  let data;
  try {
    data = await api("list");
  } catch (err) {
    $("#mineList").innerHTML = "";
    $("#mineEmpty").textContent = err.message;
    $("#mineEmpty").hidden = false;
    return;
  }
  renderQuota(data.quota);
  const ul = $("#mineList");
  ul.innerHTML = "";
  $("#mineEmpty").hidden = data.items.length > 0;
  $("#mineEmpty").textContent = "No sealed proofs yet. Your first one will show here.";
  for (const p of data.items) {
    const li = document.createElement("li");
    li.dataset.id = p.id;
    const sc = core.scenarioById(p.scenario);
    li.innerHTML = `<div><div class="mine-title"></div><div class="mine-meta"></div></div><div class="mine-actions"></div>`;
    li.querySelector(".mine-title").textContent = p.title || sc?.name || "Proof";
    li.querySelector(".mine-meta").textContent = `${core.formatWhen(p.sealedAt).split(" (")[0]} · ${core.formatClock(p.durationSec)} · ${p.linkOn ? "link on" : "link off"}${p.expiresAt ? ` · kept until ${new Date(p.expiresAt).toLocaleDateString()}` : ""}`;
    const acts = li.querySelector(".mine-actions");
    const btn = (label, fn, cls = "") => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `link-btn-sm ${cls}`;
      b.textContent = label;
      b.addEventListener("click", () => fn(b));
      acts.appendChild(b);
      return b;
    };
    if (p.linkOn) {
      btn("Copy link", (b) => copyText(p.link, b));
      const a = document.createElement("a");
      a.className = "link-btn-sm";
      a.href = `/proof/v/#${p.fragment}`;
      a.textContent = "Open";
      acts.appendChild(a);
      btn("Turn link off", async () => {
        await api("revoke", { id: p.id }).catch((e) => msg(e.message, "error"));
        loadMine();
      });
    } else {
      btn("New link", async () => {
        await api("relink", { id: p.id }).catch((e) => msg(e.message, "error"));
        loadMine();
      });
    }
    btn("Delete", async (b) => {
      if (b.dataset.armed !== "1") {
        b.dataset.armed = "1";
        b.textContent = "Tap again to delete for good";
        setTimeout(() => {
          b.dataset.armed = "";
          b.textContent = "Delete";
        }, 4000);
        return;
      }
      await api("delete", { id: p.id }).catch((e) => msg(e.message, "error"));
      loadMine();
    }, "danger");
    ul.appendChild(li);
  }
}

/* ---------------------------------------------------------------- wire up */
async function init() {
  renderScenarios();
  try {
    state.config = await api("config", null, { method: "GET" });
  } catch {
    state.config = { enabled: false };
  }
  if (!state.config.enabled) {
    $("#setupNote").textContent = state.config.paused ? "New recordings are paused for a short while. Existing proof links still work." : "Belvoid Proof is being switched on. You can look around; recording opens soon.";
    $("#setupNote").hidden = false;
  }
  if (state.config.freePerMonth != null) renderQuota({ left: state.config.freePerMonth, limit: state.config.freePerMonth });
  loadTurnstile();

  $("#signInBtn").addEventListener("click", () => signIn().catch(() => msg("Sign-in did not finish. Please try again.", "error")));
  $("#signOutBtn").addEventListener("click", () => signOut());
  $("#openCamBtn").addEventListener("click", openCamera);
  $("#flipBtn").addEventListener("click", flipCamera);
  $("#cancelCamBtn").addEventListener("click", () => {
    if (state.recorder) return;
    stopStream();
    show("stepSetup");
  });
  $("#recBtn").addEventListener("click", () => (state.recorder ? stopRecording() : startRecording()));
  $("#sealBtn").addEventListener("click", () => seal({ id: state.session.id, blob: state.blob, meta: pendingMeta(), upload: state.session.upload }));
  $("#againBtn").addEventListener("click", async () => {
    if (state.session) await dropPending(state.session.id);
    state.session = null;
    state.blob = null;
    openCamera();
  });
  $("#copyLinkBtn").addEventListener("click", (e) => copyText(state.sealed.link, e.currentTarget));
  $("#shareBtn").addEventListener("click", () => navigator.share({ title: "Belvoid Proof", text: "Verified recording", url: state.sealed.link }).catch(() => {}));
  $("#pdfBtn").addEventListener("click", () => pdfFor({ ...state.sealed }));
  $("#anotherBtn").addEventListener("click", () => {
    state.session = null;
    state.sealed = null;
    show("stepSetup");
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state.recorder) stopRecording("Recording stopped because the screen turned off or you left the page. You can seal what was recorded.");
  });
  window.addEventListener("beforeunload", (e) => {
    if (state.recorder) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  show("stepSetup");
  document.documentElement.dataset.proofReady = "1";
  try {
    await onUser((u) => {
      state.user = u;
      renderUser();
      loadMine();
      checkPending();
    });
  } catch {
    $("#signInBtn").disabled = true;
    msg("Sign-in could not load. Check your connection or content blocker, then reload.", "error");
  }
}

init();
