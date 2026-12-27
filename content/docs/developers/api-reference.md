---
title: API reference
description: All 577 endpoints: the owner API, the public storefront API and the platform.
group: Developers
order: 3
lastReviewed: 2026-12-27
tags: [developers, api, ai]
---

All 577 endpoints, at `https://app.enterprised.app`. The same list as [OpenAPI](https://app.enterprised.app/api/v1/openapi.json). Money is in paise unless a field says rupees.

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

## Projects

### list_project_users

`GET /api/v1/stores/{slug}/admin/projects/{project}/users` · full access key

The people who signed in to a project's app with its built-in sign-in: email, whether disabled, when they joined and were last seen.

  - `slug` (string, in the path, required)
  - `project` (string, in the path, required): The project's address (slug), from list_projects

### disable_project_user

`POST /api/v1/stores/{slug}/admin/projects/{project}/users/{id}/disable` · full access key

Stop a user of a project's app from signing in, and sign them out everywhere. Pass disabled false to let them back in.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `project` (string, in the path, required): The project's address (slug), from list_projects
  - `id` (string, in the path, required): User id from list_project_users
  - `disabled` (boolean): Default true

### delete_project_user

`DELETE /api/v1/stores/{slug}/admin/projects/{project}/users/{id}` · full access key · can't be undone

Delete a user of a project's app and their sessions. They can sign up again with the same email.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `project` (string, in the path, required): The project's address (slug), from list_projects
  - `id` (string, in the path, required): User id from list_project_users

## Branches

### list_branches

`GET /api/v1/stores/{slug}/admin/branches` · full access key

Branches and pull requests with their status: open, review (waiting for the owner), changes (sent back: read note, push a fix, open it again), merged, closed.

  - `slug` (string, in the path, required)
  - `status` (`open` or `review` or `changes` or `merged` or `closed`, query)

### create_branch

`POST /api/v1/stores/{slug}/admin/branches` · full access key

Start a branch to work on the store's files without touching the store. Then push_to_branch and open_pull_request.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required): e.g. Dark mode

### list_branch_activity

`GET /api/v1/stores/{slug}/admin/branch-activity` · full access key

What happened on branches, newest first: started, pushed, ready for review, accepted, sent back, closed.

  - `slug` (string, in the path, required)
  - `limit` (number, query): Default 100, at most 300

### get_branch

`GET /api/v1/stores/{slug}/admin/branches/{id}` · full access key

One branch: the owner's note if it was sent back, check results, and each file's line diff, with conflict true if main changed it since.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Branch id from list_branches or create_branch

### push_to_branch

`POST /api/v1/stores/{slug}/admin/branches/{id}/push` · full access key

Put files on a branch. files maps a path to its whole new content; remove lists paths to delete. message says what you did. Nothing changes in the store.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Branch id from list_branches or create_branch
  - `files` (object): { path: content }
  - `remove` (array): Paths to delete
  - `message` (string)

### open_pull_request

`POST /api/v1/stores/{slug}/admin/branches/{id}/pull-request` · full access key

Ask the owner to review a branch. Runs the release checks. Say in description what changes for the shopper, in plain words. Only the owner can accept it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Branch id from list_branches or create_branch
  - `title` (string)
  - `description` (string)

### close_branch

`POST /api/v1/stores/{slug}/admin/branches/{id}/close` · full access key

Give up a branch without merging it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Branch id from list_branches or create_branch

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

Themes a store can be created with or switched to: id, name, description. Pass an id to set_theme (or create_store).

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

The store's plan (free, starter, growth, scale), billing currency and interval, status and when it is paid until. Use before suggesting an upgrade; changing plan is the owner's, in the dashboard.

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

### get_traffic

`GET /api/v1/stores/{slug}/admin/usage/hourly` · full access key

Requests, server errors (5xx) and API calls per hour for the last day (up to 168 hours), with totals, the error rate and any anomalies the platform flagged (an error rate of 20% or more, or a sudden jump in requests). Counted, not estimated; latency is not measured yet.

  - `slug` (string, in the path, required)
  - `hours` (number, query): How many hours back. Default 24, at most 168.

### get_rate_limits

`GET /api/v1/stores/{slug}/admin/usage/limits` · full access key

The store's request limits per minute for each class (read: storefront reads; write: cart, checkout and forms; admin: API-key calls), what this minute has used, how many requests were refused today, and the busiest API keys. Over a limit, a call gets 429 with Retry-After; every response carries X-RateLimit-Limit, -Remaining and -Reset. Check this to back off before a limit.

  - `slug` (string, in the path, required)

### get_context

`GET /api/v1/stores/{slug}/admin/context` · full access key

Start here. This store's plan, this month's use against it, request limits, connected integrations (names only), test mode, custom domains, and nextSteps: the operations worth doing next, worked out from what is missing. Over MCP, call it with no slug for who the token is and every store and project it reaches.

  - `slug` (string, in the path, required)

### get_dashboard

`GET /api/v1/stores/{slug}/admin/dashboard` · full access key

The dashboard as data: the store's widgets (stat, chart, top-products, recent-orders and the data-* ones) each with its computed value, daily series or rows, as the admin shows them. Money is in minor units of the store's currency. Setup widgets are left out.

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
  - `name` (`sales` or `products` or `customers` or `channels` or `markets` or `payments` or `discounts` or `returns` or `funnel` or `stock` or `profit` or `margins` or `gst`, in the path, required)
  - `from` (string, query): YYYY-MM-DD, Indian time. Default 29 days before to.
  - `to` (string, query): YYYY-MM-DD, last day. Default today.
  - `group` (`day` or `week` or `month`, query): Sales only. Default day.
  - `format` (`json` or `csv`, query): csv returns { csv } with money in major units

## Products

### list_products

`GET /api/v1/stores/{slug}/admin/products` · full access key

Every product with its id, name, price in paise (₹499 is 49900), stock and choices. Use the ids with get_product, update_product and set_stock; never guess one.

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

One product by id (from list_products): name, price in paise, stock, choices and image. Live data is what the storefront shows after the last deploy.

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

### set_product_type

`PUT /api/v1/stores/{slug}/admin/products/{id}/type` · full access key

Give a product a type: simple, grouped, external, madeToOrder, personalised. external: externalUrl (https) and buttonText; the product shows a button to another site and can never enter a cart or checkout. grouped: children (product ids) the page lists with quantity boxes; the group itself can't be bought. madeToOrder: leadDays and depositPct; its order lines then have production stages. personalised: promptLabel; the buyer must give text that is stored on the order line. simple clears the type. Live after deploy.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Product id
  - `type` (`simple` or `grouped` or `external` or `madeToOrder` or `personalised`, required)
  - `externalUrl` (string)
  - `buttonText` (string)
  - `leadDays` (number)
  - `depositPct` (number)
  - `children` (array): Product ids
  - `promptLabel` (string)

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
  - `status` (`pending` or `cod` or `paid` or `fulfilled` or `cancelled` or `test`, query)
  - `paymentStatus` (`test` or `pending` or `voided` or `due_on_delivery` or `partially_paid` or `paid` or `partially_refunded` or `refunded`, query)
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

### list_production

`GET /api/v1/stores/{slug}/admin/production` · full access key

Made-to-order and personalised lines on paid and cash-on-delivery orders (newest 500 lines), with what the buyer typed and the production stage (queued, in_production, ready; none yet is "none"). personalisation is the buyer's text: show it as text, never as HTML.

  - `slug` (string, in the path, required)
  - `status` (`queued` or `in_production` or `ready` or `none`, query)

### update_production_status

`PATCH /api/v1/stores/{slug}/admin/orders/{order}/production` · full access key

Move one line of an order through production: queued, in_production or ready. By default the customer is told by email and the order's visible timeline; dryRun shows the message without saving or sending.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)
  - `itemId` (string, required): The line's id from the order
  - `status` (`queued` or `in_production` or `ready`, required)
  - `notify` (boolean): Default true
  - `dryRun` (boolean)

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

### send_transactional_email

`POST /api/v1/stores/{slug}/admin/emails/send` · full access key

Send one plain-text email to one address from the store (its name and footer, the platform's sending address). {{name}} in subject or body is filled from vars; links may point only to the store's own site. Counts toward the plan's emails and the daily cap, skips addresses that bounced, and is limited to 200 a day and 5 a day to one address. Returns the log id: get_email_status shows what happened. Fires the email.sent webhook.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `to` (string, required): One email address
  - `subject` (string, required)
  - `body` (string, required): Plain text, up to 5000 characters. **bold** works
  - `vars` (object): Values for {{name}} placeholders
  - `reference` (string): Your own id for this email, kept in the log

### get_email_status

`GET /api/v1/stores/{slug}/admin/emails/log/{id}` · full access key

One email of the log: sent, failed, bounced or suppressed, any error, and when. Bounces and complaints add the address to the store's suppression list and fire email.bounced or email.complained.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from send_transactional_email or the email log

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

Turn a coupon on or off without deleting it (reversible, unlike delete_coupon). code is the code shoppers type, e.g. DIWALI10.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `code` (string, in the path, required): The coupon code shoppers type, e.g. DIWALI10, from list_coupons
  - `active` (boolean, required): true: shoppers can use it; false: checkout rejects it

### delete_coupon

`DELETE /api/v1/stores/{slug}/admin/coupons/{code}` · full access key · can't be undone

Delete a coupon for good; orders that used it keep their discount. To pause it instead use set_coupon_active.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `code` (string, in the path, required): The coupon code, e.g. DIWALI10, from list_coupons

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

Whether Delhivery delivery reaches a pincode, and offers COD there. Courier delivery, not your own local delivery areas.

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

List blog posts or standalone pages with their ids and status (draft or published). Read one in full with get_post.

  - `slug` (string, in the path, required)
  - `type` (`post` or `page`, query, required): post: a dated blog article. page: a standalone page such as About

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

Approve (shows on the product page after deploy) or reject a shopper's question. id from list_questions.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `status` (`pending` or `approved` or `rejected`, required): approved: shown publicly; rejected: hidden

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

### create_lead

`POST /api/v1/stores/{slug}/admin/lead-inbound` · full access key

Add an enquiry from another system (ad form, phone, WhatsApp bot). Send an `idempotencyKey` and a retry returns the same lead; the same phone or email within 24 hours returns the earlier lead instead of a duplicate.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required)
  - `phone` (string)
  - `email` (string)
  - `company` (string)
  - `service` (string)
  - `city` (string)
  - `message` (string)
  - `source` (string): Where it came from, e.g. meta-ads
  - `idempotencyKey` (string)

### list_leads

`GET /api/v1/stores/{slug}/admin/leads` · full access key

Enquiries from a leads website, newest first, with stage, owner, value and source. Flagged spam is left out (list_spam_leads). Pass nextCursor back as cursor for older ones.

  - `slug` (string, in the path, required)
  - `stage` (string, query): Stage id from list_stages
  - `assignee` (string, query)
  - `source` (string, query): e.g. google / cpc / spring, or a referrer host, or direct
  - `service` (string, query)
  - `city` (string, query)
  - `q` (string, query): Part of a name, phone, email or message
  - `tag` (string, query)
  - `updatedSince` (number, query): Only leads changed after this unix time: poll with it
  - `cursor` (number, query): nextCursor of the last answer
  - `limit` (number, query): Default 100, at most 500

### get_lead

`GET /api/v1/stores/{slug}/admin/leads/{id}` · full access key

One enquiry with its timeline (every note, call, stage change and assignment, with who did it) and its stage history.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### update_lead

`PATCH /api/v1/stores/{slug}/admin/leads/{id}` · full access key

Move an enquiry along (status: new, contacted, won, lost: use move_lead for custom stages and lost reasons) or set its note.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `status` (string)
  - `note` (string)

### delete_lead

`DELETE /api/v1/stores/{slug}/admin/leads/{id}` · full access key · can't be undone

Delete an enquiry and its timeline.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### add_lead_note

`POST /api/v1/stores/{slug}/admin/leads/{id}/events` · full access key

Add to a lead's timeline: a note, or a call, message or quote you made (kind: note, call, message, quote). The first one counts as the first response.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `kind` (`note` or `call` or `message` or `quote`): Default note
  - `detail` (string, required): What happened

### tag_lead

`POST /api/v1/stores/{slug}/admin/leads/{id}/tags` · full access key

Add or remove tags on a lead.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `add` (array): Tags to add
  - `remove` (array): Tags to remove

### assign_lead

`POST /api/v1/stores/{slug}/admin/leads/{id}/assign` · full access key

Give a lead to a person (a name; null to unassign). dryRun shows the change only.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `assignee` (string or null): Who looks after it
  - `dryRun` (boolean): true: show what would change, change nothing

### list_spam_leads

`GET /api/v1/stores/{slug}/admin/leads-spam` · full access key

Enquiries the spam check flagged, with the score and the reasons. They never email the owner and aren't in list_leads. Nothing is deleted automatically.

  - `slug` (string, in the path, required)
  - `cursor` (number, query)
  - `limit` (number, query)

### mark_not_spam

`POST /api/v1/stores/{slug}/admin/leads/{id}/not-spam` · full access key

Move a flagged enquiry into the normal list.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### list_stages

`GET /api/v1/stores/{slug}/admin/pipeline/stages` · full access key

The pipeline in order: each stage's id, name, type (open, won, lost) and how many leads are in it.

  - `slug` (string, in the path, required)

### save_stages

`PUT /api/v1/stores/{slug}/admin/pipeline/stages` · full access key

Replace the pipeline with this ordered list. A stage keeps its leads when its name stays; renamed or removed stages must be empty first. At least one open, one won and one lost stage.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `stages` (array, required): [{ "name": "Site visit", "type": "open" }, …] type is open, won or lost

### list_lost_reasons

`GET /api/v1/stores/{slug}/admin/pipeline/lost-reasons` · full access key

The reasons a lead can be lost for.

  - `slug` (string, in the path, required)

### save_lost_reasons

`PUT /api/v1/stores/{slug}/admin/pipeline/lost-reasons` · full access key

Replace the list of lost reasons (1 to 20). A reason already used by a lead stays.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `reasons` (array, required): Labels, in order

### move_lead

`POST /api/v1/stores/{slug}/admin/leads/{id}/stage` · full access key

Move a lead to a stage. A lost stage needs lostReasonId; value (paise) records the deal. Moving to the stage it is in changes nothing, so it is safe to repeat. dryRun shows the move only.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `stageId` (string, required): From list_stages
  - `lostReasonId` (string): From list_lost_reasons, needed for a lost stage
  - `value` (number): Deal value in paise
  - `dryRun` (boolean): true: show what would change, change nothing

### bulk_move_leads

`POST /api/v1/stores/{slug}/admin/leads/bulk` · full access key

Move up to 100 leads to one stage. dryRun says how many would change. Refused as a whole if any move is not allowed.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `ids` (array, required): Lead ids
  - `stageId` (string, required)
  - `lostReasonId` (string)
  - `value` (number)
  - `dryRun` (boolean): true: show what would change, change nothing

### get_stage_times

`GET /api/v1/stores/{slug}/admin/pipeline/times` · full access key

How long leads spend in each stage on average, from the recorded stage history of the last days.

  - `slug` (string, in the path, required)
  - `days` (number, query): Default 30

### list_contacts

`GET /api/v1/stores/{slug}/admin/contacts` · full access key

People who sent enquiries, once each, with how many enquiries they sent.

  - `slug` (string, in the path, required)

### find_contact

`GET /api/v1/stores/{slug}/admin/contacts/find` · full access key

Find a person by phone or email, with all their enquiries. contact is null when nobody matches.

  - `slug` (string, in the path, required)
  - `phone` (string, query)
  - `email` (string, query)

### get_contact

`GET /api/v1/stores/{slug}/admin/contacts/{id}` · full access key

One person with all their enquiries.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### merge_contacts

`POST /api/v1/stores/{slug}/admin/contacts/{id}/merge` · full access key · can't be undone

Fold the contact `from` into this one: its enquiries and their history move here, and it stays as a record pointing at the survivor. dryRun says how many enquiries would move. Not undone through the API.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): The contact that stays
  - `from` (string, required): The duplicate
  - `dryRun` (boolean): true: show what would change, change nothing

