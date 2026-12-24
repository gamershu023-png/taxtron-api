// The Website Kit reader: opens the paid part with the buyer's key and shows one lesson at a time.
import { $, call, copy, copyButtons, restoreForm, save, store, viewer } from "./shared.js";
import { fill } from "./fill.js";
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const list = $("#list"), article = $("#article");
let kit, key, views = [];
const done = new Set((store.get("kit_done") || "").split(",").filter(Boolean));

function lock(text) { $("#lock").hidden = false; $("#reader").hidden = true; $("#lock-form").hidden = false; $("#lock-msg").textContent = text; }
async function open() {
  try { kit = await call({ op: "open", key }); }
  catch (e) {
    if (["BAD_KEY", "REFUNDED", "NOT_FOUND"].includes(e.code)) store.set("kit_key", null);
    return lock(e.message);
  }
  store.set("kit_key", key);
  views = [
    { id: "home", title: "शुरुआत", make: home }, { id: "dekho", title: "कोड देखने वाला डिब्बा", make: tool }, { id: "templates", title: "तैयार पेज", make: templates }, { id: "prompts", title: "सारे prompt", make: prompts },
    ...kit.chapters.map((c, i) => ({ id: c.id, title: `${i + 2}. ${c.title}`, chapter: c, make: () => lesson(c, i) }))
  ];
  $("#lock").hidden = true; $("#reader").hidden = false;
  show();
}
function menu(now) {
  const link = (v) => { const a = el("a", { href: "#" + v.id, textContent: v.title }); if (v.id === now) a.setAttribute("aria-current", "page"); if (done.has(v.id)) a.append(el("span", { className: "tick", textContent: " ✓", title: "पूरा हुआ" })); return a; };
  const box = el("details", { open: innerWidth > 900 }, el("summary", { textContent: views.find((v) => v.id === now).title }),
    el("div", {}, ...views.slice(0, 4).map(link), el("p", { textContent: "पाठ" }), el("a", { href: "/website-kit/first-page", textContent: "1. पहला पेज बनाना" }), ...views.slice(4).map(link)));
  list.replaceChildren(box);
}
function show() {
  const id = decodeURIComponent(location.hash.slice(1)).split("=")[0];
  // A link can point at a part inside a lesson.
  const v = views.find((x) => x.id === id) || views.find((x) => x.chapter?.html.includes(`id="${id}"`) && id) || views[0];
  menu(v.id); article.replaceChildren(); v.make(); copyButtons(article);
  const part = v.id !== id && id ? document.getElementById(id) : null;
  if (part) part.scrollIntoView(); else scrollTo(0, 0);
  if (id) article.focus({ preventScroll: true });
}
const heading = (t, sub) => article.append(el("h1", { textContent: t }), ...(sub ? [el("p", { className: "lead", textContent: sub })] : []));
const button = (text, run, cls = "btn-line") => { const b = el("button", { type: "button", className: "btn " + cls, textContent: text }); b.addEventListener("click", () => run(b)); return b; };

