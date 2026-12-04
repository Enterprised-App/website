import { useState } from "react";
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
					<ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
						{list.map((i) => {
							const body = (
								<>
									{i.status === "soon" && <span className="absolute right-3 top-3 rounded-full bg-surface px-2 py-0.5 text-[11px] text-muted">Soon</span>}
									{i.logo ? <img src={`/logos/${i.logo}.svg`} alt="" className="h-10 w-28 object-contain" /> : <span className="grid size-10 place-items-center rounded-xl bg-[#3a292b] text-lg font-semibold text-white">{i.name[0]}</span>}
									<span className="mt-3 font-medium">{i.name}</span>
									<span className="mt-1 line-clamp-2 text-xs text-muted">{i.text}</span>
								</>
							);
							const cls = "relative flex h-full flex-col items-center rounded-card border border-line bg-white p-5 text-center";
							return <li key={i.name}>{i.docs ? <a href={i.docs} className={`${cls} hover:border-[#d4d4d8] hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)]`}>{body}</a> : <div className={cls}>{body}</div>}</li>;
						})}
					</ul>
					{!list.length && <p className="py-10 text-center text-muted">No integrations match "{q}".</p>}
					<p className="mt-8 text-sm text-muted">Payment gateways: your customers pay straight into your own account, and you choose which gateway runs your checkout. We never hold the money. Need one we don't list? Ask in our <a className="underline" href={site.discordUrl}>Discord community</a>.</p>
				</div>
			</div>
		</section>
	);
}
