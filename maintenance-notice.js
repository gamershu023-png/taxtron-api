/* ============================================================================
   Belvoid (belvoid.com) · Taxtron — Auto-Expiring V1.0 Scheduled Upgrade & Payment Notice
   Displays strictly before 2026-12-23T11:11:00+05:30 (Dec 23, 2026 11:11 AM IST).
   Self-contained, zero external dependencies, Shadow-DOM isolated, session-persisted.
   ============================================================================ */
(function () {
  "use strict";

  var EXPIRES_ISO = "2026-12-23T11:11:00+05:30";
  var EXPIRES_AT_MS = Date.parse(EXPIRES_ISO);
  var STORAGE_KEY = "taxtron_v1_notice_dismissed_20261223";
  var HOST_ID = "taxtron-v1-maintenance-notice";
  var NOTICE_COPY =
    "Scheduled Upgrade Notice: Belvoid & Taxtron (especially Taxtron AI Video Studio at /edit) is under active V1.0 development until December 23, 2026 at 11:11 AM IST. Features may change during this window\u2014please proceed with any payments at your own risk.";

  function isExpired() {
    return !Number.isFinite(EXPIRES_AT_MS) || Date.now() >= EXPIRES_AT_MS;
  }

  function isDismissedThisSession() {
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function markDismissedThisSession() {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch (_) {
      // Ignore storage restrictions in private browsing
    }
  }

  function isEditStudioPage() {
    try {
      var p = String(window.location.pathname || "").toLowerCase();
      return p === "/edit" || p.indexOf("/edit/") === 0;
    } catch (_) {
      return false;
    }
  }

  function mountNotice() {
    if (isExpired() || isDismissedThisSession()) return;
    if (!document.body || document.getElementById(HOST_ID)) return;

    var onEdit = isEditStudioPage();
    var host = document.createElement("div");
    host.id = HOST_ID;
    host.setAttribute("data-expires", EXPIRES_ISO);
    host.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483000;";

    var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;

    var styles = [
      ":host, * { box-sizing: border-box; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }",
      "@keyframes txSlideIn { from { opacity: 0; transform: translate(-50%, 10px) scale(0.985); } to { opacity: 1; transform: translate(-50%, 0) scale(1); } }",
      "@keyframes txDropIn { from { opacity: 0; transform: translate(-50%, -12px) scale(0.985); } to { opacity: 1; transform: translate(-50%, 0) scale(1); } }",
      ".tx-card {",
      "  position: fixed;",
      "  left: 50%;",
      "  transform: translateX(-50%);",
      "  pointer-events: auto;",
      "  background: rgba(11, 18, 32, 0.94);",
      "  color: #eef4fc;",
      "  border: 1px solid rgba(245, 165, 36, 0.42);",
      "  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.48), 0 0 0 1px rgba(56, 214, 196, 0.14) inset;",
      "  backdrop-filter: blur(16px);",
      "  -webkit-backdrop-filter: blur(16px);",
      "  border-radius: 14px;",
      "}",
      ".tx-card.tx-edit {",
      "  top: 66px;",
      "  width: min(560px, calc(100vw - 24px));",
      "  padding: 16px 18px;",
      "  border-color: rgba(245, 165, 36, 0.62);",
      "  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(245, 165, 36, 0.22) inset;",
      "  animation: txDropIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) forwards;",
      "}",
      ".tx-card.tx-banner {",
      "  bottom: max(14px, env(safe-area-inset-bottom));",
      "  width: min(920px, calc(100vw - 24px));",
      "  padding: 12px 15px;",
      "  animation: txSlideIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) forwards;",
      "}",
      ".tx-row {",
      "  display: flex;",
      "  align-items: center;",
      "  gap: 12px;",
      "}",
      ".tx-edit .tx-row {",
      "  flex-direction: column;",
      "  align-items: stretch;",
      "  gap: 12px;",
      "}",
      ".tx-head {",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: space-between;",
      "  gap: 10px;",
      "}",
      ".tx-pill {",
      "  display: inline-flex;",
      "  align-items: center;",
      "  gap: 7px;",
      "  font-size: 11px;",
      "  font-weight: 700;",
      "  letter-spacing: 0.04em;",
      "  text-transform: uppercase;",
      "  color: #fbbf24;",
      "  background: rgba(245, 165, 36, 0.14);",
      "  border: 1px solid rgba(245, 165, 36, 0.34);",
      "  border-radius: 999px;",
      "  padding: 3px 10px;",
      "  white-space: nowrap;",
      "}",
      ".tx-dot {",
      "  width: 7px;",
      "  height: 7px;",
      "  border-radius: 50%;",
      "  background: #f5a524;",
      "  box-shadow: 0 0 8px rgba(245, 165, 36, 0.9);",
      "  flex-shrink: 0;",
      "}",
      ".tx-body {",
      "  flex: 1;",
      "  min-width: 0;",
      "  margin: 0;",
      "  font-size: 13px;",
      "  line-height: 1.48;",
      "  color: #dbe6f5;",
      "}",
      ".tx-edit .tx-body {",
      "  font-size: 13.5px;",
      "  line-height: 1.54;",
      "}",
      ".tx-body strong { color: #ffffff; font-weight: 700; }",
      ".tx-actions {",
      "  display: flex;",
      "  align-items: center;",
      "  gap: 8px;",
      "  flex-shrink: 0;",
      "}",
      ".tx-edit .tx-actions {",
      "  justify-content: space-between;",
      "  padding-top: 2px;",
      "}",
      ".tx-meta {",
      "  font-size: 11.5px;",
      "  color: #93a7c2;",
      "}",
      ".tx-btn {",
      "  appearance: none;",
      "  border: 0;",
      "  border-radius: 9px;",
      "  background: linear-gradient(135deg, #f5a524, #fbbf24);",
      "  color: #0b1220;",
      "  font-size: 12.5px;",
      "  font-weight: 700;",
      "  padding: 8px 14px;",
      "  cursor: pointer;",
      "  white-space: nowrap;",
      "  transition: transform 0.14s ease, filter 0.14s ease;",
      "}",
      ".tx-btn:hover { filter: brightness(1.06); transform: translateY(-1px); }",
      ".tx-btn:focus-visible, .tx-close:focus-visible { outline: 2px solid #38d6c4; outline-offset: 2px; }",
      ".tx-close {",
      "  appearance: none;",
      "  background: rgba(255, 255, 255, 0.08);",
      "  color: #c5d4e8;",
      "  border: 1px solid rgba(255, 255, 255, 0.14);",
      "  border-radius: 8px;",
      "  width: 30px;",
      "  height: 30px;",
      "  display: inline-flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  font-size: 16px;",
      "  line-height: 1;",
      "  cursor: pointer;",
      "  flex-shrink: 0;",
      "}",
      ".tx-close:hover { background: rgba(255, 255, 255, 0.16); color: #ffffff; }",
      "@media (max-width: 680px) {",
      "  .tx-card.tx-edit { top: 58px; padding: 14px; }",
      "  .tx-card.tx-banner { padding: 11px 12px; }",
      "  .tx-banner .tx-row { flex-direction: column; align-items: stretch; gap: 10px; }",
      "  .tx-banner .tx-actions { justify-content: flex-end; }",
      "  .tx-edit .tx-actions { flex-direction: column-reverse; align-items: stretch; }",
      "  .tx-btn { width: 100%; text-align: center; padding: 9px 14px; }",
      "}",
      "@media (prefers-reduced-motion: reduce) {",
      "  .tx-card.tx-edit, .tx-card.tx-banner { animation: none; }",
      "  .tx-btn { transition: none; }",
      "}"
    ].join("\n");

    var styleEl = document.createElement("style");
    styleEl.textContent = styles;
    root.appendChild(styleEl);

    var card = document.createElement("aside");
    card.className = "tx-card " + (onEdit ? "tx-edit" : "tx-banner");
    card.setAttribute("role", onEdit ? "dialog" : "status");
    card.setAttribute("aria-live", "polite");
    card.setAttribute("aria-label", "Scheduled V1.0 Upgrade Notice");

    if (onEdit) {
      card.innerHTML =
        '<div class="tx-row">' +
        '  <div class="tx-head">' +
        '    <span class="tx-pill"><span class="tx-dot"></span>V1.0 Active Development</span>' +
        '    <button type="button" class="tx-close" aria-label="Dismiss upgrade notice">&times;</button>' +
        "  </div>" +
        '  <p class="tx-body"><strong>Scheduled Upgrade Notice:</strong> Taxtron (especially Taxtron AI Video Studio at /edit) is under active V1.0 development until December 23, 2026 at 11:11 AM IST. Features may change during this window\u2014please proceed with any payments at your own risk.</p>' +
        '  <div class="tx-actions">' +
        '    <span class="tx-meta">Auto-clears Dec 23, 2026 \u2022 11:11 AM IST</span>' +
        '    <button type="button" class="tx-btn">I Understand</button>' +
        "  </div>" +
        "</div>";
    } else {
      card.innerHTML =
        '<div class="tx-row">' +
        '  <span class="tx-pill"><span class="tx-dot"></span>V1.0 Upgrade</span>' +
        '  <p class="tx-body"><strong>Scheduled Upgrade Notice:</strong> Taxtron (especially Taxtron AI Video Studio at /edit) is under active V1.0 development until December 23, 2026 at 11:11 AM IST. Features may change during this window\u2014please proceed with any payments at your own risk.</p>' +
        '  <div class="tx-actions">' +
        '    <button type="button" class="tx-btn">I Understand</button>' +
        '    <button type="button" class="tx-close" aria-label="Dismiss upgrade notice">&times;</button>' +
        "  </div>" +
        "</div>";
    }

    root.appendChild(card);
    document.body.appendChild(host);

    var expiryTimer = null;

    function removeNotice(persistSession) {
      if (expiryTimer !== null) {
        clearTimeout(expiryTimer);
        expiryTimer = null;
      }
      document.removeEventListener("keydown", onKeyDown);
      if (persistSession) markDismissedThisSession();
      if (host.parentNode) host.parentNode.removeChild(host);
    }

    function onKeyDown(evt) {
      if (evt.key === "Escape") removeNotice(true);
    }

    var okBtn = card.querySelector(".tx-btn");
    var closeBtn = card.querySelector(".tx-close");
    if (okBtn) okBtn.addEventListener("click", function () { removeNotice(true); });
    if (closeBtn) closeBtn.addEventListener("click", function () { removeNotice(true); });
    document.addEventListener("keydown", onKeyDown);

    // Live auto-expiry without reload if the tab stays open past Dec 23, 2026 11:11:00 AM IST
    var remainingMs = EXPIRES_AT_MS - Date.now();
    if (remainingMs > 0 && remainingMs <= 2147483647) {
      expiryTimer = setTimeout(function () {
        removeNotice(false);
      }, remainingMs);
    }

    // Keep NOTICE_COPY referenced for diagnostic clarity
    card.setAttribute("data-notice-text", NOTICE_COPY);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountNotice, { once: true });
  } else {
    mountNotice();
  }
})();
