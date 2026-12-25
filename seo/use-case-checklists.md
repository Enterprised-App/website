# SEO checklists by use case

Written 26 Dec 2026. Keyword numbers come from `seo/keyword-stats-2026-12-04.csv` (Google Keyword Planner, India, Nov 2025 to Oct 2026; "avg monthly searches" are Google's rounded buckets). Page rules come from `DESIGN.md` section 10. Use the latest export when you write; re-pull before planning.

Two use cases: **A. Ecommerce with Google Merchant Center** and **B. B2B and wholesale**. A page is not done until every box in its list is ticked.

---

## 0. Before writing any page (both use cases)

- [ ] Pick the keyword cluster from the latest `seo/keyword-stats-*.csv`. Note it in the PR, not in the copy.
- [ ] Main keyword is in: `<title>`, H1, meta description, URL slug, first paragraph, one H2.
- [ ] Title uses " | " as separator, never dashes. No one-word titles.
- [ ] Answer the search question first, then show how Enterprised does it.
- [ ] Link 2+ related pages and 1+ feature, pricing or integration page. Check older pages that should link to this one.
- [ ] End with a button row and "Frequently asked questions" (3+ real questions).
- [ ] Plain Indian English, ₹ with Indian grouping. No invented numbers, customers or testimonials. Unconfirmed claims carry `[CONFIRM]`.
- [ ] We charge per order, never a percentage of order value. Use that wording; never "no fee per order" or "flat monthly price".
- [ ] Competitor facts only from their own page, with the checked date (`content/competitors.ts`). Every comparison says when the competitor is the better fit.
- [ ] Never say we hold customer money (payments go to the seller's own Razorpay or Cashfree).
- [ ] After publishing: sitemap and `llms.txt` update themselves; resubmit the sitemap in Search Console; add a Markdown version to `MARKDOWN_PAGES` if the page has one; add it to the search index in `app/routes/well-known.ts`.

---

## A. Ecommerce with Google Merchant Center

### A1. Keywords (from the export)
| Searches a month | Competition | Keyword |
|---|---|---|
| 5,000 | Low | online ecommerce platforms |
| 5,000 | Medium | shopify website builder |
| 5,000 | Low | ecommerce platforms shopify |
| 500 | Medium | ecommerce website builder |
| 500 | Low | best ecommerce website builder |
| 500 | Low | online store website builder |
| 500 | Low | best online store platforms |
| 500 | Low | create online store free |
| 500 | Low | ecommerce software |

**Gap:** the export has almost nothing on Merchant Center or product feeds (only "merchant website builder", 50 a month, and an unrelated "merchant account" term). Do not assume demand from this file. Before writing a Merchant Center page, export a new Keyword Planner list for: google merchant center, merchant center feed, google shopping india, free product listings, product feed, google shopping ads. Save it as `seo/keyword-stats-<date>.csv`.

### A2. Pages to own
| Page | Main keyword | Status |
|---|---|---|
| `/use-cases/online-stores` | online store builder India | exists |
| `/features` store features and Google Merchant Center | merchant center feed | needs the new keyword export first |
| `/migrate-from-shopify` | shopify alternatives (500, Low) | exists |
| `/alternatives/ecommerce` | ecommerce platforms shopify | exists |

### A3. What the app does today (so the page can say it)
Source: `workers/lib/feeds-pure.ts`, `/products.xml` in `api-pure.ts`, `content/facts.ts`.
- [ ] A Google Merchant Center feed at `/products.xml`.
- [ ] Feed fields follow Google's product data specification: brand, GTIN (checked for length and check digit), MPN, Google product category, sale price with start and end dates, per-product overrides.
- [ ] Product schema with price and stock on product pages; sitemap; editable robots.txt; SEO titles and descriptions.
- Say nothing about: automatic Merchant Center account setup, ad management, or approval timing. We make the feed; the seller connects it in Google.

### A4. Store setup checklist (what a seller must do, for the guide page)
- [ ] Every product has a clear title, description, image and price in ₹, and in-stock status that matches the page.
- [ ] Brand, plus GTIN or MPN where the product has one (barcodes on the pack). Say what to do when a product has none.
- [ ] Google product category set (store default, override per product).
- [ ] Sale price only with its dates.
- [ ] Shipping and returns policy pages exist and are linked from the footer.
- [ ] Claim and verify the website in Merchant Center, then add `/products.xml` as a scheduled feed.
- [ ] Product page text, price and availability match the feed exactly (mismatches get products disapproved).
- [ ] GST-inclusive pricing is shown the way Google India expects. [CONFIRM against Google's current India requirements before publishing]

### A5. On-page checklist for a store page or guide
- [ ] Product structured data validates in Google's Rich Results Test, and the price in the markup equals the visible price.
- [ ] `BreadcrumbList` on category and product pages.
- [ ] Title pattern: `{Product} price in India | {Store}`; H1 is the product name.
- [ ] Category pages have a short intro (not thin), unique title, and link to subcategories.
- [ ] Images: descriptive alt text, a sensible file size, a stable URL.
- [ ] Out-of-stock products stay live with the right availability (do not 404 a product you will restock).
- [ ] Canonical URL set; filters and sort parameters do not create duplicate indexable pages.
- [ ] Core Web Vitals checked on a product page and a category page on mobile.

### A6. After launch
- [ ] Merchant Center Diagnostics: zero disapproved items from our feed, or each one explained.
- [ ] Search Console: product and merchant listing reports reviewed.
- [ ] Track: impressions and clicks for the main keywords above, once a month.

---

## B. B2B and wholesale

### B1. Keywords (from the export)
| Searches a month | Competition | Keyword |
|---|---|---|
| 500 | Low | b2b e commerce websites |
| 500 | Low | b2b e commerce site |
| 500 | Low | b2b e commerce sites |
| 50 | Low | best b2b ecommerce platforms |
| 50 | Low | b2b e commerce software |
| 50 | Low | best b2b wholesale platform |
| 50 | Medium | best wholesale ecommerce platform |
| 50 | Medium | best ecommerce platform for wholesale |
| 50 | Low | best shopify wholesale app |

B2B search is small (38 related terms in the export, most at 50 a month). Treat it as a high-intent niche, not a traffic play. Lead with "b2b ecommerce website" and the wholesale variants.

### B2. Stop and check before writing: what the app really does
- `content/facts.ts` says "Unlimited B2B catalogs on Scale". I found no B2B price list, customer group or wholesale code in the app (`workers/lib`, migrations). The open issue #57 ("B2B and wholesale: customer groups, price lists, minimum quantities, GSTIN and invoicing on credit") describes the missing parts, and #76 to #80 cover catalogue sites, quotes and technical catalogues.
- [ ] Ask the product owner what "B2B catalogs" means in the product today. Until confirmed, mark every B2B claim `[CONFIRM]` and do not build a B2B landing page that promises wholesale pricing.
- [ ] If it is not built, correct `facts.ts` and the Scale plan bullet in `app/config/plans.ts` so the website does not promise what the app does not do.

### B3. Pages to own (once B2 is settled)
| Page | Main keyword |
|---|---|
| `/use-cases/b2b-wholesale` (new) | b2b ecommerce website |
| a guide: how to run a wholesale store in India | best ecommerce platform for wholesale |
| `/alternatives/ecommerce` (add a B2B row) | best b2b ecommerce platforms |

### B4. Content checklist for the B2B page (only for features that exist)
- [ ] Who it is for: a manufacturer, distributor or dealer selling to other businesses in India.
- [ ] What a B2B buyer needs, answered first: a login, trade prices, minimum order quantities, GSTIN on the invoice, credit terms, repeat orders, bulk upload.
- [ ] For each need, one of: "Enterprised does this" with a link to the feature, or "not yet" in the Limits section. Never leave a need unanswered.
- [ ] GST: GSTIN capture, GST tax invoice with HSN, and input tax credit wording checked with the app (invoices exist; B2B GSTIN fields need confirming).
- [ ] Prices for logged-in trade buyers are not shown to search engines: say how the page avoids indexing private price lists (noindex, or the data is behind login).
- [ ] FAQ: "Can I hide prices until a buyer logs in?", "Can I set a minimum order?", "Can I offer credit?" Answer each from the app's real behaviour only.
- [ ] Link: pricing, the GST invoicing feature page, the Shopify wholesale alternative page.

### B5. Technical checklist
- [ ] Public catalogue pages are indexable and have Product schema; private trade-price pages are `noindex`.
- [ ] Quote and enquiry forms are crawlable pages (a form page, not a modal) with a clear H1.
- [ ] `Organization` schema with GSTIN only if the owner wants it public.
- [ ] Downloadable datasheets are crawlable PDFs with descriptive file names and linked from the product page.

---

## C. Cross-check list before any of these ships
- [ ] `npm run typecheck`, `npm run build`, `npm run check:docs`.
- [ ] Internal links return 200; structured data parses.
- [ ] Mobile check at phone width.
- [ ] A reviewer has read every claim against the app.
