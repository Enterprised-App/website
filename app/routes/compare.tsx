// /compare: the hub. Categories first (ecommerce platforms, store types), then every company we've compared.
// Keyword cluster: "compare online store platforms", "compare ecommerce platforms" (seo/keyword-stats-2026-12-04.csv).
import { Link } from "react-router";
import type { Route } from "./+types/compare";
import { site } from "../config/site";
import { companyPath, compareCategories } from "../../content/compare-hub";
import { competitors, COMPETITORS_CHECKED_ON } from "../../content/competitors";
import { CompLogo } from "../components/vs";
import { PostCta } from "../components/blog";
import { JsonLd } from "../lib/seo";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Compare online store platforms with ${site.name} | Online store builder` },
	{ name: "description", content: `Compare online store platforms with ${site.name}: Shopify, Dukaan, Wix, WooCommerce and more on pricing, fees on your sales, payments, GST and SEO, plus comparisons by store type.` },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/compare` },
];

export default function Compare() {
	const ld = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: [
		...compareCategories.map((c) => ({ name: c.name, url: `https://${site.domain}/compare/${c.slug}` })),
		...competitors.map((c) => ({ name: `${c.name} vs ${site.name}`, url: `https://${site.domain}${companyPath(c.slug)}` })),
	].map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })) };
	return (
		<section className="section wrap">
			<JsonLd data={ld} />
			<div className="text-center">
				<h1 className="text-4xl font-medium md:text-6xl">Compare online store platforms</h1>
				<p className="mx-auto mt-4 max-w-2xl text-lg text-muted md:text-xl">Choosing where to sell? Compare online store platforms with {site.name} on what you'd pay, how you're charged on each sale, payments, GST and SEO. Pick a category, or jump straight to a company.</p>
			</div>

			<h2 className="mx-auto mt-14 max-w-[1200px] text-2xl font-medium">Browse by category</h2>
			<ul className="mx-auto mt-5 grid max-w-[1200px] gap-5 md:grid-cols-2">
				{compareCategories.map((c) => (
					<li key={c.slug}>
						<Link to={`/compare/${c.slug}`} className="int-card relative flex h-full flex-col rounded-card border border-line bg-white p-3">
							<div className={`flex aspect-[16/6] flex-wrap items-center justify-center gap-4 rounded-xl ${c.tone}`}>
								{c.logos.map((l) => <span key={l.name} className="grid h-16 min-w-16 place-items-center rounded-2xl bg-white px-3 shadow-sm"><CompLogo c={l} h={26} /></span>)}
								<span className="grid size-16 place-items-center rounded-2xl bg-white shadow-sm"><img src="/logo.svg" alt="" className="size-8" /></span>
							</div>
							<div className="flex flex-1 flex-col px-2 pb-2 pt-4">
								<p className="flex items-center justify-between gap-3 text-xl font-semibold">{c.name}<span className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-ink">{c.count} pages</span></p>
								<p className="mt-2 text-[15px] leading-relaxed text-muted">{c.blurb}</p>
							</div>
						</Link>
					</li>
				))}
			</ul>

			<h2 className="mx-auto mt-16 max-w-[1200px] text-2xl font-medium">Every ecommerce platform we've compared</h2>
			<ul className="mx-auto mt-5 grid max-w-[1200px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
				{competitors.map((c) => (
					<li key={c.slug}>
						<Link to={companyPath(c.slug)} className="int-card relative flex h-full flex-col items-center rounded-card border border-line bg-white px-3 pb-4 pt-6 text-center">
							<span className="grid h-10 place-items-center"><CompLogo c={c} h={26} /></span>
							<span className="mt-4 font-medium">{c.name} <span className="text-muted">vs</span> {site.name}</span>
							<span className="mt-1 text-xs text-muted">{c.group}</span>
						</Link>
					</li>
				))}
			</ul>
			<p className="mx-auto mt-4 max-w-[1200px] text-xs text-muted">Facts about other companies come from their own websites, checked on {COMPETITORS_CHECKED_ON}. Looking for a one-page summary? See <Link to="/alternatives" className="underline">{site.name} alternatives</Link>.</p>
			<div className="mx-auto max-w-[1200px]"><PostCta>Try {site.name} free</PostCta></div>
		</section>
	);
}
