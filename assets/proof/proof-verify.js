/* Belvoid Proof verified-link page (/proof/v/#<id>.<token>).
   The token lives in the # part, so it never reaches server logs or other sites as a referrer.
   The page re-checks Belvoid's ed25519 signature in the viewer's browser (WebCrypto), and can
   re-compute the SHA-256 of the stored video or of any copy the viewer has. */
import * as core from "./proof-core.js";
import { buildProofPdf } from "./proof-pdf.js";

const $ = (s) => document.querySelector(s);
const root = document.documentElement;
let view = null;
let link = null;

function verdict(kind, title, text) {
  const el = $("#verdict");
  el.className = `verdict ${kind === "ok" ? "ok" : kind === "loading" ? "" : "bad"}`;
  $("#verdictMark").textContent = kind === "ok" ? "✓" : kind === "loading" ? "…" : "!";
  $("#verdictTitle").textContent = title;
  $("#verdictText").textContent = text;
  root.dataset.verdict = kind;
}

/** true / false, or null when this browser has no Ed25519 in WebCrypto. */
async function browserVerify(payload, signature, publicKey) {
  try {
    if (!crypto?.subtle) return null;
    const key = await crypto.subtle.importKey("raw", core.fromBase64Url(publicKey), { name: "Ed25519" }, false, ["verify"]);
    return await crypto.subtle.verify({ name: "Ed25519" }, key, core.fromBase64Url(signature), core.utf8(core.canonicalJson(payload)));
  } catch (err) {
    if (err && (err.name === "NotSupportedError" || /Unrecognized|not supported|Algorithm/i.test(String(err.message)))) return null;
    return false;
  }
}

function fact(label, value, small) {
  const div = document.createElement("div");
  div.innerHTML = "<dt></dt><dd></dd>";
  div.firstChild.textContent = label;
  const dd = div.lastChild;
  if (value instanceof Node) dd.appendChild(value);
  else dd.textContent = value;
  if (small) {
    const s = document.createElement("small");
    s.textContent = small;
    dd.appendChild(s);
  }
  $("#vFacts").appendChild(div);
}

function renderFacts(p) {
  $("#vFacts").innerHTML = "";
  fact("Recorded between", core.formatWhen(p.sessionStartedAt), `and ${core.formatWhen(p.sealedAt)}, by Belvoid's server clock`);
  fact("Code in the picture", p.code, p.stamp === "burned-in" ? "Drawn into every frame with the server-synced clock. Check you can see it." : "Shown on screen while recording (this browser could not draw it into the video).");
  fact("Length", core.formatClock(p.durationSec), `${p.durationSec} seconds, as reported by the device`);
  fact("File", `${core.formatBytes(p.bytes)}, ${p.mime}`, `${p.bytes.toLocaleString("en-IN")} bytes, recorded live in the browser camera`);
  fact("Device", p.device || "Unknown");
  const dev = p.location?.device;
  if (dev) {
    const a = document.createElement("a");
    a.href = `https://www.openstreetmap.org/?mlat=${dev.lat}&mlon=${dev.lng}#map=17/${dev.lat}/${dev.lng}`;
    a.rel = "noopener noreferrer";
    a.target = "_blank";
    a.textContent = `${dev.lat}, ${dev.lng}`;
    fact("Phone location", a, `${dev.accuracyM != null ? `Within about ${dev.accuracyM} m. ` : ""}Reported by the phone, not checked.`);
  } else fact("Phone location", "Not shared");
  const net = p.location?.network;
  fact("Connection area", net ? [net.city, net.region, net.country].filter(Boolean).join(", ") : "Unknown", net ? "From the internet address, approximate" : "");
  const fp = document.createElement("span");
  fp.className = "mono";
  fp.textContent = p.sha256;
  fact("Fingerprint (SHA-256)", fp);
  const idEl = document.createElement("span");
  idEl.className = "mono";
  idEl.textContent = p.id;
  fact("Proof ID", idEl);
  if (view.expiresAt) fact("Video kept until", new Date(view.expiresAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }));
}

function renderChecklist(p) {
  const list = Array.isArray(p.checklist) ? p.checklist : [];
  $("#vChecklistBox").hidden = list.length === 0;
  const ul = $("#vChecklist");
  ul.innerHTML = "";
  for (const c of list) {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.innerHTML = `<span class="at"></span><span></span>`;
    b.firstChild.textContent = core.formatClock(c.atSec);
    b.lastChild.textContent = c.label;
    b.addEventListener("click", () => {
      const v = $("#vVideo");
      v.currentTime = Math.max(0, c.atSec - 1);
      v.play().catch(() => {});
    });
    li.appendChild(b);
    ul.appendChild(li);
  }
}

function fileResult(sha, label) {
  const el = $("#checkResult");
  const match = sha === view.payload.sha256;
  el.className = `check-result ${match ? "ok" : "bad"}`;
  el.textContent = match
    ? `${label} matches the sealed fingerprint exactly. It is the same video, unchanged.`
    : `${label} does NOT match the sealed fingerprint. It is not the sealed video, or it was changed (even re-saving or trimming changes it).`;
  root.dataset.fileCheck = match ? "match" : "mismatch";
}

