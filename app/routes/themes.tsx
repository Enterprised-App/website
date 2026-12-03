import { useRef } from "react";
import { Form, useSearchParams, useSubmit } from "react-router";
import type { Route } from "./+types/themes";
import { site } from "../config/site";
import { categories, frameworks, themes } from "../lib/themes";
import { ThemeCard } from "../components/themes";
import { ApiForm } from "../components/forms";
import { Card, Select } from "../components/ui";
import { JsonLd } from "../lib/seo";
import { track } from "../lib/analytics";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Online store themes for Indian sellers | ${site.name}` },
	{ name: "description", content: "Free and paid store themes built for Indian checkout. Search, filter and preview." },
];

const prices = [["free", "Free"], ["paid", "Paid"]] as const;

export default function Themes() {
	const [sp] = useSearchParams();
	const submit = useSubmit();
	const formRef = useRef<HTMLFormElement>(null);
	const q = (sp.get("q") ?? "").toLowerCase();
	const price = sp.getAll("price");
	const cat = sp.getAll("category");
	const fw = sp.getAll("framework");
	const sort = sp.get("sort") ?? "popular";
	const list = themes
		.filter((t) => (!price.length || price.includes(t.price)) && (!cat.length || cat.includes(t.category)) && (!fw.length || fw.some((f) => t.frameworks.includes(f))) && (!q || `${t.name} ${t.tagline} ${t.tags.join(" ")}`.toLowerCase().includes(q)))
		.sort((a, b) => (sort === "newest" ? b.updatedAt.localeCompare(a.updatedAt) : b.popularity - a.popularity));
	const count = (f: (t: (typeof themes)[number]) => boolean) => themes.filter(f).length;
	const ld = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: themes.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: `https://${site.domain}/themes/${t.slug}` })) };
	const box = "size-4 accent-[var(--brand)]";
	return (
		<section className="section mx-auto max-w-[1200px] px-4">
			<JsonLd data={ld} />
			<h1 className="text-2xl sm:text-4xl font-medium md:text-5xl">Themes</h1>
			<p className="mt-3 max-w-xl text-lg text-muted">Mobile-first, GST-ready and built for Indian checkout. Free and paid. Try one, then make it yours.</p>
			{/* A plain GET form: filters work without JavaScript and update the URL; JS just submits on change. */}
			<Form ref={formRef} method="get" onChange={(e) => { submit(e.currentTarget, { preventScrollReset: true }); track("theme_filter"); }} className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr]">
				<aside className="space-y-6">
					<label className="block"><span className="sr-only">Search themes</span>
						<input type="search" name="q" defaultValue={sp.get("q") ?? ""} placeholder="Search themes" className="min-h-11 w-full rounded-full bg-surface px-4" /></label>
					<fieldset><legend className="mb-2 font-semibold">Price</legend>
						{prices.map(([v, l]) => <label key={v} className="flex min-h-9 items-center gap-2"><input type="checkbox" name="price" value={v} defaultChecked={price.includes(v)} className={box} />{l} <span className="text-muted">{count((t) => t.price === v)}</span></label>)}</fieldset>
					<fieldset><legend className="mb-2 font-semibold">Category</legend>
						{categories.map((c) => <label key={c} className="flex min-h-9 items-center gap-2"><input type="checkbox" name="category" value={c} defaultChecked={cat.includes(c)} className={box} />{c} <span className="text-muted">{count((t) => t.category === c)}</span></label>)}</fieldset>
					<fieldset><legend className="mb-2 font-semibold">Framework</legend>
						{frameworks.map((f) => <label key={f.id} className="flex min-h-9 items-center gap-2"><input type="checkbox" name="framework" value={f.id} defaultChecked={fw.includes(f.id)} className={box} /><img src={f.logo} alt="" width="16" height="16" />{f.name} <span className="text-muted">{count((t) => t.frameworks.includes(f.id))}</span></label>)}</fieldset>
					<div><p className="mb-2 font-semibold">Sort</p>
						<Select name="sort" label="Sort" defaultValue={sort} options={[["popular", "Popular"], ["newest", "Newest"]]}
							onChange={(v) => { const fd = new FormData(formRef.current!); fd.set("sort", v); submit(fd, { method: "get", preventScrollReset: true }); }} /></div>
					<noscript><button className="btn btn-dark">Apply</button></noscript>
					<a href="/themes" className="block text-muted underline">Clear filters</a>
				</aside>
				<div>
					<p className="mb-4 text-muted" aria-live="polite">{list.length} {list.length === 1 ? "theme" : "themes"}</p>
					{list.length ? (
						<ul className="grid gap-4 grid-cols-2 md:grid-cols-3">{list.map((t) => <li key={t.slug} className="flex"><ThemeCard t={t} /></li>)}</ul>
					) : <p className="rounded-card bg-surface p-6">No themes match. <a className="underline" href="/themes">Clear filters</a> or request one below.</p>}
				</div>
			</Form>
			<Card className="mt-16 max-w-xl"><h2 className="mb-3 text-2xl font-medium">Request a theme</h2>
				<ApiForm kind="theme_request" submit="Request theme" fields={[
					{ name: "category", label: "Your category", required: true },
					{ name: "storeUrl", label: "Example store URL", type: "url" },
					{ name: "email", label: "Email", type: "email", required: true }]} /></Card>
		</section>
	);
}
