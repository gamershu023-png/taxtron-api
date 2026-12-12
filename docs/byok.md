# Your own AI (bring your own key), Belvoid Studio 2.8.0

Copilot on the desktop app can think with the user's own AI account instead of
Belvoid credits. Studio still does the looking, the plan check (Edit Ops v1,
40% removal guard, export never automatic), the red/gold preview and one-Undo apply.

## What can be connected
| Method | How | Billing |
|---|---|---|
| OpenRouter Connect (default) | OAuth PKCE: browser sign-in on openrouter.ai, user sets a USD limit and expiry, key comes back to `http://localhost:<port>/callback` | user's OpenRouter account |
| Claude API key | paste `sk-ant-...` from console.anthropic.com | user's Anthropic account |
| Gemini API key | paste key from aistudio.google.com (free tier works) | user's Google account |

Consumer subscriptions (Claude Pro/Max, Gemini app) cannot be connected: neither
company lets third-party apps use them. Later: Claude Platform "linked billing"
(Console OAuth app, our org as operator) — needs Console setup.

## Key safety
- Keys live in Windows Credential Manager (`keyring`, service "Belvoid Studio - Your own AI"); JS never reads them back, only a hint (last 4).
- Calls go from Rust (`src-tauri/src/byok.rs`, `byok_call`) to fixed URLs only: api.anthropic.com/v1/messages, generativelanguage.googleapis.com, openrouter.ai/api/v1/messages. Keys never reach Belvoid servers or logs.
- Web editor: not offered (credits only), because a browser page can't keep a key safe.

## Pass (server)
- (Retired in 2.11.0, replaced by the lifetime `own_ai_200` plan; active 3-month passes became Your own AI for life.) Product `byok_pass_3m` was: ₹200 one-time, 90 days, no auto-renewal; buying again added 90 days to the current end. Full refund on request within 7 calendar days (the 90 days were removed when the refund was processed).
- Order/verify/webhook in `api/export-payment.js` (same rewrites as credit packs); grant/revoke in `api/_lib/byok-pass.js`; doc `users/{uid}/wallet/byok_pass` (client read, server write). Idempotent by payment id; refund revokes once per refund id.
- `POST /api/ai-assist {task:"copilot", action:"byok"}` -> `{ok, enabled, signedIn, pass:{active, expiresAt, daysLeft}, offer, brain}`. `brain` (system prompt, tools, model list with prices, limits) only for an active pass while `BYOK_ENABLED` and `COPILOT_ENABLED` are not "false". The app caches the brain until the pass ends.

## Desktop
- `desktop/byok-core.js` (pure: prefs, spend ledger, estimates, Anthropic/Gemini bodies, Gemini thought signatures, error mapping, runner with the same start/continue contract as the server).
- `desktop/byok-panel.js` ("Your own AI" window, Ctrl+K `ai.ownAi`), engine picker in the Copilot panel.
- Spend guards: monthly ₹ limit (default 500) and per-run ₹ limit (default 60); a run stops before the next AI call once over.

## Tests
`node tests/byok.test.mjs`, robot `node tests/smoke/desktop-byok.cjs` (SHOTS=dir), `cargo test --lib` (PKCE vector, key shapes).
