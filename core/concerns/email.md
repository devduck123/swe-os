---
title: Email
description: The mail your app sends, from sign-in links to receipts, and whether it arrives once, at the right person, and not in spam.
---

## Minimum bar

- Send from a domain you own, with SPF, DKIM, and DMARC set up for it. Gmail requires SPF or DKIM from every sender and all three from bulk senders, and Yahoo and Outlook have similar rules. A domain gets one SPF record, so add your provider to it instead of adding a second. Start DMARC at `p=none`, so it doesn't junk mail other tools send for you. Open a real message's headers to confirm it passed.
- Send a real message from production to an address that isn't yours. A sandbox sender, or a provider's test address, may deliver only to the account owner.
- Keep development and preview environments from emailing real people. Use the provider's test mode or a local mail catcher like Mailpit, and allow only test addresses.
- Build every link in an email from a base URL set in config for each environment, never from the request's `Host` header, which a caller can forge to send someone a reset link to the caller's domain. On Vercel, `VERCEL_URL` is the deployment's own address, not your domain.
- Some workplaces scan every link in an email before the person sees it, which uses up a one-time sign-in or reset link. Make the link open a page whose button sends a POST that signs them in, or send a code and cap the guesses. [Security](security.md) has the rest of these flows.
- Send after the database write commits. If the send fails, what the person did still counts, and they get a way to resend.
- Rate-limit every send a stranger can trigger: sign-in links, resets, invites, "share this". Each one costs you, and anyone can aim it at someone else's inbox.
- Escape anything a user typed, keep it short, and never let it set a link. Some inboxes turn a bare domain into a link, so a team name like "Account locked, go to evil.example" is phishing from your domain.

## When stakes rise

- Most providers stop sending to an address that bounces or marks you as spam. Listen for those events, so the app can ask the person to fix their address, and don't block an address over a temporary bounce. Too many bounces or complaints and the provider can pause your account, and the sign-in links stop with it.
- Send account mail, like sign-in links and receipts, apart from marketing, on its own subdomain or provider stream. Then a newsletter's spam reports are less likely to drag your reset links into spam.
- Marketing and other bulk mail gets one-click unsubscribe headers and honors opt-outs right away. Unsubscribing happens on a POST, so a scanner opening the link doesn't unsubscribe anyone. Account mail, like resets and receipts, doesn't need an unsubscribe. Optional notifications do.
- On sign-in and reset, don't reveal whether an address has an account: "If that address has an account, we've sent a link."
- Make "I never got the email" answerable. The provider's logs may be enough, if they keep them long enough. If not, record the account, the kind of email, and the provider's message ID, not the body.
- Before a big send, look up what the inbox providers currently require, and send a test to a Gmail and an Outlook address to see where it lands.

## Common misses

- A reset link that points at `localhost` or a preview deploy.
- Sign-in links that say "expired" the first time someone at a company clicks one, because a scanner clicked it first.
- The send inside the signup transaction, so a slow provider times out the signup, or a rollback leaves a welcome email for an account that doesn't exist.

## Why, and more of what people miss

- [Background jobs and webhooks](../guides/background-jobs-and-webhooks.md), for sending after the write and retrying
- [Timeouts, retries, and idempotency](../guides/timeouts-retries-idempotency.md), so a retry doesn't send twice
- [Security](security.md), for the account flows around each link
- [Privacy](privacy.md), for what a send record keeps
- [Launch](launch.md), for the first big send
