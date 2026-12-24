---
title: Shipping zones and rates
description: Charge for delivery by country, state or pincode, with flat, per-item, weight, order-total, free-over and pickup rates, delivery estimates and order cut-off times.
group: Orders and shipping
order: 1.5
lastReviewed: 2026-12-18
tags: [orders-and-shipping]
---

By default a store charges one **Delivery fee** with a free-delivery limit, set on the **Checkout** page. Shipping zones let you charge differently by place, and offer the buyer a choice of delivery options.

## How it works

- A **zone** is a place: countries, Indian states, pincodes, or any mix. It has **rates**, the delivery options a buyer in that zone can choose.
- An address belongs to the **first zone, in match order, that fits all the lists it has**. A zone with nothing listed fits everywhere. A zone with only states or pincodes is in India.
- The buyer sees the rates of their zone with each price and estimate, and chooses one. The store prices the order itself and checks the choice again when the order is placed, so a buyer can't pick a rate that no longer fits.
- The chosen rate is saved on the order.

> [!WARNING]
> Once any rate is on, an address that is in no zone, or in a zone with no rate that fits, can't order. Keep a last zone with no places listed if you want a rate for everywhere else.

If no zone has an active rate, checkout keeps charging by the **Delivery fee** on the **Checkout** page, exactly as before.

## Add a zone and its rates

1. In your store admin, open **Shipping**.
2. Click **New zone**. Enter a **Name** and any of **Countries**, **Indian states** and **Pincodes**, separated by commas. Pincodes can be whole pincodes, their first digits, or ranges like `560001-560099`.
3. Set **Match order**: lower goes first.
4. Click **Save zone**, then **Add rate** on it.

Each rate has a **Name** that buyers see, a **Type**, and:

| Type | What it charges |
| --- | --- |
| **Flat charge** | One charge for the order, or for each parcel |
| **Per item** | The charge for every item |
| **By weight** | By the parcel's weight, from tiers written as `up to grams = charge` |
| **By order total** | By the goods total after discounts, from tiers written as `order total from = charge` |
| **Free over an amount** | Free once the order reaches **Free from**, otherwise the charge |
| **Local pickup** | The charge you set, often nothing. Never chosen for the buyer: they must pick it |

You can also set a **Delivery estimate** such as `2-4 days`, an **Order cut-off time** such as `14:00` (shown to buyers as the time to order by for same-day dispatch) and the **Order in the list**. The first rate that isn't pickup is chosen to begin with. Turn **Offer this rate** off to hide a rate without deleting it.

## Weights and separate parcels

For a **By weight** rate, fill in **Weight (grams)** on each product. If any item in the order has no weight, that rate is not offered: Enterprised never guesses a weight. Tick **Ships separately: each one is its own parcel** on a product that needs its own box. Flat, free-over and weight rates are charged for each parcel.

## Check it before buyers do

At the bottom of **Shipping**, **Test an address** takes a product, a quantity and an address, and shows whether you deliver there and what each option costs. Nothing is saved.

## Discounts and cash on delivery

Each rate is priced with the discounts the cart would get, so a free-delivery discount shows in the price of the rate. Cash on delivery still has its own fee and its own pincode rules on the **Checkout** page. See [Cash on delivery](/docs/payments/cash-on-delivery).

## For stores on older themes

Choosing a rate needs a checkout that shows the options. A theme that doesn't show them is charged the first rate that isn't pickup. If your theme was edited by hand, call `POST /shipping/rates` on the store API to get the options; see the [API reference](/docs/developers/api-reference).

## AI agents

An agent can read and change zones and rates (`list_shipping_zones`, `create_shipping_zone`, `create_shipping_rate` with `dryRun`, and the update and delete tools) and check an address with `test_shipping`.

## Related

- [Order lifecycle](/docs/orders-and-shipping/order-lifecycle)
- [Delhivery](/docs/orders-and-shipping/delhivery)
- [Pincode serviceability](/docs/orders-and-shipping/pincode-serviceability)
