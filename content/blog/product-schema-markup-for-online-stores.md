---
title: Product schema markup for online stores, explained simply
description: What Product structured data is, which fields matter for price and stock in Google results, and how to check your store's markup.
date: 2026-12-04
author: The Enterprised team
---

Structured data is a small block of code on a page that tells search engines exactly what is on it. For a product page, it says: this is a product, it costs ₹799, it is in stock, and this is its picture. Google can use that to show price and availability right in search results.

## What it looks like

Most stores use JSON-LD, a script tag in the page head:

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Handloom cotton saree",
  "image": "https://yourstore.in/images/saree.jpg",
  "description": "Pure cotton, 6.2 m with blouse piece.",
  "sku": "saree-01",
  "brand": { "@type": "Brand", "name": "Your Store" },
  "offers": {
    "@type": "Offer",
    "price": "799.00",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://yourstore.in/products/saree-01"
  }
}
```

## The fields that matter most

- **name, image, description.** The basics. Use the same words as on the page.
- **offers.price and priceCurrency.** In rupees, matching the price buyers see.
- **offers.availability.** InStock or OutOfStock. Keep it true.
- **brand and sku.** Help Google tell your products apart.

Reviews and ratings can be added too, but only real reviews from your own customers. Made-up ratings break Google's rules and can get your rich results removed.

## How to check it

1. Open Google's Rich Results Test and paste a product page address.
2. It shows which structured data it found and any errors.
3. After a few weeks, Search Console shows a report for product snippets and merchant listings.

## Common mistakes

- **Price in the markup doesn't match the page,** often after a sale ends.
- **Markup on pages that aren't products,** such as the home page saying it's a product.
- **Duplicate blocks** from a theme and a plugin both adding markup.

## In Enterprised

Every product page gets Product JSON-LD with name, description, image, SKU, brand, price in rupees and in-stock status, and the home page gets OnlineStore markup. It's written over whatever the theme outputs, so there are no duplicates. See [SEO for every store](/features/seo).

[Start free](https://app.enterprised.app/signup) [SEO for every store](/features/seo) [Google Shopping guide](/blog/how-to-list-products-on-google-shopping-for-free-in-india)

## Frequently asked questions

### Is product schema required for Google?

No, but it helps Google show price and availability in results.

### Can I add reviews to product schema?

Only real reviews from your own customers. Made-up ratings break Google's rules.

### How do I test my product schema?

Paste a product URL into Google's Rich Results Test.
