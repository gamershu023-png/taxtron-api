/**
 * Belvoid "Get top output" — pure helpers for the guided one-click starter (desktop + tests).
 * Suggests templates per goal (festival picks follow the calendar), and adds up the price of
 * everything the starter will run, so the user sees it before pressing Make it.
 */

export const STARTER_TEMPLATES = Object.freeze({
  short: ["viral-hook", "three-tips", "myth-fact"],
  reel: ["viral-hook", "hinglish-tips", "pov-story"],
  youtube: ["yt-explainer", "yt-tutorial", "yt-vlog"],
  ad: ["shop-offer", "product-launch", "restaurant"]
});

/** Festival templates in calendar order for the given date (the next festival first). */
export function festivalTemplates(date = new Date()) {
  const m = date.getMonth() + 1; // 1-12
  const d = date.getDate();
  if (m === 12 && d >= 15) return ["new-year", "xmas-sale", "birthday"];
  if (m === 12 || (m === 1 && d <= 10)) return ["xmas-sale", "new-year", "birthday"];
  if (m <= 3) return ["holi", "birthday", "wedding"];
  if (m <= 8 && !(m === 8 && d > 15)) return ["independence", "birthday", "wedding"];
  if (m <= 11) return ["diwali-offer", "diwali-wishes", "birthday"];
  return ["new-year", "birthday", "wedding"];
}

export function templatesForGoal(goal, { date = new Date(), available = null } = {}) {
  const list = goal === "festival" ? festivalTemplates(date) : STARTER_TEMPLATES[goal] || STARTER_TEMPLATES.short;
  return available ? list.filter((id) => available.includes(id)) : list.slice();
}

/**
 * Price before running. autopilotCredits = Autopilot's own estimate (transcript), voiceCredits =
 * the voiceover's price (0 if none). Everything else in the starter is free.
 */
export function starterEstimate({ autopilotCredits = 0, voiceCredits = 0, beatSync = false, brand = false, template = true } = {}) {
  const lines = [];
  const a = Math.max(0, Math.round(Number(autopilotCredits) || 0));
  const v = Math.max(0, Math.round(Number(voiceCredits) || 0));
  if (a) lines.push(`Transcript: ${a} credit${a === 1 ? "" : "s"} (1 per minute, only once)`);
  if (v) lines.push(`AI voiceover: ${v} credit${v === 1 ? "" : "s"}`);
  const free = ["editing", "captions", "B-roll and music"];
  if (template) free.unshift("template");
  if (brand) free.push("your brand");
  if (beatSync) free.push("beat sync");
  lines.push(`${free.join(", ")}: free`);
  const credits = a + v;
  return { credits, text: credits ? `About ${credits} credit${credits === 1 ? "" : "s"}. ${lines.join(" · ")}.` : `Free. ${lines.join(" · ")}.` };
}

/** The template field that the user's "what is it about" topic fills (null when none fits). */
export function topicFieldOf(tpl) {
  const keys = (tpl?.fields || []).map((f) => f.key);
  return ["topic", "hook", "title", "headline", "line"].find((k) => keys.includes(k)) || null;
}
