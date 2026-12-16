---
title: API reference
description: All 123 endpoints: the owner API, the public storefront API and the platform.
group: Developers
order: 3
lastReviewed: 2026-12-16
tags: [developers, api, ai]
---

All 123 endpoints, at `https://app.enterprised.app`. The same list as [OpenAPI](https://app.enterprised.app/api/v1/openapi.json). Money is in paise unless a field says rupees.

Owner operations need `Authorization: Bearer sk_…`. See [authentication](/docs/developers/authentication-and-scopes).

## Store

### get_store

`GET /api/v1/stores/{slug}/admin` · full access key

The store's settings: name, address, theme, currency, contact and storefront content.

  - `slug` (string, in the path, required)

### update_store

`PATCH /api/v1/stores/{slug}/admin` · full access key

Change storefront details. Send only what changes. Live after deploy.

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
  - `seo` (object): { title, description, image, robots, mcp }: search engine and AI settings. Send all you want to keep.

### list_themes

`GET /api/v1/stores/{slug}/admin/themes` · full access key

Themes the store can use.

  - `slug` (string, in the path, required)

### set_theme

`PUT /api/v1/stores/{slug}/admin/theme` · full access key · can't be undone

Switch the look. Products and settings stay. Live after deploy.

  - `slug` (string, in the path, required)
  - `theme` (string, required): id from list_themes

### deploy

`POST /api/v1/stores/{slug}/admin/deploy` · full access key

Publish the store's current files to its live website.

  - `slug` (string, in the path, required)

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

Paid orders, revenue after refunds (paise), customers and a daily revenue series.

  - `slug` (string, in the path, required)
  - `period` (`7` or `30` or `90`, query): Days. Default 30.

## Products

### list_products

`GET /api/v1/stores/{slug}/admin/products` · full access key

Every product with its price in paise.

  - `slug` (string, in the path, required)

### create_product

`POST /api/v1/stores/{slug}/admin/products` · full access key

Add a product. Returns it with its new id. Live after deploy.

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

### get_product

`GET /api/v1/stores/{slug}/admin/products/{id}` · full access key

One product.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### update_product

`PATCH /api/v1/stores/{slug}/admin/products/{id}` · full access key

Change some fields of a product. Live after deploy.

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

### delete_product

`DELETE /api/v1/stores/{slug}/admin/products/{id}` · full access key · can't be undone

Remove a product and its stock counts. Live after deploy.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### import_products

`POST /api/v1/stores/{slug}/admin/products/import` · full access key

Add many products from an export file: Shopify or WooCommerce CSV, products.json, a WordPress XML export, or any spreadsheet with a name and a price column. Pass the file's text. Names already in the store are skipped. Returns how many were added and what was skipped, and why. Live after deploy.

  - `slug` (string, in the path, required)
  - `content` (string, required): The whole file, as text

### list_stock

`GET /api/v1/stores/{slug}/admin/stock` · orders or full access key

Stock counts by product id or "id::choice". Untracked products aren't listed.

  - `slug` (string, in the path, required)

### set_stock

`POST /api/v1/stores/{slug}/admin/stock` · orders or full access key

Set how many are in stock, and optionally the level that triggers an inventory.low webhook. qty null or left out stops counting.

  - `slug` (string, in the path, required)
  - `item` (string, required): Product id, or "id::choice"
  - `qty` (number or null)
  - `lowAt` (number): Warn when the count falls to this. 0 warns only at sold out.

### adjust_stock

`POST /api/v1/stores/{slug}/admin/stock/adjust` · orders or full access key

Add or take off some stock, e.g. delta 20 when a delivery arrives or -1 for a damaged item. Safe to run at the same time as sales. The item must already be counted.

  - `slug` (string, in the path, required)
  - `item` (string, required): Product id, or "id::choice"
  - `delta` (number, required): Whole number, negative to take off

### list_stock_moves

`GET /api/v1/stores/{slug}/admin/stock/moves` · orders or full access key

Every change to stock, newest first: sale, release (an unpaid or cancelled order gave it back), adjust, import. They add up to the count.

  - `slug` (string, in the path, required)
  - `item` (string, query): Only this product id or "id::choice"
  - `limit` (number, query): Default 50, at most 200

## Orders

### list_orders

`GET /api/v1/stores/{slug}/admin/orders` · orders or full access key

Orders, newest first. Amounts in paise.

  - `slug` (string, in the path, required)
  - `status` (`pending` or `cod` or `paid` or `fulfilled` or `cancelled`, query)
  - `limit` (number, query)

### get_order

`GET /api/v1/stores/{slug}/admin/orders/{order}` · orders or full access key

One order with items, buyer, address, refunds, disputes and invoice link.

  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)

### set_order_status

