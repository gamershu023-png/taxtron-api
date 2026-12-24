// Small helpers shared by the owner's app, the customer's page, the kitchen list, sign-in and paying.
import { say } from "./words.js";
import { addDays, today } from "./core.js";

/** html`...` escapes everything put into it, except other html`...` pieces and lists of them. */
class Safe { constructor(s) { this.s = s; } toString() { return this.s; } }
const esc = (v) => (v instanceof Safe ? v.s : Array.isArray(v) ? v.map(esc).join("") : v === false || v == null ? "" : String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`));
export const html = (parts, ...values) => new Safe(parts.reduce((out, p, i) => out + p + (i < values.length ? esc(values[i]) : ""), ""));
export const raw = (s) => new Safe(s);

export const store = {
  get(k) { try { return JSON.parse(localStorage.getItem("tiffin_" + k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem("tiffin_" + k, JSON.stringify(v)); } catch { /* storage full or blocked: the page still works */ } },
  drop(k) { try { localStorage.removeItem("tiffin_" + k); } catch { /* nothing kept */ } }
};

export class ApiError extends Error { constructor(code, status) { super(code); this.code = code; this.status = status; } }
export async function api(body) {
  let r, data;
  try {
    r = await fetch("/api/tiffin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    data = await r.json();
  } catch { throw new ApiError("NET", 0); }
  if (!r.ok) throw new ApiError(data.code || "", r.status);
  return data;
}

/** Words, dates and money in one language. */
export function speak(lang) {
  const t = say(lang), loc = (lang === "en" ? "en-IN" : "hi-IN") + "-u-nu-latn";
  const at = (d) => new Date(d + "T12:00:00Z");
  const fmt = (o) => { const f = new Intl.DateTimeFormat(loc, { timeZone: "UTC", ...o }); return (d) => f.format(at(d)); };
  const day = fmt({ day: "numeric", month: "short" }), long = fmt({ weekday: "long", day: "numeric", month: "long" }), wk = fmt({ weekday: "short" }), month = fmt({ month: "long", year: "numeric" });
  const num = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
  const clock = new Intl.DateTimeFormat(loc, { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" });
  const has = (k) => t(k) !== k;
  return {
    t, lang, day, long, wk, month: (m) => month(m + "-01"), money: (n) => num.format(Math.abs(n)),
    near: (d, now) => (d === today(now) ? t("today") : d === addDays(today(now), 1) ? t("tomorrow") : d === addDays(today(now), -1) ? t("yesterday") : day(d)),
    moment: (ms, now) => { const d = today(ms); return `${d === today(now) ? t("today") : d === addDays(today(now), 1) ? t("tomorrow") : d === addDays(today(now), -1) ? t("yesterday") : day(d)} ${clock.format(ms)}`; },
    error: (e) => t(has("e_" + e?.code) ? "e_" + e.code : "e_")
  };
}
export const ms = (d) => Date.parse(d + "T00:00:00Z") - 5.5 * 36e5;

/** The lines of a month's bill, for the screen and for WhatsApp. */
export function billLines(b, s) {
  const out = [];
  if (b.before) out.push([s.t(b.before > 0 ? "before" : "before_adv"), b.before]);
  for (const x of b.lines) out.push([s.t("k_" + x.k, { meal: x.m && s.t(x.m), q: x.q, each: s.money(x.each), size: x.size, date: s.day(x.d), how: x.how && s.t(x.how) }), x.a]);
  return out;
}
const signed = (n, s) => (n < 0 ? "− ₹" : "₹") + s.money(n);
export const billTable = (b, s) => {
  const lines = billLines(b, s);
  return lines.length ? html`<table class="bill"><tbody>${lines.map(([w, a]) => html`<tr class="${a < 0 ? "minus" : ""}"><th scope="row">${w}</th><td>${signed(a, s)}</td></tr>`)}</tbody>
    <tfoot><tr><th scope="row">${s.t(b.balance < 0 ? "total_adv" : "total_due")}</th><td>₹${s.money(b.balance)}</td></tr></tfoot></table>` : html`<p class="quiet">${s.t("nothing_yet")}</p>`;
};
export const billText = (b, s) => [...billLines(b, s).map(([w, a]) => `${w}: ${signed(a, s)}`), `*${s.t(b.balance < 0 ? "total_adv" : "total_due")}: ₹${s.money(b.balance)}*`].join("\n");

export const whatsapp = (phone, text) => `https://wa.me/${phone ? "91" + phone : ""}?text=${encodeURIComponent(text)}`;
export const upiLink = (shop, amt) => `upi://pay?pa=${encodeURIComponent(shop.upi)}&pn=${encodeURIComponent(shop.name)}&am=${amt.toFixed(2)}&cu=INR&tn=${encodeURIComponent("Tiffin")}`;

let timer;
export function toast(text, bad = false) {
  let el = document.querySelector(".toast");
  if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); }
  // Inside an open dialog the rest of the page is hidden, so the message has to go in the dialog.
  ([...document.querySelectorAll("dialog[open]")].pop() || document.body).append(el);
  el.textContent = text; el.classList.toggle("bad", bad); el.hidden = false;
  clearTimeout(timer); timer = setTimeout(() => { el.hidden = true; }, bad ? 6000 : 2500);
}
export async function copy(text, s) {
  try { await navigator.clipboard.writeText(text); toast(s.t("copied")); } catch { prompt(s.t("copy"), text); }
}
/** Replaces a part of the page and puts the focus and the scroll back where they were. */
export function put(el, content) {
  const f = document.activeElement, id = el.contains(f) && (f.id ? "#" + CSS.escape(f.id) : f.dataset.k ? `[data-k="${CSS.escape(f.dataset.k)}"]` : "");
  el.innerHTML = String(content);
  if (id) el.querySelector(id)?.focus({ preventScroll: true });
}
