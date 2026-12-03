/**
 * Taxtron Desktop NLE — Firebase Auth & Live Prepaid Credit Wallet (`desktop/firebase-wallet.js`)
 *
 * Connects to `taxtron-ai` Firebase Auth & Firestore `users/{uid}/wallet/main` when online.
 * Inside Tauri v2 WebView2, uses native system-browser handoff (`tauri-plugin-opener` + `127.0.0.1`
 * loopback callback -> `signInWithCredential` / `signInWithCustomToken`) so Google Sign-In never
 * fails with `auth/popup-blocked`. Also supports `signInWithRedirect` + `getRedirectResult` cleanly.
 * Gracefully degrades to offline mode so all local NLE editing & FFmpeg rendering work 100% offline.
 */

import { isTauriRuntime, startDesktopGoogleAuth } from "./tauri-bridge.js";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAi0b3zJoFQBt_9izjsbJTLvQh3ZQoOpuI",
  authDomain: "taxtron-ai.firebaseapp.com",
  projectId: "taxtron-ai",
  storageBucket: "taxtron-ai.firebasestorage.app",
  appId: "1:1009675616284:web:27c8e67f2107d9a4255fd9"
};

export const AI_API_BASE = "https://taxtron.in/api";
export const DESKTOP_AUTH_HANDOFF_URL = "https://taxtron.in/studio/auth";

const POPUP_FALLBACK_CODES = new Set([
  "auth/popup-blocked",
  "auth/operation-not-supported-in-this-environment",
  "auth/cancelled-popup-request",
  "auth/unauthorized-domain"
]);

export class FirebaseWalletClient {
  constructor() {
    this.ready = false;
    this.offline = false;
    this.auth = null;
    this.db = null;
    this.googleProvider = null;
    this.sdk = null;
    this.user = null;
    this.signInPending = false;
    this.wallet = {
      balance: null,
      lifetimePurchased: 0,
      ultraUnlocked: false,
      styleProfile: {}
    };
    this.unsubWallet = null;
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    const snapshot = {
      ready: this.ready,
      offline: this.offline,
      signInPending: this.signInPending,
      user: this.user
        ? {
            uid: this.user.uid,
            email: this.user.email || "",
            displayName: this.user.displayName || "Creator"
          }
        : null,
      wallet: { ...this.wallet }
    };
    for (const fn of this.listeners) {
      try {
        fn(snapshot);
      } catch (err) {
        console.error("[FirebaseWallet] Listener error:", err);
      }
    }
  }

  async init() {
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      this.offline = true;
      this.emit();
      return;
    }