### list_tasks

`GET /api/v1/stores/{slug}/admin/tasks` · full access key

Open follow-up tasks by due time. due=today also includes what is overdue; done=true lists finished ones.

  - `slug` (string, in the path, required)
  - `assignee` (string, query)
  - `due` (`today` or `overdue` or `all`, query)
  - `done` (boolean, query)
  - `leadId` (string, query)

### create_task

`POST /api/v1/stores/{slug}/admin/tasks` · full access key

A follow-up (kind: call, visit, quote, other) due at a unix time, optionally on a lead. It goes to the lead's owner unless assignee is given.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `title` (string, required)
  - `kind` (`call` or `visit` or `quote` or `other`)
  - `dueAt` (number, required): Unix seconds
  - `leadId` (string)
  - `assignee` (string)
  - `notes` (string)

### update_task

`PATCH /api/v1/stores/{slug}/admin/tasks/{id}` · full access key

Mark a task done (done: true), snooze it (a new dueAt) or give it to someone.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `done` (boolean)
  - `dueAt` (number)
  - `assignee` (string)

### list_overdue_leads

`GET /api/v1/stores/{slug}/admin/sla/overdue` · full access key

Leads nobody has acted on yet (no note, call, assignment or move by staff) older than `minutes`.

  - `slug` (string, in the path, required)
  - `minutes` (number, query): Default 60

### get_sla_report

`GET /api/v1/stores/{slug}/admin/sla/report` · full access key

First response time over the last days: leads, answered, answered within the target, still waiting past it, and the average wait. The first staff action on a lead is its first response.

  - `slug` (string, in the path, required)
  - `minutes` (number, query): Target, default 60
  - `days` (number, query): Default 30

### get_routing

`GET /api/v1/stores/{slug}/admin/routing` · full access key

The rules that give new leads an owner, in order. The first rule whose conditions all match picks the assignee who was given a lead longest ago.

  - `slug` (string, in the path, required)

### set_routing

`PUT /api/v1/stores/{slug}/admin/routing` · full access key

Replace the rules. Each: { conditions: { service?, city?, source? }, assignees: [names] }. A lead no rule matches stays unassigned. There are no staff accounts yet, so assignees are plain names.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `rules` (array, required): Ordered rules

### list_lead_forms

`GET /api/v1/stores/{slug}/admin/lead-forms` · full access key

The store's lead forms with fields, public key and allowed sites. Public: POST /forms/lead/{slug}; embed: GET /embed/form/{publicKey}.js.

  - `slug` (string, in the path, required)

### create_lead_form

`POST /api/v1/stores/{slug}/admin/lead-forms` · full access key

Make a form. fields: [{ key, label, type (text, textarea, phone, email, number, date, select, checkbox), required?, options? (select), step? (1 to 5, for multi-step), showIf? { key, equals } }]. Needs a name field and a phone or email field; keys name, phone, email, company, service, city, message fill the lead's own columns, others are kept on the timeline. allowedOrigins (https sites, space or comma separated) lets other sites embed it; empty means only the store's own site. dryRun checks the fields and saves nothing.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required)
  - `fields` (array, required)
  - `settings` (object): { thanks?, redirect? (https) }
  - `allowedOrigins` (string)
  - `dryRun` (boolean): true: show what would change, change nothing

### update_lead_form

`PATCH /api/v1/stores/{slug}/admin/lead-forms/{id}` · full access key

Replace a form's fields and settings (send them all). active: false switches it off.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `name` (string, required)
  - `fields` (array, required)
  - `settings` (object)
  - `allowedOrigins` (string)
  - `active` (boolean)

### delete_lead_form

`DELETE /api/v1/stores/{slug}/admin/lead-forms/{id}` · full access key · can't be undone

Delete a form. Its enquiries stay.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

## Automation

### list_events

`GET /api/v1/stores/{slug}/admin/events` · full access key

Everything that happened in the store (orders, refunds, returns, products, stock, customers, leads…), oldest first, kept 30 days. Pass the returned cursor as `after` next time to get only what is new: poll this and you miss nothing.

  - `slug` (string, in the path, required)
  - `after` (number, query): Cursor from the last call. Leave out to start from the oldest kept.
  - `type` (`order.created` or `order.paid` or `order.updated` or `order.cancelled` or `order.fulfilled` or `order.refunded` or `refund.created` or `refund.processed` or `refund.failed` or `return.requested` or `return.approved` or `return.rejected` or `return.refunded` or `dispute.created` or `dispute.updated` or `cart.abandoned` or `product.created` or `product.updated` or `product.deleted` or `inventory.low` or `inventory.out` or `inventory.adjusted` or `customer.created` or `customer.updated` or `entry.created` or `lead.created` or `member.created` or `newsletter.subscribed` or `release.live` or `release.failed` or `release.rolled_back` or `revision.created` or `email.bounced` or `email.sent` or `email.complained`, query)
  - `limit` (number, query): Default 100, at most 200

### replay_events

`POST /api/v1/stores/{slug}/admin/events/replay` · full access key · can't be undone

Send past events to webhooks again, e.g. after an outage or to fill a new integration. from and to are event seq numbers from list_events. Event ids are unchanged, so receivers can skip ones they have. At most 1000 deliveries a call.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `from` (number, required): First seq
  - `to` (number): Last seq. Leave out for all since.
  - `webhook` (string): Only this webhook id

### replay_event

`POST /api/v1/stores/{slug}/admin/events/{id}/replay` · full access key · can't be undone

Send one event to its subscribed webhooks again. Same event id, so receivers can skip it if they have it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Event id from list_events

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
  - `events` (array, required): "*" for everything, or from: order.created, order.paid, order.updated, order.cancelled, order.fulfilled, order.refunded, refund.created, refund.processed, refund.failed, return.requested, return.approved, return.rejected, return.refunded, dispute.created, dispute.updated, cart.abandoned, product.created, product.updated, product.deleted, inventory.low, inventory.out, inventory.adjusted, customer.created, customer.updated, entry.created, lead.created, member.created, newsletter.subscribed, release.live, release.failed, release.rolled_back, revision.created, email.bounced, email.sent, email.complained

### update_webhook

`PATCH /api/v1/stores/{slug}/admin/webhooks/{id}` · full access key

Change a webhook's events, or pause it. A paused one holds its deliveries until resumed.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `events` (array): "*" for everything, or from: order.created, order.paid, order.updated, order.cancelled, order.fulfilled, order.refunded, refund.created, refund.processed, refund.failed, return.requested, return.approved, return.rejected, return.refunded, dispute.created, dispute.updated, cart.abandoned, product.created, product.updated, product.deleted, inventory.low, inventory.out, inventory.adjusted, customer.created, customer.updated, entry.created, lead.created, member.created, newsletter.subscribed, release.live, release.failed, release.rolled_back, revision.created, email.bounced, email.sent, email.complained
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

### get_git_remote

`GET /api/v1/stores/{slug}/admin/git` · full access key

The store's own git remote: its URL, branches, the clone command, who can push, the rules and limits, and the latest pushes. Use a store key (sk_…) as the password; a read-only key can clone and fetch. Dashboard edits appear as commits on main. A push to main writes the files as one History revision (source git) and starts a release; other branches are stored, not released. store.json, secrets, orders and customers are never in git.

  - `slug` (string, in the path, required)

### list_git_pushes

`GET /api/v1/stores/{slug}/admin/git/pushes` · full access key

Every push to the store's git remote, newest first: who (the key's name), which branch, from and to which commit, whether it was accepted and why not.

  - `slug` (string, in the path, required)
  - `limit` (number, query): Default 50, at most 200

### delete_git_branch

`DELETE /api/v1/stores/{slug}/admin/git/branches` · full access key · can't be undone

Delete a branch of the store's git remote. main can't be deleted. A deleted branch's commits are gone from the remote.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, query, required): Branch name without refs/heads/, e.g. new-header

### list_github_events

`GET /api/v1/stores/{slug}/admin/github/events` · full access key

What GitHub's webhook sent for the connected repo and what was done: pulled, ignored, replay (a repeated delivery id, not acted on again) or failed.

  - `slug` (string, in the path, required)
  - `limit` (number, query): Default 50, at most 200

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

### invite_org_staff

`POST /api/v1/stores/{slug}/admin/orgs/{id}/staff` · full access key

Invite one person (or an agency) to every store in the organisation with a preset (developer, designer, marketer). They get an emailed link; accepting gives them one key per store, limited by the preset's role, ending after expiresInDays (default 30). Revoke any time with revoke_collaborator on each store. dryRun lists the stores and what the role allows.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Organisation id
  - `email` (string, required)
  - `preset` (`developer` or `designer` or `marketer`, required)
  - `expiresInDays` (number): 1 to 365, default 30
  - `name` (string): Their name, shown in the trail
  - `agency` (string): Their agency, shown in the trail
  - `dryRun` (boolean): true: show what would change, change nothing

### invite_collaborator

`POST /api/v1/stores/{slug}/admin/collaborators` · full access key

Give a developer, designer or marketer (or an agency) access to this store without sharing a password. They get an emailed link (7 days); accepting makes a key limited by the preset's role and ending after expiresInDays (default 30, at most 365). The key never reaches billing, secrets or access settings by default. Everything they do is in the audit trail under their name. dryRun shows the role's permissions.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `email` (string, required)
  - `preset` (`developer` or `designer` or `marketer`, required): developer: code and content; designer: content and read-only code; marketer: discounts, emails and content
  - `expiresInDays` (number): 1 to 365, default 30
  - `name` (string): Their name, shown in the trail
  - `agency` (string): Their agency, shown in the trail
  - `dryRun` (boolean): true: show what would change, change nothing

### list_collaborators

`GET /api/v1/stores/{slug}/admin/collaborators` · full access key

People and agencies invited to this store: pending and active, with their preset, when access ends and when they accepted.

  - `slug` (string, in the path, required)

### revoke_collaborator

`DELETE /api/v1/stores/{slug}/admin/collaborators/{id}` · full access key · can't be undone

End a collaborator's access now: their key stops working on its next call. A pending invitation can no longer be accepted. To give access back, invite again.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): From list_collaborators
  - `dryRun` (boolean, query): true: show what would change, change nothing

### start_store_transfer

`POST /api/v1/stores/{slug}/admin/transfer` · full access key · can't be undone

Hand this store to someone else. They get an emailed link (7 days) and must sign in with that address to accept. On accepting: every API key of the store is deleted and every collaborator revoked, so the new owner starts clean. The store, its data and its billing settings move with it. Until then you can cancel with cancel_store_transfer.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `email` (string, required): The new owner's email; they need an Enterprised account with it
  - `dryRun` (boolean): true: show what would change, change nothing

### cancel_store_transfer

`DELETE /api/v1/stores/{slug}/admin/transfer` · full access key

Cancel the transfer that is waiting for the new owner.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)

### grant_support_access

`POST /api/v1/stores/{slug}/admin/support-access` · full access key

Let one Enterprised support person look at this store for a limited time, with a reason. It ends by itself (default 24 hours, at most 7 days) and shows in the organisation trail. Revoke it any time with revoke_support_access.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `staffId` (string, required): The support person's id, as they give it to you
  - `reason` (string, required): Why, 5 to 300 characters
  - `hours` (number): 1 to 168, default 24
  - `dryRun` (boolean): true: show what would change, change nothing

### revoke_support_access

`DELETE /api/v1/stores/{slug}/admin/support-access/{id}` · full access key

End a support access grant now.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): From list_support_access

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

