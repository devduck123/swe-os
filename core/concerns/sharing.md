---
title: Sharing and teams
description: Data that belongs to more than one person, through teams, invites, roles, and share links, and who loses access when.
---

## Minimum bar

- Decide what owns each record: a person or a team. Every query names that owner. For a team's records, every check asks "is this user a member, with a role that can do this?" Who created a record doesn't decide who can see it.
- Check membership and role on the server for every read and write. That includes search, exports, files in storage, and background jobs, not only the pages.
- If the browser reads the database directly, the membership check lives in row-level security, as [Security](security.md) says. Give every update policy a `WITH CHECK`, or a member can set their own role to owner or move a row into another team.
- Removing someone takes effect right away. A cached role, a long-lived token, an open realtime connection, or a long-lived signed file URL doesn't keep them in.
- An invite works once and expires. Decide whether it's for one address or anyone holding the link, and check that when it's accepted.
- While a team has other members, it has an owner: the last owner can't leave or be removed until someone else owns it. When someone deletes their account, say what happens to their work and to any team they own alone, before they confirm.

## When stakes rise

- Test it as each role, as a removed member, and as a user from another team who tries every route with real IDs from the first team.
- Share links are long and random, can be revoked, can expire, and only let people view unless the person sharing chose more. The token is how the record is found: the share page looks it up through the server. A rule like "anyone can read rows marked shared" lets anyone list every one of them with the public key.
- Send `Referrer-Policy: no-referrer` on share pages, and keep share tokens out of analytics.
- Keep a record of who changed a role, removed someone, or deleted something shared. Teams ask who did it.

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
