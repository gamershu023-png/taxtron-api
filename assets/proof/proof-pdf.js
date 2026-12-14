/* Belvoid Proof: the PDF report. A small PDF writer with no library (standard fonts, one JPEG),
   so the report can be made in the browser and checked in Node tests.
   buildProofPdf({ payload, signature, publicKey, link, posterDataUrl, generatedAt, timeZone }) -> Uint8Array */
import { formatWhen, formatClock, formatBytes, HONEST_CLAIM, canonicalJson } from "./proof-core.js";

// Helvetica glyph widths (1/1000 em) for ASCII 32..126, from the standard AFM.
const HELV = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const FONTS = { body: "F1", bold: "F2", mono: "F3", serif: "F4" };

function widthOf(str, font, size) {
  if (font === "mono") return str.length * 0.6 * size;
  let w = 0;
  for (const ch of str) {
    const c = ch.charCodeAt(0);
    w += c >= 32 && c <= 126 ? HELV[c - 32] : 556;
  }
  const k = font === "bold" ? 1.06 : font === "serif" ? 0.92 : 1;
  return (w / 1000) * size * k;
}

/** Characters the standard fonts can draw (WinAnsi); everything else becomes "?". */
export function pdfSafe(str) {
  return String(str ?? "")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/…/g, "...")
    .replace(/₹/g, "Rs ")
    .replace(/[^\x20-\x7e\xa0-\xff]+/g, "?");
}

function esc(str) {
  return pdfSafe(str).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrap(str, font, size, maxW) {
  const out = [];
  for (const para of String(str ?? "").split("\n").map(pdfSafe)) {
    let line = "";
    for (const word of para.split(/(\s+)/)) {
      if (!word) continue;
      const next = line + word;
      if (widthOf(next, font, size) <= maxW || !line.trim()) {
        if (widthOf(next, font, size) > maxW && font === "mono") {
          // long hashes and keys: hard-break
          let rest = next;
          const per = Math.max(8, Math.floor(maxW / (0.6 * size)));
          while (rest.length > per) {
            out.push(rest.slice(0, per));
            rest = rest.slice(per);
          }
          line = rest;
        } else line = next;
      } else {
        out.push(line.trimEnd());
        line = word.trimStart();
      }
    }
    out.push(line.trimEnd());
  }
  return out;
}

export function jpegSize(bytes) {
  let i = 2;
  while (i + 9 < bytes.length) {
    if (bytes[i] !== 0xff) return null;
    const marker = bytes[i + 1];
    const len = (bytes[i + 2] << 8) | bytes[i + 3];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: (bytes[i + 5] << 8) | bytes[i + 6], width: (bytes[i + 7] << 8) | bytes[i + 8], components: bytes[i + 9] };
    }
    i += 2 + len;
  }
  return null;
}

function dataUrlBytes(dataUrl) {
  const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl || ""));
  if (!m) return null;
  const bin = atob(m[1]);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

const latin1 = (s) => {
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 0xff;
  return out;
};

