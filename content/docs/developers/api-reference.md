---
title: API reference
description: All 282 endpoints: the owner API, the public storefront API and the platform.
group: Developers
order: 3
lastReviewed: 2026-12-25
tags: [developers, api, ai]
---

All 282 endpoints, at `https://app.enterprised.app`. The same list as [OpenAPI](https://app.enterprised.app/api/v1/openapi.json). Money is in paise unless a field says rupees.

Owner operations need `Authorization: Bearer sk_…`. See [authentication](/docs/developers/authentication-and-scopes).

## Headless

### create_storefront_key

`POST /api/v1/stores/{slug}/admin/storefront-keys` · full access key

Make a publishable key (pk_…) for a custom storefront or app. It can read the catalogue and use server-held carts and start checkout (/api/v1/stores/{slug}/carts…), nothing else: it never works on admin routes. The key is returned once. origins are the browser origins allowed to use it (https://shop.example.com); leave empty for server-side use only.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string): A label, e.g. Next.js site
  - `origins` (array): Allowed browser origins, exact match, no wildcards

### list_storefront_keys

`GET /api/v1/stores/{slug}/admin/storefront-keys` · full access key

Publishable keys of this store with their origins and when each was last used. The key itself is never shown again.

  - `slug` (string, in the path, required)

### revoke_storefront_key

`DELETE /api/v1/stores/{slug}/admin/storefront-keys/{id}` · full access key · can't be undone

Revoke a publishable key at once; the carts made with it go with it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): From list_storefront_keys

### reset_sandbox

`POST /api/v1/stores/{slug}/admin/sandbox/reset` · full access key · can't be undone

Developer sandbox: make this store a sandbox with sample products and cash on delivery only, or put an existing sandbox back to that, and start its 7 days again. It deletes the store's orders, customers, carts and stock, and the sandbox store is deleted when it expires. Refused for a store that has orders and is not already a sandbox. Make the store first with create_store.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)

## Store

### get_store

`GET /api/v1/stores/{slug}/admin` · full access key

The store's settings: name, address, theme, currency, contact and storefront content.

  - `slug` (string, in the path, required)

### update_store

`PATCH /api/v1/stores/{slug}/admin` · full access key

Change storefront details. Send only what changes. Live after deploy.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string)
  - `tagline` (string)
  - `intro` (string)
  - `heroImage` (string): https:// URL
  - `currencies` (array): Extra currencies shoppers can pay in: USD, EUR, GBP
  - `cart` (`drawer` or `page`)
  - `contact` (object): { email, phone, whatsapp, address, instagram }
  - `highlights` (array): [{ title, text }]
  - `faqs` (array): [{ q, a }]
  - `seo` (object): { title, description, image, robots, mcp, mcpOff }: search engine and AI settings. mcp: false turns off the shoppers' MCP server; mcpOff: [tool names] turns off single tools. Send all you want to keep.

### list_themes

`GET /api/v1/stores/{slug}/admin/themes` · full access key

Themes the store can use.

  - `slug` (string, in the path, required)

### set_theme

`PUT /api/v1/stores/{slug}/admin/theme` · full access key · can't be undone

Switch the look. Products and settings stay. Live after deploy.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `theme` (string, required): id from list_themes

### deploy

`POST /api/v1/stores/{slug}/admin/deploy` · full access key

Publish the store's current files as a release. It must pass its checks (store.json, build, a private preview, page tests, size) before it goes live, and the live store is untouched if any fails. Returns every step with its result; failedStep says which check failed. dryRun runs only the first two checks. If done is false, call get_release until it is.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `message` (string): A note for the release list
  - `dryRun` (boolean): Run the schema and build checks only; nothing is uploaded

### list_releases

`GET /api/v1/stores/{slug}/admin/releases` · full access key

Past publishes, newest first, with status (queued, validating, previewing, ready, promoting, live, failed, superseded, rolled_back), who started them and each step's result.

  - `slug` (string, in the path, required)
  - `cursor` (string, query): nextCursor from the last page
  - `limit` (number, query): Up to 100. Default 20.

### get_release

`GET /api/v1/stores/{slug}/admin/releases/{id}` · full access key

One release: its status and every step's result. Poll this after deploy while done is false.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### rollback_release

`POST /api/v1/stores/{slug}/admin/releases/rollback` · full access key · can't be undone

Put an earlier release live again, from its stored build (no rebuild). Leave id out for the release before the current one. Only the website goes back: orders, customers, members and stock are never changed, and products and content stay as they are now.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string): Release id from list_releases. Only releases that went live and stayed healthy.

### get_plan

`GET /api/v1/stores/{slug}/admin/plan` · full access key

The store's subscription plan.

  - `slug` (string, in the path, required)

### list_integrations

`GET /api/v1/stores/{slug}/admin/integrations` · full access key

Connected services. Keys are never returned; the owner connects services in the dashboard.

  - `slug` (string, in the path, required)

### get_sales

`GET /api/v1/stores/{slug}/admin/sales` · full access key

Paid orders, revenue after refunds (paise), customers, a daily revenue series, and prepaid and cash on delivery apart (with what is still to be collected).

  - `slug` (string, in the path, required)
  - `period` (`7` or `30` or `90`, query): Days. Default 30.

### get_usage

`GET /api/v1/stores/{slug}/admin/usage` · full access key

This month's use against the plan's allowance: requests that reached the store, AI chat tokens and emails sent (used), and what the plan includes (included). Requests lag by up to a minute.

  - `slug` (string, in the path, required)

### get_balance

`GET /api/v1/stores/{slug}/admin/balance` · full access key

The owner's account balance in US$ cents (balanceCents) and its last 20 entries. The balance pays for usage beyond the plan's allowance. Only the owner adds to it, in the dashboard.

  - `slug` (string, in the path, required)

## Reports

### compare_periods

`GET /api/v1/stores/{slug}/admin/reports/compare` · full access key

Orders, money paid, refunds, net sales and average order of one period beside another, per currency, with the percent change. Answers 'how did last week go?'. Minor units.

  - `slug` (string, in the path, required)
  - `from` (string, query): YYYY-MM-DD, Indian time. Default 29 days before to.
  - `to` (string, query): YYYY-MM-DD, last day. Default today.
  - `compareFrom` (string, query): Default: the same number of days just before from
  - `compareTo` (string, query)

### get_report

`GET /api/v1/stores/{slug}/admin/reports/{name}` · full access key

A report as columns, rows, totals and notes: sales (group by day, week or month; day gives sparkline data), products, customers (cohorts and repeat rate), channels, markets, payments, discounts, returns, funnel, stock (now) and gst. Money in minor units, currencies never added together. Read the notes before quoting a figure.

  - `slug` (string, in the path, required)
  - `name` (`sales` or `products` or `customers` or `channels` or `markets` or `payments` or `discounts` or `returns` or `funnel` or `stock` or `gst`, in the path, required)
  - `from` (string, query): YYYY-MM-DD, Indian time. Default 29 days before to.
  - `to` (string, query): YYYY-MM-DD, last day. Default today.
  - `group` (`day` or `week` or `month`, query): Sales only. Default day.
  - `format` (`json` or `csv`, query): csv returns { csv } with money in major units

## Products

### list_products

`GET /api/v1/stores/{slug}/admin/products` · full access key

Every product with its price in paise.

  - `slug` (string, in the path, required)

### create_product

`POST /api/v1/stores/{slug}/admin/products` · full access key

Add a product. Returns it with its new id. Live after deploy.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required)
  - `price` (number, required): Paise: ₹499 is 49900
  - `description` (string)
  - `image` (string): https:// URL
  - `inStock` (boolean)
  - `choiceLabel` (string): e.g. Size
  - `choiceValues` (array): Picks that don't change the price, e.g. ["S","M"]
  - `seoTitle` (string)
  - `seoDescription` (string)
  - `hsn` (string): 4 to 8 digits
  - `gst` (number): GST percentage, if not the store's usual one
  - `weight` (number): Grams, used by weight shipping rates
  - `shipsSeparately` (boolean): Each unit goes as its own parcel and is charged shipping on its own

### get_product

`GET /api/v1/stores/{slug}/admin/products/{id}` · full access key

One product.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### update_product

`PATCH /api/v1/stores/{slug}/admin/products/{id}` · full access key

Change some fields of a product. Live after deploy.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `name` (string)
  - `price` (number): Paise: ₹499 is 49900
  - `description` (string)
  - `image` (string): https:// URL
  - `inStock` (boolean)
  - `choiceLabel` (string): e.g. Size
  - `choiceValues` (array): Picks that don't change the price, e.g. ["S","M"]
  - `seoTitle` (string)
  - `seoDescription` (string)
  - `hsn` (string): 4 to 8 digits
  - `gst` (number): GST percentage, if not the store's usual one
  - `weight` (number): Grams, used by weight shipping rates
  - `shipsSeparately` (boolean): Each unit goes as its own parcel and is charged shipping on its own

### delete_product

`DELETE /api/v1/stores/{slug}/admin/products/{id}` · full access key · can't be undone

Remove a product and its stock counts. Live after deploy.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### import_products

`POST /api/v1/stores/{slug}/admin/products/import` · full access key

Add many products from an export file: Shopify or WooCommerce CSV, products.json, a WordPress XML export, or any spreadsheet with a name and a price column. Pass the file's text. Names already in the store are skipped. Returns how many were added and what was skipped, and why. Live after deploy.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `content` (string, required): The whole file, as text

### list_stock

`GET /api/v1/stores/{slug}/admin/stock` · orders or full access key

Stock counts by product id or "id::choice". Untracked products aren't listed.

  - `slug` (string, in the path, required)

### set_stock

`POST /api/v1/stores/{slug}/admin/stock` · orders or full access key

Set how many are in stock, and optionally the level that triggers an inventory.low webhook. qty null or left out stops counting.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `item` (string, required): Product id, or "id::choice"
  - `qty` (number or null)
  - `lowAt` (number): Warn when the count falls to this. 0 warns only at sold out.

### adjust_stock

`POST /api/v1/stores/{slug}/admin/stock/adjust` · orders or full access key

Add or take off some stock, e.g. delta 20 when a delivery arrives or -1 for a damaged item. Safe to run at the same time as sales. The item must already be counted.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `item` (string, required): Product id, or "id::choice"
  - `delta` (number, required): Whole number, negative to take off

### list_stock_moves

`GET /api/v1/stores/{slug}/admin/stock/moves` · orders or full access key

Every change to stock, newest first: sale, release (an unpaid or cancelled order gave it back), adjust, import. They add up to the count.

  - `slug` (string, in the path, required)
  - `item` (string, query): Only this product id or "id::choice"
  - `limit` (number, query): Default 50, at most 200

## Sales channels

### list_channels

`GET /api/v1/stores/{slug}/admin/channels` · full access key

Google, Meta (Facebook and Instagram), WhatsApp and marketplace feeds: which are connected and their settings.

  - `slug` (string, in the path, required)

### update_channel

`PATCH /api/v1/stores/{slug}/admin/channels/{kind}` · full access key

Set the brand and Google product category a channel's feed uses for products without their own. Empty text clears one.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `kind` (`google` or `meta` or `whatsapp` or `marketplace`, in the path, required): Sales channel
  - `brand` (string)
  - `googleProductCategory` (string): Google taxonomy id or full path

