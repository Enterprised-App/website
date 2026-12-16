---
title: Refunds
description: Refund all or part of an order, or just some of its items, through the gateway that took the payment.
group: Payments
order: 5
lastReviewed: 2026-12-16
tags: [payments]
---

## What you will do

Send money back to a buyer from the order page. The refund goes through Razorpay, Cashfree or Stripe, whichever took the payment. The buyer is emailed, and a GST credit note is made if the order had an invoice.

## Steps

1. Open **Orders** and choose the order.
2. Under **Refunds**, leave the amount empty to refund everything that is left, or type an amount.
3. To refund some items instead, type how many of each. The refund is their price after any discount. Tick **Refund the delivery charge too** if it should go back.
4. Tick **Put refunded items back in stock** if you can resell them.
5. Choose **Refund**.

## Returns from shoppers

A shopper can ask to return items from their order for 7 days after payment. To change the number of days, set `returns` in `commerce` (0 turns returns off). You are told on your phone and by email. Open **Returns**, choose **Approve**, and when the items arrive choose **Items received: refund**. The buyer is emailed at each step.

## Check that it worked

The refund shows on the order with its status. **Pending** means the gateway is still processing it. Banks can take 5 to 7 working days to show it.

## If something goes wrong

- **The gateway refused it.** The refund is listed as **failed**, nothing is counted as refunded, and you can try again.
- **"The gateway didn't answer".** Check the gateway's dashboard before trying again, in case it went through.
- **Cash on delivery.** Enterprised only records the refund. Return the money to the buyer yourself.
- **Exchanges and store credit** aren't built yet.

## Related

- [Documentation home](/docs)
- [Credit notes and returns](/docs/gst-and-invoices/credit-notes-and-returns)
- [Contact support](/docs/trust/contact-support)