export function buildProofPdf({ payload, signature, publicKey, link = "", posterDataUrl = null, generatedAt = new Date().toISOString(), timeZone } = {}) {
  const p = payload || {};
  const W = 595.28;
  const H = 841.89;
  const M = 50;
  const pages = [];
  let ops = [];
  let y = H - M;

  const color = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return `${((n >> 16) & 255) / 255} ${((n >> 8) & 255) / 255} ${(n & 255) / 255}`;
  };
  const newPage = () => {
    pages.push(ops);
    ops = [];
    y = H - M;
  };
  const ensure = (h) => {
    if (y - h < M + 20) newPage();
  };
  const text = (x, yy, str, { font = "body", size = 10, col = "#1a1714" } = {}) => {
    ops.push(`BT /${FONTS[font]} ${size} Tf ${color(col)} rg ${x.toFixed(2)} ${yy.toFixed(2)} Td (${esc(str)}) Tj ET`);
  };
  const para = (str, { font = "body", size = 10, col = "#1a1714", x = M, maxW = W - 2 * M, lead = 1.35 } = {}) => {
    for (const line of wrap(str, font, size, maxW)) {
      ensure(size * lead);
      y -= size * lead;
      text(x, y, line, { font, size, col });
    }
  };
  const rule = () => {
    ensure(14);
    y -= 10;
    ops.push(`${color("#d8d0c0")} RG 0.6 w ${M} ${y.toFixed(2)} m ${(W - M).toFixed(2)} ${y.toFixed(2)} l S`);
    y -= 4;
  };
  const heading = (str) => {
    ensure(34);
    y -= 18;
    text(M, y, str.toUpperCase(), { font: "bold", size: 8.5, col: "#8a6a2c" });
    y -= 4;
  };
  const field = (label, value, { mono = false } = {}) => {
    const lines = wrap(value || "-", mono ? "mono" : "body", mono ? 8.5 : 10, W - 2 * M - 150);
    ensure(14 * lines.length + 4);
    y -= 14;
    text(M, y, label, { size: 9, col: "#6b6457" });
    lines.forEach((ln, i) => text(M + 150, y - i * 13, ln, { font: mono ? "mono" : "body", size: mono ? 8.5 : 10 }));
    y -= 13 * (lines.length - 1);
  };

  // --- header
  text(M, y - 10, "BELVOID PROOF", { font: "bold", size: 9, col: "#8a6a2c" });
  text(W - M - widthOf("belvoid.com/proof", "body", 9), y - 10, "belvoid.com/proof", { size: 9, col: "#6b6457" });
  y -= 22;
  const poster = dataUrlBytes(posterDataUrl);
  const dims = poster ? jpegSize(poster) : null;
  const imgW = dims ? 170 : 0;
  const imgH = dims ? (imgW * dims.height) / dims.width : 0;
  const topY = y;
  const titleW = W - 2 * M - (dims ? imgW + 20 : 0);
  for (const line of wrap(p.title || p.scenario?.name || "Recorded proof", "serif", 26, titleW)) {
    y -= 30;
    text(M, y, line, { font: "serif", size: 26 });
  }
  y -= 4;
  para(`${p.scenario?.name || "Recording"} - ${formatClock(p.durationSec)} long`, { size: 11, col: "#4a443b", maxW: titleW });
  y -= 6;
  para("Sealed and signed by Belvoid. The video has not changed since this moment:", { size: 10, col: "#4a443b", maxW: titleW });
  para(formatWhen(p.sealedAt, { timeZone }), { font: "bold", size: 11, maxW: titleW });
  if (dims) {
    const iy = topY - imgH - 6;
    ops.push(`q ${imgW} 0 0 ${imgH.toFixed(2)} ${(W - M - imgW).toFixed(2)} ${iy.toFixed(2)} cm /Im1 Do Q`);
    y = Math.min(y, iy - 6);
  }

  rule();
  heading("The recording");
  field("Recorded between", `${formatWhen(p.sessionStartedAt, { timeZone })}\nand ${formatWhen(p.sealedAt, { timeZone })} (Belvoid server clock)`);
  field("Code in the picture", `${p.code || "-"}${p.stamp === "burned-in" ? " (drawn into every frame with the server-synced clock)" : " (shown on screen while recording)"}`);
  field("Length and size", `${formatClock(p.durationSec)} (${p.durationSec}s as reported by the device), ${formatBytes(p.bytes)} (${p.bytes} bytes)`);
  field("Format", `${p.mime || "-"}, recorded live in the browser camera`);
  field("Device", p.device || "-");
  const dev = p.location?.device;
  const net = p.location?.network;
  field("Phone location", dev ? `${dev.lat}, ${dev.lng}${dev.accuracyM != null ? ` (within about ${dev.accuracyM} m)` : ""}, reported by the device` : "Not shared");
  field("Connection area", net ? [net.city, net.region, net.country].filter(Boolean).join(", ") + " (from the internet address, approximate)" : "-");
  field("Proof ID", p.id || "-", { mono: true });

  if (Array.isArray(p.checklist) && p.checklist.length) {
    heading("Shown in the video");
    for (const c of p.checklist) field(`at ${formatClock(c.atSec)}`, c.label);
  }

  heading("Fingerprint and signature");
  field("SHA-256 of the video", p.sha256 || "-", { mono: true });
  field("Signature (ed25519)", signature || "-", { mono: true });
  field("Belvoid public key", `${publicKey || "-"}  (${p.keyId || "-"})`, { mono: true });
  field("Verified link", link || "-", { mono: true });

  heading("What this proves");
  for (const s of HONEST_CLAIM.proves) para(`- ${s}`, { size: 9.5, col: "#2b2721" });
  heading("What it does not prove");
  for (const s of HONEST_CLAIM.doesNot) para(`- ${s}`, { size: 9.5, col: "#2b2721" });

  heading("Check it yourself");
  para("1. Open the verified link: it re-checks the signature in your browser and can re-check the video file.", { size: 9.5 });
  para("2. Or, with any copy of the video: its SHA-256 must equal the fingerprint above (Windows: certutil -hashfile video.mp4 SHA256; Mac/Linux: shasum -a 256 video.mp4).", { size: 9.5 });
  para("3. The signature covers exactly this text (keys sorted, UTF-8). Any ed25519 tool can check it with the public key above:", { size: 9.5 });
  para(canonicalJson(p), { font: "mono", size: 6.5, col: "#4a443b" });

  rule();
  para(`Report made ${formatWhen(generatedAt, { timeZone })} from belvoid.com. Belvoid is operated by Raghav Shukla (sole proprietorship), India.`, { size: 8, col: "#6b6457" });
  pages.push(ops);

  // --- assemble the file
  const objs = [];
  const add = (body) => {
    objs.push(body);
    return objs.length;
  };
  const catalog = add(null);
  const pagesObj = add(null);
  const fontIds = {
    F1: add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),
    F2: add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),
    F3: add("<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>"),
    F4: add("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>")
  };
  let imgId = 0;
  if (dims) {
    imgId = add({ head: `<< /Type /XObject /Subtype /Image /Width ${dims.width} /Height ${dims.height} /ColorSpace /${dims.components === 1 ? "DeviceGray" : "DeviceRGB"} /BitsPerComponent 8 /Filter /DCTDecode /Length ${poster.length} >>`, data: poster });
  }
  const fontRes = Object.entries(fontIds).map(([k, v]) => `/${k} ${v} 0 R`).join(" ");
  const pageIds = [];
  pages.forEach((pageOps, i) => {
    const footer = `BT /F1 8 Tf 0.42 0.39 0.34 rg ${M} 30 Td (${esc(`Belvoid Proof ${p.id || ""} - page ${i + 1} of ${pages.length}`)}) Tj ET`;
    const stream = latin1([...pageOps, footer].join("\n"));
    const contentId = add({ head: `<< /Length ${stream.length} >>`, data: stream });
    const res = `<< /Font << ${fontRes} >>${imgId ? ` /XObject << /Im1 ${imgId} 0 R >>` : ""} >>`;
    pageIds.push(add(`<< /Type /Page /Parent ${pagesObj} 0 R /MediaBox [0 0 ${W} ${H}] /Resources ${res} /Contents ${contentId} 0 R >>`));
  });
  objs[catalog - 1] = `<< /Type /Catalog /Pages ${pagesObj} 0 R >>`;
  objs[pagesObj - 1] = `<< /Type /Pages /Kids [${pageIds.map((n) => `${n} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;
  const info = add(`<< /Title (${esc(`Belvoid Proof - ${p.title || p.scenario?.name || p.id}`)}) /Producer (belvoid.com) /CreationDate (D:${String(generatedAt).replace(/[-:T]/g, "").slice(0, 14)}Z) >>`);

  const chunks = [];
  let offset = 0;
  const push = (u8) => {
    chunks.push(u8);
    offset += u8.length;
  };
  push(latin1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n"));
  const offsets = [];
  objs.forEach((o, i) => {
    offsets.push(offset);
    if (typeof o === "string") push(latin1(`${i + 1} 0 obj\n${o}\nendobj\n`));
    else {
      push(latin1(`${i + 1} 0 obj\n${o.head}\nstream\n`));
      push(o.data);
      push(latin1("\nendstream\nendobj\n"));
    }
  });
  const xref = offset;
  let x = `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  for (const off of offsets) x += `${String(off).padStart(10, "0")} 00000 n \n`;
  x += `trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  push(latin1(x));
  const out = new Uint8Array(offset);
  let o = 0;
  for (const c of chunks) {
    out.set(c, o);
    o += c.length;
  }
  return out;
}
