---
title: Authentication and scopes
description: Secret keys for the REST API, tokens for MCP, and what each can do.
group: Developers
order: 3
lastReviewed: 2026-12-15
tags: [developers]
---

## REST: secret keys

1. In your store admin, open **Settings**, then **API and MCP**.
2. Name the key and choose what it can do.
3. Click **Create key** and copy it. It starts with `sk_` and is shown once.

Send it as `Authorization: Bearer sk_…`. A key works for one store.

| Access | Can use |
| --- | --- |
| **Orders only** | Orders, refunds, customers and stock |
| **Full access** | Every owner operation, including products, settings, content and code |

Give a key the least it needs. Keys made before 15 December 2026 are **Orders only**.

> [!WARNING]
> A secret key can refund money. Keep it on your server, never in a website or app that others can read.

## MCP: tokens

A token from [app.enterprised.app/agent](https://app.enterprised.app/agent) starts with `ent_` and covers every store you own, with full access. MCP clients can also sign in with OAuth.

## Related

- [API reference](/docs/developers/api-reference)
- [MCP server](/docs/developers/mcp-server)
