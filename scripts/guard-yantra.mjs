// Line-art yantras for belvoid.com, generated as inline SVG (no script, no external files).
// sriYantraSvg(): the classical Sri Yantra, using the same nine-triangle geometry as the old
// site's canvas animation (assets/site/sri-yantra.js, RAW_TRIANGLES), plus lotus rings and the
// bhupura (square enclosure with four gates).
// guardYantraSvg(): Belvoid Guard's protection layers drawn as a yantra: the bindu is your Jira
// text, the rings are what Guard does around it, and the four gates are the four Jira scopes.

const f = (n) => Number(n.toFixed(2));
const pt = (r, a) => [f(r * Math.cos(a)), f(r * Math.sin(a))];

// Innermost to outermost. Screen space: -y is up. Unit radius 1.
const SRI_TRIANGLES = [
  { apexY: 0.175, baseY: -0.088, halfW: 0.2048 },
  { apexY: -0.405, baseY: 0.175, halfW: 0.3752 },
  { apexY: 0.355, baseY: -0.225, halfW: 0.3927 },
  { apexY: -0.615, baseY: 0.355, halfW: 0.4607 },
  { apexY: 0.575, baseY: -0.405, halfW: 0.4811 },
  { apexY: -0.775, baseY: 0.775, halfW: 0.632 },
  { apexY: 0.775, baseY: -0.775, halfW: 0.632 },
  { apexY: -1.0, baseY: 0.575, halfW: 0.8182 },
  { apexY: 1.0, baseY: -0.615, halfW: 0.7885 }
];

function petals(n, r0, r1, cls, extra = "", offset = -Math.PI / 2) {
  const out = [];
  const half = Math.PI / n;
  for (let i = 0; i < n; i++) {
    const a = offset + (i * 2 * Math.PI) / n;
    const [x0, y0] = pt(r0, a - half);
    const [x1, y1] = pt(r0, a + half);
    const [tx, ty] = pt(r1, a);
    const [c0x, c0y] = pt(r0 + (r1 - r0) * 0.95, a - half * 0.92);
    const [c1x, c1y] = pt(r0 + (r1 - r0) * 0.95, a + half * 0.92);
    out.push(`<path class="${cls}"${extra} style="--i:${i}" pathLength="1" d="M${x0} ${y0}Q${c0x} ${c0y} ${tx} ${ty}Q${c1x} ${c1y} ${x1} ${y1}"/>`);
  }
  return out.join("");
}

// Square enclosure with a T-shaped gate in the middle of each side.
function bhupuraPath(s, gw, gd) {
  const side = [[-s, -s], [-gw, -s], [-gw, -s - gd], [-gw - gd * 0.6, -s - gd], [-gw - gd * 0.6, -s - gd * 2], [gw + gd * 0.6, -s - gd * 2], [gw + gd * 0.6, -s - gd], [gw, -s - gd], [gw, -s]];
  const pts = [];
  for (let k = 0; k < 4; k++) {
    const c = [1, 0, -1, 0][k], sn = [0, 1, 0, -1][k];
    for (const [x, y] of side) pts.push([f(x * c - y * sn), f(x * sn + y * c)]);
  }
  return "M" + pts.map((p) => p.join(" ")).join("L") + "Z";
}

export function sriYantraSvg({ cls = "yantra draw", label = "Sri Yantra" } = {}) {
  const R = 100;
  const tris = SRI_TRIANGLES.map((t, i) => {
    const d = `M0 ${f(t.apexY * R)}L${f(t.halfW * R)} ${f(t.baseY * R)}L${f(-t.halfW * R)} ${f(t.baseY * R)}Z`;
    return `<path class="y-tri" style="--i:${i}" pathLength="1" d="${d}"/>`;
  }).join("");
  const ring = (r, i) => `<circle class="y-ring" style="--i:${i}" pathLength="1" r="${r}"/>`;
  return `<svg class="${cls}" viewBox="-232 -232 464 464" role="img" aria-label="${label}" focusable="false">
<g>${tris}<circle class="y-bindu" r="3.2"/>${ring(102, 0)}${petals(8, 104, 136, "y-petal")}${ring(138, 1)}${petals(16, 140, 170, "y-petal", "", -Math.PI / 2 + Math.PI / 16)}${ring(173, 2)}${ring(178, 3)}${ring(183, 4)}${[0, 1, 2].map((k) => `<path class="y-gate" style="--i:${k}" pathLength="1" d="${bhupuraPath(194 + k * 7, 30, 9)}"/>`).join("")}</g>
</svg>`;
}

