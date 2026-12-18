// Zero-egress detector: deterministic regex candidates + validators (Luhn, entropy,
// mod-97, SSN bounds, Verhoeff). No network calls, no AI.
import { BUILTIN_RULES, DEFAULT_CATEGORIES } from './patterns';

export const MAX_CUSTOM_PATTERN_LENGTH = 120;
export const WINDOW_CHARS = 100000; // built-in rules scan long text in windows of this size
const WINDOW_OVERLAP = 12000; // > longest built-in match (PEM block), so nothing is cut in half
export const MAX_SCAN_CHARS = 2000000; // hard cap per text value (Jira fields are 32,767 chars)
export const CUSTOM_CHUNK = 2048; // custom rules only ever see 2 KB at a time...
const CUSTOM_OVERLAP = 256; // ...so a custom match can be at most this long across a chunk edge
const CUSTOM_BUDGET_MS = 250; // total time for all custom rules in one scan

// Splits a pattern into tokens, skipping escapes and character classes, so we can reason
// about quantifiers and groups without being fooled by "\(" or "[+*]".
function tokenize(pattern) {
  const out = [];
  for (let i = 0; i < pattern.length; i += 1) {
    const c = pattern[i];
    if (c === '\\') { out.push({ t: 'atom', v: pattern.slice(i, i + 2) }); i += 1; continue; }
    if (c === '[') {
      let j = i + 1;
      if (pattern[j] === '^') j += 1;
      if (pattern[j] === ']') j += 1;
      while (j < pattern.length && pattern[j] !== ']') { if (pattern[j] === '\\') j += 1; j += 1; }
      out.push({ t: 'atom', v: pattern.slice(i, j + 1) });
      i = j;
      continue;
    }
    if (c === '(') { out.push({ t: 'open', v: pattern.slice(i, i + 3) }); continue; }
    if (c === ')') { out.push({ t: 'close' }); continue; }
    if (c === '|') { out.push({ t: 'alt' }); continue; }
    if (c === '*' || c === '+' || c === '?') {
      out.push({ t: 'quant', v: c, unbounded: c !== '?', repeats: c !== '?' });
      if (pattern[i + 1] === '?' || pattern[i + 1] === '+') i += 1; // lazy / possessive marker
      continue;
    }
    if (c === '{') {
      const m = /^\{(\d+)(,(\d*))?\}/.exec(pattern.slice(i));
      if (m) {
        const min = Number(m[1]);
        const max = m[2] ? (m[3] === '' ? Infinity : Number(m[3])) : min;
        out.push({ t: 'quant', v: m[0], unbounded: max === Infinity, repeats: max > 1 });
        i += m[0].length - 1;
        if (pattern[i + 1] === '?') i += 1;
        continue;
      }
    }
    out.push({ t: 'atom', v: c });
  }
  return out;
}

