// ADF-safe redactor. Jira stores descriptions and comments as Atlassian Document Format
// JSON. We only rewrite `text` leaves (plus URLs in link marks and smart links), so
// tables, panels, mentions, code blocks and formatting keep their structure.
import { randomBytes } from 'crypto';

const ID_ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'; // Crockford base32, no I L O U

export function randomTokenId() {
  const bytes = randomBytes(4);
  let id = '';
  for (let i = 0; i < 4; i += 1) id += ID_ALPHABET[bytes[i] % 32];
  return `BV-${id}`;
}

export function formatToken(category, tokenId) {
  return `[REDACTED:${category}:${tokenId}]`;
}

export const TOKEN_RE = /\[REDACTED:(CARD|SECRET|GOVID|EMAIL|PHONE|CUSTOM):(BV-[0-9A-Z]{4})\]/g;

// Makes token ids unique within one issue (4 chars = ~1M ids; collisions are retried).
export function createTokenFactory(usedIds = new Set(), gen = randomTokenId) {
  return () => {
    for (let i = 0; i < 50; i += 1) {
      const id = gen();
      if (!usedIds.has(id)) {
        usedIds.add(id);
        return id;
      }
    }
    throw new Error('Could not allocate a unique redaction token id');
  };
}

// Redacts one plain string. Returns { text, findings }.
// `memo` (optional Map) makes a value that repeats within one document reuse its token:
// one value, one token, one vaulted original.
export function redactText(text, detect, nextTokenId, field = 'text', memo = null) {
  const matches = detect(text);
  if (!matches.length) return { text, findings: [] };
  let out = '';
  let cursor = 0;
  const findings = [];
  for (const m of matches) {
    const memoKey = memo ? `${m.category}\u0000${sameValueKey(m.value)}` : null;
    const known = memo && memo.get(memoKey);
    const tokenId = known || nextTokenId();
    out += text.slice(cursor, m.start) + formatToken(m.category, tokenId);
    cursor = m.end;
    if (known) continue;
    if (memo) memo.set(memoKey, tokenId);
    findings.push({ tokenId, category: m.category, ruleId: m.ruleId, original: m.value, field });
  }
  out += text.slice(cursor);
  return { text: out, findings };
}

// Compares a value found in a link's href with one found in its visible text
// (hrefs may be percent-encoded, e.g. mailto:jane%40example.org).
function sameValueKey(value) {
  let v = String(value || '');
  try { v = decodeURIComponent(v); } catch { /* keep as is */ }
  return v.trim().toLowerCase();
}

function redactUrl(url, detect, nextTokenId, field, findings, memo) {
  if (typeof url !== 'string') return url;
  const r = redactText(url, detect, nextTokenId, field, memo);
  findings.push(...r.findings);
  return r.text;
}

const PEM_BEGIN = /-----BEGIN (?:[A-Z0-9]{1,20} ){0,3}PRIVATE KEY(?: BLOCK)?-----/g;
const PEM_END = /-----END (?:[A-Z0-9]{1,20} ){0,3}PRIVATE KEY(?: BLOCK)?-----/;
const MAX_PEM_NODES = 400;

// True when text opens a private key block that is not closed in the same text.
function opensPemBlock(text) {
  let last = -1;
  for (const m of text.matchAll(PEM_BEGIN)) last = m.index;
  return last >= 0 && !PEM_END.test(text.slice(last));
}

// String attributes that Jira renders as visible text.
const TEXT_ATTRS = { expand: ['title'], nestedExpand: ['title'], status: ['text'], placeholder: ['text'] };

