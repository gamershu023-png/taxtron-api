// The cookie choice and Google Tag Manager for every belvoid.com page (site.js loads this file).
// Google's script is requested only after a visitor presses "Allow". The answer is kept on the device; the buttons with
// data-cookies on /privacy#cookies change it later. A Do Not Track or Global Privacy Control signal means "no", unasked.
// vercel.json must allow Google's addresses on each page (tests/consent.test.mjs checks).
(() => {
  // The Raipur game's Android app has no Google cookies, whatever was chosen in the browser, so nothing is asked there.
  try { if (sessionStorage.getItem("app") === "1") return; } catch { /* no storage */ }
  const GTM_ID = "GTM-WS9N5LGR", KEY = "belvoid_consent_v1"; // the older Studio pages use the same key
  // No tag where the address can hold a private key, or where a customer's own list is open on the screen.
  const PRIVATE = ["/numbers", "/labels/make", "/website-kit/read"];
  const path = location.pathname.replace(/(.)\/+$/, "$1");
  const refused = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
  const hindi = /^(hi|hne)/.test(document.documentElement.lang);
  const read = () => { try { return localStorage.getItem(KEY) || ""; } catch { return ""; } };
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch { /* storage is blocked: ask again next time */ } };

  let loaded = false;
  function loadTags() {
    if (loaded || refused || PRIVATE.includes(path)) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    gtag("js", new Date()); // starts the container; pushing gtm.start as well would count each page twice
    document.head.append(Object.assign(document.createElement("script"), { async: true, src: "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID }));
  }

  function clearCookies() {
    for (const c of document.cookie.split(";")) {
      const name = c.split("=")[0].trim();
      if (!/^_(ga|gid|gat|gcl)/.test(name)) continue;
      for (const d of ["", "; domain=" + location.hostname, "; domain=.belvoid.com"]) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
    }
  }

  let bar;
  function choose(v) {
    save(v);
    bar?.remove();
    show();
    if (v === "analytics") return loadTags();
    clearCookies();
    if (loaded) location.reload(); // a script that is already running can't be taken back
  }

  // The present choice, on the privacy page.
  function show() {
    const now = document.querySelector("[data-cookies-now]");
    if (now) now.textContent = refused ? "Your browser asks sites not to track you, so Google Tag Manager stays off." : { analytics: "Your choice now: allowed.", essential: "Your choice now: not allowed." }[read()] || "You haven't chosen yet, so it is off.";
  }

  function ask() {
    const make = (tag, text, css) => { const x = document.createElement(tag); x.textContent = text; x.style.cssText = css; return x; };
    const button = (text, v) => {
      const b = make("button", text, "flex:1 1 120px;min-height:44px;padding:8px 16px;border:1px solid #0b1220;border-radius:999px;background:#fff;color:#0b1220;font:inherit;font-weight:600;cursor:pointer");
      b.type = "button";
      b.addEventListener("click", () => choose(v));
      return b;
    };
    bar = make("section", "", "position:fixed;z-index:2147483000;left:12px;right:12px;bottom:12px;box-sizing:border-box;max-width:460px;margin:0 auto;padding:14px 16px;border:1px solid #d0d5dd;border-radius:16px;background:#fff;color:#101828;font:15px/1.45 Geist,'Noto Deva',system-ui,sans-serif;text-align:left;box-shadow:0 18px 50px rgba(16,24,40,.28)");
    bar.setAttribute("aria-label", hindi ? "कुकी की पसंद" : "Cookie choice");
    const text = make("p", hindi ? "क्या हम Google की कुकी से गिन सकते हैं कि कौन से पेज काम आते हैं? " : "May we use Google cookies to see which pages people use? ", "margin:0 0 10px;color:inherit;font:inherit");
    const more = make("a", hindi ? "जानकारी" : "Details", "color:#1d4ed8");
    more.href = "/privacy#cookies";
    text.append(more);
    const row = make("div", "", "display:flex;flex-wrap:wrap;gap:8px");
    row.append(button(hindi ? "नहीं" : "No thanks", "essential"), button(hindi ? "हाँ, ठीक है" : "Allow", "analytics"));
    bar.append(text, row);
    document.body.append(bar);
    // In the driving game the question must not cover the pedals: starting to play closes it, and the next visit asks again.
    if (path === "/raipur") document.addEventListener("click", (e) => { if (bar && !bar.contains(e.target)) bar.remove(); });
  }

  for (const b of document.querySelectorAll("button[data-cookies]")) b.addEventListener("click", () => choose(b.dataset.cookies));
  show();
  if (read() === "analytics") loadTags();
  else if (!read() && !refused && !navigator.webdriver && !PRIVATE.includes(path) && path !== "/privacy") ask();
})();
