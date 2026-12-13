// belvoid.com/pricing: fills the comparison, roles and price tables from the same price table
// Belvoid Studio and the server use (edit/ai-prices.js), so the site can never show other numbers.
import {
  PRICES_VERSION,
  USD_INR,
  SOURCES,
  SARVAM,
  FEES,
  LEVELS,
  DEFAULT_LEVEL,
  ROLES,
  TYPICAL_VIDEO,
  priceOf,
  priceTable,
  levelCost,
  serverTaskCost,
  estimateTask,
  ownModelFor,
  formatInr,
  formatUsd,
  autoCutEstimate,
  AUTO_CUT_CREDITS,
  AUTO_CUT_CAP_INR,
  PLAN_PRICES,
  formatPlanPrice,
  guessCurrency
} from "/edit/ai-prices.js";

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const label = (id) => (id === "sarvam-bulbul-v3" ? "Sarvam Bulbul v3" : id === "sarvam-105b" ? "Sarvam 105B" : priceOf(id).label || id);
const dots = (n) => `<span class="imp" aria-label="${n} of 5">${"●".repeat(n)}<span class="imp-off">${"●".repeat(5 - n)}</span></span>`;
const range = (a, b) => (a === b ? formatInr(a) : `${formatInr(a)}–${formatInr(b)}`);

const levels = Object.fromEntries(LEVELS.map((l) => [l.id, levelCost({ level: l.id })]));

function fillPlanExamples() {
  const el = $('[data-ex="atcost"]');
  if (el) el.innerHTML = `A typical 10-minute video with every AI role costs about <b>${formatInr(levels.saver.inr)}</b> on Saver, <b>${formatInr(levels.balanced.inr)}</b> on Balanced or <b>${formatInr(levels.best.inr)}</b> on Best.`;
}

function fillLevels() {
  const row = $("#levelRow");
  if (!row) return;
  row.innerHTML = LEVELS.map(
    (l) => `<div class="level-card${l.id === DEFAULT_LEVEL ? " is-rec" : ""}">
      <p class="plan-name">${esc(l.label)}${l.id === DEFAULT_LEVEL ? " · recommended" : ""}</p>
      <p class="plan-price"><strong>${formatInr(levels[l.id].inr)}</strong> a typical video</p>
      <p>${esc(l.blurb)}</p>
    </div>`
  ).join("");
}

function fillRoles() {
  const tbody = $("#rolesTable tbody");
  if (!tbody) return;
  tbody.innerHTML = ROLES.map((r) => {
    const cell = (lvl) => {
      const model = r.levels[lvl];
      const c = levels[lvl].rows.find((x) => x.role === r.id);
      return `<td>${esc(label(model))}<span class="cell-cost">${formatInr(c?.inr || 0)}</span></td>`;
    };
    return `<tr><td><b>${esc(r.label)}</b><span class="cell-why">${esc(r.why)}</span></td><td>${dots(r.importance)}</td>${cell("saver")}${cell("balanced")}${cell("best")}</tr>`;
  }).join("");
  tbody.insertAdjacentHTML(
    "beforeend",
    `<tr class="total"><td><b>Typical video, all roles</b><span class="cell-why">10 minutes transcribed, 5 best clips, one Copilot plan, a 30-second script translated and voiced, one reframe batch, one Library design.</span></td><td></td><td><b>${formatInr(levels.saver.inr)}</b></td><td><b>${formatInr(levels.balanced.inr)}</b></td><td><b>${formatInr(levels.best.inr)}</b></td></tr>`
  );
}

