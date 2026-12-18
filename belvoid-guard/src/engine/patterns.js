// Built-in detection rules. Every regex here is linear-time (no nested quantifiers,
// no backreferences) and bounded, so scanning user text cannot hang the function.
// Each rule finds candidates; `validate` removes false positives deterministically.

export const CATEGORIES = ['CARD', 'SECRET', 'GOVID', 'EMAIL', 'PHONE', 'CUSTOM'];

// ---------- validators ----------

export function luhnValid(digits) {
  let sum = 0;
  let double = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let d = digits.charCodeAt(i) - 48;
    if (d < 0 || d > 9) return false;
    if (double) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    double = !double;
  }
  return sum % 10 === 0;
}

// Known card issuer ranges. Luhn alone passes 1 in 10 random numbers; the issuer
// prefix plus length check removes most order numbers, phone numbers and IDs.
const CARD_ISSUERS = [
  { re: /^4/, lengths: [13, 16, 19] }, // Visa
  { re: /^(5[1-5]|2(2[2-9][1-9]|2[3-9]\d|[3-6]\d\d|7[01]\d|720))/, lengths: [16] }, // Mastercard
  { re: /^3[47]/, lengths: [15] }, // Amex
  { re: /^(6011|65|64[4-9])/, lengths: [16, 19] }, // Discover
  { re: /^35(2[89]|[3-8]\d)/, lengths: [16, 17, 18, 19] }, // JCB
  { re: /^3(0[0-5]|[68])/, lengths: [14, 16, 19] }, // Diners
  { re: /^62/, lengths: [16, 17, 18, 19] }, // UnionPay
  { re: /^(50|5[6-9]|6\d)/, lengths: [12, 13, 14, 15, 16, 17, 18, 19] }, // Maestro / RuPay (60, 65, 81, 82)
  { re: /^(81|82|508)/, lengths: [16] }, // RuPay
];

export function cardValid(raw) {
  const digits = raw.replace(/[ .-]/g, '');
  if (digits.length < 13 || digits.length > 19) return false;
  if (/^(\d)\1+$/.test(digits)) return false; // 0000..., 1111...
  if (!luhnValid(digits)) return false;
  return CARD_ISSUERS.some((i) => i.re.test(digits) && i.lengths.includes(digits.length));
}

// A card is often written next to other numbers ("4111 1111 1111 1111 12/27 123", or
// "Ref 77 4111..."), so the regex candidate can be longer than the card itself. Try every
// sub-span that starts and ends on a digit-group boundary and keep the longest valid card.
export function bestCardSpan(raw) {
  // Split into digit groups once, then grow each span group by group. A span stops growing
  // as soon as it passes 19 digits or a non-final group is not 4-6 digits long, so the work
  // per candidate is a few dozen checks even for "1 1 1 1 ..." input.
  const groups = [];
  const re = /\d+/g;
  let m;
  while ((m = re.exec(raw)) !== null) groups.push({ start: m.index, end: m.index + m[0].length, len: m[0].length });
  let best = null;
  for (let a = 0; a < groups.length; a += 1) {
    let digits = 0;
    for (let b = a; b < groups.length; b += 1) {
      digits += groups[b].len;
      if (digits > 19) break;
      // Real cards are printed in groups of 4-6 (4-4-4-4, 4-6-5, 4-4-4-4-3), never 1.2.3...
      if (b > a && (groups[b - 1].len < 4 || groups[b - 1].len > 6)) break;
      if (digits < 13) continue;
      const len = groups[b].end - groups[a].start;
      if ((!best || len > best.length) && cardValid(raw.slice(groups[a].start, groups[b].end))) best = { offset: groups[a].start, length: len };
    }
  }
  return best;
}

export function shannonEntropy(str) {
  if (!str) return 0;
  const counts = new Map();
  for (const ch of str) counts.set(ch, (counts.get(ch) || 0) + 1);
  let h = 0;
  for (const c of counts.values()) {
    const p = c / str.length;
    h -= p * Math.log2(p);
  }
  return h;
}

