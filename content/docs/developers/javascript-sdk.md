---
title: JavaScript SDK
description: The official fetch-based client for the Storefront API: typed, no dependencies, for browsers, Workers and Node.
group: Developers
order: 14
lastReviewed: 2026-12-25
tags: [developers, sdk, headless]
---

`@enterprised/storefront` is a small client for the [Storefront API](/docs/developers/storefront-api). It has no dependencies, ships its own TypeScript types, and runs anywhere `fetch` does: browsers, Cloudflare Workers, Node 18 and later.

It is **not on npm yet**. Today you copy `packages/sdk` from the app's repository into your project.

```js
import { createStorefront } from "@enterprised/storefront";

const shop = createStorefront({ url: "https://app.enterprised.app", store: "my-store", key: "pk_…" });

const products = await shop.products.list();
let cart = await shop.carts.create({ items: [{ id: "tee", qty: 2 }] });
cart = await shop.carts.setLines(cart.id, [{ id: "mug", qty: 1 }]);   // qty 0 removes a line
cart = await shop.carts.setCoupon(cart.id, "WELCOME10");
const { order } = await shop.carts.checkout(cart.id, { method: "cod", customer: { /* name, email, dial, phone, address, city, state, pincode */ } });
```

## What it gives you

- `info()`, `products.list/get/availability`, `quote()` to price lines without a cart, and `carts.create/get/setLines/setCoupon/checkout`.
- Errors are `StorefrontError` with `status`, `message` and `field`.
- Reads, line changes and checkout retry on 429 and 5xx with a short wait. Checkout makes an idempotency key for you, so a retry never orders twice; pass your own to keep it across page loads. Creating a cart is not retried.
- The client refuses a secret key (`sk_…`): it must never be in a browser.

## A starter

`examples/storefront/index.html` in the app repository is a complete page with no framework and no build: list products, add to cart, buy with cash on delivery. Set your store's slug and key in it, and put the address you serve it from in the key's origins.

## Not available yet

Types generated from the OpenAPI spec, categories, search, accounts and bookings, and starters for Next.js, Astro and SvelteKit.
