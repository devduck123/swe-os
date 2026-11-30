---
title: Admin and support
description: How you look up and fix one person's account without editing production by hand, and who else gets that power.
---

## Minimum bar

- Admin is a role stored in your database and checked on the server in every admin route and action. A hidden URL or a check in the page isn't one.
- Give the first support requests a safe path before they arrive: look up an account, resend a sign-in link, delete an account, refund. A script someone read, or a small admin page, beats an `UPDATE` in the database dashboard. [Data](data.md) says how to run one by hand.
- Admin actions go through the same code users trigger, so constraints, emails, webhooks, and file cleanup still happen. A row deleted by hand leaves the files, sessions, and subscription behind.
- Log every admin action: who did it, to which account, what changed, and when.
- Show support only what the job needs. Looking up why someone can't sign in doesn't need their messages or payment details.

## When stakes rise

- Admin accounts sign in with a passkey or two-factor, and each person who does support has their own account. No shared admin login.
- Ask before destructive actions, like deleting, refunding, or moving ownership, and say what each will touch.
- "Sign in as this user" is read-only unless you need more, shows a banner, ends on its own, and is logged. Never do it by resetting their password.
- If you refund or cancel in the payment provider's dashboard, make sure your webhook hears about it, or your records drift from the provider's.
- Keep the action log where admins can't edit it, and keep it as long as you'd need to answer "who changed this?"

## Common misses

- An `isAdmin` check in the page, with the server action behind it open to anyone who calls it.
- Support fixed by editing rows in the database dashboard, with no record of what changed.
- A refund in the payment dashboard that the app never hears about, so the person keeps what they paid for.
- Impersonation that acts as the user and leaves no trace of who really did it.

## Why, and more of what people miss

- [Data](data.md), for fixing production data by hand
- [Security](security.md), for admin routes and sign-in
- [Privacy](privacy.md), for what support can see and what deletion reaches
- [Payments](payments.md), for refunds and reconciliation
- [When production breaks anyway](../guides/when-production-breaks.md)
