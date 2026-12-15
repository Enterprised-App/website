---
title: API overview
description: Two ways to manage a store from code: MCP for AI agents and REST for everything else.
group: Developers
order: 2
lastReviewed: 2026-12-15
tags: [developers]
---

## Choose a door

- **MCP** for AI agents: `https://app.enterprised.app/mcp`. One token covers all your stores. See [MCP server](/docs/developers/mcp-server).
- **REST** for apps and scripts: `https://app.enterprised.app/api/v1/stores/{slug}`. Public endpoints (products, cart, checkout) need no key; owner endpoints under `/admin` need a [secret key](/docs/developers/authentication-and-scopes).

Both do the same owner operations under the same names: `create_product`, `refund_order`, `set_stock` and the rest.

## First call

```sh
curl -H "Authorization: Bearer sk_your_key" \
  "https://app.enterprised.app/api/v1/stores/your-store/admin/orders?status=paid"
```

## Machine-readable

- [OpenAPI 3.1](https://app.enterprised.app/api/v1/openapi.json)
- [Agent guide](https://app.enterprised.app/api/v1/agent-guide.md)

## Related

- [API reference](/docs/developers/api-reference)
- [Building with AI agents](/docs/developers/ai-agents)
- [Errors](/docs/developers/errors)
