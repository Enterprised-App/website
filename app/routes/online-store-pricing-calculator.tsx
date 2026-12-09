import type { Route } from "./+types/online-store-pricing-calculator";
import { site } from "../config/site";
import { en } from "../../content/en";
import { Accordion, Button, TextLink } from "../components/ui";
import { Calculator } from "../components/calculator";
import { JsonLd, faqLd } from "../lib/seo";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Online store pricing calculator: ${site.name} vs Shopify` },
	{ name: "description", content: `Use the online store pricing calculator to see what you would pay ${site.name} and Shopify for your average order and orders a month. We charge per order, never a percentage of sales.` },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/online-store-pricing-calculator` },
];

export default function StoreCalculator() {
	return (
		<>
			<JsonLd data={faqLd(en.faq)} />
			<section className="section wrap">
				<h1 className="max-w-3xl text-4xl font-medium md:text-5xl">Online store pricing calculator</h1>
				<p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">This online store pricing calculator shows what you would pay {site.name} and what you would pay an ecommerce platform that takes a percentage of every sale. Set your average order and the orders you get a month.</p>
				<div className="mt-10"><Calculator /></div>
				<div className="mt-10 flex flex-wrap gap-3">
					<Button href={site.signupUrl} size="lg">Start free trial</Button>
					<Button href="/pricing" variant="secondary" size="lg">See plans</Button>
				</div>
				<p className="mt-6 text-muted">Moving from Shopify? Read <TextLink href="/migrate-from-shopify">how migration works</TextLink> or the <TextLink href="/compare">full comparison</TextLink>.</p>
			</section>
			<section className="section wrap prose-w" aria-labelledby="faq">
				<h2 id="faq" className="mb-6 text-3xl font-medium">Frequently asked questions</h2>
				<Accordion name="faq" items={en.faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
			</section>
		</>
	);
}
