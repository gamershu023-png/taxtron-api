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
  const isSep = (c) => c === ' ' || c === '-' || c === '.';
  const starts = [];
  const ends = [];
  for (let i = 0; i < raw.length; i += 1) {
    if (isSep(raw[i])) continue;
    if (i === 0 || isSep(raw[i - 1])) starts.push(i);
    if (i === raw.length - 1 || isSep(raw[i + 1])) ends.push(i + 1);
  }
  let best = null;
  for (const a of starts) {
    for (const b of ends) {
      if (b <= a) continue;
      const span = raw.slice(a, b);
      const n = span.replace(/[ .-]/g, '').length;
      if (n < 13 || n > 19) continue;
      // Real cards are printed in groups of 4-6 (4-4-4-4, 4-6-5, 4-4-4-4-3), never 1.2.3...
      const groups = span.split(/[ .-]/);
      if (groups.length > 1 && groups.slice(0, -1).some((g) => g.length < 4 || g.length > 6)) continue;
      if ((!best || span.length > best.length) && cardValid(span)) best = { offset: a, length: span.length };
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
  // HTTP auth headers: "Authorization: Bearer <token>" / "Basic <base64>".
  { id: 'bearer-token', category: 'SECRET', re: /\b(?:Bearer|Basic|Token)\s{1,3}(?<v>[A-Za-z0-9._~+/=-]{16,4000})/g, group: 'v', validate: (s, m) => highEntropy(m.groups.v) && /\d/.test(m.groups.v) },
  { id: 'assigned-secret', category: 'SECRET', re: /\b(?:password|passwd|pwd|secret|api[_-]?key|apikey|access[_-]?token|auth[_-]?token|client[_-]?secret)["']?\s{0,3}[:=]\s{0,3}["']?(?<v>[^\s"'`,;]{12,200})/gi, group: 'v', validate: assignedSecretValid },

  // Government IDs.
  { id: 'us-ssn', category: 'GOVID', re: /(?<![\d-])\d{3}[- ]\d{2}[- ]\d{4}(?![\d-])/g, validate: ssnValid },
  { id: 'uk-nino', category: 'GOVID', re: /\b[A-CEGHJ-PR-TW-Z][A-CEGHJ-NPR-TW-Z] ?\d{2} ?\d{2} ?\d{2} ?[A-D]\b/g, validate: ukNiValid },
  { id: 'iban', category: 'GOVID', re: /\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){2,7}(?: ?[A-Z0-9]{1,4})?\b/g, validate: ibanValid },
  { id: 'india-pan', category: 'GOVID', re: /\b[A-Z]{3}[PCHFATBLJG][A-Z]\d{4}[A-Z]\b/g },
  { id: 'india-aadhaar', category: 'GOVID', re: /(?<![\d-])[2-9]\d{3}[ -]?\d{4}[ -]?\d{4}(?![\d-])/g, validate: aadhaarValid },

  // Contact PII.
  { id: 'email', category: 'EMAIL', re: /\b[A-Za-z0-9._%+-]{1,64}@(?:[A-Za-z0-9-]{1,63}\.){1,8}[A-Za-z]{2,24}\b/g },
  { id: 'phone-e164', category: 'PHONE', re: /(?<![\w+])\+[1-9](?:[ .-]?\d){7,14}(?!\d)/g },
];

export const DEFAULT_CATEGORIES = { CARD: true, SECRET: true, GOVID: true, EMAIL: true, PHONE: false, CUSTOM: true };