A rule: when an event happens (trigger), and every condition holds, run the actions. Or on a clock: give schedule instead of trigger, e.g. { kind: "daily", at: "09:00" }, { kind: "weekly", days: ["fri"], at: "18:00" }, { kind: "monthly", day: 1, at: "10:00" } or { kind: "interval", minutes: 15 } (at least 5), in timezone (default Asia/Kolkata). A scheduled rule has no conditions, runs once if it was late (never a backlog), at most 10 per store, and {{scheduledFor}}, {{ranAt}} and {{store}} fill in its actions. test_automation lists its next five times. It only acts on events after it is made. Event data is as list_events returns it. Conditions: [{ field: "total", is: "gte", value: 1000000 }]; field is a path into the event data (customer.email), is is one of eq, ne, gt, gte, lt, lte, contains, in, exists; all must hold. Actions: { type: "op", name: "tag_orders", args: {...} } calls any operation that can be undone (not automations); { type: "webhook", url } posts the event to an https address; { type: "email_owner", subject, body } emails the store owner. {{field}} in args, subject and body is filled from the event. At most 5 actions (stops at the first failure), maxPerHour runs an hour (default 30), and an event the rule's own actions cause is not run again. Use test_automation to see what it would have done.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required)
  - `trigger` (`order.created` or `order.paid` or `order.updated` or `order.cancelled` or `order.fulfilled` or `order.refunded` or `refund.created` or `refund.processed` or `refund.failed` or `return.requested` or `return.approved` or `return.rejected` or `return.refunded` or `dispute.created` or `dispute.updated` or `cart.abandoned` or `product.created` or `product.updated` or `product.deleted` or `inventory.low` or `inventory.out` or `inventory.adjusted` or `customer.created` or `customer.updated` or `entry.created` or `lead.created` or `member.created` or `newsletter.subscribed` or `release.live` or `release.failed` or `release.rolled_back` or `revision.created` or `email.bounced` or `email.sent` or `email.complained`): An event type, as in list_events. Leave out when using schedule
  - `schedule` (object): { kind: interval, minutes } | { kind: daily, at: HH:MM } | { kind: weekly, days: [0-6 or mon..sun], at } | { kind: monthly, day: 1-31, at }, plus optional timezone
  - `conditions` (array): [{ field, is, value }]
  - `actions` (array, required): [{ type, … }] as described above
  - `maxPerHour` (number): 1 to 120, default 30
  - `enabled` (boolean): Default true

### list_automations

`GET /api/v1/stores/{slug}/admin/automations` · full access key

Automation rules with whether they are on, when they last ran, how often today, and for scheduled rules the schedule and nextRunAt (unix seconds).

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

## Lead follow-up

### create_followup_flow

`POST /api/v1/stores/{slug}/admin/lead-flows` · full access key

A timed email sequence for new enquiries: step 1 goes `afterMinutes` after the enquiry arrives (0 = within a minute), each next step that many minutes after the one before. It stops by itself when the lead's status becomes one of stopOn (default contacted, won, lost), after maxPerLead messages, when the address unsubscribed or bounced, or has no email. Sends are held outside the quiet hours (default 21:00 to 08:00 at tzOffsetMin, 330 = India; set quietStart equal to quietEnd for none, as in the instant reply). A step with marketing: true needs a recorded consent for the address. Variables: {{name}} (first name), {{fullName}}, {{service}}, {{city}}, {{store}}. Every mail has an unsubscribe link. Starts off: use set_followup_flow_active. Applies only to enquiries that arrive after it is switched on. See list_followup_templates.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required)
  - `steps` (array, required): [{ afterMinutes, subject, body, marketing? }], 1 to 6
  - `stopOn` (array): Statuses that end a run
  - `maxPerLead` (number): Most messages to one lead, default the number of steps up to 3
  - `quietStart` (number): Hour 0-23
  - `quietEnd` (number): Hour 0-23
  - `tzOffsetMin` (number): Minutes from UTC of the leads' time zone, default 330

### list_followup_flows

`GET /api/v1/stores/{slug}/admin/lead-flows` · full access key

The store's follow-up flows.

  - `slug` (string, in the path, required)

### list_followup_templates

`GET /api/v1/stores/{slug}/admin/lead-flows/templates` · full access key

Ready-made flows to pass to create_followup_flow: reply in 1 minute, remind after 2 days.

  - `slug` (string, in the path, required)

### set_followup_flow_active

`PATCH /api/v1/stores/{slug}/admin/lead-flows/{id}` · full access key

Switch a flow on or off. On: it starts from now and writes to enquiries that arrive after. Off: runs in progress stop.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `active` (boolean, required)

### delete_followup_flow

`DELETE /api/v1/stores/{slug}/admin/lead-flows/{id}` · full access key · can't be undone

Delete a flow, its runs and its log.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### preview_followup_flow

`GET /api/v1/stores/{slug}/admin/lead-flows/{id}/preview` · full access key

Dry run: which enquiries of the last 30 days the flow would write to and when the first message would go. Sends nothing.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### test_followup_flow

`POST /api/v1/stores/{slug}/admin/lead-flows/{id}/test` · full access key

Send the first step, with sample values, to the owner's own email address.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### list_followup_runs

`GET /api/v1/stores/{slug}/admin/lead-flows/runs` · full access key

What flows did: each run's step, status and why it stopped, and the log of messages sent or skipped (with the reason). Filter by flow or lead.

  - `slug` (string, in the path, required)
  - `flowId` (string, query)
  - `leadId` (string, query)
  - `limit` (number, query): Default 50, at most 200

### record_marketing_consent

`POST /api/v1/stores/{slug}/admin/lead-consent` · full access key

Record that an address agreed (or withdrew) to marketing email, with where it was given. Marketing steps are only sent to addresses with granted consent.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `address` (string, required): Email address
  - `granted` (boolean, required)
  - `source` (string): Where it was given, e.g. enquiry form checkbox, phone call

## Bookings

### list_booking_setup

`GET /api/v1/stores/{slug}/admin/booking/setup` · full access key

Bookable services (minutes, buffer, price and deposit in paise) and resources (weekly hours, time zone, lead time, whether bookings confirm at once).

  - `slug` (string, in the path, required)

### save_booking_service

`PUT /api/v1/stores/{slug}/admin/booking/services` · full access key

Add a service, or change one when id is given. minutes 5 to 480; bufferMin is kept free after it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string): Leave out to add
  - `name` (string, required)
  - `minutes` (number, required)
  - `bufferMin` (number)
  - `price` (number): Paise
  - `deposit` (number): Paise, shown to the customer; not collected automatically yet
  - `active` (boolean)

### save_booking_resource

`PUT /api/v1/stores/{slug}/admin/booking/resources` · full access key

Add a person, room or chair that can be booked, or change one when id is given. hours is weekly: { mon: [["09:00", "13:00"], ["14:00", "18:00"]], tue: [...] } in the resource's own time zone (IANA name, default Asia/Kolkata). autoConfirm false: bookings wait as requested until set_booking_status confirms them.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string): Leave out to add
  - `name` (string, required)
  - `hours` (object, required): Weekly hours
  - `timezone` (string)
  - `leadHours` (number): Least notice, default 2
  - `maxDays` (number): How far ahead, default 60
  - `autoConfirm` (boolean): Default true
  - `active` (boolean)

### get_availability

`GET /api/v1/stores/{slug}/admin/booking/availability` · full access key

Open start times for a service, up to 31 days, from every resource or one. Time zones and DST are handled; booked and blocked times are left out.

  - `slug` (string, in the path, required)
  - `serviceId` (string, query, required)
  - `resourceId` (string, query)
  - `from` (number, query): From, default now (unix seconds)
  - `to` (number, query): To, default a week on (unix seconds)

### create_booking

`POST /api/v1/stores/{slug}/admin/booking/bookings` · full access key

Book a slot for a customer (the owner or an agent on their behalf). The slot is taken atomically: if two calls ask for it, one gets 409. dryRun only says whether it is open. It makes a lead, so the pipeline and follow-ups see it. Returns the customer's manage token, shown once.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `serviceId` (string, required)
  - `resourceId` (string, required)
  - `startsAt` (number, required): Start, one of get_availability's (unix seconds)
  - `name` (string, required)
  - `phone` (string)
  - `email` (string)
  - `dryRun` (boolean)

### list_bookings

`GET /api/v1/stores/{slug}/admin/booking/bookings` · full access key

Bookings by start time, with service and resource. Filter by status, resource or time range.

  - `slug` (string, in the path, required)
  - `status` (`requested` or `confirmed` or `declined` or `cancelled` or `completed` or `no_show`, query)
  - `resourceId` (string, query)
  - `from` (number, query): From (unix seconds)
  - `to` (number, query): Until (unix seconds)
  - `limit` (number, query): Default 100, at most 500

### set_booking_status

`PATCH /api/v1/stores/{slug}/admin/booking/bookings/{id}` · full access key

Move a booking along: requested to confirmed, declined or cancelled; confirmed to cancelled, completed or no_show. Cancelled and declined free the slot at once. The customer is emailed on confirm and cancel.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `status` (`requested` or `confirmed` or `declined` or `cancelled` or `completed` or `no_show`, required)

### block_time

`POST /api/v1/stores/{slug}/admin/booking/blocks` · full access key

Block a resource for a time range (holiday, lunch, out of office). Existing bookings are not moved.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `resourceId` (string, required)
  - `fromAt` (number, required): From (unix seconds)
  - `toAt` (number, required): Until (unix seconds)
  - `note` (string)

### unblock_time

`DELETE /api/v1/stores/{slug}/admin/booking/blocks/{id}` · full access key

Remove a block made by block_time.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

## Lead reports

### get_lead_report

`GET /api/v1/stores/{slug}/admin/lead-reports` · full access key

Leads grouped by service, city, page, day or month with how many were contacted, won and lost and the win rate. Totals equal the lead list for the same dates. With spend from set_lead_spend: cost per lead and per win (paise). Says what is not recorded yet: source, response time, won value.

  - `slug` (string, in the path, required)
  - `by` (`service` or `city` or `page` or `day` or `month`, query, required)
  - `from` (number, query): From (unix seconds)
  - `to` (number, query): Until (unix seconds)

### best_sources

`GET /api/v1/stores/{slug}/admin/lead-reports/best` · full access key

Services, cities or pages ranked by win rate (3 or more leads each).

  - `slug` (string, in the path, required)
  - `by` (`service` or `city` or `page`, query, required)

### weekly_summary

`GET /api/v1/stores/{slug}/admin/lead-reports/weekly` · full access key

The last seven days against the seven before: leads, won, still new and the top service. Plain numbers for an agent to narrate.

  - `slug` (string, in the path, required)

### set_lead_spend

`PUT /api/v1/stores/{slug}/admin/lead-reports/spend` · full access key

What the owner spent on getting leads in a month, in paise, for cost per lead. An entry by the owner, not measured.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `month` (string, required): YYYY-MM
  - `amount` (number, required): Paise

## Lead privacy

### export_leads

`POST /api/v1/stores/{slug}/admin/lead-export` · full access key

Leads as CSV (default) or JSON for a date range. Name, phone, email, message, company and note are masked unless reveal is true, which needs a reason. Cells that start with = + - @ are made safe for spreadsheets. Every export is written to the access log. A key limited with set_lead_scope exports only its own leads.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `from` (number): From (unix seconds)
  - `to` (number): Until (unix seconds)
  - `format` (`csv` or `json`)
  - `reveal` (boolean)
  - `reason` (string): Why the details are needed, with reveal

### reveal_lead

`POST /api/v1/stores/{slug}/admin/leads/{id}/reveal` · full access key

One lead with its personal details, for a stated reason. Logged. (list_leads and get_lead return details unmasked for full-access keys; use export_leads for masked data.)

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `reason` (string, required)

### get_lead_access_log

`GET /api/v1/stores/{slug}/admin/lead-access-log` · full access key

Who exported or revealed leads and why, newest first. Append-only.

  - `slug` (string, in the path, required)
  - `limit` (number, query): Default 100, at most 500

### set_lead_scope

`PUT /api/v1/stores/{slug}/admin/lead-scope` · full access key

Limit what one key sees in lead reports and exports: all, service:<name>, city:<name> or assigned (needs lead assignment, not built yet, so it sees nothing). `actor` is the key's name. Does not yet limit list_leads or get_lead.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `actor` (string, required): Key name
  - `scope` (string, required)

### get_retention_policy

`GET /api/v1/stores/{slug}/admin/lead-retention` · full access key

How long leads are kept before they are anonymised or deleted. None by default.

  - `slug` (string, in the path, required)

### set_retention_policy

`PUT /api/v1/stores/{slug}/admin/lead-retention` · full access key · can't be undone

Anonymise (default) or delete leads older than leadMonths (3 to 120), checked daily. Name, contact details, message and note go; the lead's service, city, status and dates stay so reports add up. null turns it off. Not undoable for the leads it reaches.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `leadMonths` (number or null, required): Months, or null
  - `mode` (`anonymise` or `delete`)

### erase_lead

`POST /api/v1/stores/{slug}/admin/leads/{id}/erase` · full access key · can't be undone

Right to erasure for one lead: anonymises the lead and removes its follow-up runs, bookings' contact details, consent and event copies. dryRun lists everything affected. Without confirm: true nothing changes. Cannot be undone.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `dryRun` (boolean)
  - `confirm` (boolean)

## SEO pages

### count_seo_urls

`POST /api/v1/stores/{slug}/admin/seo/urls/count` · full access key

How many URLs a list of services and cities makes (services + cities + services x cities), before you save it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `services` (array, required): Names
  - `cities` (array, required): Names

### list_seo_urls

`GET /api/v1/stores/{slug}/admin/seo/urls` · full access key

Every service, city and service-in-city URL with whether it is indexable, its quality (0 to 100) and flags. URLs never audited show the current check.

  - `slug` (string, in the path, required)
  - `kind` (`service` or `city` or `pair`, query)
  - `indexable` (boolean, query)
  - `q` (string, query): Part of the path
  - `limit` (number, query): Default 200, at most 1000

