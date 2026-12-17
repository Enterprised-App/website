---
title: PDF invoices, packing slips and the accountant's zip
description: Download a numbered PDF for any invoice or credit note, print a packing slip for each parcel, and hand your accountant one zip for the month.
group: GST and invoices
order: 3.5
lastReviewed: 2026-12-18
tags: [gst-and-invoices]
---

## Invoices and credit notes as PDF

Every invoice and credit note is a web page and also a PDF. Both are made from the same record of the order as it was sold, so they can't disagree, and a later price or tax change never alters an old invoice.

- **You:** open **Invoices** in your store admin and click **PDF** next to a document, or open an order and click **Invoice**.
- **The buyer:** the order confirmation email links to the invoice page and to its PDF. A signed-in member can also download it from their account. Each link carries a code that only that buyer has.
- **An agent or your own system:** `get_invoice_link` returns both links, and `send_invoice_email` emails the invoice to the buyer. Pass a refund id to `get_invoice_link` for that refund's credit note.

The total is also written in words, for example "Rupees One Lakh Five and Fifty Paise Only", as accountants expect.

### Credit notes

A credit note is made when a refund is completed, not while it is pending or if the gateway refuses it, so the numbering never has a gap. A refund of particular items names those items on the credit note. See [Credit notes and returns](/docs/gst-and-invoices/credit-notes-and-returns).

### Make the stored PDF again

The PDF is stored when first made. An agent can replace it with a fresh one using `regenerate_invoice`. The number and the figures stay exactly as they were, because they come from the order as it was sold.

## Packing slips

Open an order and click **Packing slip**. You get a PDF with the buyer's address, the items and quantities, and what to collect on delivery for a cash on delivery order. It has no prices, so it is safe to put in the parcel.

## The accountant's zip

1. Open **Invoices**.
2. Choose the month next to **Downloads for**.
3. Click **All PDFs (zip)**.

The zip holds a folder of invoice PDFs, a folder of credit note PDFs, and `register.csv`, one line for each document with its number, date, order, buyer, GSTIN, place of supply, taxable value, CGST, SGST, IGST and total.

- A zip holds at most 1,000 documents. For a busier range, choose a shorter one.
- An agent can ask for the same zip for any dates with `export_invoices`. It returns a link that works for one hour.
- The same page also downloads **By HSN** and **Unregistered buyers** tables for GSTR-1. They are working figures, not a file for the GST portal. See [GSTR-1 export](/docs/gst-and-invoices/gstr-1-export).

## Related

- [Invoice numbering](/docs/gst-and-invoices/invoice-numbering)
- [Credit notes and returns](/docs/gst-and-invoices/credit-notes-and-returns)
- [Record keeping](/docs/gst-and-invoices/record-keeping)
