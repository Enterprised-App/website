// One-off: creates stub articles for every nav item (skips files that exist).
import fs from "node:fs";
const tree = {
 "Getting started": ["Create your store","Add products","Choose and edit a theme","Connect your domain","Go-live checklist"],
 "Payments": ["Connect Razorpay","Connect Cashfree","UPI, cards, netbanking and wallets","Cash on delivery","Refunds","Settlements and reconciliation"],
 "GST and invoices": ["Set up GST","HSN codes and tax rates","Invoice numbering","Credit notes and returns","GSTR-1 export","E-invoicing","Record keeping"],
 "Orders and shipping": ["Order lifecycle","Shiprocket","Delhivery","Pincode serviceability","Returns and RTO"],
 "Email and WhatsApp": ["Verify your sending domain","Edit email templates","Set up WhatsApp","Email limits and top-ups","Bounces and unsubscribes"],
 "Migrate from Shopify": ["Before you start","Export from Shopify","Run the importer","Redirects and SEO checklist","Switch your domain","After you switch"],
 "Data and backups": ["How backups work","Restore deleted items","Export everything","Delete your data"],
 "Account and billing": ["Plans and limits","Your subscription invoice and GST","Staff roles and 2FA","Cancel your plan"],
 "Developers": ["API overview","Authentication and scopes","Webhooks","Rate limits","Errors","Changelog"],
 "Trust": ["Security and privacy","Status page","Contact support"],
};
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
for (const [g, pages] of Object.entries(tree)) {
 fs.mkdirSync(`content/docs/${slug(g)}`, {recursive:true});
 pages.forEach((t,i) => {
  const f = `content/docs/${slug(g)}/${slug(t)}.md`;
  if (fs.existsSync(f)) return;
  const dev = g === "Developers";
  fs.writeFileSync(f, `---
title: ${t}
description: ${t} for your store. ${dev ? "Coming soon." : "Draft page, steps to be confirmed."}
group: ${g}
order: ${i+1}
lastReviewed: 2026-12-02
tags: [${slug(g)}]
---

${dev ? "[COMING SOON]" : "[DRAFT]"} [CONFIRM LABELS WITH PRODUCT]

## What you will do

${t}: one sentence to be written once the product behaviour is final.

## Before you start

- [ ] To be listed.

## Steps

1. To be written. Use the exact button labels in **bold**.

[SCREENSHOT: describe the screen]

## Check that it worked

To be written.

## If something goes wrong

- To be written (3 to 5 common problems with fixes).

## Related

- [Documentation home](/docs)
- [Contact support](/docs/trust/contact-support)
- [Pricing](/pricing)
`);
 });
}
