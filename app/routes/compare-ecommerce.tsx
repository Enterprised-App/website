// /compare/ecommerce: every ecommerce platform we've compared, as a filterable directory (like /integrations), each card
// carrying its verified price and how it charges on your sales. Keyword cluster: "compare ecommerce platforms",
// "compare ecommerce website builders", "compare online store platforms" (seo/keyword-stats-2026-12-04.csv).
import { useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/compare-ecommerce";
import { site } from "../config/site";
import { companyPath } from "../../content/compare-hub";
import { competitors, COMPETITORS_CHECKED_ON, groups, type Group } from "../../content/competitors";
import { CompLogo } from "../components/vs";
import { PostCta } from "../components/blog";
import { Accordion, Button } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";
import { GeistChevronRight } from "../components/icons/geist";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Compare ecommerce platforms for India: Shopify, Dukaan, Wix and more | ${site.name}` },
	{ name: "description", content: `Compare ecommerce platforms side by side: pricing, the fee each takes on your sales, payments, UPI, COD, GST and SEO for Shopify, Dukaan, Instamojo, Wix, WooCommerce and more, against ${site.name}.` },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/compare/ecommerce` },
];

const FAQ = [
	{ q: "What should I compare between ecommerce platforms?", a: "The monthly price, any fee taken from each sale, whether payments go into your own gateway account, what's built in for India (UPI, COD, GST invoices), SEO, and whether you can export all your data to leave later." },
	{ q: "Which ecommerce platform is cheapest in India?", a: `It depends on how much you sell. A platform with a low monthly price and a percentage fee gets more expensive as sales grow. ${site.name} charges per order, never a percentage of the order value, so a ₹200 order and a ₹20,000 order cost the same. Each comparison page has a calculator where the other company's prices are confirmed.` },
	{ q: "Do these platforms hold my customers' money?", a: `Some take payments through their own gateway and pay you out later. With ${site.name}, customers pay straight into your own Razorpay or Cashfree account; we never hold the money.` },
	{ q: "How do you keep these comparisons fair?", a: `Facts about other companies come only from their own websites, with the date we checked (${COMPETITORS_CHECKED_ON}). Anything we couldn't confirm says "Check their site", and every page says when the other platform is the better fit.` },
];