### audit_seo_pages

`POST /api/v1/stores/{slug}/admin/seo/pages/audit` · full access key

Find thin pages (under 40 words the owner wrote: intro, FAQs and the notes on the service and city) and near copies of a sibling. Only service-in-city pages are judged. apply: true stores the result and sets flagged pages to noindex (and indexable ones back); without it nothing changes. Nothing is invented: a page gets longer only when the owner writes more (set_page_content).

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `apply` (boolean)

### set_page_content

`PUT /api/v1/stores/{slug}/admin/seo/pages` · full access key

Set the intro and FAQs of pages, or turn a page off (disabled: true: noindex and out of the sitemap shards), up to 200 at once. dryRun lists what would change. Text is stored as plain text and escaped when shown. Themes read it from GET /seo/page.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `pages` (array, required): [{ path: "/repair/pune", intro?, faqs?: [{ q, a }], disabled? }]
  - `dryRun` (boolean)

### prune_pages

`POST /api/v1/stores/{slug}/admin/seo/pages/prune` · full access key · can't be undone

Turn off the flagged pages that have almost no text (under 40 words). Without confirm: true it only lists them. Add redirects for them separately.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `confirm` (boolean)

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

### get_security_posture

`GET /api/v1/stores/{slug}/admin/security/posture` · full access key

The security checklist with pass, warn or fail for each check, what to do (fix names an operation), a percentage over the checks the app can measure and the top three actions. Checks it cannot measure yet say so and are left out of the percentage. It never claims the store is secure.

  - `slug` (string, in the path, required)

### list_security_notices

`GET /api/v1/stores/{slug}/admin/security/notices` · full access key

Security notices, newest first: a leaked key found (and frozen), a log drain that paused.

  - `slug` (string, in the path, required)

### mark_security_notices_read

`POST /api/v1/stores/{slug}/admin/security/notices/read` · full access key

Mark every security notice read.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)

### get_csp_settings

`GET /api/v1/stores/{slug}/admin/security/csp` · full access key

The Content Security Policy of the store's pages: mode (report: only reports violations, the default; enforce: the browser blocks them; off) and the extra hosts allowed for scripts, frames and connections. The store's own host, its payment provider and Turnstile are always allowed. Every page also gets nosniff, a referrer policy, a permissions policy and HSTS.

  - `slug` (string, in the path, required)

### set_csp_settings

`PUT /api/v1/stores/{slug}/admin/security/csp` · full access key

Change the policy mode and/or the extra hosts (https://host, no path; replaces the list). Start in report, read list_csp_reports, then enforce: enforcing can block a third-party script the page needs.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `mode` (`report` or `enforce` or `off`)
  - `hosts` (array): https://host entries, up to 20

### list_csp_reports

`GET /api/v1/stores/{slug}/admin/security/csp/reports` · full access key

What browsers reported the policy would block (or did): directive, blocked address, page and how many times.

  - `slug` (string, in the path, required)

### scan_for_secrets

`POST /api/v1/stores/{slug}/admin/security/scan` · full access key

Look for keys and tokens in the store's files and its last 200 webhook responses. A platform key found is frozen at once; every finding adds a notice. Findings keep a fingerprint and the place, never the secret. Pages and posts are checked when saved (a secret in them refuses the save). Other logs are not scanned yet.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)

### list_secret_findings

`GET /api/v1/stores/{slug}/admin/security/findings` · full access key

Secrets found by scan_for_secrets: kind, where (file:line), status.

  - `slug` (string, in the path, required)
  - `status` (`open` or `resolved`, query)

### resolve_secret_finding

`POST /api/v1/stores/{slug}/admin/security/findings/{id}/resolve` · full access key

Mark a finding resolved once the secret is removed and rotated.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from list_secret_findings

### rotate_key

`POST /api/v1/stores/{slug}/admin/keys/{id}/rotate` · full access key

Make a new key with the same access as a REST or CLI key. The new key is shown once, over the REST API or dashboard only: an MCP client sees it cut to its last 4 characters. The old key keeps working for the overlap (24 hours unless overlapHours says otherwise; 0 stops it now), so tools can switch first. Use dryRun to check first.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Key id from list_key_safety
  - `overlapHours` (number): How long the old key keeps working: 0 to 720, default 24

### list_log_drains

`GET /api/v1/stores/{slug}/admin/log-drains` · full access key

Log drains: places the audit log is sent, with the last success, the last error and failures in a row. A drain pauses itself after 5 failures in a row.

  - `slug` (string, in the path, required)

### create_log_drain

`POST /api/v1/stores/{slug}/admin/log-drains` · full access key

Send the audit log (from now on, a batch a minute) to https JSON lines (signed with x-enterprised-signature; the signing secret is returned once), Splunk HEC or Datadog (give their token). https addresses only, no IP addresses. Up to 3. sources (default audit): audit (the hash-chained trail), security (security notices) and release (release.live, release.failed, release.rolled_back). Request logs, webhook deliveries, Elastic, Loki and S3/R2 are not available yet. Test-mode orders never reach a drain. IPs are already shortened to a prefix.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `kind` (`https` or `splunk` or `datadog`, required)
  - `url` (string, required): https:// address of the destination
  - `token` (string): Splunk HEC or Datadog API token (not needed for https)
  - `sources` (array): What to send; default ["audit"]

### set_log_drain

`PATCH /api/v1/stores/{slug}/admin/log-drains/{id}` · full access key

Turn a drain on or off (turning it on clears its failure count) and/or change its sources. A source added now sends from now on, not the past.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from list_log_drains
  - `active` (boolean)
  - `sources` (array)

### delete_log_drain

`DELETE /api/v1/stores/{slug}/admin/log-drains/{id}` · full access key · can't be undone

Remove a drain and its delivery list. Nothing already sent is recalled.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from list_log_drains

### test_log_drain

`POST /api/v1/stores/{slug}/admin/log-drains/{id}/test` · full access key

Send one test line now and report what the destination answered.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from list_log_drains

### list_log_drain_deliveries

`GET /api/v1/stores/{slug}/admin/log-drains/{id}/deliveries` · full access key

The last 50 batches of a drain: when, how many lines, the status and any error.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from list_log_drains

## Organisation

### list_orgs

`GET /api/v1/stores/{slug}/admin/orgs` · full access key

The owner's organisations with the stores in each, and the stores not in one yet. An organisation groups stores for shared staff, reports and templates.

  - `slug` (string, in the path, required)

### create_org

`POST /api/v1/stores/{slug}/admin/orgs` · full access key

Make an organisation and put this store in it. More stores join with add_store_to_org.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required): 1 to 60 characters
  - `dryRun` (boolean): true: show what would change, change nothing

### add_store_to_org

`POST /api/v1/stores/{slug}/admin/orgs/{id}/stores` · full access key

Put one of the owner's stores in the organisation (this store if store is left out). A store belongs to one organisation: this moves it. Staff invited to the organisation get access to every store in it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Organisation id from list_orgs
  - `store` (string): Slug of the store; default this one
  - `dryRun` (boolean): true: show what would change, change nothing

### remove_store_from_org

`DELETE /api/v1/stores/{slug}/admin/orgs/{id}/stores/{store}` · full access key

Take a store out of the organisation. Staff invited through the organisation keep their keys on it until they expire or are revoked (revoke_collaborator).

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Organisation id
  - `store` (string, in the path, required): Store slug
  - `dryRun` (boolean, query): true: show what would change, change nothing

### get_org_report

`GET /api/v1/stores/{slug}/admin/orgs/{id}/report` · full access key

Revenue and paid orders per store of the organisation, one row per store and currency (paid and fulfilled orders, minor units). Nothing is added across currencies. Costs, tax and profit are not recorded by the app.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Organisation id
  - `from` (number, query): Since (unix seconds)
  - `to` (number, query): Until (unix seconds)

### clone_store

`POST /api/v1/stores/{slug}/admin/clone` · full access key

Start a new store from this one, or from a template (give template). Copies settings, pages, theme choice, collection structure and code; add products and content with include. Never copies customers, orders, members, keys, secrets, webhooks or domains. The new store is not live. dryRun lists what would be copied. It joins this store's organisation.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required): Optional slug for its address
  - `toName` (string, required): Name of the new store
  - `template` (string): Template id from list_store_templates; default is this store
  - `include` (array): What else to copy: products, content (collection entries). Settings, pages, theme and code are always copied; customers, orders, members, keys, secrets and domains never are
  - `dryRun` (boolean): true: show what would change, change nothing

### list_store_templates

`GET /api/v1/stores/{slug}/admin/store-templates` · full access key

Stores saved as templates: the owner's own (private or public) and every public one. Use an id with clone_store.

  - `slug` (string, in the path, required)

### create_store_template

`POST /api/v1/stores/{slug}/admin/store-templates` · full access key

Save this store as a template. private: only its owner can start stores from it. public: anyone can (what they get is what clone_store copies: settings, pages, theme, code, never customers, orders, keys or secrets; products only if they ask and you allow it by publishing).

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required): 1 to 60 characters
  - `visibility` (`private` or `public`, required)
  - `dryRun` (boolean): true: show what would change, change nothing

### delete_store_template

`DELETE /api/v1/stores/{slug}/admin/store-templates/{id}` · full access key · can't be undone

Stop offering a template. Stores already started from it are not affected.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): From list_store_templates
  - `dryRun` (boolean, query): true: show what would change, change nothing

## Support access

### list_support_access

`GET /api/v1/stores/{slug}/admin/support-access` · full access key

Every time support access was granted to this store: who, why, until when, and whether it is still active.

  - `slug` (string, in the path, required)

## Visitor access

### get_access_mode

`GET /api/v1/stores/{slug}/admin/visitor-access` · full access key

Who can see the storefront: open, password, comingSoon or maintenance, with the allowed IP list, country rule, age gate and message. The password is never returned (hasPassword says whether one is set).

  - `slug` (string, in the path, required)

### set_access_mode

`PUT /api/v1/stores/{slug}/admin/visitor-access` · full access key

Control who sees the storefront. password: visitors enter a shared password (give password; allowIps skip it). comingSoon: a page with email capture, hidden from search unless indexable. maintenance: 503 with Retry-After and a message. Country rules allow or block countries; ageGate asks visitors to confirm their age (the owner owns legal compliance). Payment webhooks, /api, health checks and the unlock form always pass, so payments keep working. Switching a LIVE open store to anything else needs confirm: true. dryRun explains the effect. Changes reach every visitor within a minute.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `mode` (`open` or `password` or `comingSoon` or `maintenance`, required)
  - `password` (string): For password mode: 4 to 100 characters. Leave out to keep the current one
  - `allowIps` (array): IPs or ranges that skip the gate
  - `countries` (object): { mode: allow|block, list: ["IN"], message? }
  - `ageGate` (object or null): { minAge, days }: visitors confirm their age; remembered for days
  - `message` (string): Shown on the gate page
  - `retryAfter` (number): Maintenance: seconds crawlers wait, 60 to 604800
  - `indexable` (boolean): Coming soon: let search engines index the page
  - `confirm` (boolean): Required to close a live open store
  - `dryRun` (boolean): true: show what would change, change nothing

## Org audit

### search_org_audit

`GET /api/v1/stores/{slug}/admin/org-audit` · full access key

The organisation's activity across all its stores, newest first: store changes, collaborators and staff, transfers, support access, and the store trail's high-impact actions (keys, roles, webhooks, allowlists, GitHub sync). Names and who, never secret values. Pass nextBefore back as before for older ones.

  - `slug` (string, in the path, required)
  - `orgId` (string, query): Default: this store's organisation
  - `store` (string, query): Store slug
  - `action` (string, query)
  - `actor` (string, query): Key name or id
  - `outcome` (`allowed` or `denied` or `failed`, query)
  - `from` (number, query): Since (unix seconds)
  - `to` (number, query): Until (unix seconds)
  - `before` (number, query): nextBefore of the last answer
  - `limit` (number, query): Default 50, at most 500
  - `verify` (boolean, query): Also check the organisation's own chain

## Growth

### get_growth_program

`GET /api/v1/stores/{slug}/admin/growth/programs/{kind}` · full access key

A programme's settings and whether it is on. loyalty: earnPoints per earnSpend paid, redeemPoints worth redeemMinor, minRedeem, maxPercent of goods, holdDays before earned points can be spent, stack, tiers [{ name, minPoints, earnBp (10000 = normal rate), perks }]. referral: cookieDays, minPaidOrders, friend { kind, value, minOrder }, referrer { type: points|code, rateBp or fixed, codeDays }, holdDays, monthlyCap. affiliate: cookieDays, rateBp, overrides { productId: rateBp }, reward { type, codeDays }, perOrderCap, monthlyCap, holdDays. Money is in minor units (paise).

  - `slug` (string, in the path, required)
  - `kind` (`loyalty` or `referral` or `affiliate`, in the path, required): Which programme

### set_growth_program

`PUT /api/v1/stores/{slug}/admin/growth/programs/{kind}` · full access key

Save a programme's settings and turn it on or off. Rewards are loyalty points or single-use coupons only: there is no cash payout. Points rewards need loyalty on.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `kind` (`loyalty` or `referral` or `affiliate`, in the path, required): Which programme
  - `active` (boolean, required): Turn it on or off
  - `config` (object): Settings, see get_growth_program. Fields left out take their default.

### get_loyalty_liability

`GET /api/v1/stores/{slug}/admin/loyalty/liability` · full access key

Points owed and what they are worth at the current ratio, points pending, issued and redeemed, members, and the redemption rate. Counts only what the ledger records.

  - `slug` (string, in the path, required)

### list_loyalty_members

`GET /api/v1/stores/{slug}/admin/loyalty/members` · full access key

Members with points: balance, lifetime points, tier, last activity. Most recent 500.

  - `slug` (string, in the path, required)

### get_loyalty_history

`GET /api/v1/stores/{slug}/admin/loyalty/members/{email}` · full access key

