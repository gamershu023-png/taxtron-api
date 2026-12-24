# Belvoid Gantt: Marketplace submission pack

Prepared on 23 December 2026. **The release is on hold until Raghav lifts it.** Nothing here has been submitted.

| File | What it is |
|---|---|
| [listing.json](listing.json) | Name, tagline, texts, highlights, captions, keywords, links and prices to paste |
| [scope-justification.txt](scope-justification.txt) | For the Privacy & Security tab |
| [privacy-security.md](privacy-security.md) | Answers for the tab and the security questionnaire, with evidence |
| [images/](images/) | Hero 960 x 600, highlights and extras 1,840 x 900, logo 144 x 144 |
| [check-listing.mjs](check-listing.mjs) | `node listing/check-listing.mjs`: field limits, naming rules, scopes, image sizes, links |

Guide, privacy policy and terms are pages on belvoid.com/gantt, built by `scripts/gantt-pages.mjs`. They go live when the
pull request is merged, and the listing needs them live before it is submitted.

The screenshots are the real app with made-up data, taken by `LISTING=<folder> npm run e2e -- listing`.

## Price

Free up to 10 users, then $1.25, $1.00 from 101 users, $0.80 from 251 and $0.60 from 1,001, per user and month. One edition.

| App, 100 users | Price a month | Source |
|---|---|---|
| Belvoid Gantt | about $125 | this pack; Atlassian's calculator decides the exact total |
| WBS Gantt-Chart | $132 | [Genius Gecko comparison](https://geniusgecko.com/best_gantt__roadmapping_tools_for_jira_2025_comparison/), checked September 2026 |
| GanttBoard | $136 at $1.36 per user | [its price page](https://getganttboard.com/pricing.html) |
| ProScheduler | $175 | Genius Gecko, checked September 2026 |
| BigGantt | $209 | Genius Gecko, November 2026 list price |

Those are other vendors' pages, not Atlassian's own price tabs. Look at the Marketplace price tabs once before you submit.
A lower price will not win customers by itself: the two largest apps have thousands of installs each. What we can say
truthfully and they say less clearly: preview before Jira changes, one-click undo, no external servers.

## Before submitting, in this order

1. Raghav lifts the hold.
2. Deploy the current code to development and test on belvoid-dev: Auto-plan, Apply, Undo, the three exports, the Boards tab,
   settings as an admin and as a normal user.
3. `forge install -e development --upgrade --license inactive`: the app must show the "no active subscription" page. Then `--license active`.
4. Merge the pull request, so that belvoid.com/gantt is live.
5. `forge deploy -e production`, then `forge eligibility -e production`. A paid app can't be installed from production before
   the listing is approved.
6. In the developer console, turn on sharing. The app is already in the Belvoid developer space.
7. Create the listing on marketplace.atlassian.com under the partner Belvoid, choose Forge app, paste from this folder.
   Reload after each save: a failed save can keep the old values without a message.
8. Submit and watch bliss@belvoid.com. Review took "10 to 15 business days" in Atlassian's guidelines.
9. After approval: set `REVIEW_URL` in `ReviewBanner.tsx` and `GANTT_LISTING` in `scripts/site-products.mjs` to the listing's address, then run `node scripts/build-guard.mjs`. The home page, all menus and the Gantt pages change with it.

Payouts need the bank details, W-8BEN and partner verification that are still open for Belvoid Guard. They count for both apps.