### connect_channel

`POST /api/v1/stores/{slug}/admin/channels/{kind}/feed` · full access key · can't be undone

Make a channel's secret feed address, to add in Merchant Center, Commerce Manager or a marketplace. Returned once. An older address of the channel stops working.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `kind` (`google` or `meta` or `whatsapp` or `marketplace`, in the path, required): Sales channel

### revoke_channel_feed

`DELETE /api/v1/stores/{slug}/admin/channels/{kind}/feed` · full access key · can't be undone

Stop a channel's feed address at once.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `kind` (`google` or `meta` or `whatsapp` or `marketplace`, in the path, required): Sales channel

### get_feed_report

`GET /api/v1/stores/{slug}/admin/channels/{kind}/report` · full access key

What a channel's feed holds now and what is wrong with it: errors (the item is left out) and warnings (missing brand, GTIN or description, price mismatches).

  - `slug` (string, in the path, required)
  - `kind` (`google` or `meta` or `whatsapp` or `marketplace`, in the path, required): Sales channel

### refresh_feed

`POST /api/v1/stores/{slug}/admin/channels/{kind}/refresh` · full access key

Build a channel's feed now and report on it. Feeds are always built fresh when fetched; the channel picks changes up at its own next fetch, which this cannot trigger.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `kind` (`google` or `meta` or `whatsapp` or `marketplace`, in the path, required): Sales channel

### list_channel_products

`GET /api/v1/stores/{slug}/admin/channels/{kind}/products` · full access key

Every product with whether the channel carries it and its overrides there.

  - `slug` (string, in the path, required)
  - `kind` (`google` or `meta` or `whatsapp` or `marketplace`, in the path, required): Sales channel

### set_channel_products

`PUT /api/v1/stores/{slug}/admin/channels/{kind}/products` · full access key

Keep products off a channel, or change what it is told about them. Applies to the feed at once. Send dryRun first to check.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `kind` (`google` or `meta` or `whatsapp` or `marketplace`, in the path, required): Sales channel
  - `products` (array, required): [{ id, included?: false, overrides?: { title?, price?, salePrice?, saleFrom?: "YYYY-MM-DD", saleTo?, brand?, gtin?, mpn?, googleProductCategory? } | null }]. Prices in paise. overrides replaces all of a product's overrides.
  - `dryRun` (boolean)

## Orders

### list_orders

`GET /api/v1/stores/{slug}/admin/orders` · orders or full access key

Orders, newest first, with paymentStatus (pending, paid, due_on_delivery, partially_refunded, refunded...), fulfilmentStatus (unfulfilled, partially_fulfilled, fulfilled) and tags. Amounts in paise. Pass next as before (REST: cursor) for the next page. updatedSince (unix seconds) returns only what changed after, to keep a copy in sync.

  - `slug` (string, in the path, required)
  - `unconfirmed` (boolean, query): Only cash on delivery orders still waiting for the buyer to confirm
  - `status` (`pending` or `cod` or `paid` or `fulfilled` or `cancelled`, query)
  - `paymentStatus` (`pending` or `voided` or `due_on_delivery` or `partially_paid` or `paid` or `partially_refunded` or `refunded`, query)
  - `fulfilmentStatus` (`unfulfilled` or `partially_fulfilled` or `fulfilled`, query)
  - `tag` (string, query)
  - `q` (string, query): Name, email, phone or order number
  - `source` (string, query): web, app, api or manual
  - `from` (string, query): YYYY-MM-DD, Indian time
  - `to` (string, query): YYYY-MM-DD, last day
  - `updatedSince` (number, query): Unix seconds
  - `before` (number, query): The next value from the last answer: only orders numbered below it. Agents on MCP use this, since cursor is the generic page cursor there.
  - `cursor` (number, query): Same as before, for REST callers
  - `limit` (number, query): Default 50, at most 100

### get_order

`GET /api/v1/stores/{slug}/admin/orders/{order}` · orders or full access key

One order with items (and how many of each shipped, were refunded and are left), buyer, address, parcels with tracking, refunds, disputes, tags, notes, the timeline of everything that happened to it, and invoice link.

  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)

### set_order_status

`PATCH /api/v1/stores/{slug}/admin/orders/{order}` · orders or full access key · can't be undone

Mark a paid order fulfilled, shipping whatever is left as one more parcel (the buyer is emailed), a cash on delivery order fulfilled once delivered and paid, or cancel one that isn't fulfilled (stock goes back). Cancelling doesn't refund.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)
  - `status` (`fulfilled` or `cancelled`, required)

### fulfil_order

`POST /api/v1/stores/{slug}/admin/orders/{order}/fulfilments` · orders or full access key

Ship some or all of an order as one parcel, with a carrier and tracking number. Leave lines out to ship everything left. The buyer is emailed (notify false stops that). The order becomes fulfilled when its last item ships; before that it is partially_fulfilled. A cash on delivery order still needs set_order_status fulfilled once delivered and paid.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)
  - `lines` (array): [{ id: "tee::M", qty: 1 }]: ids as in get_order lines; qty defaults to all that is left
  - `carrier` (string)
  - `trackingNumber` (string)
  - `notify` (boolean)

### update_fulfilment

`PATCH /api/v1/stores/{slug}/admin/orders/{order}/fulfilments/{fulfilment}` · orders or full access key

Add or fix a parcel's carrier and tracking number (a new tracking number is emailed to the buyer), or mark it delivered.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)
  - `fulfilment` (string, in the path, required): Fulfilment id, from get_order
  - `carrier` (string)
  - `trackingNumber` (string)
  - `delivered` (boolean)
  - `notify` (boolean)

### edit_order

`PATCH /api/v1/stores/{slug}/admin/orders/{order}/edit` · orders or full access key · can't be undone

Change an order before anything ships. lines: new quantities ({ id, qty }, 0 removes a line). An order paid online can only get smaller: what comes off is refunded through the gateway and put back in stock. A cash on delivery order, before its invoice exists, can change either way and its totals, tax and stock are recalculated. An order waiting for online payment can't change items. address / name change where it goes. internalNote and assignee are for your team. dryRun shows the new totals, the refund and the stock change without doing anything. Every edit is on the timeline with before and after.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)
  - `lines` (array): [{ id: "tee::M", qty: 1 }]: ids as in get_order lines
  - `address` (object): { address, landmark, city, state, pincode, country }: send only what changes
  - `name` (string)
  - `internalNote` (string or null)
  - `assignee` (string or null)
  - `dryRun` (boolean)

### add_order_note

`POST /api/v1/stores/{slug}/admin/orders/{order}/notes` · orders or full access key

Write a note on the order's timeline. Internal by default. With visible true the buyer sees it on their order page and is emailed it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)
  - `text` (string, required): Up to 2000 characters
  - `visible` (boolean)

### tag_orders

`POST /api/v1/stores/{slug}/admin/orders/tags` · orders or full access key

Add and remove tags on up to 1000 orders in one call. Run with dryRun true first to see how many orders match and change.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `orders` (array, required): Order numbers or ids, up to 1000
  - `add` (array): Tags to add: letters, digits, spaces, _ : . -
  - `remove` (array): Tags to take off
  - `dryRun` (boolean)

### confirm_order

`POST /api/v1/stores/{slug}/admin/orders/{order}/confirm` · orders or full access key

Confirm a cash on delivery order yourself, e.g. after calling the buyer. Unconfirmed ones can't be fulfilled and are cancelled in time.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)

### list_disputes

`GET /api/v1/stores/{slug}/admin/disputes` · orders or full access key

Payment disputes with their reply deadline and outcome, and a report: open, won, lost, money lost, win rate and dispute rate.

  - `slug` (string, in the path, required)

### get_dispute_evidence

`GET /api/v1/stores/{slug}/admin/disputes/{id}/evidence` · orders or full access key

What to send the bank for one dispute: order, buyer, invoice link, tracking and a timeline. Submit it from the payment gateway's Disputes page.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### refund_order

`POST /api/v1/stores/{slug}/admin/orders/{order}/refunds` · orders or full access key · can't be undone

Send money back through the gateway that took it and email the buyer. Leave amount out to refund all that's left, or give lines to refund just those items (their price after the order's discount, plus delivery if shipping is true). restock puts those items back in stock. A refund the gateway refuses is listed as failed and can be tried again.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)
  - `amount` (number): Paise
  - `reason` (string)
  - `restock` (boolean)
  - `lines` (array): [{ id: "tee::M", qty: 1 }]: ids as in get_order lines
  - `shipping` (boolean): Also refund the delivery charge, with lines

### list_return_requests

`GET /api/v1/stores/{slug}/admin/returns` · orders or full access key

Return requests from shoppers, newest first, with the order number and the items.

  - `slug` (string, in the path, required)
  - `status` (`requested` or `approved` or `rejected` or `refunding` or `refunded`, query)

### approve_return

`POST /api/v1/stores/{slug}/admin/returns/{id}/approve` · orders or full access key

Accept a return request. The buyer is emailed.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `note` (string): Shown to the buyer, e.g. where to send it

### reject_return

`POST /api/v1/stores/{slug}/admin/returns/{id}/reject` · orders or full access key

Turn a return request down. The buyer is emailed the note.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `note` (string): Why

### refund_return

`POST /api/v1/stores/{slug}/admin/returns/{id}/refund` · orders or full access key · can't be undone

Refund an approved return once the items are back: refunds those items through the gateway and puts them back in stock (restock false if they can't be resold).

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `restock` (boolean): Default true
  - `amount` (number): Paise, to refund a different amount
  - `shipping` (boolean)

### list_customers

`GET /api/v1/stores/{slug}/admin/customers` · orders or full access key

Customers with paid order count and spend (paise).

  - `slug` (string, in the path, required)

### get_packing_slip_link

`GET /api/v1/stores/{slug}/admin/orders/{order}/packing-slip` · orders or full access key

A link to the order's packing slip PDF: address, items and what to collect, no prices.

  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)

## Draft orders

### create_draft_order

`POST /api/v1/stores/{slug}/admin/draft-orders` · full access key

Build an order by hand for a buyer: items from the catalogue ({ id, qty }) and custom items ({ name, price, qty }), an optional discount and delivery charge. Nothing is sold or held until you send the payment link or mark it paid. dryRun shows the totals.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `customer` (object, required): { name, dial: "+91", phone, email, address, city, state, pincode, country?, landmark? }
  - `items` (array, required): [{ id: "tee::M", qty: 1 }, { name: "Gift wrap", price: 5000, qty: 1 }]: price in paise
  - `discount` (object): { kind: "percent"|"fixed", value, reason? }: value is a percent or paise
  - `shipping` (number): Paise. Left out: the store's delivery rules.
  - `note` (string)
  - `dryRun` (boolean)

### list_draft_orders

`GET /api/v1/stores/{slug}/admin/draft-orders` · full access key

Draft orders, newest first, with the order number once a payment link was sent.

  - `slug` (string, in the path, required)

### send_draft_payment_link

`POST /api/v1/stores/{slug}/admin/draft-orders/{id}/send-payment-link` · full access key

Turn a draft into an unpaid order (its stock is held for a while) and email the buyer a secure payment link that works for 7 days. Returns the link once; sending again replaces it. email false only returns the link, to send it yourself on WhatsApp.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `email` (boolean): Default true

