---
title: Connect your Razorpay account
description: Add your Razorpay keys, set the webhook and place a test order so customer money settles straight into your account.
group: Payments
order: 1
lastReviewed: 2026-12-02
tags: [razorpay, payments]
---

[CONFIRM LABELS WITH PRODUCT]

## What you will do

Connect your own Razorpay account so customers pay you directly.

> [!NOTE]
> We never see your customers' card details and we never hold your money. Payments settle into your Razorpay account.

## Before you start

- A Razorpay account with KYC complete. Razorpay approves accounts, not us.
- Your store created and at least one product added.
- Access to your Razorpay dashboard.

## Steps

1. Log in to the Razorpay dashboard and open **Account & Settings > API Keys**.
2. Click **Generate Key**. Copy the **Key ID** and **Key Secret**. Razorpay shows the secret only once, so save it now.
3. In our admin, open **Integrations** and choose **Razorpay**. Copy the **Webhook URL** shown there.
4. In Razorpay, open **Account & Settings > Webhooks** and click **Add New Webhook**. Paste the URL, make up a **Secret** of at least 8 characters, tick **order.paid** and click **Create Webhook**.
5. Back in our admin, paste the **Key ID**, **Key secret** and the same **Webhook secret**, then click **Connect Razorpay**.
6. Publish your store, then place a small test order and pay with UPI.

[SCREENSHOT: Settings > Payments with the Razorpay fields filled in]

## Check that it worked

- The test order shows as **Paid** in **Orders**, even if you close the payment page right after paying.
- Razorpay's dashboard lists the payment under **Transactions**.
- Refund the test payment from your Razorpay dashboard when you are done.

## When money arrives

Settlement timing is Razorpay's own. For domestic payments it is usually T+2 working days. Your Razorpay fee (2% plus GST at the standard domestic rate) is charged by Razorpay. We add no fee.

## If something goes wrong

- **Webhook deliveries fail with 401:** the webhook secret in Razorpay differs from the one in our admin. Paste it again in **Integrations > Razorpay**, without spaces.
- **"KYC not complete":** Razorpay limits live payments until KYC is approved. Finish KYC in Razorpay, then retry.
- **Test payment stays "Pending":** the webhook is missing or has the wrong URL. We also check unpaid orders with Razorpay every minute for a day. Check **Webhooks** in Razorpay for failed deliveries.
- **"Invalid key":** you pasted a test-mode key for live mode, or the other way round. Use keys from the same mode.

## Related

- [Cash on delivery](/docs/payments/cash-on-delivery)
- [Settlements and reconciliation](/docs/payments/settlements-and-reconciliation)
- [Refunds](/docs/payments/refunds)
