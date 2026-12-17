---
title: Abandoned cart reminders
description: Email shoppers who left items in their cart, with timing, an optional one-time discount, quiet hours, a daily limit and one-click unsubscribe. WhatsApp reminders are not built yet.
group: Email and WhatsApp
order: 2.5
lastReviewed: 2026-12-18
tags: [email-and-whatsapp]
---

Cart reminders email a shopper who left items in their cart and gave their email address. They are **off until you turn them on**, and they are by email only. WhatsApp and SMS reminders are not built yet.

## Who is emailed

A reminder goes only to a shopper who agreed to it:

- they ticked the reminder box at checkout, or
- they are a confirmed subscriber to your newsletter.

A shopper who has bought the cart's items, who clicked the unsubscribe link, or who has had every reminder, is not emailed again. Every reminder carries an unsubscribe link, and mail apps get the one-click unsubscribe header.

> [!NOTE]
> The reminder box is part of your store's checkout. Stores on the standard themes get it with the theme update. If you edited the checkout yourself, your theme must ask for consent and send it with the cart. Without that, only newsletter subscribers are emailed.

## Turn them on

1. In your store admin, open **Cart reminders**.
2. Tick **Send cart reminders**.
3. Under **Reminders**, set the hours after the cart was last changed. The default is 1, 24 and 72 hours. You can have up to 5 reminders, up to 14 days (336 hours) after the cart changed, each later than the one before. Leave a box empty for fewer.
4. Optionally set a **Discount** (a percentage or a rupee amount) and tick the reminders that should carry it. Each shopper gets a different code that works once, only for them, for 7 days. Without a discount, none is offered.
5. Set **Quiet from** and **Quiet until**, in Indian time. Nothing is sent on its own in those hours. The default is 9 pm to 9 am.
6. Set **Most reminders a day** for the whole store, up to 500. The default is 200.
7. Click **Save**. The page shows a preview of the email.

Shoppers who agreed are then emailed automatically.

## What the shopper gets

The email lists the items at today's prices, the cart total, the discount code if there is one, and a **Pick up where you left off** link. The link works for 7 days and opens your checkout with the cart filled in. Prices are checked again at checkout.

A reminder that is more than 2 days late, for example because reminders were off, is skipped rather than sent.

## See the results

Open **Abandoned carts**. It lists carts with an email that were not bought, from the last 30 days: the items, how many reminders were sent, whether the link was opened, and the order if they bought. The top of the page shows abandoned carts and their value, recovered orders and revenue, and the recovery rate.

To email one cart yourself, click **Preview** to read the message, then **Send reminder**. It is refused if the shopper didn't agree, unsubscribed, already bought, has had all reminders, or the daily limit is reached.

## For AI agents

`list_abandoned_carts`, `get_recovery_settings`, `set_recovery_sequence` and `send_recovery` do the same. `send_recovery` can be run with `dryRun` to show the message without sending.

## Related

- [Edit email templates](/docs/email-and-whatsapp/edit-email-templates)
- [Bounces and unsubscribes](/docs/email-and-whatsapp/bounces-and-unsubscribes)
- [Discounts](/docs/sell-and-market/discounts)