### mark_draft_paid

`POST /api/v1/stores/{slug}/admin/draft-orders/{id}/mark-paid` · full access key · can't be undone

Record that you were paid outside the gateway (cash, bank transfer, UPI). The order is placed and paid; refunds on it are recorded and returned by you by hand. A payment link already sent stops working.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `method` (`cash` or `bank_transfer` or `upi` or `other`, required)
  - `reference` (string): e.g. the transfer reference

### delete_draft_order

`DELETE /api/v1/stores/{slug}/admin/draft-orders/{id}` · full access key · can't be undone

Throw away a draft that has no order yet.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

## Cart reminders

### list_abandoned_carts

`GET /api/v1/stores/{slug}/admin/abandoned-carts` · full access key

Carts with an email that were not bought, newest first, with the abandoned value, recovered orders and recovery rate. Amounts in minor units of currency.

  - `slug` (string, in the path, required)
  - `days` (number, query): Default 30

### send_recovery

`POST /api/v1/stores/{slug}/admin/abandoned-carts/{id}/send` · full access key · can't be undone

Email one cart its next reminder now. dryRun shows the message without sending (still needs confirm). Refused without consent, after an unsubscribe or an order, and past the daily limit.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `dryRun` (boolean)

### get_recovery_settings

`GET /api/v1/stores/{slug}/admin/recovery/settings` · full access key

Whether cart reminders are on, their timing, discount, quiet hours and daily limit.

  - `slug` (string, in the path, required)

### set_recovery_sequence

`PUT /api/v1/stores/{slug}/admin/recovery/settings` · full access key

Turn cart reminders on or off and set them. Send only what changes. Once on, shoppers who agreed are emailed automatically.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `enabled` (boolean)
  - `steps` (array): [{ hours: 1 }, { hours: 24, discount: true }]: 1 to 5, hours after the cart was last changed
  - `discount` (object or null): The single-use code for steps with discount: true: { kind: "percent"|"fixed", value } (percent, or paise)
  - `quietFrom` (number): Hour 0-23, Indian time
  - `quietTo` (number): Hour 0-23
  - `dailyCap` (number): Reminders per 24 hours, at most 500

## Emails

### list_email_templates

`GET /api/v1/stores/{slug}/admin/emails` · full access key

Every email the store sends shoppers, with its subject, message, variables and whether it is on, and the footer branding.

  - `slug` (string, in the path, required)

### update_email_template

`PUT /api/v1/stores/{slug}/admin/emails/{event}` · full access key · can't be undone

Edit the wording of one email, or turn it off. Plain text with {{variables}} from list_email_templates; **bold** works, HTML is shown as typed. Links and codes shoppers need are added by us. reset goes back to our wording. dryRun renders it with sample data and saves nothing.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `event` (`order_paid` or `order_confirmation` or `cod_confirm` or `order_shipped` or `order_part_shipped` or `order_delivered` or `order_cancelled` or `invoice` or `refund` or `return_approved` or `return_rejected` or `cart_reminder` or `review_request` or `referral_reward` or `signin_code` or `newsletter_confirm`, in the path, required)
  - `subject` (string)
  - `body` (string)
  - `enabled` (boolean)
  - `reset` (boolean)
  - `dryRun` (boolean)

### set_email_branding

`PUT /api/v1/stores/{slug}/admin/email-branding` · full access key

The colour, logo and postal address on every email. Send only what changes; an empty string clears it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `colour` (string): #rrggbb
  - `logo` (string): https:// image URL
  - `address` (string): Footer address

### send_test_email

`POST /api/v1/stores/{slug}/admin/emails/{event}/test` · full access key

Email one template, filled with sample data, to the store owner's own address.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `event` (`order_paid` or `order_confirmation` or `cod_confirm` or `order_shipped` or `order_part_shipped` or `order_delivered` or `order_cancelled` or `invoice` or `refund` or `return_approved` or `return_rejected` or `cart_reminder` or `review_request` or `referral_reward` or `signin_code` or `newsletter_confirm`, in the path, required)

### list_email_log

`GET /api/v1/stores/{slug}/admin/emails/log` · full access key

Emails sent to shoppers, newest first: sent, failed, bounced or suppressed. Addresses are stored as hashes. Pass next as cursor for older ones.

  - `slug` (string, in the path, required)
  - `cursor` (string, query)
  - `limit` (number, query): Default 100, at most 500

### allow_email_address

`POST /api/v1/stores/{slug}/admin/emails/allow` · full access key

Send to an address again after it bounced.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `email` (string, required)

### send_invoice_email

`POST /api/v1/stores/{slug}/admin/orders/{order}/invoice/email` · full access key · can't be undone

Email the buyer their order's invoice.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)

## Checkout and GST

### get_checkout_settings

`GET /api/v1/stores/{slug}/admin/checkout-settings` · full access key

Delivery charges, cash on delivery and GST settings. Amounts in paise.

  - `slug` (string, in the path, required)

### update_checkout_settings

`PUT /api/v1/stores/{slug}/admin/checkout-settings` · full access key · can't be undone

Set delivery, COD, GST or the invoice footer. A section you send replaces that section; null removes it. Applies to the next checkout at once.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `maxDiscountPercent` (number or null): Discounts never take more than this percent off the goods
  - `shipping` (object or null): { fee, freeOver?, states?: { "Kerala": 8000 } }, paise
  - `cod` (object or null): { enabled, fee?, min?, max?, pincodes?: ["56"], confirm?: true (buyer confirms by emailed link), confirmHours?: 24, advance?: { type: "percent"|"fixed", value } paid online first, customers?: "returning"|"members" }, paise
  - `gst` (object or null): { gstin, legalName, address, state, rate, prefix? }
  - `invoiceFooter` (string or null): Printed at the foot of every new invoice, e.g. bank details or your returns line

### list_invoices

`GET /api/v1/stores/{slug}/admin/invoices` · full access key

Invoices and credit notes (negative totals) with tax amounts, paise. For a month, or from and to.

  - `slug` (string, in the path, required)
  - `month` (string, query): YYYY-MM, Indian time. Leave out for the latest.
  - `from` (string, query): YYYY-MM-DD, Indian time
  - `to` (string, query): YYYY-MM-DD, last day

### get_invoice_link

`GET /api/v1/stores/{slug}/admin/orders/{order}/invoice` · orders or full access key

Links to one order's invoice (web page and PDF) to send the buyer. With credit, the credit note of that refund.

  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)
  - `credit` (string, query): Refund id, from get_order

### regenerate_invoice

`POST /api/v1/stores/{slug}/admin/orders/{order}/invoice/regenerate` · orders or full access key · can't be undone

Make the stored PDF again from the order as it was sold, replacing the one kept. The number and figures don't change.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)
  - `credit` (string): Refund id, for its credit note

### export_invoices

`GET /api/v1/stores/{slug}/admin/invoices/export` · full access key

A link, good for an hour, to a zip for the accountant: every invoice and credit note PDF of a month (or from and to) and a CSV register.

  - `slug` (string, in the path, required)
  - `month` (string, query): YYYY-MM, Indian time. Leave out for the latest.
  - `from` (string, query): YYYY-MM-DD
  - `to` (string, query): YYYY-MM-DD, last day

### get_gst_summary

`GET /api/v1/stores/{slug}/admin/gst-summary` · full access key

A month's GSTR-1 figures by HSN and by state for unregistered buyers. Working figures, not a portal file.

  - `slug` (string, in the path, required)
  - `month` (string, query, required): YYYY-MM, Indian time. Leave out for the latest.

## Discounts

### list_coupons

`GET /api/v1/stores/{slug}/admin/coupons` · full access key

Coupons with their rules and uses, and the referral program. Amounts in paise.

  - `slug` (string, in the path, required)

### create_coupon

`POST /api/v1/stores/{slug}/admin/coupons` · full access key

Create a coupon. Amounts here are in RUPEES. Lists are comma separated.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `code` (string, required): 3-30 letters, numbers, - or _
  - `kind` (`percent` or `fixed`, required)
  - `value` (number, required): Percent (1-100) or rupees off
  - `maxDiscount` (number): Rupees
  - `minOrder` (number): Rupees
  - `products` (string): Product ids
  - `states` (string): e.g. Karnataka, Kerala
  - `cities` (string)
  - `pincodes` (string): 6-digit pincodes or 3-digit prefixes
  - `firstOrderOnly` (boolean)
  - `usageLimit` (number)
  - `perCustomer` (number)
  - `startsAt` (string): YYYY-MM-DD
  - `endsAt` (string): YYYY-MM-DD, last day

### set_coupon_active

`PATCH /api/v1/stores/{slug}/admin/coupons/{code}` · full access key

Turn a coupon on or off.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `code` (string, in the path, required)
  - `active` (boolean, required)

### delete_coupon

`DELETE /api/v1/stores/{slug}/admin/coupons/{code}` · full access key · can't be undone

Delete a coupon.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `code` (string, in the path, required)

### set_referral_program

`PUT /api/v1/stores/{slug}/admin/referrals` · full access key

Turn the referral program on or off and set both rewards. Amounts in RUPEES.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `active` (boolean, required)
  - `friendKind` (`percent` or `fixed`, required)
  - `friendValue` (number, required)
  - `referrerKind` (`percent` or `fixed`, required)
  - `referrerValue` (number, required)
  - `minOrder` (number): Rupees

### list_discounts

`GET /api/v1/stores/{slug}/admin/discounts` · full access key

Automatic and code discounts beyond coupons, with rules and uses. Amounts in paise.

  - `slug` (string, in the path, required)

### create_discount

`POST /api/v1/stores/{slug}/admin/discounts` · full access key

Create a discount that applies by itself (automatic) or with a code: percent, fixed, bxgy (buy X get Y), tiered or free shipping. Amounts in PAISE. Send dryRun first to see its effect on 5 sample carts without saving.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required): Buyers see it, e.g. Buy 2 get 1 free
  - `kind` (`percent` or `fixed` or `bxgy` or `tiered` or `shipping`, required)
  - `method` (`automatic` or `code`, required)
  - `code` (string): For method code
  - `rules` (object, required): percent: { value: 10, maxDiscount? }. fixed: { value: 10000 }. bxgy: { buy: { qty: 2, items? }, get: { qty: 1, items? }, value: percent off, 100 is free }. tiered: { by: "qty"|"amount", tiers: [{ min: 3, percent: 10 } or { min, amount }] }. shipping: {}. All but tiered also take minSubtotal; percent, fixed and shipping minQty; all but bxgy items: product ids or "id::choice".
  - `stack` (boolean): Combines with other stackable discounts. Otherwise used alone.
  - `priority` (number): 0 to 1000; lower applies first
  - `startsAt` (string): YYYY-MM-DD
  - `endsAt` (string): YYYY-MM-DD, last day
  - `usageLimit` (number)
  - `perCustomer` (number): Matched by the order's email
  - `dryRun` (boolean)

### disable_discount

`POST /api/v1/stores/{slug}/admin/discounts/{id}/disable` · full access key

Turn a discount off. Send active: true to turn it back on.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `active` (boolean)

## Shipping

### list_shipping_zones

`GET /api/v1/stores/{slug}/admin/shipping/zones` · full access key

