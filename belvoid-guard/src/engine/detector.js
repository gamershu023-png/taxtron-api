// Zero-egress detector: deterministic regex candidates + validators (Luhn, entropy,
// mod-97, SSN bounds, Verhoeff). No network calls, no AI.
import { BUILTIN_RULES, DEFAULT_CATEGORIES } from './patterns';

export const MAX_CUSTOM_PATTERN_LENGTH = 120;
export const MAX_SCAN_CHARS = 100000; // per text value; longer text is scanned in this many chars
const CUSTOM_RULE_BUDGET_MS = 50; // per rule per scan

// Rejects custom patterns that can backtrack catastrophically or are otherwise unsafe.
// JavaScript regexes cannot be interrupted, so the guard is: refuse risky shapes up
// front, scan bounded input, and drop a rule for the rest of the scan if it gets slow.
export function validateCustomPattern(pattern, flags = '') {
  if (typeof pattern !== 'string' || pattern.length === 0) return { ok: false, error: 'Pattern is empty.' };
  if (pattern.length > MAX_CUSTOM_PATTERN_LENGTH) {
    return { ok: false, error: `Pattern is longer than ${MAX_CUSTOM_PATTERN_LENGTH} characters.` };
  }
  if (!/^[imsu]*$/.test(flags)) return { ok: false, error: 'Only the i, m, s and u flags are allowed.' };
  if (/\\[1-9]|\\k</.test(pattern)) return { ok: false, error: 'Backreferences are not allowed.' };
  if (/\(\?<[=!]/.test(pattern)) return { ok: false, error: 'Lookbehind is not allowed.' };
  // A quantified group that itself contains a quantifier or alternation, e.g. (a+)+, (a|aa)*, (\w*){2,}
  const groupWithInnerRepeat = /\((?:\?:)?(?:[^()\\]|\\.)*(?:[+*?}|])(?:[^()\\]|\\.)*\)\s*(?:[+*]|\{\d+,\d*\})/;
  if (groupWithInnerRepeat.test(pattern)) {
    return { ok: false, error: 'Nested repetition like (a+)+ or (a|b)* can freeze the scanner. Simplify the pattern.' };
  }
  // Adjacent unbounded quantifiers over overlapping classes, e.g. \d*\d* or .*.*
  if (/(?:\.|\\[dwsDWS]|\])[*+](?:\.|\\[dwsDWS]|\[[^\]]*\])[*+]/.test(pattern)) {
    return { ok: false, error: 'Two unbounded repeats in a row can freeze the scanner. Simplify the pattern.' };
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
    const v = validateCustomPattern(r.pattern, r.flags || '');
    if (!v.ok) continue;
    out.push({ id: `custom:${r.id}`, category: 'CUSTOM', re: new RegExp(r.pattern, `${(r.flags || '').replace(/g/g, '')}g`), custom: true, name: r.name });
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

// Builds a reusable scanner for a config:
// { categories: {CARD:true,...}, allowlist: {values:[], emailDomains:[]}, customRules: [...] }
export function createDetector(config = {}) {
  const categories = { ...DEFAULT_CATEGORIES, ...(config.categories || {}) };
  const rules = BUILTIN_RULES.filter((r) => categories[r.category]);
  if (categories.CUSTOM) rules.push(...compileCustomRules(config.customRules));
  const allow = config.allowlist || {};

  return function detect(text) {
    if (typeof text !== 'string' || !text) return [];
    const input = text.length > MAX_SCAN_CHARS ? text.slice(0, MAX_SCAN_CHARS) : text;
    const found = [];
    for (const rule of rules) {
      const re = new RegExp(rule.re.source, rule.re.flags);
      const started = Date.now();
      let m;
      let guard = 0;
      while ((m = re.exec(input)) !== null) {
        if (m[0].length === 0) { re.lastIndex += 1; continue; }
        guard += 1;
        if (guard > 5000) break;
        if (rule.custom && Date.now() - started > CUSTOM_RULE_BUDGET_MS) break;
        let value = m[0];
        let start = m.index;
        if (rule.group && m.groups && m.groups[rule.group]) {
          value = m.groups[rule.group];
          start = m.index + m[0].lastIndexOf(value);
        }
        if (rule.validate && !rule.validate(value, m)) continue;
        if (isAllowlisted(value, rule.category, allow)) continue;
        found.push({ start, end: start + value.length, value, category: rule.category, ruleId: rule.id });
      }
    }
    return resolveOverlaps(found);
  };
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
