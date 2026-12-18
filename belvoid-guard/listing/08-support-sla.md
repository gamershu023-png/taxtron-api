# 8. Support and SLA text

Reviewers check that support details exist; a solo developer reports being asked for a
shared contact address, published response targets and support hours. The text below
matches belvoid.com/support (keep them identical).

## Listing "Support" section (paste)

> **Support:** Email bliss@belvoid.com. A person replies within 24 to 48 business hours.
>
> | Request | First response |
> |---|---|
> | App not working, or masking something it shouldn't | Within 24 business hours |
> | Questions, setup help, billing | Within 48 business hours |
> | Security reports (subject `[Security]`) | Within 2 business days |
>
> Business hours: Monday to Friday, 10:00 to 19:00 India Standard Time (UTC+5:30), excluding
> public holidays. Free (1 to 10 users) installs are supported on a best-effort basis.
>
> Please don't send real card numbers, secrets or customer data. Send the token shown, for
> example `[REDACTED:CARD:BV-7Q2F]`, the issue key and your site address. We can't see your
> Jira data from our side.
>
> Availability follows Atlassian Forge and Jira; see Atlassian's status pages.

## Partner Portal fields

| Field | Value |
|---|---|
| Support URL | https://belvoid.com/support |
| Support email | bliss@belvoid.com |
| Support level | "Partner supported" |
| Documentation URL | https://belvoid.com/docs |
| Issue tracker | leave empty (email only) unless you open a public tracker |
| Response time / hours | as above |

## What these promises cost you

24 business hours means checking the inbox every working day. Set a Gmail filter or label for
`[Security]` and for mail from `atlassian.com` (Marketplace tickets and license notifications).
When you travel, put an auto-reply with the expected date; do not silently miss the SLA.

## Canned replies (save in Gmail templates)

**Masked too much:** "Thanks. Could you send the token (like [REDACTED:EMAIL:BV-1234]), the
issue key and the site address? If it is a value your team uses on purpose, an admin can add
it to the allowlist under Belvoid Guard > Detection rules. On Advanced, an admin can reveal
the original from the issue panel and paste it back if it should not have been masked."

**Missed something:** "Thanks. Please don't send the value itself. Tell us its format (for
example 'a 12-digit number starting 9'), the field it was in, and the issue key. If it is in
a custom field or worklog, those aren't scanned yet; that's on our list."

**History still shows it:** "That's Jira's own history, which apps cannot change. Belvoid
Guard masks the current value. To limit exposure, restrict who can browse the project or use
issue security levels."