Shipping zones in the order they are matched, each with its rates. Amounts in paise, weights in grams. With no active rate anywhere, checkout charges by get_checkout_settings' shipping instead.

  - `slug` (string, in the path, required)

### create_shipping_zone

`POST /api/v1/stores/{slug}/admin/shipping/zones` · full access key · can't be undone

Add a zone. An address belongs to the first zone, by position, that matches all the lists it has; empty lists match everything (a zone with only states or pincodes is in India). Once any rate is active, addresses in no zone, or in a zone with no active rate, cannot order.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required)
  - `countries` (array): Country names, e.g. ["India"]
  - `states` (array): Indian states, e.g. ["Kerala"]
  - `pincodes` (array): Pincodes, first digits or ranges: ["560001", "56", "600001-600099"]
  - `position` (number): Lower is matched first. Default: last

### update_shipping_zone

`PATCH /api/v1/stores/{slug}/admin/shipping/zones/{zone}` · full access key · can't be undone

Edit a zone. Applies to the next checkout at once.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `zone` (string, in the path, required): Id from the matching list call
  - `name` (string)
  - `countries` (array): Country names, e.g. ["India"]
  - `states` (array): Indian states, e.g. ["Kerala"]
  - `pincodes` (array): Pincodes, first digits or ranges: ["560001", "56", "600001-600099"]
  - `position` (number): Lower is matched first. Default: last

### delete_shipping_zone

`DELETE /api/v1/stores/{slug}/admin/shipping/zones/{zone}` · full access key · can't be undone

Delete a zone and its rates.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `zone` (string, in the path, required): Id from the matching list call

### create_shipping_rate

`POST /api/v1/stores/{slug}/admin/shipping/zones/{zone}/rates` · full access key · can't be undone

Add a delivery option to a zone. Applies to the next checkout at once; dryRun true checks it without saving. Amounts in paise.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `zone` (string, in the path, required): Id from the matching list call
  - `name` (string, required): Shoppers see it, e.g. Standard
  - `kind` (`flat` or `item` or `weight` or `price` or `free_over` or `pickup`, required): flat, item (per unit), weight (tiers), price (tiers on the goods total), free_over, pickup
  - `amount` (number): Paise: flat, per item, pickup, or the charge below the free threshold
  - `rules` (object): weight: { tiers: [{ upTo: 500, amount: 4000 }, { amount: 9000 }] } (grams; a tier without upTo takes any weight). price: { tiers: [{ min: 0, amount: 5000 }, { min: 99900, amount: 0 }] }. free_over: { over: 99900 }. Any kind: cutoff: "14:00".
  - `etaDays` (string): Delivery estimate shoppers see, e.g. 2-4 days
  - `active` (boolean)
  - `position` (number): Order in the zone; the first that isn't pickup is preselected
  - `dryRun` (boolean)

### update_shipping_rate

`PATCH /api/v1/stores/{slug}/admin/shipping/rates/{rate}` · full access key · can't be undone

Edit a rate. Applies to the next checkout at once.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `rate` (string, in the path, required): Id from the matching list call
  - `name` (string): Shoppers see it, e.g. Standard
  - `kind` (`flat` or `item` or `weight` or `price` or `free_over` or `pickup`): flat, item (per unit), weight (tiers), price (tiers on the goods total), free_over, pickup
  - `amount` (number): Paise: flat, per item, pickup, or the charge below the free threshold
  - `rules` (object): weight: { tiers: [{ upTo: 500, amount: 4000 }, { amount: 9000 }] } (grams; a tier without upTo takes any weight). price: { tiers: [{ min: 0, amount: 5000 }, { min: 99900, amount: 0 }] }. free_over: { over: 99900 }. Any kind: cutoff: "14:00".
  - `etaDays` (string): Delivery estimate shoppers see, e.g. 2-4 days
  - `active` (boolean)
  - `position` (number): Order in the zone; the first that isn't pickup is preselected

### delete_shipping_rate

`DELETE /api/v1/stores/{slug}/admin/shipping/rates/{rate}` · full access key · can't be undone

Delete a rate.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `rate` (string, in the path, required): Id from the matching list call

### test_shipping

`POST /api/v1/stores/{slug}/admin/shipping/test` · full access key

What a shopper at an address would be offered for a cart: whether you deliver, each option and its price. Changes nothing.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `items` (array, required): [{ id: "tee::M", qty: 2 }]
  - `address` (object, required): { country?: "India", state?, pincode? }

### check_pincode

`GET /api/v1/stores/{slug}/admin/pincodes/{pin}` · full access key

Whether Delhivery delivers to a pincode, and offers COD there.

  - `slug` (string, in the path, required)
  - `pin` (string, in the path, required): 6 digits

### list_shipments

`GET /api/v1/stores/{slug}/admin/shipments` · full access key

Shipments, newest first.

  - `slug` (string, in the path, required)

### create_shipment

`POST /api/v1/stores/{slug}/admin/shipments` · full access key · can't be undone

Book a Delhivery pickup. This creates a real shipment on the owner's account.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `orderRef` (string, required): Order number
  - `customerName` (string, required)
  - `phone` (string, required): 10 digits
  - `address` (string, required)
  - `city` (string, required)
  - `state` (string, required)
  - `pin` (string, required)
  - `paymentMode` (`Prepaid` or `COD`, required)
  - `amount` (number, required): Order value in paise
  - `weight` (number, required): Grams
  - `quantity` (number)
  - `description` (string)

## Content

### list_posts

`GET /api/v1/stores/{slug}/admin/posts` · full access key

Blog posts or pages.

  - `slug` (string, in the path, required)
  - `type` (`post` or `page`, query, required)

### create_post

`POST /api/v1/stores/{slug}/admin/posts` · full access key

Write a blog post or page. A draft until status is published; live after deploy.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `type` (`post` or `page`, required)
  - `title` (string, required)
  - `handle` (string): The URL part. Made from the title if left out.
  - `html` (string): The body. Opens in the editor as one HTML card.
  - `excerpt` (string)
  - `status` (`draft` or `published`)
  - `tags` (array)
  - `ogTitle` (string)
  - `ogDescription` (string)
  - `ogImage` (string): https:// URL
  - `authorId` (string)

### get_post

`GET /api/v1/stores/{slug}/admin/posts/{id}` · full access key

One post or page with its HTML.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### update_post

`PATCH /api/v1/stores/{slug}/admin/posts/{id}` · full access key

Change some fields of a post or page. Sending html replaces the whole body.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `title` (string)
  - `handle` (string): The URL part. Made from the title if left out.
  - `html` (string): The body. Opens in the editor as one HTML card.
  - `excerpt` (string)
  - `status` (`draft` or `published`)
  - `tags` (array)
  - `ogTitle` (string)
  - `ogDescription` (string)
  - `ogImage` (string): https:// URL
  - `authorId` (string)

### delete_post

`DELETE /api/v1/stores/{slug}/admin/posts/{id}` · full access key · can't be undone

Delete a post or page.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### list_reviews

`GET /api/v1/stores/{slug}/admin/reviews` · full access key

Product reviews, newest first. status pending is the moderation queue; only approved ones are public.

  - `slug` (string, in the path, required)
  - `status` (`pending` or `approved` or `rejected`, query)
  - `limit` (number, query): Default 200, at most 500

### moderate_review

`PATCH /api/v1/stores/{slug}/admin/reviews/{id}` · full access key

Approve or reject one review (pending puts it back in the queue).

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `status` (`pending` or `approved` or `rejected`, required)

### delete_review

`DELETE /api/v1/stores/{slug}/admin/reviews/{id}` · full access key · can't be undone

Delete a review.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### moderate_reviews

`POST /api/v1/stores/{slug}/admin/reviews/moderate` · full access key

Approve or reject many reviews at once. Run with dryRun true first to see which would change.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `ids` (array, required): Up to 200 review ids
  - `status` (`pending` or `approved` or `rejected`, required)
  - `dryRun` (boolean)

### reply_to_review

`PUT /api/v1/stores/{slug}/admin/reviews/{id}/reply` · full access key

Write the store's public reply under a review. Empty text removes it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `text` (string, required)

### import_reviews

`POST /api/v1/stores/{slug}/admin/reviews/import` · full access key

Bring reviews from another shop as CSV with columns product (id or name), rating, text, and optionally name, date, reply. They arrive approved.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `content` (string, required): The whole CSV, as text

### set_review_settings

`PUT /api/v1/stores/{slug}/admin/review-settings` · full access key

Email buyers asking for a review this many days after their order is marked fulfilled (1 to 60; 0 sends none).

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `requestDays` (number, required)

### list_questions

`GET /api/v1/stores/{slug}/admin/questions` · full access key

Shoppers' questions about products.

  - `slug` (string, in the path, required)
  - `status` (`pending` or `approved` or `rejected`, query)

### answer_question

`PUT /api/v1/stores/{slug}/admin/questions/{id}/answer` · full access key

Answer a question. The question and answer become public on the product.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `text` (string, required)

### moderate_question

`PATCH /api/v1/stores/{slug}/admin/questions/{id}` · full access key

Approve or reject a question.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `status` (`pending` or `approved` or `rejected`, required)

### delete_question

`DELETE /api/v1/stores/{slug}/admin/questions/{id}` · full access key · can't be undone

Delete a question.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### list_media

`GET /api/v1/stores/{slug}/admin/media` · full access key

Uploaded images and videos with their URLs.

  - `slug` (string, in the path, required)

### delete_media

`DELETE /api/v1/stores/{slug}/admin/media` · full access key · can't be undone

Delete an uploaded file.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `key` (string, query, required): From list_media

## Redirects

### list_redirects

`GET /api/v1/stores/{slug}/admin/redirects` · full access key

Every redirect with how often it was used, and the other hosts redirects may send to.

  - `slug` (string, in the path, required)

### create_redirects

`POST /api/v1/stores/{slug}/admin/redirects` · full access key

Send old addresses somewhere else; a redirect with the same from is replaced. It applies only where the website has nothing at that address, at once. from and to are paths; "/old/*" → "/new/*" moves everything under a prefix. Rules that would loop or chain more than 5 times are skipped, with why; dryRun reports that without saving.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `redirects` (array, required): [{ from: "/old-page", to: "/pages/new", status?: 301 or 302 }]
  - `dryRun` (boolean)

### import_redirects

`POST /api/v1/stores/{slug}/admin/redirects/import` · full access key

