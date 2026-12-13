/*
 * Belvoid safe markdown. Load right AFTER /assets/vendor/marked-15.0.12.min.js.
 * AI answers, saved chats and pasted text are untrusted: marked turns `<img onerror=...>` or
 * `[x](javascript:...)` into live HTML. This wraps marked.parse so everything it returns is
 * cleaned (no scripts, frames, forms, event handlers, javascript:/vbscript: links or style tags).
 * If marked failed to load, a plain-text stand-in is used instead of raw HTML.
 */
(function () {
  "use strict";
  var DROP = { SCRIPT: 1, STYLE: 1, IFRAME: 1, FRAME: 1, FRAMESET: 1, OBJECT: 1, EMBED: 1, APPLET: 1, LINK: 1, META: 1, BASE: 1, FORM: 1, INPUT: 1, BUTTON: 1, TEXTAREA: 1, SELECT: 1, OPTION: 1, SVG: 1, MATH: 1, TEMPLATE: 1, NOSCRIPT: 1, AUDIO: 1, VIDEO: 1, SOURCE: 1, TRACK: 1, PORTAL: 1 };
  var URL_ATTRS = { href: 1, src: 1, xlink: 1, action: 1, formaction: 1, poster: 1, background: 1, cite: 1, srcset: 1 };

  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function safeUrl(v, isImg) {
    var t = String(v || "").replace(/[\u0000- \u007f-\u009f]/g, "").toLowerCase();
    if (/^(https?:|mailto:|tel:|#|\/(?!\/)|\.\/|\.\.\/)/.test(t)) return true;
    if (isImg && /^data:image\/(png|jpe?g|gif|webp);/.test(t)) return true;
    if (!/^[a-z][a-z0-9+.-]*:/.test(t) && !/^\/\//.test(t)) return true; // relative
    return false;
  }

  function clean(node) {
    var kids = Array.prototype.slice.call(node.childNodes);
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el.nodeType === 8) { node.removeChild(el); continue; } // comments
      if (el.nodeType !== 1) continue;
      if (DROP[el.nodeName.toUpperCase()]) { node.removeChild(el); continue; }
      var attrs = Array.prototype.slice.call(el.attributes);
      for (var j = 0; j < attrs.length; j++) {
        var name = attrs[j].name.toLowerCase();
        if (name.indexOf("on") === 0 || name === "style" || name === "srcdoc" || name.indexOf("xlink:") === 0 || name === "formaction") {
          el.removeAttribute(attrs[j].name);
        } else if (URL_ATTRS[name] && !safeUrl(attrs[j].value, el.nodeName === "IMG")) {
          el.removeAttribute(attrs[j].name);
        }
      }
      if (el.nodeName === "A") {
        el.setAttribute("rel", "noopener noreferrer nofollow");
        if (/^https?:/i.test(el.getAttribute("href") || "")) el.setAttribute("target", "_blank");
      }
      clean(el);
    }
  }

  function sanitizeHtml(html) {
    try {
      var doc = new DOMParser().parseFromString("<!doctype html><body>" + String(html || ""), "text/html");
      clean(doc.body);
      return doc.body.innerHTML;
    } catch (e) {
      return escapeHtml(html);
    }
  }

  function plain(text) {
    return escapeHtml(text).replace(/\n/g, "<br>");
  }

  var m = window.marked;
  if (!m || typeof m.parse !== "function") {
    window.marked = { parse: plain, setOptions: function () {}, use: function () {} };
  } else if (!m.__belvoidSafe) {
    var rawParse = m.parse.bind(m);
    var wrapped = function (src, opts) {
      var out = rawParse(String(src == null ? "" : src), opts);
      return out && typeof out.then === "function" ? out.then(sanitizeHtml) : sanitizeHtml(out);
    };
    try {
      m.parse = wrapped;
      m.__belvoidSafe = true;
    } catch (e) {
      window.marked = { parse: wrapped, setOptions: function (o) { try { m.setOptions(o); } catch (_) {} }, use: function () {}, __belvoidSafe: true };
    }
  }
  window.belvoidSanitizeHtml = sanitizeHtml;
  window.belvoidEscapeHtml = escapeHtml;
})();
