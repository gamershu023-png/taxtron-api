/**
 * Belvoid Studio Web Lite — Creator kit (`edit/creator-kit.js`)
 *
 * Small helpers that make the AI easier to use, layered on top of studio-app.js
 * without changing how it works:
 *  - AI recipes: "What are you making?" presets. One click picks the matching style
 *    template and writes a ready-made direction for Auto-Direct (editable before running).
 *  - More one-click refine chips under the preview.
 *  - Keyboard shortcuts sheet (press ?), plus Ctrl+Y as a second Redo key.
 * Everything here only clicks existing buttons and fills existing fields, so the AI request,
 * credits and export paths stay exactly as studio-app.js defines them.
 */
(function (global) {
  "use strict";

  const doc = global.document;
  const STORE_KEY = "bv_edit_recipe_v1";

  const RECIPES = [
    {
      id: "shorts_hook",
      name: "Shorts / Reels hook",
      template: "2d",
      aspect: "9:16",
      does: "Hook in the first 2 seconds, no pauses, bold 2–3 word captions.",
      prompt:
        "Make a 30-60 second vertical Short. Open with the most surprising or useful line as the hook in the first 2 seconds. Cut every pause and filler word. Bold 2-3 word captions with the key word highlighted, and quick zoom punches on the most important words."
    },
    {
      id: "podcast_clip",
      name: "Podcast clip",
      template: "vlog",
      aspect: "9:16",
      does: "Finds the best moment, keeps natural pacing, clean captions.",
      prompt:
        "This is a podcast or interview. Find the strongest 30-60 second moment and keep it. Keep the speaker's natural pacing, cut long pauses, ums and repeated words. Clean, readable captions at the bottom. No flashy effects."
    },
    {
      id: "tutorial",
      name: "Tutorial / how-to",
      template: "2d",
      aspect: "16:9",
      does: "Clear steps, step titles, summary card at the end.",
      prompt:
        "This is a tutorial. Keep every step clear and in order. Cut pauses and mistakes. Add a short headline for each step, captions that highlight numbers, settings and button names, and a 3-point summary card at the end."
    },
    {
      id: "product_review",
      name: "Product review",
      template: "brand",
      aspect: "9:16",
      does: "Verdict up front, price counter, pros and cons, call to action.",
      prompt:
        "Product review. Open with the verdict as the hook. Show the price with an animated ₹ counter. Call out pros and cons on clean cards. End with a clear call to action to buy or follow."
    },
    {
      id: "finance",
      name: "Money & finance",
      template: "3d_graphics",
      aspect: "9:16",
      does: "Every number and ₹ amount animated, 3-point takeaway.",
      prompt:
        "Finance explainer. Animate every number, percentage and ₹ amount with a counter. Gold power-word captions. A short headline for each idea and a 3-bullet takeaway card at the end. Cut all pauses."
    },
    {
      id: "hinglish",
      name: "Hindi / Hinglish talk",
      template: "2d",
      aspect: "9:16",
      does: "Captions in the same language you speak, key words highlighted.",
      prompt:
        "The speaker talks in Hindi or Hinglish. Write captions in the same language the speaker uses (Hinglish in Roman script), keeping the words exactly as spoken. Cut pauses and highlight the key word in each caption."
    },
    {
      id: "travel_vlog",
      name: "Travel vlog",
      template: "vlog",
      aspect: "16:9",
      does: "Relaxed story pacing, place names, scenic moments kept.",
      prompt:
        "Travel vlog. Relaxed pacing that follows the story. Short headlines for place names. Soft captions only on spoken lines. Smooth transitions, and keep scenic moments uncut."
    },
    {
      id: "motivation",
      name: "Motivation / quote",
      template: "3d_captions",
      aspect: "9:16",
      does: "Slow build, big 3D captions on the strongest lines.",
      prompt:
        "Motivational clip. Slow build, keep the dramatic pauses before big lines but cut dead air. Big 3D captions on the most powerful lines, and show the final line one word at a time."
    },
    {
      id: "business_promo",
      name: "Shop / business promo",
      template: "brand",
      aspect: "9:16",
      does: "Main benefit first, brand callout, offer badge, call to action.",
      prompt:
        "Promote a shop or business. Hook with the main benefit in the first 2 seconds, a brand callout lower third, a ₹ offer badge, and end with a call to action card: visit, DM or call now."
    },
    {
      id: "food",
      name: "Food / recipe",
      template: "vlog",
      aspect: "9:16",
      does: "Quick ingredient list, step titles, final dish held longer.",
      prompt:
        "Recipe video. Show the finished dish as the hook, then the steps in order. Short headlines for each step and an ingredients card. Cut waiting time, keep the final dish shot a little longer."
    }
  ];

  const EXTRA_REFINE_CHIPS = [
    "Make it under 30 seconds",
    "Remove ums and filler words",
    "Captions in Hinglish",
    "Calmer, slower pacing",
    "Add a hook title at the start"
  ];

  const SHORTCUTS = [
    ["Space", "Play / pause"],
    ["S", "Split the cut at the playhead"],
    ["← / →", "Move half a second back / forward"],
    ["Home / End", "Jump to the start / end"],
    ["Ctrl + Z", "Undo"],
    ["Ctrl + Shift + Z  or  Ctrl + Y", "Redo"],
    ["Ctrl + K", "Search every button and command"],
    ["?", "Show this list"],
    ["Esc", "Close a window"]
  ];

  const $ = (sel, root) => (root || doc).querySelector(sel);

  function el(tag, attrs, children) {
    const node = doc.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k === "text") node.textContent = v;
      else if (k === "class") node.className = v;
      else node.setAttribute(k, v);
    });
    (children || []).forEach((c) => node.appendChild(typeof c === "string" ? doc.createTextNode(c) : c));
    return node;
  }

  function toast(message) {
    const stack = $("#toastStack");
    if (!stack) return;
    const t = el("div", { class: "toast gold", text: message });
    t.addEventListener("click", () => t.remove());
    stack.appendChild(t);
    setTimeout(() => {
      t.style.transition = "opacity 0.25s ease";
      t.style.opacity = "0";
      setTimeout(() => t.remove(), 260);
    }, 3400);
  }

  function isTyping(target) {
    const tag = (target && target.tagName) || "";
    return ["INPUT", "TEXTAREA", "SELECT"].includes(tag) || Boolean(target && target.isContentEditable);
  }

  /* ---------------------------------------------------------------- AI recipes */
  function applyRecipe(recipe, { quiet } = {}) {
    // 1. Style template (studio-app.js handles the click and the "template selected" state).
    const pill = $(`#templateStrip .template-pill[data-template="${recipe.template}"]`);
    const switchedTemplate = Boolean(pill && !pill.classList.contains("active"));
    if (switchedTemplate) pill.click();

    // 2. Canvas shape, only before the first edit so a creator's own choice is never undone.
    const hasClips = Boolean($("#clipList [data-clip-id]"));
    const aspectBtn = $(`.aspect-btn[data-aspect="${recipe.aspect}"]`);
    if (!hasClips && aspectBtn && !aspectBtn.classList.contains("active")) aspectBtn.click();

    // 3. The direction for Auto-Direct, editable before running.
    const prompt = $("#directorPrompt");
    if (prompt) {
      prompt.value = recipe.prompt;
      prompt.dispatchEvent(new Event("input", { bubbles: true }));
    }
    const disclosure = $("#optionalPromptDisclosure");
    if (disclosure) disclosure.open = true;
    const refine = $("#refineModeToggle");
    if (refine) refine.checked = false;

    doc.querySelectorAll(".recipe-chip").forEach((chip) => {
      const on = chip.dataset.recipe === recipe.id;
      chip.classList.toggle("active", on);
      chip.setAttribute("aria-pressed", String(on));
    });
    const does = $("#recipeDoes");
    if (does) does.textContent = `${recipe.name}: ${recipe.does} You can edit the direction below before you run it.`;

    const btn = $("#autoEditBtn");
    if (btn) {
      btn.classList.remove("recipe-nudge");
      void btn.offsetWidth; // restart the highlight animation
      btn.classList.add("recipe-nudge");
    }
    try {
      global.localStorage.setItem(STORE_KEY, recipe.id);
    } catch {
      // private mode: nothing to remember
    }
    // Switching template already shows the editor's own "template selected" note.
    if (!quiet && !switchedTemplate) toast(`${recipe.name} recipe ready. Press Auto-Direct when your video is in.`);
  }

  function mountRecipes() {
    const anchor = $("#autoEditBtn");
    if (!anchor || $("#recipeBlock")) return;
    const chips = RECIPES.map((r) =>
      el("button", { type: "button", class: "recipe-chip", "data-recipe": r.id, "aria-pressed": "false", title: r.does, text: r.name })
    );
    const block = el("div", { class: "recipe-block", id: "recipeBlock", role: "group", "aria-labelledby": "recipeTitle" }, [
      el("div", { class: "recipe-head" }, [
        el("span", { class: "recipe-title", id: "recipeTitle", text: "AI recipes" }),
        el("span", { class: "recipe-sub", text: "What are you making?" })
      ]),
      el("div", { class: "recipe-grid" }, chips),
      el("p", { class: "recipe-does", id: "recipeDoes", "aria-live": "polite", text: "Pick one and the AI gets a ready-made plan. Or skip it and let the AI decide." })
    ]);
    anchor.parentNode.insertBefore(block, anchor);
    block.addEventListener("click", (e) => {
      const chip = e.target.closest(".recipe-chip");
      if (!chip) return;
      const recipe = RECIPES.find((r) => r.id === chip.dataset.recipe);
      if (recipe) applyRecipe(recipe);
    });

    // Show the last recipe as selected (highlight only; nothing is changed until it is clicked).
    try {
      const last = global.localStorage.getItem(STORE_KEY);
      const chip = last && block.querySelector(`.recipe-chip[data-recipe="${last}"]`);
      if (chip) chip.classList.add("last-used");
      if (chip) chip.title = `${chip.title} (your last recipe)`;
    } catch {
      // ignore
    }
  }

  /* ---------------------------------------------------------------- refine chips */
  function mountRefineChips() {
    const box = $("#aiRefineChips");
    if (!box || box.dataset.kitExtended) return;
    box.dataset.kitExtended = "1";
    const have = new Set([...box.querySelectorAll("[data-refine-chip]")].map((b) => b.dataset.refineChip));
    EXTRA_REFINE_CHIPS.filter((t) => !have.has(t)).forEach((text) => {
      box.appendChild(el("button", { type: "button", class: "refine-chip", "data-refine-chip": text, text }));
    });
  }

  /* ---------------------------------------------------------------- shortcuts sheet */
  let sheet = null;
  function buildSheet() {
    const rows = SHORTCUTS.map(([keys, what]) =>
      el("tr", {}, [el("td", {}, keys.split("  or  ").flatMap((k, i) => {
        const parts = k.split(" + ").map((p, j) => [j ? " + " : "", el("kbd", { text: p.trim() })]).flat().filter((x) => x !== "");
        return i ? [" or ", ...parts] : parts;
      })), el("td", { text: what })])
    );
    const close = el("button", { type: "button", class: "icon-btn kit-close", "aria-label": "Close shortcuts", text: "×" });
    const dlg = el("dialog", { class: "kit-dialog", id: "shortcutsDialog", "aria-labelledby": "shortcutsTitle" }, [
      el("div", { class: "kit-dialog-head" }, [el("h2", { id: "shortcutsTitle", text: "Keyboard shortcuts" }), close]),
      el("table", { class: "kit-shortcuts" }, [el("tbody", {}, rows)]),
      el("p", { class: "kit-dialog-foot", text: "Shortcuts pause while you are typing in a text box. On a Mac, use Cmd instead of Ctrl." })
    ]);
    close.addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
    doc.body.appendChild(dlg);
    return dlg;
  }

  function openShortcuts() {
    if (!sheet) sheet = buildSheet();
    if (sheet.open) return;
    if (typeof sheet.showModal === "function") sheet.showModal();
    else sheet.setAttribute("open", "");
  }

  function mountShortcutButton() {
    const right = $(".timeline-header-right");
    if (!right || $("#shortcutsBtn")) return;
    const btn = el("button", {
      type: "button",
      id: "shortcutsBtn",
      class: "btn-chip kit-shortcuts-btn",
      title: "Keyboard shortcuts (?)",
      "aria-label": "Keyboard shortcuts",
      text: "?"
    });
    btn.addEventListener("click", openShortcuts);
    right.insertBefore(btn, right.firstChild);
  }

  function onKey(e) {
    if (isTyping(e.target)) return;
    if (e.key === "?" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openShortcuts();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "y") {
      const redo = $("#redoBtn");
      if (redo && !redo.disabled) {
        e.preventDefault();
        redo.click();
      }
    }
  }

  function init() {
    mountRecipes();
    mountRefineChips();
    mountShortcutButton();
    global.addEventListener("keydown", onKey);
    global.BelvoidCreatorKit = { RECIPES, applyRecipe, openShortcuts };
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init);
  else init();
})(window);
