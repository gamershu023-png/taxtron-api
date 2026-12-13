/**
 * Belvoid Studio — Update checker (`desktop/update-checker.js`)
 *
 * Reads the release manifest (`desktop/version.json`, also served by `/api/desktop-version`):
 *   { latestVersion, minSupportedVersion, releaseDate, title, highlights[], downloadUrl, mandatory }
 * - Silent check on launch and every 6 hours; any network failure is ignored (offline-safe)
 * - "Belvoid Studio Update Available" modal with version badge and release notes
 * - "Update Now" opens the download; "Remind Me Later" remembers the dismissed version
 *   (not offered when the update is mandatory or this build is below minSupportedVersion)
 * - Manual "Help → Check for Updates" always reports a result
 */

import { openModal } from "./belvoid-shell.js";
import { isTauriRuntime, openExternalUrl } from "./tauri-bridge.js";

export const MANIFEST_URLS = [
  "https://belvoid.com/desktop/version.json",
  "https://belvoid.com/api/desktop-version",
  "https://taxtron.in/desktop/version.json"
];
export const DEFAULT_DOWNLOAD_URL = "https://belvoid.com/desktop/";
const DISMISSED_KEY = "belvoid_update_dismissed";
const LAST_CHECK_KEY = "belvoid_update_last_check";
const RECHECK_MS = 6 * 60 * 60 * 1000;

/** Compare dotted versions (1.10.0 > 1.9.3); pre-release suffixes sort before the release. */
export function compareVersions(a, b) {
  const parse = (v) => {
    const [core, pre = ""] = String(v || "0").trim().replace(/^v/i, "").split("-", 2);
    return { nums: core.split(".").map((n) => parseInt(n, 10) || 0), pre };
  };
  const x = parse(a);
  const y = parse(b);
  for (let i = 0; i < Math.max(x.nums.length, y.nums.length, 3); i++) {
    const d = (x.nums[i] || 0) - (y.nums[i] || 0);
    if (d !== 0) return d > 0 ? 1 : -1;
  }
  if (x.pre === y.pre) return 0;
  if (!x.pre) return 1;
  if (!y.pre) return -1;
  return x.pre > y.pre ? 1 : -1;
}

// Only our own site or GitHub may be offered as the download page, so a tampered or spoofed
// manifest cannot send people to a look-alike installer.
const TRUSTED_DOWNLOAD_HOSTS = /^(belvoid\.com|www\.belvoid\.com|taxtron\.in|www\.taxtron\.in|github\.com)$/i;

export function isTrustedDownloadUrl(raw) {
  try {
    const u = new URL(String(raw || "").trim());
    return u.protocol === "https:" && !u.username && !u.password && !u.port && TRUSTED_DOWNLOAD_HOSTS.test(u.hostname);
  } catch {
    return false;
  }
}

/** Validate and normalize a manifest object; returns null when unusable. */
export function normalizeManifest(raw) {
  if (!raw || typeof raw !== "object") return null;
  const latest = String(raw.latestVersion || "").trim();
  if (!/^\d+\.\d+\.\d+([-.][0-9A-Za-z.]+)?$/.test(latest)) return null;
  const url = String(raw.downloadUrl || "").trim();
  return {
    latestVersion: latest,
    minSupportedVersion: /^\d+\.\d+\.\d+/.test(String(raw.minSupportedVersion || "")) ? String(raw.minSupportedVersion) : "0.0.0",
    releaseDate: String(raw.releaseDate || ""),
    title: String(raw.title || `Belvoid Studio ${latest}`).slice(0, 120),
    highlights: (Array.isArray(raw.highlights) ? raw.highlights : []).map((h) => String(h).slice(0, 240)).slice(0, 12),
    downloadUrl: isTrustedDownloadUrl(url) ? url : DEFAULT_DOWNLOAD_URL,
    mandatory: Boolean(raw.mandatory)
  };
}

/** Decide what to show for the installed `current` version. */
export function evaluateUpdate(manifest, current, dismissedVersion = "") {
  if (!manifest) return { available: false };
  const newer = compareVersions(manifest.latestVersion, current) > 0;
  const belowMin = compareVersions(current, manifest.minSupportedVersion) < 0;
  const mandatory = newer && (manifest.mandatory || belowMin);
  const snoozed = !mandatory && dismissedVersion && compareVersions(dismissedVersion, manifest.latestVersion) >= 0;
  return { available: newer, mandatory, belowMin, snoozed: Boolean(snoozed) };
}