function fillCompare() {
  const tbody = $("#compareTable tbody");
  if (!tbody) return;
  const bal = (task) => serverTaskCost(task, TYPICAL_VIDEO[task], ROLES.find((r) => r.tasks.includes(task)).levels.balanced);
  const own = (task, provider) => estimateTask(task, TYPICAL_VIDEO[task], { provider, model: ownModelFor(task, provider, { level: "balanced" }) });
  const rows = [
    ["Transcribe 10 minutes of speech", "10 credits", bal("transcribe"), own("transcribe", "gemini"), "on your Gemini"],
    ["Copilot plan for a video (Balanced: Sonnet 5.5)", "20 credits", bal("copilot"), own("copilot", "anthropic"), "on your Claude"],
    ["Find 5 best clips in a 10-minute talk", "3 credits", bal("highlights"), own("highlights", "gemini"), "on your Gemini"],
    ["30-second Hindi voiceover", "2 credits", bal("voiceover"), own("voiceover", "gemini"), "on your Gemini"]
  ];
  tbody.insertAdjacentHTML(
    "beforeend",
    rows
      .map(
        ([what, credits, a, o, where]) =>
          `<tr><td>${esc(what)}</td><td>${esc(credits)}</td><td>≈ ${formatInr(a.inr)} <span class="cell-cost">${formatUsd(a.usd)}</span></td><td>≈ ${formatInr(o.inr)} ${esc(where)}${o.freeTier ? '<span class="cell-cost">₹0 within Google\'s free tier</span>' : ""}</td></tr>`
      )
      .join("") +
      ["essential", "pro"]
        .map((t) => {
          const e = autoCutEstimate(t);
          return `<tr><td>AI Auto-Cut, ${t === "pro" ? "Pro Studio" : "Essential"} (1-minute clip)</td><td>${AUTO_CUT_CREDITS[t]} credits</td><td>≈ ${formatInr(e.inr)} <span class="cell-cost">never more than ₹${AUTO_CUT_CAP_INR} a run</span></td><td>Same as plan 1<span class="cell-cost">Auto-Cut runs on Belvoid's server, from your AI balance</span></td></tr>`;
        })
        .join("") +
      `<tr class="total"><td><b>Typical 10-minute video, every AI role</b></td><td>About 45 credits</td><td><b>${range(levels.saver.inr, levels.best.inr)}</b><span class="cell-cost">Saver to Best, ${formatInr(levels.balanced.inr)} on Balanced</span></td><td><b>Same or less</b><span class="cell-cost">paid to your provider</span></td></tr>`
  );
}

function fillPrices() {
  const t = priceTable();
  const tbody = $("#pricesTable tbody");
  if (!tbody) return;
  const rows = t.models
    .map((m) => {
      if (m.inr) return `<tr><td>${esc(m.label)}</td><td>Sarvam</td><td>₹${m.input}</td><td>₹${m.output}</td><td>rupees per 1M tokens</td></tr>`;
      const note = m.next ? `From ${esc(m.next.from)}: $${m.next.input} / $${m.next.output}` : m.over ? `Prompts over ${(m.over.tokens / 1000).toFixed(0)}K tokens: $${m.over.input} / $${m.over.output}` : m.freeTier ? "Free tier with your own Google key" : "";
      return `<tr><td>${esc(m.label)}</td><td>${m.provider === "anthropic" ? "Anthropic" : "Google"}</td><td>$${m.input}<span class="cell-cost">${formatInr(m.input * USD_INR.rate)}</span></td><td>$${m.output}<span class="cell-cost">${formatInr(m.output * USD_INR.rate)}</span></td><td>${note}</td></tr>`;
    })
    .join("");
  tbody.innerHTML =
    rows +
    `<tr><td>Sarvam Bulbul v3 (voice)</td><td>Sarvam</td><td colspan="2">₹${SARVAM.ttsInrPer1000Chars} per 1,000 characters</td><td></td></tr>
     <tr><td>Sarvam Translate</td><td>Sarvam</td><td colspan="2">₹${SARVAM.translateInrPer1000Chars} per 1,000 characters</td><td></td></tr>`;
  const note = $("#pricesNote");
  if (note) note.textContent = `Per million tokens, from the providers' own pricing pages, checked ${PRICES_VERSION}. Rupees at ₹${USD_INR.rate} per $1 (${USD_INR.note}).`;
  const src = $("#pricesSources");
  if (src)
    src.innerHTML = `Sources: <a href="${esc(SOURCES.anthropic)}" rel="noopener">Anthropic</a> <a href="${esc(SOURCES.gemini)}" rel="noopener">Google Gemini</a> <a href="${esc(SOURCES.sarvam)}" rel="noopener">Sarvam</a> <a href="${esc(SOURCES.openrouter)}" rel="noopener">OpenRouter</a>. ${esc(FEES.openrouter.note)}`;
}

