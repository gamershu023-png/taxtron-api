// belvoid.com/numbers: reads the daily totals with the key after # in the private link. The part after # is never sent
// to a server by the browser; the key goes in a request header.
const $ = (s) => document.querySelector(s);
const key = new URLSearchParams(location.hash.slice(1)).get("k") || "";
const status = $("#n-status"), out = $("#n-out"), range = $("#n-range"), skip = $("#n-skip");
const PRODUCTS = [["Home and about", (p) => p === "/" || p === "/about"], ["PDF repair", (p) => p.startsWith("/pdf-repair")], ["DPDP Pack", (p) => p.startsWith("/dpdp")], ["Launch videos", (p) => p.startsWith("/launch-videos")], ["Belvoid Labels", (p) => p.startsWith("/labels")], ["Website Kit", (p) => p.startsWith("/website-kit")], ["Belvoid Gantt", (p) => p.startsWith("/gantt")], ["Belvoid Guard", () => true]];
const COLUMNS = [["visit", "Visits"], ["view", "Pages opened"], ["tool", "Free tool used"], ["play", "Videos played"], ["buy", "Buy clicks"], ["email", "Email clicks"], ["call", "Phone clicks"]];
let days = [], reports = [];
const WHY = ["Bad name", "Bothers others", "Cheats", "Something else"];

const el = (tag, text, cls) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; };
const num = (n) => (n || 0).toLocaleString("en-IN");
const add = (into, from) => { for (const [k, v] of Object.entries(from || {})) into[k] = (into[k] || 0) + v; return into; };

function table(title, head, rows) {
  const wrap = el("div", undefined, "table-wrap"), t = el("table"), thead = el("thead"), tr = el("tr"), body = el("tbody");
  wrap.tabIndex = 0; wrap.setAttribute("role", "region"); wrap.setAttribute("aria-label", title);
  for (const h of head) { const th = el("th", h); th.scope = "col"; tr.append(th); }
  thead.append(tr);
  for (const [name, ...cells] of rows) { const r = el("tr"), th = el("th", name); th.scope = "row"; r.append(th, ...cells.map((c) => el("td", num(c)))); body.append(r); }
  t.append(thead, body); wrap.append(t);
  out.append(el("h2", title), wrap);
}

function show() {
  const chosen = days.slice(0, Number(range.value)), pages = {}, from = {};
  for (const d of chosen) { add(from, d.from); for (const [p, e] of Object.entries(d.pages)) add(pages[p] ||= {}, e); }
  const total = Object.values(pages).reduce(add, {});
  out.replaceChildren();
  if (reports.length) {
    const list = el("ul"); for (const r of reports) list.append(el("li", `${new Date(r.rep).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })}: ${WHY[r.why] || "Report"}, “${r.n}”, ${r.open ? "open world" : "private server"}${r.map ? `, map ${r.map}` : ""}`));
    out.append(el("h2", "Players reported in the Raipur game"), list);
  }
  status.textContent = total.view || total.visit ? `${num(total.visit)} visits, ${num(total.buy)} buy clicks, ${num(total.email)} email clicks and ${num(total.call)} phone clicks.` : "Nothing counted in this time yet.";
  if (!Object.keys(pages).length) return;
  const taken = new Set();
  table("By product", ["Product", ...COLUMNS.map((c) => c[1])], PRODUCTS.map(([name, own]) => {
    const sum = {};
    for (const [p, e] of Object.entries(pages)) if (!taken.has(p) && own(p)) { taken.add(p); add(sum, e); }
    return [name, ...COLUMNS.map(([k]) => sum[k])];
  }));
  const sources = Object.entries(from).sort((a, b) => b[1] - a[1]);
  if (sources.length) table("Where visits came from", ["Source", "Visits"], sources.map(([k, v]) => [k[0].toUpperCase() + k.slice(1), v]));
  table("By page", ["Page", ...COLUMNS.map((c) => c[1])], Object.entries(pages).sort((a, b) => (b[1].view || 0) - (a[1].view || 0)).map(([p, e]) => [p, ...COLUMNS.map(([k]) => e[k])]));
  table("By day", ["Day", ...COLUMNS.map((c) => c[1])], chosen.map((d) => { const e = Object.values(d.pages).reduce(add, {}); return [d.day, ...COLUMNS.map(([k]) => e[k])]; }));
}

try {
  skip.checked = localStorage.getItem("belvoid_dont_count") !== "0";
  const save = () => localStorage.setItem("belvoid_dont_count", skip.checked ? "1" : "0");
  if (key) save();
  skip.addEventListener("change", save);
} catch { skip.disabled = true; }
range.addEventListener("change", show);

if (!key) status.textContent = "This page needs its full private link.";
else {
  try {
    const r = await fetch("/api/count?days=90", { headers: { authorization: `Bearer ${key}` } });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error);
    days = d.days; reports = d.reports || [];
    $("#n-controls").hidden = false;
    show();
  } catch (e) { status.textContent = e.message || "The numbers can't be read right now."; }
}