async function fetchManifest(fetchWithTimeout) {
  const urls = isTauriRuntime() ? MANIFEST_URLS : ["version.json", ...MANIFEST_URLS];
  let lastErr = null;
  for (const url of urls) {
    try {
      const sep = url.includes("?") ? "&" : "?";
      const res = await fetchWithTimeout(`${url}${sep}t=${Date.now()}`, { cache: "no-store", headers: { Accept: "application/json" } }, 8000);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const m = normalizeManifest(await res.json());
      if (m) return m;
      throw new Error("Invalid manifest");
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("No manifest source reachable");
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

export function installUpdateChecker(host) {
  let showing = false;

  const showUpdateModal = (manifest, current, verdict) => {
    if (showing) return;
    showing = true;
    const notes = manifest.highlights.length
      ? `<ul class="bv-update-notes">${manifest.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>`
      : "<p class=\"bv-muted\">Performance and stability improvements.</p>";
    const actions = [];
    if (!verdict.mandatory) {
      actions.push({
        id: "bvUpdLater",
        label: "Remind Me Later",
        onClick: () => {
          try {
            localStorage.setItem(DISMISSED_KEY, manifest.latestVersion);
          } catch {
            // storage unavailable: the reminder will reappear next launch
          }
        }
      });
    }
    actions.push({
      id: "bvUpdNow",
      label: "Update Now",
      kind: "primary",
      onClick: async () => {
        try {
          await openExternalUrl(manifest.downloadUrl);
        } catch (err) {
          host.showToast(`Could not open the download page: ${err?.message || err}`, "error");
        }
        return verdict.mandatory ? false : undefined;
      }
    });
    openModal({
      title: "Belvoid Studio Update Available",
      subtitle: manifest.title,
      wide: false,
      dismissible: !verdict.mandatory,
      className: "bv-update-modal",
      bodyHtml: `
        <div class="bv-update-head">
          <span class="bv-ver-badge old">v${esc(current)}</span>
          <span class="bv-ver-arrow">→</span>
          <span class="bv-ver-badge new">v${esc(manifest.latestVersion)}</span>
          ${manifest.releaseDate ? `<span class="bv-muted">Released ${esc(manifest.releaseDate)}</span>` : ""}
        </div>
        ${verdict.mandatory ? `<div class="bv-update-mandatory">${verdict.belowMin ? `This version is no longer supported (minimum v${esc(manifest.minSupportedVersion)}).` : "This is a required update."} Your projects are auto-saved; install the update to keep working.</div>` : ""}
        <h4 class="bv-update-h">What's new</h4>
        ${notes}`,
      actions,
      onClose: () => {
        showing = false;
      }
    });
  };

  /**
   * Check for updates. `manual` reports every outcome (up to date / offline);
   * silent checks only surface a modal when there is something to install.
   */
  const check = async ({ manual = false } = {}) => {
    const current = host.appVersion || "0.0.0";
    let manifest;
    try {
      manifest = await fetchManifest(host.fetchWithTimeout);
    } catch (err) {
      if (manual) host.showToast("Couldn't reach the update server. You can keep working offline.", "error");
      return { ok: false, error: String(err?.message || err) };
    }
    try {
      localStorage.setItem(LAST_CHECK_KEY, String(Date.now()));
    } catch {
      // ignore
    }
    let dismissed = "";
    try {
      dismissed = manual ? "" : localStorage.getItem(DISMISSED_KEY) || "";
    } catch {
      dismissed = "";
    }
    const verdict = evaluateUpdate(manifest, current, dismissed);
    const badge = document.getElementById("bvVersionBadge");
    if (badge) {
      badge.classList.toggle("has-update", verdict.available);
      badge.title = verdict.available ? `Update available: v${manifest.latestVersion}` : `Belvoid Studio v${current} (latest)`;
    }
    if (verdict.available && (manual || !verdict.snoozed)) {
      showUpdateModal(manifest, current, verdict);
    } else if (manual) {
      host.showToast(`You're on the latest version (v${current}).`);
    }
    return { ok: true, manifest, ...verdict };
  };

  // Silent background checks (desktop app only: the web preview is always current).
  if (isTauriRuntime()) {
    setTimeout(() => check().catch(() => {}), 4000);
    setInterval(() => {
      if (navigator.onLine !== false) check().catch(() => {});
    }, RECHECK_MS);
    window.addEventListener("online", () => {
      let last = 0;
      try {
        last = Number(localStorage.getItem(LAST_CHECK_KEY)) || 0;
      } catch {
        last = 0;
      }
      if (Date.now() - last > RECHECK_MS) check().catch(() => {});
    });
  }

  document.getElementById("bvVersionBadge")?.addEventListener("click", () => check({ manual: true }));
  return { check };
}

/**
 * Browser preview only: show a slim "Download Belvoid Studio vX" banner driven by the same
 * `version.json` manifest, so the web page and the installer links never drift apart.
 */
export async function installWebDownloadBanner(host) {
  if (isTauriRuntime()) return null;
  const banner = document.getElementById("bvWebBanner");
  if (!banner) return null;
  const KEY = "belvoid_web_banner_hidden";
  try {
    if (sessionStorage.getItem(KEY) === "1") return null;
  } catch {
    // ignore
  }
  let manifest = null;
  try {
    manifest = await fetchManifest(host.fetchWithTimeout);
  } catch {
    manifest = null;
  }
  const text = document.getElementById("bvWebBannerText");
  const link = document.getElementById("bvWebBannerLink");
  if (manifest) {
    if (text) text.textContent = `Browser preview · get ${manifest.title || `Belvoid Studio ${manifest.latestVersion}`} for Windows for 0-credit local 4K renders.`;
    if (link) {
      link.href = manifest.downloadUrl;
      link.textContent = `Download v${manifest.latestVersion}`;
    }
  }
  banner.hidden = false;
  document.body.classList.add("bv-has-banner");
  document.getElementById("bvWebBannerClose")?.addEventListener("click", () => {
    banner.hidden = true;
    document.body.classList.remove("bv-has-banner");
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // ignore
    }
  });
  return manifest;
}