Add redirects from a CSV when moving from another platform. Columns "Redirect from" and "Redirect to" (Shopify's export) or source and target, and optionally status. Pass the file's text.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `content` (string, required): The whole CSV, as text
  - `dryRun` (boolean)

### delete_redirect

`DELETE /api/v1/stores/{slug}/admin/redirects/{id}` · full access key · can't be undone

Remove a redirect.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### set_redirect_hosts

`PUT /api/v1/stores/{slug}/admin/redirects/hosts` · full access key · can't be undone

Replace the list of other hosts redirects may send shoppers to. Empty means this website only.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `hosts` (array, required): e.g. ["blog.example.com"]

### list_404s

`GET /api/v1/stores/{slug}/admin/redirects/404s` · full access key

Addresses shoppers and search engines asked for that don't exist, most hit first, with the last time and the referring host. Fix them with create_redirects.

  - `slug` (string, in the path, required)

## Collections

### get_collections

`GET /api/v1/stores/{slug}/admin/collections` · full access key

The store's own content types and their fields.

  - `slug` (string, in the path, required)

### set_collections

`PUT /api/v1/stores/{slug}/admin/collections` · full access key · can't be undone

Replace all content types. A type left out is deleted with its entries, so send get_collections' list with your change.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `collections` (array, required): [{ id, name, titleField, page, home, form, api, fields: [{ key, label, type, options?, required? }] }]

### list_entries

`GET /api/v1/stores/{slug}/admin/collections/{collection}/entries` · full access key

Entries of one collection, pending ones too.

  - `slug` (string, in the path, required)
  - `collection` (string, in the path, required): Collection id

### create_entry

`POST /api/v1/stores/{slug}/admin/collections/{collection}/entries` · full access key

Add an entry. values holds the collection's field keys.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `collection` (string, in the path, required)
  - `values` (object, required)

### update_entry

`PUT /api/v1/stores/{slug}/admin/collections/{collection}/entries/{id}` · full access key

Replace an entry's values; send all of them.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `collection` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `values` (object, required)

### delete_entry

`DELETE /api/v1/stores/{slug}/admin/collections/{collection}/entries/{id}` · full access key · can't be undone

Delete an entry.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `collection` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### approve_entry

`POST /api/v1/stores/{slug}/admin/collections/{collection}/entries/{id}/approve` · full access key

Publish an entry that came in through the public form.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `collection` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### list_templates

`GET /api/v1/stores/{slug}/admin/templates` · full access key

Ready-made starting points for things other than a shop (bookings, contacts and deals, a time tracker, a feedback inbox): each is a collection and the dashboard widgets that read it.

  - `slug` (string, in the path, required)

### apply_template

`POST /api/v1/stores/{slug}/admin/templates/{id}/apply` · full access key

Add a template's collection and append its widgets to the dashboard. Nothing is removed; a collection with the same id is kept as it is. Its data is private (no website page, form or public API).

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (`bookings` or `crm` or `tracker` or `feedback`, in the path, required): From list_templates

## People

### list_members

`GET /api/v1/stores/{slug}/admin/members` · full access key

Members and newsletter subscribers.

  - `slug` (string, in the path, required)

### set_member_settings

`PUT /api/v1/stores/{slug}/admin/member-settings` · full access key

Turn member sign-in and the newsletter box on the website on or off. Live after deploy.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `accounts` (boolean, required)
  - `newsletter` (boolean, required)

### set_member_status

`PATCH /api/v1/stores/{slug}/admin/members/{id}` · full access key

Block or unblock a member.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `status` (`active` or `blocked`, required)

### delete_member

`DELETE /api/v1/stores/{slug}/admin/members/{id}` · full access key · can't be undone

Delete a member.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### list_leads

`GET /api/v1/stores/{slug}/admin/leads` · full access key

Enquiries from a leads website.

  - `slug` (string, in the path, required)

### get_lead

`GET /api/v1/stores/{slug}/admin/leads/{id}` · full access key

One enquiry.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### update_lead

`PATCH /api/v1/stores/{slug}/admin/leads/{id}` · full access key

Move an enquiry along or add a note.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `status` (string)
  - `note` (string)

### delete_lead

`DELETE /api/v1/stores/{slug}/admin/leads/{id}` · full access key · can't be undone

Delete an enquiry.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

## Automation

### list_events

`GET /api/v1/stores/{slug}/admin/events` · full access key

Everything that happened in the store (orders, refunds, returns, products, stock, customers, leads…), oldest first, kept 30 days. Pass the returned cursor as `after` next time to get only what is new: poll this and you miss nothing.

  - `slug` (string, in the path, required)
  - `after` (number, query): Cursor from the last call. Leave out to start from the oldest kept.
  - `type` (`order.created` or `order.paid` or `order.updated` or `order.cancelled` or `order.fulfilled` or `order.refunded` or `refund.created` or `refund.processed` or `refund.failed` or `return.requested` or `return.approved` or `return.rejected` or `return.refunded` or `dispute.created` or `dispute.updated` or `cart.abandoned` or `product.created` or `product.updated` or `product.deleted` or `inventory.low` or `inventory.out` or `inventory.adjusted` or `customer.created` or `customer.updated` or `entry.created` or `lead.created` or `member.created` or `newsletter.subscribed` or `revision.created` or `email.bounced`, query)
  - `limit` (number, query): Default 100, at most 200

### replay_events

`POST /api/v1/stores/{slug}/admin/events/replay` · full access key · can't be undone

Send past events to webhooks again, e.g. after an outage or to fill a new integration. from and to are event seq numbers from list_events. Event ids are unchanged, so receivers can skip ones they have. At most 1000 deliveries a call.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `from` (number, required): First seq
  - `to` (number): Last seq. Leave out for all since.
  - `webhook` (string): Only this webhook id

### list_webhooks

`GET /api/v1/stores/{slug}/admin/webhooks` · full access key

Webhooks and their recent deliveries. Secrets aren't returned.

  - `slug` (string, in the path, required)

### add_webhook

`POST /api/v1/stores/{slug}/admin/webhooks` · full access key

Call an https URL when something happens. Returns the signing secret once.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `url` (string, required)
  - `events` (array, required): "*" for everything, or from: order.created, order.paid, order.updated, order.cancelled, order.fulfilled, order.refunded, refund.created, refund.processed, refund.failed, return.requested, return.approved, return.rejected, return.refunded, dispute.created, dispute.updated, cart.abandoned, product.created, product.updated, product.deleted, inventory.low, inventory.out, inventory.adjusted, customer.created, customer.updated, entry.created, lead.created, member.created, newsletter.subscribed, revision.created, email.bounced

### update_webhook

`PATCH /api/v1/stores/{slug}/admin/webhooks/{id}` · full access key

Change a webhook's events, or pause it. A paused one holds its deliveries until resumed.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `events` (array): "*" for everything, or from: order.created, order.paid, order.updated, order.cancelled, order.fulfilled, order.refunded, refund.created, refund.processed, refund.failed, return.requested, return.approved, return.rejected, return.refunded, dispute.created, dispute.updated, cart.abandoned, product.created, product.updated, product.deleted, inventory.low, inventory.out, inventory.adjusted, customer.created, customer.updated, entry.created, lead.created, member.created, newsletter.subscribed, revision.created, email.bounced
  - `paused` (boolean)

### delete_webhook

`DELETE /api/v1/stores/{slug}/admin/webhooks/{id}` · full access key · can't be undone

Remove a webhook.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### rotate_webhook_secret

`POST /api/v1/stores/{slug}/admin/webhooks/{id}/rotate-secret` · full access key · can't be undone

Replace a webhook's signing secret. Returns the new one once. The old one also signs for graceHours, so the receiver can switch without missing anything.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `graceHours` (number): Default 24, 0 to 168. 0 stops the old secret at once.

### list_failed_deliveries

`GET /api/v1/stores/{slug}/admin/webhooks/deliveries` · full access key

Deliveries that gave up after all retries (or pass state for others), with what was sent and what the endpoint answered.

  - `slug` (string, in the path, required)
  - `state` (`failed` or `pending` or `done`, query): Default failed
  - `webhook` (string, query): Only this webhook id
  - `limit` (number, query): Default 50, at most 200

### replay_delivery

`POST /api/v1/stores/{slug}/admin/webhooks/{id}/replay/{delivery}` · full access key

Send one delivery again now, with fresh retries.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Webhook id
  - `delivery` (string, in the path, required): Delivery id

### test_webhook

`POST /api/v1/stores/{slug}/admin/webhooks/{id}/test` · full access key

Send a test event and report the answer.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### list_activity

`GET /api/v1/stores/{slug}/admin/activity` · full access key

The history of what AI agents and API keys did in this store, newest first: tool, key name, outcome and time.

  - `slug` (string, in the path, required)
  - `limit` (number, query): Default 200, at most 1000

## Code

### list_files

`GET /api/v1/stores/{slug}/admin/files` · full access key

Files in the store's codebase.

  - `slug` (string, in the path, required)

### read_file

`GET /api/v1/stores/{slug}/admin/file` · full access key

Read a file.

  - `slug` (string, in the path, required)
  - `path` (string, query, required): e.g. store.json

### write_file

`PUT /api/v1/stores/{slug}/admin/file` · full access key

Create or replace a file. Live after deploy, except dashboard.json and store.json's commerce, which apply at once. dashboard.json is the owner's admin dashboard: { widgets: [{ type: stat|chart|top-products|recent-orders|setup|data-stat|data-chart|data-list|data-breakdown, metric?, period?, width?, title?, collection?, agg?: count|sum|avg, field?, dateField?, by? }; data-* widgets chart any collection: count entries, or sum/avg a number field, by the day added or by a date field; data-breakdown groups by a select field] }; read_docs has the choices.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `path` (string, required): e.g. custom.css
  - `content` (string, required)

### delete_file

`DELETE /api/v1/stores/{slug}/admin/file` · full access key · can't be undone

Delete a file.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `path` (string, query, required)

### get_snapshot

`GET /api/v1/stores/{slug}/admin/snapshot` · full access key

Every file of the store's codebase in one read, with the revision they are at (revision; pass it back as base when pushing). Secrets, orders, customers and members are never in it.

  - `slug` (string, in the path, required)

### get_bundle

`GET /api/v1/stores/{slug}/admin/bundle` · full access key

The Worker the store would publish, to run it locally: modules, static assets (base64) and the store's data and CSS. No integration keys.

  - `slug` (string, in the path, required)

### check_files

`POST /api/v1/stores/{slug}/admin/check` · full access key

Run the release checks (store.json, build) on the store's files with these edits applied, without saving anything. files maps a path to its new content; remove lists paths to delete.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `files` (object): { path: content }
  - `remove` (array): Paths to delete

### push_files

`POST /api/v1/stores/{slug}/admin/push` · full access key

Save edits as one revision and publish them as a release. base is the revision the edits were made on (get_snapshot's revision): if the store has moved on, nothing is written and the answer shows what changed (conflict: true). Checks run first; a failing check writes nothing. release false saves without publishing. force overwrites. dryRun checks and reports what would be written.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `base` (string, required): Revision the edits are based on
  - `files` (object): { path: content }
  - `remove` (array): Paths to delete
  - `message` (string): Release note
  - `release` (boolean): Default true; false saves the files without publishing
  - `force` (boolean): Overwrite even if the store moved on
  - `dryRun` (boolean)

### github_pull

`POST /api/v1/stores/{slug}/admin/github/pull` · full access key

Bring a GitHub repo's changed text files into the store (never deleting any). repo: owner/name[@branch] or a github.com link; leave out to use the repo connected in Integrations. Any public repo works without a token. The old versions stay in list_history.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `repo` (string): owner/name, e.g. acme/shop@main

### github_push

`POST /api/v1/stores/{slug}/admin/github/push` · full access key · can't be undone

Commit the store's files to the connected GitHub repo. Refuses if the repo has changes not pulled yet; force overwrites them there.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `message` (string): Commit message
  - `force` (boolean)

## History

### list_history

`GET /api/v1/stores/{slug}/admin/history` · full access key

Every change to the store's files, pages and posts, newest first: who (actor), where from (dashboard, api, mcp, import, system), when, a message and which files or records changed. Pass nextCursor back as cursor for older ones.

  - `slug` (string, in the path, required)
  - `cursor` (number, query): nextCursor of the last answer
  - `limit` (number, query): Default 50, at most 100
  - `source` (`dashboard` or `api` or `mcp` or `import` or `system` or `git`, query)
  - `actor` (string, query): Exactly as shown, e.g. a key's name
  - `kind` (`file` or `post`, query): Only revisions that changed this kind
  - `path` (string, query): Only revisions that changed this file (custom.css) or record (post:<id>)

### get_revision

`GET /api/v1/stores/{slug}/admin/history/{id}` · full access key

One revision with its changes and every file and record it holds (path, size, hash). id may be head.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Revision id from list_history, or head

### diff_revisions

`GET /api/v1/stores/{slug}/admin/history/{a}/diff/{b}` · full access key

What changed between two revisions (a to b; either may be head). With path, the line diff of that file (code, JSON, HTML) or the changed fields of that page or post (post:<id>).

  - `slug` (string, in the path, required)
  - `a` (string, in the path, required)
  - `b` (string, in the path, required)
  - `path` (string, query): A file's path, or post:<id>

### restore_revision

`POST /api/v1/stores/{slug}/admin/history/{id}/restore` · full access key

Put files and pages back as they were in a revision. paths limits it to those files or records (custom.css, post:<id>); without paths the whole store goes back and wholeStore: true is required (files and pages added since are removed). Always recorded as a new revision on top: nothing in history is rewritten, so a restore can be undone with another restore. dryRun lists what would change. Secrets are never part of history and are not touched.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Revision id from list_history
  - `paths` (array): Files (custom.css) or records (post:<id>) to restore; omit for the whole store
  - `message` (string)
  - `dryRun` (boolean)
  - `wholeStore` (boolean): Required when paths is omitted: yes, restore every file and page

## Approval

### list_pending_changes

`GET /api/v1/stores/{slug}/admin/changes` · full access key

Proposals waiting for the owner's approval (from draft-mode keys, or held by the approval rules), newest first, with status (pending, approved, rejected, expired, failed), who sent it and a summary. The owner approves or rejects them in the dashboard; a key cannot.

  - `slug` (string, in the path, required)
  - `status` (`pending` or `approved` or `rejected` or `expired` or `failed`, query): Default: all

### describe_change

`GET /api/v1/stores/{slug}/admin/changes/{id}` · full access key

One proposal: the operation and the exact input applied if approved, a preview of before and after, and conflicts (paths the store gained since it was proposed).

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id (chg_…) from list_pending_changes or from the answer to a write

### get_approval_rules

`GET /api/v1/stores/{slug}/admin/approval-rules` · full access key

When a change waits for the owner's approval even if the key is in direct mode: price changes above a percentage, deleting products, edits to many rows at once, and tax or payment settings.

  - `slug` (string, in the path, required)

### set_approval_rules

`PUT /api/v1/stores/{slug}/admin/approval-rules` · full access key

Change the approval rules. Send only what changes; 0 turns a number rule off. This change itself always waits for the owner's approval when a key makes it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `priceChangePercent` (number): A price change above this percent waits. Default 20
  - `deleteProducts` (boolean): Deleting a product waits. Default true
  - `bulkRows` (number): An edit or import of more rows than this waits. Default 25
  - `taxAndPayment` (boolean): Tax and payment settings wait. Default true

## Access

### list_roles

`GET /api/v1/stores/{slug}/admin/access/roles` · full access key

The built-in roles (admin, merchandiser, support, marketer, developer, viewer) and the owner's own, each with its policies and the keys and agents using it. A policy is area:action: area is an operation's tag (products, orders…), action is read, write or destructive (confirm-first); area:* is all three, * is everything, op:<name> is one operation, a leading ! denies and always wins.

  - `slug` (string, in the path, required)

### create_role

`POST /api/v1/stores/{slug}/admin/access/roles` · full access key

Make a custom role from policies, e.g. a merchandiser that edits products and discounts but cannot refund: ["products:*", "discounts:*", "orders:read"]. Deny by default. dryRun shows which operations the role would allow. Give it to a key or agent with assign_role.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required)
  - `policies` (array, required): e.g. ["products:write", "!op:delete_product"]
  - `dryRun` (boolean): true: show what would change, change nothing

### update_role

`PUT /api/v1/stores/{slug}/admin/access/roles/{id}` · full access key

Replace a custom role's policies. It applies to every key and agent using it on their next request. dryRun (or simulate_role) lists the operations they would gain and lose. Built-in roles can't be changed: make a custom one.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Role id from list_roles
  - `policies` (array, required)
  - `name` (string): New name
  - `dryRun` (boolean): true: show what would change, change nothing

### delete_role

`DELETE /api/v1/stores/{slug}/admin/access/roles/{id}` · full access key · can't be undone

Delete a custom role. Refused while a key or agent uses it: assign them another role first.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Role id from list_roles
  - `dryRun` (boolean, query): true: show what would change, change nothing

### assign_role

`POST /api/v1/stores/{slug}/admin/access/assign` · full access key

Limit an API key or an agent token (the ent_ tokens in the owner's Agents page) to a role, or take its role away (leave roleId out). The key then does only what its scope and the role both allow. Applies on its next request.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `kind` (`key` or `agent`, required): key: a store API key. agent: an ent_ token from /agent.
  - `id` (string, required): The key's or token's id from get_access_review
  - `roleId` (string): From list_roles. Leave out to remove the role
  - `dryRun` (boolean): true: show what would change, change nothing

### check_access

`GET /api/v1/stores/{slug}/admin/access/check` · full access key

Could this role, key or agent token call this operation? Answers yes or no with the policy that decided and in words. For a key it also checks its scope (orders or full, read only). Use it before granting.

  - `slug` (string, in the path, required)
  - `operation` (string, query, required): Operation name, e.g. refund_order
  - `roleId` (string, query): A role to test
  - `keyKind` (`key` or `agent`, query)
  - `keyId` (string, query): Or a key or agent token to test

### simulate_role

`GET /api/v1/stores/{slug}/admin/access/roles/{id}/simulate` · full access key

What a proposed list of policies would change for a role: the operations it would gain and lose, and who uses the role. Nothing is saved.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Role id from list_roles
  - `policies` (string, query, required): Proposed policies, comma separated

### get_access_review

`GET /api/v1/stores/{slug}/admin/access/review` · full access key

Every API key and agent token of the owner: its access, role, IP allowlist and when it was last used, with the ones unused for 90 days or never flagged. Also the ids that assign_role and set_key_allowlist take.

  - `slug` (string, in the path, required)

### get_access_policy

`GET /api/v1/stores/{slug}/admin/access/policy` · full access key

The addresses allowed to open this store's dashboard (empty: anyone) and the address this request came from (yourIp), so you can check it is on the list before setting one.

  - `slug` (string, in the path, required)

### set_dashboard_allowlist

`PUT /api/v1/stores/{slug}/admin/access/dashboard-allowlist` · full access key · can't be undone

Limit who can open the dashboard to these IP addresses or ranges (IPv4 and IPv6, like 203.0.113.7 or 203.0.113.0/24). Empty list: anyone. Lock-out guard: myIp, the address the owner opens the dashboard from, must be on the list, or this is refused. The API and storefront are not affected, and payment webhooks (checked by signature) never are. An API key can undo it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `cidrs` (array, required): Addresses and ranges; empty to allow anyone
  - `myIp` (string): The owner's own address; required for a non-empty list
  - `dryRun` (boolean): true: show what would change, change nothing

### set_key_allowlist

`PUT /api/v1/stores/{slug}/admin/access/key-allowlist` · full access key

Limit an API key or agent token to these IP addresses or ranges (empty list: anywhere). Checked on every call. Lock-out guard: if this request's own address is not on a non-empty list, it is refused unless force is true, so a key can't cut itself off by mistake. dryRun says whether the caller is on it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `kind` (`key` or `agent`, required): key: a store API key. agent: an ent_ token from /agent.
  - `id` (string, required): From get_access_review
  - `cidrs` (array, required): Addresses and ranges; empty to allow anywhere
  - `force` (boolean): Apply even though this request's address is not on the list
  - `dryRun` (boolean): true: show what would change, change nothing

## Home

### search_store

`GET /api/v1/stores/{slug}/admin/search` · full access key

One search over orders (number, name, email, phone), customers, leads, products, pages and admin pages. Results are grouped; each has a dashboard path under /stores/{slug}.

  - `slug` (string, in the path, required)
  - `q` (string, query, required): At least 2 characters, or an order number
  - `limit` (number, query): Per group, 1 to 10. Default 5

### get_home_summary

`GET /api/v1/stores/{slug}/admin/home` · full access key

What needs attention: today's paid orders and revenue (in the store's currency, paise), and counts of orders to fulfil, COD orders to confirm, low stock, returns, disputes, new enquiries, changes awaiting approval and a failed publish. Lists what the app does not record.

  - `slug` (string, in the path, required)

### list_notifications

`GET /api/v1/stores/{slug}/admin/notifications` · full access key

Events worth the owner's attention (paid orders, returns, disputes, low stock, enquiries, bounced email), newest first, with read state. Pass next as before for the next page.

  - `slug` (string, in the path, required)
  - `unread` (boolean, query)
  - `before` (number, query): next from the previous page
  - `limit` (number, query)

### mark_notifications_read

`POST /api/v1/stores/{slug}/admin/notifications/read` · full access key

Mark notifications read: the ids given, or all of them when ids is left out.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `ids` (array): Ids from list_notifications

### get_onboarding_status

`GET /api/v1/stores/{slug}/admin/onboarding` · full access key

Setup progress for a new site: the answers given, the checklist (first product, payments, published, first order) from what the app records, and when the first order came.

  - `slug` (string, in the path, required)

### complete_onboarding_step

`PUT /api/v1/stores/{slug}/admin/onboarding` · full access key

Record the setup step the owner is on (products, payments, publish, first-order, done) and any extra answers. Ticks on the checklist come from real data, not from this call.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `step` (`products` or `payments` or `publish` or `first-order` or `done`)
  - `answers` (object)

## Automation rules

### create_automation

`POST /api/v1/stores/{slug}/admin/automations` · full access key

A rule: when an event happens (trigger), and every condition holds, run the actions. It only acts on events after it is made. Event data is as list_events returns it. Conditions: [{ field: "total", is: "gte", value: 1000000 }]; field is a path into the event data (customer.email), is is one of eq, ne, gt, gte, lt, lte, contains, in, exists; all must hold. Actions: { type: "op", name: "tag_orders", args: {...} } calls any operation that can be undone (not automations); { type: "webhook", url } posts the event to an https address; { type: "email_owner", subject, body } emails the store owner. {{field}} in args, subject and body is filled from the event. At most 5 actions (stops at the first failure), maxPerHour runs an hour (default 30), and an event the rule's own actions cause is not run again. Use test_automation to see what it would have done.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required)
  - `trigger` (`order.created` or `order.paid` or `order.updated` or `order.cancelled` or `order.fulfilled` or `order.refunded` or `refund.created` or `refund.processed` or `refund.failed` or `return.requested` or `return.approved` or `return.rejected` or `return.refunded` or `dispute.created` or `dispute.updated` or `cart.abandoned` or `product.created` or `product.updated` or `product.deleted` or `inventory.low` or `inventory.out` or `inventory.adjusted` or `customer.created` or `customer.updated` or `entry.created` or `lead.created` or `member.created` or `newsletter.subscribed` or `revision.created` or `email.bounced`, required): An event type, as in list_events
  - `conditions` (array): [{ field, is, value }]
  - `actions` (array, required): [{ type, … }] as described above
  - `maxPerHour` (number): 1 to 120, default 30
  - `enabled` (boolean): Default true

### list_automations

`GET /api/v1/stores/{slug}/admin/automations` · full access key

Automation rules with whether they are on, when they last ran and how often today.

  - `slug` (string, in the path, required)

### set_automation_enabled

`PATCH /api/v1/stores/{slug}/admin/automations/{id}` · full access key

Turn a rule on or off. Turning it on starts from now: it does not act on what happened while it was off.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `enabled` (boolean, required)

### delete_automation

`DELETE /api/v1/stores/{slug}/admin/automations/{id}` · full access key · can't be undone

Delete a rule and its runs.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### test_automation

`POST /api/v1/stores/{slug}/admin/automations/{id}/test` · full access key

Dry run on history: how many of the trigger's last 200 events the rule would have acted on, with examples. Runs no actions.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### list_automation_runs

`GET /api/v1/stores/{slug}/admin/automation-runs` · full access key

What rules did, newest first: status ok, failed (with the error), limited (over the hourly cap) or loop (caused by its own actions), the data the rule saw and each action's result. Rules whose conditions did not hold are not logged. Kept 30 days.

  - `slug` (string, in the path, required)
  - `id` (string, query): Only this rule
  - `status` (`ok` or `failed` or `limited` or `loop`, query)
  - `limit` (number, query): Default 50, at most 200

## Connectors

### list_connector_triggers

`GET /api/v1/stores/{slug}/admin/connectors` · full access key

What Zapier, Make and n8n can trigger on (new order, paid order, new product, low stock, new enquiry, new member), each with a sample payload, and the operations they use as actions. Subscribe a REST hook with subscribe_hook or poll with poll_trigger.

  - `slug` (string, in the path, required)

### poll_trigger

`GET /api/v1/stores/{slug}/admin/connectors/triggers/{trigger}` · full access key

Polling trigger: the newest events of a trigger, newest first, as flat objects with a unique `id` to dedupe on. With no events yet it returns the sample (sample: true) so the tool can map fields. Pass updatedSince (unix seconds) to get only newer ones.

  - `slug` (string, in the path, required)
  - `trigger` (`new_order` or `paid_order` or `new_product` or `updated_product` or `low_stock` or `new_lead` or `new_member`, in the path, required): new_order (New order), paid_order (Order paid), new_product (New product), updated_product (Product changed), low_stock (Stock is low), new_lead (New enquiry), new_member (New member)
  - `limit` (number, query): Default 25, at most 100
  - `updatedSince` (number, query): Unix seconds

### subscribe_hook

`POST /api/v1/stores/{slug}/admin/connectors/hooks` · full access key

REST hook: call this https URL (signed, retried, like any webhook) when a trigger fires. Subscribing the same URL and trigger again returns the same hook. Returns the id to unsubscribe with and the signing secret. Separate from the 5 webhooks you add by hand: up to 25.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `trigger` (`new_order` or `paid_order` or `new_product` or `updated_product` or `low_stock` or `new_lead` or `new_member`, required): new_order (New order), paid_order (Order paid), new_product (New product), updated_product (Product changed), low_stock (Stock is low), new_lead (New enquiry), new_member (New member)
  - `url` (string, required): https:// address of the tool's catch-hook

### list_connector_hooks

`GET /api/v1/stores/{slug}/admin/connectors/hooks` · full access key

Hooks that Zapier, Make or n8n subscribed, with the trigger and whether deliveries are failing. Remove one to revoke a tool's access.

  - `slug` (string, in the path, required)

### unsubscribe_hook

`DELETE /api/v1/stores/{slug}/admin/connectors/hooks/{id}` · full access key · can't be undone

Remove a hook made by subscribe_hook. Other webhooks can't be removed here.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

## Security

### list_key_safety

`GET /api/v1/stores/{slug}/admin/safety` · full access key

Every REST key and agent token of the store with its limits (writes a minute and an hour, refund paise a day; null is no limit), whether it is frozen, and the latest anomalies the system noticed (volume spikes, many refused calls, repeated deletes, export then delete).

  - `slug` (string, in the path, required)

### set_key_limits

`PUT /api/v1/stores/{slug}/admin/keys/{id}/limits` · full access key

Cap what one key or agent may do: writes a minute, writes an hour, refund paise a day. null removes a cap. A call over a cap fails with 429 and changes nothing. A key can't change its own limits.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Key id from list_key_safety
  - `writesPerMinute` (number or null): Changes a minute
  - `writesPerHour` (number or null): Changes an hour
  - `refundPerDay` (number or null): Paise refunded a day; refunds must then say their amount

### freeze_key

`POST /api/v1/stores/{slug}/admin/keys/{id}/freeze` · full access key

Stop one key or agent now: its next call, and every call after, fails with 423. Only the owner can unfreeze it, in the dashboard (Agent safety). A key may freeze itself.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Key id from list_key_safety
  - `reason` (string)

### freeze_all_keys

`POST /api/v1/stores/{slug}/admin/keys/freeze-all` · full access key · can't be undone

The kill switch: stop every key and agent of the store, this one too. Their next call fails with 423 until the owner unfreezes them in the dashboard (Agent safety).

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `reason` (string)

### search_audit_log

`GET /api/v1/stores/{slug}/admin/audit` · full access key

The tamper-evident trail, newest first: what was done, by whom, and whether it was allowed, denied or failed. Filters combine. Pass nextCursor back as cursor for older ones.

  - `slug` (string, in the path, required)
  - `action` (string, query): Operation name, e.g. refund_order
  - `actor` (string, query): Key id or name
  - `outcome` (`allowed` or `denied` or `failed`, query)
  - `resource` (string, query): First part of the route, e.g. orders
  - `requestId` (string, query)
  - `from` (number, query): Since (unix seconds)
  - `to` (number, query): Until (unix seconds)
  - `cursor` (number, query): nextCursor of the last answer
  - `limit` (number, query): Default 50, at most 500

### get_audit_event

`GET /api/v1/stores/{slug}/admin/audit/event/{id}` · full access key

One record of the trail with its hashes.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from search_audit_log

### verify_audit_chain

`GET /api/v1/stores/{slug}/admin/audit/verify` · full access key

Check the whole trail: every record must hold the hash of the one before it. Returns ok, how many were checked, the head hash (note it somewhere else to notice a deleted end) and, if broken, the first record that fails and why. Read only: nothing in the trail can be edited or deleted through the API.

  - `slug` (string, in the path, required)

## Storefront (public)

### GET /

`GET /api/v1/stores/{slug}`

Store name, tagline, currency, website and payment provider.

  - `slug` (string, in the path, required)

### GET /products

`GET /api/v1/stores/{slug}/products`

Every product. Prices in the currency's minor units.

  - `slug` (string, in the path, required)

### GET /products/{id}

`GET /api/v1/stores/{slug}/products/{id}`

One product.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required)