async function checkStored() {
  const btn = $("#checkStoredBtn");
  const el = $("#checkResult");
  if (!view.videoUrl) {
    el.textContent = "The stored video is not available right now.";
    return;
  }
  btn.disabled = true;
  el.className = "check-result";
  el.textContent = `Downloading ${core.formatBytes(view.payload.bytes)} and checking...`;
  try {
    const res = await fetch(view.videoUrl);
    if (!res.ok) throw new Error(String(res.status));
    const { sha256 } = await core.sha256OfResponse(res, (f, got) => {
      el.textContent = `Checking... ${Math.round((f || got / view.payload.bytes) * 100)}%`;
    });
    fileResult(sha256, "The stored video");
  } catch {
    el.className = "check-result";
    el.textContent = "Your browser could not read the stored file directly. Use Download original video, then drop the file in the box below to check it.";
  } finally {
    btn.disabled = false;
  }
}

async function checkFile(file) {
  if (!file) return;
  const el = $("#checkResult");
  el.className = "check-result";
  el.textContent = `Checking ${file.name}...`;
  const sha = await core.sha256OfBlob(file, (f) => (el.textContent = `Checking ${file.name}... ${Math.round(f * 100)}%`));
  fileResult(sha, `"${file.name}"`);
}

async function init() {
  link = core.parseLinkFragment(location.hash);
  if (!link) {
    verdict("bad", "This link is not complete", "Ask the person who sent it to copy the whole link again.");
    return;
  }
  let res;
  try {
    res = await fetch(`/api/proof?action=view&id=${encodeURIComponent(link.id)}&k=${encodeURIComponent(link.token)}`, { cache: "no-store" });
    view = await res.json().catch(() => ({}));
  } catch {
    verdict("bad", "Could not reach Belvoid", "Check your connection and reload the page.");
    return;
  }
  if (!res.ok || !view.ok) {
    const code = view.code || "";
    if (code === "LINK_OFF") verdict("off", "The owner turned this link off", "They can make a new link and send it to you again.");
    else if (code === "EXPIRED") verdict("off", "This proof has expired", "Free proofs are kept for 30 days, and this video has been deleted.");
    else verdict("bad", "This proof link is not valid", "It may be mistyped, or the owner deleted the video.");
    return;
  }
  const p = view.payload;
  $("#proofBody").hidden = false;
  $("#vScenario").textContent = p.scenario?.name || "Recording";
  $("#vTitle").textContent = p.title || p.scenario?.name || "Verified recording";
  document.title = `${p.title || p.scenario?.name || "Verified recording"} · Belvoid Proof`;
  if (view.videoUrl) $("#vVideo").src = view.videoUrl;
  if (view.poster) $("#vVideo").poster = view.poster;
  if (view.downloadUrl) $("#dlBtn").href = view.downloadUrl;
  else $("#dlBtn").hidden = true;
  renderFacts(p);
  renderChecklist(p);
  for (const [id, items] of [["#provesList", core.HONEST_CLAIM.proves], ["#notList", core.HONEST_CLAIM.doesNot]]) {
    for (const t of items) {
      const li = document.createElement("li");
      li.textContent = t;
      $(id).appendChild(li);
    }
  }
  $("#vRaw").textContent = core.canonicalJson(p);
  $("#vSig").textContent = view.signature;
  $("#vPubKey").textContent = view.publicKey || "unknown";
  $("#vKeyId").textContent = p.keyId;

  const sealed = core.formatWhen(p.sealedAt);
  if (p.id !== link.id) {
    verdict("bad", "This proof does not belong to this link", "Do not rely on this recording.");
  } else if (!view.publicKey) {
    verdict("bad", "Signed with a key Belvoid does not list", "Do not rely on this recording until Belvoid confirms the key.");
  } else {
    const ok = await browserVerify(p, view.signature, view.publicKey);
    if (ok === true) {
      verdict("ok", `Sealed by Belvoid on ${sealed.split(" (")[0]}`, `Belvoid's signature checks out in your browser. The video's fingerprint was locked in at that moment, and it was recorded after ${core.formatWhen(p.sessionStartedAt).split(" (")[0]}. Any change to the video would break the fingerprint.`);
    } else if (ok === null && view.serverCheck) {
      verdict("ok", `Sealed by Belvoid on ${sealed.split(" (")[0]}`, "Belvoid's server checked the signature (this browser cannot check ed25519 signatures itself). The video's fingerprint was locked in at that moment.");
    } else {
      verdict("bad", "The signature does not match", "The details on this page are not what Belvoid signed. Do not rely on this recording.");
    }
  }

  $("#checkStoredBtn").addEventListener("click", checkStored);
  $("#fileInput").addEventListener("change", (e) => checkFile(e.target.files[0]));
  const dz = $("#dropZone");
  dz.addEventListener("dragover", (e) => {
    e.preventDefault();
    dz.classList.add("over");
  });
  dz.addEventListener("dragleave", () => dz.classList.remove("over"));
  dz.addEventListener("drop", (e) => {
    e.preventDefault();
    dz.classList.remove("over");
    checkFile(e.dataTransfer.files[0]);
  });
  $("#pdfBtn").addEventListener("click", () => {
    const bytes = buildProofPdf({ payload: p, signature: view.signature, publicKey: view.publicKey, link: `https://belvoid.com/proof/v/#${core.linkFragment(link.id, link.token)}`, posterDataUrl: view.poster, timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone });
    const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `belvoid-proof-${p.id}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  });
  $("#reportBtn").addEventListener("click", () => ($("#reportForm").hidden = false));
  $("#reportForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const r = await fetch("/api/proof", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "report", id: link.id, k: link.token, reason: $("#reportText").value }) }).catch(() => null);
    $("#reportForm").innerHTML = `<p class="small" style="color:var(--muted)">${r && r.ok ? "Thank you. Belvoid will look at it." : "That did not send. Please email bliss@belvoid.com."}</p>`;
  });
}

window.addEventListener("hashchange", () => location.reload());
init().finally(() => (root.dataset.proofReady = "1"));
