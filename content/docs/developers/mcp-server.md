---
title: MCP server
description: Connect Claude Code or any MCP client to your stores, so your agent can read, edit and publish your store's code.
group: Developers
order: 0
lastReviewed: 2026-12-03
tags: [developers, mcp, claude, ai]
---

Enterprised runs a [Model Context Protocol](https://modelcontextprotocol.io) server. Connect it to Claude Code, or any MCP client, and your agent can list your stores, read and change each store's code, and publish it.

## What you need

- An Enterprised account with at least one store.
- An MCP client that supports Streamable HTTP with a custom header, such as Claude Code or Cursor.

## Create a token

1. Sign in and open [app.enterprised.app/agent](https://app.enterprised.app/agent).
2. Give the token a name, such as **My laptop**, and click **Create token**.
3. Copy the token. It starts with `ent_` and is shown only once.

> [!WARNING]
> A token can change and publish every store you own, and refund orders. Treat it like a password and keep it out of code you share.

## Connect Claude Code

Run this once, with your token in place of `<your token>`:

```sh
claude mcp add --transport http enterprised https://app.enterprised.app/mcp \
  --header "Authorization: Bearer <your token>"
```

Start `claude` and run `/mcp`. **enterprised** should show as connected.

## Connect other clients

The server address is `https://app.enterprised.app/mcp`. It uses Streamable HTTP and a bearer token. Clients that read an `mcpServers` file, such as Cursor, take:

```json
{
  "mcpServers": {
    "enterprised": {
      "url": "https://app.enterprised.app/mcp",
      "headers": { "Authorization": "Bearer <your token>" }
    }
  }
}
```

## Tools

The tools cover your whole store: products and stock, orders and refunds, checkout and GST settings, coupons, shipping, pages and posts, collections, members, webhooks and code, plus your projects. Store tools take the store's address (its slug), so one token covers all your stores.

Tools that can't be undone, such as refunds and deletes, refuse until the agent passes `confirm: true`, which it should do only after you agree.

See every operation in [Building with AI agents](/docs/developers/ai-agents). An agent can read the same guide through the `read_docs` tool with page `agents`.

## Things to ask

- "List my stores and tell me which theme each one uses."
- "In chai-co, add a product called Masala Chai, 250 g, at ₹349, then deploy."
- "Make the header sticky on mobile in my coffee store. Show me the change before you deploy."

> [!TIP]
> Prices in `store.json` are in paise: ₹349 is `34900`.

## Revoke a token

Open [app.enterprised.app/agent](https://app.enterprised.app/agent) and delete the token. It stops working immediately. Your payment and shipping keys are never reachable through MCP: they are stored encrypted in your store's settings, not in its files.

## Prefer the browser?

Every store also has an **Assistant** page in its admin, where you can chat with Claude or Codex. See [Assistant: Claude and Codex](/docs/developers/claude-in-your-admin).
