// Fills a page template of the Website Kit. Everything typed is escaped, so an answer can never become code.
//   {{key}}  the answer        {{tel:key}}  an Indian mobile number with 91 in front        {{url:key}}  for use in a link
//   {{#key}} ... {{/key}}  left out when the answer is empty. A list repeats it for each line, and {{1}} {{2}} {{3}} are
//   the parts between | signs; {{first:html}} and {{last:html}} appear only on the first and last line.
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export function phone(v) {
  const d = String(v).replace(/[०-९]/g, (c) => c.charCodeAt(0) - 0x966).replace(/\D/g, "").replace(/^0+/, "");
  return d.length === 10 ? "91" + d : d;
}
// A link typed without https:// would open inside the site itself, and only web, mail and phone links are allowed.
const link = (v) => (/^(https?:\/\/|mailto:|tel:)/i.test(v) ? v : /^[\w-]+(\.[\w-]+)+/.test(v) ? "https://" + v : "#");
const put = (html, v) => html
  .replace(/(href=")\{\{(\w+)\}\}/g, (_, a, k) => a + esc(link(String(v[k] ?? "").trim())))
  .replace(/\{\{(?:(tel|url):)?(\w+)\}\}/g, (_, how, k) => { const x = String(v[k] ?? "").trim(); return how === "tel" ? phone(x) : how === "url" ? encodeURIComponent(x) : esc(x); });
const sections = (html, v, each) => html.replace(/\{\{#(\w+)\}\}([\s\S]*?)\{\{\/\1\}\}/g, (_, k, inner) => each(k, inner, v));

export function fill(template, values) {
  const lists = new Set((template.fields || []).filter((f) => f.type === "list").map((f) => f.k));
  const html = sections(template.html, values, (k, inner) => {
    if (!lists.has(k)) return String(values[k] ?? "").trim() ? inner : "";
    const lines = String(values[k] ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
    return lines.map((line, i) => {
      const parts = { ...values, ...Object.fromEntries(line.split("|").map((p, n) => [n + 1, p.trim()])) };
      const one = sections(inner, parts, (n, x) => (parts[n] ? x : ""))
        .replace(/\{\{first:(.*?)\}\}/g, (_, x) => (i ? "" : x)).replace(/\{\{last:(.*?)\}\}/g, (_, x) => (i === lines.length - 1 ? x : ""));
      return put(one, parts);
    }).join("");
  });
  return put(html, values);
}
