---
title: Email
description: The mail your app sends, from sign-in links to receipts, and whether it arrives once, at the right person, and not in spam.
---

## Minimum bar

- Send from a domain you own, with SPF, DKIM, and DMARC set up for it. The big inbox providers reject mail that fails those checks, or send it to spam. Open a real message's headers to confirm it passed, instead of trusting the provider's dashboard.
- Keep development and preview environments from emailing real people. Use the provider's test mode or a catch-all inbox, and allow only test addresses.
- Build every link in an email from the production URL in config, never from the request's host or a preview URL.
- Sign-in and reset links work once and expire soon. Some workplaces scan every link in an email before the person sees it, which uses up a one-time link. So the link opens a page with a button, and the button press redeems it. Or send a code instead.
- Send after the database write commits. If the send fails, what the person did still counts, and they get a way to resend.
- Rate-limit every send a stranger can trigger: sign-in links, resets, invites, "share this". Each one costs you, and anyone can aim it at someone else's inbox.
- Escape anything a user typed before it goes into an email, and never let it set a link. Otherwise a team name becomes a phishing message from your domain.

## When stakes rise

- Handle bounces and spam complaints: the provider's webhook marks the address, and you stop sending to it. Too many of either and the provider can pause your account, and the sign-in links stop with it.
- Send account mail, like sign-in links and receipts, apart from marketing, on its own subdomain or provider stream. Then a newsletter's spam reports don't drag your reset links into spam.
- Marketing and other bulk mail gets one-click unsubscribe headers and honors opt-outs right away. Account mail, like resets and receipts, doesn't need an unsubscribe. Optional notifications do.
- On sign-in and reset, don't reveal whether an address has an account: "If that address has an account, we've sent a link."
- Keep a record of each send: the account, the kind of email, and the provider's message ID, not the body. Then "I never got the email" has an answer.
- Before a big send, look up what the inbox providers currently require, and send a test to a Gmail and an Outlook address to see where it lands.

## Common misses

- A reset link that points at `localhost` or a preview deploy.
- A seeded test user with a real person's address, emailed from staging.
- Sign-in links that say "expired" the first time someone at a company clicks one, because a scanner clicked it first.
- The send inside the signup transaction, so a slow provider times out the signup, or a rollback leaves a welcome email for an account that doesn't exist.
- An endpoint that sends a sign-in link to any address, as often as it's asked.

## Why, and more of what people miss

- [Background jobs and webhooks](../guides/background-jobs-and-webhooks.md), for sending after the write and retrying
- [Timeouts, retries, and idempotency](../guides/timeouts-retries-idempotency.md), so a retry doesn't send twice
- [Security](security.md), for the account flows around each link
- [Privacy](privacy.md), for what a send record keeps
- [Launch](launch.md), for the first big send
