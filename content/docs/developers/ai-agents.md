---
title: Building with AI agents
description: What an AI agent needs to manage a store: how to connect, the rules, common jobs and every operation.
group: Developers
order: 1
lastReviewed: 2026-12-16
tags: [developers, api, ai]
---

Enterprised runs online stores for Indian sellers. You can manage a whole store through two equal doors: MCP tools, or REST. Every owner operation below exists in both, under the same name.

## Connect

- **MCP (preferred):** `https://app.enterprised.app/mcp`, header `Authorization: Bearer ent_…` (made on https://app.enterprised.app/agent) or OAuth. Covers every store the owner has; each tool takes the store's `slug`. Start with `list_stores`.
- **REST:** `https://app.enterprised.app/api/v1/stores/{slug}/admin…`, header `Authorization: Bearer sk_…` (made in the store's Settings). One key, one store. A key with "orders" access can use orders, customers, stock and refunds; "full" access can use everything.
- **Spec:** `https://app.enterprised.app/api/v1/openapi.json`.

## Rules that prevent mistakes

1. **Money is an integer in minor units.** ₹499 is `49900`. The one exception: coupon and referral amounts are in rupees, and each such field says so.
2. **Read before you write.** Use ids from a list or get call; never guess a product id, order number or collection id.
3. **Know when a change is live.** Checkout settings, stock, coupons and order changes apply at once. Products, store details, theme, pages and posts show on the storefront after `deploy`.
4. **Ask before anything destructive.** Over MCP these tools refuse until you pass `confirm: true`; set it only after the user agreed to that exact change. Over REST nothing asks, so you must.
5. **Don't retry money blindly.** If `refund_order` or `create_shipment` times out, read the order or shipment list before trying again.
6. **Never invent figures.** If the API doesn't return it (costs, profit, tax not recorded), say so.
7. **Errors say what to fix.** REST answers `{ "error": "…", "field": "…" }` with 400 invalid input, 401 bad key, 403 the key's access is too low, 404 not found, 409 conflict, 502 the outside service failed, 503 not switched on.

## Common jobs

- **Add a product and publish:** `create_product` → `set_stock` (optional) → `deploy`.
- **Start selling with COD and GST:** `update_checkout_settings` → `get_checkout_settings` to confirm.
- **Fulfil the day's orders:** `list_orders` with status `paid`, then `cod` → `create_shipment` → `set_order_status` fulfilled. A `cod` order is marked fulfilled only once the money is collected.
- **Refund:** `get_order` → tell the user the amount → `refund_order`.
- **Month-end GST:** `list_invoices` and `get_gst_summary` for the month.
- **React to events:** `add_webhook` with your https URL; verify the signature with the secret it returns once.

## Every owner operation

### Store

- `get_store` · `GET /`: The store's settings: name, address, theme, currency, contact and storefront content.
- `update_store` · `PATCH /`: Change storefront details. Send only what changes. Live after deploy. Input: name?, tagline?, intro?, heroImage?, currencies?, cart?, contact?, highlights?, faqs?, seo?.
- `list_themes` · `GET /themes`: Themes the store can use.
- `set_theme` ⚠️ confirm · `PUT /theme`: Switch the look. Products and settings stay. Live after deploy. Input: theme.
- `deploy` · `POST /deploy`: Publish the store's current files to its live website.
- `get_plan` · `GET /plan`: The store's subscription plan.
- `list_integrations` · `GET /integrations`: Connected services. Keys are never returned; the owner connects services in the dashboard.
- `get_sales` · `GET /sales`: Paid orders, revenue after refunds (paise), customers and a daily revenue series. Input: period?.

### Products

- `list_products` · `GET /products`: Every product with its price in paise.
- `get_product` · `GET /products/{id}`: One product. Input: id.
- `create_product` · `POST /products`: Add a product. Returns it with its new id. Live after deploy. Input: name, price, description?, image?, inStock?, choiceLabel?, choiceValues?, seoTitle?, seoDescription?, hsn?, gst?.
- `import_products` · `POST /products/import`: Add many products from an export file: Shopify or WooCommerce CSV, products.json, a WordPress XML export, or any spreadsheet with a name and a price column. Pass the file's text. Names already in the store are skipped. Returns how many were added and what was skipped, and why. Live after deploy. Input: content.
- `update_product` · `PATCH /products/{id}`: Change some fields of a product. Live after deploy. Input: id, name?, price?, description?, image?, inStock?, choiceLabel?, choiceValues?, seoTitle?, seoDescription?, hsn?, gst?.
- `delete_product` ⚠️ confirm · `DELETE /products/{id}`: Remove a product and its stock counts. Live after deploy. Input: id.
- `list_stock` · `GET /stock` · orders key: Stock counts by product id or "id::choice". Untracked products aren't listed.
- `set_stock` · `POST /stock` · orders key: Set how many are in stock, and optionally the level that triggers an inventory.low webhook. qty null or left out stops counting. Input: item, qty?, lowAt?.
- `adjust_stock` · `POST /stock/adjust` · orders key: Add or take off some stock, e.g. delta 20 when a delivery arrives or -1 for a damaged item. Safe to run at the same time as sales. The item must already be counted. Input: item, delta.
- `list_stock_moves` · `GET /stock/moves` · orders key: Every change to stock, newest first: sale, release (an unpaid or cancelled order gave it back), adjust, import. They add up to the count. Input: item?, limit?.

### Orders

- `list_orders` · `GET /orders` · orders key: Orders, newest first. Amounts in paise. Input: status?, limit?.
- `get_order` · `GET /orders/{order}` · orders key: One order with items, buyer, address, refunds, disputes and invoice link. Input: order.
- `set_order_status` ⚠️ confirm · `PATCH /orders/{order}` · orders key: Mark a paid order fulfilled (the buyer is emailed), a cash on delivery order fulfilled once delivered and paid, or cancel one that isn't fulfilled (stock goes back). Cancelling doesn't refund. Input: order, status.
- `refund_order` ⚠️ confirm · `POST /orders/{order}/refunds` · orders key: Send money back through the gateway that took it and email the buyer. Leave amount out to refund all that's left, or give lines to refund just those items (their price after the order's discount, plus delivery if shipping is true). restock puts those items back in stock. A refund the gateway refuses is listed as failed and can be tried again. Input: order, amount?, reason?, restock?, lines?, shipping?.
- `list_return_requests` · `GET /returns` · orders key: Return requests from shoppers, newest first, with the order number and the items. Input: status?.
- `approve_return` · `POST /returns/{id}/approve` · orders key: Accept a return request. The buyer is emailed. Input: id, note?.
- `reject_return` · `POST /returns/{id}/reject` · orders key: Turn a return request down. The buyer is emailed the note. Input: id, note?.
- `refund_return` ⚠️ confirm · `POST /returns/{id}/refund` · orders key: Refund an approved return once the items are back: refunds those items through the gateway and puts them back in stock (restock false if they can't be resold). Input: id, restock?, amount?, shipping?.
- `list_customers` · `GET /customers` · orders key: Customers with paid order count and spend (paise).

### Checkout and GST

- `get_checkout_settings` · `GET /checkout-settings`: Delivery charges, cash on delivery and GST settings. Amounts in paise.
- `update_checkout_settings` ⚠️ confirm · `PUT /checkout-settings`: Set delivery, COD or GST. A section you send replaces that section; null removes it. Applies to the next checkout at once. Input: shipping?, cod?, gst?.
- `list_invoices` · `GET /invoices`: Invoices and credit notes (negative totals) with tax amounts, paise. Input: month?.
- `get_gst_summary` · `GET /gst-summary`: A month's GSTR-1 figures by HSN and by state for unregistered buyers. Working figures, not a portal file. Input: month.

### Discounts

- `list_coupons` · `GET /coupons`: Coupons with their rules and uses, and the referral program. Amounts in paise.
- `create_coupon` · `POST /coupons`: Create a coupon. Amounts here are in RUPEES. Lists are comma separated. Input: code, kind, value, maxDiscount?, minOrder?, products?, states?, cities?, pincodes?, firstOrderOnly?, usageLimit?, perCustomer?, startsAt?, endsAt?.
- `set_coupon_active` · `PATCH /coupons/{code}`: Turn a coupon on or off. Input: code, active.
- `delete_coupon` ⚠️ confirm · `DELETE /coupons/{code}`: Delete a coupon. Input: code.
- `set_referral_program` · `PUT /referrals`: Turn the referral program on or off and set both rewards. Amounts in RUPEES. Input: active, friendKind, friendValue, referrerKind, referrerValue, minOrder?.

### Shipping

- `check_pincode` · `GET /pincodes/{pin}`: Whether Delhivery delivers to a pincode, and offers COD there. Input: pin.
- `list_shipments` · `GET /shipments`: Shipments, newest first.
- `create_shipment` ⚠️ confirm · `POST /shipments`: Book a Delhivery pickup. This creates a real shipment on the owner's account. Input: orderRef, customerName, phone, address, city, state, pin, paymentMode, amount, weight, quantity?, description?.

### Content

- `list_posts` · `GET /posts`: Blog posts or pages. Input: type.
- `get_post` · `GET /posts/{id}`: One post or page with its HTML. Input: id.
- `create_post` · `POST /posts`: Write a blog post or page. A draft until status is published; live after deploy. Input: type, title, handle?, html?, excerpt?, status?, tags?, ogTitle?, ogDescription?, ogImage?, authorId?.
- `update_post` · `PATCH /posts/{id}`: Change some fields of a post or page. Sending html replaces the whole body. Input: id, title?, handle?, html?, excerpt?, status?, tags?, ogTitle?, ogDescription?, ogImage?, authorId?.
- `delete_post` ⚠️ confirm · `DELETE /posts/{id}`: Delete a post or page. Input: id.
- `list_reviews` · `GET /reviews`: Product reviews.
- `delete_review` ⚠️ confirm · `DELETE /reviews/{id}`: Delete a review. Input: id.
- `list_media` · `GET /media`: Uploaded images and videos with their URLs.
- `delete_media` ⚠️ confirm · `DELETE /media`: Delete an uploaded file. Input: key.

### Collections

- `get_collections` · `GET /collections`: The store's own content types and their fields.
- `set_collections` ⚠️ confirm · `PUT /collections`: Replace all content types. A type left out is deleted with its entries, so send get_collections' list with your change. Input: collections.
- `list_entries` · `GET /collections/{collection}/entries`: Entries of one collection, pending ones too. Input: collection.
- `create_entry` · `POST /collections/{collection}/entries`: Add an entry. values holds the collection's field keys. Input: collection, values.
- `update_entry` · `PUT /collections/{collection}/entries/{id}`: Replace an entry's values; send all of them. Input: collection, id, values.
- `approve_entry` · `POST /collections/{collection}/entries/{id}/approve`: Publish an entry that came in through the public form. Input: collection, id.
- `delete_entry` ⚠️ confirm · `DELETE /collections/{collection}/entries/{id}`: Delete an entry. Input: collection, id.

### People

- `list_members` · `GET /members`: Members and newsletter subscribers.
- `set_member_settings` · `PUT /member-settings`: Turn member sign-in and the newsletter box on the website on or off. Live after deploy. Input: accounts, newsletter.
- `set_member_status` · `PATCH /members/{id}`: Block or unblock a member. Input: id, status.
- `delete_member` ⚠️ confirm · `DELETE /members/{id}`: Delete a member. Input: id.
- `list_leads` · `GET /leads`: Enquiries from a leads website.
- `get_lead` · `GET /leads/{id}`: One enquiry. Input: id.
- `update_lead` · `PATCH /leads/{id}`: Move an enquiry along or add a note. Input: id, status?, note?.
- `delete_lead` ⚠️ confirm · `DELETE /leads/{id}`: Delete an enquiry. Input: id.

### Automation

- `list_webhooks` · `GET /webhooks`: Webhooks and their recent deliveries. Secrets aren't returned.
- `add_webhook` · `POST /webhooks`: Call an https URL when something happens. Returns the signing secret once. Input: url, events.
- `test_webhook` · `POST /webhooks/{id}/test`: Send a test event and report the answer. Input: id.
- `delete_webhook` ⚠️ confirm · `DELETE /webhooks/{id}`: Remove a webhook. Input: id.

### Code

- `list_files` · `GET /files`: Files in the store's codebase.
- `read_file` · `GET /file`: Read a file. Input: path.
- `write_file` · `PUT /file`: Create or replace a file. Live after deploy, except dashboard.json and store.json's commerce, which apply at once. dashboard.json is the owner's admin dashboard: { widgets: [{ type: stat|chart|top-products|recent-orders|setup, metric?, period?, width?, title? }] }; read_docs has the choices. Input: path, content.
- `delete_file` ⚠️ confirm · `DELETE /file`: Delete a file. Input: path.

## Public storefront endpoints

No key. Under `https://app.enterprised.app/api/v1/stores/{slug}`.

- `GET /`: Store name, tagline, currency, website and payment provider.
- `GET /products`: Every product. Prices in the currency's minor units.
- `GET /products/{id}`: One product.
- `GET /products/{id}/availability`: Whether a product and each of its choices can be bought now: { available, choices: [{ value, available }] }.
- `POST /cart`: Price a cart: { items: [{ id, qty }], coupon?, buyer?: { email, state, city, pincode }, method?: "cod" }. Returns lines, discount, shipping, codFee, tax and total.
- `POST /checkout`: Place an order: { items, customer, coupon?, method?: "cod", idempotencyKey?, returnUrl? }. Online orders return what the payment provider's checkout needs.
- `POST /checkout/verify`: Confirm an online payment: { orderId, paymentId?, signature? }.
- `GET /orders/{ref}`: A buyer's own order; needs ?email= matching the order.
- `GET /orders/{ref}/returns`: A buyer's return requests on their order; needs ?email=.
- `POST /orders/{ref}/returns`: Ask to return items: { email, lines: [{ id, qty }], reason? }. Needs the order's email; allowed for a few days after payment (commerce.returns.days, default 7).
- `GET /invoice/{order}`: Printable invoice or credit note; needs the signed ?t= from the buyer's link.
- `POST /webhooks/{provider}`: Payment, refund and dispute events from razorpay, cashfree or stripe. Signed by the provider.
- `GET /reviews`: Reviews of a product: ?product=<id>.
- `POST /reviews`: Add a review: { product, name, rating, text }.
- `POST /leads`: Send an enquiry on a leads website.
- `POST /forms/{collection}`: Submit a collection's public form; held until the owner approves it.
- `GET /collections/{collection}`: Published entries of a collection that is open to the API.
- `POST /members/code`: Email a sign-in code to a store member.
- `POST /members/verify`: Exchange the code for a member session.
- `GET /members/me`: The signed-in member.
- `POST /members/me`: Change the signed-in member's details.
- `POST /members/logout`: End the member session.
- `POST /newsletter`: Subscribe an email address; it must be confirmed from the email.
- `GET /newsletter/confirm`: Confirm a subscription (link in the email).
- `GET /newsletter/unsubscribe`: Unsubscribe (link in the email).
- `POST /chat`: Ask the store's shopping assistant.
- `GET /chat.js`: The assistant's widget.
- `POST /voice`: Speak to the shopping assistant.
- `GET /robots.txt`: robots.txt.
- `GET /sitemap.xml`: Sitemap.
- `GET /products.xml`: Google Merchant Center feed.
- `GET /llms.txt`: What the store sells, for AI assistants.
- `GET /md/*`: Home and product pages as Markdown.
- `POST /mcp`: The shopper's MCP server: browse, price a cart, get a checkout link, check an order.
- `GET /mcp`: 405: the server has no event stream.

## Platform endpoints

- `POST /mcp`: The owner's MCP server. Bearer ent_ token or OAuth.
- `GET /mcp`: 405: the server has no event stream.
- `GET /api/v1/openapi.json`: This API, as OpenAPI 3.1.
- `GET /api/v1/agent-guide.md`: The guide for AI agents.
- `GET /.well-known/oauth-protected-resource`: OAuth: protected resource metadata.
- `GET /.well-known/oauth-protected-resource/mcp`: OAuth: protected resource metadata for /mcp.
- `GET /.well-known/oauth-authorization-server`: OAuth: server metadata.
- `POST /oauth/register`: OAuth: register a client.
- `POST /oauth/token`: OAuth: exchange or refresh a token.
- `GET /api/auth/*`: Sign-in (Better Auth).
- `POST /api/auth/*`: Sign-in (Better Auth).
- `POST /api/projects`: Create a project (the CLI).
- `POST /api/projects/{slug}/deploy`: Deploy a project (the CLI).
- `GET /projects/{slug}/admin/api/live`: Live data for a project's dashboard.
- `POST /api/app/device`: Register the owner's iPhone for notifications.
- `POST /webhooks/billing`: Subscription payments, signed by Cashfree.
- `GET /media/{store}/{file}`: An uploaded image or video.

