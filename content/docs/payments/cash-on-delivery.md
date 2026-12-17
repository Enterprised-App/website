---
title: Cash on delivery
description: Offer cash on delivery with a fee, order limits, pincode rules, buyer confirmation by email and part payment online.
group: Payments
order: 4
lastReviewed: 2026-12-18
tags: [payments]
---

## Turn it on

1. In your store admin, open **Checkout**.
2. In the **Cash on delivery** section, tick **Offer cash on delivery**.
3. Optionally set an **Extra fee**, **Smallest order**, **Largest order** and **Pincodes** (full pincodes or their first digits).
4. Click **Save**.

Buyers then choose between paying online and cash on delivery. It is offered for delivery in India, in rupees.

## Who can pay on delivery

**Who can pay on delivery** limits it by the email address given at checkout:

- **Everyone**.
- **Returning customers**: the email has a paid order with you before.
- **Members**: the email belongs to an active member of your store.

A buyer who isn't allowed sees the reason and can pay online instead.

## Ask the buyer to confirm by email

Fake cash on delivery orders cost you the courier fee both ways. To catch them, tick **Ask the buyer to confirm by email before it ships**.

1. The buyer is emailed a link when the order is placed.
2. The link opens a page with a **Confirm my order** button. Opening the link alone does nothing, so a mail scanner can't confirm for them.
3. Until they confirm, the order shows **Waiting for the buyer to confirm** and can't be fulfilled.
4. If they don't confirm within **Hours to confirm** (1 to 168, default 24), the order is cancelled, its stock and coupon use go back, and the buyer is emailed.

To confirm for a buyer yourself, for example after calling them, open the order and click **Confirm for the buyer**. On **Orders** you can filter by **Confirmation** to see the ones still waiting.

## Take part of the payment online

To have the buyer pay part online first, fill in **Pay part online first** with a percentage of the order or a rupee amount.

- The buyer pays that part through your payment gateway at checkout. The rest is collected on delivery.
- The part is at least ₹1 and always leaves at least ₹1 for the door. For orders under ₹2 nothing is taken online.
- The order becomes **Cash on delivery** once the part is paid, and the order email says how much to keep ready.
- The order is not counted as paid revenue until you mark it delivered and paid.
- Part payment replaces email confirmation: an order with money already paid is not asked to confirm.

If you refund an order that was part paid online, the gateway returns only what it took. Return the cash part yourself. The refund shows the amount to give back by hand.

## When an order comes in

1. It appears under **Orders** as cash on delivery, and the buyer is emailed.
2. Send it.
3. When you have the money, open the order and click **Delivered and paid**. It counts as revenue from then.

If a parcel comes back, click **Cancel order**. Stock you track goes back.

A phone number can have at most 3 cash on delivery orders open at once, to limit fake orders. There is no OTP check yet.

## Stores on older theme copies

Confirmation and part payment need a checkout that handles them. Stores using the standard themes get this when their theme is updated. If you edited your theme's checkout yourself, check that it shows the part payment and the confirmation message.

## Related

- [Order lifecycle](/docs/orders-and-shipping/order-lifecycle)
- [Refunds](/docs/payments/refunds)
- [Disputes](/docs/payments/disputes)
