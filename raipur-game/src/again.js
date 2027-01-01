// Runs right after boot.js. A weak network or a bot check can refuse any single file, and boot.js, which asks again for
// all the others, can't do that for itself or for the stylesheet. If this file is refused too, index.html shows a link.
(async () => {
const el = document.documentElement, src = document.querySelector('script[src*="boot.js"]').src, css = document.querySelector('link[rel="stylesheet"]');
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), more = (u, k) => u + (u.includes('?') ? '&' : '?') + 'again=' + k;
for (let k = 1; !el.dataset.boot && k < 7; k++) try { await import(more(src, k)); } catch { await wait(400 * 2 ** k); }
const bare = () => !getComputedStyle(el).getPropertyValue('--yel'); // a refused stylesheet still has a sheet, an empty one
for (let k = 1; bare() && k < 7; k++) await new Promise((r) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = more(css.href, k); l.onload = r; l.onerror = () => { l.remove(); wait(400 * 2 ** k).then(r); }; css.after(l); });
})();