### GET /products/{id}/availability

`GET /api/v1/stores/{slug}/products/{id}/availability`

Whether a product and each of its choices can be bought now: { available, choices: [{ value, available }] }.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required)

### POST /cart

`POST /api/v1/stores/{slug}/cart`

Price a cart: { items: [{ id, qty }], coupon?, buyer?: { email, state, city, pincode }, method?: "cod", shippingRate? }. Returns lines (each with its discount), discount, discounts (what each offer saved; delivery: true for free delivery), shipping, codFee, tax and total. Automatic discounts apply by themselves. With shipping zones: serviceable, shippingRates [{ id, name, amount, eta }], the shippingRate priced in and a shippingNote when none.

  - `slug` (string, in the path, required)

### POST /shipping/rates

`POST /api/v1/stores/{slug}/shipping/rates`

Delivery options for a cart and an address: { items, address: { country?, state?, pincode? }, coupon? }. Returns serviceable (false: not delivered there; null: more address needed), shippingRates, shippingRate and shippingNote.

  - `slug` (string, in the path, required)

### POST /cart/save

`POST /api/v1/stores/{slug}/cart/save`

Remember a cart for reminders: { email, items: [{ id, qty }], consent? }. Does nothing unless the store has cart reminders on.

  - `slug` (string, in the path, required)

