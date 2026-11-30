---
title: Sharing and teams
description: Data that belongs to more than one person, through teams, invites, roles, and share links, and who loses access when.
---

## Minimum bar

- Decide what owns each record: a person or a team. Every query names that owner, and every check asks "is this user a member, with a role that can do this?", not "did they create it?"
- Check membership and role on the server for every read and write. That includes search, exports, files in storage, and background jobs, not only the pages.
- Removing someone takes effect on their next request. A cached role, a long-lived token, or a share link they made doesn't keep them in.
- An invite works once and expires. Decide whether it's for one address or anyone holding the link, and check that when it's accepted.
- A team always has an owner. The last owner can't leave, be removed, or delete their account until someone else owns it.
- Decide what happens to someone's work when they leave a team or delete their account: it stays with the team, or goes with them. Tell them which before they confirm.

## When stakes rise

- Test it as each role, as a removed member, and as a user from another team who tries every route with real IDs from the first team.
- Share links are long and random, can be revoked, can expire, and only let people view unless the person sharing chose more. Keep them out of logs and analytics.
- If the browser reads the database directly, put the membership check in row-level security, and test it the same way.
- Keep a record of who changed a role, removed someone, or deleted something shared. Teams ask who did it.
- Rate-limit invites. Each one sends email from your domain to an address someone typed. See [Email](email.md).

## Common misses

- `WHERE id = ?` with no team in it, so anyone signed in can read another team's record by changing the ID.
- A removed member who keeps access for days, until their session expires.
- An invite meant for one person, forwarded and accepted by someone else.
- An "add a member" search that lists every user in the app.
- Data owned by users, with teams added later, so every table and query changes. If teams are on the plan, give records a team from the start, even when every team has one person.

## Why, and more of what people miss

- [Trust boundaries: validation and authorization](../guides/trust-boundaries.md)
- [Caching without stale data](../guides/caching-without-stale-data.md), for roles that outlive a removal
- [Security](security.md)
- [Privacy](privacy.md), for what leaving deletes
- [Email](email.md), for invites
