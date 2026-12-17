---
title: Discounts
description: Offers that apply by themselves or with a code: percent off, rupees off, buy X get Y, tiered by quantity or value, and free delivery. Includes stacking, limits and a sample-cart preview.
group: Sell and market
order: 1
lastReviewed: 2026-12-18
tags: [sell-and-market]
---

**Discounts** in your store admin holds two kinds of offer: plain **coupons** and **discounts**. A coupon is a code with a percentage or rupee amount. A discount can also apply by itself, with no code, and can be more than a flat amount.

## Make a discount

1. Open **Discounts** and click **New discount**.
2. Enter a **Name**. Buyers see it next to the saving, for example "Buy 2 get 1 free".
3. Choose **How it applies**: **By itself** (automatic) or **With a code**. For a code, enter the **Code**: letters, numbers, `-` and `_`.
4. Choose the **Type**:

| Type | What it does |
| --- | --- |
| **% off** | A percentage off, with an optional **Maximum discount (₹)** |
| **₹ off** | A rupee amount off |
| **Buy X get Y** | Buy some items and get others at a percentage off. 100% is free. The cheapest eligible items are the reward |
| **Tiered by quantity or value** | Bigger savings at higher steps, counted by **Number of items** or **Value in ₹**. Up to 10 steps |
| **Free delivery** | Delivery costs nothing |

5. Optionally limit it to chosen products or choices, and set a **Minimum value (₹)** or **Minimum items**. Minimums are counted before any discount.
6. Optionally set **Total uses**, **Uses per customer** (matched by email), and **Starts** and **Ends (last day)**.
7. Click **Try on sample carts** to see what it would take off five sample carts made from your products. Nothing is saved by trying. Then save.

You can turn a discount off and on again with **Turn off** and **Turn on**, without losing its history.

## When several discounts fit

- Tick **Combines with other discounts that combine** to let a discount stack with other discounts that also combine. They apply in order of **Priority**, lowest number first, each on what the last one left.
- A discount that doesn't combine is used alone. If more than one choice is possible, the buyer gets whichever costs them least, delivery included. A tie goes to the lower **Priority** number.
- A free-delivery discount that combines is added to any of them.
- Coupons and referral codes are always used alone.
- Nothing takes an order below ₹1. To also cap the total share taken off the goods, set **Most that can come off the goods (%)** on the **Checkout** page.

## What buyers see

The cart and checkout show each discount as its own line. Your store's theme needs to show those lines. Stores on the standard themes get this with the theme update.

## Referral program

Further down **Discounts**, **Referral program is on** gives a friend a reward on their first order and the referrer a reward after the friend pays. Both can be a percentage or a rupee amount, with a minimum order for the friend.

## For AI agents

`list_discounts`, `create_discount` and `disable_discount`, plus `list_coupons` and the coupon tools. `create_discount` takes amounts in paise and a `dryRun` that shows its effect on five sample carts without saving. The coupon tools take rupees.

## Related

- [Abandoned cart reminders](/docs/email-and-whatsapp/cart-reminders): a reminder can carry a one-time discount code.
- [Reports](/docs/sell-and-market/reports): the **Discounts** report shows what each one saved.
- [Shipping zones and rates](/docs/orders-and-shipping/shipping-zones-and-rates)