/** Phones: each table row becomes a small card ("1 · AI at cost: ₹0.66") instead of a 720 px wide table. */
function stackTablesOnPhones() {
  for (const id of ["compareTable", "rolesTable"]) {
    const t = document.getElementById(id);
    if (!t) continue;
    const heads = [...t.querySelectorAll("thead th")].map((th) => th.textContent.trim());
    for (const tr of t.querySelectorAll("tbody tr")) [...tr.children].forEach((td, i) => { if (i > 0 && heads[i]) td.dataset.label = heads[i]; });
    t.classList.add("stack");
  }
}


/* ₹ in India, $ elsewhere. The server knows the visitor's country (/api/credit-packs); until it
   answers (or on a static preview) the time zone decides. A choice made with the switch sticks. */
const CURRENCY_KEY = "belvoid.currency";
let usdCheckout = true;
function storedCurrency() {
  try {
    const c = localStorage.getItem(CURRENCY_KEY);
    return c === "USD" || c === "INR" ? c : "";
  } catch {
    return "";
  }
}
function applyCurrency(c) {
  const cur = c === "USD" ? "USD" : "INR";
  document.documentElement.dataset.currency = cur;
  for (const el of document.querySelectorAll("[data-price]")) {
    const txt = formatPlanPrice(el.dataset.price, cur);
    if (txt) el.textContent = txt;
  }
  for (const el of document.querySelectorAll("[data-zero]")) el.textContent = cur === "USD" ? "$0" : "₹0";
  for (const ul of document.querySelectorAll("[data-balance-list]")) ul.hidden = ul.dataset.balanceList !== cur;
  for (const b of document.querySelectorAll("[data-currency]")) b.setAttribute("aria-pressed", String(b.dataset.currency === cur));
  const foot = document.getElementById("plansFoot");
  if (foot) {
    let n = foot.querySelector(".usd-note");
    if (cur === "USD" && !usdCheckout) {
      if (!n) {
        n = document.createElement("span");
        n.className = "usd-note";
        foot.append(" ", n);
      }
      n.textContent = "Dollar checkout is being switched on: until then Razorpay charges the rupee price, which international cards also accept.";
    } else if (n) n.remove();
  }
}
function initCurrency() {
  const tz = (() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    } catch {
      return "";
    }
  })();
  applyCurrency(storedCurrency() || guessCurrency(tz, navigator.language));
  for (const b of document.querySelectorAll("[data-currency]")) {
    b.addEventListener("click", () => {
      try {
        localStorage.setItem(CURRENCY_KEY, b.dataset.currency);
      } catch {}
      applyCurrency(b.dataset.currency);
    });
  }
  fetch("/api/credit-packs")
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (!d) return;
      usdCheckout = d.usdEnabled !== false;
      // In India the server always charges rupees: show rupees.
      if (d.country === "IN") applyCurrency("INR");
      else applyCurrency(storedCurrency() || d.displayCurrency || document.documentElement.dataset.currency);
    })
    .catch(() => {});
}
void PLAN_PRICES;

try {
  initCurrency();
  fillPlanExamples();
  fillCompare();
  fillLevels();
  fillRoles();
  fillPrices();
  stackTablesOnPhones();
  document.documentElement.dataset.pricingReady = "1";
} catch (err) {
  console.error("[Belvoid pricing]", err);
}
