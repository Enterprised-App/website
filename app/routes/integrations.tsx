import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router";
import { IntegrationLogo } from "../components/integrations";
import { RibbonCat } from "../components/ribbon-cat";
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
	// Where the Discord card lands is picked in the browser after load (not during server render, so the two always match).
	const [discordAt, setDiscordAt] = useState<number | null>(null);
	useEffect(() => { const spots = Array.from({ length: 19 }, (_, k) => k + 1).filter((k) => k !== 5); setDiscordAt(spots[Math.floor(Math.random() * spots.length)]); }, []);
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
				<p className="mx-auto mt-4 max-w-xl text-lg text-muted md:text-xl">Payments, shipping, AI and the tools you already use, connected to your store. You connect your own accounts. We are a Razorpay and Cashfree partner.</p>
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
					<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{list.map((i, n) => (
							<Fragment key={i.slug}>
							<li>
								<Link to={`/integrations/${i.slug}`} className="int-card group relative flex h-full flex-col rounded-card border border-line bg-white p-3">
									<div className="grid aspect-[16/10] place-items-center rounded-xl bg-surface">
										<IntegrationLogo i={i} size={64} />
									</div>
									<div className="flex flex-1 flex-col px-2 pb-2 pt-4">
										<p className="text-xl font-semibold">{i.name}</p>
										<p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{i.text}</p>
										<p className="mt-4 flex items-center gap-2 text-xs">
											<span className="rounded-full bg-surface px-2.5 py-1 text-ink">{i.category}</span>
											{i.status === "available"
												? <span className="rounded-full bg-[#dcfce7] px-2.5 py-1 font-medium text-[#15803d]">Available</span>
												: <span className="rounded-full bg-[#ffeadd] px-2.5 py-1 font-medium text-[#cc3f00]">Coming soon</span>}
										</p>
									</div>
								</Link>
							</li>
							{n === discordAt && !q && cat === "All" && (
								<li>
									<a href={site.discordUrl} className="int-card group relative flex h-full flex-col rounded-card bg-[#5865f2] p-3 text-white">
										<div className="grid aspect-[16/10] place-items-center rounded-xl bg-white/15"><img src="/logos/discord.svg" alt="" className="h-16 select-none brightness-0 invert" /></div>
										<div className="flex flex-1 flex-col px-2 pb-2 pt-4">
											<p className="text-xl font-semibold">Join our Discord community</p>
											<p className="mt-2 flex-1 text-[15px] leading-relaxed text-white">Ask questions, share your store and tell us what to build next. Sellers and our team are in there.</p>
											<p className="mt-4 flex items-center gap-2 text-xs"><span className="rounded-full bg-white px-2.5 py-1 font-medium text-[#4752c4]">Join now</span></p>
										</div>
									</a>
								</li>
							)}
							{n === 5 && !q && cat === "All" && (
							<li>
								<a href={site.discordUrl} className="int-card group relative flex h-full flex-col rounded-card border border-line bg-white p-3">
									<div className="grid aspect-[16/10] place-items-center rounded-xl bg-[#f3e8ff]"><RibbonCat className="h-[78%] select-none" /></div>
									<div className="flex flex-1 flex-col px-2 pb-2 pt-4">
										<p className="text-xl font-semibold">Missing one?</p>
										<p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">Tell us which tool you need and we will look at adding it. Ask in our Discord community.</p>
										<p className="mt-4 flex items-center gap-2 text-xs"><span className="rounded-full bg-surface px-2.5 py-1 text-ink">Request</span></p>
									</div>
								</a>
							</li>
							)}
							</Fragment>
						))}
					</ul>
					{!list.length && <p className="py-10 text-center text-muted">No integrations match "{q}".</p>}
					<p className="mt-8 text-sm text-muted">Payment gateways: your customers pay straight into your own account, and you choose which gateway runs your checkout. We never hold the money. Need one we don't list? Ask in our <a className="underline" href={site.discordUrl}>Discord community</a>.</p>
				</div>
			</div>
		</section>
	);
}