`PATCH /api/v1/stores/{slug}/admin/orders/{order}` · orders or full access key · can't be undone

Mark a paid order fulfilled (the buyer is emailed), a cash on delivery order fulfilled once delivered and paid, or cancel one that isn't fulfilled (stock goes back). Cancelling doesn't refund.

  - `slug` (string, in the path, required)
  - `order` (string, in the path, required): Order id (ord_…) or number (1001)
  - `status` (`fulfilled` or `cancelled`, required)

### refund_order

`POST /api/v1/stores/{slug}/admin/orders/{order}/refunds` · orders or full access key · can't be undone

Send money back through the gateway that took it and email the buyer. Leave amount out to refund all that's left, or give lines to refund just those items (their price after the order's discount, plus delivery if shipping is true). restock puts those items back in stock. A refund the gateway refuses is listed as failed and can be tried again.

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

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `note` (string): Shown to the buyer, e.g. where to send it

### reject_return

`POST /api/v1/stores/{slug}/admin/returns/{id}/reject` · orders or full access key

Turn a return request down. The buyer is emailed the note.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `note` (string): Why

### refund_return

`POST /api/v1/stores/{slug}/admin/returns/{id}/refund` · orders or full access key · can't be undone

Refund an approved return once the items are back: refunds those items through the gateway and puts them back in stock (restock false if they can't be resold).

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `restock` (boolean): Default true
  - `amount` (number): Paise, to refund a different amount
  - `shipping` (boolean)

### list_customers

`GET /api/v1/stores/{slug}/admin/customers` · orders or full access key

Customers with paid order count and spend (paise).

  - `slug` (string, in the path, required)

## Checkout and GST

### get_checkout_settings

`GET /api/v1/stores/{slug}/admin/checkout-settings` · full access key

Delivery charges, cash on delivery and GST settings. Amounts in paise.

  - `slug` (string, in the path, required)

### update_checkout_settings

`PUT /api/v1/stores/{slug}/admin/checkout-settings` · full access key · can't be undone

Set delivery, COD or GST. A section you send replaces that section; null removes it. Applies to the next checkout at once.

  - `slug` (string, in the path, required)
  - `shipping` (object or null): { fee, freeOver?, states?: { "Kerala": 8000 } }, paise
  - `cod` (object or null): { enabled, fee?, min?, max?, pincodes?: ["56"] }, paise
  - `gst` (object or null): { gstin, legalName, address, state, rate, prefix? }

### list_invoices

`GET /api/v1/stores/{slug}/admin/invoices` · full access key

Invoices and credit notes (negative totals) with tax amounts, paise.

  - `slug` (string, in the path, required)
  - `month` (string, query): YYYY-MM, Indian time. Leave out for the latest.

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

  - `slug` (string, in the path, required)
  - `code` (string, in the path, required)
  - `active` (boolean, required)

### delete_coupon

`DELETE /api/v1/stores/{slug}/admin/coupons/{code}` · full access key · can't be undone

Delete a coupon.

  - `slug` (string, in the path, required)
  - `code` (string, in the path, required)

### set_referral_program

`PUT /api/v1/stores/{slug}/admin/referrals` · full access key

Turn the referral program on or off and set both rewards. Amounts in RUPEES.

  - `slug` (string, in the path, required)
  - `active` (boolean, required)
  - `friendKind` (`percent` or `fixed`, required)
  - `friendValue` (number, required)
  - `referrerKind` (`percent` or `fixed`, required)
  - `referrerValue` (number, required)
  - `minOrder` (number): Rupees

## Shipping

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

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### list_reviews

`GET /api/v1/stores/{slug}/admin/reviews` · full access key

Product reviews.

  - `slug` (string, in the path, required)

### delete_review

`DELETE /api/v1/stores/{slug}/admin/reviews/{id}` · full access key · can't be undone

Delete a review.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### list_media

`GET /api/v1/stores/{slug}/admin/media` · full access key

Uploaded images and videos with their URLs.

  - `slug` (string, in the path, required)

### delete_media

`DELETE /api/v1/stores/{slug}/admin/media` · full access key · can't be undone

Delete an uploaded file.

  - `slug` (string, in the path, required)
  - `key` (string, query, required): From list_media

## Collections

### get_collections

`GET /api/v1/stores/{slug}/admin/collections` · full access key

The store's own content types and their fields.

  - `slug` (string, in the path, required)

### set_collections

`PUT /api/v1/stores/{slug}/admin/collections` · full access key · can't be undone

Replace all content types. A type left out is deleted with its entries, so send get_collections' list with your change.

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

  - `slug` (string, in the path, required)
  - `collection` (string, in the path, required)
  - `values` (object, required)

### update_entry

`PUT /api/v1/stores/{slug}/admin/collections/{collection}/entries/{id}` · full access key

Replace an entry's values; send all of them.

  - `slug` (string, in the path, required)
  - `collection` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `values` (object, required)

### delete_entry

`DELETE /api/v1/stores/{slug}/admin/collections/{collection}/entries/{id}` · full access key · can't be undone

Delete an entry.

  - `slug` (string, in the path, required)
  - `collection` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### approve_entry

`POST /api/v1/stores/{slug}/admin/collections/{collection}/entries/{id}/approve` · full access key

Publish an entry that came in through the public form.

  - `slug` (string, in the path, required)
  - `collection` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

## People

### list_members

`GET /api/v1/stores/{slug}/admin/members` · full access key

Members and newsletter subscribers.

  - `slug` (string, in the path, required)

### set_member_settings

`PUT /api/v1/stores/{slug}/admin/member-settings` · full access key

Turn member sign-in and the newsletter box on the website on or off. Live after deploy.

  - `slug` (string, in the path, required)
  - `accounts` (boolean, required)
  - `newsletter` (boolean, required)

### set_member_status

`PATCH /api/v1/stores/{slug}/admin/members/{id}` · full access key

Block or unblock a member.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `status` (`active` or `blocked`, required)

### delete_member

`DELETE /api/v1/stores/{slug}/admin/members/{id}` · full access key · can't be undone

Delete a member.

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

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call
  - `status` (string)
  - `note` (string)

### delete_lead

`DELETE /api/v1/stores/{slug}/admin/leads/{id}` · full access key · can't be undone

Delete an enquiry.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

## Automation

### list_webhooks

`GET /api/v1/stores/{slug}/admin/webhooks` · full access key

Webhooks and their recent deliveries. Secrets aren't returned.

  - `slug` (string, in the path, required)

### add_webhook

`POST /api/v1/stores/{slug}/admin/webhooks` · full access key

Call an https URL when something happens. Returns the signing secret once.

  - `slug` (string, in the path, required)
  - `url` (string, required)
  - `events` (array, required): From: "order.paid", "order.refunded", "return.requested", "return.approved", "inventory.low", "inventory.out", "inventory.adjusted", "entry.created", "lead.created", "member.created", "newsletter.subscribed"

### test_webhook

`POST /api/v1/stores/{slug}/admin/webhooks/{id}/test` · full access key

Send a test event and report the answer.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

### delete_webhook

`DELETE /api/v1/stores/{slug}/admin/webhooks/{id}` · full access key · can't be undone

Remove a webhook.

  - `slug` (string, in the path, required)
  - `id` (string, in the path, required): Id from the matching list call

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

Create or replace a file. Live after deploy, except dashboard.json and store.json's commerce, which apply at once. dashboard.json is the owner's admin dashboard: { widgets: [{ type: stat|chart|top-products|recent-orders|setup, metric?, period?, width?, title? }] }; read_docs has the choices.

  - `slug` (string, in the path, required)
  - `path` (string, required): e.g. custom.css
  - `content` (string, required)

### delete_file

`DELETE /api/v1/stores/{slug}/admin/file` · full access key · can't be undone

Delete a file.

  - `slug` (string, in the path, required)
  - `path` (string, query, required)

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

Price a cart: { items: [{ id, qty }], coupon?, buyer?: { email, state, city, pincode }, method?: "cod" }. Returns lines, discount, shipping, codFee, tax and total.

  - `slug` (string, in the path, required)

### POST /checkout

`POST /api/v1/stores/{slug}/checkout`

Place an order: { items, customer, coupon?, method?: "cod", idempotencyKey?, returnUrl? }. Online orders return what the payment provider's checkout needs.

  - `slug` (string, in the path, required)

### POST /checkout/verify

`POST /api/v1/stores/{slug}/checkout/verify`

Confirm an online payment: { orderId, paymentId?, signature? }.

  - `slug` (string, in the path, required)

### GET /orders/{ref}

`GET /api/v1/stores/{slug}/orders/{ref}`

A buyer's own order; needs ?email= matching the order.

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

### POST /webhooks/{provider}

`POST /api/v1/stores/{slug}/webhooks/{provider}`

Payment, refund and dispute events from razorpay, cashfree or stripe. Signed by the provider.

  - `slug` (string, in the path, required)
  - `provider` (string, in the path, required)

### GET /reviews

`GET /api/v1/stores/{slug}/reviews`

Reviews of a product: ?product=<id>.

  - `slug` (string, in the path, required)

### POST /reviews

`POST /api/v1/stores/{slug}/reviews`

Add a review: { product, name, rating, text }.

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

The shopper's MCP server: browse, price a cart, get a checkout link, check an order.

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
