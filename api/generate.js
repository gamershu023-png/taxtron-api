import { GoogleGenerativeAI } from "@google/generative-ai";
import { getGeneralModelChain } from "../lib/gemini-models.js";
import { setCors } from "./_lib/cors.js";
import { enforceRateLimit } from "./_lib/security.js";
import { guardAnonymousSpend, rejectBots } from "./_lib/abuse.js";

const MAX_TOPIC_CHARS = 20000;
const MAX_IMAGE_B64_CHARS = 6_000_000;

export default async function handler(req, res) {
  setCors(req, res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const { topic, image } = req.body || {};
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) return res.status(500).json({ error: "API Key is missing in Vercel settings." });
    if (!topic && !image) return res.status(400).json({ error: "Topic/Prompt or image is required." });
    if ((topic && typeof topic !== "string") || (image && typeof image !== "string")) {
      return res.status(400).json({ error: "Topic and image must be text." });
    }
    if (topic && topic.length > MAX_TOPIC_CHARS) {
      return res.status(413).json({ error: "That prompt is too long. Please shorten it." });
    }
    if (image && image.length > MAX_IMAGE_B64_CHARS) {
      return res.status(413).json({ error: "That image is too large. Please use one under 4 MB." });
    }
    if (
      await enforceRateLimit(req, res, [
        { name: "generate", limit: 20, windowSec: 600 },
        { name: "generate-day", limit: 150, windowSec: 86400 }
      ])
    ) return;
    if (await rejectBots(req, res, req.body)) return;
    if (await guardAnonymousSpend(req, res, "generate")) return;

    const parts = [];
    if (image) {
      const base64Data = image.includes(",") ? image.split(",")[1] : image;
      const mimeTypeMatch = image.match(/^data:(image\/[a-zA-Z0-9.+-]+);/);
      const mimeType = mimeTypeMatch ? mimeTypeMatch[1] : "image/png";
      parts.push({ inlineData: { data: base64Data, mimeType } });
    }
    if (topic) parts.push({ text: topic });

    const genAI = new GoogleGenerativeAI(apiKey);
    const models = getGeneralModelChain();
    let lastErr = null;

    for (const modelName of models) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent({ contents: [{ role: "user", parts }] });
        const text = result.response.text();
        return res.status(200).json({ result: text, model: modelName });
      } catch (err) {
        lastErr = err;
        // Retry on 503 (overloaded) or 429 (rate limit); otherwise throw immediately
        if (err.status !== 503 && err.status !== 429) throw err;
      }
    }

    throw lastErr;
  } catch (err) {
    console.error("Server Error:", err);
    const status = err.status || 500;
    return res.status(status >= 400 && status <= 599 ? status : 500).json({
      error: status === 429 || status === 503 ? "The AI is busy right now. Please try again in a minute." : "The AI could not answer that. Please try again."
    });
  }
}
