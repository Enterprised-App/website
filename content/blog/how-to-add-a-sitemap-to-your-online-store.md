---
title: How to add a sitemap to your online store and submit it to Google
description: What a sitemap is, what an online store's sitemap should include, and how to submit it in Google Search Console, step by step.
date: 2026-12-04
author: The Enterprised team
---

A sitemap is a file that lists the pages on your site you want search engines to find. Google can find pages without one by following links. A sitemap makes sure it finds all of them, including new products that nothing links to yet.

## What should be in an online store's sitemap

- **Your home page.**
- **Every product page** you want people to find in search.
- **Collection or category pages**, if your store has them.
- **Blog posts and guides.**

Leave out pages that shouldn't show in search: checkout, cart, account pages, search results and thank-you pages.

## Where the sitemap lives

Almost always at `/sitemap.xml` on your domain, for example `https://yourstore.in/sitemap.xml`. Your `robots.txt` file should point to it with a line like this:

```
Sitemap: https://yourstore.in/sitemap.xml
```

## How to submit it in Google Search Console

1. Go to Google Search Console and add your domain as a property.
2. Verify it. The domain option asks you to add a TXT record in your DNS.
3. Open **Sitemaps** in the left menu.
4. Enter `sitemap.xml` and press **Submit**.
5. Come back in a few days. Search Console shows how many pages it found and which ones are indexed.

## Common problems

- **"Couldn't fetch".** Open the sitemap address in a browser. If it doesn't load, fix that first.
- **Pages found but not indexed.** Usually thin or duplicate pages. Give each product a real description, not just a name and a price.
- **Old domain in the sitemap.** Connect your custom domain before you submit, so the sitemap and canonical links use it.

## Does a sitemap make me rank?

No. It helps Google find and recrawl your pages. Ranking still comes from useful pages, good titles and links from other sites. Think of the sitemap as the door, not the room.

## In Enterprised

Every store has a sitemap at `/sitemap.xml` with the home page and every product, updated as you add products, and a `robots.txt` that points to it. You only need to submit it. See [SEO for every store](/features/seo).

[Start free](https://app.enterprised.app/signup) [SEO for every store](/features/seo) [robots.txt guide](/blog/robots-txt-for-online-stores)

## Frequently asked questions

### Where is my store's sitemap?

Usually at /sitemap.xml on your domain. Your robots.txt should point to it.

### How long does Google take to read my sitemap?

Often a few days. Search Console shows when it was read and how many pages it found.

### Does a sitemap improve rankings?

No. It helps Google find your pages; rankings come from useful pages and links.
