/* Google sign-in for the Proof recorder (Firebase Auth, loaded lazily from gstatic like the rest of
   the site). The page has no header Sign in button, so site.js never starts its own Firebase app. */
const FIREBASE_VERSION = "10.12.5";
const firebaseConfig = {
  apiKey: "AIzaSyAi0b3zJoFQBt_9izjsbJTLvQh3ZQoOpuI",
  authDomain: "taxtron-ai.firebaseapp.com",
  projectId: "taxtron-ai",
  storageBucket: "taxtron-ai.firebasestorage.app",
  messagingSenderId: "1009675616284",
  appId: "1:1009675616284:web:27c8e67f2107d9a4255fd9"
};

let ready = null;
export function loadAuth() {
  if (ready) return ready;
  ready = (async () => {
    const base = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;
    const [appMod, authMod] = await Promise.all([import(`${base}/firebase-app.js`), import(`${base}/firebase-auth.js`)]);
    const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(firebaseConfig);
    const auth = authMod.getAuth(app);
    const provider = new authMod.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    return { auth, provider, fb: authMod };
  })().catch((err) => {
    ready = null;
    throw err;
  });
  return ready;
}

export async function onUser(cb) {
  const { auth, fb } = await loadAuth();
  return fb.onAuthStateChanged(auth, cb);
}

export async function signIn() {
  const { auth, provider, fb } = await loadAuth();
  try {
    return (await fb.signInWithPopup(auth, provider)).user;
  } catch (err) {
    // Phones that block pop-ups: fall back to a full-page redirect.
    if (err && (err.code === "auth/popup-blocked" || err.code === "auth/operation-not-supported-in-this-environment")) {
      await fb.signInWithRedirect(auth, provider);
      return null;
    }
    throw err;
  }
}

export async function signOut() {
  const { auth, fb } = await loadAuth();
  return fb.signOut(auth);
}

export async function idToken() {
  const { auth } = await loadAuth();
  return auth.currentUser ? auth.currentUser.getIdToken() : "";
}
