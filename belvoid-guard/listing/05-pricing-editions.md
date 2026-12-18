# 5. Pricing and editions

## Recommended table (enter in the Partner Portal, Pricing tab)

| | Free | Standard | Advanced |
|---|---|---|---|
| Who | Sites with 1 to 10 users | Any size | Any size |
| Price (USD per user per month) | $0 | **$1.25** | **$1.75** |
| Annual (Atlassian charges 10x monthly) | $0 | $12.50 per user per year | $17.50 per user per year |
| Real-time redaction (summary, description, environment, comments) | ✓ | ✓ | ✓ |
| Built-in detectors, allowlist, custom regex, per-project settings | ✓ | ✓ | ✓ |
| Attachment flagging, issue panel | ✓ | ✓ | ✓ |
| Audit log + CSV | 30 days | 30 days | Until uninstall, HMAC-signed |
| Encrypted vault and audited reveal | | | ✓ |
| JQL retention policies with certificates | | | ✓ |
| Support (see [08](08-support-sla.md)) | Email, best effort | Email, 24/48 business-hour first response | Same, plus priority for security and data-loss issues |

The $0 1-10 tier is the Standard edition with a $0 price for that tier (it is not a third
edition). The code already treats those licenses as Standard (`src/utils/license.js`).

## What the current Atlassian rules say (checked 18 Dec 2026)

| Rule | What it means for us | Source |
|---|---|---|
| The 1-10 user tier can be priced at any value **including $0**; it is the only exception to progressive discounting. | Free for 10 users is allowed. | [$0 price point announcement](https://community.developer.atlassian.com/t/introducing-a-new-0-price-point-for-your-1-10-cloud-app-user-tier/54225) |
| Per-user price may not rise at bigger tiers (progressive discounting). | A flat $1.25 / $1.75 per user is fine. You can lower it for big tiers later (e.g. $1.00 above 250 users). | same |
| Jira apps are billed on the **highest Jira-family user count** on the site; billing cycle follows the parent product. | A JSM team of 15 agents on a site with 300 Jira users pays for 300. Say this in the FAQ; it is the most common pricing complaint. | [Understand billing for Marketplace apps](https://support.atlassian.com/subscriptions-and-billing/docs/understand-billing-for-cloud-apps/) |
| Annual price = 10 x monthly. | Annual is automatic. | [Pricing, payment and billing](https://developer.atlassian.com/platform/marketplace/pricing-payment-and-billing/) |
| Advanced price must be **≥ Standard**; Advanced cannot have a free flat tier. | $1.75 ≥ $1.25. Keep the $0 only on the Standard 1-10 tier. | [App editions FAQ](https://developer.atlassian.com/platform/marketplace/app-editions-FAQ/) |
| Editions are for **Paid via Atlassian** apps; first Advanced review is manual. Customers get a 30-day Advanced trial. | See launch order below. | [App editions FAQ](https://developer.atlassian.com/platform/marketplace/app-editions-FAQ/), [Build editions for Forge apps](https://developer.atlassian.com/platform/marketplace/app-editions-forge-apps/) |
| Price changes go live in 24 hours; existing customers keep their old price for 60 days on the same tier. | Start low, raise later is possible. | Pricing, payment and billing |
| Refunds: full within 30 days; 31 to 60 days at Atlassian's discretion. | Matches our terms page. | same |

### Launch order for editions (important)

Atlassian's pages say editions are "limited to Paid via Atlassian apps" and the Forge guide
talks about "existing" PvA apps. They do not clearly say whether a brand-new app can launch
with both editions on day one. Plan:

1. Submit as **Paid via Atlassian** with editions enabled (the manifest already has
   `editionsEnabled: true`) and both prices filled in. In the approval ticket, ask directly:
   "Can this new app launch with Standard and Advanced editions together?"
2. If Atlassian says editions must come after the first listing: launch with Standard pricing
   only, then submit the Advanced edition straight after approval (one manual review).
   While waiting, Advanced features stay hidden for paying customers, because the code treats
   a license with no edition as Standard, exactly as Atlassian recommends.

## Revenue share and costs

- **Revenue share:** Atlassian's standard Forge share is 16% (Atlassian keeps), going to 17%
  from 1 Oct 2026 per the dated page; but **Runs on Atlassian and qualifying Forge apps keep
  100% of revenue until the partner's lifetime Forge revenue reaches USD 1 million**. Belvoid
  Guard should qualify (Forge only, no Connect, Forge UI). Check the Partner Portal's numbers
  when you set pricing. Sources: [Runs on Atlassian 100%](https://www.atlassian.com/blog/developer/runs-on-atlassian-apps-can-now-take-home-100-of-marketplace-revenue),
  [Revenue share 2026](https://www.atlassian.com/blog/developer/updates-to-marketplace-revenue-share-2026).
- **Payouts:** Atlassian pays once $500 of profit has built up, within 30 days after the end of that month.
- **Forge platform cost (paid by Belvoid, not the customer):** free each month per app:
  200,000 GB-seconds of compute, 0.1 GB KVS reads, 0.1 GB KVS writes, 1 GB logs. Over that:
  $0.000025/GB-s, $0.055/GB read, $1.09/GB write, $1.005/GB logs.
  [Forge platform pricing](https://developer.atlassian.com/platform/forge/forge-platform-pricing/).
  Rough estimate: one redaction event is about 0.25 GB-s, so the free compute covers
  hundreds of thousands of events a month. Watch the developer console's usage page after
  the first big customer, especially KVS writes from the audit log.

## Example revenue (before any taxes, with the 100% incentive)

| Customer | Users | Edition | Per month |
|---|---|---|---|
| Small team | 8 | Standard (1-10 tier) | $0 |
| Support team | 50 | Standard | $62.50 |
| Mid-size company | 250 | Advanced | $437.50 |

25 installs where 5 pay at about 50 users Standard ≈ $312 a month. The first payout comes
once $500 has built up.

## Competitive check before you publish

Look at 3 to 4 current listings in "PII redaction for Jira" (pricing tab, "per user" view)
and make sure $1.25 / $1.75 is not far above them. If most are near $1, keep Standard at $1.25
only if the retention feature is clearly shown; otherwise consider $0.95 / $1.50.
