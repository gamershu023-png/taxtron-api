# 6. Screenshot shot list (dev site: belvoid-dev.atlassian.net, project KAN)

## Specs (Atlassian "Build your presence on Marketplace")

- Highlight screenshots: **1840 x 900 PNG** (high-res) or 920 x 450. Also a **580 x 330 cropped** version of each.
- Up to 5 extra screenshots per highlight, each with a caption of up to 220 characters.
- Banner: **1120 x 548** PNG with app name, "Belvoid" and one line of what it does. No Atlassian logos.
- Logo: 144 x 144 PNG, `listing/logo-144.png` (done). Must not include any Atlassian logo.
- Show the app **inside Jira**, not marketing art. Light theme. No real personal data.

## Set up once (15 minutes)

1. Install as Advanced (single line, development only; a licensed app cannot be installed from production until the listing is approved): `forge install -e development -s belvoid-dev.atlassian.net -p jira --license advanced`.
2. Browser at 1920 x 1080, zoom 100%, light theme, close the left sidebar. Hide bookmarks bar.
   Easiest capture: Chrome DevTools > Ctrl+Shift+P > "Capture screenshot" with the window set to
   1840 px wide, or capture at 1920 and crop to 1840 x 900.
3. Create a second space **SUP** (Jira calls projects "Spaces" now): a team-managed software space named "Customer Support", key SUP. Create a fresh issue per shot, because the panel lists tokens of an issue's earlier content.
4. Fake data only. Copy these values exactly:
   - Card: `4111 1111 1111 1111` and `5555 5555 5555 4444`
   - AWS key: build it in the comment as `AKIA` + `IOSFODNN7EXAMPLE` (Amazon's own documentation example)
   - IBAN: `GB82 WEST 1234 5698 7654 32`
   - SSN: `536-22-1234`
   - Email: `jane.doe@example.org`
   - PAN: `ABCPE1234F`
5. Admin page > Detection rules: add custom rule name `Employee ID`, pattern `EMP-\d{6}`.

## Shots

| # | Used for | Steps | Frame must show | Caption (≤220) |
|---|---|---|---|---|
| 1 | Highlight 1 | Create SUP issue "Refund for order 8841", description: "Hi, my card 4111 1111 1111 1111 was charged twice. Reach me at jane.doe@example.org." Wait 10 s, reload. Open the Belvoid Privacy Status panel. | Description with `[REDACTED:CARD:BV-....]` and `[REDACTED:EMAIL:BV-....]`, panel with counts and token list | from `listing.json` highlight 1 |
| 2 | Highlight 2 | Same issue, as admin click **Reveal original** on the CARD token. | Revealed value, the "Every reveal is recorded..." note | highlight 2 |
| 3 | Highlight 3 | Admin page > Retention policies. New policy name "Closed support tickets 90 days", JQL `project = SUP AND statusCategory = Done AND resolved <= -90d`, click check. | "JQL is valid. About N issue(s) match today." | highlight 3 |
| 4 | Extra (H1) | Comment on a fresh SUP issue: "Customer called back. Card 5555 5555 5555 4444, SSN 536-22-1234, PAN ABCPE1234F, email jane.doe@example.org." | Comment redacted with CARD, GOVID and EMAIL tokens | Comments are covered too: cards, government IDs and emails typed or pasted into a comment are masked seconds after posting. |
| 5 | Extra (H1) | Admin page > Detection rules and allowlist; type `Employee EMP-123456` in the test box. | Category toggles + custom rule preview | Turn categories on per project, allow known values, and add your own patterns. The rule tester shows exactly what would be masked before you save. |
| 6 | Extra (H3) | Admin page > Audit log, open the CSV export box. | Rows of redact, reveal, config-change; CSV text | Every redaction, reveal and purge is logged with who and when, and signed so edits are detectable. Copy the CSV for your auditor. |
| 7 | Extra (H2) | Overview tab | Totals + "Zero egress" message | Overview of what was masked across the site. Everything runs on Atlassian Forge: no data leaves your Jira site. |
| 8 | Extra (H1) | Upload a `.csv` containing the test card to a SUP issue, wait, reload, open panel. | Attachment flag line | Text attachments with sensitive data are flagged in the panel so an agent can review or remove them. |

After a retention run (next daily run, or wait a day) add:
| 9 | Extra (H3) | Open an issue the policy purged. | `belvoid-purged` label, panel "Retention purge on ..." certificate | Purged tickets get a label and a SHA-256 certificate you can show an auditor. |

## Checks before upload

- Nothing in the frame shows a real person, real email, or your own account email (rename your Jira display name to "Admin" for the shoot).
- Sizes: `python -c "from PIL import Image;print(Image.open('1.png').size)"` or right-click > Properties > Details.
- Save originals to `belvoid-guard/listing/screenshots/` so they live with the copy.


## Lessons from the 2026-12-18 shoot

- If the panel is missing on an issue, use the apps icon (grid with plus) next to the issue title.
- Revealed values stay on screen until Hide, a full reload (Ctrl+Shift+R) or one minute. Hide them before shot 1.
- Issues made through an API connector show "Claude" as the comment author. Type comments yourself.
- Values must match real patterns: use exactly the fake values above (`AKIAIOSFODNN7EXAMPLE`, `GB82 WEST 1234 5698 7654 32`).
- Windows Snipping Tool (Win+Shift+S) plus Ctrl+minus zoom to 80 percent works; crop to 920 x 450 afterwards.
- Jira masks secrets (AWS, GitHub tokens) typed in its own editor with dots before the app sees them, so do not use secrets in UI-typed shots. Posting through the API still reaches Belvoid as SECRET tokens.