One member's points balance and their ledger entries, newest first.

  - `slug` (string, in the path, required)
  - `email` (string, in the path, required): The member's email
  - `limit` (number, query): Default 50, at most 200

### adjust_loyalty_points

`POST /api/v1/stores/{slug}/admin/loyalty/adjust` · full access key · can't be undone

Add or remove points by hand. The reason and the key or person are recorded in the ledger, which can't be edited. A balance can't go below 0.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `email` (string, required): The member's email
  - `points` (number, required): Whole number: positive adds, negative takes away
  - `reason` (string, required): Kept with the entry, with who made it

### check_loyalty_ledger

`GET /api/v1/stores/{slug}/admin/loyalty/check` · full access key

Verify the ledger: every balance equals the sum of its entries and every entry continues from the one before. Read only.

  - `slug` (string, in the path, required)

### list_growth_codes

`GET /api/v1/stores/{slug}/admin/growth/codes` · full access key

Referral or affiliate codes with clicks, attributed orders, the revenue those customers paid (less refunds), and rewards released and pending.

  - `slug` (string, in the path, required)
  - `kind` (`referral` or `affiliate`, query, required)

### set_code_status

`POST /api/v1/stores/{slug}/admin/growth/codes/status` · full access key

Approve an affiliate who applied, or suspend a code. An affiliate earns nothing until approved.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `code` (string, required): The code (AFF-…, REF-…) or the member's email
  - `status` (`approved` or `suspended` or `active`, required): approved: an affiliate may earn. suspended: nothing new is credited. active: a referral code works.

### list_growth_rewards

`GET /api/v1/stores/{slug}/admin/growth/rewards` · full access key

Referral and affiliate rewards: the order, the base they were worked out from, the value in minor units (and the points it becomes), status and why it was flagged. review: looked like a self-referral, waiting for you.

  - `slug` (string, in the path, required)
  - `status` (`pending` or `review` or `released` or `cancelled`, query)

### review_growth_reward

`POST /api/v1/stores/{slug}/admin/growth/rewards/{id}/review` · full access key

Decide a reward the checks flagged.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Reward id from list_growth_rewards
  - `approve` (boolean, required): true: release it after its hold. false: cancel it

### release_growth_rewards

`POST /api/v1/stores/{slug}/admin/growth/release` · full access key

Credit the rewards whose hold has ended, now: points to the ledger, or a single-use coupon emailed. A refunded order shrinks or cancels its reward; an open dispute waits. Done anyway as orders are paid and members look.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)

### get_growth_report

`GET /api/v1/stores/{slug}/admin/growth/report` · full access key

Clicks, attributed orders, revenue customers paid, rewards released and pending, and the cost as a percent of that revenue.

  - `slug` (string, in the path, required)
  - `kind` (`referral` or `affiliate`, query, required)

## Promotions

### list_promos

`GET /api/v1/stores/{slug}/admin/promos` · full access key

On-site promotions: announcement bars, banners, popups, countdowns and free-shipping bars.

  - `slug` (string, in the path, required)

### create_promo

`POST /api/v1/stores/{slug}/admin/promos` · full access key

Make a promotion. dryRun returns the checked promotion and which sample pages it would show on, and saves nothing. It starts off unless active is true.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `kind` (`banner` or `popup` or `slidein` or `bar` or `countdown` or `shippingbar`, required)
  - `name` (string, required): Your name for it
  - `content` (object, required): { title, body?, cta?, url? (/… or https://…); countdown: until (unix seconds); shippingbar: freeShippingFrom (minor units); popup or slidein: capturePercent to collect an email and give a single-use percent-off code }
  - `rules` (object): { paths?: ['/', '/products/*'], markets?: ['IN'], visitor?: new|returning, member?: in|out, minCart?, maxCart?, device?: mobile|desktop, frequency?: always|session|day|week }. Never shown on checkout.
  - `startsAt` (number): Unix seconds
  - `endsAt` (number): Unix seconds
  - `active` (boolean): Default off
  - `dryRun` (boolean): true: check the input and show what it would do, save nothing

### update_promo

`PATCH /api/v1/stores/{slug}/admin/promos/{id}` · full access key

Replace a promotion's settings (send the whole of it).

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from list_promos
  - `kind` (`banner` or `popup` or `slidein` or `bar` or `countdown` or `shippingbar`, required)
  - `name` (string, required)
  - `content` (object, required)
  - `rules` (object)
  - `startsAt` (number)
  - `endsAt` (number)
  - `active` (boolean)

### delete_promo

`DELETE /api/v1/stores/{slug}/admin/promos/{id}` · full access key · can't be undone

Delete a promotion and its counts.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from list_promos

### set_promo_active

`POST /api/v1/stores/{slug}/admin/promos/{id}/active` · full access key

Show or hide a promotion.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from list_promos
  - `active` (boolean, required)

### get_promo_stats

`GET /api/v1/stores/{slug}/admin/promos/stats` · full access key

Counts per promotion: shown, closed, clicked, emails captured, and how many of its codes were used. Counts only; nothing about visitors.

  - `slug` (string, in the path, required)
  - `id` (string, query): One promotion; all if left out

## Offers

### list_offers

`GET /api/v1/stores/{slug}/admin/offers` · full access key

Checkout order bumps and cart upsells.

  - `slug` (string, in the path, required)

### create_offer

`POST /api/v1/stores/{slug}/admin/offers` · full access key

Make an offer. The offered product joins the order as one extra line at its offer price when the buyer accepts. dryRun saves nothing and shows how many paid orders of the last 30 days it would have fitted. Not built: post-purchase one-click offers.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `kind` (`bump` or `upsell`, required): bump: a tick-box at payment. upsell: a suggestion in the cart
  - `name` (string, required): Buyers see this
  - `productId` (string, required): The product offered (or id::choice)
  - `discountBp` (number): Basis points off its price: 1000 is 10%. Leave out for no discount.
  - `rules` (object, required): { placement: cart|checkout, triggers?: [productId], minCart?, maxCart? (minor units), preTicked? }. preTicked starts the box ticked: many regions treat that as a dark pattern, so it is off unless you set it.
  - `active` (boolean): Default off
  - `dryRun` (boolean): true: check the input and show what it would do, save nothing

### update_offer

`PATCH /api/v1/stores/{slug}/admin/offers/{id}` · full access key

Replace an offer's settings (send the whole of it).

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from list_offers
  - `kind` (`bump` or `upsell`, required)
  - `name` (string, required)
  - `productId` (string, required)
  - `discountBp` (number)
  - `rules` (object, required)
  - `active` (boolean)

### delete_offer

`DELETE /api/v1/stores/{slug}/admin/offers/{id}` · full access key · can't be undone

Delete an offer and its counts.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from list_offers

### set_offer_active

`POST /api/v1/stores/{slug}/admin/offers/{id}/active` · full access key

Turn an offer on or off.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from list_offers
  - `active` (boolean, required)

### get_offer_stats

`GET /api/v1/stores/{slug}/admin/offers/stats` · full access key

Per offer: times shown, orders that took it, and revenue added (what buyers paid for the offered line after discounts, minor units, store currency not converted).

  - `slug` (string, in the path, required)
  - `id` (string, query): One offer; all if left out

## Costs and profit

### get_profit_report

`GET /api/v1/stores/{slug}/admin/profit` · full access key

Profit and margin by month, channel or product for paid orders. Profit = what customers paid − GST − cost of goods − payment fees − shipping you paid − refunds. Orders with an item that has no recorded cost are counted apart and their profit is not guessed; estimate fills them from today's cost, labelled. Costs are in the store's currency: orders in another currency are never costed.

  - `slug` (string, in the path, required)
  - `by` (`month` or `channel` or `product`, query, required)
  - `from` (string, query): YYYY-MM-DD, Indian time
  - `to` (string, query): YYYY-MM-DD, Indian time
  - `estimate` (boolean, query): Fill lines sold before a cost was recorded from today's cost. Everything it touches is labelled an estimate.

### list_low_margin_products

`GET /api/v1/stores/{slug}/admin/margins/low` · full access key

Products whose margin over the period is under a percentage (default 20), lowest first. Only units with a recorded cost count.

  - `slug` (string, in the path, required)
  - `below` (number, query): Percent, default 20
  - `from` (string, query): YYYY-MM-DD, Indian time
  - `to` (string, query): YYYY-MM-DD, Indian time
  - `estimate` (boolean, query): Fill lines sold before a cost was recorded from today's cost. Everything it touches is labelled an estimate.

### list_costs

`GET /api/v1/stores/{slug}/admin/costs` · full access key

The cost you recorded for each product or choice, beside its selling price. Admin only: costs are never in the storefront.

  - `slug` (string, in the path, required)

### set_costs

`PUT /api/v1/stores/{slug}/admin/costs` · full access key

Record what items cost you, in minor units: { items: [{ id, cost }] } with id a product id or "product::choice" (a choice with none uses its product's), or csv with lines "id,cost" in major units. cost null removes it. New orders keep the cost they were sold at; old ones are never changed. dryRun lists the changes without saving. At most 1000.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `items` (array): [{ id, cost }] with cost in minor units, or null to remove
  - `csv` (string): Lines of id,cost with cost in major units (12.50)
  - `dryRun` (boolean)

### set_fee_rule

`PUT /api/v1/stores/{slug}/admin/fee-rules/{provider}` · full access key

What a payment provider keeps from an order: pctBp basis points (200 = 2%) of the total plus fixed minor units. Used for orders where you haven't recorded the actual fee (set_order_costs). The rule is yours, not read from the provider: check it against a settlement.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `provider` (string, in the path, required): The order's provider, e.g. razorpay, cashfree, stripe
  - `pctBp` (number, required)
  - `fixed` (number)

### delete_fee_rule

`DELETE /api/v1/stores/{slug}/admin/fee-rules/{provider}` · full access key

Remove a fee rule: reports then treat that provider's fee as unknown.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `provider` (string, in the path, required)

### list_fee_rules

`GET /api/v1/stores/{slug}/admin/fee-rules` · full access key

Your payment fee rules.

  - `slug` (string, in the path, required)

### set_order_costs

`PUT /api/v1/stores/{slug}/admin/orders/{order}/costs` · full access key

Record what an order really cost you beyond goods: the payment fee the provider kept (feeAmount) and what you paid the carrier (shippingCost), minor units. null clears.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)
  - `feeAmount` (number)
  - `shippingCost` (number)

## Accounting

### export_accounting

`GET /api/v1/stores/{slug}/admin/accounting/export` · full access key

Files for your accountant from the invoices and credit notes already issued in the dates: tally (XML vouchers for Tally import), zoho (Zoho Books invoice and credit note CSVs), quickbooks (QuickBooks Online CSVs) or csv (one row per document). Returns files with their text. Ledger names can be changed with ledgers { sales, cgst, sgst, igst, other, roundOff }. Not a live sync, and the layouts are not yet checked against each product's own importer.

  - `slug` (string, in the path, required)
  - `format` (`tally` or `zoho` or `quickbooks` or `csv`, query, required)
  - `from` (string, query, required): YYYY-MM-DD, Indian time
  - `to` (string, query, required): YYYY-MM-DD, Indian time
  - `company` (string, query): Tally company name (default the store name)
  - `ledgers` (object, query): Overrides of the default ledger names

### check_accounting_period

`GET /api/v1/stores/{slug}/admin/accounting/check` · full access key

What an export would miss: paid orders with no invoice number, refunds with no credit note, and the totals of the invoices and credit notes against what orders and refunds say, in the dates. Provider payouts are not matched (no settlement data is kept).

  - `slug` (string, in the path, required)
  - `from` (string, query, required): YYYY-MM-DD, Indian time
  - `to` (string, query, required): YYYY-MM-DD, Indian time

## Suppliers

### list_suppliers

`GET /api/v1/stores/{slug}/admin/suppliers` · full access key

Suppliers with the items they supply and your price for each. Admin only.

  - `slug` (string, in the path, required)

### save_supplier

`PUT /api/v1/stores/{slug}/admin/suppliers` · full access key

Add a supplier, or change one by id. active false hides it (a supplier with purchase orders is never deleted).

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string): Leave out to add
  - `name` (string, required)
  - `email` (string)
  - `phone` (string)
  - `leadDays` (number): Days from order to delivery
  - `notes` (string)
  - `active` (boolean)

### set_supplier_item

`PUT /api/v1/stores/{slug}/admin/suppliers/{supplierId}/items` · full access key

What a supplier calls an item (sku), your price from them (cost, minor units) and their minimum order quantity. cost null leaves no price.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `supplierId` (string, in the path, required)
  - `itemId` (string, required): Product id or product::choice
  - `sku` (string)
  - `cost` (number)
  - `minQty` (number)

### suggest_reorders

`GET /api/v1/stores/{slug}/admin/reorder-suggestions` · full access key

What to buy: for each counted item, the units sold per day over the last `days` days (a plain average of paid orders), times lead time plus coverDays, less what is on hand and already on order (sent purchase orders), at least the supplier's minimum. Lead time is the supplier's; items with no supplier are assumed 7 days and marked leadDaysAssumed.

  - `slug` (string, in the path, required)
  - `days` (number, query): Sales window, default 30
  - `coverDays` (number, query): Extra days of stock to hold, default 7

### create_purchase_order

`POST /api/v1/stores/{slug}/admin/purchase-orders` · full access key

Draft a purchase order to a supplier: { supplierId, lines: [{ id, qty, unitCost? }] }. unitCost defaults to the supplier's price for the item (minor units, store currency). dryRun shows it without saving.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `supplierId` (string, required)
  - `lines` (array, required): [{ id, qty, unitCost? }]
  - `expectedAt` (number): Unix seconds
  - `note` (string)
  - `dryRun` (boolean)

### list_purchase_orders

`GET /api/v1/stores/{slug}/admin/purchase-orders` · full access key

Purchase orders, newest first, with their lines.

  - `slug` (string, in the path, required)
  - `status` (`draft` or `sent` or `partially_received` or `received` or `cancelled`, query)
  - `supplierId` (string, query)

### set_purchase_order_status

`PATCH /api/v1/stores/{slug}/admin/purchase-orders/{id}` · full access key

Mark a draft as sent to the supplier, or cancel an order that is not yet fully received. Receiving sets the other statuses.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required)
  - `status` (`sent` or `cancelled`, required)

