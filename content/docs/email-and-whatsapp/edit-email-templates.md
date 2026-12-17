---
title: Edit email templates
description: Change the wording of the emails your shoppers get, add your colour, logo and address, preview and test them, and see what was sent.
group: Email and WhatsApp
order: 2
lastReviewed: 2026-12-18
tags: [email-and-whatsapp]
---

Your store sends emails to shoppers when something happens to their order or account. You can change the words, turn most of them off, and give them your colour and logo. Links and codes that a shopper needs, such as the invoice link or a sign-in code, are added by Enterprised under your text, so editing can't break them.

## The emails

Open **Settings** in your store admin, then **Notifications**. The list shows each email, when it is sent, whether it is **On** or **Off**, and whether you edited it.

| Email | Sent when |
| --- | --- |
| Order paid | An online payment is received |
| Order confirmation (cash on delivery) | A cash on delivery order is placed |
| Confirm a cash on delivery order | A cash on delivery order needs the buyer's yes |
| Shipped | A paid order is marked fulfilled |
| Delivered | A cash on delivery order is marked delivered and paid |
| Order cancelled | A cash on delivery order is cancelled because nobody confirmed it |
| Invoice | You send an order's invoice |
| Refund | Money is refunded |
| Return approved, Return turned down | You answer a return request |
| Abandoned cart | A cart reminder is due ([Abandoned cart reminders](/docs/email-and-whatsapp/cart-reminders)) |
| Review request | Some days after an order is fulfilled ([Reviews and questions](/docs/sell-and-market/reviews-and-questions)) |
| Referral reward | Someone orders with a buyer's referral code |
| Sign-in code | A member signs in on your website |
| Confirm newsletter | Someone asks to subscribe |

The cash on delivery confirmation, the sign-in code and the newsletter confirmation can't be turned off, because the shopper can't finish without them.

## Edit one

1. Click the email's name.
2. Change the **Subject** and the **Message**. It is plain text. Put `**bold**` around words to make them bold. Web addresses starting `https://` become links.
3. Use the variables shown under the box, such as `{{customer.name}}`, `{{order.number}}` and `{{store.name}}`. Each email has its own list. An unknown variable is refused with the list you can use.
4. Click **Send me a test**. It is sent to the store owner's own address with sample data, and never to anyone else.
5. Click **Save**.

The preview beside the form is made by the same code that sends the email, so what you see is what is sent. To go back to our wording, click **Use our wording**. Untick **Send this email** to turn it off.

Two emails, the sign-in code and the newsletter confirmation, can't carry a web address of yours.

## Colour, logo and address

On **Notifications**, under **Look**, set:

- **Colour**: like `#1a7f37`.
- **Logo**: an `https://` image address. Empty shows your store's name.
- **Address in the footer**: your postal address. Offers and reminders should carry one. If you leave it empty, your contact or GST address is used.

## See what was sent

The **Sent** list on **Notifications** shows each email as **sent**, **failed**, **bounced** or **suppressed**, with the reason. Addresses are stored only as a one-way fingerprint, so the list can't be used to read your buyers' addresses. See [Bounces and unsubscribes](/docs/email-and-whatsapp/bounces-and-unsubscribes) for why an email is suppressed.

## For AI agents

`list_email_templates`, `update_email_template` (with `dryRun` to render a preview), `set_email_branding`, `send_test_email`, `list_email_log` and `send_invoice_email` do the same.

## Related

- [Verify your sending domain](/docs/email-and-whatsapp/verify-your-sending-domain)
- [Bounces and unsubscribes](/docs/email-and-whatsapp/bounces-and-unsubscribes)
- [Abandoned cart reminders](/docs/email-and-whatsapp/cart-reminders)
