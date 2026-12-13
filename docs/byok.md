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
- **2.16.0 plans:** `ai_3m_150` (AI at cost, 3 months, ₹150 / US$1.99), `own_ai_3m_200` (Your own AI, 3 months, ₹200 / US$2.49), `lifetime_1500` (both for life, ₹1,500 / US$17.99), `own_ai_upgrade_50` (₹50 / US$0.59, keeps the end date). 3-month plans never auto-renew; buying again adds 90 days to the current end (at most ~1 year ahead); a refund takes those 90 days back. Old ids `ai_unlock_150` / `own_ai_200` / `byok_pass_3m` sell the 3-month plans; orders created with them before the change still grant lifetime. The one-time unlocks sold in 2.11.0–2.15.0 stay lifetime (doc has `plan` but no `lifetimePlan`). Doc fields: `lifetimePlan`, `timedPlan`, `timedUntilMs`, `plan` (effective, for older apps).
- **2.17.0 1-year auto-pay:** `ai_autopay_129` (AI at cost, ₹129 / US$1.69 every 3 months) and `own_ai_autopay_150` (Your own AI, ₹150 / US$1.89 every 3 months), Razorpay Subscriptions with `total_count` 4 (a 1-year plan that ends by itself). Each charge adds 92 days. Turn off anytime (`POST /api/autopay {op:"cancel"}`, Studio AI & costs, /pricing): cancels at Razorpay at once, no fee, paid days stay. `subscription.halted` turns auto-pay off; a refunded charge takes its days back and turns auto-pay off. Switching plan 1 auto-pay to plan 2 auto-pay cancels the old one after the first new charge; the ₹50 upgrade is not offered on plan 1 auto-pay. One-time passes are unchanged. Lifetime ₹1,500 unchanged.
- **Currency:** INR in India, USD elsewhere (`x-vercel-ip-country`; body `currency` can ask for either, India always INR). USD orders only when `RAZORPAY_USD_ENABLED=1` on Vercel (Razorpay international payments on); otherwise INR with `usdFallback: true`. USD top-ups `ai_balance_usd_2/5/10/20` add ₹93 per $1. Shared client prices: `PLAN_PRICES` / `BALANCE_TOPUPS` in `edit/ai-prices.js` (test checks they match the server).
- Order/verify/webhook in `api/export-payment.js` (same rewrites as credit packs); grant/revoke in `api/_lib/byok-pass.js`; doc `users/{uid}/wallet/byok_pass` (client read, server write). Idempotent by payment id; refund revokes once per refund id.
- `POST /api/ai-assist {task:"copilot", action:"byok"}` -> `{ok, enabled, signedIn, pass:{active, expiresAt, daysLeft}, offer, brain}`. `brain` (system prompt, tools, model list with prices, limits) only for an active pass while `BYOK_ENABLED` and `COPILOT_ENABLED` are not "false". The app caches the brain until the pass ends.

## Desktop
- `desktop/byok-core.js` (pure: prefs, spend ledger, estimates, Anthropic/Gemini bodies, Gemini thought signatures, error mapping, runner with the same start/continue contract as the server).
- `desktop/byok-panel.js` ("Your own AI" window, Ctrl+K `ai.ownAi`), engine picker in the Copilot panel.
- Spend guards: monthly ₹ limit (default 500) and per-run ₹ limit (default 60); a run stops before the next AI call once over.

## Tests
`node tests/byok.test.mjs`, robot `node tests/smoke/desktop-byok.cjs` (SHOTS=dir), `cargo test --lib` (PKCE vector, key shapes).
