import { useRef, useState } from "react";
import { Form, useSearchParams, useSubmit } from "react-router";
import type { Route } from "./+types/themes";
import { site } from "../config/site";
import { categories, themes } from "../lib/themes";
import { ThemeCard } from "../components/themes";
import { ApiForm } from "../components/forms";
import { Button, Select } from "../components/ui";
import { RibbonEnd } from "../components/bits";
import { JsonLd } from "../lib/seo";
import { track } from "../lib/analytics";
import { GeistChevronDown } from "../components/icons/geist";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Free online store templates | ${site.name}` },
	{ name: "description", content: "Free store templates built for Indian checkout, with product pages, a cart, Buy now and checkout. Preview them live." },
];

// An exploded isometric store: checkout at the bottom, your products in the middle, the theme on top.
// The theme layer cycles through Enterprised, Kraft and Noir looks while the layers under it stay put. Styles in app.css (.stack-*).
const tiles = (cls: string) => <div className="mt-3 grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className={`h-14 ${cls}`} />)}</div>;
function ThemeStack() {
	return (
		<div className="stack-stage pointer-events-none select-none" aria-hidden>
			<div className="stack">
				<div className="stack-layer p-3.5">
					<div className="b grid h-7 place-items-center"><img src="/logos/upi.svg" alt="" className="h-3.5" /></div>
					<div className="mt-2 grid grid-cols-3 gap-2">{["googlepay", "phonepe", "paytm"].map((l) => <div key={l} className="b grid h-7 place-items-center"><img src={`/logos/${l}.svg`} alt="" className="h-5 w-8" /></div>)}</div>
					<div className="mt-3 h-6 rounded-full bg-[#111111]" />
					<span className="stack-tag">Checkout</span>
				</div>
				<div className="stack-layer p-3.5">
					{[["Cotton kurta", "₹999"], ["Dupatta", "₹500"], ["Silk saree", "₹2,499"], ["Jhumka", "₹349"]].map(([n, p]) => (
						<div key={n} className="flex items-center gap-2 border-b border-[#ececee] py-1.5 text-[11px] text-muted"><i className="size-5 shrink-0 rounded-md bg-surface" /><span className="flex-1">{n}</span><span className="tabular font-medium text-ink">{p}</span></div>
					))}
					<span className="stack-tag">Your products</span>
				</div>
				<div className="stack-layer">
					<div className="skin bg-white">
						<div className="flex items-center gap-1.5"><img src="/logo.svg" alt="" className="size-4" /><div className="l w-12" /></div>
						<div className="mt-2.5 h-10 rounded-lg bg-[#ff4f01]" />
						{tiles("rounded-lg bg-[#ffeadd]")}
					</div>
					<div className="skin bg-[#f1ebe6]">
						<p className="font-serif text-[15px] italic text-[#111111]">Kraft</p>
						{[0, 1].map((i) => <div key={i} className="mt-2.5 flex gap-2.5"><div className="h-14 w-20 rounded-sm bg-[#d9c7b8]" /><div className="flex-1 pt-1"><div className="h-1 w-16 rounded bg-[#111111]/60" /><div className="mt-1.5 h-1 w-10 rounded bg-[#111111]/30" /></div></div>)}
					</div>
					<div className="skin bg-[#18181b]">
						<p className="text-[13px] font-semibold tracking-[0.3em] text-white">NOIR</p>
						<div className="mt-2.5 h-10 bg-[#ad54ff]" />
						{tiles("bg-white/10")}
					</div>
					<span className="stack-tag">Template</span>
				</div>
				{[[0, 0], [300, 0], [0, 220], [300, 220]].map(([x, y]) => <i key={`${x}${y}`} className="post" style={{ left: x, top: y }} />)}
			</div>
		</div>
	);
}

export default function Themes() {
	const [sp] = useSearchParams();
	const submit = useSubmit();
	const formRef = useRef<HTMLFormElement>(null);
	const [filtersOpen, setFiltersOpen] = useState(false); // phones: filters fold away under a button
	const dialogRef = useRef<HTMLDialogElement>(null);
	const q = (sp.get("q") ?? "").toLowerCase();
	const cat = sp.getAll("category");
	const sort = sp.get("sort") ?? "popular";
	const list = themes
		.filter((t) => (!cat.length || cat.includes(t.category)) && (!q || `${t.name} ${t.tagline} ${t.tags.join(" ")}`.toLowerCase().includes(q)))
		.sort((a, b) => (sort === "newest" ? b.updatedAt.localeCompare(a.updatedAt) : b.popularity - a.popularity));
	const count = (f: (t: (typeof themes)[number]) => boolean) => themes.filter(f).length;
	const ld = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: themes.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: `https://${site.domain}/templates/${t.slug}` })) };
	const box = "size-4 accent-[var(--brand)]";
	return (
		<>
		<section className="section mx-auto max-w-[1200px] px-4">
			<JsonLd data={ld} />
			<div className="grid items-center gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
				<div>
					<h1 className="text-4xl font-medium md:text-5xl">Free online store templates</h1>
					<p className="mt-4 max-w-xl text-lg leading-relaxed text-muted md:text-xl">Mobile-first templates built for Indian checkout. Switch templates any time: your products, prices, orders and checkout stay exactly as they are. Try one, then make it yours.</p>
					<p className="mt-3 max-w-xl text-base leading-relaxed text-muted">Every shop template shows your promotions, checkout offers, loyalty points and referral links, and supports grouped, external, made-to-order and personalised products, plus Google and passkey sign-in for shoppers.</p>
				</div>
				<ThemeStack />
			</div>
			{/* A plain GET form: filters work without JavaScript and update the URL; JS just submits on change. */}
			<Form ref={formRef} method="get" onChange={(e) => { submit(e.currentTarget, { preventScrollReset: true }); track("theme_filter"); }} className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr]">
				<aside className="space-y-6">
					<label className="block"><span className="sr-only">Search templates</span>
						<input type="search" name="q" defaultValue={sp.get("q") ?? ""} placeholder="Search templates" className="min-h-11 w-full rounded-full bg-surface px-4" /></label>
					<button type="button" onClick={() => setFiltersOpen((o) => !o)} aria-expanded={filtersOpen} aria-controls="template-filters"
						className="flex min-h-11 w-full cursor-pointer items-center justify-between rounded-full border border-line px-4 font-medium lg:hidden">
						<span>Filters{cat.length ? ` (${cat.length})` : ""}</span><GeistChevronDown className={`size-4 transition-transform ${filtersOpen ? "rotate-180" : ""}`} /></button>
					<div id="template-filters" className={`space-y-6 ${filtersOpen ? "" : "max-lg:hidden"}`}>
					<fieldset><legend className="mb-2 font-semibold">Category</legend>
						{categories.map((c) => <label key={c} className="flex min-h-9 items-center gap-2"><input type="checkbox" name="category" value={c} defaultChecked={cat.includes(c)} className={box} />{c} <span className="text-muted">{count((t) => t.category === c)}</span></label>)}</fieldset>
					<div><p className="mb-2 font-semibold">Sort</p>
						<Select name="sort" label="Sort" defaultValue={sort} options={[["popular", "Popular"], ["newest", "Newest"]]}
							onChange={(v) => { const fd = new FormData(formRef.current!); fd.set("sort", v); submit(fd, { method: "get", preventScrollReset: true }); }} /></div>
					<noscript><button className="btn btn-dark">Apply</button></noscript>
					<a href="/templates" className="block text-muted underline">Clear filters</a>
					</div>
				</aside>
				<div>
					<div className="mb-4 flex items-center justify-between gap-4">
						<p className="text-muted" aria-live="polite">{list.length} {list.length === 1 ? "template" : "templates"}</p>
						<button type="button" className="btn btn-dark" aria-haspopup="dialog" onClick={() => { dialogRef.current?.showModal(); track("theme_request_open"); }}>Request template</button>
					</div>
					{list.length ? (
						<ul className="grid gap-4 grid-cols-2 md:grid-cols-3">{list.map((t) => <li key={t.slug} className="flex"><ThemeCard t={t} /></li>)}</ul>
					) : <p className="rounded-card bg-surface p-6">No templates match. <a className="underline" href="/templates">Clear filters</a> or request one with the button above.</p>}
				</div>
			</Form>
			{/* Outside the filter form: forms can't nest. */}
			<dialog ref={dialogRef} aria-labelledby="request-template" className="m-auto w-[min(92vw,32rem)] rounded-card border border-line bg-bg p-6 text-ink backdrop:bg-black/40">
				<div className="mb-3 flex items-center justify-between gap-4">
					<h2 id="request-template" className="text-2xl font-medium">Request a template</h2>
					<button type="button" className="underline" onClick={() => dialogRef.current?.close()}>Close</button>
				</div>
				<ApiForm kind="theme_request" submit="Request template" fields={[
					{ name: "category", label: "Your category", required: true },
					{ name: "storeUrl", label: "Example store URL", type: "url" },
					{ name: "email", label: "Email", type: "email", required: true }]} />
			</dialog>
		</section>
		<RibbonEnd title="Change your look any time" text="Switch templates in a click. Your products, prices, orders and checkout stay exactly as they are.">
			<Button href={site.signupUrl} size="lg">Start free</Button><Button href="/pricing" variant="secondary" size="lg">See pricing</Button>
		</RibbonEnd>
		</>
	);
}
