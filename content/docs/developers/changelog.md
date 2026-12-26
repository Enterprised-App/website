---
title: Changelog
description: What changed in the API, MCP tools and developer features, newest first, and how changes are handled.
group: Developers
order: 6
lastReviewed: 2026-12-26
tags: [developers]
---

## How changes are made

The API is version 1 (`/api/v1`). We aim to change it by adding things (new fields, routes and tools), and to announce anything removed here before it goes. The `Deprecation` and `Sunset` response headers are **coming soon**: they are not sent yet, so read this page.

## 26 Dec 2026

- **Servers.** You can ask for an always-on virtual machine for your backend (lightweight, general purpose, compute, memory or graphics sizes) or a bare metal server on demand. Prices are on the Pricing page and in [Always-on servers](/docs/developers/always-on-servers). Available on request.
- **MCP.** New `get_context` tool: who the token is, what it reaches, plan and usage, and the next steps worth taking. Tool results carry `_meta` with the effect (read, write or can't be undone) and follow-up tools. Refusals now say which access was needed. See [MCP server](/docs/developers/mcp-server).
- **Projects.** Built-in sign-in by email code for the people who use a project's app, a Users page for the owner, and MCP tools `list_project_users`, `disable_project_user` and `delete_project_user`. See [Sign-in for your apps](/docs/developers/sign-in-for-your-apps).
- **Project integrations.** Connect Claude, Codex, Gemini, Sarvam or Stripe to a project, and call them from functions without holding the key. Four new MCP tools. See [Connect services to a project](/docs/developers/connect-services-to-a-project).
- **CLI login.** The device login can now give the CLI an account token (`POST /oauth/device` with `kind: "account"`), and `GET /api/whoami` says who a token belongs to. The `enterprised login` command comes with the next `enterprised-sdk` release. See [Build apps with the CLI](/docs/developers/build-apps-with-the-cli).

## 25 Dec 2026

- **Storefront API.** Publishable keys (`pk_…`) with allowed origins and rate limits, and carts kept on the server: `POST /carts`, `PATCH /carts/{id}/lines`, `POST /carts/{id}/checkout`. New owner operations `create_storefront_key`, `list_storefront_keys` and `revoke_storefront_key`. See [Storefront API](/docs/developers/storefront-api).
- **JavaScript SDK**, `@enterprised/storefront`, not yet on npm. See [JavaScript SDK](/docs/developers/javascript-sdk).
- **Sandbox.** `reset_sandbox` turns a store you made into a sandbox with sample data and cash on delivery only, deleted after 7 days. See [Quickstart](/docs/developers/quickstart).

## 15 Dec 2026

- The owner API and MCP tools cover the whole store. See [Building with AI agents](/docs/developers/ai-agents) and [API reference](/docs/developers/api-reference).
