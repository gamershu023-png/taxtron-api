/**
 * Cut an audio file into pieces of at most `maxSec` seconds without decoding it, so it can go to
 * speech-to-text services with a short limit (Sarvam's REST endpoint takes up to ~30 s).
 *  - WAV (PCM): split the sample data on whole frames and write a fresh header for each piece.
 *  - MP3: split on MPEG frame boundaries (each frame decodes on its own; ID3 tags are skipped).
 *  - Anything else, or a file that doesn't parse: one piece (the caller decides if that is OK).
 * Returns [{ buf: Buffer, startSec, durSec }].
 */

export function splitAudio(input, mime = "audio/mpeg", { maxSec = 25, durationSec = 0 } = {}) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input);
  try {
    if (/wav/.test(mime) || buf.slice(0, 4).toString("latin1") === "RIFF") {
      const out = splitWav(buf, maxSec);
      if (out) return out;
    }
    if (/mpeg|mp3/.test(mime) || buf[0] === 0x49 || (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0)) {
      const out = splitMp3(buf, maxSec);
      if (out) return out;
    }
  } catch {
    // fall through: one piece
  }
  return [{ buf, startSec: 0, durSec: Number(durationSec) || 0, whole: true }];
}

function splitWav(buf, maxSec) {
  if (buf.slice(0, 4).toString("latin1") !== "RIFF" || buf.slice(8, 12).toString("latin1") !== "WAVE") return null;
  let pos = 12;
  let fmt = null;
  let dataStart = -1;
  let dataLen = 0;
  while (pos + 8 <= buf.length) {
    const id = buf.slice(pos, pos + 4).toString("latin1");
    const size = buf.readUInt32LE(pos + 4);
    if (id === "fmt ") fmt = buf.slice(pos + 8, pos + 8 + size);
    if (id === "data") {
      dataStart = pos + 8;
      dataLen = Math.min(size, buf.length - dataStart);
      break;
    }
    pos += 8 + size + (size % 2);
  }
  if (!fmt || dataStart < 0) return null;
  const channels = fmt.readUInt16LE(2);
  const rate = fmt.readUInt32LE(4);
  const blockAlign = fmt.readUInt16LE(12) || channels * 2;
  if (!rate || !blockAlign) return null;
  const bytesPerSec = rate * blockAlign;
  const step = Math.max(blockAlign, Math.floor((maxSec * bytesPerSec) / blockAlign) * blockAlign);
  const out = [];
  for (let off = 0; off < dataLen; off += step) {
    const len = Math.min(step, dataLen - off);
    const head = Buffer.alloc(12 + 8 + fmt.length + 8);
    head.write("RIFF", 0, "latin1");
    head.writeUInt32LE(head.length - 8 + len, 4);
    head.write("WAVE", 8, "latin1");
    head.write("fmt ", 12, "latin1");
    head.writeUInt32LE(fmt.length, 16);
    fmt.copy(head, 20);
    head.write("data", 20 + fmt.length, "latin1");
    head.writeUInt32LE(len, 24 + fmt.length);
    out.push({ buf: Buffer.concat([head, buf.slice(dataStart + off, dataStart + off + len)]), startSec: off / bytesPerSec, durSec: len / bytesPerSec });
  }
  return out.length ? out : null;
}

const BITRATES = {
  // [versionBit][layer] -> kbps table (index 1..14)
  1: { 3: [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], 2: [0, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384], 1: [0, 32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448] },
  2: { 3: [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160], 2: [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160], 1: [0, 32, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 224, 256] }
};
const RATES = { 3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000] };

/** One MPEG audio frame header at `p`: { len, samples, rate } or null. */
export function mp3Frame(buf, p) {
  if (p + 4 > buf.length || buf[p] !== 0xff || (buf[p + 1] & 0xe0) !== 0xe0) return null;
  const ver = (buf[p + 1] >> 3) & 3; // 3 = MPEG1, 2 = MPEG2, 0 = MPEG2.5
  const layerBits = (buf[p + 1] >> 1) & 3; // 1 = layer III, 2 = II, 3 = I
  if (ver === 1 || layerBits === 0) return null;
  const layer = 4 - layerBits;
  const bri = (buf[p + 2] >> 4) & 15;
  const sri = (buf[p + 2] >> 2) & 3;
  if (bri === 0 || bri === 15 || sri === 3) return null;
  const pad = (buf[p + 2] >> 1) & 1;
  const kbps = BITRATES[ver === 3 ? 1 : 2][layer][bri];
  const rate = RATES[ver][sri];
  let samples;
  let len;
  if (layer === 1) {
    samples = 384;
    len = (Math.floor((12 * kbps * 1000) / rate) + pad) * 4;
  } else {
    samples = layer === 3 && ver !== 3 ? 576 : 1152;
    len = Math.floor(((samples / 8) * kbps * 1000) / rate) + pad;
  }
  return len > 4 ? { len, samples, rate } : null;
}

function splitMp3(buf, maxSec) {
  let p = 0;
  if (buf.slice(0, 3).toString("latin1") === "ID3") {
    const size = ((buf[6] & 0x7f) << 21) | ((buf[7] & 0x7f) << 14) | ((buf[8] & 0x7f) << 7) | (buf[9] & 0x7f);
    p = 10 + size + (buf[5] & 0x10 ? 10 : 0);
  }
  // Find the first real frame (two frames in a row).
  let first = -1;
  for (let i = p; i < Math.min(buf.length - 4, p + 64 * 1024); i++) {
    const f = mp3Frame(buf, i);
    if (f && mp3Frame(buf, i + f.len)) {
      first = i;
      break;
    }
  }
  if (first < 0) return null;
  const out = [];
  let pieceStart = first;
  let pieceSec = 0;
  let t = 0;
  let pieceT = 0;
  p = first;
  while (p < buf.length) {
    const f = mp3Frame(buf, p);
    if (!f) break; // trailing tag or junk
    const sec = f.samples / f.rate;
    if (pieceSec + sec > maxSec && pieceSec > 0) {
      out.push({ buf: buf.slice(pieceStart, p), startSec: pieceT, durSec: pieceSec });
      pieceStart = p;
      pieceT = t;
      pieceSec = 0;
    }
    pieceSec += sec;
    t += sec;
    p += f.len;
  }
  if (p > pieceStart) out.push({ buf: buf.slice(pieceStart, Math.min(p, buf.length)), startSec: pieceT, durSec: pieceSec });
  return out.length ? out : null;
}
