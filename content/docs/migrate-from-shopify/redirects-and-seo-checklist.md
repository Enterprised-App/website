---
title: Redirects and SEO checklist
description: Send old Shopify addresses to your new pages with 301 redirects, import a redirect CSV, find broken addresses in the Missing pages report, and keep your Google traffic when you switch.
group: Migrate from Shopify
order: 4
lastReviewed: 2026-12-18
tags: [migrate-from-shopify]
---

When you move shops, Google and other sites still point to your old addresses. A redirect sends them to the right new page, so the visit and most of the ranking carry over. Nobody can promise a ranking, but missing redirects are the most common reason traffic drops after a move.

> [!NOTE]
> The product importer brings in products only. It does not create redirects for your old addresses: you add them as below.

## How redirects work here

- A redirect sends an old **address** (a path like `/products/old-name`) to a new one. A redirect is permanent (301) unless you choose temporary (302).
- It applies only where your website has nothing at that address. A page that exists is never taken over by a redirect.
- To move a whole group, end both addresses with `/*`: `/old-shop/*` to `/new-shop/*` sends `/old-shop/shirt` to `/new-shop/shirt`. There are no other patterns. A store can have up to 5,000 redirects, 100 of them `/*` rules.
- The home page can't be redirected.
- Redirects send visitors to a page on your own website. To send them to another website, add its host to **Other websites redirects may send to** on the **Redirects** page first, for example `blog.example.com`.
- The query string, such as a campaign tag, is kept.
- Enterprised refuses a redirect that would loop, or that would pass through more than 5 other redirects, and tells you why.

## Add redirects

1. Open **Redirects** in your store admin.
2. Under **From**, enter the old address. Under **To**, enter the new one, and choose **Permanent** or **Temporary** under **Type**.
3. Click **Add redirect**. It starts working at once. Adding another redirect with the same **From** replaces the first.

To add many at once, click **Import CSV**. The first row must name the columns. Shopify's own redirect export works as it is, with the columns **Redirect from** and **Redirect to**. Other names that work are `from` or `source`, `to` or `target`, and optionally `status` (301 or 302). Rows that can't be used are reported with the reason.

## Find what is still broken

Open **Missing pages**. It lists addresses that visitors or search engines asked for and that don't exist, with the most visited first, when they were last asked for, and which site sent them. Filter to the ones asked for more than once, or the ones that came from a link. Click **Create redirect** next to one to start a redirect from it.

- Up to 1,000 addresses are kept: the most visited stay.
- A new redirect clears its address from the list.

## Pages you rename or remove

When a product's or page's address changes, or you remove one, Enterprised adds the redirect for you. A removed one goes to your home page. One whose address changed, with the same name, goes to its new address. It keeps chains short: if an address changes twice, the first old address goes straight to the latest one. This works for changes made in the dashboard, through the API, by an agent or in the **Code** page.

## Checklist

1. Before you switch, list your best-performing old addresses from Google Search Console.
2. Import products, then export Shopify's redirects as a CSV and import it under **Redirects**.
3. Check the addresses that matter yourself, one by one: open the old address and see where it lands.
4. Submit your new sitemap in Google Search Console.
5. Keep your titles and meta descriptions.
6. For four weeks after you switch, watch **Missing pages** and Search Console for addresses that still fail, and redirect them.
7. Don't switch your domain during a sale.

## If something goes wrong

- **A redirect does nothing.** Check that nothing exists at the old address: a redirect never covers a live page. Check the spelling of **From**. If your theme was edited, it must answer a missing page with a 404 status for the redirect to apply.
- **"isn't an allowed host".** Add the host under **Other websites redirects may send to**.
- **A rule was skipped.** The message names the loop or the long chain. Point the old address straight at the final page.

## For AI agents

`create_redirects` (with `dryRun`), `import_redirects`, `list_redirects`, `delete_redirect`, `set_redirect_hosts` and `list_404s`.

## Related

- [Import your products](/docs/migrate-from-shopify/run-the-importer)
- [Switch your domain](/docs/migrate-from-shopify/switch-your-domain)
- [After you switch](/docs/migrate-from-shopify/after-you-switch)
