---
title: robots.txt for online stores: what to allow, what to block
description: What robots.txt does, a safe default for an online store, and the mistakes that quietly remove a store from Google.
date: 2026-12-04
author: The Enterprised team
---

`robots.txt` is a small text file at the root of your site that tells crawlers which paths they may visit. For an online store, it should be short and boring. Most robots.txt problems come from adding too much.

## A safe default

```
User-agent: *
Allow: /
Disallow: /checkout

Sitemap: https://yourstore.in/sitemap.xml
```

This lets every crawler read your store, keeps checkout out, and points to your sitemap.

## What to block

- **Checkout and cart.** Useless in search results.
- **Account and order pages.** Private to each buyer.
- **Internal search result pages,** if your store creates many of them.

## What never to block

- **Product and collection pages.** That is your store.
- **Images, CSS and JavaScript.** Google needs them to see the page the way buyers do.
- **The whole site.** `Disallow: /` under `User-agent: *` removes you from search. It sometimes gets left in after a store was under construction.

## robots.txt is not a lock

Blocked pages can still show in search if other sites link to them, and anyone can read the file. To keep a page out of search, use a `noindex` tag. To keep it private, put it behind a login.

## What about AI crawlers?

AI assistants have their own crawlers, such as GPTBot and ClaudeBot, and they follow robots.txt. If you want assistants to recommend your products, let them in. You can block one by name:

```
User-agent: GPTBot
Disallow: /
```

## How to check yours

Open `yourstore.in/robots.txt` in a browser. Then use the robots.txt report in Google Search Console to see what Google fetched and any errors.

## In Enterprised

Every store has the safe default above. To change it, write your own rules in Settings. If you leave out the Sitemap line, it is added for you. See [SEO for every store](/features/seo).

[Start free](https://app.enterprised.app/signup) [SEO for every store](/features/seo) [Sitemap guide](/blog/how-to-add-a-sitemap-to-your-online-store)

## Frequently asked questions

### Where is robots.txt?

At /robots.txt on your domain.

### Can robots.txt hide a page from Google?

Not reliably. Use a noindex tag to keep a page out of search.

### Should I block checkout pages?

Yes. They are useless in search results.
