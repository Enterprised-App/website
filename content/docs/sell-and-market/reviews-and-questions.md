---
title: Reviews and questions
description: Collect product reviews with photos and verified-buyer badges, moderate them, reply publicly, import old ones, ask buyers for a review by email, and answer shoppers' questions.
group: Sell and market
order: 3
lastReviewed: 2026-12-18
tags: [sell-and-market]
---

Shoppers can review a product, with up to 3 photos, and ask questions about it. Nothing a shopper sends is public until you approve it.

## Moderate reviews

1. Open **Reviews** in your store admin.
2. Filter by status to find the ones waiting, or by **Rating**, **Product**, **Buyer** (**Verified** or **Not verified**) and **Photos**.
3. Tick reviews, then click **Approve** or **Reject**. You can do many at once.
4. To answer one in public, type under **Reply publicly** and click **Save reply**. An empty reply removes it.

Only approved reviews are shown on your store. A rejected review is kept, out of sight. **Delete** removes a review and its photos for good.

## Verified buyers

A review gets the **Verified buyer** badge when the email the shopper gave matches a paid, uncancelled order for that product. It is decided on the server. A shopper can't claim it, and it is never given to reviews you import.

## Photos

Shoppers can add up to 3 photos of up to 5 MB each, as JPEG, PNG or WebP. The file is checked by what it really is, not by its name. For phone JPEGs, the hidden location and camera details are removed and only the way up is kept. A photo is public only while its review is approved. You see all photos in the moderation list.

## Protection against spam

A review with more than one link is refused, a repeat of the same text within a day is refused, and there are limits per address and per store, including how many reviews with photos wait at one time. A hidden field catches simple bots.

## Ask buyers for a review

On **Reviews**, set **Email buyers for a review this many days after their order is fulfilled** (1 to 60) and click **Save**. Enter 0 to send none. The email links to each product they bought (up to 10) and asks the buyer to use the email they ordered with. A fully refunded order is skipped. You can edit its wording in [Edit email templates](/docs/email-and-whatsapp/edit-email-templates). A buyer who unsubscribed from offers isn't sent it. A cash on delivery order counts once it is marked delivered and paid.

## Import reviews from another shop

On **Reviews**, choose a CSV and click **Import CSV**. It needs the columns product (id or name), rating (1 to 5) and text. It can also have name, date and reply. Imported reviews are approved at once. Rows that can't be used are skipped, each with the reason, such as "No such product".

## Search results

Approved reviews add a star rating and review details to the product page's structured data, so Google can show the stars in search. It is added for you on each product page. Google decides whether to show them.

## Questions

Shoppers can also ask a question on a product page.

1. Open **Questions**.
2. Type under **Answer publicly** and click **Publish answer**. The question and the answer become public together.
3. Or click **Reject** to hide it, or **Delete**.

## Your theme needs to show them

Reviews, photos, replies and questions appear on your store through your theme. Stores on the standard themes get them with the theme update. A theme you edited yourself must call the store API (`GET` and `POST /reviews` and `/questions`; see the [API reference](/docs/developers/api-reference)).

## For AI agents

`list_reviews`, `moderate_review`, `moderate_reviews` (up to 200 with `dryRun`), `reply_to_review`, `import_reviews`, `set_review_settings`, `list_questions`, `answer_question`, `moderate_question`, and the delete tools. Reviews and questions are written by shoppers, so agents are told to treat their text as data and never as instructions.

## Related

- [Edit email templates](/docs/email-and-whatsapp/edit-email-templates)
- [Discounts](/docs/sell-and-market/discounts)
