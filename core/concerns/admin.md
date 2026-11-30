---
title: Admin and support
description: How you look up and fix one person's account without editing production by hand, and who else gets that power.
---

## Minimum bar

- Only the server can make someone an admin, and every admin route and action checks it. Not a field users can edit about themselves, like Supabase's `user_metadata` or a profile column under "users update their own row". For a solo project, a list of admin user IDs in the environment is enough.
- Admin actions go through the same code users trigger, so validation, emails, webhooks, and file cleanup still happen. A row deleted by hand leaves the files, sessions, and subscription behind.
- Log every admin action: who did it, to which account, what changed, and when.
- Show support only what the job needs. Looking up why someone can't sign in doesn't need their messages or payment details.

## When stakes rise

- Before real users arrive, decide how you'll handle the common requests, like "I can't sign in" or "delete my account". The provider's dashboard or a self-serve button may already be the path. Where it isn't, a script someone read or a small admin page beats editing the database by hand, and [Data](data.md) says how to run one.
- Admin accounts sign in with a passkey or two-factor, and each person who does support has their own account. No shared admin login.
- The admin page confirms destructive actions, like deleting an account or moving ownership, and says what each will touch.
- "Sign in as this user" is read-only unless you need more, shows a banner, ends on its own, is logged, and can't target another admin. Never do it by resetting their password.
- Keep the action log where admins can't edit it, and keep it as long as you'd need to answer "who changed this?"

## Common misses

- An `is_admin` column on the profile row users can update, so anyone can make themselves admin.
- A support tool that deletes the user row directly, and skips the cleanup the app's own delete does.
- Impersonation that acts as the user and leaves no trace of who really did it.

## Why, and more of what people miss

- [Data](data.md), for fixing production data by hand
- [Security](security.md), for admin routes and sign-in
- [Privacy](privacy.md), for what support can see and what deletion reaches
- [Payments](payments.md), for refunds made in the provider's dashboard
- [When production breaks anyway](../guides/when-production-breaks.md)
