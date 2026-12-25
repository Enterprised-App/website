---
title: Connect your domain
description: "Connect a domain you own to your store on a paid plan: add it under Domains, add the DNS records, and press Check now."
group: Getting started
order: 4
lastReviewed: 2026-12-25
tags: [getting-started]
---

Use your own domain, like `shop.example.com`, for your store. It needs a paid plan.

## Before you start

- You are on a paid plan (Starter, Growth or Scale). The Free plan is subdomain only.
- You own the domain. We do not sell or register domains.
- You can log in to the DNS settings at the company where you bought it (your registrar).

## Steps

1. In your store admin, open **Domains**.
2. Add your domain, for example `shop.example.com`.
3. The page shows the DNS records to add. At your registrar, add a CNAME record that points your domain to `stores.enterprised.dev`. While the domain is pending, also add the ownership record shown on the page.
4. Wait a little, then press **Check now**. The app also checks again every 5 minutes by itself. Cloudflare issues the HTTPS certificate once the records are found.
5. When the status is **active**, open your domain. Your store answers there.

You can also ask your AI agent to do the first step. It calls `add_domain`, and you add the records it shows.

## What the status means

| Status | Meaning |
| --- | --- |
| pending | We are waiting for your DNS records and the certificate. |
| active | The domain works and serves your store over HTTPS. |
| failed | The records were not found or the check did not pass. Fix the records, then press **Check now**. |

## Subdomain or bare domain

A subdomain like `shop.example.com` is the simplest. A bare domain like `example.com` (an apex domain) can only point to us if your registrar supports CNAME flattening or ALIAS records. If it does not, use a subdomain.

## How many domains you can connect

| Plan | Domains per store |
| --- | --- |
| Free | 0 (subdomain only) |
| Starter | 1 |
| Growth | 3 |
| Scale | 10 |

## Your old address

Once a domain is active, the old `your-store.enterprised.dev` address redirects to it. Until then it keeps working as before.

## Remove a domain

Remove it from **Domains**. This deletes it: your store stops answering on that address. You can add it again later. A store cannot be transferred to another owner while it has a custom domain, so remove it first.

## If something goes wrong

- **Still pending:** DNS changes can take a while to spread. Wait, then press **Check now**.
- **Wrong record:** the CNAME must point to `stores.enterprised.dev`, and the ownership record must match what the page shows, exactly.
- **Registrar proxy on:** if your registrar or DNS provider proxies the record (an orange cloud, for example), turn the proxy off so the records can be read.
- **Failed or pending for 7 days:** the domain is removed. Add it again after fixing the records.

## What it does not do

- We do not sell or register domains. You bring your own.

## Related

- [Documentation home](/docs)
- [Contact support](/docs/trust/contact-support)
- [Pricing](/pricing)
