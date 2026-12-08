/* ============================================================================
   Belvoid · Taxtron Docs (/docs) — Client-Side Search, Mobile Drawer, GPU Tabs & Scroll-Spy
   ============================================================================ */

(function () {
  "use strict";

  const sidebar = document.getElementById("docsSidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  const drawerToggleBtn = document.getElementById("drawerToggleBtn");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");
  const headerSearchBtn = document.getElementById("headerSearchBtn");
  const searchInput = document.getElementById("docsSearchInput");
  const searchClearBtn = document.getElementById("docsSearchClearBtn");
  const searchStatusBar = document.getElementById("docsSearchStatus");
  const emptySearchBox = document.getElementById("docsEmptySearch");
  const emptySearchQuery = document.getElementById("docsEmptySearchQuery");
  const emptyResetBtn = document.getElementById("docsEmptyResetBtn");

  // 1. Mobile Sidebar Drawer
  function openDrawer() {
    if (!sidebar || !backdrop) return;
    sidebar.classList.add("open");
    backdrop.classList.add("open");
    if (drawerToggleBtn) drawerToggleBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!sidebar || !backdrop) return;
    sidebar.classList.remove("open");
    backdrop.classList.remove("open");
    if (drawerToggleBtn) drawerToggleBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (drawerToggleBtn) {
    drawerToggleBtn.addEventListener("click", () => {
      if (sidebar && sidebar.classList.contains("open")) closeDrawer();
      else openDrawer();
    });
  }
  if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);

  document.querySelectorAll(".sidebar-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 960) closeDrawer();
    });
  });

  // 2. Focus Search via Header Button or Ctrl+K / `/`
  function focusDocsSearch() {
    if (window.innerWidth <= 960) openDrawer();
    if (searchInput) {
      setTimeout(() => {
        searchInput.focus();
        searchInput.select();
      }, 40);
    }
  }

  if (headerSearchBtn) {
    headerSearchBtn.addEventListener("click", focusDocsSearch);
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (sidebar && sidebar.classList.contains("open")) {
        closeDrawer();
      } else if (searchInput && document.activeElement === searchInput && searchInput.value) {
        searchInput.value = "";
        runSearchFilter("");
      }
      return;
    }

    const tag = (e.target && e.target.tagName ? e.target.tagName : "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select";

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      focusDocsSearch();
    } else if (!typing && e.key === "/") {
      e.preventDefault();
      focusDocsSearch();
    }
  });

  // 3. Instant Client-Side Documentation Search Filter
  const docSections = Array.from(document.querySelectorAll(".doc-section"));
  const sidebarGroups = Array.from(document.querySelectorAll(".sidebar-group"));
  const tocLinks = Array.from(document.querySelectorAll(".toc-link"));

  function runSearchFilter(rawQuery) {
    const query = String(rawQuery || "").trim().toLowerCase();
    const tokens = query ? query.split(/\s+/).filter(Boolean) : [];

    if (searchClearBtn) {
      searchClearBtn.classList.toggle("hidden", !query);
    }

    if (!tokens.length) {
      docSections.forEach((sec) => {
        sec.classList.remove("hidden");
        sec.querySelectorAll(".doc-subsection, .ai-tool-card, .faq-item").forEach((el) => {
          el.classList.remove("hidden");
        });
      });
      sidebarGroups.forEach((grp) => {
        grp.classList.remove("hidden");
        grp.querySelectorAll(".sidebar-link").forEach((a) => a.parentElement.classList.remove("hidden"));
      });
      if (searchStatusBar) searchStatusBar.classList.add("hidden");
      if (emptySearchBox) emptySearchBox.classList.add("hidden");
      return;
    }

    let visibleSubsections = 0;
    const matchedSectionIds = new Set();

    docSections.forEach((sec) => {
      const secText = (sec.textContent || "").toLowerCase();
      const subsections = Array.from(sec.querySelectorAll(".doc-subsection"));
      let sectionHasMatch = false;

      subsections.forEach((sub) => {
        const subText = (
          (sub.textContent || "") +
          " " +
          (sub.dataset.searchKeywords || "")
        ).toLowerCase();
        const isMatch = tokens.every((tok) => subText.includes(tok));
        sub.classList.toggle("hidden", !isMatch);
        if (isMatch) {
          sectionHasMatch = true;
          visibleSubsections += 1;
          if (sub.id) matchedSectionIds.add(sub.id);

          // Also auto-open matching troubleshooting accordions
          sub.querySelectorAll(".faq-item").forEach((faq) => {
            const faqText = (faq.textContent || "").toLowerCase();
            if (tokens.some((tok) => faqText.includes(tok))) {
              faq.open = true;
            }
          });
        }
      });

      // Fallback: if whole section matches combined tokens across subsections
      if (!sectionHasMatch && tokens.every((tok) => secText.includes(tok))) {
        sectionHasMatch = true;
        subsections.forEach((sub) => sub.classList.remove("hidden"));
        visibleSubsections += subsections.length || 1;
      }

      sec.classList.toggle("hidden", !sectionHasMatch);
      if (sectionHasMatch && sec.id) {
        matchedSectionIds.add(sec.id);
      }
    });

    // Filter sidebar links in sync
    sidebarGroups.forEach((grp) => {
      let groupVisible = false;
      grp.querySelectorAll(".sidebar-link").forEach((link) => {
        const href = (link.getAttribute("href") || "").replace(/^#/, "");
        const linkText = (link.textContent || "").toLowerCase();
        const matched =
          matchedSectionIds.has(href) || tokens.every((tok) => linkText.includes(tok));
        link.parentElement.classList.toggle("hidden", !matched);
        if (matched) groupVisible = true;
      });
      grp.classList.toggle("hidden", !groupVisible);
    });

    if (searchStatusBar) {
      searchStatusBar.classList.remove("hidden");
      searchStatusBar.textContent =
        visibleSubsections > 0
          ? `${visibleSubsections} matching section${visibleSubsections === 1 ? "" : "s"} found`
          : "0 matches found";
    }

    if (emptySearchBox) {
      emptySearchBox.classList.toggle("hidden", visibleSubsections > 0);
      if (emptySearchQuery) emptySearchQuery.textContent = rawQuery.trim();
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => runSearchFilter(searchInput.value));
  }
  if (searchClearBtn) {
    searchClearBtn.addEventListener("click", () => {
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      runSearchFilter("");
    });
  }
  if (emptyResetBtn) {
    emptyResetBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      runSearchFilter("");
    });
  }

  // 4. Interactive GPU Hardware Acceleration Tabs (NVENC / AMF / QSV / libx264)
  const gpuTabBtns = Array.from(document.querySelectorAll("[data-gpu-tab]"));
  const gpuTabPanels = Array.from(document.querySelectorAll("[data-gpu-panel]"));

  gpuTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.gpuTab;
      gpuTabBtns.forEach((b) => {
        const active = b.dataset.gpuTab === target;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      gpuTabPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.gpuPanel === target);
      });
    });
  });

  // 5. Copy Code Buttons
  document.querySelectorAll("[data-copy-code]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.dataset.copyCode;
      const codeEl = targetId ? document.getElementById(targetId) : null;
      if (!codeEl) return;
      const text = (codeEl.textContent || "").trim();
      try {
        await navigator.clipboard.writeText(text);
        const prev = btn.textContent;
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = prev;
          btn.classList.remove("copied");
        }, 1800);
      } catch {
        btn.textContent = "Select & Copy";
      }
    });
  });

  // 6. Scroll-Spy for Right TOC & Left Sidebar
  const spyTargets = Array.from(document.querySelectorAll(".doc-section[id], .doc-subsection[id]"));
  const sidebarLinks = Array.from(document.querySelectorAll(".sidebar-link"));

  function setActiveAnchor(id) {
    if (!id) return;
    tocLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
    });
    sidebarLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
    });
  }

  if ("IntersectionObserver" in window && spyTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveAnchor(visible[0].target.id);
        }
      },
      {
        rootMargin: "-14% 0px -70% 0px",
        threshold: [0, 0.25]
      }
    );

    spyTargets.forEach((el) => observer.observe(el));
  }
})();
