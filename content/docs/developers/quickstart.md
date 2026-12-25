---
title: "Quickstart: your first test order"
description: From zero to a test order through the API in about ten minutes, using a sandbox store with sample data.
group: Developers
order: 12
lastReviewed: 2026-12-25
tags: [developers, api, sandbox]
---

This takes you from nothing to a placed test order using only HTTP calls. You work in a **sandbox**: a normal store filled with sample products where only cash on delivery works, so no real money moves.

## 1. Make a store and a secret key

Create a store in the dashboard (or with the `create_store` MCP tool), then make a **full-access** secret key in its **Settings** and keep it private. It starts with `sk_`. See [Authentication and scopes](/docs/developers/authentication-and-scopes).

```sh
export APP=https://app.enterprised.app SLUG=my-store SK=sk_...
```

## 2. Turn it into a sandbox

```sh
curl -X POST $APP/api/v1/stores/$SLUG/admin/sandbox/reset -H "authorization: Bearer $SK"
```

The store now has three sample products (`tee`, `mug`, `cap`), cash on delivery switched on, and a flat delivery charge. The same call is the MCP tool `reset_sandbox`. Calling it again wipes the store's orders, customers, carts and stock and restores the sample data. It is refused on a store that already has orders and is not a sandbox, so it cannot damage a real shop.

A sandbox is deleted **7 days** after its last reset.

## 3. Make a publishable key

```sh
curl -X POST $APP/api/v1/stores/$SLUG/admin/storefront-keys -H "authorization: Bearer $SK" \
  -H "content-type: application/json" -d '{"name":"Quickstart","origins":["http://localhost:3000"]}'
```

The answer holds `key` (`pk_…`). It is shown once. Origins are the browser addresses allowed to use it; leave `origins` out for a key that only your server uses. See [Storefront API](/docs/developers/storefront-api).

## 4. Fill a cart and check out

```sh
export PK=pk_...
curl -X POST $APP/api/v1/stores/$SLUG/carts -H "authorization: Bearer $PK" -H "content-type: application/json" \
  -d '{"items":[{"id":"tee","qty":2}]}'
# note the "id" (cart_…); prices are in minor units: 49900 is ₹499.00
curl -X POST $APP/api/v1/stores/$SLUG/carts/cart_.../checkout -H "authorization: Bearer $PK" -H "content-type: application/json" \
  -d '{"method":"cod","customer":{"name":"Asha Rao","email":"asha@example.com","dial":"+91","phone":"9876543210","address":"12 MG Road","city":"Bengaluru","state":"Karnataka","pincode":"560038"}}'
```

## Check that it worked

The answer has `"provider": "cod"` and an `order` with a `number`. List it with `list_orders` (REST `GET /admin/orders`) using your secret key.

## Next

- The same steps in JavaScript: [JavaScript SDK](/docs/developers/javascript-sdk).
- Let an agent do it: [MCP server](/docs/developers/mcp-server) and [Building with AI agents](/docs/developers/ai-agents).
- Every endpoint: [API reference](/docs/developers/api-reference).

## Not available yet

- A one-click sandbox button in the dashboard (today you use the call above).
- Test payment keys for Razorpay, Cashfree or Stripe in the sandbox: it takes cash on delivery only.
- Swift and Kotlin quickstarts.
