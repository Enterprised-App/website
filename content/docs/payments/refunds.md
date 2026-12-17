---
title: Refunds
description: Refund all or part of an order from your store admin, and see payment disputes.
group: Payments
order: 5
lastReviewed: 2026-12-18
tags: [payments]
---

## Refund an order

1. Open the order.
2. Under **Refunds**, enter an amount, or leave it empty to refund everything left.
3. Add a reason if you like, and click **Refund**.

The money goes back through the gateway that took it, and the buyer is emailed. A refund shows **pending** until the gateway finishes it. For cash on delivery orders the refund is only recorded: return the money to the buyer yourself.

## Refund some items

Under **Refunds**, type how many of each item to refund. The refund is their price after any discount. Tick **Refund the delivery charge too** if it should go back, and **Put refunded items back in stock** if you can resell them. If the gateway later fails the refund, the stock is taken out again.

## Returns from shoppers

A shopper can ask to return items from their order for 7 days after payment. To change the number of days, set `returns` in `commerce` (0 turns returns off). You are told on your phone and by email. Open **Returns**, choose **Approve**, and when the items arrive choose **Items received: refund**. The buyer is emailed at each step. Exchanges and store credit aren't built yet.

## Keep statuses current

In your Razorpay dashboard, tick **refund.processed**, **refund.failed** and the **payment.dispute** events on your webhook. In Cashfree, add your webhook for refunds and for disputes.

## Payment disputes

When a buyer's bank disputes a payment, you can't refund that order until the dispute is answered, so the buyer isn't paid twice. See [Disputes and chargebacks](/docs/payments/disputes).

## Part-paid cash on delivery orders

If a buyer paid part of a cash on delivery order online, the gateway can only return that part. The refund records the rest as an amount you return by hand.

## If a refund fails

- **The gateway refuses it:** the message says why, often low balance in your gateway account. The refund is listed as **failed**, nothing is counted as refunded, and you can try again.
- **The gateway did not answer:** check its dashboard before trying again, so the buyer is not paid twice.

## Related

- [Disputes and chargebacks](/docs/payments/disputes)
- [Credit notes and returns](/docs/gst-and-invoices/credit-notes-and-returns)
- [Order lifecycle](/docs/orders-and-shipping/order-lifecycle)