    try {
      const [appMod, authMod, fsMod] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js"),
        import("https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js")
      ]);

      const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(FIREBASE_CONFIG);
      this.auth = authMod.getAuth(app);
      this.db = fsMod.getFirestore(app);
      this.googleProvider = new authMod.GoogleAuthProvider();
      this.googleProvider.setCustomParameters({ prompt: "select_account" });
      this.sdk = { authMod, fsMod };
      this.ready = true;
      this.offline = false;

      if (typeof authMod.setPersistence === "function" && authMod.browserLocalPersistence) {
        try {
          await authMod.setPersistence(this.auth, authMod.browserLocalPersistence);
        } catch (persistErr) {
          console.warn("[FirebaseWallet] Persistence fallback:", persistErr?.message || persistErr);
        }
      }

      authMod.onAuthStateChanged(this.auth, (user) => {
        this.user = user || null;
        this.attachWalletListener();
        this.emit();
      });

      // Complete any pending signInWithRedirect flow (browser preview or redirect fallback)
      if (typeof authMod.getRedirectResult === "function") {
        authMod
          .getRedirectResult(this.auth)
          .then((res) => {
            if (res && res.user) {
              this.user = res.user;
              this.attachWalletListener();
              this.emit();
            }
          })
          .catch((redirErr) => {
            if (redirErr && redirErr.code !== "auth/null-user") {
              console.warn("[FirebaseWallet] Redirect result notice:", redirErr?.message || redirErr);
            }
          });
      }
    } catch (err) {
      console.warn("[FirebaseWallet] Running in offline mode:", err?.message || err);
      this.offline = true;
      this.ready = false;
      this.emit();
    }
  }

  attachWalletListener() {
    if (this.unsubWallet) {
      this.unsubWallet();
      this.unsubWallet = null;
    }

    if (!this.user || !this.db || !this.sdk) {
      this.wallet = { balance: null, lifetimePurchased: 0, ultraUnlocked: false, styleProfile: {} };
      return;
    }

    const { doc, onSnapshot } = this.sdk.fsMod;
    const walletRef = doc(this.db, "users", this.user.uid, "wallet", "main");
    this.unsubWallet = onSnapshot(
      walletRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() || {};
          this.wallet = {
            balance: Number.isFinite(Number(data.balance)) ? Number(data.balance) : 30,
            lifetimePurchased: Number(data.lifetimePurchased) || 0,
            ultraUnlocked: Boolean(data.ultraUnlocked),
            styleProfile: data.styleProfile && typeof data.styleProfile === "object" ? data.styleProfile : {}
          };
        } else {
          // New users receive 30 free signup credits automatically on first server reservation
          this.wallet = {
            balance: 30,
            lifetimePurchased: 0,
            ultraUnlocked: false,
            styleProfile: {}
          };
        }
        this.emit();
      },
      (err) => {
        console.warn("[FirebaseWallet] Wallet snapshot warning:", err?.message || err);
      }
    );
  }

  async signInViaDesktopBrowser() {
    const { GoogleAuthProvider, signInWithCredential, signInWithCustomToken } = this.sdk.authMod;
    const callbackData = await startDesktopGoogleAuth(DESKTOP_AUTH_HANDOFF_URL);

    if (!callbackData || typeof callbackData !== "object") {
      throw new Error("Browser sign-in did not return an authentication credential.");
    }

    let userCred;
    if (callbackData.customToken && typeof signInWithCustomToken === "function") {
      userCred = await signInWithCustomToken(this.auth, callbackData.customToken);
    } else if (callbackData.idToken || callbackData.accessToken) {
      const googleCred = GoogleAuthProvider.credential(
        callbackData.idToken || null,
        callbackData.accessToken || null
      );
      userCred = await signInWithCredential(this.auth, googleCred);
    } else {
      throw new Error("No Google OAuth token received from browser sign-in.");
    }

    this.user = userCred.user;
    this.attachWalletListener();
    this.emit();
    return this.user;
  }

  async signIn({ preferRedirect = false } = {}) {
    if (!this.ready) await this.init();
    if (!this.auth || !this.sdk) {
      throw new Error("Offline mode: connect to the internet to sign in to Taxtron Cloud AI.");
    }
    if (this.signInPending) {
      return null;
    }

    const { signInWithPopup, signInWithRedirect } = this.sdk.authMod;
    this.signInPending = true;
    this.emit();

    try {
      // 1. Inside Tauri v2 Desktop WebView2: always use system browser handoff + 127.0.0.1 loopback
      //    so Google Sign-In never hits `auth/popup-blocked` or WebView `disallowed_useragent`.
      if (isTauriRuntime()) {
        try {
          return await this.signInViaDesktopBrowser();
        } catch (desktopErr) {
          const msg = String(desktopErr?.message || desktopErr || "");
          const missingCommand = /command\s+start_desktop_google_auth\s+not\s+found/i.test(msg);
          if (!missingCommand) {
            throw desktopErr;
          }
          // Legacy Tauri binary fallback: avoid signInWithPopup and use redirect cleanly
          await signInWithRedirect(this.auth, this.googleProvider);
          return null;
        }
      }

      // 2. Standard web browser preview: prefer popup with automatic signInWithRedirect fallback
      if (preferRedirect) {
        await signInWithRedirect(this.auth, this.googleProvider);
        return null;
      }

      try {
        const cred = await signInWithPopup(this.auth, this.googleProvider);
        this.user = cred.user;
        this.attachWalletListener();
        this.emit();
        return this.user;
      } catch (popupErr) {
        if (popupErr && POPUP_FALLBACK_CODES.has(popupErr.code)) {
          await signInWithRedirect(this.auth, this.googleProvider);
          return null;
        }
        throw popupErr;
      }
    } finally {
      this.signInPending = false;
      this.emit();
    }
  }

  async signOut() {
    if (!this.auth || !this.sdk) return;
    await this.sdk.authMod.signOut(this.auth);
    this.user = null;
    this.attachWalletListener();
    this.emit();
  }

  async getBearerToken() {
    if (!this.user || typeof this.user.getIdToken !== "function") return "";
    return this.user.getIdToken();
  }

  applyServerWalletUpdate(walletPayload, styleProfile = null) {
    if (walletPayload && Number.isFinite(Number(walletPayload.balance))) {
      this.wallet.balance = Number(walletPayload.balance);
    }
    if (styleProfile && typeof styleProfile === "object") {
      this.wallet.styleProfile = styleProfile;
    }
    this.emit();
  }
}