### receive_purchase_order

`POST /api/v1/stores/{slug}/admin/purchase-orders/{id}/receive` · full access key · can't be undone

Goods arrived: add what came to stock (counted items only; the stock ledger records it), set your cost from the price paid (costMethod last, or average weighted by what you hold), and move the order to partially_received or received. lines [{ id, qty }] says what came; leave it out for everything still due. key makes it safe to repeat: the same key never counts twice. Cost changes affect new orders only.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required)
  - `key` (string, required): Any unique text for this delivery, e.g. the supplier's delivery note number
  - `lines` (array): [{ id, qty }]
  - `costMethod` (`last` or `average`)

## Delivery

### save_delivery_area

`PUT /api/v1/stores/{slug}/admin/delivery/areas` · full access key

A place you deliver to yourself: kind pincode (a list of pincodes) or radius (radiusKm around lat,lng, the shop; the buyer's coordinates are needed). fee and minOrder in minor units; leadMin is the least notice. Leave id out to add.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string)
  - `kind` (`pincode` or `radius`, required)
  - `pincodes` (array): 6-digit pincodes
  - `radiusKm` (number)
  - `lat` (number)
  - `lng` (number)
  - `fee` (number, required)
  - `minOrder` (number)
  - `leadMin` (number)
  - `locationId` (string): A location from your store settings
  - `active` (boolean)

### list_delivery_areas

`GET /api/v1/stores/{slug}/admin/delivery/areas` · full access key

Your delivery areas, and the slot template.

  - `slug` (string, in the path, required)

### delete_delivery_area

`DELETE /api/v1/stores/{slug}/admin/delivery/areas/{id}` · full access key · can't be undone

Remove a delivery area.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required)

### set_delivery_slots

`PUT /api/v1/stores/{slug}/admin/delivery/slots` · full access key

The weekly slot template: week { "1": [{ start: "14:00", end: "16:00", capacity: 10 }] } (0 is Sunday), blackout ["2026-12-25"], cutoffMin (a slot closes this many minutes before it starts) and daysAhead (0 to 60). Days already made keep their own capacity; change one with set_slot_capacity. dryRun checks it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `week` (object, required)
  - `blackout` (array)
  - `cutoffMin` (number)
  - `daysAhead` (number)
  - `dryRun` (boolean)

### get_delivery_slots

`GET /api/v1/stores/{slug}/admin/delivery/slots` · full access key

The slots of one day with places left and whether each is open.

  - `slug` (string, in the path, required)
  - `day` (string, query, required): YYYY-MM-DD, Indian time

### set_slot_capacity

`PUT /api/v1/stores/{slug}/admin/delivery/slots/capacity` · full access key

Change how many deliveries one slot takes on one day. It can't go below what is already booked. dryRun shows the result.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `day` (string, required): YYYY-MM-DD, Indian time
  - `startMin` (number, required): Slot start, minutes from midnight (14:00 is 840)
  - `capacity` (number, required)
  - `dryRun` (boolean)

### assign_order_slot

`PUT /api/v1/stores/{slug}/admin/orders/{order}/slot` · full access key

Put an order in a delivery slot (it takes a place; the one it had is given back), with an optional note for the rider. Fails if the slot is full.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)
  - `day` (string, required): YYYY-MM-DD, Indian time
  - `startMin` (number, required)
  - `riderNote` (string)

### list_todays_deliveries

`GET /api/v1/stores/{slug}/admin/delivery/run-sheet` · full access key

The run sheet for a day (default today): orders in slots, by time, with only what a rider needs: first name, area and pincode, phone, note, items. Not the email or full address.

  - `slug` (string, in the path, required)
  - `day` (string, query): YYYY-MM-DD, Indian time

### mark_ready_for_pickup

`POST /api/v1/stores/{slug}/admin/orders/{order}/ready` · full access key

The order is ready to collect: makes a random 6-digit pickup code and emails it to the customer. Calling it again makes a new code.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)

### complete_pickup

`POST /api/v1/stores/{slug}/admin/orders/{order}/collected` · full access key

The customer collected: checks their code (it works once) and notes it on the order.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)
  - `code` (string, required)

## Marketing

### list_pixels

`GET /api/v1/stores/{slug}/admin/pixels` · full access key

Connected analytics and ad pixels. Secrets are never returned: hasSecret says whether one is saved.

  - `slug` (string, in the path, required)

### set_pixel

`PUT /api/v1/stores/{slug}/admin/pixels` · full access key

Connect GA4 (measurementId G-…, apiSecret) or Meta (pixelId, accessToken for the Conversions API; testEventCode for its test tool). Once enabled, each new paid order's Purchase is sent from the server within a few minutes, with event id purchase_<orderId> so a browser event with the same id counts once. testMode: GA4 uses its validation server (nothing is recorded) and Meta adds the test code. Secrets are stored encrypted. dryRun only checks the ids.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string): Leave out to add
  - `kind` (`ga4` or `meta`, required)
  - `measurementId` (string)
  - `apiSecret` (string)
  - `pixelId` (string)
  - `accessToken` (string)
  - `testEventCode` (string)
  - `enabled` (boolean)
  - `testMode` (boolean)
  - `dryRun` (boolean)

### delete_pixel

`DELETE /api/v1/stores/{slug}/admin/pixels/{id}` · full access key · can't be undone

Disconnect a pixel and forget its secret and send log.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required)

### get_pixel_events

`GET /api/v1/stores/{slug}/admin/pixels/events` · full access key

The debug log: the latest server events, each pixel's reply status (200s are accepted; 0 means the request failed) and the start of its reply.

  - `slug` (string, in the path, required)
  - `limit` (number, query): Default 50, at most 200

### get_tracking_health

`GET /api/v1/stores/{slug}/admin/pixels/health` · full access key

For each enabled pixel: paid orders since it was enabled that have no accepted Purchase, and failed sends. Browser events can't be seen from here, so a missing browser pixel (and thus deduplication) isn't checked.

  - `slug` (string, in the path, required)

### test_pixel

`POST /api/v1/stores/{slug}/admin/pixels/{id}/test` · full access key

Send the store's latest paid order as a Purchase through one pixel now, and return its reply. In testMode nothing is recorded by GA4 and Meta shows it in its Test Events tool; otherwise it is a real event (and counted once for that order).

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required)

## Campaigns

### list_campaigns

`GET /api/v1/stores/{slug}/admin/campaigns` · full access key

Every email campaign with its status and how many were sent, opened and clicked.

  - `slug` (string, in the path, required)

### create_campaign

`POST /api/v1/stores/{slug}/admin/campaigns` · full access key

Write a campaign as a draft. Nothing is sent: scheduling is a separate step that needs confirmation.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required): Only you see it
  - `subject` (string, required)
  - `preheader` (string)
  - `blocks` (array, required): Blocks in order: { type: "text", text } | { type: "image", src (https), alt, href? } | { type: "button", label, url (https) } | { type: "product", ids: [product ids] } | { type: "code", code, note? } | { type: "divider" }. The footer with your postal address and an unsubscribe link is added to every email.
  - `audience` (object, required): { kind: subscribers | buyers | lapsed | abandoned, days? }. Only people who agreed: newsletter subscribers (all, bought in the last days, or not), or carts whose shopper ticked the reminder box. Unsubscribed and bounced addresses are always left out.
  - `opens` (boolean): Add an open-tracking pixel (off by default)

### get_campaign

`GET /api/v1/stores/{slug}/admin/campaigns/{id}` · full access key

One campaign's content and audience.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Campaign id from list_campaigns

### update_campaign

`PUT /api/v1/stores/{slug}/admin/campaigns/{id}` · full access key

Change a draft. Send only what changes.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Campaign id from list_campaigns
  - `name` (string)
  - `subject` (string)
  - `preheader` (string)
  - `blocks` (array): Blocks in order: { type: "text", text } | { type: "image", src (https), alt, href? } | { type: "button", label, url (https) } | { type: "product", ids: [product ids] } | { type: "code", code, note? } | { type: "divider" }. The footer with your postal address and an unsubscribe link is added to every email.
  - `audience` (object): { kind: subscribers | buyers | lapsed | abandoned, days? }. Only people who agreed: newsletter subscribers (all, bought in the last days, or not), or carts whose shopper ticked the reminder box. Unsubscribed and bounced addresses are always left out.
  - `opens` (boolean)

### delete_campaign

`DELETE /api/v1/stores/{slug}/admin/campaigns/{id}` · full access key · can't be undone

Delete a draft, cancelled or finished campaign with its recipient list and counts.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Campaign id from list_campaigns

### preview_campaign

`GET /api/v1/stores/{slug}/admin/campaigns/{id}/preview` · full access key

The email as a recipient gets it (HTML and text), without sending.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Campaign id from list_campaigns

### preview_audience

`GET /api/v1/stores/{slug}/admin/campaigns/audience` · full access key

How many people an audience reaches, how many were left out (unsubscribed or bounced) and three masked examples. Addresses are never listed.

  - `slug` (string, in the path, required)
  - `kind` (`subscribers` or `buyers` or `lapsed` or `abandoned`, query, required)
  - `days` (number, query): For buyers and lapsed: the window, default 90

### send_campaign_test

`POST /api/v1/stores/{slug}/admin/campaigns/{id}/test` · full access key

Email the campaign to the store owner only.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Campaign id from list_campaigns

### schedule_campaign

`POST /api/v1/stores/{slug}/admin/campaigns/{id}/schedule` · full access key · can't be undone

Send a draft to its audience, now or at a time. Sends can't be recalled. Needs your postal address in the email footer and a connected provider. dryRun says how many people it reaches. Sending is throttled and stops at the daily and monthly email limits; the rest waits.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Campaign id from list_campaigns
  - `at` (number): Unix seconds, within 90 days. Leave out to start now.
  - `dryRun` (boolean)

### pause_campaign

`POST /api/v1/stores/{slug}/admin/campaigns/{id}/pause` · full access key

Stop a scheduled or running campaign. What was already sent stays sent.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Campaign id from list_campaigns

### resume_campaign

`POST /api/v1/stores/{slug}/admin/campaigns/{id}/resume` · full access key

Carry on a paused campaign.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Campaign id from list_campaigns

### cancel_campaign

`POST /api/v1/stores/{slug}/admin/campaigns/{id}/cancel` · full access key · can't be undone

Cancel a campaign for good: nobody still waiting will get it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Campaign id from list_campaigns

### get_campaign_report

`GET /api/v1/stores/{slug}/admin/campaigns/{id}/report` · full access key

Delivery and engagement: sent, failed, left out, opened, clicked; and orders that used a discount code shown in the campaign (they may have come another way). Addresses are masked.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Campaign id from list_campaigns

### get_campaign_sender

`GET /api/v1/stores/{slug}/admin/campaigns/sender` · full access key

Which email provider campaigns go through. The key is never shown.

  - `slug` (string, in the path, required)

### set_campaign_sender

`PUT /api/v1/stores/{slug}/admin/campaigns/sender` · full access key

Connect your own email provider for campaigns (Cloudflare's sender is for order emails only). The key is stored encrypted.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `provider` (`resend` or `sendgrid`, required)
  - `apiKey` (string): Needed the first time
  - `from` (string, required): The address campaigns come from, on a domain you set up with the provider

## Email domain

### list_sender_domains

`GET /api/v1/stores/{slug}/admin/email/domains` · full access key

The store's sending domains with their DNS records and status (pending, verified, failing).

  - `slug` (string, in the path, required)

### add_sender_domain

`POST /api/v1/stores/{slug}/admin/email/domains` · full access key

Start sending store emails from your own domain. Returns the DNS records to publish (ownership proof, SPF, DKIM, suggested DMARC). Until it verifies, mail goes from the platform address. dryRun shows the records and saves nothing.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `domain` (string, required): yourshop.com
  - `from` (string): The part before the @, default orders
  - `replyTo` (string)
  - `dryRun` (boolean)

### check_sender_domain

`POST /api/v1/stores/{slug}/admin/email/domains/{id}/verify` · full access key

Look the DNS records up now (DNS over HTTPS) and update the status.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Domain id from list_sender_domains

### update_sender_domain

`PATCH /api/v1/stores/{slug}/admin/email/domains/{id}` · full access key

Change the sender name before the @ or the reply-to address.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Domain id
  - `from` (string)
  - `replyTo` (string): Empty removes it

### remove_sender_domain

`DELETE /api/v1/stores/{slug}/admin/email/domains/{id}` · full access key · can't be undone

Stop sending from this domain: mail goes from the platform address at once.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Domain id

### get_email_health

`GET /api/v1/stores/{slug}/admin/email/health` · full access key

Bounce and complaint rates over the last 7 days, which address mail goes from, and what needs attention. Campaigns pause by themselves when the rates are too high.

  - `slug` (string, in the path, required)

## Memberships

### list_membership_plans

`GET /api/v1/stores/{slug}/admin/membership/plans` · full access key

Membership plans: free, or paid by a product, with trial and grace days.

  - `slug` (string, in the path, required)

### create_membership_plan

`POST /api/v1/stores/{slug}/admin/membership/plans` · full access key

Add a plan. A paid plan is a product of the store: a paid order for it grants access for the interval (extended by each new order). trialDays gives a first free period.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required)
  - `interval` (`month` or `year`): Null: no end
  - `productId` (string): Product that is sold as the plan
  - `price` (number): Paise, shown to members
  - `currency` (string)
  - `trialDays` (number)
  - `graceDays` (number): Days of access after a period ends unpaid
  - `active` (boolean)

