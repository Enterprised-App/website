---
title: How to get your online store recommended by ChatGPT and other AI assistants
description: Shoppers ask AI assistants what to buy. Here is what assistants read, and the practical steps that make your products easy for them to find and recommend.
date: 2026-12-04
author: The Enterprised team
---

"Suggest a good cotton saree under ₹1,500." More shoppers now type questions like this into ChatGPT, Claude, Gemini or Perplexity instead of Google. The assistant searches the web, reads a few pages and recommends products. If it can't read your store, you're not in the answer.

## How assistants pick stores

There is no paid placement and no secret ranking. Assistants recommend what they can find, read and trust:

- **Found.** They search the web, so normal SEO still matters: indexed pages, clear titles, links from other sites.
- **Read.** They prefer pages where the product, price and details are plain text, not hidden in images or scripts.
- **Trusted.** Consistent facts across your site and other places that mention you, such as reviews, articles and marketplaces.

## Practical steps

1. **Let AI crawlers in.** Check that your robots.txt doesn't block GPTBot, ClaudeBot or PerplexityBot.
2. **Write descriptions that answer questions.** Material, size, care, who it suits, delivery time. Assistants quote these.
3. **Put prices in text.** In rupees, on the page, matching your checkout.
4. **Publish an llms.txt.** A short Markdown file at `/llms.txt` that lists your store and products with links. It acts as a table of contents for assistants.
5. **Offer Markdown versions of pages.** A clean `.md` copy of each product page is cheaper and more accurate for a model to read than the full HTML.
6. **Add structured data.** Product schema with price and availability helps both Google and assistants.
7. **Get mentioned.** Guides, comparison posts and press that name your store are what assistants find when they research a category.

## Going further: let assistants shop

The Model Context Protocol (MCP) lets an assistant use your store's tools directly: search products, price a cart, apply a coupon and hand the shopper a checkout link. The shopper still pays on your site, so the assistant never touches money.

## How to see if it's working

- Ask assistants the questions your buyers would ask, every few weeks.
- Watch your analytics for visits from chatgpt.com, perplexity.ai and similar sites.
- Ask new customers how they found you.

## In Enterprised

Every store publishes `/llms.txt`, a Markdown version of the home page and every product page, Product schema, and a shopper MCP server at `/mcp`. You can turn the MCP off under SEO in your store admin. See [Found by AI assistants](/features/ai-search).

[Start free](https://app.enterprised.app/signup) [Found by AI assistants](/features/ai-search) [Agent-friendly stores](/blog/make-your-online-store-agent-friendly)

## Frequently asked questions

### Can I pay to be recommended by ChatGPT?

No. Assistants recommend what they can find, read and trust.

### What is llms.txt?

A short Markdown file at /llms.txt that lists your store and products for AI assistants.

### Should I block AI crawlers?

Only if you don't want assistants to recommend you. Blocking them keeps your products out of their answers.