// The blueprint's fixed 4.2 bits/char cannot be reached by strings shorter than 19
// characters (max entropy of n chars is log2(n)), so a 16-char AWS key body would
// never match. We require 4.2 bits for long strings and 80% of the maximum for short ones.
export function entropyThreshold(len) {
  return Math.min(4.2, 0.8 * Math.log2(Math.max(len, 2)));
}

export function highEntropy(body) {
  return shannonEntropy(body) >= entropyThreshold(body.length);
}

const SSN_FAKES = new Set(['078051120', '219099999', '123456789']);
export function ssnValid(raw) {
  const m = /^(\d{3})[- ](\d{2})[- ](\d{4})$/.exec(raw);
  if (!m) return false;
  const [, area, group, serial] = m;
  const a = Number(area);
  if (a === 0 || a === 666 || a >= 900) return false;
  if (group === '00' || serial === '0000') return false;
  if (SSN_FAKES.has(area + group + serial)) return false;
  return true;
}

// IBAN lengths per country (ISO 13616 registry).
const IBAN_LENGTHS = {
  AD: 24, AE: 23, AL: 28, AT: 20, AZ: 28, BA: 20, BE: 16, BG: 22, BH: 22, BR: 29, BY: 28,
  CH: 21, CR: 22, CY: 28, CZ: 24, DE: 22, DK: 18, DO: 28, EE: 20, EG: 29, ES: 24, FI: 18,
  FO: 18, FR: 27, GB: 22, GE: 22, GI: 23, GL: 18, GR: 27, GT: 28, HR: 21, HU: 28, IE: 22,
  IL: 23, IQ: 23, IS: 26, IT: 27, JO: 30, KW: 30, KZ: 20, LB: 28, LC: 32, LI: 21, LT: 20,
  LU: 20, LV: 21, MC: 27, MD: 24, ME: 22, MK: 19, MR: 27, MT: 31, MU: 30, NL: 18, NO: 15,
  PK: 24, PL: 28, PS: 29, PT: 25, QA: 29, RO: 24, RS: 22, SA: 24, SC: 31, SE: 24, SI: 19,
  SK: 24, SM: 27, ST: 25, SV: 28, TL: 23, TN: 24, TR: 26, UA: 29, VA: 22, VG: 24, XK: 20,
};

export function ibanValid(raw) {
  const iban = raw.replace(/\s/g, '').toUpperCase();
  const len = IBAN_LENGTHS[iban.slice(0, 2)];
  if (!len || iban.length !== len) return false;
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  let rem = 0;
  for (const ch of rearranged) {
    const code = ch.charCodeAt(0);
    const val = code >= 65 ? String(code - 55) : ch;
    for (const d of val) rem = (rem * 10 + (d.charCodeAt(0) - 48)) % 97;
  }
  return rem === 1;
}

// Verhoeff checksum, used by India's Aadhaar number.
const VD = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 2, 3, 4, 0, 6, 7, 8, 9, 5], [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7], [4, 0, 1, 2, 3, 9, 5, 6, 7, 8], [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2], [7, 6, 5, 9, 8, 2, 1, 0, 4, 3], [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
];
const VP = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 5, 7, 6, 2, 8, 3, 0, 9, 4], [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7], [9, 4, 5, 3, 1, 2, 6, 8, 7, 0], [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5], [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
];
export function verhoeffValid(digits) {
  let c = 0;
  const rev = digits.split('').reverse();
  for (let i = 0; i < rev.length; i += 1) c = VD[c][VP[i % 8][Number(rev[i])]];
  return c === 0;
}

export function aadhaarValid(raw) {
  const d = raw.replace(/[ -]/g, '');
  return d.length === 12 && /^[2-9]/.test(d) && verhoeffValid(d);
}

const NI_BAD_PREFIX = new Set(['BG', 'GB', 'NK', 'KN', 'TN', 'NT', 'ZZ']);
export function ukNiValid(raw) {
  const s = raw.replace(/\s/g, '').toUpperCase();
  return !NI_BAD_PREFIX.has(s.slice(0, 2));
}

