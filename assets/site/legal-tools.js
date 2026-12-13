/* Tools on /cookies (change analytics choice) and /your-data (download or delete your account).
   Uses the shared Firebase loader from site.js (window.belvoidLoadAccount). */

const $ = (id) => document.getElementById(id);

/* ---------- /cookies ---------- */
function initConsentButtons() {
  const state = $("consentState");
  if (!state) return;
  const label = () => {
    const v = window.belvoidConsent?.get?.() || "";
    state.textContent = v === "analytics" ? "Analytics allowed" : v === "essential" ? "Essential only" : "Not chosen yet";
  };
  document.querySelectorAll("[data-consent]").forEach((btn) =>
    btn.addEventListener("click", () => {
      window.belvoidConsent?.choose?.(btn.dataset.consent);
      label();
    })
  );
  label();
  setTimeout(label, 500);
}

/* ---------- /your-data ---------- */
const CONFIRM = "DELETE MY ACCOUNT";

async function waitForLoader(ms = 4000) {
  const start = Date.now();
  while (!window.belvoidLoadAccount && Date.now() - start < ms) await new Promise((r) => setTimeout(r, 50));
  return window.belvoidLoadAccount ? window.belvoidLoadAccount() : null;
}

async function callAccount(user, body) {
  const token = await user.getIdToken(true);
  const res = await fetch("/api/account", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status}).`);
    err.code = data.code;
    throw err;
  }
  return data;
}

async function initDataTools() {
  if (!$("dataTools")) return;
  const status = $("dataStatus");
  const say = (t) => (status.textContent = t);
  const acct = await waitForLoader();
  if (!acct) {
    say("Sign-in could not load. Check your connection or content blocker, or email us instead.");
    return;
  }
  const { fb, auth, provider } = acct;
  let current = null;

  const signIn = async () => {
    try {
      await fb.signInWithPopup(auth, provider);
    } catch (err) {
      if (err?.code !== "auth/popup-closed-by-user") say("Sign-in did not finish. Please try again.");
    }
  };
  $("dataSignIn").addEventListener("click", signIn);

  fb.onAuthStateChanged(auth, (user) => {
    current = user;
    $("dataSignedOut").classList.toggle("hidden", Boolean(user));
    $("dataSignedIn").classList.toggle("hidden", !user);
    if (user) $("dataWho").textContent = user.email || user.displayName || "your account";
  });

  $("dataExport").addEventListener("click", async () => {
    if (!current) return;
    say("Preparing your file...");
    try {
      const data = await callAccount(current, { action: "export" });
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `belvoid-data-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      say(`Downloaded ${data.documents?.length || 0} records.`);
    } catch (err) {
      say(err.message);
    }
  });

  const confirmInput = $("dataConfirm");
  const delBtn = $("dataDelete");
  confirmInput.addEventListener("input", () => (delBtn.disabled = confirmInput.value.trim() !== CONFIRM));

  delBtn.addEventListener("click", async () => {
    if (!current || confirmInput.value.trim() !== CONFIRM) return;
    delBtn.disabled = true;
    say("Deleting your account...");
    try {
      let result;
      try {
        result = await callAccount(current, { action: "delete", confirm: CONFIRM });
      } catch (err) {
        if (err.code !== "RECENT_SIGN_IN_REQUIRED") throw err;
        say("For your safety, please sign in once more.");
        await fb.reauthenticateWithPopup(current, provider);
        result = await callAccount(current, { action: "delete", confirm: CONFIRM });
      }
      await fb.signOut(auth).catch(() => {});
      say(`Your account has been deleted.${result.billingRecordsKept ? ` ${result.billingRecordsKept} payment record(s) are kept, unlinked from you, until ${String(result.retainUntil).slice(0, 10)} as tax law requires.` : ""}`);
    } catch (err) {
      say(err.message || "Could not delete the account. Please email us.");
      delBtn.disabled = false;
    }
  });
}

initConsentButtons();
initDataTools();