function home() {
  heading("आपकी Website Kit", "पाठ क्रम से करें। हर पाठ के आख़िर में एक छोटा काम है।");
  const mine = location.origin + "/website-kit/read#key=" + key, paid = store.get("kit_paid");
  const next = kit.chapters.find((c) => !done.has(c.id)) || kit.chapters[0];
  article.append(el("ol", { innerHTML: `<li><a href="/website-kit/first-page">पहला पेज बनाना</a> (मुफ़्त पाठ, अभी नहीं किया तो यहीं से शुरू करें)</li>` + kit.chapters.map((c) => `<li><a href="#${c.id}">${c.title}</a>, ${c.time}${done.has(c.id) ? " ✓" : ""}</li>`).join("") }),
    el("p", {}, el("a", { className: "btn btn-solid", href: "#" + next.id, textContent: done.size ? "जहाँ थे, वहीं से" : "पाठ 2 शुरू करें" })),
    el("h2", { textContent: "जल्दी है?" }), el("p", { innerHTML: `<a href="#templates">तैयार पेज</a> में अपनी जानकारी भरें, फ़ाइल डाउनलोड करें और <a href="#online">online करने वाला पाठ</a> खोलें।` }),
    el("h2", { textContent: "किट को सँभालकर रखें" }), el("p", { textContent: "यह आपका निजी लिंक है। इसे अपने आप को WhatsApp कर लें, ताकि किसी भी फ़ोन या कंप्यूटर पर किट खुल सके। इसे किसी और को न दें।" + (paid ? ` आपकी payment ID: ${paid}` : "") }),
    el("div", { className: "cta" }, button("मेरा लिंक कॉपी करें", (b) => copy(mine, b), "btn-solid"), button("पूरी किताब डाउनलोड करें", book)),
    el("p", { className: "hint", textContent: `पाठ ${kit.checked} को जाँचे गए। मदद: bliss@belvoid.com` }));
}
function lesson(c, i) {
  heading(c.title, c.time);
  const next = kit.chapters[i + 1], body = el("div", { innerHTML: c.html });
  article.append(body, el("div", { className: "cta next" }, button(done.has(c.id) ? "पूरा हो चुका है ✓" : "यह पाठ पूरा हुआ", () => { done.add(c.id); store.set("kit_done", [...done].join(",")); location.hash = next ? next.id : "home"; }, "btn-solid")));
}
function tool() {
  heading("कोड देखने वाला डिब्बा", "AI का कोड यहाँ डालें और देखें कि पेज कैसा दिखेगा। कोड आपके फ़ोन से बाहर नहीं जाता।");
  article.append($("#viewer-html").content.cloneNode(true)); viewer(article);
}
function prompts() {
  heading("सारे prompt", "[ ] के अंदर की बात अपनी लिखें। बाक़ी वैसा ही रहने दें।");
  for (const [group, items] of kit.prompts) {
    article.append(el("h2", { textContent: group }));
    for (const [title, text] of items) article.append(el("details", {}, el("summary", { textContent: title }), el("pre", { className: "ask", textContent: text })));
  }
}

