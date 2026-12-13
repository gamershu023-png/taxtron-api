/* Belvoid cookie consent.
   Essential storage (sign-in session, preferences) always works. Google Analytics is NOT loaded
   and the Google Tag Manager container (GTM-N37FWR27) are NOT loaded
   until the visitor chooses "Allow analytics". GTM is not loaded inside the /edit and /desktop
   app shells. A browser Global Privacy Control signal counts as
   "no" and no banner is shown. The choice is kept in localStorage under belvoid_consent_v1
   ("analytics" or "essential"). /cookies has a button that reopens the choice:
   window.belvoidConsent.open(). */
(function () {
  var KEY = "belvoid_consent_v1";
  var GA_ID = "G-RYE7JTKQTB";
  var GTM_ID = "GTM-N37FWR27";
  var loaded = false;

  function get() {
    try { return localStorage.getItem(KEY) || ""; } catch (e) { return ""; }
  }
  function set(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }
  function gpc() {
    return navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
  }

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "update", { analytics_storage: "granted" });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    if (!/^\/(edit|desktop)(\/|$)/.test(location.pathname)) loadTagManager();
  }

  // Google Tag Manager container, same as on the old Taxtron site. Only runs after consent.
  function loadTagManager() {
    if (window.belvoidGtmLoaded) return;
    window.belvoidGtmLoaded = true;
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    window.gtag("js", new Date());
    var t = document.createElement("script");
    t.async = true;
    t.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    document.head.appendChild(t);
  }

  function clearAnalyticsCookies() {
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (/^_ga/.test(name)) {
        var host = location.hostname.replace(/^www\./, "");
        ["", "; domain=" + host, "; domain=." + host].forEach(function (d) {
          document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
        });
      }
    });
  }

  function choose(v) {
    set(v);
    var bar = document.getElementById("belvoidConsent");
    if (bar) bar.remove();
    if (v === "analytics") loadAnalytics();
    else {
      clearAnalyticsCookies();
      if (loaded) location.reload();
    }
  }

  function css() {
    if (document.getElementById("belvoidConsentCss")) return;
    var st = document.createElement("style");
    st.id = "belvoidConsentCss";
    st.textContent =
      "#belvoidConsent{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483647;max-width:640px;margin:0 auto;" +
      "background:#15130f;color:#ece2cc;border:1px solid rgba(236,226,204,.18);border-radius:14px;padding:16px 18px;" +
      "font:15px/1.5 Geist,system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.45)}" +
      "#belvoidConsent p{margin:0 0 12px;color:#b9ae97}#belvoidConsent a{color:#ece2cc}" +
      "#belvoidConsent .bc-row{display:flex;flex-wrap:wrap;gap:8px}" +
      "#belvoidConsent button{font:inherit;cursor:pointer;border-radius:999px;padding:8px 16px;border:1px solid rgba(236,226,204,.3);background:transparent;color:#ece2cc}" +
      "#belvoidConsent button.bc-yes{background:#ece2cc;color:#0c0b0a;border-color:#ece2cc}";
    document.head.appendChild(st);
  }

  function open() {
    if (document.getElementById("belvoidConsent")) return;
    css();
    var bar = document.createElement("div");
    bar.id = "belvoidConsent";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", "Cookie choice");
    bar.innerHTML =
      "<p>We use essential storage to keep you signed in. With your OK we also use Google Analytics (through Google Tag Manager) to count visits " +
      "and see which pages help. No ads, and we never sell your data. <a href=\"/cookies\">Cookie policy</a></p>" +
      "<div class=\"bc-row\"><button type=\"button\" class=\"bc-yes\">Allow analytics</button>" +
      "<button type=\"button\" class=\"bc-no\">Essential only</button></div>";
    bar.querySelector(".bc-yes").addEventListener("click", function () { choose("analytics"); });
    bar.querySelector(".bc-no").addEventListener("click", function () { choose("essential"); });
    (document.body || document.documentElement).appendChild(bar);
  }

  window.belvoidConsent = { open: open, get: get, choose: choose };

  var current = get();
  if (current === "analytics" && !gpc()) loadAnalytics();
  else if (!current) {
    if (gpc()) set("essential");
    else if (/^\/cookies\/?$/.test(location.pathname)) { /* the page has its own buttons */ }
    else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", open);
    else open();
  }
})();