### GET /cart/restore

`GET /api/v1/stores/{slug}/cart/restore`

The link in a cart reminder; needs the signed ?token=. A browser is sent to checkout with the cart; otherwise returns it, priced now.

  - `slug` (string, in the path, required)

### GET /cart/unsubscribe

`GET /api/v1/stores/{slug}/cart/unsubscribe`

Stop cart reminders (link in the email, signed).

  - `slug` (string, in the path, required)

### POST /cart/unsubscribe

`POST /api/v1/stores/{slug}/cart/unsubscribe`

One-click unsubscribe from cart reminders, for mail apps.

  - `slug` (string, in the path, required)

### GET /email/unsubscribe

`GET /api/v1/stores/{slug}/email/unsubscribe`

Stop offers and reminders (link in the email, signed).

  - `slug` (string, in the path, required)

### POST /email/unsubscribe

`POST /api/v1/stores/{slug}/email/unsubscribe`

One-click unsubscribe, for mail apps.

  - `slug` (string, in the path, required)

### POST /carts

`POST /api/v1/stores/{slug}/carts`

Headless: start a cart held on the server: { items?: [{ id, qty }], coupon? }. Needs a publishable key (pk_…, from create_storefront_key) as Authorization: Bearer or x-publishable-key; its origins list decides which browsers may call. Returns the id and the priced cart.

  - `slug` (string, in the path, required)

### GET /carts/{id}

`GET /api/v1/stores/{slug}/carts/{id}`

Headless: the cart, priced now. Needs the publishable key it was made with.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required)

### PATCH /carts/{id}/lines

`PATCH /api/v1/stores/{slug}/carts/{id}/lines`

Headless: set quantities { items: [{ id, qty }] } (qty 0 removes a line) and/or { coupon } (null clears it). Returns the priced cart.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required)

### POST /carts/{id}/checkout

`POST /api/v1/stores/{slug}/carts/{id}/checkout`

Headless: place the order for the cart: { customer, method?: "cod", returnUrl?, shippingRate?, idempotencyKey? }. Items and coupon come from the cart, so a browser cannot change the price. Same answer as POST /checkout.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required)

### POST /checkout

`POST /api/v1/stores/{slug}/checkout`

Place an order: { items, customer, coupon?, method?: "cod", idempotencyKey?, returnUrl?, shippingRate? }. Online orders return what the payment provider's checkout needs.

  - `slug` (string, in the path, required)

### POST /checkout/verify

`POST /api/v1/stores/{slug}/checkout/verify`

Confirm an online payment: { orderId, paymentId?, signature? }.

  - `slug` (string, in the path, required)

### GET /orders/{ref}

