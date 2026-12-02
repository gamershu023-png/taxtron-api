/**
 * Lazy Firebase Admin SDK singleton for Taxtron serverless functions.
 * Lives in `api/_lib/` so Vercel treats it as a helper module, not a serverless endpoint.
 *
 * Supported credential env vars (checked in order):
 *   1. FIREBASE_SERVICE_ACCOUNT      (raw JSON or base64-encoded JSON — matches cloud-worker/modal_render.py)
 *   2. FIREBASE_SERVICE_ACCOUNT_JSON (alias)
 *   3. FIREBASE_PROJECT_ID + FIREBASE_CLIENT_EMAIL + FIREBASE_PRIVATE_KEY
 *   4. GOOGLE_APPLICATION_CREDENTIALS (ADC)
 */

const GLOBAL_ADMIN_KEY = "__TAXTRON_FIREBASE_ADMIN_STATE__";

function parseServiceAccountFromEnv(env = process.env) {
  const raw = String(env.FIREBASE_SERVICE_ACCOUNT || env.FIREBASE_SERVICE_ACCOUNT_JSON || "").trim();
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.private_key && typeof parsed.private_key === "string") {
        parsed.private_key = parsed.private_key.replace(/\\n/g, "\n");
      }
      return parsed;
    } catch {
      try {
        const decoded = Buffer.from(raw, "base64").toString("utf8");
        const parsed = JSON.parse(decoded);
        if (parsed && parsed.private_key && typeof parsed.private_key === "string") {
          parsed.private_key = parsed.private_key.replace(/\\n/g, "\n");
        }
        return parsed;
      } catch (err) {
        console.error("[firebase-admin] Failed to parse FIREBASE_SERVICE_ACCOUNT JSON:", err.message);
        return null;
      }
    }
  }

  const projectId = String(env.FIREBASE_PROJECT_ID || "").trim();
  const clientEmail = String(env.FIREBASE_CLIENT_EMAIL || "").trim();
  const privateKey = String(env.FIREBASE_PRIVATE_KEY || "").replace(/\\n/g, "\n").trim();
  if (projectId && clientEmail && privateKey) {
    return {
      project_id: projectId,
      client_email: clientEmail,
      private_key: privateKey
    };
  }

  return null;
}

async function initFirebaseAdmin() {
  if (globalThis[GLOBAL_ADMIN_KEY]?.initialized) {
    return globalThis[GLOBAL_ADMIN_KEY];
  }

  const serviceAccount = parseServiceAccountFromEnv(process.env);
  const hasAdc = Boolean(String(process.env.GOOGLE_APPLICATION_CREDENTIALS || "").trim());

  if (!serviceAccount && !hasAdc) {
    return { initialized: false, app: null, db: null, auth: null };
  }

  try {
    const appMod = await import("firebase-admin/app");
    const firestoreMod = await import("firebase-admin/firestore");
    const authMod = await import("firebase-admin/auth");

    const existingApps = appMod.getApps();
    let app;
    if (existingApps.length > 0) {
      app = appMod.getApp();
    } else if (serviceAccount) {
      app = appMod.initializeApp({
        credential: appMod.cert(serviceAccount),
        projectId: serviceAccount.project_id || process.env.FIREBASE_PROJECT_ID || "taxtron-ai"
      });
    } else {
      app = appMod.initializeApp({
        credential: appMod.applicationDefault(),
        projectId: process.env.FIREBASE_PROJECT_ID || "taxtron-ai"
      });
    }

    const db = firestoreMod.getFirestore(app);
    const auth = authMod.getAuth(app);
    const state = { initialized: true, app, db, auth };
    globalThis[GLOBAL_ADMIN_KEY] = state;
    return state;
  } catch (err) {
    console.warn("[firebase-admin] Admin SDK unavailable:", err.message);
    return { initialized: false, app: null, db: null, auth: null };
  }
}

/**
 * Return the Firebase Admin Firestore instance (or an injected test db on `req._adminDb`).
 * Returns `null` cleanly if Admin credentials are not configured in the current environment.
 */
export async function getAdminDb(req = null) {
  if (req && req._adminDb && typeof req._adminDb.runTransaction === "function") {
    return req._adminDb;
  }
  const state = await initFirebaseAdmin();
  return state.db || null;
}

/**
 * Return Firebase Admin Auth instance (or `null` if unconfigured).
 */
export async function getAdminAuth(req = null) {
  if (req && req._adminAuth && typeof req._adminAuth.verifyIdToken === "function") {
    return req._adminAuth;
  }
  const state = await initFirebaseAdmin();
  return state.auth || null;
}

/**
 * Resolve the acting user's UID from a request.
 * - If an `Authorization: Bearer <idToken>` header is present and Admin Auth is available,
 *   verifies the token cryptographically (throwing 401 on invalid/expired token).
 * - Otherwise falls back to `req.body.uid || req.body.userId` (ignoring empty/"guest").
 */
export async function resolveVerifiedUid(req) {
  const authHeader = String(req?.headers?.authorization || "").trim();
  const bearerMatch = authHeader.match(/^Bearer\s+(.+)$/i);

  if (bearerMatch) {
    const token = bearerMatch[1].trim();
    const adminAuth = await getAdminAuth(req);
    if (adminAuth) {
      try {
        const decoded = await adminAuth.verifyIdToken(token);
        if (decoded && decoded.uid) {
          return { uid: String(decoded.uid), verified: true };
        }
      } catch (err) {
        const authErr = new Error("Invalid or expired Firebase authentication token.");
        authErr.statusCode = 401;
        authErr.status = 401;
        authErr.cause = err;
        throw authErr;
      }
    }
  }

  const rawUid = String(req?.body?.uid || req?.body?.userId || "").trim();
  if (!rawUid || rawUid.toLowerCase() === "guest") {
    return { uid: "", verified: false };
  }

  const safeUid = rawUid.replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 128);
  return { uid: safeUid, verified: false };
}
