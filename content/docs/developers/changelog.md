---
title: Changelog
description: What changed in the API, MCP tools and developer features, newest first, and how changes are handled.
group: Developers
order: 6
lastReviewed: 2026-12-25
tags: [developers]
---

## How changes are made

The API is version 1 (`/api/v1`). We aim to change it by adding things (new fields, routes and tools), and to announce anything removed here before it goes. The `Deprecation` and `Sunset` response headers are **coming soon**: they are not sent yet, so read this page.

## 25 Dec 2026

- **Storefront API.** Publishable keys (`pk_…`) with allowed origins and rate limits, and carts kept on the server: `POST /carts`, `PATCH /carts/{id}/lines`, `POST /carts/{id}/checkout`. New owner operations `create_storefront_key`, `list_storefront_keys` and `revoke_storefront_key`. See [Storefront API](/docs/developers/storefront-api).
- **JavaScript SDK**, `@enterprised/storefront`, not yet on npm. See [JavaScript SDK](/docs/developers/javascript-sdk).
- **Sandbox.** `reset_sandbox` turns a store you made into a sandbox with sample data and cash on delivery only, deleted after 7 days. See [Quickstart](/docs/developers/quickstart).

## 15 Dec 2026

- The owner API and MCP tools cover the whole store. See [Building with AI agents](/docs/developers/ai-agents) and [API reference](/docs/developers/api-reference).
