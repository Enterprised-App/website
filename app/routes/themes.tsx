import { useSearchParams, Form } from "react-router";
import type { Route } from "./+types/themes";
import { site } from "../config/site";
import { categories, themes } from "../lib/themes";
import { ThemeCard } from "../components/themes";
import { ApiForm } from "../components/forms";
import { Card, Chip } from "../components/ui";
import { JsonLd } from "../lib/seo";
import { track } from "../lib/analytics";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Store themes for Indian sellers – ${site.name}` },
	{ name: "description", content: "Mobile-first, GST-ready store themes built for Indian checkout. Preview one, then make it yours." },
];

export default function Themes() {
	const [sp] = useSearchParams();
	const cat = sp.get("category");
	const list = cat ? themes.filter((t) => t.category === cat) : themes;
	const ld = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: themes.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: `https://${site.domain}/themes/${t.slug}` })) };
	return (
		<section className="section wrap">
			<JsonLd data={ld} />
			<h1 className="text-5xl font-bold">Themes that already sell</h1>
			<p className="prose-w mt-4 text-lg text-muted">Every theme is mobile-first, GST-ready and built for Indian checkout. Try one, then make it yours.</p>
			{/* Plain links: filters work without JavaScript. Tag filters and sort appear once there are 9 or more themes. */}
			<nav aria-label="Categories" className="mt-6 flex flex-wrap gap-2">
				{[null, ...categories].map((c) => (
					<a key={c ?? "all"} href={c ? `?category=${encodeURIComponent(c)}` : "?"} aria-current={cat === c || (!cat && !c) ? "true" : undefined}
						onClick={() => track("theme_filter", { category: c ?? "All" })}
						className="inline-flex min-h-11 items-center rounded-full border border-line px-4 font-medium aria-[current=true]:bg-brand aria-[current=true]:text-white">{c ?? "All"}</a>
				))}
			</nav>
			{list.length ? (
				<ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((t) => <li key={t.slug} className="flex"><ThemeCard t={t} /></li>)}</ul>
			) : <p className="mt-8">No themes in this category yet. Ask for one below.</p>}
			<Card className="mt-12 max-w-xl"><h2 className="mb-3 text-2xl font-bold">Request a theme</h2>
				<ApiForm kind="theme_request" submit="Request theme" fields={[
					{ name: "category", label: "Your category", required: true },
					{ name: "storeUrl", label: "Example store URL", type: "url" },
					{ name: "email", label: "Email", type: "email", required: true }]} /></Card>
		</section>
	);
}