// Rejects custom patterns that can backtrack badly. JavaScript regexes cannot be
// interrupted, so the guard has three layers: only "simple" shapes are accepted, custom
// rules only ever run on 2 KB chunks, and all custom rules share a 250 ms budget per scan.
export function validateCustomPattern(pattern, flags = '') {
  if (typeof pattern !== 'string' || pattern.length === 0) return { ok: false, error: 'Pattern is empty.' };
  if (pattern.length > MAX_CUSTOM_PATTERN_LENGTH) {
    return { ok: false, error: `Pattern is longer than ${MAX_CUSTOM_PATTERN_LENGTH} characters.` };
  }
  if (typeof flags !== 'string' || !/^[imsu]*$/.test(flags) || new Set(flags).size !== flags.length) {
    return { ok: false, error: 'Only the i, m, s and u flags are allowed.' };
  }
  if (/\\[1-9]|\\k</.test(pattern)) return { ok: false, error: 'Backreferences are not allowed.' };
  if (/\(\?<[=!]/.test(pattern)) return { ok: false, error: 'Lookbehind is not allowed.' };

  const tokens = tokenize(pattern);
  // A repeated group that itself repeats or alternates: (a+)+, (a|aa)*, (.*a){20}, (?:x+y?){2,}
  const stack = [];
  for (let i = 0; i < tokens.length; i += 1) {
    const tk = tokens[i];
    if (tk.t === 'open') stack.push({ risky: false });
    else if ((tk.t === 'quant' && tk.repeats) || tk.t === 'alt') {
      if (stack.length) stack[stack.length - 1].risky = true;
    } else if (tk.t === 'close') {
      const g = stack.pop() || { risky: false };
      const next = tokens[i + 1];
      if (g.risky && next && next.t === 'quant' && next.repeats) {
        return { ok: false, error: 'Nested repetition like (a+)+ or (a|b)* can freeze the scanner. Simplify the pattern.' };
      }
      if (g.risky && stack.length) stack[stack.length - 1].risky = true;
    }
  }
  // More than one unbounded repeat (*, +, {n,}) allows polynomial blow-ups like \d*\s?\d*x.
  const unbounded = tokens.filter((tk) => tk.t === 'quant' && tk.unbounded).length;
  if (unbounded > 1) {
    return { ok: false, error: 'Use at most one open-ended repeat (*, + or {n,}). Use bounded counts like {1,20} for the rest.' };
  }
  let re;
  try {
    re = new RegExp(pattern, `${flags}g`);
  } catch (e) {
    return { ok: false, error: `Invalid regular expression: ${e.message}` };
  }
  if (re.test('')) return { ok: false, error: 'Pattern matches empty text.' };
  return { ok: true };
}

function compileCustomRules(customRules = []) {
  const out = [];
  for (const r of customRules) {
    if (!r || r.enabled === false) continue;
    const flags = typeof r.flags === 'string' ? r.flags : '';
    const v = validateCustomPattern(r.pattern, flags);
    if (!v.ok) continue;
    out.push({ id: `custom:${r.id}`, category: 'CUSTOM', re: new RegExp(r.pattern, `${flags}g`), custom: true, name: r.name });
  }
  return out;
}

function isAllowlisted(value, category, allow) {
  if (!allow) return false;
  const v = value.trim().toLowerCase();
  if (allow.values && allow.values.some((a) => a.trim().toLowerCase() === v)) return true;
  if (category === 'EMAIL' && allow.emailDomains && allow.emailDomains.length) {
    const domain = v.split('@')[1] || '';
    return allow.emailDomains.some((d) => {
      const dd = d.trim().toLowerCase().replace(/^@/, '');
      return dd && (domain === dd || domain.endsWith(`.${dd}`));
    });
  }
  return false;
}

function runRule(rule, input, base, allow, found) {
  const re = new RegExp(rule.re.source, rule.re.flags);
  let m;
  let guard = 0;
  while ((m = re.exec(input)) !== null) {
    if (m[0].length === 0) { re.lastIndex += 1; continue; }
    guard += 1;
    if (guard > 5000) break;
    let value = m[0];
    let start = m.index;
    if (rule.group && m.groups && m.groups[rule.group]) {
      value = m.groups[rule.group];
      start = m.index + m[0].lastIndexOf(value);
    }
    if (rule.refine) {
      const span = rule.refine(value, m);
      if (!span) continue;
      start += span.offset;
      value = value.substr(span.offset, span.length);
    } else if (rule.validate && !rule.validate(value, m)) {
      continue;
    }
    if (isAllowlisted(value, rule.category, allow)) continue;
    found.push({ start: base + start, end: base + start + value.length, value, category: rule.category, ruleId: rule.id });
  }
}

// Builds a reusable scanner for a config:
// { categories: {CARD:true,...}, allowlist: {values:[], emailDomains:[]}, customRules: [...] }
export function createDetector(config = {}) {
  const categories = { ...DEFAULT_CATEGORIES, ...(config.categories || {}) };
  const builtins = BUILTIN_RULES.filter((r) => categories[r.category]);
  const customs = categories.CUSTOM ? compileCustomRules(config.customRules) : [];
  const allow = config.allowlist || {};

  function detect(text) {
    detect.customTimedOut = false;
    if (typeof text !== 'string' || !text) return [];
    const input = text.length > MAX_SCAN_CHARS ? text.slice(0, MAX_SCAN_CHARS) : text;
    const found = [];
    for (let base = 0; base < input.length; base += WINDOW_CHARS - WINDOW_OVERLAP) {
      const win = input.slice(base, base + WINDOW_CHARS);
      for (const rule of builtins) runRule(rule, win, base, allow, found);
      if (base + WINDOW_CHARS >= input.length) break;
    }
    if (customs.length) {
      const started = Date.now();
      outer: for (let base = 0; base < input.length; base += CUSTOM_CHUNK - CUSTOM_OVERLAP) {
        const chunk = input.slice(base, base + CUSTOM_CHUNK);
        for (const rule of customs) {
          if (Date.now() - started > CUSTOM_BUDGET_MS) { detect.customTimedOut = true; break outer; }
          runRule(rule, chunk, base, allow, found);
        }
        if (base + CUSTOM_CHUNK >= input.length) break;
      }
    }
    return resolveOverlaps(found);
  }
  return detect;
}

// Keeps the earliest, then longest match; drops anything overlapping a kept match.
export function resolveOverlaps(matches) {
  const sorted = [...matches].sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
  const kept = [];
  let lastEnd = -1;
  for (const m of sorted) {
    if (m.start >= lastEnd) {
      kept.push(m);
      lastEnd = m.end;
    }
  }
  return kept;
}

export function detect(text, config) {
  return createDetector(config)(text);
}