export const GUARD_LAYERS = [
  ["data", "Your Jira text", "The bindu at the centre: summaries, descriptions, environment and comments. Everything else exists to protect it."],
  ["detect", "Detect", "The upward triangle. Patterns find candidates, then checksums and entropy confirm them: Luhn for cards, mod-97 for IBANs, Verhoeff for Aadhaar."],
  ["mask", "Mask", "The downward triangle. Each confirmed value becomes a token such as <code>[REDACTED:CARD:BV-7Q2F]</code>. Tables, links and formatting stay as they were."],
  ["rules", "Six categories", "The six petals: payment cards, secrets, government and bank IDs, email, phone, and your own rules."],
  ["vault", "Vault", "On Advanced, originals are sealed with AES-256-GCM in your site's Forge storage. Only Jira admins or people you name can reveal one."],
  ["retain", "Retention", "On Advanced, daily JQL policies permanently redact old tickets and record a SHA-256 certificate of what was removed."],
  ["audit", "Audit", "Every mask, reveal and purge is written to a signed, append-only log you can export as CSV."],
  ["gates", "Four gates, no way out", "The four Jira scopes are the only ways in. No gate leads out: the app declares no external domains, so your data stays inside Atlassian."]
];

export function guardYantraSvg() {
  const L = (key, inner) => `<g class="gy-l" data-l="${key}">${inner}</g>`;
  const stroke = 'fill="none" stroke="currentColor"';
  const up = `M0 -72L62.35 36L-62.35 36Z`;
  const down = `M0 72L62.35 -36L-62.35 -36Z`;
  // Each number sits on its own layer, spread around the circle so none overlap.
  const D = Math.PI / 180;
  const badgeAt = { detect: [56, -90 * D], mask: [56, 90 * D], rules: [118, -30 * D], vault: [84, -150 * D], retain: [150, 30 * D], audit: [168, 150 * D] };
  const badges = GUARD_LAYERS.map(([key], i) => {
    if (key === "data") return "";
    const [x, y] = key === "gates" ? [196, 120] : pt(...badgeAt[key]);
    return `<g class="gy-l" data-l="${key}"><circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="currentColor" stroke-width="1.2"/><text x="${x}" y="${f(y + 3.8)}" text-anchor="middle">${i + 1}</text></g>`;
  }).join("");
  return `<svg class="gy-svg yantra" viewBox="-240 -240 480 480" role="img" aria-label="The Belvoid Guard yantra: your Jira text at the centre, surrounded by detection, masking, six detection categories, the vault, retention, the audit log, and an enclosure whose four gates are the app's four Jira scopes." focusable="false">
${L("gates", `<path d="${bhupuraPath(196, 26, 10)}" ${stroke} stroke-width="1.6"/><path d="${bhupuraPath(186, 18, 8)}" ${stroke} stroke-width="1" opacity=".55"/>`)}
${L("audit", `<circle r="168" ${stroke} stroke-width="1.6"/>`)}
${L("retain", `<circle r="150" ${stroke} stroke-width="1.6" stroke-dasharray="2 5"/>`)}
${L("rules", petals(6, 90, 136, "", ` ${stroke} stroke-width="1.6"`))}
${L("vault", `<circle r="84" ${stroke} stroke-width="1.6"/>`)}
${L("detect", `<path d="${up}" ${stroke} stroke-width="1.8" stroke-linejoin="round"/>`)}
${L("mask", `<path d="${down}" ${stroke} stroke-width="1.8" stroke-linejoin="round"/>`)}
${L("data", `<circle r="7" fill="currentColor"/><circle r="15" ${stroke} stroke-width="1" opacity=".6"/>`)}
${badges}
<text x="0" y="-${196 + 32}" text-anchor="middle" class="gy-gate">read:jira-work</text>
<text x="0" y="${196 + 39}" text-anchor="middle" class="gy-gate">write:jira-work</text>
<text x="-${196 + 32}" y="0" text-anchor="middle" transform="rotate(-90 -${196 + 32} 0)" class="gy-gate">storage:app</text>
<text x="${196 + 32}" y="0" text-anchor="middle" transform="rotate(90 ${196 + 32} 0)" class="gy-gate">report:personal-data</text>
</svg>`;
}
