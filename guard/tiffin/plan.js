// Paying for Belvoid Tiffin: every month by itself, one month, or one year. Razorpay's window opens on this page only.
import { today } from "./core.js";
import { api, html, put, speak, store, toast } from "./ui.js";

const root = document.getElementById("app");
let s = speak(store.get("lang") || (navigator.language?.startsWith("hi") ? "hi" : "en")), me = null, state = "";
const t = (k, v) => s.t(k, v);
function draw() {
  document.documentElement.lang = s.lang;
  const p = me.plan, day = (ms) => s.long(today(ms));
  const choice = (k) => html`<button type="button" class="choice" data-buy="${k}" ${state === "busy" ? "disabled" : ""}><b>${t("py_" + k)}</b><span class="quiet">${t(`py_${k}_t`)}</span></button>`;
  put(root, html`<header class="my-top"><a class="brandline" href="/tiffin/app">← ${me.book.shop.name || "Belvoid Tiffin"}</a><button type="button" class="chip" data-do="lang">${t("other_lang")}</button></header>
  ${state === "thanks" ? html`<section class="card"><h1>${t("py_thanks")}</h1><p>${t("pl_paid", { date: day(p.paidUntil) })}</p><a class="btn main" href="/tiffin/app">${t("py_open")}</a></section>` : html`<h1>${t("py_h")}</h1>
  <p>${p.auto ? t("pl_auto") + " " : ""}${p.state === "paid" ? t("pl_paid", { date: day(p.paidUntil) }) : p.state === "trial" ? t("pl_trial", { date: day(p.trialUntil), n: p.free }) : p.locked ? t("pl_locked", { active: p.active, n: p.free }) : t("pl_free", { active: p.active, n: p.free })}</p>
  ${state === "busy" ? html`<p class="notice" role="status">${t("py_wait")}</p>` : ""}
  <section class="card">${p.auto ? html`<p>${t("py_stop_h")}</p><button type="button" class="btn danger" data-do="stop">${t("py_stop")}</button>` : html`${choice("auto")}${choice("month")}${choice("year")}<p class="quiet">${t("py_added")}</p>`}
  <p class="quiet">${t("py_refund")} <a href="/tiffin/terms#refunds">belvoid.com/tiffin/terms</a></p></section>`}`);
}
const checkout = () => window.Razorpay ? Promise.resolve() : new Promise((ok, bad) => {
  const x = document.createElement("script");
  x.src = "https://checkout.razorpay.com/v1/checkout.js"; x.onload = ok; x.onerror = () => { x.remove(); bad(Object.assign(new Error("checkout"), { code: "NET" })); };
  document.head.append(x);
});
async function buy(kind) {
  state = "busy"; draw();
  try {
    await checkout();
    const o = await api(kind === "auto" ? { op: "auto" } : { op: "order", plan: kind });
    const paid = await new Promise((done) => new window.Razorpay({
      key: o.keyId, ...(o.subscriptionId ? { subscription_id: o.subscriptionId } : { order_id: o.orderId, amount: o.amount, currency: "INR" }),
      name: "Belvoid Tiffin", description: t("py_" + kind), theme: { color: "#3d6b21" }, prefill: { email: me.email || "", contact: me.book.shop.phone ? "+91" + me.book.shop.phone : "" },
      handler: done, modal: { ondismiss: () => done(null) }
    }).open());
    if (!paid) { state = ""; return load(); }
    me = { ...me, ...(await api({ op: "verify", ...paid })) };
    state = "thanks"; draw(); scrollTo(0, 0);
  } catch (e) { state = ""; draw(); toast(s.error(e), true); }
}
root.addEventListener("click", async (e) => {
  const x = e.target.closest("[data-buy], [data-do]"); if (!x) return;
  if (x.dataset.buy) return buy(x.dataset.buy);
  if (x.dataset.do === "lang") { s = speak(s.lang === "hi" ? "en" : "hi"); store.set("lang", s.lang); return draw(); }
  x.disabled = true;
  try { me = { ...me, ...(await api({ op: "stop" })) }; draw(); toast(t("py_stopped")); } catch (err) { x.disabled = false; toast(s.error(err), true); }
});
async function load() {
  try { me = await api({ op: "book" }); draw(); } catch (e) {
    if (e.code === "SIGN_IN") return location.replace("/tiffin/login");
    put(root, html`<div class="card alone"><p>${s.error(e)}</p><a class="btn" href="/tiffin/plan">${t("retry")}</a></div>`);
  }
}
load();
