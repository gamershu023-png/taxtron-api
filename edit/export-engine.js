/* ============================================================================
   Taxtron AI Video Studio — Export Engine & Razorpay Credit Wallet
   API Base: https://project-0wxuy.vercel.app/api
   ============================================================================ */

(function (global) {
  "use strict";

  const API_BASE = "https://project-0wxuy.vercel.app/api";
  const WALLET_KEY = "taxtron_video_studio_wallet_v1";

  let authUser = null;
  let syncedFirestoreCredits = 0;

  function loadLegacyWallet() {
    try {
      const raw = localStorage.getItem(WALLET_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            userId: parsed.userId || generateUserId(),
            credits: parsed.migratedToUid ? 0 : Math.max(0, Number(parsed.credits) || 0),
            migratedToUid: parsed.migratedToUid || null
          };
        }
      }
    } catch {
      // ignore storage errors
    }
    return { userId: generateUserId(), credits: 0, migratedToUid: null };
  }

  function generateUserId() {
    return "tx_guest_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }

  function syncAuthState(user, credits) {
    authUser = user || null;
    if (authUser) {
      syncedFirestoreCredits = Math.max(0, Number(credits) || 0);
    } else {
      syncedFirestoreCredits = 0;
    }
  }

  function isSignedIn() {
    const fbUser = global.TaxtronFirebase && typeof global.TaxtronFirebase.getCurrentUser === "function"
      ? global.TaxtronFirebase.getCurrentUser()
      : null;
    return Boolean(fbUser || authUser);
  }

  function getCredits() {
    if (isSignedIn()) {
      return syncedFirestoreCredits;
    }
    return loadLegacyWallet().credits;
  }

  function getUserId() {
    const fbUser = global.TaxtronFirebase && typeof global.TaxtronFirebase.getCurrentUser === "function"
      ? global.TaxtronFirebase.getCurrentUser()
      : authUser;
    return fbUser ? fbUser.uid : loadLegacyWallet().userId;
  }

  async function deductExportCredit() {
    if (!global.TaxtronFirebase || typeof global.TaxtronFirebase.deductExportCredit !== "function") {
      throw new Error("Cloud credit sync is unavailable. Please reload the page.");
    }
    const remaining = await global.TaxtronFirebase.deductExportCredit();
    syncedFirestoreCredits = Math.max(0, Number(remaining) || 0);
    return syncedFirestoreCredits;
  }

  /**
   * Create a Razorpay order via backend, open Razorpay Checkout modal, verify signature,
   * and atomically persist the receipt + increment credits in Firestore.
   * Requires Google Sign-In so credits are never lost on refresh or device switch.
   */
  async function purchaseExportCredits(tier, projectTitle, onStatus) {
    const fb = global.TaxtronFirebase;
    const user = fb && typeof fb.getCurrentUser === "function" ? fb.getCurrentUser() : authUser;
    if (!user) {
      const authErr = new Error("Please sign in with Google before purchasing 1080p HD export credits.");
      authErr.code = "AUTH_REQUIRED";
      throw authErr;
    }

    if (typeof onStatus === "function") onStatus("Creating Razorpay order...");

    const userId = user.uid;
    const orderRes = await fetch(`${API_BASE}/create-export-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tier,
        projectTitle: String(projectTitle || "Taxtron Reel").slice(0, 80),
        userId
      })
    });

    const orderData = await orderRes.json().catch(() => ({}));
    if (!orderRes.ok) {
      throw new Error(orderData.error || `Order creation failed (HTTP ${orderRes.status}).`);
    }

    if (typeof global.Razorpay !== "function") {
      throw new Error("Razorpay Checkout script failed to load. Please disable ad blockers or refresh the page.");
    }

    if (typeof onStatus === "function") onStatus("Waiting for Razorpay payment...");

    const paymentResponse = await new Promise((resolve, reject) => {
      let settled = false;
      const rzp = new global.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "Taxtron AI Video Studio",
        description: orderData.label || "1080p Watermark-Free HD Export Credits",
        image: `${global.location.origin}/∫.png`,
        order_id: orderData.orderId,
        prefill: {
          name: user.displayName || "",
          email: user.email || ""
        },
        theme: { color: "#38d6c4" },
        handler: function (response) {
          settled = true;
          resolve(response);
        },
        modal: {
          ondismiss: function () {
            if (!settled) {
              settled = true;
              reject(new Error("Payment checkout was closed before completion."));
            }
          }
        }
      });

      rzp.on("payment.failed", function (resp) {
        if (!settled) {
          settled = true;
          reject(new Error(resp?.error?.description || "Payment failed. Please try again."));
        }
      });

      rzp.open();
    });

    if (typeof onStatus === "function") onStatus("Verifying payment signature...");

    const verifyRes = await fetch(`${API_BASE}/verify-export-payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        razorpay_order_id: paymentResponse.razorpay_order_id,
        razorpay_payment_id: paymentResponse.razorpay_payment_id,
        razorpay_signature: paymentResponse.razorpay_signature,
        tier,
        userId
      })
    });

    const verifyData = await verifyRes.json().catch(() => ({}));
    if (!verifyRes.ok || !verifyData.verified) {
      throw new Error(verifyData.error || "Payment verification failed.");
    }

    if (typeof onStatus === "function") onStatus("Saving receipt & syncing credits to your account...");

    const plan = verifyData.tier === "creator_pack" || tier === "creator_pack" ? "creator_pack" : "single_reel";
    const amountInr = plan === "creator_pack" ? 99 : 29;
    const creditsAdded = Math.max(1, Number(verifyData.credits) || (plan === "creator_pack" ? 5 : 1));

    const persistResult = await fb.recordVerifiedPayment({
      orderId: verifyData.orderId || paymentResponse.razorpay_order_id,
      paymentId: verifyData.paymentId || paymentResponse.razorpay_payment_id,
      signature: paymentResponse.razorpay_signature,
      plan,
      amountInr,
      creditsAdded
    });

    syncedFirestoreCredits = Math.max(0, Number(persistResult.totalCredits) || syncedFirestoreCredits);

    return {
      verified: true,
      alreadyRecorded: Boolean(persistResult.alreadyRecorded),
      addedCredits: persistResult.creditsAdded,
      totalCredits: syncedFirestoreCredits,
      orderId: verifyData.orderId || paymentResponse.razorpay_order_id,
      paymentId: verifyData.paymentId || paymentResponse.razorpay_payment_id
    };
  }

  /* --------------------------------------------------------------------------
     Client-Side Video Renderer (Canvas + Scheduled Web Audio + MediaRecorder)
     -------------------------------------------------------------------------- */

  function getExportDimensions(aspectRatio, quality) {
    const is1080 = quality === "1080p";
    if (aspectRatio === "16:9") {
      return is1080 ? { width: 1920, height: 1080 } : { width: 1280, height: 720 };
    }
    if (aspectRatio === "1:1") {
      return is1080 ? { width: 1080, height: 1080 } : { width: 720, height: 720 };
    }
    // Default 9:16 Reels / Shorts
    return is1080 ? { width: 1080, height: 1920 } : { width: 720, height: 1280 };
  }

  function pickRecorderMimeType() {
    if (typeof global.MediaRecorder === "undefined") {
      throw new Error("MediaRecorder is not supported in this browser. Please use Chrome, Edge, or Firefox.");
    }
    const candidates = [
      { mime: "video/mp4;codecs=avc1.42E01E,mp4a.40.2", ext: "mp4" },
      { mime: "video/mp4", ext: "mp4" },
      { mime: "video/webm;codecs=vp9,opus", ext: "webm" },
      { mime: "video/webm;codecs=vp8,opus", ext: "webm" },
      { mime: "video/webm", ext: "webm" }
    ];
    for (const c of candidates) {
      if (MediaRecorder.isTypeSupported(c.mime)) return c;
    }
    return { mime: "", ext: "webm" };
  }

  function waitForSeek(videoEl, targetSec) {
    return new Promise((resolve) => {
      if (!videoEl || videoEl.readyState < 1) {
        resolve();
        return;
      }
      const clamped = Math.max(0, Math.min(targetSec, Math.max(0, (videoEl.duration || targetSec) - 0.02)));
      if (Math.abs(videoEl.currentTime - clamped) < 0.04) {
        resolve();
        return;
      }
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        videoEl.removeEventListener("seeked", finish);
        clearTimeout(timer);
        resolve();
      };
      const timer = setTimeout(finish, 450);
      videoEl.addEventListener("seeked", finish, { once: true });
      try {
        videoEl.currentTime = clamped;
      } catch {
        finish();
      }
    });
  }

  async function cloneHiddenVideos(clipsMap) {
    const clones = new Map();
    const tasks = [];
    for (const [clipId, clip] of clipsMap.entries()) {
      if (clip.isDemo || !clip.objectUrl) continue;
      const vid = document.createElement("video");
      vid.src = clip.objectUrl;
      vid.muted = true;
      vid.playsInline = true;
      vid.preload = "auto";
      vid.crossOrigin = "anonymous";
      clones.set(clipId, vid);

      tasks.push(
        new Promise((resolve) => {
          if (vid.readyState >= 2) {
            resolve();
            return;
          }
          const done = () => {
            vid.removeEventListener("loadeddata", done);
            vid.removeEventListener("error", done);
            resolve();
          };
          vid.addEventListener("loadeddata", done, { once: true });
          vid.addEventListener("error", done, { once: true });
          vid.load();
        })
      );
    }
    await Promise.all(tasks);
    return clones;
  }

  /**
   * Ensure each non-demo clip has a decoded AudioBuffer for synchronized multi-cut export audio.
   */
  async function ensureAudioBuffers(clipsMap, audioCtx) {
    for (const clip of clipsMap.values()) {
      if (clip.isDemo || clip.audioBuffer || !clip.file) continue;
      try {
        const ab = await clip.file.arrayBuffer();
        clip.audioBuffer = await audioCtx.decodeAudioData(ab.slice(0));
      } catch {
        clip.audioBuffer = null;
      }
    }
  }

  function sanitizeFileName(name) {
    return (
      String(name || "taxtron-reel")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 48) || "taxtron-reel"
    );
  }

  /**
   * Render the edited timeline to a downloadable video Blob.
   */
  async function exportVideo(opts) {
    const {
      edl,
      clipsMap,
      quality = "720p",
      aspectRatio = "9:16",
      captionOptions = {},
      showCaptions = true,
      showOverlays = true,
      watermark = true,
      onProgress,
      signal
    } = opts;

    if (!edl || !edl.cuts || edl.cuts.length === 0 || edl.totalDuration <= 0) {
      throw new Error("Timeline is empty. Upload at least one clip before exporting.");
    }

    const { width, height } = getExportDimensions(aspectRatio, quality);
    const { mime, ext } = pickRecorderMimeType();
    const bitrate = quality === "1080p" ? 8_000_000 : 3_500_000;

    if (typeof onProgress === "function") {
      onProgress(0.02, "Preparing video elements & audio mixer...", `${width}×${height}`);
    }

    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = width;
    exportCanvas.height = height;
    const ctx = exportCanvas.getContext("2d", { alpha: false });

    const clonedVideos = await cloneHiddenVideos(clipsMap);

    // Prepare Web Audio mixer for exact cut-aligned audio
    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    let audioCtx = null;
    let audioDest = null;
    const scheduledSources = [];

    if (AudioCtx) {
      audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          // ignore
        }
      }
      await ensureAudioBuffers(clipsMap, audioCtx);
      audioDest = audioCtx.createMediaStreamDestination();
    }

    const canvasStream = exportCanvas.captureStream(30);
    const combinedTracks = [...canvasStream.getVideoTracks()];
    if (audioDest && audioDest.stream.getAudioTracks().length > 0) {
      combinedTracks.push(...audioDest.stream.getAudioTracks());
    }
    const outputStream = new MediaStream(combinedTracks);

    const recorderOpts = { videoBitsPerSecond: bitrate };
    if (mime) recorderOpts.mimeType = mime;

    const recorder = new MediaRecorder(outputStream, recorderOpts);
    const chunks = [];
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    const stoppedPromise = new Promise((resolve, reject) => {
      recorder.onstop = () => resolve();
      recorder.onerror = (ev) => reject(ev.error || new Error("MediaRecorder failed during export."));
    });

    const cleanup = async () => {
      for (const s of scheduledSources) {
        try {
          s.stop();
        } catch {
          // ignore
        }
      }
      for (const v of clonedVideos.values()) {
        try {
          v.pause();
          v.removeAttribute("src");
          v.load();
        } catch {
          // ignore
        }
      }
      for (const tr of outputStream.getTracks()) {
        try {
          tr.stop();
        } catch {
          // ignore
        }
      }
      if (audioCtx) {
        try {
          await audioCtx.close();
        } catch {
          // ignore
        }
      }
    };

    let activeVideo = null;
    let activeCutIdx = -1;

    try {
      // Pre-seek first cut before starting MediaRecorder
      const firstCut = edl.cuts[0];
      const firstVid = clonedVideos.get(firstCut.clipId);
      if (firstVid) {
        await waitForSeek(firstVid, firstCut.startSec);
      }

      // Draw initial frame
      global.TaxtronMotion.renderCompositeFrame(ctx, {
        canvasW: width,
        canvasH: height,
        edl,
        editedTime: 0,
        clipsMap,
        getVideoElement: (id) => clonedVideos.get(id),
        showCaptions,
        showOverlays,
        showSafeZones: false,
        watermark,
        aspectRatio,
        captionOptions
      });

      // Schedule cut audio buffers cleanly on the Web Audio clock
      if (audioCtx && audioDest) {
        const baseAudioTime = audioCtx.currentTime + 0.04;
        for (const cut of edl.cuts) {
          const clip = clipsMap.get(cut.clipId);
          if (clip && clip.audioBuffer) {
            const srcNode = audioCtx.createBufferSource();
            srcNode.buffer = clip.audioBuffer;
            srcNode.connect(audioDest);
            const offset = Math.max(0, Math.min(cut.startSec, clip.audioBuffer.duration - 0.05));
            const dur = Math.max(0.05, Math.min(cut.duration, clip.audioBuffer.duration - offset));
            srcNode.start(baseAudioTime + cut.editedStart, offset, dur);
            scheduledSources.push(srcNode);
          }
        }
      }

      recorder.start(250);
      const startWall = performance.now();
      const totalDur = edl.totalDuration;

      await new Promise((resolve, reject) => {
        const step = async () => {
          if (signal && signal.aborted) {
            reject(new Error("Export canceled by user."));
            return;
          }

          const elapsedSec = (performance.now() - startWall) / 1000;
          const clampedTime = Math.min(elapsedSec, totalDur);
          const mapped = global.TaxtronEDL.mapEditedTimeToSource(edl, clampedTime);

          if (mapped && mapped.cutIndex !== activeCutIdx) {
            if (activeVideo) {
              try {
                activeVideo.pause();
              } catch {
                // ignore
              }
            }
            activeCutIdx = mapped.cutIndex;
            activeVideo = clonedVideos.get(mapped.cut.clipId) || null;
            if (activeVideo) {
              try {
                activeVideo.currentTime = mapped.sourceTime;
                await activeVideo.play().catch(() => {});
              } catch {
                // ignore
              }
            }
          } else if (activeVideo && mapped) {
            // Keep video element gently synced if it drifts > 0.16s
            if (Math.abs(activeVideo.currentTime - mapped.sourceTime) > 0.16) {
              try {
                activeVideo.currentTime = mapped.sourceTime;
              } catch {
                // ignore
              }
            }
          }

          global.TaxtronMotion.renderCompositeFrame(ctx, {
            canvasW: width,
            canvasH: height,
            edl,
            editedTime: clampedTime,
            clipsMap,
            getVideoElement: (id) => clonedVideos.get(id),
            showCaptions,
            showOverlays,
            showSafeZones: false,
            watermark,
            aspectRatio,
            captionOptions
          });

          if (typeof onProgress === "function") {
            const pct = Math.min(0.98, 0.05 + (clampedTime / Math.max(0.1, totalDur)) * 0.93);
            onProgress(
              pct,
              `Rendering ${quality} (${width}×${height})...`,
              `${global.TaxtronEDL.formatTimecode(clampedTime)} / ${global.TaxtronEDL.formatTimecode(totalDur)}`
            );
          }

          if (elapsedSec >= totalDur) {
            resolve();
            return;
          }

          requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
      });

      if (typeof onProgress === "function") {
        onProgress(0.99, "Finalizing video container...", "Encoding final frames");
      }

      if (recorder.state !== "inactive") {
        recorder.stop();
      }
      await stoppedPromise;

      const blob = new Blob(chunks, { type: mime || "video/webm" });

      if (typeof onProgress === "function") {
        onProgress(0.99, "Verifying video integrity...", "Checking container & playback metadata");
      }

      const integrity = await verifyMp4Integrity(blob, totalDur);
      const url = URL.createObjectURL(blob);
      const fileName = `${sanitizeFileName(edl.projectTitle)}-${quality}.${ext}`;

      if (typeof onProgress === "function") {
        onProgress(1, "Export complete!", `${(blob.size / (1024 * 1024)).toFixed(2)} MB • Verified`);
      }

      return {
        blob,
        url,
        fileName,
        mimeType: blob.type,
        sizeBytes: blob.size,
        durationSec: totalDur,
        width,
        height,
        integrity
      };
    } catch (err) {
      if (recorder.state !== "inactive") {
        try {
          recorder.stop();
        } catch {
          // ignore
        }
      }
      throw err;
    } finally {
      await cleanup();
    }
  }

  /**
   * Verify exported video container bytes (MP4 ftyp+moov/mdat or WebM EBML) and confirm
   * the browser can decode valid video dimensions before deducting any 1080p credit.
   */
  async function verifyMp4Integrity(blob, expectedDurationSec) {
    if (!(blob instanceof Blob) || blob.size < 4096) {
      throw new Error("Export integrity check failed: output video is empty or truncated. No credit was deducted.");
    }

    const mimeLower = String(blob.type || "").toLowerCase();
    const headBytes = new Uint8Array(await blob.slice(0, Math.min(blob.size, 65536)).arrayBuffer());
    const hasAscii = (bytes, str) => {
      const target = Array.from(str).map((ch) => ch.charCodeAt(0));
      outer: for (let i = 0; i <= bytes.length - target.length; i++) {
        for (let j = 0; j < target.length; j++) {
          if (bytes[i + j] !== target[j]) continue outer;
        }
        return true;
      }
      return false;
    };

    let format = "unknown";
    if (mimeLower.includes("mp4")) {
      const hasFtyp = hasAscii(headBytes.subarray(0, 64), "ftyp");
      let hasMoovOrMdat = hasAscii(headBytes, "moov") || hasAscii(headBytes, "mdat");
      if (!hasMoovOrMdat && blob.size > 65536) {
        const tailBytes = new Uint8Array(await blob.slice(Math.max(0, blob.size - 131072)).arrayBuffer());
        hasMoovOrMdat = hasAscii(tailBytes, "moov") || hasAscii(tailBytes, "mdat");
      }
      if (!hasFtyp || !hasMoovOrMdat) {
        throw new Error("MP4 integrity verification failed (missing ftyp/moov atom). No credit was deducted.");
      }
      format = "mp4";
    } else {
      // WebM fallback when browser MediaRecorder does not natively encode MP4
      const isEbml =
        headBytes.length >= 4 &&
        headBytes[0] === 0x1a &&
        headBytes[1] === 0x45 &&
        headBytes[2] === 0xdf &&
        headBytes[3] === 0xa3;
      if (!isEbml) {
        throw new Error("Video container integrity check failed (invalid header bytes). No credit was deducted.");
      }
      format = "webm";
    }

    const testUrl = URL.createObjectURL(blob);
    try {
      const meta = await new Promise((resolve, reject) => {
        const vid = document.createElement("video");
        vid.preload = "metadata";
        vid.muted = true;
        vid.playsInline = true;
        let settled = false;

        const finish = (err, data) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          vid.onloadedmetadata = null;
          vid.onerror = null;
          try {
            vid.removeAttribute("src");
            vid.load();
          } catch {
            // ignore
          }
          if (err) reject(err);
          else resolve(data);
        };

        const timer = setTimeout(
          () => finish(new Error("Video decode integrity check timed out. No credit was deducted.")),
          8000
        );

        vid.onloadedmetadata = () => {
          if (vid.error || !vid.videoWidth || !vid.videoHeight) {
            finish(new Error("Exported video failed decoder metadata verification. No credit was deducted."));
            return;
          }
          const dur = Number(vid.duration);
          if (Number.isFinite(dur) && expectedDurationSec > 0.8 && dur < 0.2) {
            finish(new Error("Exported video duration is corrupted. No credit was deducted."));
            return;
          }
          finish(null, {
            width: vid.videoWidth,
            height: vid.videoHeight,
            duration: Number.isFinite(dur) ? dur : expectedDurationSec
          });
        };

        vid.onerror = () => {
          finish(new Error("Exported video could not be decoded cleanly. No credit was deducted."));
        };

        vid.src = testUrl;
      });

      return {
        ok: true,
        format,
        width: meta.width,
        height: meta.height,
        duration: meta.duration,
        sizeBytes: blob.size
      };
    } finally {
      URL.revokeObjectURL(testUrl);
    }
  }

  global.TaxtronExport = {
    API_BASE,
    syncAuthState,
    isSignedIn,
    getCredits,
    getUserId,
    deductExportCredit,
    purchaseExportCredits,
    verifyMp4Integrity,
    exportVideo
  };
})(window);
