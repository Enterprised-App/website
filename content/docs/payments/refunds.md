---
title: Refunds
description: Refund all or part of an order from your store admin, and see payment disputes.
group: Payments
order: 5
lastReviewed: 2026-12-15
tags: [payments]
---

## Refund an order

1. Open the order.
2. Under **Refunds**, enter an amount, or leave it empty to refund everything left.
3. Add a reason if you like, and click **Refund**.

The money goes back through the gateway that took it, and the buyer is emailed. A refund shows **pending** until the gateway finishes it. For cash on delivery orders the refund is only recorded: return the money to the buyer yourself.

## Keep statuses current

In your Razorpay dashboard, tick **refund.processed**, **refund.failed** and the **payment.dispute** events on your webhook. In Cashfree, add your webhook for refunds and for disputes.

## Payment disputes

When a buyer's bank disputes a payment, the order shows it with the date to reply by, and you get an email and a notification on the iPhone app if you use it. Send your proof from your gateway's dashboard.

## If a refund fails

- **The gateway refuses it:** the message says why, often low balance in your gateway account. Nothing is recorded as refunded.
- **The gateway did not answer:** check its dashboard before trying again, so the buyer is not paid twice.

## Related

- [Credit notes and returns](/docs/gst-and-invoices/credit-notes-and-returns)
- [Order lifecycle](/docs/orders-and-shipping/order-lifecycle)
