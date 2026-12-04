---
title: Set up GST
description: Enter your GSTIN, set tax on products, choose invoice numbering and preview a sample invoice before you go live.
group: GST and invoices
order: 1
lastReviewed: 2026-12-02
tags: [gst, invoices]
---

[CONFIRM LABELS WITH PRODUCT]

## What you will do

Set up GST so every order gets a correct, numbered tax invoice.

## Before you start

- Your GSTIN and the legal name on your GST certificate (if you are registered).
- HSN code and GST rate for each product. Ask your CA, CPA or CFA if unsure.

## Steps

1. Open **Settings > Tax and invoices**.
2. Enter your **GSTIN** and **Legal name**.
3. Choose your **Registration type**: **Registered**, **Unregistered** or **Composition**. Unregistered and composition sellers do not charge GST on invoices.
4. Open each product and fill **HSN code** and **GST rate**. Use **Bulk edit** for many products.
5. Choose **Prices include tax** or **Prices exclude tax**. Inclusive means the price on the product page is what the customer pays.
6. Set **Invoice prefix** (for example `INV-`) and **Financial year** (April to March). Numbers run in sequence without gaps.
7. Click **Preview sample invoice** and check the GSTIN, HSN, taxable value and tax lines.

[SCREENSHOT: Settings > Tax and invoices]

## Inter-state orders

When the delivery state differs from your state, the invoice shows **IGST** at the full rate. Same-state orders split into **CGST** and **SGST**, half each. For an item of ₹1,000 at 18%: same state is ₹90 CGST + ₹90 SGST, other state is ₹180 IGST.

## Check that it worked

- Place a test order. The invoice number follows your prefix.
- The tax split matches the delivery state.

## If something goes wrong

- **"Invalid GSTIN":** check all 15 characters. The state code is the first two digits.
- **No tax on invoice:** the product has no GST rate, or your registration type is Unregistered.
- **Wrong invoice number:** you changed the prefix mid-year. Invoices already issued keep their numbers.

> [!WARNING]
> Tax rules change. Check your filing with your CA, CPA or CFA.

## Related

- [HSN codes and tax rates](/docs/gst-and-invoices/hsn-codes-and-tax-rates)
- [Credit notes and returns](/docs/gst-and-invoices/credit-notes-and-returns)
- [GSTR-1 export](/docs/gst-and-invoices/gstr-1-export)
