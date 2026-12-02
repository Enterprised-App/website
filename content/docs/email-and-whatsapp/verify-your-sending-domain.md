---
title: Verify your sending domain
description: Add SPF, DKIM and DMARC records so order emails reach the inbox and not spam.
group: Email and WhatsApp
order: 1
lastReviewed: 2026-12-02
tags: [email, dns]
---

[CONFIRM LABELS WITH PRODUCT]

## What you will do

Prove you own your domain so order emails land in the inbox, not spam.

## Before you start

- Login to wherever your domain's DNS is managed.
- Your store's **Settings > Email > Sending domain** page open in another tab.

## Why it matters

Gmail and Yahoo filter mail that is not signed by the sender's own domain. Verified mail from `orders@yourbrand.in` is trusted more than mail from a shared address.

## Steps

1. Open **Settings > Email > Sending domain** and enter your domain. Click **Get records**.
2. Add these records at your DNS provider. **Values below are examples. Use the ones your admin shows.**

| Type | Name | Value (example) |
| --- | --- | --- |
| TXT (SPF) | `@` | `v=spf1 include:mail.example.net ~all` |
| CNAME (DKIM 1) | `k1._domainkey` | `k1.dkim.example.net` |
| CNAME (DKIM 2) | `k2._domainkey` | `k2.dkim.example.net` |
| CNAME (DKIM 3) | `k3._domainkey` | `k3.dkim.example.net` |
| TXT (DMARC) | `_dmarc` | `v=DMARC1; p=none; rua=mailto:you@yourbrand.in` |

3. Click **Check records**.

[SCREENSHOT: Sending domain page showing records]

## Where to add records

- **GoDaddy:** My Products > DNS > Add New Record.
- **Namecheap:** Domain List > Manage > Advanced DNS > Add New Record.
- **Cloudflare:** DNS > Records > Add record. Set CNAMEs to **DNS only**.
- **BigRock:** Manage Domain > DNS Management > Add Record.

## How long it takes

Usually minutes, sometimes up to 48 hours. Click **Check records** again later.

## Until you are verified

We send from a shared address with your store name. Replies go to your support email.

## Check that it worked

All five rows show **Verified**. Send a test email from **Edit email templates** to a Gmail address and open **Show original**: SPF, DKIM and DMARC say PASS.

## If something goes wrong

- **Record not found:** some providers add your domain automatically. Enter `k1._domainkey`, not `k1._domainkey.yourbrand.in`.
- **SPF already exists:** merge into one SPF record. A domain can have only one.
- **Cloudflare proxy on:** switch CNAMEs to DNS only.

## Related

- [Edit email templates](/docs/email-and-whatsapp/edit-email-templates)
- [Email limits and top-ups](/docs/email-and-whatsapp/email-limits-and-top-ups)
- [Bounces and unsubscribes](/docs/email-and-whatsapp/bounces-and-unsubscribes)