export default function CompareEcommerce() {
	const [q, setQ] = useState("");
	const [group, setGroup] = useState<Group | "All">("All");
	const [sort, setSort] = useState<"group" | "az">("group");
	const list = competitors
		.filter((c) => (group === "All" || c.group === group) && `${c.name} ${c.kind} ${c.group}`.toLowerCase().includes(q.toLowerCase()))
		.sort((a, b) => (sort === "az" ? a.name.localeCompare(b.name) : groups.indexOf(a.group) - groups.indexOf(b.group)));
	const side = (on: boolean) => `block w-full cursor-pointer rounded-lg px-3 py-1.5 text-left ${on ? "bg-surface font-medium text-ink" : "text-muted hover:text-ink"}`;
	const ld = [
		{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Compare", item: `https://${site.domain}/compare` }, { "@type": "ListItem", position: 2, name: "Ecommerce platforms", item: `https://${site.domain}/compare/ecommerce` }] },
		{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: competitors.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: `${c.name} vs ${site.name}`, url: `https://${site.domain}${companyPath(c.slug)}` })) },
		faqLd(FAQ),
	];
	return (
		<section className="section wrap">
			<JsonLd data={ld} />
			<div className="text-center">
				<p className="text-sm text-muted"><Link to="/compare" className="hover:text-ink">Compare</Link> / Ecommerce platforms</p>
				<h1 className="mt-3 text-4xl font-medium md:text-5xl">Compare ecommerce platforms</h1>
				<p className="mx-auto mt-4 max-w-2xl text-lg text-muted md:text-xl">Compare ecommerce platforms on what they cost, how they charge on each sale, where your money goes, and what's built in for selling in India. Pick one to see it side by side with {site.name}.</p>
				<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search platforms…" aria-label="Search platforms" className="mx-auto mt-8 block min-h-12 w-full max-w-md rounded-full border border-line bg-white px-5" />
			</div>

			<div className="mt-14 grid gap-8 md:grid-cols-[180px_1fr]">
				<aside className="space-y-6 text-sm">
					<div><p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide">Sort by</p>
						<button type="button" className={side(sort === "group")} onClick={() => setSort("group")}>By kind</button>
						<button type="button" className={side(sort === "az")} onClick={() => setSort("az")}>A – Z</button></div>
					<div><p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide">Filter by</p>
						{(["All", ...groups] as const).map((g) => <button key={g} type="button" className={side(group === g)} onClick={() => setGroup(g)}>{g === "All" ? "All platforms" : g}</button>)}</div>
				</aside>
				<div>
					<h2 className="sr-only">Ecommerce platforms compared with {site.name}</h2>
					<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{list.map((c) => (
							<li key={c.slug}>
								<Link to={companyPath(c.slug)} className="int-card group relative flex h-full flex-col rounded-card border border-line bg-white p-3">
									<div className="flex aspect-[16/9] items-center justify-center gap-4 rounded-xl bg-surface">
										<span className="grid h-16 min-w-16 place-items-center rounded-2xl bg-white px-3 shadow-sm"><CompLogo c={c} h={30} /></span>
										<span className="text-sm text-muted">vs</span>
										<span className="grid size-16 place-items-center rounded-2xl bg-white shadow-sm"><img src="/logo.svg" alt="" className="size-8" /></span>
									</div>
									<div className="flex flex-1 flex-col px-2 pb-2 pt-4">
										<p className="text-xl font-semibold">{c.name} vs {site.name}</p>
										<p className="mt-2 text-[15px] leading-relaxed text-muted">{c.kind}</p>
										<dl className="mt-4 flex-1 space-y-2 border-t border-line pt-4 text-sm">
											<div><dt className="text-xs font-semibold uppercase tracking-wide text-muted">Their pricing</dt><dd className="mt-0.5">{c.pricing}</dd></div>
											<div><dt className="text-xs font-semibold uppercase tracking-wide text-muted">On your sales</dt><dd className="mt-0.5">{c.feeModel}</dd></div>
										</dl>
										<p className="mt-4 flex items-center justify-between gap-2 text-xs">
											<span className="rounded-full bg-surface px-2.5 py-1 text-ink">{c.group}</span>
											<span className="inline-flex items-center gap-1 font-medium text-ink transition-transform group-hover:translate-x-0.5">Compare <GeistChevronRight className="size-3 shrink-0" /></span>
										</p>
									</div>
								</Link>
							</li>
						))}
					</ul>
					{!list.length && <p className="py-10 text-center text-muted">No platforms match "{q}".</p>}
					<div className="mt-8 rounded-card bg-surface p-5 text-[15px]">
						<p><strong>How {site.name} charges:</strong> free for 25 orders a month, then plans priced per order (₹599 a month for up to 300). We never take a percentage of the order value, and payments go straight to your own Razorpay or Cashfree account.</p>
						<p className="mt-2 text-sm text-muted">Other companies' details come from their own websites, checked on {COMPETITORS_CHECKED_ON}. Prices change; check their site before you decide.</p>
					</div>
				</div>
			</div>

			<div className="mx-auto mt-16 max-w-[720px]">
				<h2 className="text-3xl font-medium">Frequently asked questions</h2>
				<div className="mt-6"><Accordion items={FAQ} name="compare-ecommerce-faq" /></div>
				<p className="mt-8 flex flex-wrap gap-3"><Button href="https://app.enterprised.app/signup" size="lg">Start free</Button><Button href="/pricing" variant="secondary" size="lg">See pricing</Button><Button href="/compare/store-types" variant="secondary" size="lg">Compare by store type</Button></p>
			</div>
			<div className="mx-auto max-w-[1200px]"><PostCta>Try {site.name} free</PostCta></div>
		</section>
	);
}
