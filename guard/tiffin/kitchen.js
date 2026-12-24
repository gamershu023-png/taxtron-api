// The kitchen and delivery list: /k#<secret>. Counts, names, places and notes. No phone numbers, no money.
import { MEALS } from "./core.js";
import { api, html, put, speak, store } from "./ui.js";
import { demoKitchen } from "./demo.js";

const root = document.getElementById("app"), token = location.hash.slice(1);
let data, s = speak(store.get("mylang") || "hi"), i = 0, meal = null;
function draw() {
  const t = s.t, d = data.days[i], on = data.on, m = on.includes(meal) ? meal : on.find((x) => d.total[x]) || on[0];
  const rows = d.rows.filter((r) => r.q[m] || r.off.includes(m));
  let area = null;
  put(root, html`<header class="my-top"><div><p class="shop">${data.name}</p><h1>${s.long(d.d)}</h1></div><button type="button" class="chip" data-act="lang">${t("other_lang")}</button></header>
  <div class="tabs">${["today", "tomorrow"].map((k, n) => html`<button type="button" data-day="${n}" aria-pressed="${n === i}">${t(k)}</button>`)}</div>
  <div class="counts">${on.map((x) => html`<button type="button" class="count" data-meal="${x}" aria-pressed="${x === m}"><span>${t(x)}</span><b>${d.total[x]}</b><small>${Object.entries(d.food[x]).map(([f, n]) => `${t(f)} ${n}`).join(", ")}</small></button>`)}</div>
  ${d.menu[m] ? html`<p class="notice"><b>${d.menu[m]}</b></p>` : ""}
  <ul class="list">${rows.map((r) => { const head = r.area !== area ? html`<li class="area">${r.area || t("no_area")}</li>` : ""; area = r.area;
    return html`${head}<li class="${r.q[m] ? "" : "gone"}"><span><b>${r.name}</b>${r.note ? html`<small>${r.note}</small>` : ""}</span><span class="${r.food === "nonveg" ? "nv" : ""}">${r.q[m] ? t(r.food) : t("off")}</span><strong>${r.q[m]}</strong></li>`; })}</ul>`);
}
root.addEventListener("click", (e) => {
  const x = e.target.closest("button"); if (!x) return;
  if (x.dataset.act === "lang") { s = speak(s.lang === "hi" ? "en" : "hi"); store.set("mylang", s.lang); }
  if (x.dataset.day) i = Number(x.dataset.day);
  if (x.dataset.meal) meal = x.dataset.meal;
  if (x.id === "again") return load();
  if (data) draw();
});
async function load() {
  try { data = token === "demo" ? demoKitchen(Date.now()) : await api({ op: "kitchen", token }); if (!store.get("mylang")) s = speak(data.lang); document.documentElement.lang = s.lang; draw(); }
  catch (e) { if (!data) put(root, html`<div class="card alone"><p>${s.error(e)}</p><button type="button" class="btn" id="again">${s.t("retry")}</button></div>`); }
}
load();
setInterval(() => { if (!document.hidden) load(); }, 120000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) load(); });
