---
title: Let shoppers' AI assistants shop at your store
description: Every store has a public MCP server at /mcp so a shopper's AI assistant can search products, quote a cart, check delivery, get a checkout link, look up an order and ask for a return. What it can and can't do, and how to turn tools off.
group: Developers
order: 0.8
lastReviewed: 2026-12-18
tags: [developers, mcp, ai]
---

Every store has a public Model Context Protocol (MCP) server for shoppers' assistants, such as Claude or ChatGPT. It is at your store's address followed by `/mcp`, for example `https://your-store.example/mcp`. It is separate from the [owner's MCP server](/docs/developers/mcp-server), which manages your store and needs a token. The shopper's one needs none.

## What an assistant can do

| Tool | What it does |
| --- | --- |
| `store_info` | Your name, tagline, currency, website, return window and whether you offer cash on delivery |
| `search_products` | Search and filter products by words, price, in stock and sort order |
| `get_product` | One product, with its choices and whether each is `in_stock`, `low_stock` or `out_of_stock` |
| `check_delivery` | Whether you deliver to a pincode, the delivery fee and whether cash on delivery is offered there |
| `quote_cart` | A full price for a cart: discount, delivery, cash on delivery fee, GST and total. It creates nothing |
| `checkout_link` | A link to your checkout with the cart filled in. The shopper adds their address and pays there |
| `order_status` | Status, items, invoice link and return requests for one order. Needs the order number and the buyer's email |
| `start_return` | Asks to return items of a paid order. It creates a request for you to approve. It refunds nothing |
| `confirm_cod_order` | Confirms a cash on delivery order, with the code from the confirmation email |
| `my_orders` | A signed-in member's recent orders, with the member token the shopper gives the assistant |

## What it can't do

- It can't take money or create an order. To buy, the shopper opens the checkout link and pays on your own page. An assistant is told never to ask for card details.
- It never sees stock counts. It only learns whether something is in stock, low or out. "Low" is the level you set for that item.
- It never sees your costs, notes or anything else in your store's files. Answers are built from named fields only.
- It can't refund or approve anything. That is yours to do.

## Safety

- Order lookups need the order number and the buyer's email. Confirming a cash on delivery order also needs the code from the emailed link, because anyone can guess an order number and an email.
- Lookups are rate limited by address and by order, so email addresses can't be guessed. Return requests and delivery checks are limited too, and an assistant that goes over gets a "too many tries" answer.
- A return request waits for you in **Returns**, as any other.

## Turn it off, or turn tools off

1. In your store admin, open **SEO**.
2. Untick **Customer MCP server** to turn the whole server off. The address then answers that it is turned off, and your `llms.txt` stops listing it.
3. Or leave it on and, under **What assistants can do**, untick the tools you don't want, for example returns.
4. Click **Save**.

**Settings** shows the address to copy, under **Customer MCP**, but the switches are on the **SEO** page.

## Related

- [Owner's MCP server](/docs/developers/mcp-server)
- [Authentication and scopes](/docs/developers/authentication-and-scopes)
- [Rate limits](/docs/developers/rate-limits)
