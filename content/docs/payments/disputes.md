---
title: Disputes and chargebacks
description: See payment disputes with their reply date, collect the evidence for your bank in one page, and know what happens to refunds while a dispute is open.
group: Payments
order: 5.5
lastReviewed: 2026-12-18
tags: [payments]
---

A dispute (also called a chargeback) is when a buyer asks their bank to take a payment back. If you don't reply with proof in time, you usually lose the money.

## What you see

Enterprised hears about disputes from your payment gateway, whichever you use: Razorpay, Cashfree or Stripe. It records them under **Disputes** in your store admin, with:

- the order, the buyer, the amount and the reason the gateway gave
- the date you must reply by
- the outcome: **Open**, **Won**, **Lost** or **Closed**

The page heading adds up your open, won and lost disputes, the money lost, and the share of paid orders that were disputed. You can filter by outcome and sort by the reply date.

Only online payments can be disputed here. Cash on delivery orders never appear.

## Get told in time

When a dispute first appears, you get an email, and a notification on the iPhone app if you use it. You get a reminder again when 3 days are left and when less than a day is left, as long as the dispute is still open.

## Collect the evidence

1. Open the dispute from **Disputes**.
2. The page shows what banks usually ask for: the order and items, the buyer's name, email, phone and address, a link to the invoice, the Delhivery tracking if you shipped with it, and a timeline (order placed, paid, confirmed by the buyer, shipped, refunds).
3. Click **Print or save as PDF**.
4. Upload it in your gateway's own Disputes page. Enterprised does not send anything to the bank for you.

An AI agent can read the same evidence with `list_disputes` and `get_dispute_evidence`.

## Refunds while a dispute is open

- You can't refund an order while a dispute on it is open. The refund is refused with a message to answer the dispute first, because refunding as well could pay the buyer twice.
- If you lose a dispute, the bank has taken that money back. Later refunds on the order are limited to what is left.

## Frequently asked questions

**Does Enterprised fight the dispute for me?**
No. It collects the facts. You submit them in the gateway.

**Will disputes from a gateway I connected later show up?**
Only ones the gateway reports after you connect it and set up its webhook. See [Refunds](/docs/payments/refunds) for the events to tick.

## Related

- [Refunds](/docs/payments/refunds)
- [Cash on delivery](/docs/payments/cash-on-delivery)
- [Connect Razorpay](/docs/payments/connect-razorpay)
