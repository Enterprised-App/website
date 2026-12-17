---
title: Authentication and scopes
description: Secret keys for the REST API, tokens for MCP, and what each can do.
group: Developers
order: 3
lastReviewed: 2026-12-18
tags: [developers]
---

## REST: secret keys

1. In your store admin, open **Settings**, then **API and MCP**.
2. Name the key and choose what it can do.
3. Click **Create key** and copy it. It starts with `sk_` and is shown once.

Send it as `Authorization: Bearer sk_…`. A key works for one store.

## What a key can do

You choose when you make a key. Two things are set together: which operations, and whether it can write.

| Access | Can use |
| --- | --- |
| **Full access** | Every owner operation, including products, settings, content and code |
| **Orders only** | Orders, refunds, returns, disputes, an order's invoice and packing slip links, customers and stock |
| **Read only** | Everything, but only reads: nothing can be changed |
| **Orders, read only** | Only the orders, customers and stock operations, and only reads |

Give a key the least it needs. Keys made before 15 December 2026 are **Orders only**.

> [!WARNING]
> A key that can write can refund money. Keep it on your server, never in a website or app that others can read.

An action a key isn't allowed to do answers `403` and says which access is needed. See [Errors](/docs/developers/errors).

## MCP: tokens

A token from [app.enterprised.app/agent](https://app.enterprised.app/agent) starts with `ent_` and covers every store you own. When you make it you choose the same four kinds of access, and it is **Full access** to begin with. MCP clients can also sign in with OAuth. See the [MCP server](/docs/developers/mcp-server).

## See what keys and tokens did

Open **Agents** in your store admin for a log of what each key and token did: when, through MCP or REST, the action, and the outcome.

## Related

- [API reference](/docs/developers/api-reference)
- [MCP server](/docs/developers/mcp-server)
