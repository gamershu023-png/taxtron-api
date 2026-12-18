const lines = (s) => String(s || '').split('\n').map((x) => x.trim()).filter(Boolean);

// "SUP: @partner.org" / "SUP: EMP-0001" lines <-> { SUP: { values, emailDomains } }
export function parseProjectAllowlists(text) {
  const out = {};
  for (const line of lines(text)) {
    const m = /^([A-Za-z][A-Za-z0-9_]{0,19})\s*:\s*(.+)$/.exec(line);
    if (!m) continue;
    const key = m[1].toUpperCase();
    const entry = out[key] || (out[key] = { values: [], emailDomains: [] });
    const v = m[2].trim();
    if (v.startsWith('@')) entry.emailDomains.push(v.slice(1));
    else entry.values.push(v);
  }
  return out;
}

export function formatProjectAllowlists(map) {
  return Object.entries(map || {}).flatMap(([k, v]) => [
    ...(v.emailDomains || []).map((d) => `${k}: @${d}`),
    ...(v.values || []).map((x) => `${k}: ${x}`),
  ]).join('\n');
}
