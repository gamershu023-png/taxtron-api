// Sign-in for tiffin owners: Google's own window, then the server swaps Google's answer for its own cookie.
import { setup } from "./vendor/auth.js";
import { api, html, put, speak, store, toast } from "./ui.js";

const root = document.getElementById("app");
let s = speak(store.get("lang") || (navigator.language?.startsWith("hi") ? "hi" : "en"));
// The public web key of our Firebase project. It only names the project; it opens nothing by itself.
const signIn = setup({ apiKey: "AIzaSyAi0b3zJoFQBt_9izjsbJTLvQh3ZQoOpuI", authDomain: "taxtron-ai.firebaseapp.com", projectId: "taxtron-ai", appId: "1:1009675616284:web:27c8e67f2107d9a4255fd9" });
const inApp = /FBAN|FBAV|Instagram|; wv\)/.test(navigator.userAgent);

function draw(waiting) {
  document.documentElement.lang = s.lang;
  put(root, html`<header class="my-top"><a class="brandline" href="/tiffin">Belvoid Tiffin</a><button type="button" class="chip" id="lang">${s.t("other_lang")}</button></header>
  <section class="card"><h1>${s.t("li_h")}</h1><p>${s.t("li_t")}</p>${inApp ? html`<p class="notice">${s.t("li_inapp")}</p>` : ""}
    <button type="button" class="btn main" id="go" ${waiting ? "disabled" : ""}>${s.t("li_b")}</button>${waiting ? html`<p class="quiet" role="status">${s.t("li_wait")}</p>` : ""}
    <a class="btn" href="/tiffin/app#demo">${s.t("li_demo")}</a><p class="quiet"><a href="/tiffin/terms">${s.t("li_terms")}</a></p></section>`);
  document.getElementById("lang").onclick = () => { s = speak(s.lang === "hi" ? "en" : "hi"); store.set("lang", s.lang); draw(); };
  document.getElementById("go").onclick = async () => {
    const wait = signIn(s.lang); // straight from the tap, or the browser blocks the window
    draw(true);
    try { await api({ op: "login", token: await wait, lang: s.lang }); store.drop("book"); store.drop("plan"); location.replace("/tiffin/app"); }
    catch (e) { console.warn(e); draw(); toast(/popup|cancelled/.test(e.code) ? s.t("e_popup") : s.error(e), true); }
  };
}
draw();
