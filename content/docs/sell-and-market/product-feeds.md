---
title: Product feeds for Google, Meta, WhatsApp and marketplaces
description: Give Google Merchant Center, Meta (Facebook and Instagram), a WhatsApp catalogue or a marketplace a private link to your products, with a check of what is wrong with each item.
group: Sell and market
order: 4
lastReviewed: 2026-12-18
tags: [sell-and-market]
---

A product feed is a file of your products that a sales channel reads from a link. Enterprised builds it fresh from your products and stock every time the channel fetches it, so it is never out of date.

## Channels

Open **Channels** in your store admin. There are four:

| Channel | File | What it is for |
| --- | --- | --- |
| **Google Merchant Center** | `google.xml` | Free listings and Shopping ads |
| **Meta (Facebook and Instagram)** | `meta.csv` | The catalogue behind shops, tags and ads |
| **WhatsApp catalogue** | `whatsapp.csv` | Products shown in your WhatsApp Business chats |
| **Marketplaces and other apps** | `catalogue.json` and `catalogue.csv` | A plain export for any service that asks for a feed |

Your older Google Merchant link, `/products.xml` on your store, now uses the same Google feed.

## Connect a channel

1. Open **Channels**, then the channel.
2. Click **Connect**. A private feed address appears. It is shown once, so copy it now.
3. Add it where the channel asks:
   - **Google**: in Merchant Center, add a product source, choose to add a file by link, and paste the address. Set your delivery charges in Merchant Center as well: the feed doesn't carry them.
   - **Meta**: in Commerce Manager, open your catalogue, add items with a data feed and paste the address.
   - **WhatsApp**: in Commerce Manager, make a catalogue with a data feed from this address, then connect that catalogue to your WhatsApp Business account.
   - **Marketplaces**: give the address to the service, or download the CSV and upload it there.

The address contains a secret. Anyone with it can read your product feed, so don't post it. **Make a new address** stops the old one, and **Turn off** stops it at once. Channels fetch on their own schedule: **Update now** checks your feed and its report, but can't make the channel fetch sooner.

## What each channel is told

On the channel's page:

- **Brand for products without one** and **Google product category** apply to products that don't have their own. If there is no brand, your store's name is sent, which is right only if you make the product.
- The list shows every product, its price, whether it is **In feed**, and its problems. Click the pencil on a product to change what this channel is told about it: title, price, sale price and its dates, brand, GTIN (barcode number), MPN, and Google category. These changes don't alter your website.
- Click **Included** on a product to keep it out of that channel. It then reads **Left out**. Click again to put it back.

## The report

Each channel has a report of what is wrong with each product before the channel finds out:

- **Errors** leave the item out of the feed, for example no price, or no `https://` image where the channel needs one.
- **Warnings** keep it in, for example a missing brand or description, a barcode number that isn't a valid GTIN, a title in all capitals, or a title over the channel's length so it is cut short.

You can filter and download the list as CSV.

> [!WARNING]
> Checkout charges the price on your website. If you override a price or sale price for a channel, the feed will differ from your website and the channel can disapprove the item. The report warns you about this.

## For AI agents

`list_channels`, `connect_channel`, `revoke_channel_feed`, `update_channel`, `get_feed_report`, `refresh_feed`, `list_channel_products` and `set_channel_products` (with `dryRun`).

## Related

- [Reports](/docs/sell-and-market/reports)
- [Redirects and SEO checklist](/docs/migrate-from-shopify/redirects-and-seo-checklist)
