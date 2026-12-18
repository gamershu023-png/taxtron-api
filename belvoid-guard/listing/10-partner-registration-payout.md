# 10. Become a Marketplace partner and get paid (step by step)

Written for a first-time seller in India. Not tax or legal advice; a chartered accountant
(CA) should check steps B and F once. Allow 2 to 4 weeks end to end.

## The one big catch: you probably need a registered business

Atlassian's due-diligence process (enforced since 2 June 2025) asks for **business name,
physical address and a registration number and/or tax ID**, plus ID checks of one person.
An individual developer reported (March 2026, on Atlassian's developer forum) that Atlassian
told them "a registered business entity is required to pass Partner Verification, even for
small teams" and "accounts set up only as individuals typically do not meet the requirements".
Another Indian developer asked the same question (PAN as tax ID, Stripe Identity, Indian bank)
and had no public answer yet. If verification is rejected, you **cannot** list or launch apps.

Sources: [Partner due diligence](https://developer.atlassian.com/platform/marketplace/partner-due-diligence/),
[Individual developers thread](https://community.developer.atlassian.com/t/does-atlassian-no-longer-support-individual-developers-publishing-apps/97755),
[India thread](https://community.developer.atlassian.com/t/partner-verification-and-payouts-for-an-individual-developer-in-india-paid-via-atlassian/104187).

So do step B before you submit the app.

## A. Accounts (30 minutes)

1. Create an Atlassian account with **bliss@belvoid.com** at id.atlassian.com (keep your
   personal account for development if you like; you can add it to the partner later).
   Paid-via-Atlassian apps need a company-domain email; Gmail is not accepted.
2. Sign in to https://community.developer.atlassian.com with that account. At least one
   partner contact must be a Developer Community member.
3. Turn on two-step verification for that Atlassian account.

## B. Register the business (1 to 7 days)

Cheapest route that gives a registration number in the name "Belvoid":
1. **Udyam (MSME) registration**, free, online at udyamregistration.gov.in with your Aadhaar
   and PAN. Choose "Proprietorship", enterprise name "Belvoid", activity "Computer programming"
   / software. You get a Udyam Registration Number and certificate.
2. Open a **current account** in the name "Belvoid" (proprietor Raghav Shukla) at your bank
   with the Udyam certificate. This keeps Marketplace money separate and matches the
   business name on the partner profile.
3. GST: export of services is zero-rated. Registration is required only above the turnover
   threshold, but some banks and payment flows ask for it. Ask the CA whether to register now
   and file a LUT (Letter of Undertaking) so you charge no GST on exports.
4. If Atlassian later says a proprietorship is not enough, the next step is an LLP or a
   One Person Company (OPC). Do not form one before Atlassian tells you it is needed; ask in
   the verification ticket first (step E).

## C. Partner profile (20 minutes)

1. Go to https://marketplace.atlassian.com, sign in as bliss@belvoid.com, top right menu >
   **Manage partner account** > **Create partner**.
2. Partner name: **Belvoid** (max 40 chars). Description (max 750):
   > Belvoid builds privacy and compliance tools for Atlassian Cloud that run entirely on
   > Atlassian Forge, so customer data never leaves Atlassian. Our first app, Belvoid Guard,
   > masks payment cards, secrets and personal IDs in Jira and Jira Service Management and
   > enforces data-retention policies with audit-ready certificates. Based in India.
   > Support: bliss@belvoid.com.
3. Logo: `listing/logo-144.png`. Website: https://belvoid.com. Support email: bliss@belvoid.com.
4. Add your personal Atlassian account as a second contact (so you are never locked out).

## D. Payment and tax details (30 minutes, in the partner account)

Atlassian asks for **bank name, bank address, account number and tax ID**, and a US tax form.
1. Partner account > **Payment information** (or "Financial information"):
   - Account holder: exactly as on the bank account ("Belvoid" or your name as proprietor).
   - Bank name and branch address, account number, **SWIFT/BIC** code (ask your branch for
     the SWIFT code for inward USD remittances), and IFSC if a field asks.
   - Payments arrive as **USD wires**; your bank converts to INR. Ask the bank for an e-FIRC/
     FIRA for each payment; your CA needs it to show export income.
2. **US tax form**: you are not a US person, so you file a W-8 form, not a W-9.
   - Proprietorship = you as an individual: **Form W-8BEN**.
     If you later form an LLP or OPC: **W-8BEN-E** instead.
   - Part I: name (as on PAN), country of citizenship India, permanent address in India
     (not a PO box), foreign tax identifying number = **your PAN**. Leave US TIN empty.
   - Part II (treaty benefits): country **India**. Which article and rate to claim depends on
     how Atlassian classifies the payment (business profits vs royalties under the India-US
     tax treaty). Ask Atlassian's form instructions or your CA; do not guess, because a wrong
     claim is your responsibility.
   - Sign with your full name, date, "proprietor" as capacity if asked.
   - A W-8BEN stays valid until the end of the third calendar year after signing (then renew).
3. Payout rules: Atlassian pays once you have **$500** of profit owed, within 30 days after the
   end of that month. Small amounts roll over.
4. Keep for taxes: Atlassian's monthly sales reports (Partner Portal > Reports), bank FIRCs.
   Marketplace income is business income in your ITR; the CA files it.

## E. Partner verification (when you submit the app; 2 to 3 business days)

1. After you click submit (step G), Atlassian opens a **Partner Verification** Jira ticket for
   you. **You have 14 days** to answer or it is rejected.
2. Fill the **Identity Information Collection** form (business name "Belvoid", Udyam number,
   address, PAN as tax ID) and the **Partner Security Questionnaire** (use
   [04](04-security-self-assessment.md); its answers are informational).
3. Complete **Stripe Identity** on your phone: phone number, email, a government ID photo and a
   selfie. Your **passport** is the safest ID choice.
4. In the same ticket, ask: "We are an Indian proprietorship registered under Udyam. Is that
   sufficient for verification and payouts, and can this new app launch with Standard and
   Advanced editions together?"
5. If the approval ticket sits in "New" for days, look for a second verification ticket you
   haven't answered (a common delay).

## F. Security contact (10 minutes)

Register bliss@belvoid.com as the app's **security contact** in Atlassian's ecosystem service
desk (https://ecosystem.atlassian.net). The app security questionnaire asks about it.

## G. List the app

1. `forge deploy -e production` from the deploy clone, then `forge eligibility -e production`
   (screenshot it).
2. Developer console (developer.atlassian.com/console) > Belvoid Guard > **Distribution** >
   enable sharing and fill in the app details.
3. Marketplace > Manage partner account > **Create a new app** (marketplace.atlassian.com/manage/apps/create) >
   choose the Forge app > payment model **Paid via Atlassian**.
4. Fill the listing from [`listing.json`](listing.json), upload logo, banner, screenshots
   ([06](06-screenshot-shotlist.md)), video link ([07](07-demo-script.md)), support
   ([08](08-support-sla.md)), links and agreement ([09](09-eula-terms-checklist.md)),
   Privacy & Security tab ([02](02-privacy-security.md)), pricing ([05](05-pricing-editions.md)).
5. Accept the **Marketplace Partner Agreement** and submit.
6. Review usually starts in 5 to 10 business days and takes 10 to 15 business days overall.
   Answer reviewer comments within a day. After approval: install the app from the public
   listing on a clean site to confirm it works, then check your payout details again.


## What actually happened (18 Dec 2026)

- Partner profile form (marketplace.atlassian.com > create vendor): name, description, logo, address (match the Udyam certificate), email, homepage, phone with country code (+91...), 24/7 emergency contact. SLA URL, support hours, support contacts are optional (Top Partner program).
- After creation the top menu is Apps, Details, Team, Payment, Promotions, Security, Reports. Add the second account under **Team**.
- **Payment** asks: bank name/address/postal code, SWIFT code (8-11 chars), optional intermediary bank, special handling, and **Tax ID** (PAN). Do it once a current account exists.
- `forge install -e production` fails with "Installing a licensed app is not permitted" until the Marketplace listing is approved (expected). `forge deploy -e production` and `forge eligibility -e production` work and are what the reviewer needs.
