---
title: Payments
description: Who has paid for what right now, and what happens when that changes.
---

**Floor:** payments always get "when stakes rise", even in a prototype.

## Minimum bar

- Grant access only after your server has confirmed the payment with the provider. The verified webhook always has to do it, since a buyer who closes the tab never reaches the success page. The success page can do it too, so access is there right away, but only by asking the provider whether the session in its URL paid, never because the page loaded. Both run the same grant, and running it twice changes nothing.
- Look up prices on the server by product ID. Never trust an amount the browser sends.
- Give each user one customer record at the provider, save its ID on the user, and reuse it. Otherwise a second checkout makes a second customer and a second subscription.
- Save what the provider says, like the subscription's status and when the paid period ends, and decide access from it in one place on the server.
- Handle the events that take access away, not just the one that grants it: a cancellation, a failed renewal, a refund, and a dispute.
- Events arrive twice and out of order. Record each event ID once, and fetch the current state of the subscription instead of trusting the event's copy.
- Use test keys everywhere except production, previews included.

## When stakes rise

- Let people cancel and update their card themselves, through the provider's hosted billing page if it has one.
- Test a renewal, a failed payment, and a cancel at period end before launch, not just the first checkout. Stripe's test clocks fast-forward time for this.
- Check now and then that everyone with access has an active subscription at the provider, and the other way around.
- Decide what an upgrade or downgrade mid-period costs, and say it on the page before they click.
- Selling to other countries can mean collecting sales tax or VAT. Use the provider's tax tools, or a merchant of record that handles it for a bigger cut.

## Common misses

- The paid plan unlocks because `/success?session_id=...` loaded, without asking the provider whether that session paid.
- Only `checkout.session.completed` is handled, so cancelled and unpaid users keep access forever.
- A refund or a lost dispute never removes access.
- The price comes from a hidden form field.
- A preview deploy runs on live keys.

## Why, and more of what people miss

- [Background jobs and webhooks](../guides/background-jobs-and-webhooks.md)
- [Timeouts, retries, and idempotency](../guides/timeouts-retries-idempotency.md)
- [Security](security.md), [data](data.md), and [concurrency](concurrency.md), the other floors money touches
