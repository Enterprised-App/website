---
title: Reports
description: Sales, products, customers, channels, markets, payment methods, discounts, returns, funnel, stock value and GST reports for your store, with CSV download. What each one counts, and what it leaves out.
group: Sell and market
order: 5
lastReviewed: 2026-12-18
tags: [sell-and-market]
---

Open **Reports** in your store admin. The sidebar then lists one page for each report. Choose a period at the top: the last 7, 30, 90 or 365 days, or any of the last 24 months. Days are Indian days. Each report has filters, sorting, and a CSV download.

Money in a report is what customers paid. It is revenue, not profit, because Enterprised does not record your costs. Each currency is shown by itself and never added to another.

## The reports

| Report | What it shows |
| --- | --- |
| **Sales** | Orders, paid by customers, discounts given, delivery and cash on delivery fees, GST included, refunds, **Net sales** and average order, by day, week or month. For one period it also compares with the period before |
| **Products** | Units sold and revenue for each product and choice. Revenue is the price after discounts, without delivery or COD fees |
| **Customers** | Customers grouped by the month of their first order, how many ordered again, and the repeat rate |
| **Channels** | Orders and net sales by where the order was placed |
| **Markets** | The same by country and state |
| **Payment methods** | The same by how the buyer paid. Cash on delivery includes orders with part paid online |
| **Discounts** | Each coupon, referral reward and offer: orders, what customers saved, and what those orders paid |
| **Returns and refunds** | Return requests in the period, and the refunds |
| **Funnel** | Product views, adds to cart and checkouts started, step by step |
| **Stock value** | Stock counted now, at today's selling price |
| **GST** | The month's tax by place of supply, HSN and rate, from your invoices and credit notes |

## How the numbers are counted

- **Net sales** is what customers paid less refunds, counted on the day of each. An order counts on the day it was paid. A cash on delivery order counts on the day you marked it delivered and paid. Cancelled orders are left out.
- A refund counts on the day it was made. Other reports count refunds on the order's own day, up to today, so they can differ from **Sales** for the same dates. Each report says so in its notes.
- **GST** is what checkout recorded on each order. A store with no GST settings records none. Orders with no invoice number yet are not included, and the report says how many. These are working figures, not a file for the GST portal.
- **Stock value** is at the selling price, not what you paid. Products you don't count stock for are not listed.
- Read the notes under each report before quoting a figure.

## The funnel

The **Funnel** counts events the storefront reports: product views, adds to cart and checkouts started. It counts events, not visitors: nothing identifies a shopper, so one person who looks twice counts twice. Events are counted per day and country only. Browsers that send the Global Privacy Control signal are not counted, and shoppers who did not consent are not counted.

Your theme must send these events. Until it does, the funnel is empty and says so. The last step, **Paid website orders**, is counted from your orders, not from the browser.

## For AI agents

`get_report` returns any report as columns, rows, totals and notes, and `compare_periods` answers "how did last week go?" with orders, money paid, refunds, net sales and average order beside the period before, with percentage change. Money is in minor units (paise).

## Related

- [Discounts](/docs/sell-and-market/discounts)
- [GSTR-1 export](/docs/gst-and-invoices/gstr-1-export)
- [Refunds](/docs/payments/refunds)
