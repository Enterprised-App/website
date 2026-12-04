import { Link } from "react-router";
import type { Route } from "./+types/features";
import { site } from "../config/site";
import { features } from "../../content/features";
import { Eyebrow } from "../components/bits";
import { Card } from "../components/ui";
import { JsonLd } from "../lib/seo";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Features | ${site.name} online store builder` },
	{ name: "description", content: "Everything in an Enterprised store: built-in SEO, a Google Shopping feed, AI search, coupons, Razorpay and Cashfree payments, Delhivery shipping, an API and a mobile app." },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/features` },
];
const tones = ["purple", "orange", "gray", "sand"] as const;

export default function Features() {
	const ld = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: features.map((f, i) => ({ "@type": "ListItem", position: i + 1, name: f.name, url: `https://${site.domain}/features/${f.slug}` })) };
	return (
		<section className="section mx-auto max-w-[960px] px-4">
			<JsonLd data={ld} />
			<Eyebrow>Features</Eyebrow>
			<h1 className="text-4xl font-medium md:text-5xl">Everything your store needs to sell and be found</h1>
			<p className="mt-3 max-w-2xl text-lg text-muted">Included in every store, with no apps to install.</p>
			<ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
				{features.map((f, i) => (
					<li key={f.slug}><Card tone={tones[i % 4]} className="relative h-full">
						<h2 className="text-[16px] font-medium"><Link to={`/features/${f.slug}`} className="after:absolute after:inset-0">{f.name}</Link></h2>
						<p className="mt-1 line-clamp-3 text-sm text-muted">{f.description}</p>
					</Card></li>
				))}
			</ul>
		</section>
	);
}
