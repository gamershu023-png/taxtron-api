# AI providers and automatic fallback (2.9.0)

Every Belvoid AI job has a main provider and stand-ins. If the main provider has no key, is
switched off, has failed 3 times in a row in the last 2 minutes, or fails on this request, the next
provider takes over on its own. The user pays the same Belvoid credits whichever provider did the
work, and **nothing is charged when every provider fails** (credits are reserved first and refunded).

Code: `api/_lib/ai-fallback.js` (order table, circuit breaker, `runWithFallback`), used by
`api/_lib/ai-tools.js` and `api/_lib/voice-tools.js`. Tests: `tests/ai-fallback.test.mjs`.

## Order per job

| Job | 1st | 2nd | 3rd | Why |
|---|---|---|---|---|
| AI voiceover (`voiceover`) | Sarvam Bulbul v3 | Gemini Flash TTS | — | Sarvam has the best Indian voices and is prepaid. Claude can't speak. |
| Translate (`translate`) | Sarvam Mayura | Claude Sonnet | Gemini Flash | Sarvam is built for Indian languages; Claude and Gemini can do the same job. |
| Hinglish script (`hinglish`) | Sarvam Mayura (code-mixed, Roman) | Claude Sonnet | Gemini Flash | Same as translate. |
| Write a voiceover script (`voice_script`) | Claude Sonnet | Sarvam 105B | Gemini Flash | Claude writes best; Sarvam's chat model stands in. |
| Find best clips (`highlights`) | Claude Sonnet | Gemini Flash | Sarvam 105B | Sarvam's chat model can do this text job too. |
| Smart Reframe (`reframe`) | Gemini Flash | Claude Sonnet (vision) | — | Needs to see frames; Sarvam's models are text only. |
| Transcribe with word timings (`transcribe`) | Gemini Flash → Flash-Lite | Sarvam saaras:v4 | — | Sarvam's REST speech-to-text takes up to ~30 s, so the server cuts the chunk (MP3 on frame boundaries, WAV on samples) into 25 s pieces, 3 at a time, with `timestamp_granularity=word`. Script choice maps to Sarvam modes: Latin = translit, Devanagari = transcribe, auto = codemix. Provider cost ₹0.49 per minute. |
| Copilot (`copilot`) | Claude (Haiku / Sonnet / Opus) | — | — | Tool-use agent loop; Claude models fall back among themselves (server-side fallback). Users can also bring their own AI (2.8.0 pass). |
| Library designs (`content_gen`) | Claude Sonnet | Gemini Flash | Sarvam 105B | Belvoid Library items (stickers, titles, 3D...). The reply is JSON checked by `validateSpec`; one repair round per provider. 2 credits, refunded if all fail. |

Background removal (green / blue screen) runs on the user's PC with ffmpeg and needs no AI provider.

## Prices (credits, 1 credit ≈ ₹1)

| Job | Price |
|---|---|
| AI voiceover | 1 credit per 300 characters (a 600-character part = 2 credits). Long scripts are split into parts in the app; each part is charged only if it was made. |
| Translate / Hinglish | 1 credit per run (up to 2000 characters) |
| Write a voiceover script | 1 credit |
| Remove background | Free (runs on your PC) |

The desktop app shows the price before anything runs (`desktop/voice-core.js` mirrors the server's
numbers; a test checks they match).

## Settings (Vercel environment variables)

| Variable | What it does |
|---|---|
| `SARVAM_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY` | A provider without a key is skipped. |
| `AI_PROVIDERS_OFF=sarvam` | Switch a provider off everywhere (comma list). |
| `AI_ORDER_<JOB>=gemini,claude` | Change the order for one job, e.g. `AI_ORDER_TRANSLATE=claude`. Providers not listed keep their place after; a provider that can't do the job is ignored. |
| `SARVAM_TTS_MODEL` | Default `bulbul:v3`. |
| `SARVAM_CHAT_MODEL` | Default `sarvam-105b`. |
| `GEMINI_TTS_MODELS` | Default `gemini-3.8-flash-tts,gemini-3.8-flash-lite-tts`. |

Logs: a stand-in is logged as `[ai-fallback] <job>: <provider> took over after <list> failed.`

## Voices

Each voice in the app maps to a Sarvam speaker and a similar Gemini voice, so a fallback keeps the
same kind of voice: Priya (Sarvam `priya` / Gemini `Kore`), Shubh (`shubh` / `Puck`), Ritu (`ritu` /
`Aoede`), Aditya (`aditya` / `Charon`), Kavya (`kavya` / `Leda`), Rahul (`rahul` / `Fenrir`).
