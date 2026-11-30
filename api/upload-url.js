import crypto from "node:crypto";

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

function hmac(key, data, encoding) {
  return crypto.createHmac("sha256", key).update(data, "utf8").digest(encoding);
}

function sha256Hex(data) {
  return crypto.createHash("sha256").update(data, "utf8").digest("hex");
}

function encodeRfc3986(str) {
  return encodeURIComponent(str).replace(/[!'()*]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());
}

/**
 * Generate an AWS Signature V4 presigned PUT URL for Cloudflare R2 without external SDK bloat.
 */
export function createR2PresignedPutUrl({
  accountId,
  accessKeyId,
  secretAccessKey,
  bucketName,
  objectKey,
  contentType = "video/mp4",
  expiresInSec = 900
}) {
  const host = `${accountId}.r2.cloudflarestorage.com`;
  const region = "auto";
  const service = "s3";

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;

  const encodedPath =
    "/" +
    [bucketName, ...objectKey.split("/").filter(Boolean)]
      .map((seg) => encodeRfc3986(seg))
      .join("/");

  const queryParams = [
    ["X-Amz-Algorithm", "AWS4-HMAC-SHA256"],
    ["X-Amz-Credential", `${accessKeyId}/${credentialScope}`],
    ["X-Amz-Date", amzDate],
    ["X-Amz-Expires", String(Math.max(60, Math.min(3600, expiresInSec)))],
    ["X-Amz-SignedHeaders", "content-type;host"]
  ];
  queryParams.sort((a, b) => a[0].localeCompare(b[0]));

  const canonicalQuery = queryParams.map(([k, v]) => `${encodeRfc3986(k)}=${encodeRfc3986(v)}`).join("&");
  const canonicalHeaders = `content-type:${contentType}\nhost:${host}\n`;
  const signedHeaders = "content-type;host";
  const canonicalRequest = [
    "PUT",
    encodedPath,
    canonicalQuery,
    canonicalHeaders,
    signedHeaders,
    "UNSIGNED-PAYLOAD"
  ].join("\n");

  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest)
  ].join("\n");

  const kDate = hmac(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, service);
  const kSigning = hmac(kService, "aws4_request");
  const signature = hmac(kSigning, stringToSign, "hex");

  return `https://${host}${encodedPath}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}

export default async function handler(req, res) {
  setCors(res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const accountId = process.env.R2_ACCOUNT_ID;
    const accessKeyId = process.env.R2_ACCESS_KEY_ID;
    const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
    const bucketName = process.env.R2_BUCKET_NAME;
    const publicBase = (process.env.R2_PUBLIC_URL || "").replace(/\/+$/, "");

    if (!accountId || !accessKeyId || !secretAccessKey || !bucketName) {
      return res.status(200).json({
        cloudConfigured: false,
        fallback: "browser",
        reason: "Cloudflare R2 env vars are not configured yet; falling back to local browser MP4 export."
      });
    }

    const { userId = "guest", jobId = "", files = [] } = req.body || {};
    const safeUid = String(userId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48) || "guest";
    const safeJobId =
      String(jobId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48) ||
      `job_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`;

    if (!Array.isArray(files) || files.length === 0) {
      return res.status(400).json({ error: "Provide at least one clip in `files` to presign." });
    }

    const uploads = files.slice(0, 20).map((f, idx) => {
      const clipId = String(f.clipId || `clip_${idx + 1}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32);
      const rawName = String(f.fileName || "clip.mp4");
      const extMatch = rawName.match(/\.(mp4|mov|webm|mkv|m4v)$/i);
      const ext = extMatch ? extMatch[1].toLowerCase() : "mp4";
      const contentType = String(f.contentType || "video/mp4").split(";")[0].trim() || "video/mp4";
      const objectKey = `uploads/${safeUid}/${safeJobId}/${clipId}.${ext}`;

      const uploadUrl = createR2PresignedPutUrl({
        accountId,
        accessKeyId,
        secretAccessKey,
        bucketName,
        objectKey,
        contentType,
        expiresInSec: 900
      });

      return {
        clipId,
        objectKey,
        contentType,
        uploadUrl,
        publicUrl: publicBase ? `${publicBase}/${objectKey}` : null
      };
    });

    return res.status(200).json({
      cloudConfigured: true,
      jobId: safeJobId,
      uploads,
      expiresInSec: 900
    });
  } catch (err) {
    console.error("[upload-url] Error:", err);
    return res.status(500).json({ error: "Failed to generate R2 presigned upload URLs: " + err.message });
  }
}