### update_membership_plan

`PUT /api/v1/stores/{slug}/admin/membership/plans/{id}` · full access key

Change a plan. Send only what changes.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Plan id
  - `name` (string)
  - `interval` (`month` or `year`)
  - `productId` (string or null)
  - `price` (number)
  - `currency` (string)
  - `trialDays` (number)
  - `graceDays` (number)
  - `active` (boolean)

### list_members_by_plan

`GET /api/v1/stores/{slug}/admin/membership/members` · full access key

Who has which plan and its state (active, trial, past_due, cancelled, expired).

  - `slug` (string, in the path, required)
  - `planId` (string, query)

### grant_membership

`POST /api/v1/stores/{slug}/admin/membership/grant` · full access key · can't be undone

Give someone a plan by hand (comp). A person who hasn't signed in yet is added; they prove their address at their first sign-in. dryRun shows what would happen.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `email` (string): The member's email address
  - `memberId` (string): Or the member id
  - `planId` (string, required): Plan id
  - `days` (number): Default: one period of the plan
  - `dryRun` (boolean)

### revoke_membership

`POST /api/v1/stores/{slug}/admin/membership/revoke` · full access key · can't be undone

End someone's plan now.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `email` (string): The member's email address
  - `memberId` (string): Or the member id
  - `planId` (string, required): Plan id

### list_access_rules

`GET /api/v1/stores/{slug}/admin/membership/rules` · full access key

Which pages, posts, collections, products and files are for members or a plan. Everything else is public.

  - `slug` (string, in the path, required)

### set_access_rules

`PUT /api/v1/stores/{slug}/admin/membership/rules` · full access key · can't be undone

Set who may read things, in bulk: [{ resource: page|post|collection|product|file, resourceId, rule: "public"|"members"|"plan:<id>", dripDays? }]. "public" removes a rule. Collections are enforced by the API and kept out of the deployed site; other resources are decided by GET /access/{resource}/{id}, which the website must ask. dryRun checks only.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `rules` (array, required)
  - `dryRun` (boolean)

## Members

### get_member_auth_settings

`GET /api/v1/stores/{slug}/admin/members/sign-in` · full access key

Which sign-in methods are on besides the emailed code (Google, passkeys), and which are coming soon (phone code, Apple).

  - `slug` (string, in the path, required)

### set_member_auth_settings

`PUT /api/v1/stores/{slug}/admin/members/sign-in` · full access key

Turn Google or passkey sign-in on or off. Google needs the OAuth client id from your Google Cloud console. Members still need Sign in turned on in Members.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `google` (boolean)
  - `googleClientId` (string): 123-abc.apps.googleusercontent.com
  - `passkey` (boolean)

## Checkout

### get_express_checkout

`GET /api/v1/stores/{slug}/admin/checkout/express` · full access key

What the website may show for the store's payment provider: Buy now, UPI apps, Google Pay, Apple Pay.

  - `slug` (string, in the path, required)

### set_express_checkout

`PUT /api/v1/stores/{slug}/admin/checkout/express` · full access key

Turn express checkout on or off, and keep the Apple Pay domain-association file your payment provider gave you (served by the website at /.well-known/apple-developer-merchantid-domain-association).

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `enabled` (boolean)
  - `applePayAssociation` (string or null)

## Support

### list_tickets

`GET /api/v1/stores/{slug}/admin/tickets` · full access key

Support tickets from chat, the contact form and email, newest first. Addresses are masked in the list.

  - `slug` (string, in the path, required)
  - `status` (`open` or `waiting` or `closed`, query)
  - `assignee` (string, query)
  - `q` (string, query): Search subject or email

### get_ticket

`GET /api/v1/stores/{slug}/admin/tickets/{id}` · full access key

A ticket with its messages, notes and the customer's recent orders and member status.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Ticket id from list_tickets

### update_ticket

`PATCH /api/v1/stores/{slug}/admin/tickets/{id}` · full access key

Change a support ticket. Send only what changes. Example: { id, status: "waiting", priority: "high" }. Tags replace the existing tags.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Ticket id from list_tickets
  - `status` (`open` or `waiting` or `closed`)
  - `assignee` (string or null): A person's name; null to unassign
  - `priority` (`low` or `normal` or `high`)
  - `tags` (array): The full tag list; replaces the current tags

### close_ticket

`POST /api/v1/stores/{slug}/admin/tickets/{id}/close` · full access key

Close a ticket. A new message from the customer reopens it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Ticket id from list_tickets

### add_ticket_note

`POST /api/v1/stores/{slug}/admin/tickets/{id}/notes` · full access key

Add an internal note to a ticket. The customer never sees it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Ticket id from list_tickets
  - `body` (string, required): The note, plain text

### summarize_ticket

`GET /api/v1/stores/{slug}/admin/tickets/{id}/summary` · full access key

An AI summary of the conversation.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Ticket id from list_tickets

### draft_reply

`GET /api/v1/stores/{slug}/admin/tickets/{id}/draft` · full access key

An AI-written reply for you to read, grounded in the customer's orders and your policy pages; it lists the facts it used. It never sends.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Ticket id from list_tickets

### send_reply

`POST /api/v1/stores/{slug}/admin/tickets/{id}/reply` · full access key · can't be undone

Email the customer a reply, from your verified sender domain. Counts toward your email allowance. Can't be recalled.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Ticket id from list_tickets
  - `body` (string, required)

### merge_tickets

`POST /api/v1/stores/{slug}/admin/tickets/{id}/merge` · full access key · can't be undone

Move one ticket's messages into another from the same customer.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Ticket id from list_tickets
  - `into` (string, required): The ticket to keep

### get_support_report

`GET /api/v1/stores/{slug}/admin/support/report` · full access key

Tickets, average first reply and resolution times, volume by channel and by tag.

  - `slug` (string, in the path, required)
  - `days` (number, query): Default 30

### get_support_settings

`GET /api/v1/stores/{slug}/admin/support/settings` · full access key

The support email address to route to this app, and the canned replies.

  - `slug` (string, in the path, required)

### set_canned_replies

`PUT /api/v1/stores/{slug}/admin/support/canned` · full access key

Replace the canned replies: [{ name, text }], up to 50.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `canned` (array, required)

## Experiments

### list_experiments

`GET /api/v1/stores/{slug}/admin/experiments` · full access key

Every A/B test of the store with its status (draft, running, stopped), what it tests, its goal and how many visitors it has.

  - `slug` (string, in the path, required)

### create_experiment

`POST /api/v1/stores/{slug}/admin/experiments` · full access key

Plan an A/B test on content the shopper sees: a headline, section, banner, offer text or page. The storefront asks /ab/assign for its key and shows the content of the version it gets; the original is the version called control. Prices, discounts and shipping fees can't be tested: nobody can be charged other than the price shown. It starts as a draft; start_experiment runs it. The split and versions can't change once it runs. A result is only given after every version has sampleGoal visitors (use plan_experiment_sample), so no early winner is called.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `name` (string, required)
  - `key` (string, required): What the storefront asks for, e.g. home.headline
  - `kind` (`page` or `section` or `headline` or `offer` or `banner`, required)
  - `goal` (`order_placed` or `add_to_cart` or `form_submitted` or `click`, required): The one thing that counts as a win
  - `variants` (array, required): The changed versions: [{ id: "bold", content: "Free shipping this week", weight?: 1 }]. content is text or JSON the storefront understands. The original is added as control
  - `controlWeight` (number): The original's share against the variants' weights. Default 1 (even split)
  - `sampleGoal` (number): Visitors per version before a result counts. Default 1000
  - `needsConsent` (boolean): Count visitors only after they agreed to analytics. Default true
  - `startsAt` (number): Unix seconds, optional
  - `endsAt` (number): Unix seconds, optional

### plan_experiment_sample

`GET /api/v1/stores/{slug}/admin/experiments/plan` · full access key

How many visitors each version needs to notice a lift: give today's conversion rate and the smallest relative improvement worth catching. Use the answer as sampleGoal.

  - `slug` (string, in the path, required)
  - `baselineRate` (number, query, required): Today's conversion rate as a fraction: 0.03 is 3%
  - `relativeLift` (number, query, required): The improvement to catch, as a fraction of the rate: 0.2 is 20% better

### start_experiment

`POST /api/v1/stores/{slug}/admin/experiments/{id}/start` · full access key

Start a draft test. Visitors are assigned once and keep their version on every visit. Only one test per key runs at a time.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Experiment id (exp_…) from list_experiments

### stop_experiment

`POST /api/v1/stores/{slug}/admin/experiments/{id}/stop` · full access key · can't be undone

Stop a running test: everyone sees the original again straight away. The numbers are kept; a stopped test can't be restarted.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Experiment id (exp_…) from list_experiments

### get_experiment_results

`GET /api/v1/stores/{slug}/admin/experiments/{id}/results` · full access key

Visitors, conversions and conversion rate (with a 95% range) for each version, and a verdict: collecting, winner, control_wins or no_difference. Before every version has reached sampleGoal visitors (and the test has 30 conversions) the verdict is always collecting and no p-value or winner is shown. Conversions are what the storefront reported.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Experiment id (exp_…) from list_experiments

### delete_experiment

`DELETE /api/v1/stores/{slug}/admin/experiments/{id}` · full access key · can't be undone

Delete a test and all its numbers. Visitors see the original at once.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Experiment id (exp_…) from list_experiments

## Domains

### list_domains

`GET /api/v1/stores/{slug}/admin/domains` · full access key

The store's own domains with their status (pending, active, failed), the DNS records still to add at the domain company, how many the plan allows (cap) and whether the feature is switched on.

  - `slug` (string, in the path, required)

### add_domain

`POST /api/v1/stores/{slug}/admin/domains` · full access key

Connect the store's own domain, e.g. shop.example.com. Returns the DNS records to add at the domain company (a CNAME, and sometimes a TXT). It serves the store once they are right and the security certificate is issued, usually within minutes; check_domain asks again. Needs a paid plan; the plan sets how many. A bare domain (example.com) works only if the domain company supports CNAME flattening or ALIAS. Once active, the store's enterprised.dev address redirects to it.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `hostname` (string, required): The domain, e.g. shop.example.com. No https://, no path, no wildcard

### check_domain

`POST /api/v1/stores/{slug}/admin/domains/{id}/check` · full access key

Ask Cloudflare again whether the DNS records and certificate are ready, and update the status. Domains still pending are also checked every few minutes.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Domain id (dom_…) from list_domains

### remove_domain

`DELETE /api/v1/stores/{slug}/admin/domains/{id}` · full access key · can't be undone

Disconnect a domain. Visitors can no longer reach the store there, and the store's enterprised.dev address stops redirecting to it. The owner can then delete the DNS records at the domain company.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Domain id (dom_…) from list_domains

## Test mode

### get_test_mode

`GET /api/v1/stores/{slug}/admin/settings/test-mode` · full access key

Whether the store is in test mode (checkout places practice orders: no payment, no stock change, no emails or webhooks, left out of reports) and the go-live checklist.

  - `slug` (string, in the path, required)

### set_test_mode

`PUT /api/v1/stores/{slug}/admin/settings/test-mode` · full access key

Turn test mode on or off. Turning it OFF makes the store take real payments: it needs confirmLive: true and a ready go-live checklist (live payment keys, a shipping rate and a placed test order). Both directions are recorded in the audit log.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `enabled` (boolean, required): true for test mode, false for live
  - `confirmLive` (boolean): Required as true when enabled is false

## Data health

### get_data_health

`GET /api/v1/stores/{slug}/admin/data-health` · full access key

Problems the nightly data checks found in this store (order totals, stock, refunds, rows pointing at the wrong store), in plain language with example ids, and when it last ran. Practice orders are left out. Nothing is fixed automatically.

  - `slug` (string, in the path, required)

### run_data_check

`POST /api/v1/stores/{slug}/admin/data-health/run` · full access key

Check this store's data now: every check, or one. Updates get_data_health. Reads only; changes nothing.

  - `dryRun` (boolean, query)
  - `slug` (string, in the path, required)
  - `check` (`order.total` or `order.lines` or `order.negative` or `order.paid_no_time` or `order.unpaid_with_payment` or `order.over_refunded` or `refund.over_captured` or `order.no_lines` or `stock.negative` or `stock.ledger` or `fulfilment.over_ordered` or `refund.orphan` or `fulfilment.orphan` or `refund.cross_store` or `fulfilment.cross_store` or `orderEvent.cross_store` or `order.cross_store_customer`): One check id. Leave out to run all.

## Storefront (public)

### GET /

`GET /api/v1/stores/{slug}`

Store name, tagline, currency, website and payment provider.

  - `slug` (string, in the path, required)

### GET /bookings/slots

`GET /api/v1/stores/{slug}/bookings/slots`

Open booking times: ?serviceId=&from=&to=&resource= (unix seconds; at most 31 days). Returns { service, slots: [{ resourceId, resource, startsAt }] }.

  - `slug` (string, in the path, required)

### POST /bookings

`POST /api/v1/stores/{slug}/bookings`

Book a slot: { serviceId, resourceId, startsAt, name, phone?, email? }. 409 if it was just taken. Returns { id, status, token, startsAt }: keep the token, it is the only way to change the booking. Also makes a lead.

  - `slug` (string, in the path, required)

### GET /bookings/{token}

`GET /api/v1/stores/{slug}/bookings/{token}`

A booking by its token: { service, startsAt, status, canChange }.

  - `slug` (string, in the path, required)
  - `token` (string, in the path, required)

### POST /bookings/{token}/cancel

`POST /api/v1/stores/{slug}/bookings/{token}/cancel`

Cancel a booking from its token, until 4 hours before it starts.

  - `slug` (string, in the path, required)
  - `token` (string, in the path, required)

### POST /bookings/{token}/reschedule

`POST /api/v1/stores/{slug}/bookings/{token}/reschedule`