// Walks an ADF document and returns { doc, findings, changed }. The input is not mutated.
// A private key pasted as several paragraphs or lines (one text node each) is tracked
// across nodes: everything from BEGIN to END is redacted, not only the header line.
export function redactAdf(doc, detect, nextTokenId, field = 'description') {
  const findings = [];
  const MAX_DEPTH = 1000; // Jira never nests this deep; refuse rather than skip (skipping would leak)
  const pem = { active: false, nodes: 0 };
  const memo = new Map(); // value -> token within this document

  function redactWhole(text) {
    const tokenId = nextTokenId();
    findings.push({ tokenId, category: 'SECRET', ruleId: 'private-key-split', original: text, field });
    return formatToken('SECRET', tokenId);
  }

  function redactLeafText(text) {
    if (pem.active) {
      const end = PEM_END.exec(text);
      if (!end) {
        pem.nodes += 1;
        if (pem.nodes > MAX_PEM_NODES) pem.active = false;
        return text.trim() ? redactWhole(text) : text;
      }
      pem.active = false;
      const cut = end.index + end[0].length;
      return redactWhole(text.slice(0, cut)) + redactLeafText(text.slice(cut));
    }
    const r = redactText(text, detect, nextTokenId, field, memo);
    findings.push(...r.findings);
    if (opensPemBlock(text)) { pem.active = true; pem.nodes = 0; }
    return r.text;
  }

  function walk(node, depth) {
    if (depth > MAX_DEPTH) throw new Error('ADF document is nested too deeply to scan safely');
    if (!node || typeof node !== 'object') return node;
    if (Array.isArray(node)) return node.map((n) => walk(n, depth + 1));

    // Leave user mentions, emoji, dates and media untouched.
    if (node.type === 'mention' || node.type === 'emoji' || node.type === 'date' || node.type === 'media' || node.type === 'mediaInline') {
      return node;
    }

    if (node.type === 'text' && typeof node.text === 'string') {
      // Jira auto-links typed emails and URLs, so the same value usually sits in the
      // href too; the memo gives it the token already used in the visible text.
      const text = redactLeafText(node.text);
      let marks = node.marks;
      if (Array.isArray(marks)) {
        marks = marks.flatMap((mark) => {
          if (mark && mark.type === 'link' && mark.attrs && typeof mark.attrs.href === 'string') {
            const href = redactUrl(mark.attrs.href, detect, nextTokenId, field, findings, memo);
            // A redacted href is no longer a valid link (e.g. mailto:), so drop the link mark.
            if (href !== mark.attrs.href) return [];
          }
          return [mark];
        });
      }
      const next = { ...node, text };
      if (marks !== undefined) {
        if (marks.length) next.marks = marks; else delete next.marks;
      }
      return next;
    }

    // Smart links carry a URL in attrs; turn a sensitive one into plain redacted text.
    if ((node.type === 'inlineCard' || node.type === 'blockCard' || node.type === 'embedCard') && node.attrs && typeof node.attrs.url === 'string') {
      const url = redactUrl(node.attrs.url, detect, nextTokenId, field, findings, memo);
      if (url !== node.attrs.url) {
        const textNode = { type: 'text', text: url };
        return node.type === 'inlineCard' ? textNode : { type: 'paragraph', content: [textNode] };
      }
      return node;
    }

    const next = { ...node };
    const attrNames = TEXT_ATTRS[node.type];
    if (attrNames && node.attrs) {
      const attrs = { ...node.attrs };
      for (const a of attrNames) {
        if (typeof attrs[a] === 'string') {
          const r = redactText(attrs[a], detect, nextTokenId, field, memo);
          findings.push(...r.findings);
          attrs[a] = r.text;
        }
      }
      next.attrs = attrs;
    }
    if (Array.isArray(node.content)) next.content = node.content.map((c) => walk(c, depth + 1));
    return next;
  }

  const out = walk(doc, 0);
  return { doc: out, findings, changed: findings.length > 0 };
}

// Lists redaction tokens already present in an ADF doc or string.
export function collectTokens(value) {
  const json = typeof value === 'string' ? value : JSON.stringify(value || '');
  const out = [];
  for (const m of json.matchAll(TOKEN_RE)) out.push({ category: m[1], tokenId: m[2] });
  return out;
}

// Plain-text view of an ADF document (used for attachment-free previews and tests).
export function adfToText(doc) {
  const parts = [];
  (function walk(n) {
    if (!n) return;
    if (Array.isArray(n)) { n.forEach(walk); return; }
    if (n.type === 'text') parts.push(n.text);
    if (n.type === 'mention') parts.push(n.attrs && n.attrs.text ? n.attrs.text : '@mention');
    if (n.content) walk(n.content);
  }(doc));
  return parts.join(' ');
}
