# 7. Demo video script (about 60 seconds; Atlassian suggests under 30 s for the listing)

Make two cuts from one recording: a **60 s** version for belvoid.com/docs and YouTube, and a
**30 s** version (scenes 1, 2, 3, 6) for the listing's video field. Upload to YouTube
(unlisted is fine). Atlassian's advice: open with a real problem, show the fix, features last.

Record at 1920 x 1080 with the setup from [06](06-screenshot-shotlist.md). Use OBS or the
Windows Snipping Tool's recorder. Voice-over or on-screen captions; captions alone are fine.

| Time | Screen | Voice-over / caption |
|---|---|---|
| 0:00–0:07 | Portal view: customer types card number into a JSM request and submits | "Customers paste card numbers into support tickets. Engineers paste API keys into bug reports." |
| 0:07–0:17 | Agent view of SUP issue; after a few seconds, reload: card and email become tokens; panel opens | "Belvoid Guard masks them in Jira and Jira Service Management, seconds after the ticket is saved." |
| 0:17–0:27 | Comment with a fake AWS key and IBAN, then redacted | "Cards, cloud keys, private keys, IBANs, SSNs, PAN and Aadhaar, and your own patterns. Checksums keep false alarms down." |
| 0:27–0:37 | Admin clicks Reveal original; note about logging visible | "On Advanced, the original goes into an encrypted vault. Only Jira admins or people you choose can reveal it, and every reveal is logged." |
| 0:37–0:48 | Retention tab: type JQL, click check, count appears, save | "Set retention with JQL. Every day, old tickets are permanently redacted and the vaulted originals destroyed." |
| 0:48–0:55 | Audit log, CSV box | "Each action gets a signed audit entry and certificate for your auditors." |
| 0:55–1:00 | Overview tab with the Zero egress message; end card: logo, "Belvoid Guard for Jira", belvoid.com | "Everything runs on Atlassian. Nothing leaves your site. Free for up to 10 users." |

Rules: fake data only; no claims of certification; do not say "prevents"; show the real UI
with no mock-ups. If you mention the price, it must match the listing on the day you publish.
