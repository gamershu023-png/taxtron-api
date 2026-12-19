// belvoid.com home page: the in-browser redaction playground and the Guard yantra legend.
// The playground runs the app's own detector (copied from belvoid-guard/src/engine by
// scripts/build-guard.mjs). Nothing typed here is sent anywhere: this page makes no network
// requests after it loads, and the detector has no network code.
import { createDetector } from "/guard/engine/detector.js";

const $ = (sel, root = document) => root.querySelector(sel);

/* ---------------- Playground ---------------- */
const input = $("#pg-in");
const output = $("#pg-out");
const stats = $("#pg-stats");
const cats = document.querySelectorAll("#pg-cats input[type=checkbox]");
const sample = input ? input.value : "";

const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
function tokenId() {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  return "BV-" + Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}

// One token per distinct value, like the app: the same card pasted twice gets the same token.
const tokens = new Map();
function tokenFor(category, value) {
  const key = category + "\u0000" + value;
  if (!tokens.has(key)) tokens.set(key, `[REDACTED:${category}:${tokenId()}]`);
  return tokens.get(key);
}

function render() {
  if (!input || !output) return;
  const categories = {};
  for (const c of cats) categories[c.value] = c.checked;
  const detect = createDetector({ categories });
  const text = input.value;
  const t0 = performance.now();
  const matches = detect(text);
  const ms = performance.now() - t0;
  const frag = document.createDocumentFragment();
  let at = 0;
  const counts = {};
  for (const m of matches) {
    if (m.start > at) frag.append(text.slice(at, m.start));
    const mark = document.createElement("mark");
    mark.className = "tok";
    mark.title = m.ruleId;
    mark.textContent = tokenFor(m.category, m.value);
    frag.append(mark);
    counts[m.category] = (counts[m.category] || 0) + 1;
    at = m.end;
  }
  if (at < text.length) frag.append(text.slice(at));
  output.replaceChildren(frag);
  const n = matches.length;
  const parts = Object.entries(counts).map(([k, v]) => `${v} ${k.toLowerCase()}`);
  stats.textContent = n
    ? `${n} value${n === 1 ? "" : "s"} masked (${parts.join(", ")}) in ${ms < 1 ? "under 1" : Math.round(ms)} ms`
    : "Nothing sensitive found";
}

let timer = 0;
if (input) {
  input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(render, 120); });
  for (const c of cats) c.addEventListener("change", render);
  $("#pg-reset")?.addEventListener("click", () => { input.value = sample; tokens.clear(); render(); input.focus(); });
  $("#pg-clear")?.addEventListener("click", () => { input.value = ""; render(); input.focus(); });
  render();
}

/* ---------------- Guard yantra legend ---------------- */
const svg = $(".gy-svg");
const items = document.querySelectorAll(".gy-list li[data-l]");
function focusLayer(key) {
  if (!svg) return;
  svg.classList.toggle("focus", Boolean(key));
  for (const g of svg.querySelectorAll(".gy-l")) g.classList.toggle("on", g.dataset.l === key);
  for (const li of items) li.classList.toggle("on", li.dataset.l === key);
}
for (const li of items) {
  li.addEventListener("mouseenter", () => focusLayer(li.dataset.l));
  li.addEventListener("mouseleave", () => focusLayer(null));
  li.addEventListener("focusin", () => focusLayer(li.dataset.l));
  li.addEventListener("focusout", () => focusLayer(null));
}