/* ---- pages to fill in */
let picked = 0;
const photos = {};
// The photo is made small and put inside the file, so there is nothing else to upload.
async function shrink(file) {
  const img = new Image(), url = URL.createObjectURL(file);
  try { img.src = url; await img.decode(); } finally { URL.revokeObjectURL(url); }
  const s = Math.min(1, 1000 / Math.max(img.naturalWidth, img.naturalHeight)), c = el("canvas", { width: Math.round(img.naturalWidth * s), height: Math.round(img.naturalHeight * s) });
  const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.8);
}
function templates() {
  heading("तैयार पेज", "एक चुनें, अपनी जानकारी भरें और फ़ाइल डाउनलोड करें। जो नमूना लिखा है उसे ज़रूर बदलें।");
  const t = kit.templates[picked], saved = (() => { try { return JSON.parse(store.get("kit_t_" + t.id)) || {}; } catch { return {}; } })();
  const values = Object.fromEntries(t.fields.map((f) => [f.k, f.type === "photo" ? photos[t.id] || "" : saved[f.k] ?? f.value]));
  const frame = el("iframe", { title: "आपका पेज" }), msg = el("p", { className: "msgline" }); frame.setAttribute("sandbox", ""); msg.setAttribute("role", "status");
  let timer;
  const draw = () => { clearTimeout(timer); timer = setTimeout(() => { frame.srcdoc = fill(t, values); store.set("kit_t_" + t.id, JSON.stringify({ ...values, photo: undefined })); }, 250); };
  const form = el("form", { className: "kit-form" }); form.addEventListener("submit", (e) => e.preventDefault());
  for (const f of t.fields) {
    const id = "t-" + f.k; let input;
    if (f.type === "colour") input = el("select", {}, ...f.options.map(([v, n]) => new Option(n, v, false, v === values.colour)));
    else if (f.type === "photo") input = el("input", { type: "file", accept: "image/*" });
    else input = f.type === "text" ? el("input", { value: values[f.k] }) : el("textarea", { value: values[f.k], rows: f.type === "list" ? 5 : 3 });
    input.id = id;
    input.addEventListener(f.type === "photo" ? "change" : "input", async () => {
      if (f.type !== "photo") values[f.k] = input.value;
      else { msg.textContent = ""; try { photos[t.id] = values.photo = input.files[0] ? await shrink(input.files[0]) : ""; } catch { input.value = ""; photos[t.id] = values.photo = ""; msg.className = "msgline err"; msg.textContent = "यह फ़ोटो नहीं खुली। JPG या PNG फ़ोटो चुनें।"; } }
      draw();
    });
    const label = el("label", { className: "lab", textContent: f.label }); label.htmlFor = id;
    form.append(el("div", {}, label, input, ...(f.hint ? [el("p", { className: "hint", textContent: f.hint })] : [])));
  }
  const pick = el("div", { className: "picks" }); pick.setAttribute("role", "group"); pick.setAttribute("aria-label", "पेज चुनें");
  kit.templates.forEach((x, i) => { const b = el("button", { type: "button", textContent: x.name }); b.setAttribute("aria-pressed", String(i === picked)); b.addEventListener("click", () => { picked = i; article.replaceChildren(); templates(); article.querySelector(".picks [aria-pressed=true]").focus(); }); pick.append(b); });
  article.append(pick, el("p", { textContent: t.what }), el("div", { className: "fillin" }, form, el("div", { className: "side" }, el("div", { className: "phone" }, frame),
    el("div", { className: "cta" }, button("index.html डाउनलोड करें", () => save("index.html", fill(t, values)), "btn-solid"), button("कोड कॉपी करें", (b) => copy(fill(t, values), b))), msg,
    el("p", { className: "hint", innerHTML: `अब इसे <a href="#online">online करें</a>। आगे AI से बदलवाना हो तो कोड कॉपी करके <a href="#prompts">किसी prompt</a> के साथ दें।` }))));
  frame.srcdoc = fill(t, values);
}
function book() {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  save("belvoid-website-kit.html", `<!DOCTYPE html><html lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Belvoid Website Kit</title><style>body{max-width:720px;margin:0 auto;padding:24px 18px 80px;font:18px/1.75 "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif;color:#1c1917}h1,h2{line-height:1.35}h2{margin-top:56px}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f5f5f4;padding:16px;font:16px/1.7 inherit}td,th{border:1px solid #d6d3d1;padding:9px;text-align:left;vertical-align:top}table{border-collapse:collapse;width:100%}</style></head><body><h1>Belvoid Website Kit</h1><p>एक व्यक्ति के लिए। कृपया आगे न बाँटें।</p>${kit.chapters.map((c, i) => `<h2 id="${c.id}">${i + 2}. ${c.title}</h2>${c.html}`).join("").replace(/<a href="#(dekho|templates)">(.*?)<\/a>/g, "$2 (belvoid.com पर आपकी किट में)")}<h2 id="prompts">सारे prompt</h2>${kit.prompts.map(([g, items]) => `<h3>${esc(g)}</h3>${items.map(([t, x]) => `<h4>${esc(t)}</h4><pre>${esc(x)}</pre>`).join("")}`).join("")}</body></html>`);
}

restoreForm((d) => { key = d.key; store.set("kit_paid", d.paymentId); open(); });
const linked = /^#key=(BW-[\w-]+)$/.exec(location.hash);
if (linked) history.replaceState(null, "", location.pathname); // keep the key out of the address bar
key = linked?.[1] || store.get("kit_key");
addEventListener("hashchange", () => { if (kit) show(); });
if (key) await open(); else lock("इस फ़ोन पर किट नहीं मिली। भुगतान की जानकारी डालकर खोलें।");
