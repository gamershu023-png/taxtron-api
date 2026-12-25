// Small helpers for every belvoid.com page: the product menu, and on the home page the tips row, the product
// filter and the silent clips. It also counts visits and buy, email and phone clicks (see api/_lib/site-counts.js). Everything still works as plain links and lists without this file.
(() => {
  const $$ = (sel) => [...document.querySelectorAll(sel)];

  // Daily totals only: the page, what happened and, for a visit from another site, that site's name. No cookie or ID.
  // Browsers that ask not to be tracked are left out, and so is a device where /numbers was opened.
  const count = (() => {
    let off = navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack === "1" || !/(^|\.)belvoid\.com$/.test(location.hostname);
    try { off ||= localStorage.getItem("belvoid_dont_count") === "1"; } catch { /* storage is blocked: count as usual */ }
    const page = location.pathname.replace(/(.)\/+$/, "$1"), once = new Set();
    return (e, r) => {
      if (off || once.has(e)) return;
      once.add(e);
      navigator.sendBeacon?.("/api/count", new Blob([JSON.stringify({ p: page, e, r })], { type: "application/json" }));
    };
  })();
  if ((performance.getEntriesByType("navigation")[0]?.type || "navigate") === "navigate") {
    count("view");
    let from = "";
    try { from = new URL(document.referrer).hostname; } catch { /* opened directly */ }
    if (!/(^|\.)belvoid\.com$/.test(from)) count("visit", from);
  }

  // The Belvoid Guard page used to live at "/". Send old links such as /#pricing to its new address.
  if (location.pathname === "/" && ["#try", "#yantra", "#how", "#architecture", "#never", "#detection", "#pricing", "#status", "#faq"].includes(location.hash)) {
    location.replace("/guard" + location.hash);
    return;
  }

  // The cookie choice, and Google Tag Manager for visitors who allow it.
  document.head.append(Object.assign(document.createElement("script"), { src: "/guard/consent.js" }));

  document.addEventListener("click", (e) => {
    const x = e.target.closest?.("a[href^='mailto:'], a[href^='tel:'], [data-buy]");
    if (x) count(x.dataset.buy ? "buy" : x.protocol === "tel:" ? "call" : "email");
  }, true);
  // An email link does nothing on a computer with no mail program, so say the address and offer other ways to write.
  let mailHelp;
  document.addEventListener("click", (e) => {
    const link = e.target.closest?.("a[href^='mailto:']");
    if (!link) return;
    const url = new URL(link.href), to = decodeURIComponent(url.pathname), hi = document.documentElement.lang === "hi";
    const make = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text, className: cls || "" });
    const gmail = make("a", hi ? "Gmail में लिखें" : "Write in Gmail", "btn btn-solid"), copy = make("button", hi ? "पता कॉपी करें" : "Copy the address", "btn btn-line"), close = make("button", hi ? "बंद करें" : "Close", "btn btn-line");
    const query = new URLSearchParams({ view: "cm", fs: "1", to });
    if (url.searchParams.get("subject")) query.set("su", url.searchParams.get("subject"));
    if (url.searchParams.get("body")) query.set("body", url.searchParams.get("body"));
    Object.assign(gmail, { href: "https://mail.google.com/mail/?" + query, target: "_blank", rel: "noopener" });
    copy.type = close.type = "button";
    copy.addEventListener("click", async () => { try { await navigator.clipboard.writeText(to); copy.textContent = hi ? "कॉपी हो गया" : "Copied"; } catch { copy.textContent = to; } });
    const help = make("div", "", "mail-help"), row = make("div", "", "cta");
    help.setAttribute("role", "status");
    close.addEventListener("click", () => { help.remove(); link.focus(); });
    row.append(gmail, copy, close);
    help.append(make("p", hi ? `ईमेल ऐप नहीं खुला? ${to} पर लिखें।` : `No email window? Write to ${to}.`), row);
    mailHelp?.remove();
    mailHelp = help;
    setTimeout(() => { if (mailHelp === help) document.body.append(help); }, 900);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") mailHelp?.remove(); });

  // The free tools: only that one was used, never a file, its name or anything typed.
  for (const type of ["change", "submit", "drop"]) document.addEventListener(type, (e) => { if (e.target.closest?.(type === "submit" ? "#maker" : type === "change" ? "#ck-file" : "#ck-drop")) count("tool"); }, true);
  document.addEventListener("play", (e) => { if (e.target.controls) count("play"); }, true);

  const menu = document.querySelector(".apps");
  if (menu) {
    document.addEventListener("click", (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) menu.open = false; });
  }

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const row = document.querySelector(".tips-row"), nav = document.querySelector(".tips-nav");
  if (row && nav) {
    const buttons = [...nav.querySelectorAll("button")];
    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      nav.hidden = max < 8;
      buttons[0].disabled = row.scrollLeft < 8;
      buttons[1].disabled = row.scrollLeft > max - 8;
    };
    for (const b of buttons) b.addEventListener("click", () => row.scrollBy({ left: Number(b.dataset.tips) * row.clientWidth * 0.7, behavior: calm ? "auto" : "smooth" }));
    row.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  }

  const filters = document.querySelector(".filters");
  if (filters) {
    filters.hidden = false;
    filters.addEventListener("click", (e) => {
      const button = e.target.closest("button");
      if (!button) return;
      for (const b of filters.children) b.setAttribute("aria-pressed", String(b === button));
      for (const item of $$(".every > li")) item.hidden = button.dataset.show !== "all" && !item.dataset.in.split(" ").includes(button.dataset.show);
    });
  }

  for (const video of $$("video.loop")) {
    const button = video.parentElement.querySelector(".loop-btn");
    let wanted = !calm;
    const label = () => { button.textContent = wanted ? "Pause" : "Play"; button.setAttribute("aria-label", (wanted ? "Pause" : "Play") + " the silent clips"); };
    button.hidden = false;
    label();
    let seen = false;
    const run = () => { if (wanted && seen) video.play().catch(() => { wanted = false; label(); }); else video.pause(); };
    button.addEventListener("click", () => { wanted = !wanted; label(); run(); });
    new IntersectionObserver(([x]) => { seen = x.isIntersecting; run(); }, { threshold: 0.35 }).observe(video);
  }
})();
