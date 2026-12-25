---
title: Storefront API and publishable keys
description: Build your own storefront or app on a store's catalogue, with server-held carts and checkout, using a read-only publishable key.
group: Developers
order: 13
lastReviewed: 2026-12-25
tags: [developers, api, headless]
---

The Storefront API lets a website or app you build yourself (Next.js, Astro, a mobile app, anything) sell from an Enterprised store. The catalogue, prices, discounts, delivery charges, GST and stock all come from the store; your code never works out a price.

## Publishable keys

A publishable key starts with `pk_`. Unlike a secret key (`sk_`), it is safe to put in a browser, because it can only do three things: read the catalogue, keep a cart on the server, and start checkout. It is refused on every owner route, and a secret key is refused on the cart routes.

| Operation (MCP and REST) | What it does |
| --- | --- |
| `create_storefront_key` · `POST /admin/storefront-keys` | Makes a key. `name`, `origins`. The key is shown once. |
| `list_storefront_keys` · `GET /admin/storefront-keys` | Keys with their origins and last use. Never the key itself. |
| `revoke_storefront_key` · `DELETE /admin/storefront-keys/{id}` | Stops the key at once and removes the carts made with it. |

Send the key as `Authorization: Bearer pk_…` or `x-publishable-key: pk_…`.

**Origins.** `origins` is a list like `["https://shop.example.com"]`: exact match, scheme and host, no path and no wildcard. A browser request whose `Origin` is not in the list gets 403. A key with no origins works only for requests without an `Origin` header, which means your own server. Origins decide who may use the key from a browser; they are not a replacement for keeping the key out of places you do not control.

**Limits.** Each key allows 600 requests a minute, and 120 a minute from one address. Past that the answer is 429; wait and retry.

## Carts

A cart lives on the server and is found by its id (`cart_…`). It belongs to the key that made it, and expires 30 days after its last change.

| Call | Does |
| --- | --- |
| `POST /api/v1/stores/{slug}/carts` | Start a cart: `{ items?: [{ id, qty }], coupon? }`. |
| `GET /carts/{id}` | The cart, priced now: `lines`, `subtotal`, `discount`, `shipping`, `tax`, `total`. |
| `PATCH /carts/{id}/lines` | Set quantities: `{ items: [{ id, qty }] }`, `qty: 0` removes a line. `{ coupon }` applies a code, `null` clears it. |
| `POST /carts/{id}/checkout` | Place the order: `{ customer, method?: "cod", returnUrl?, shippingRate?, idempotencyKey? }`. |

Checkout takes its lines and coupon from the cart, so a browser cannot change what is bought or what it costs. Send an `idempotencyKey` (8 to 100 characters): asking twice with the same one places the order once. For online payment the answer holds what the payment provider's checkout needs, as in `POST /checkout`; a cash on delivery order is placed straight away and its cart is emptied.

Money is an integer in minor units: ₹499 is `49900`.

## Reading the catalogue

These need no key: `GET /products`, `GET /products/{id}`, `GET /products/{id}/availability`, and `POST /cart` to price lines without keeping a cart. They are listed in the [API reference](/docs/developers/api-reference).

## Not available yet

Categories and search endpoints, customer accounts, bookings, per-key usage in the dashboard, and cache revalidation webhooks for static sites. Use `products` and the `product.updated` [webhook](/docs/developers/webhooks) in the meantime.
