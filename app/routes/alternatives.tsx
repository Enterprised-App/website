import { Link } from "react-router";
import type { Route } from "./+types/alternatives";
import { site } from "../config/site";
import { competitors, COMPETITORS_CHECKED_ON } from "../../content/competitors";
import { CompLogo, VsTable } from "../components/vs";
import { PostCta } from "../components/blog";
import { JsonLd } from "../lib/seo";
import { companyPath } from "../../content/compare-hub";

export const meta = (_: Route.MetaArgs) => [
	{ title: `${site.name} alternatives: Shopify, Dukaan, WooCommerce and more compared | ${site.name}` },
	{ name: "description", content: `How ${site.name} compares with Shopify, Dukaan, Instamojo, WooCommerce, Squarespace, Wix and other ecommerce platforms for Indian sellers: pricing, fees, payments, GST and SEO.` },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/alternatives/ecommerce` },
];

// Ghost-style alternatives hub: overview table, honest "we're not the best fit if…" sections, and links to every vs page.
const FIT: [string, string][] = [
	["Why isn't everything free?", `Every platform has to make money somewhere: a monthly plan, a share of your sales, or your data. ${site.name} has a free plan for your first 25 orders a month, then charges per order, never a percentage of the order value. You always know what a month will cost.`],
	["I need thousands of apps", "Shopify's app store is the biggest. If your business depends on a specific app, check whether it exists for us before moving."],
	["I want to host it myself and write code", "WooCommerce, Magento Open Source or Medusa give you the code and the servers. You also get the updates, security and hosting bills. If you'd rather not, our stores' code is still editable, and every store has an API."],
	["I sell mostly outside India", `${site.name} is built India-first: UPI, COD, GST and Indian couriers. If most of your buyers are abroad, check that the payment methods and couriers you need are supported before you move.`],
];

export default function Alternatives() {
	const featured = competitors.filter((c) => ["shopify", "dukaan", "instamojo", "woocommerce"].includes(c.slug));
	const ld = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: competitors.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: `${c.name} vs ${site.name}`, url: `https://${site.domain}${companyPath(c.slug)}` })) };
	return (
		<section className="section wrap">
			<JsonLd data={ld} />
			<div className="text-center">
				<h1 className="text-4xl font-medium md:text-6xl">{site.name} alternatives</h1>
				<p className="mx-auto mt-4 max-w-xl text-lg text-[#cc3f00] md:text-xl">See how {site.name} compares with other ecommerce platforms, so you can pick the best fit for your store.</p>
			</div>
			<div className="mx-auto mt-12 max-w-[720px] space-y-4 text-lg">
				<p><strong>Hey there!</strong> If you're researching where to build your online store, you're probably comparing a few platforms. Here's how {site.name} stacks up: a quick overview, honest cases where we're not the best choice, and an in-depth page for each platform.</p>
			</div>
			<div className="mx-auto mt-10 max-w-[1200px]"><VsTable rivals={featured} rows={["pricing", "fee", "free", "ownGateway", "hosting", "india", "openSource"]} /></div>
			<p className="mx-auto mt-3 max-w-[1200px] text-xs text-muted">From each company's own site, checked on {COMPETITORS_CHECKED_ON}. "Check their site" means we couldn't confirm it.</p>

			<div className="mx-auto mt-16 max-w-[720px] space-y-10">
				{FIT.map(([q, a]) => <div key={q}><h2 className="text-2xl font-medium">{q}</h2><p className="mt-3 text-lg">{a}</p></div>)}
			</div>

			<div className="mx-auto mt-16 max-w-[1200px]">
				<h2 className="text-center text-3xl font-medium md:text-4xl">In-depth comparisons</h2>
				<ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{competitors.map((c) => (
						<li key={c.slug}><Link to={companyPath(c.slug)} className="int-card relative flex h-full flex-col rounded-card border border-line bg-white p-3">
							<div className="grid aspect-[16/9] place-items-center rounded-xl bg-surface"><span className="flex items-center gap-4"><CompLogo c={c} h={30} /><span className="text-muted">vs</span><img src="/logo.svg" alt="" className="size-8" /></span></div>
							<div className="px-2 pb-2 pt-4"><p className="text-lg font-medium">{c.name} vs {site.name}</p><p className="mt-1 text-sm text-muted">{c.kind}</p></div>
						</Link></li>
					))}
				</ul>
			</div>
			<div className="mx-auto max-w-[1200px]"><PostCta>Try {site.name} free</PostCta></div>
		</section>
	);
}
