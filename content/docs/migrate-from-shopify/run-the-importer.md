---
title: Import your products
description: Bring your products over from Shopify, WooCommerce, WordPress or any spreadsheet with one file.
group: Migrate from Shopify
order: 3
lastReviewed: 2026-12-16
tags: [migrate-from-shopify]
---

## What you will do

Upload the product export from your old shop. Enterprised reads it and adds the products. It works with Shopify and WooCommerce exports, a WordPress export, a `products.json` file, or any spreadsheet that has a name column and a price column.

## Before you start

- [ ] Export your products from the old shop. In Shopify that is **Products > Export**. In WooCommerce it is **Products > Export**. In WordPress it is **Tools > Export > Products**.
- [ ] Prices in the file are read as rupees.

## Steps

1. Open **Products** in your store.
2. Choose **Import** and pick the file.
3. Wait for the message at the top of the page. It says how many products were added and which were skipped.

Agents can do the same with the `import_products` operation.

## What comes across

- Name, description, first image, price, and stock counts.
- Variants. If every variant has the same price, they become choices on one product. If prices differ, each variant becomes its own product, because a choice here can't change the price.
- Draft and archived products are left out.

## Check that it worked

Open **Products** and look through the list. Importing the same file twice is safe: a product whose name is already in your store is skipped.

## If something goes wrong

- **A product was skipped for "no price in the file".** Add a price in the file and import again.
- **"Couldn't read that file".** Export again as CSV, or send the file as exported without opening and saving it in another program.
- **The file is over 5 MB.** Split it into parts and import each.
- **Customers, orders, collections and redirects.** Only products are imported for now.

## Related

- [Documentation home](/docs)
- [Contact support](/docs/trust/contact-support)
- [Pricing](/pricing)
