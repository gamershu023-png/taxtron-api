// Shared by the Website Kit pages: the shop calls, storage, copy buttons and the box that shows pasted code.
export const $ = (s, r = document) => r.querySelector(s);
export const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private mode */ } } };
export async function call(body) {
  let r;
  try { r = await fetch("/api/website-kit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); }
  catch { throw new Error("Internet नहीं चल रहा। जाँचकर फिर कोशिश करें।"); }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(d.error || "कुछ गड़बड़ हुई। फिर कोशिश करें।"), { code: d.code });
  return d;
}
export function save(name, text, type = "text/html") {
  const url = URL.createObjectURL(new Blob([text], { type: type + ";charset=utf-8" }));
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
export async function copy(text, button) {
  const was = button.textContent;
  try { await navigator.clipboard.writeText(text); button.textContent = "कॉपी हो गया"; }
  catch {
    // Some in-app browsers block the clipboard.
    const t = Object.assign(document.createElement("textarea"), { value: text }); t.style.cssText = "position:fixed;opacity:0"; document.body.append(t); t.select();
    button.textContent = document.execCommand("copy") ? "कॉपी हो गया" : "कॉपी नहीं हुआ, ख़ुद चुनें"; t.remove();
  }
  setTimeout(() => { button.textContent = was; }, 2200);
}
/** Puts a copy button on every prompt and code block that has none yet. */
export function copyButtons(root = document) {
  for (const pre of root.querySelectorAll("pre.ask, pre.code")) {
    if (pre.parentElement.classList.contains("copybox")) continue;
    const box = document.createElement("div"); box.className = "copybox"; pre.replaceWith(box);
    const b = Object.assign(document.createElement("button"), { type: "button", className: "copybtn", textContent: "कॉपी करें" });
    b.addEventListener("click", () => copy(pre.textContent, b));
    box.append(b, pre);
  }
}
/** AI answers often come with talk around the code, or inside ``` marks. Keep the page only. */
export function pageOnly(text) {
  const from = text.search(/<!doctype html|<html[\s>]/i);
  if (from < 0) return null;
  const end = text.toLowerCase().lastIndexOf("</html>");
  return { html: text.slice(from, end < from ? undefined : end + 7), whole: end > from };
}
export function viewer(root = document) {
  const code = $("#v-code", root), msg = $("#v-msg", root), phone = $("#v-phone", root), saveButton = $("#v-save", root); let html = "";
  const say = (t, bad) => { msg.textContent = t; msg.className = "msgline " + (bad ? "err" : "ok"); };
  $("#v-show", root).addEventListener("click", () => {
    const p = pageOnly(code.value);
    if (!p) { phone.hidden = saveButton.hidden = true; return say(code.value.trim() ? "इसमें पूरा पेज नहीं मिला। कोड <!DOCTYPE html> से शुरू होना चाहिए।" : "पहले ऊपर कोड paste करें।", true); }
    html = p.html; $("#v-frame", root).srcdoc = html; phone.hidden = saveButton.hidden = false;
    say(p.whole ? "यह रहा आपका पेज।" : "कोड अधूरा है। AI से कहें: पूरी फ़ाइल शुरू से आख़िर तक दोबारा दो।", !p.whole);
    phone.scrollIntoView({ block: "nearest" });
  });
  saveButton.addEventListener("click", () => save("index.html", html));
}
/** Payment ID and phone number open the kit again on any device. */
export function restoreForm(opened) {
  $("#again")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(e.target), out = $("#again-msg");
    out.className = "msgline"; out.textContent = "जाँच रहे हैं…";
    try { opened(await call({ op: "restore", paymentId: f.get("paymentId"), contact: f.get("contact") })); out.textContent = ""; }
    catch (x) { out.className = "msgline err"; out.textContent = x.message; }
  });
}
