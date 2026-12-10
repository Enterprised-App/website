import { Link } from "react-router";
import type { Route } from "./+types/compare-store-types";
import { site } from "../config/site";
import { categories, slugOf } from "../../content/compare";
import { Eyebrow } from "../components/bits";
import { Card } from "../components/ui";
import { JsonLd } from "../lib/seo";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Shopify vs ${site.name} by store type | Online store builder` },
	{ name: "description", content: "Compare Shopify India and Enterprised for your kind of store: coffee, fashion, jewellery, electronics and more. Costs, GST, COD and shipping." },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/compare/store-types` },
];

const tones = ["purple", "orange", "gray", "sand"] as const;

export default function CompareStoreTypes() {
	const ld = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: categories.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: `Shopify vs ${site.name} for a ${c.noun} store`, url: `https://${site.domain}/compare/${slugOf(c)}` })) };
	return (
		<section className="section mx-auto max-w-[960px] px-4">
			<JsonLd data={ld} />
			<Eyebrow><Link to="/compare">Compare</Link></Eyebrow>
			<h1 className="text-4xl font-medium md:text-5xl">Shopify vs {site.name}, by store type</h1>
			<p className="mt-3 max-w-2xl text-lg text-muted">Pick the kind of store you run. Each page works out what you would pay on each platform at different sales levels, and what that type of store needs.</p>
			<ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
				{categories.map((c, i) => (
					<li key={c.slug}>
						<Card tone={tones[i % 4]} className="relative h-full">
							<h2 className="text-[16px] font-medium capitalize"><Link to={`/compare/${slugOf(c)}`} className="after:absolute after:inset-0">{c.noun} store</Link></h2>
							<p className="mt-1 text-sm text-muted">Shopify vs {site.name}</p>
						</Card>
					</li>
				))}
			</ul>
			<p className="mt-8 text-sm text-muted">Shopify prices come from shopify.in/pricing and are checked regularly. Gateway fees are the same on both platforms.</p>
		</section>
	);
}