`GET /api/v1/stores/{slug}/orders/{ref}`

A buyer's own order; needs ?email= matching the order. Includes its parcels (carrier, tracking, items) and notes the store made visible.

  - `slug` (string, in the path, required)
  - `ref` (string, in the path, required)

### GET /pay/{token}

`GET /api/v1/stores/{slug}/pay/{token}`

The page behind a draft order's payment link: what is being paid, and a Pay button. Single-use: it stops working once paid, and expires after 7 days.

  - `slug` (string, in the path, required)
  - `token` (string, in the path, required)

### POST /pay/{token}

`POST /api/v1/stores/{slug}/pay/{token}`

The Pay button: opens the payment gateway for that draft order.

  - `slug` (string, in the path, required)
  - `token` (string, in the path, required)

### POST /pay/{token}/verify

`POST /api/v1/stores/{slug}/pay/{token}/verify`

Razorpay's browser handler reports a payment here: { paymentId, signature }.

  - `slug` (string, in the path, required)
  - `token` (string, in the path, required)

### GET /pay/{token}/done

`GET /api/v1/stores/{slug}/pay/{token}/done`

Where the gateway sends the buyer back to; confirms the payment and shows the result.

  - `slug` (string, in the path, required)
  - `token` (string, in the path, required)

### GET /orders/{ref}/confirm

`GET /api/v1/stores/{slug}/orders/{ref}/confirm`

The page behind the confirmation link of a cash on delivery order; needs the signed ?token=.

  - `slug` (string, in the path, required)
  - `ref` (string, in the path, required)

### POST /orders/{ref}/confirm

`POST /api/v1/stores/{slug}/orders/{ref}/confirm`

Confirm a cash on delivery order (the button on that page).

  - `slug` (string, in the path, required)
  - `ref` (string, in the path, required)

### GET /orders/{ref}/returns

`GET /api/v1/stores/{slug}/orders/{ref}/returns`

A buyer's return requests on their order; needs ?email=.

  - `slug` (string, in the path, required)
  - `ref` (string, in the path, required)

### POST /orders/{ref}/returns

`POST /api/v1/stores/{slug}/orders/{ref}/returns`

Ask to return items: { email, lines: [{ id, qty }], reason? }. Needs the order's email; allowed for a few days after payment (commerce.returns.days, default 7).

  - `slug` (string, in the path, required)
  - `ref` (string, in the path, required)

### GET /invoice/{order}

`GET /api/v1/stores/{slug}/invoice/{order}`

Printable invoice or credit note; needs the signed ?t= from the buyer's link.

  - `slug` (string, in the path, required)
  - `order` (string, in the path, required)

### GET /orders/{ref}/invoice.pdf

`GET /api/v1/stores/{slug}/orders/{ref}/invoice.pdf`

The invoice as a PDF; needs ?email= and the signed ?token= from the buyer's link. ?credit=<refund id> for its credit note.

  - `slug` (string, in the path, required)
  - `ref` (string, in the path, required)

### GET /me/orders/{ref}/invoice.pdf

`GET /api/v1/stores/{slug}/me/orders/{ref}/invoice.pdf`

A signed-in member's own invoice as a PDF (Authorization: Bearer mt_…).

  - `slug` (string, in the path, required)
  - `ref` (string, in the path, required)

### GET /orders/{ref}/packing-slip.pdf

`GET /api/v1/stores/{slug}/orders/{ref}/packing-slip.pdf`

A packing slip, from the signed link get_packing_slip_link returns.

  - `slug` (string, in the path, required)
  - `ref` (string, in the path, required)

### GET /invoices/export.zip

`GET /api/v1/stores/{slug}/invoices/export.zip`

Every invoice and credit note of a period as PDFs with a register, from the signed link export_invoices returns.

  - `slug` (string, in the path, required)

### POST /webhooks/{provider}

`POST /api/v1/stores/{slug}/webhooks/{provider}`

Payment, refund and dispute events from razorpay, cashfree or stripe. Signed by the provider.

  - `slug` (string, in the path, required)
  - `provider` (string, in the path, required)

### POST /webhooks/github

`POST /api/v1/stores/{slug}/webhooks/github`

GitHub's push event for the store's connected repo: pulls the repo's changes. Signed with the webhook secret.

  - `slug` (string, in the path, required)

### GET /reviews

`GET /api/v1/stores/{slug}/reviews`

Approved reviews of a product, 20 a page: ?productId=<id>&cursor=. Returns { reviews, rating: { count, average }, next }.

  - `slug` (string, in the path, required)

### POST /reviews

`POST /api/v1/stores/{slug}/reviews`

Send a review for moderation: { product, name, rating, text, email? } as JSON, or multipart/form-data with up to 3 photos (JPEG, PNG or WebP, 5 MB each). The email that paid for the product gets a verified badge.

  - `slug` (string, in the path, required)

### GET /questions

`GET /api/v1/stores/{slug}/questions`

Approved questions and answers about a product: ?productId=<id>.

  - `slug` (string, in the path, required)

### POST /questions

`POST /api/v1/stores/{slug}/questions`

Ask about a product, held for the owner: { product, name, text }.

  - `slug` (string, in the path, required)

### POST /collect

`POST /api/v1/stores/{slug}/collect`

The storefront funnel beacon: { event: "product_view"|"add_to_cart"|"checkout_started" }. Send only with the shopper's consent where needed. Stores a daily count per country, nothing about the shopper.

  - `slug` (string, in the path, required)

### POST /leads

`POST /api/v1/stores/{slug}/leads`

Send an enquiry on a leads website.

  - `slug` (string, in the path, required)

### POST /forms/{collection}

`POST /api/v1/stores/{slug}/forms/{collection}`

Submit a collection's public form; held until the owner approves it.

  - `slug` (string, in the path, required)
  - `collection` (string, in the path, required)

### GET /collections/{collection}

`GET /api/v1/stores/{slug}/collections/{collection}`

Published entries of a collection that is open to the API.

  - `slug` (string, in the path, required)
  - `collection` (string, in the path, required)

### POST /members/code

`POST /api/v1/stores/{slug}/members/code`

Email a sign-in code to a store member.

  - `slug` (string, in the path, required)

### POST /members/verify

`POST /api/v1/stores/{slug}/members/verify`

Exchange the code for a member session.

  - `slug` (string, in the path, required)

### GET /members/me

`GET /api/v1/stores/{slug}/members/me`

The signed-in member.

  - `slug` (string, in the path, required)

### POST /members/me

`POST /api/v1/stores/{slug}/members/me`

Change the signed-in member's details.

  - `slug` (string, in the path, required)

### POST /members/logout

`POST /api/v1/stores/{slug}/members/logout`

End the member session.

  - `slug` (string, in the path, required)

### POST /newsletter

`POST /api/v1/stores/{slug}/newsletter`

Subscribe an email address; it must be confirmed from the email.

  - `slug` (string, in the path, required)

### GET /newsletter/confirm

`GET /api/v1/stores/{slug}/newsletter/confirm`

Confirm a subscription (link in the email).

  - `slug` (string, in the path, required)

### GET /newsletter/unsubscribe

`GET /api/v1/stores/{slug}/newsletter/unsubscribe`

Unsubscribe (link in the email).

  - `slug` (string, in the path, required)

### POST /chat

`POST /api/v1/stores/{slug}/chat`

Ask the store's shopping assistant.

  - `slug` (string, in the path, required)

### GET /chat.js

`GET /api/v1/stores/{slug}/chat.js`

The assistant's widget.

  - `slug` (string, in the path, required)

### POST /voice

`POST /api/v1/stores/{slug}/voice`

Speak to the shopping assistant.

  - `slug` (string, in the path, required)

### GET /robots.txt

`GET /api/v1/stores/{slug}/robots.txt`

robots.txt.

  - `slug` (string, in the path, required)

### GET /sitemap.xml

`GET /api/v1/stores/{slug}/sitemap.xml`

Sitemap.

  - `slug` (string, in the path, required)

### GET /products.xml

`GET /api/v1/stores/{slug}/products.xml`

Google Merchant Center feed.

  - `slug` (string, in the path, required)

### GET /llms.txt

`GET /api/v1/stores/{slug}/llms.txt`

What the store sells, for AI assistants.

  - `slug` (string, in the path, required)

### GET /md/*

`GET /api/v1/stores/{slug}/md/*`

Home and product pages as Markdown.

  - `slug` (string, in the path, required)

### POST /mcp

`POST /api/v1/stores/{slug}/mcp`

The shopper's MCP server: search, availability, delivery, quotes, checkout link, order status, return requests.

  - `slug` (string, in the path, required)

### GET /mcp

`GET /api/v1/stores/{slug}/mcp`

405: the server has no event stream.

  - `slug` (string, in the path, required)

## Platform

### POST /mcp

`POST /mcp`

The owner's MCP server. Bearer ent_ token or OAuth.

### GET /mcp

`GET /mcp`

405: the server has no event stream.

### GET /api/v1/openapi.json

`GET /api/v1/openapi.json`

This API, as OpenAPI 3.1.

### GET /api/v1/agent-guide.md

`GET /api/v1/agent-guide.md`

The guide for AI agents.

### GET /.well-known/oauth-protected-resource

`GET /.well-known/oauth-protected-resource`

OAuth: protected resource metadata.

### GET /.well-known/oauth-protected-resource/mcp

`GET /.well-known/oauth-protected-resource/mcp`

OAuth: protected resource metadata for /mcp.

### GET /.well-known/oauth-authorization-server

`GET /.well-known/oauth-authorization-server`

OAuth: server metadata.

### POST /oauth/register

`POST /oauth/register`

OAuth: register a client.

### POST /oauth/token

`POST /oauth/token`

OAuth: exchange or refresh a token.

### POST /oauth/device

`POST /oauth/device`

The developer CLI: start a device-code login. Returns a code for the owner to approve at /cli/authorize.

### POST /oauth/device/token

`POST /oauth/device/token`

The developer CLI: collect the store keys once the owner approved (400 authorization_pending until then).

### GET /api/auth/*

`GET /api/auth/*`

Sign-in (Better Auth).

### POST /api/auth/*

`POST /api/auth/*`

Sign-in (Better Auth).

### POST /api/projects

`POST /api/projects`

Create a project (the CLI).

### POST /api/projects/{slug}/deploy

`POST /api/projects/{slug}/deploy`

Deploy a project (the CLI).

  - `slug` (string, in the path, required)

### GET /projects/{slug}/admin/api/live

`GET /projects/{slug}/admin/api/live`

Live data for a project's dashboard.

  - `slug` (string, in the path, required)

### POST /api/app/device

`POST /api/app/device`

Register the owner's iPhone for notifications.

### POST /webhooks/billing

`POST /webhooks/billing`

Subscription payments, signed by Cashfree.

### GET /media/{store}/{file}

`GET /media/{store}/{file}`

An uploaded image or video.

  - `store` (string, in the path, required)
  - `file` (string, in the path, required)

### GET /feeds/{token}/{file}

`GET /feeds/{token}/{file}`

A sales channel's product feed (google.xml, meta.csv, whatsapp.csv, catalogue.json, catalogue.csv), at the address connect_channel returns.

  - `token` (string, in the path, required)
  - `file` (string, in the path, required)
