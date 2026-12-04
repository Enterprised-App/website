import { useState } from "react";
import { Link } from "react-router";
import { IntegrationLogo } from "../components/integrations";
import type { Route } from "./+types/integrations";
import { site } from "../config/site";
import { categories, integrations, type Category } from "../../content/integrations";
import { JsonLd } from "../lib/seo";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Integrations: payments, shipping, AI and more | ${site.name}` },
	{ name: "description", content: `Connect ${site.name} to Razorpay, Cashfree, Delhivery, Claude, Google Shopping and more, with PayU, Stripe, PayPal, Adyen and Whop on the way.` },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/integrations` },
];

// Ghost-style directory: search on top, sort and category filter on the left, a grid of logo cards.
export default function Integrations() {
	const [q, setQ] = useState("");
	const [cat, setCat] = useState<Category | "All">("All");
	const [sort, setSort] = useState<"popular" | "az">("popular");
	const list = integrations
		.filter((i) => (cat === "All" || i.category === cat) && `${i.name} ${i.category} ${i.text}`.toLowerCase().includes(q.toLowerCase()))
		.sort((a, b) => (sort === "az" ? a.name.localeCompare(b.name) : Number(b.status === "available") - Number(a.status === "available")));
	const side = (on: boolean) => `block w-full rounded-lg px-3 py-1.5 text-left ${on ? "bg-surface font-medium text-ink" : "text-muted hover:text-ink"}`;
	const ld = { "@context": "https://schema.org", "@type": "ItemList", name: `${site.name} integrations`, itemListElement: integrations.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name })) };
	return (
		<section className="section wrap">
			<JsonLd data={ld} />
			<div className="text-center">
				<h1 className="text-4xl font-medium md:text-5xl">{site.name} integrations</h1>
				<p className="mx-auto mt-4 max-w-xl text-lg text-muted md:text-xl">Payments, shipping, AI and the tools you already use, connected to your store. You connect your own accounts; we say "works with", not partner.</p>
				<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search integrations…" aria-label="Search integrations" className="mx-auto mt-8 block min-h-12 w-full max-w-md rounded-full border border-line bg-white px-5" />
			</div>
			<div className="mt-14 grid gap-8 md:grid-cols-[180px_1fr]">
				<aside className="space-y-6 text-sm">
					<div><p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide">Sort by</p>
						<button type="button" className={side(sort === "popular")} onClick={() => setSort("popular")}>Available first</button>
						<button type="button" className={side(sort === "az")} onClick={() => setSort("az")}>A – Z</button></div>
					<div><p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide">Filter by</p>
						{(["All", ...categories] as const).map((c) => <button key={c} type="button" className={side(cat === c)} onClick={() => setCat(c)}>{c === "All" ? "All integrations" : c}</button>)}</div>
				</aside>
				<div>
					<ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
						{list.map((i) => (
							<li key={i.slug}>
								<Link to={`/integrations/${i.slug}`} className="int-card group relative flex h-full flex-col rounded-card border border-line bg-white p-3">
									<div className="relative grid aspect-[16/10] place-items-center rounded-xl bg-surface">
										<IntegrationLogo i={i} size={44} />
										{i.status === "soon" && <span className="absolute right-3 top-3 rounded-full bg-white px-2.5 py-0.5 text-xs text-muted">Soon</span>}
									</div>
									<div className="px-2 pb-2 pt-4">
										<p className="flex items-center justify-between gap-2"><span className="text-lg font-medium">{i.name}</span><span className="text-xs text-muted">{i.category}</span></p>
										<p className="mt-1 text-sm text-muted">{i.text}</p>
									</div>
								</Link>
							</li>
						))}
					</ul>
					{!list.length && <p className="py-10 text-center text-muted">No integrations match "{q}".</p>}
					<p className="mt-8 text-sm text-muted">Payment gateways: your customers pay straight into your own account, and you choose which gateway runs your checkout. We never hold the money. Need one we don't list? Ask in our <a className="underline" href={site.discordUrl}>Discord community</a>.</p>
				</div>
			</div>
		</section>
	);
}
