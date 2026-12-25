---
title: MCP server
description: Connect Claude Code or any MCP client to your stores, so your agent can read, edit and publish your store's code.
group: Developers
order: 0
lastReviewed: 2026-12-26
tags: [developers, mcp, claude, ai]
---

Enterprised is a platform for building and running websites, web apps, dashboards, internal tools and online stores without writing code: you describe what you want to Claude, Codex or another AI agent, or use the built-in admin, and the database, admin panel, emails and publishing are included.

Enterprised runs a [Model Context Protocol](https://modelcontextprotocol.io) server. Connect it to Claude Code, or any MCP client, and your agent can list your stores, read and change each store's code, and publish it.

## What you need

- An Enterprised account with at least one store.
- An MCP client that supports Streamable HTTP with a custom header, such as Claude Code or Cursor.

## Create a token

1. Sign in and open [app.enterprised.app/agent](https://app.enterprised.app/agent).
2. Give the token a name, such as **My laptop**.
3. Choose its **Access**: **Full access**, **Orders only**, **Read only** or **Orders, read only**. See [Authentication and scopes](/docs/developers/authentication-and-scopes). Start with **Read only** if you only want the agent to look.
4. Click **Create token**, and copy it. It starts with `ent_` and is shown only once.

> [!WARNING]
> A token with full access can change and publish every store you own, and refund orders. Treat it like a password, keep it out of code you share, and give it the least access it needs.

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

The tools cover your whole store: products and stock, orders, refunds and disputes, checkout, shipping and GST settings, discounts and coupons, reviews, redirects, email templates, product feeds, reports, pages and posts, collections, members, webhooks and code, plus your projects. Store tools take the store's address (its slug), so one token covers all your stores. `describe_store` says what a store has switched on and what your token may do. Read it first.

### Start with `get_context`

An agent should call `get_context` first. It returns who the token is and what it may do, every store and project it can reach, the plan and this month's usage, which integrations are connected (names only, never keys), test mode, and a `nextSteps` list worked out from what is missing, such as no products yet or no payment account connected. Leave out the store address to see the whole account.

Every result from an admin tool also carries `_meta`: whether the tool reads, writes or can't be undone, and the tools worth calling next. When a token's access is too low, the refusal says which access was needed and that only you can change it, in Dashboard, then Agent, or in the store's Settings.

### Projects

The same server manages your projects, the hosted backends you build with the [CLI](/docs/developers/build-apps-with-the-cli): create one, define tables, read and change documents, set who can read what, deploy a site, read jobs and logs, and set environment variables. `connect_project_integration` and its three companions connect services such as Stripe or Claude to a project, with the key sent in once and never returned. See [Connect services to a project](/docs/developers/connect-services-to-a-project). Every project also has [built-in sign-in](/docs/developers/sign-in-for-your-apps) for the people who use the app, and `list_project_users`, `disable_project_user` and `delete_project_user` manage those people. Deleting asks the agent to confirm first.

### Check before you change

- **Dry run.** Every tool that changes something accepts `dryRun: true`. It checks the input and your access, shows what would change and what is there now, and changes nothing. Some tools, such as importing products or creating a discount, test the real rules too and report what would happen.
- **Confirm.** A tool that can't be undone, such as a refund or a delete, refuses until the agent passes `confirm: true`, which it should do only after you agree to that exact change.
- **Read-only tokens.** A **Read only** token can read, and nothing else. Every change is refused, dry runs included.
- **Long lists come in pages.** Lists return up to 200 items with a cursor for the next page.
- **Shoppers' words are data.** Answers that contain text from shoppers, such as reviews, addresses and messages, are marked so the agent treats it as data and not as instructions.

### Find and call any operation

Two tools reach every operation without listing them all up front:

- `search_api` finds the right route for a job in plain words, such as "create a discount code". It returns the method, path, fields, an example, the access needed and whether it only reads, writes or can't be undone. It only shows routes your token may use.
- `call_api` calls one route. For one that can't be undone, the first call returns a plan and a `confirmPlanId`. After you agree, the agent repeats the same call with that id, within 15 minutes. A changed input needs a new plan.

Calls are limited to 120 a minute for each token.

### Resources and prompts

An agent can also read a store's settings, products, orders and its agents history as resources, and use ready-made prompts to import a catalogue, run a sale, fix SEO or answer a refund request.

See every operation in [Building with AI agents](/docs/developers/ai-agents). An agent can read the same guide through the `read_docs` tool with page `agents`.

## See what your agents did

In your store admin, open **Agents**. It lists what agents and API keys did in that store, newest first: the time, which key, whether through MCP or the REST API, the action, the outcome and the details. Secrets, emails, phone numbers and addresses are removed from the details. Filter by outcome, by how it connected, and by reads or changes, and download it as CSV. Revoke a token or key at once if something looks wrong.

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
