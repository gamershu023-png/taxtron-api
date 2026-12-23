// Small helpers for every belvoid.com page: the product menu, and on the home page the tips row, the product
// filter and the silent clips. Everything still works as plain links and lists without this file.
(() => {
  const $$ = (sel) => [...document.querySelectorAll(sel)];

  // The Belvoid Guard page used to live at "/". Send old links such as /#pricing to its new address.
  if (location.pathname === "/" && ["#try", "#yantra", "#how", "#architecture", "#never", "#detection", "#pricing", "#status", "#faq"].includes(location.hash)) {
    location.replace("/guard" + location.hash);
    return;
  }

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