function b64urlJson(part) {
  try {
    const json = Buffer.from(part.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8');
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function jwtValid(raw) {
  const [h, p] = raw.split('.');
  const header = b64urlJson(h);
  return !!(header && typeof header === 'object' && header.alg && b64urlJson(p));
}

// Value of `key = value` style secrets. Rejects obvious placeholders.
const PLACEHOLDER = /^(x+|\*+|<.*>|\$\{.*\}|changeme|password|redacted|example|your[_-]?.*|null|none|true|false)$/i;
function assignedSecretValid(raw, match) {
  const value = match.groups ? match.groups.v : raw;
  if (!value || PLACEHOLDER.test(value)) return false;
  return /\d/.test(value) && /[A-Za-z]/.test(value) && highEntropy(value);
}

// Hex strings top out at 4 bits/char, below the general threshold, so hex-bodied keys get
// their own test: varied digits AND letters, and at least 3 bits/char.
export function looksRandom(body) {
  if (!body) return false;
  if (/^[0-9a-f]+$/i.test(body)) {
    return body.length >= 16 && shannonEntropy(body) >= 3.0 && (body.match(/[a-f]/gi) || []).length >= 3 && (body.match(/\d/g) || []).length >= 3;
  }
  return highEntropy(body);
}

// US ITIN: 9XX-[50-65|70-88|90-92|94-99]-XXXX (SSNs never start with 9).
export function itinValid(raw) {
  const m = /^9\d{2}[- ](\d{2})[- ](\d{4})$/.exec(raw);
  if (!m) return false;
  const g = Number(m[1]);
  return ((g >= 50 && g <= 65) || (g >= 70 && g <= 88) || (g >= 90 && g <= 92) || (g >= 94 && g <= 99)) && m[2] !== '0000';
}

// Canada SIN: 9 digits, Luhn; 0 and 8 are never issued as the first digit.
export function sinValid(raw) {
  const d = raw.replace(/[ -]/g, '');
  return d.length === 9 && !/^[08]/.test(d) && !/^(\d)\1+$/.test(d) && luhnValid(d);
}

// Brazil CPF: two mod-11 check digits; repeated digits (111.111.111-11) are invalid.
export function cpfValid(raw) {
  const d = raw.replace(/\D/g, '');
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  for (const n of [9, 10]) {
    let sum = 0;
    for (let i = 0; i < n; i += 1) sum += Number(d[i]) * (n + 1 - i);
    const check = ((sum * 10) % 11) % 10;
    if (check !== Number(d[n])) return false;
  }
  return true;
}

// Australia TFN: weighted sum of 9 digits divisible by 11.
const TFN_WEIGHTS = [1, 4, 3, 7, 5, 8, 6, 9, 10];
export function tfnValid(raw) {
  const d = raw.replace(/\D/g, '');
  if (d.length !== 9 || /^(\d)\1+$/.test(d)) return false;
  return TFN_WEIGHTS.reduce((a, w, i) => a + w * Number(d[i]), 0) % 11 === 0;
}

// Spain DNI (8 digits + letter) and NIE (X/Y/Z + 7 digits + letter): mod-23 check letter.
const DNI_LETTERS = 'TRWAGMYFPDXBNJZSQVHLCKE';
export function spainIdValid(raw) {
  const s = raw.replace(/-/g, '').toUpperCase();
  const m = /^([XYZ]\d{7}|\d{8})([A-Z])$/.exec(s);
  if (!m) return false;
  const num = Number(m[1].replace(/^[XYZ]/, (c) => String('XYZ'.indexOf(c))));
  if (num === 0) return false;
  return DNI_LETTERS[num % 23] === m[2];
}

// Singapore NRIC/FIN (S, T, F, G series): weighted mod-11 check letter.
const NRIC_WEIGHTS = [2, 7, 6, 5, 4, 3, 2];
export function nricValid(raw) {
  const s = raw.toUpperCase();
  const m = /^([STFG])(\d{7})([A-Z])$/.exec(s);
  if (!m) return false;
  let sum = NRIC_WEIGHTS.reduce((a, w, i) => a + w * Number(m[2][i]), 0);
  if (m[1] === 'T' || m[1] === 'G') sum += 4;
  const table = m[1] === 'S' || m[1] === 'T' ? 'JZIHGFEDCBA' : 'XWUTRQPNMLK';
  return table[sum % 11] === m[3];
}

// Phone numbers found by a "phone:/mobile:/tel:" label: 8 to 15 digits.
function labelledPhoneValid(raw, match) {
  const n = ((match.groups && match.groups.v) || raw).replace(/\D/g, '').length;
  return n >= 8 && n <= 15;
}

// Password inside a URL (scheme://user:password@host). Placeholders are left alone.
function urlPasswordValid(raw, match) {
  const v = (match.groups && match.groups.v) || raw;
  return !PLACEHOLDER.test(v) && !/^(pass|pwd|\$[A-Z_]+|%[A-Z_]+%)$/i.test(v);
}

// ---------- rules ----------
// `group` names a capture group whose text is what gets redacted (default: whole match).

export const BUILTIN_RULES = [
  // Payment cards: 13-19 digits, optional single space/dash separators.
  // Candidate runs of up to 32 digits; bestCardSpan picks the card inside (see above).
  { id: 'card', category: 'CARD', re: /(?<![\d.-])(?:\d[ .-]?){12,31}\d(?![\d-])/g, refine: bestCardSpan },

  // Cloud and API secrets (prefix + entropy on the random part).
  { id: 'aws-access-key', category: 'SECRET', re: /\b(?:AKIA|ASIA|ABIA|ACCA)[0-9A-Z]{16}\b/g, validate: (s) => highEntropy(s.slice(4)) },
  { id: 'aws-secret-key', category: 'SECRET', re: /\baws_?secret_?access_?key["']?\s*[:=]\s*["']?(?<v>[A-Za-z0-9/+]{40})\b/gi, group: 'v', validate: (s, m) => highEntropy(m.groups.v) },
  { id: 'stripe-key', category: 'SECRET', re: /\b(?:sk|rk)_live_[0-9A-Za-z]{24,99}\b/g, validate: (s) => highEntropy(s.slice(8)) },
  { id: 'github-token', category: 'SECRET', re: /\bgh[pousr]_[A-Za-z0-9]{36,255}\b/g, validate: (s) => highEntropy(s.slice(4)) },
  { id: 'github-pat', category: 'SECRET', re: /\bgithub_pat_[A-Za-z0-9_]{60,255}\b/g, validate: (s) => highEntropy(s.slice(11)) },
  { id: 'slack-token', category: 'SECRET', re: /\bxox[abposr]-[A-Za-z0-9-]{10,250}\b/g, validate: (s) => highEntropy(s.slice(5)) },
  { id: 'google-api-key', category: 'SECRET', re: /\bAIza[0-9A-Za-z_-]{35}\b/g, validate: (s) => highEntropy(s.slice(4)) },
  { id: 'atlassian-token', category: 'SECRET', re: /\bATATT3[A-Za-z0-9_=-]{100,300}\b/g, validate: (s) => highEntropy(s.slice(6)) },
  { id: 'anthropic-key', category: 'SECRET', re: /\bsk-ant-[A-Za-z0-9_-]{32,200}\b/g, validate: (s) => highEntropy(s.slice(7)) },
  { id: 'openai-key', category: 'SECRET', re: /\bsk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{32,200}\b/g, validate: (s) => !s.startsWith('sk-ant-') && highEntropy(s.slice(3)) },
  { id: 'jwt', category: 'SECRET', re: /\beyJ[A-Za-z0-9_-]{8,2000}\.eyJ[A-Za-z0-9_-]{2,4000}\.[A-Za-z0-9_-]{8,2000}/g, validate: jwtValid },
  // Whole PEM block (any headers such as Proc-Type inside), or a pasted block with no END line.
  { id: 'private-key', category: 'SECRET', re: /-----BEGIN (?:[A-Z0-9]{1,20} ){0,3}PRIVATE KEY(?: BLOCK)?-----[\s\S]{20,10000}?-----END (?:[A-Z0-9]{1,20} ){0,3}PRIVATE KEY(?: BLOCK)?-----/g },
  { id: 'private-key-open', category: 'SECRET', re: /-----BEGIN (?:[A-Z0-9]{1,20} ){0,3}PRIVATE KEY(?: BLOCK)?-----(?:\s{1,4}(?:[A-Za-z0-9+/=]{16,100}|[A-Za-z-]{3,20}: [^\r\n]{1,100})){0,200}/g },
  // More provider keys (prefix + random body). Formats from each provider's published docs.
  { id: 'gitlab-token', category: 'SECRET', re: /\bgl(?:pat|rt|dt|ft|ptt|soat)-[A-Za-z0-9_-]{20,64}\b/g, validate: (s) => looksRandom(s.slice(s.indexOf('-') + 1)) },
  { id: 'sendgrid-key', category: 'SECRET', re: /\bSG\.[A-Za-z0-9_-]{22}\.[A-Za-z0-9_-]{43}\b/g, validate: (s) => looksRandom(s.slice(26)) },
  { id: 'twilio-key', category: 'SECRET', re: /\bSK[0-9a-f]{32}\b/g, validate: (s) => looksRandom(s.slice(2)) },
  { id: 'npm-token', category: 'SECRET', re: /\bnpm_[A-Za-z0-9]{36}\b/g, validate: (s) => looksRandom(s.slice(4)) },
  { id: 'pypi-token', category: 'SECRET', re: /\bpypi-AgEIcHlwaS5vcmc[A-Za-z0-9_-]{50,1000}/g },
  { id: 'digitalocean-token', category: 'SECRET', re: /\bdo[opr]_v1_[a-f0-9]{64}\b/g, validate: (s) => looksRandom(s.slice(7)) },
  { id: 'shopify-token', category: 'SECRET', re: /\bshp(?:at|ca|pa|ss)_[a-fA-F0-9]{32}\b/g, validate: (s) => looksRandom(s.slice(6)) },
  { id: 'huggingface-token', category: 'SECRET', re: /\bhf_[A-Za-z0-9]{34,40}\b/g, validate: (s) => looksRandom(s.slice(3)) },
  { id: 'razorpay-key', category: 'SECRET', re: /\brzp_live_[A-Za-z0-9]{14,40}\b/g, validate: (s) => looksRandom(s.slice(9)) },
  { id: 'google-oauth-secret', category: 'SECRET', re: /\bGOCSPX-[A-Za-z0-9_-]{28}\b/g, validate: (s) => looksRandom(s.slice(7)) },
  { id: 'telegram-bot-token', category: 'SECRET', re: /\b\d{8,10}:AA[A-Za-z0-9_-]{33}\b/g, validate: (s) => looksRandom(s.slice(s.indexOf(':') + 3)) },
  { id: 'mailgun-key', category: 'SECRET', re: /\bkey-[0-9a-f]{32}\b/g, validate: (s) => looksRandom(s.slice(4)) },
  { id: 'hashicorp-vault-token', category: 'SECRET', re: /\bhvs\.[A-Za-z0-9_-]{90,200}\b/g, validate: (s) => looksRandom(s.slice(4)) },
  { id: 'doppler-token', category: 'SECRET', re: /\bdp\.(?:pt|st|sa|ct|scim|audit)\.[A-Za-z0-9]{40,44}\b/g, validate: (s) => looksRandom(s.slice(s.lastIndexOf('.') + 1)) },
  { id: 'linear-key', category: 'SECRET', re: /\blin_api_[A-Za-z0-9]{40}\b/g, validate: (s) => looksRandom(s.slice(8)) },
  { id: 'notion-token', category: 'SECRET', re: /\b(?:ntn_[A-Za-z0-9]{40,50}|secret_[A-Za-z0-9]{43})\b/g, validate: (s) => looksRandom(s.slice(s.indexOf('_') + 1)) },
  { id: 'databricks-token', category: 'SECRET', re: /\bdapi[a-f0-9]{32}(?:-\d)?\b/g, validate: (s) => looksRandom(s.slice(4, 36)) },
  { id: 'grafana-token', category: 'SECRET', re: /\b(?:glc_[A-Za-z0-9+/]{32,400}={0,2}|glsa_[A-Za-z0-9]{32}_[a-f0-9]{8})/g, validate: (s) => looksRandom(s.slice(s.indexOf('_') + 1)) },
  { id: 'postman-key', category: 'SECRET', re: /\bPMAK-[a-f0-9]{24}-[a-f0-9]{34}\b/g, validate: (s) => looksRandom(s.slice(5).replace('-', '')) },
  { id: 'sentry-token', category: 'SECRET', re: /\b(?:sntrys_[A-Za-z0-9+/=_]{50,400}|sntryu_[a-f0-9]{64})/g, validate: (s) => looksRandom(s.slice(7)) },
  { id: 'square-token', category: 'SECRET', re: /\b(?:EAAA[A-Za-z0-9_-]{60}|sq0(?:atp|csp)-[A-Za-z0-9_-]{22,43})\b/g, validate: (s) => looksRandom(s.slice(s.startsWith('EAAA') ? 4 : 7)) },
  { id: 'mapbox-secret', category: 'SECRET', re: /\bsk\.eyJ[A-Za-z0-9_-]{20,200}\.[A-Za-z0-9_-]{20,100}/g },
  { id: 'heroku-key', category: 'SECRET', re: /\bHRKU-[A-Za-z0-9_-]{60}\b/g, validate: (s) => looksRandom(s.slice(5)) },
  { id: 'supabase-token', category: 'SECRET', re: /\bsbp_[a-f0-9]{40}\b/g, validate: (s) => looksRandom(s.slice(4)) },
  { id: 'openrouter-key', category: 'SECRET', re: /\bsk-or-v1-[a-f0-9]{64}\b/g, validate: (s) => looksRandom(s.slice(9)) },
  { id: 'groq-key', category: 'SECRET', re: /\bgsk_[A-Za-z0-9]{52}\b/g, validate: (s) => looksRandom(s.slice(4)) },
  { id: 'xai-key', category: 'SECRET', re: /\bxai-[A-Za-z0-9]{80}\b/g, validate: (s) => looksRandom(s.slice(4)) },
  { id: 'azure-storage-key', category: 'SECRET', re: /\bAccountKey=(?<v>[A-Za-z0-9+/]{86}==)/g, group: 'v', validate: (s, m) => looksRandom(m.groups.v) },
  { id: 'azure-sas-signature', category: 'SECRET', re: /[?&]sig=(?<v>[A-Za-z0-9%+/]{40,120}={0,2})/g, group: 'v', validate: (s, m) => /%2B|%2F|%3D/i.test(m.groups.v) || looksRandom(m.groups.v) },
  { id: 'gcp-private-key-id', category: 'SECRET', re: /"private_key_id"\s{0,3}:\s{0,3}"(?<v>[a-f0-9]{40})"/g, group: 'v', validate: (s, m) => looksRandom(m.groups.v) },
  // Webhook URLs are credentials: anyone holding one can post as the integration.
  { id: 'slack-webhook', category: 'SECRET', re: /hooks\.slack\.com\/(?:services|workflows|triggers)\/(?<v>[A-Za-z0-9_/-]{20,200})/g, group: 'v' },
  { id: 'discord-webhook', category: 'SECRET', re: /discord(?:app)?\.com\/api\/webhooks\/(?<v>\d{5,30}\/[A-Za-z0-9_-]{50,100})/g, group: 'v' },
  // Password inside any URL or connection string: postgres://app:pa55w0rd@db.internal/x
  { id: 'url-password', category: 'SECRET', re: /\b[a-z][a-z0-9+.-]{1,20}:\/\/[^\s:@/]{1,100}:(?<v>[^\s@/]{4,200})@/gi, group: 'v', validate: urlPasswordValid },
  // HTTP auth headers: "Authorization: Bearer <token>" / "Basic <base64>".
  { id: 'bearer-token', category: 'SECRET', re: /\b(?:Bearer|Basic|Token)\s{1,3}(?<v>[A-Za-z0-9._~+/=-]{16,4000})/g, group: 'v', validate: (s, m) => highEntropy(m.groups.v) && /\d/.test(m.groups.v) },
  { id: 'assigned-secret', category: 'SECRET', re: /\b(?:password|passwd|pwd|secret|api[_-]?key|apikey|access[_-]?token|auth[_-]?token|client[_-]?secret)["']?\s{0,3}[:=]\s{0,3}["']?(?<v>[^\s"'`,;]{12,200})/gi, group: 'v', validate: assignedSecretValid },

  // Government IDs.
  { id: 'us-ssn', category: 'GOVID', re: /(?<![\d-])\d{3}[- ]\d{2}[- ]\d{4}(?![\d-])/g, validate: ssnValid },
  { id: 'uk-nino', category: 'GOVID', re: /\b[A-CEGHJ-PR-TW-Z][A-CEGHJ-NPR-TW-Z] ?\d{2} ?\d{2} ?\d{2} ?[A-D]\b/g, validate: ukNiValid },
  { id: 'iban', category: 'GOVID', re: /\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){2,7}(?: ?[A-Z0-9]{1,4})?\b/g, validate: ibanValid },
  { id: 'india-pan', category: 'GOVID', re: /\b[A-Z]{3}[PCHFATBLJG][A-Z]\d{4}[A-Z]\b/g },
  { id: 'india-aadhaar', category: 'GOVID', re: /(?<![\d-])[2-9]\d{3}[ -]?\d{4}[ -]?\d{4}(?![\d-])/g, validate: aadhaarValid },

  { id: 'us-itin', category: 'GOVID', re: /(?<![\d-])9\d{2}[- ]\d{2}[- ]\d{4}(?![\d-])/g, validate: itinValid },
  { id: 'canada-sin', category: 'GOVID', re: /(?<![\d-])\d{3}[- ]\d{3}[- ]\d{3}(?![\d-])/g, validate: sinValid },
  { id: 'brazil-cpf', category: 'GOVID', re: /(?<![\d.-])\d{3}\.\d{3}\.\d{3}-\d{2}(?![\d-])/g, validate: cpfValid },
  // A TFN is only taken when labelled; 9-digit groups are too common otherwise.
  { id: 'australia-tfn', category: 'GOVID', re: /\b(?:TFN|tax file(?: number| no\.?)?)[\s:#-]{0,5}(?<v>\d{3} ?\d{3} ?\d{3})(?!\d)/gi, group: 'v', validate: (s, m) => tfnValid(m.groups.v) },
  { id: 'spain-dni-nie', category: 'GOVID', re: /\b(?:[XYZ]\d{7}|\d{8})-?[A-Z]\b/g, validate: spainIdValid },
  { id: 'singapore-nric', category: 'GOVID', re: /\b[STFG]\d{7}[A-Z]\b/g, validate: nricValid },

  // Contact PII.
  // Not the password of a URL (scheme://user:pass@host): url-password takes that.
  { id: 'email', category: 'EMAIL', re: /(?<!:\/\/[^\s/@:]{1,100}:)\b[A-Za-z0-9._%+-]{1,64}@(?:[A-Za-z0-9-]{1,63}\.){1,8}[A-Za-z]{2,24}\b/g },
  { id: 'phone-e164', category: 'PHONE', re: /(?<![\w+])\+[1-9](?:[ .-]?\d){7,14}(?!\d)/g },
  // National-format numbers only when labelled ("Mobile: 98765 43210", "tel 020 7946 0958").
  { id: 'phone-labelled', category: 'PHONE', re: /\b(?:phone|mobile|mob|tel|telephone|cell|whatsapp|contact (?:no|number))\b\.?[\s:#-]{0,4}(?<v>\(?\d[\d ().-]{6,18}\d)/gi, group: 'v', validate: labelledPhoneValid },
];

export const DEFAULT_CATEGORIES = { CARD: true, SECRET: true, GOVID: true, EMAIL: true, PHONE: false, CUSTOM: true };
