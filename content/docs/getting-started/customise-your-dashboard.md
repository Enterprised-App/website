---
title: Customise your dashboard
description: Choose the numbers, charts and lists on your store dashboard, and see new orders as they arrive.
group: Getting started
order: 6
lastReviewed: 2026-12-15
tags: [dashboard, orders]
---

## What you will do

Choose what your store dashboard shows and in what order.

## Before you start

- You need an online store. Lead, blog and docs websites keep their own dashboards.

## Steps

1. Open your store and go to **Dashboard**.
2. Press **Customise**.
3. Use **Add widget** to add a number, chart, top products, recent orders or the setup checklist.
4. On each row, choose what it shows, the period and the size. You can also type your own title.
5. Use the arrows to reorder widgets and the bin to remove one.
6. Press **Save**. **Reset to default** brings back the original dashboard.

## Ask your agent instead

The layout is saved as `dashboard.json` in your store's files. Claude or Codex, connected over [MCP](/docs/developers/mcp-server), can read and change it with `read_file` and `write_file`. You don't need to publish your store for it to show.

## New orders

While the dashboard or another admin page is open, a new paid order updates the page and shows a notice within about 15 seconds.

## If something goes wrong

- **The default dashboard shows with a message:** `dashboard.json` has a mistake. The message says which widget. Fix it, or press **Customise** and **Save**.
- **A total says it is approximate:** some orders were paid in another currency and are converted at fixed rates.

## Related

- [Contact support](/docs/trust/contact-support)
