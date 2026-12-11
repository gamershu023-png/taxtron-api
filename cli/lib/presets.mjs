/**
 * Export presets, the same "Made for" list as the app's Export window
 * (desktop/export-modal.js PLATFORM_PRESETS / BITRATE_PRESETS; a test keeps them equal).
 */
export const BITRATE_PRESETS = {
  quality: { label: "Best quality (recommended)", kbps: { 720: 0, 1080: 0, 2160: 0 } },
  social: { label: "Made for uploading to social apps", kbps: { 720: 5000, 1080: 10000, 2160: 35000 } },
  high: { label: "Highest quality (big file, for archiving)", kbps: { 720: 8000, 1080: 16000, 2160: 60000 } },
  small: { label: "Small file (quick share)", kbps: { 720: 2500, 1080: 5000, 2160: 16000 } }
};

export const PLATFORM_PRESETS = [
  { id: "youtube", label: "YouTube", sub: "16:9 · 1080p HD", aspect: "16:9", res: 1080, fps: 30, bitrate: "quality", icon: "▶" },
  { id: "youtube4k", label: "YouTube 4K", sub: "16:9 · 2160p", aspect: "16:9", res: 2160, fps: 30, bitrate: "high", icon: "4K" },
  { id: "shorts", label: "Shorts · Reels · TikTok", sub: "9:16 · 1080p", aspect: "9:16", res: 1080, fps: 30, bitrate: "social", icon: "▮" },
  { id: "feed", label: "Instagram feed", sub: "4:5 · 1080p", aspect: "4:5", res: 1080, fps: 30, bitrate: "social", icon: "▭" },
  { id: "square", label: "Square post", sub: "1:1 · 1080p", aspect: "1:1", res: 1080, fps: 30, bitrate: "social", icon: "■" },
  { id: "share", label: "WhatsApp · quick share", sub: "Same shape · 720p small", aspect: null, res: 720, fps: 30, bitrate: "small", icon: "↗" }
];

/** CLI-friendly names for the same presets. */
export const PRESET_ALIASES = { reels: "shorts", tiktok: "shorts", vertical: "shorts", instagram: "feed", "4k": "youtube4k", whatsapp: "share", draft: "share" };

export function findPreset(id) {
  if (!id) return null;
  const key = String(id).toLowerCase();
  return PLATFORM_PRESETS.find((p) => p.id === (PRESET_ALIASES[key] || key)) || null;
}