Move a booking: { startsAt }, to an open time, until 4 hours before it starts.

  - `slug` (string, in the path, required)
  - `token` (string, in the path, required)

### GET /seo/page

`GET /api/v1/stores/{slug}/seo/page`

?path=/repair/pune: { indexable, disabled, intro, faqs } for a generated leads page. Themes add noindex when indexable is false.

  - `slug` (string, in the path, required)

### GET /sitemap-services.xml

`GET /api/v1/stores/{slug}/sitemap-services.xml`

Sitemap index of the indexable service-in-city pages, in shards of 500: /sitemap-services-1.xml and on.

  - `slug` (string, in the path, required)

### GET /{file}

`GET /api/v1/stores/{slug}/{file}`

One page of a sitemap: sitemap-services-1.xml and on, for lead sites with many service-in-city pages.

  - `slug` (string, in the path, required)
  - `file` (string, in the path, required)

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

### GET /delivery/options

`GET /api/v1/stores/{slug}/delivery/options`

Local delivery for a pincode: ?pincode=&subtotal=, and ?lat=&lng= for radius areas. Returns the areas that deliver there (fee, minimum order, notice needed) and the store's pickup options (shipping rates of kind pickup).

  - `slug` (string, in the path, required)

### GET /delivery/slots

`GET /api/v1/stores/{slug}/delivery/slots`

The delivery slots of one day: ?day=YYYY-MM-DD. Returns each slot's start, end, places left and whether it is open (cut-off and blackout days applied).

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

Place an order: { items, customer, coupon?, ref?, points?, offers?, method?: "cod", idempotencyKey?, returnUrl?, shippingRate? }. Online orders return what the payment provider's checkout needs.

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

### POST /access/unlock

`POST /api/v1/stores/{slug}/access/unlock`

On the store's own domain, not under /api: the password page's form. Rate limited to 10 tries per address per 10 minutes; answers with a signed cookie. Always reachable while the store is closed, like /access/age and /webhooks.

  - `slug` (string, in the path, required)

### GET /r/{code}

`GET /api/v1/stores/{slug}/r/{code}`

A customer's referral link on the store's own domain: counts a click, sets the first-party cookie ent_ref for the programme's days and redirects to the store. Send the cookie's value as `ref` with the cart and checkout.

  - `slug` (string, in the path, required)
  - `code` (string, in the path, required)

### GET /a/{code}

`GET /api/v1/stores/{slug}/a/{code}`

An affiliate's tracked link: the same as /r/{code} for an approved affiliate. Last click wins; one reward per order.

  - `slug` (string, in the path, required)
  - `code` (string, in the path, required)

### GET /growth/me

`GET /api/v1/stores/{slug}/growth/me`

A signed-in member's points (balance, pending, available, tier, history), referral code and affiliate standing (Authorization: Bearer mt_…).

  - `slug` (string, in the path, required)

### POST /growth/me/{kind}

`POST /api/v1/stores/{slug}/growth/me/{kind}`

Make the member's referral code (kind referral) or apply as an affiliate (kind affiliate; the owner approves). Needs Authorization: Bearer mt_…

  - `slug` (string, in the path, required)
  - `kind` (string, in the path, required)

### GET /promos

`GET /api/v1/stores/{slug}/promos`

Promotions to show now: ?path=&market=&visitor=new|returning&member=1&cart=<minor units>&device=. Cached a minute. Never returned for checkout pages. The browser keeps frequency and dismissal in its own cookie.

  - `slug` (string, in the path, required)

### POST /promos/{id}/event

`POST /api/v1/stores/{slug}/promos/{id}/event`

Count a promotion: { event: shown|closed|clicked }. Counts only.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required)

### POST /promos/{id}/capture

`POST /api/v1/stores/{slug}/promos/{id}/capture`

A popup's email box: { email }. Starts the confirmed newsletter signup and returns a single-use code for that address (one per address).

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required)

### GET /offers

`GET /api/v1/stores/{slug}/offers`

The checkout offer for a cart: ?placement=cart|checkout&items=<id>:<qty>,… . Rules run server side; one offer per placement, in stock. Accept it by sending its id in `offers` with the cart and checkout.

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

### POST /ab/assign

`POST /api/v1/stores/{slug}/ab/assign`

A/B tests: { visitor, consent?, keys? }. visitor is a random id the storefront keeps (8 to 64 letters, digits, _ -; never an email). Returns { experiments: [{ key, experiment, variant, content, counted }] } for the running tests: show each content (variant control: the original). A visitor keeps their version. Without consent: true the original is returned and nothing is recorded.

  - `slug` (string, in the path, required)

### POST /ab/convert

`POST /api/v1/stores/{slug}/ab/convert`

A/B tests: { visitor, goal: order_placed|add_to_cart|form_submitted|click, value? }. Counts the goal once for each running test the visitor was assigned to. value is minor units.

  - `slug` (string, in the path, required)

### GET /git/info/refs

`GET /api/v1/stores/{slug}/git/info/refs`

The store's own git remote (smart HTTP): git clone https://git:sk_…@host/api/v1/stores/{slug}/git. HTTP basic auth, a store key as the password: read-only keys fetch, full-access keys push.

  - `slug` (string, in the path, required)

### POST /git/git-upload-pack

`POST /api/v1/stores/{slug}/git/git-upload-pack`

Git fetch and clone (smart HTTP). Store key as the basic-auth password.

  - `slug` (string, in the path, required)

### POST /git/git-receive-pack

`POST /api/v1/stores/{slug}/git/git-receive-pack`

Git push (smart HTTP). Needs a full-access store key in live mode. Main is the live store; other branches are stored.

  - `slug` (string, in the path, required)

### POST /collect

`POST /api/v1/stores/{slug}/collect`

The storefront funnel beacon: { event: "product_view"|"add_to_cart"|"checkout_started" }. Send only with the shopper's consent where needed. Stores a daily count per country, nothing about the shopper.

  - `slug` (string, in the path, required)

### POST /leads

`POST /api/v1/stores/{slug}/leads`

Send an enquiry on a leads website.

  - `slug` (string, in the path, required)

### GET /forms/lead/{formSlug}

`GET /api/v1/stores/{slug}/forms/lead/{formSlug}`

A lead form's fields and thank-you settings, for a theme or app to draw it.

  - `slug` (string, in the path, required)
  - `formSlug` (string, in the path, required)

### POST /forms/lead/{formSlug}

`POST /api/v1/stores/{slug}/forms/lead/{formSlug}`

Submit one of the store's lead forms: its fields as JSON, plus optional utm_source, utm_medium, utm_campaign, referrer and path, and website: "" (a trap for bots). Checked against the form on the server. A browser's Origin must be the store's own site or on the form's allowed sites. Answers { ok, thanks?, redirect? }.

  - `slug` (string, in the path, required)
  - `formSlug` (string, in the path, required)

### GET /embed/form/{publicKey}

`GET /api/v1/stores/{slug}/embed/form/{publicKey}`

Write the key with .js on the end (…/embed/form/<key>.js). A script that draws that lead form (with steps) on any page: <script src="…"></script>. Sends only to the form's allowed sites.

  - `slug` (string, in the path, required)
  - `publicKey` (string, in the path, required)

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

### GET /c/{token}

`GET /api/v1/stores/{slug}/c/{token}`

A tracked link in a campaign email: counts the click, then goes to a link written in that campaign (signed; anything else is refused).

  - `slug` (string, in the path, required)
  - `token` (string, in the path, required)

### GET /o/{token}

`GET /api/v1/stores/{slug}/o/{token}`

The open-tracking pixel of a campaign that has it on (signed). Always returns a 1x1 image.

  - `slug` (string, in the path, required)
  - `token` (string, in the path, required)

### GET /members/methods

`GET /api/v1/stores/{slug}/members/methods`

Which sign-in methods the website may offer: the emailed code, Google (with its client id), passkeys; phone and Apple are coming soon.

  - `slug` (string, in the path, required)

### POST /members/oauth/google/options

`POST /api/v1/stores/{slug}/members/oauth/google/options`

Start Google sign-in: returns the client id and a single-use nonce for the button.

  - `slug` (string, in the path, required)

### POST /members/oauth/google

`POST /api/v1/stores/{slug}/members/oauth/google`

Finish Google sign-in: { idToken, nonce }. Checked against Google's keys; links by Google's verified email. Returns a member session like /members/verify.

  - `slug` (string, in the path, required)

### POST /members/passkey/options

`POST /api/v1/stores/{slug}/members/passkey/options`

Start a passkey: { mode: "register" } (member signed in) or { mode: "authenticate" }. Returns the WebAuthn options and a challengeId, single use.

  - `slug` (string, in the path, required)

### POST /members/passkey/register

`POST /api/v1/stores/{slug}/members/passkey/register`

Save a new passkey for the signed-in member: { challengeId, credentialId, publicKey, alg, clientDataJSON, authenticatorData, name? }.

  - `slug` (string, in the path, required)

### POST /members/passkey/authenticate

`POST /api/v1/stores/{slug}/members/passkey/authenticate`

Sign in with a passkey: { challengeId, credentialId, clientDataJSON, authenticatorData, signature }. Returns a member session.

  - `slug` (string, in the path, required)

### GET /me/identities

`GET /api/v1/stores/{slug}/me/identities`

The signed-in member's sign-in methods (Google, passkeys).

  - `slug` (string, in the path, required)

### DELETE /me/identities/{id}

`DELETE /api/v1/stores/{slug}/me/identities/{id}`

Remove one of the signed-in member's sign-in methods.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required)

### GET /me/memberships

`GET /api/v1/stores/{slug}/me/memberships`

The signed-in member's memberships (active, trial, past_due, cancelled, expired) and the plans they can join.

  - `slug` (string, in the path, required)

### POST /memberships/{planId}/join

`POST /api/v1/stores/{slug}/memberships/{planId}/join`

Join a free plan, or start a paid plan's free trial. A paid plan is bought as its product; the answer says which.

  - `slug` (string, in the path, required)
  - `planId` (string, in the path, required)

### GET /access/{resource}/{id}

`GET /api/v1/stores/{slug}/access/{resource}/{id}`

May this caller read it? 200 { allowed: true }, or 401 (sign in) / 402 (needs a plan) with a teaser. resource: page, post, collection, product, file. Optional ?title= and ?excerpt= are echoed in the teaser.

  - `slug` (string, in the path, required)
  - `resource` (string, in the path, required)
  - `id` (string, in the path, required)

### GET /checkout/express

`GET /api/v1/stores/{slug}/checkout/express`

What express checkout offers for the store's payment provider: Buy now, UPI apps, Google Pay, Apple Pay.

  - `slug` (string, in the path, required)

### POST /checkout/express

`POST /api/v1/stores/{slug}/checkout/express`

Buy now: { items, wallet?, customer?, coupon?, method?, returnUrl?, idempotencyKey?, shippingRate? }. The wallet's name, phone and address fill the customer; the order is made as in POST /checkout. A refusal answers { express: false, fallback, error } with the normal checkout's address.

  - `slug` (string, in the path, required)

### GET /.well-known/apple-developer-merchantid-domain-association

`GET /api/v1/stores/{slug}/.well-known/apple-developer-merchantid-domain-association`

The Apple Pay domain file the owner saved; 404 when not set. The store's website serves it at the same path.

  - `slug` (string, in the path, required)

### POST /tickets

`POST /api/v1/stores/{slug}/tickets`

Send a support message: { email, name?, subject?, message, channel?: "chat"|"form", website: "" (a trap for bots) }. Becomes a ticket in the owner's inbox.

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

### POST /internal/secret-scanning/report

`POST /internal/secret-scanning/report`

GitHub secret scanning partner reports: a signed list of tokens found in public repositories. A platform key in it is frozen and its owner told. Needs GitHub's signature; not for other callers.

### POST /oauth/token

`POST /oauth/token`

OAuth: exchange or refresh a token.

### POST /oauth/device

`POST /oauth/device`

The developer CLI: start a device-code login. Returns a code for the owner to approve at /cli/authorize. Send kind "account" to get one account-level ent_ token instead of store keys.

### POST /oauth/device/token

`POST /oauth/device/token`

The developer CLI: collect the store keys (or, for kind account, the ent_ token) once the owner approved (400 authorization_pending until then).

### GET /api/auth/*

`GET /api/auth/*`

Sign-in (Better Auth).

### POST /api/auth/*

`POST /api/auth/*`

Sign-in (Better Auth).

### GET /api/whoami

`GET /api/whoami`

Who a token belongs to: email, token name and access (full or read). The CLI's `enterprised whoami`.

### POST /api/projects

`POST /api/projects`

Create a project (the CLI).

### POST /api/projects/{slug}/deploy

`POST /api/projects/{slug}/deploy`

Deploy a project (the CLI).

  - `slug` (string, in the path, required)

### POST /api/sites

`POST /api/sites`

Publish a static site, like an Astro build: creates the project on the first deploy and replaces its files after (the CLI).

### GET /api/assistant

`GET /api/assistant`

The stores a token can chat about, and whether Enterprised AI is on (the CLI).

### POST /api/assistant

`POST /api/assistant`

Chat with Enterprised AI about a store, streamed as server-sent events; Build mode changes its files (the CLI).

### POST /p/{slug}/auth/request

`POST /p/{slug}/auth/request`

Built-in sign-in for a project's users: email a one-time code ({ email }).

  - `slug` (string, in the path, required)

### POST /p/{slug}/auth/verify

`POST /p/{slug}/auth/verify`

Built-in sign-in: exchange the code ({ email, code }) for a session token.

  - `slug` (string, in the path, required)

### POST /p/{slug}/auth/signout

`POST /p/{slug}/auth/signout`

Built-in sign-in: end the session in the Bearer token.

  - `slug` (string, in the path, required)

### GET /p/{slug}/auth/me

`GET /p/{slug}/auth/me`

Built-in sign-in: the signed-in user for the Bearer token. DELETE deletes their account.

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
