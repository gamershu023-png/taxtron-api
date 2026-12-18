# Belvoid Guard: Atlassian Marketplace submission pack

Everything needed to list Belvoid Guard on the Atlassian Marketplace, checked against
Atlassian's docs on 18 Dec 2026 ([SOURCES.md](SOURCES.md)). Nothing here claims a listing,
installs, reviews or certifications that do not exist.

| File | What it is |
|---|---|
| [listing.json](listing.json) | Paste-ready name, tagline, summary, details, 3 highlights, keywords, URLs |
| [check-listing.mjs](check-listing.mjs) | `node listing/check-listing.mjs`: field limits, naming rules, banned claims, scopes vs manifest, logo size |
| [scope-justification.txt](scope-justification.txt) | Paste into the Privacy & Security tab (250 to 5,000 chars) |
| [01-listing-copy.md](01-listing-copy.md) | Copy, feature list, honest limits, positioning, words to avoid |
| [02-privacy-security.md](02-privacy-security.md) | Privacy & Security tab and app security questionnaire answers, with code evidence |
| [03-data-flow.md](03-data-flow.md) | Zero-egress statement, diagram, what is stored where and for how long |
| [04-security-self-assessment.md](04-security-self-assessment.md) | Threat model, controls, residual risks, release checks, incident response |
| [05-pricing-editions.md](05-pricing-editions.md) | Free 1-10 / $1.25 Standard / $1.75 Advanced, rules, editions launch order, revenue share, Forge costs |
| [06-screenshot-shotlist.md](06-screenshot-shotlist.md) | Exact steps and fake data for each screenshot on belvoid-dev.atlassian.net |
| [07-demo-script.md](07-demo-script.md) | 60 s and 30 s demo video script |
| [08-support-sla.md](08-support-sla.md) | Support text, portal fields, canned replies |
| [09-eula-terms-checklist.md](09-eula-terms-checklist.md) | Standard agreement vs own EULA, Provider-Specific Terms draft, legal checklist |
| [10-partner-registration-payout.md](10-partner-registration-payout.md) | Partner signup, business registration, bank, W-8BEN, verification, listing steps |
| [11-launch-plan-first-25.md](11-launch-plan-first-25.md) | Honest community plan for the first 25 installs |
| logo-144.png | App and partner logo (existing Belvoid diya logo) |

The older checklist in [`../MARKETPLACE.md`](../MARKETPLACE.md) is still valid for the manual
test pass (its section 8); this folder supersedes its copy, pricing and privacy sections.

## Things only Raghav can do (in order)

1. **Register the business** (Udyam, free) and open a current account in the name Belvoid. Atlassian's verification appears to need a registered business. ([10](10-partner-registration-payout.md) B)
2. Create the Atlassian account on **bliss@belvoid.com**, join the Developer Community, create the **partner profile**, add **bank + W-8BEN** (ask a CA about the treaty line). ([10](10-partner-registration-payout.md) A, C, D)
3. `forge deploy -e production` + `forge eligibility -e production`, then take the **8 screenshots**, make the **banner**, record the **demo**. ([06](06-screenshot-shotlist.md), [07](07-demo-script.md))
4. Decide **standard agreement vs own EULA** and fill the court **city**; remove the "Pre-release" box from /terms on launch day. ([09](09-eula-terms-checklist.md))
5. Turn on **Dependabot alerts** in GitHub; register the **security contact**; read the **Security Bug Fix Policy**. ([02](02-privacy-security.md))
6. Submit, then answer the **Partner Verification ticket within 14 days** (passport + selfie via Stripe Identity).

## Risks to know before submitting

- **Business entity:** if Atlassian rejects a proprietorship, you need an LLP or OPC before you can sell. Ask in the verification ticket.
- **Editions on day one** may not be allowed for a brand-new app; fallback is Standard first, Advanced right after ([05](05-pricing-editions.md)).
- **Name:** Atlassian sells a security product called "Atlassian Guard". "Belvoid Guard" in the Security category could be questioned by the reviewer on trademark grounds. Have a fallback ready, for example "Belvoid Redact: PII and Secret Redaction for Jira".
- **Competition exists** (several zero-egress PII apps, some with a vault). Lead with JQL retention and certificates.
- **Issue panel rendering** on the dev site was still being fixed when this was written; the screenshots need it working.
