import { setCors } from "./_lib/cors.js";
import { enforceRateLimit } from "./_lib/security.js";
import { guardAnonymousSpend, rejectBots } from "./_lib/abuse.js";

export default async function handler(req, res) {
  setCors(req, res);

  if (req.method === "OPTIONS") return res.status(200).end();

  // Allow only POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const apiKey = (process.env.SARVAM_API_KEY || "").trim();
    if (!apiKey) {
      return res.status(503).json({ error: "SARVAM_API_KEY is not configured on Vercel." });
    }

    const { message } = req.body || {};

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }
    if (
      await enforceRateLimit(req, res, [
        { name: "sarvam", limit: 20, windowSec: 600 },
        { name: "sarvam-day", limit: 150, windowSec: 86400 }
      ])
    ) return;
    if (typeof message !== "string" || message.length > 8000) {
      return res.status(413).json({ error: "Message must be text under 8,000 characters." });
    }
    if (await rejectBots(req, res, req.body)) return;
    if (await guardAnonymousSpend(req, res, "sarvam")) return;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);
    let response;
    try {
      response = await fetch("https://api.sarvam.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: "sarvam-1",
          messages: [
            { role: "user", content: String(message).slice(0, 4000) }
          ]
        })
      });
    } catch (fetchErr) {
      if (fetchErr?.name === "AbortError") {
        return res.status(504).json({ error: "Sarvam AI request timed out. Please retry." });
      }
      throw fetchErr;
    } finally {
      clearTimeout(timeoutId);
    }

    const data = await response.json().catch(() => ({}));

    // Handle API error
    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error || "Sarvam API error"
      });
    }

    // Send clean response
    return res.status(200).json({
      result: data.choices?.[0]?.message?.content || "No response"
    });

  } catch (error) {
    console.error("[sarvam] Error:", error);
    return res.status(500).json({ error: "Server error" });
  }
}
