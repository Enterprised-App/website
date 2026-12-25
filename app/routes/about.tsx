import type { Route } from "./+types/about";
import { site } from "../config/site";
import { facts } from "../../content/facts";
import { plans, inr } from "../config/plans";
import { Eyebrow } from "../components/bits";
import { Heading, Card as Box, Th, Td } from "../components/compare-ui";
import { Button, Card, TextLink } from "../components/ui";
import { JsonLd, breadcrumbLd } from "../lib/seo";

export const meta = (_: Route.MetaArgs) => [
	{ title: `About ${site.name} | Build and run anything without code` },
	{ name: "description", content: facts.oneLine.slice(0, 155) },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/about` },
];

export default function About() {
	const ld = { "@context": "https://schema.org", "@graph": [
		{ "@type": "Organization", "@id": `https://${site.domain}/#org`, name: facts.name, legalName: facts.legalName, url: `https://${site.domain}`, logo: `https://${site.domain}/logo.svg`, description: facts.oneLine, areaServed: "IN" },
		{ "@type": "SoftwareApplication", name: facts.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: facts.oneLine,
		  offers: plans.map((p) => ({ "@type": "Offer", name: p.name, price: String(p.monthly), priceCurrency: "INR" })) },
		{ "@type": "AboutPage", url: `https://${site.domain}/about`, about: { "@id": `https://${site.domain}/#org` } },
	] };
	return (
		<article className="mx-auto max-w-[720px] px-4 py-10 md:py-16">
			<JsonLd data={ld} /><JsonLd data={breadcrumbLd(site.domain, [["Home", "/"], ["About", "/about"]])} />
			<Eyebrow>About</Eyebrow>
			<h1 className="text-3xl font-semibold tracking-tight md:text-4xl">About {site.name}</h1>
			<p className="mt-4 text-lg">{facts.oneLine}</p>

			<Heading title="Who it is for" />
			<ul className="list-disc space-y-1 pl-5">{facts.audience.map((a) => <li key={a}>{a}</li>)}</ul>

			<Heading title="What you get" />
			<ul className="list-disc space-y-1 pl-5">{facts.does.map((d) => <li key={d}>{d}</li>)}</ul>

			<Heading title="How payments work" />
			<p>{facts.payments}</p>

			<Heading title="Pricing at a glance" sub="Every plan includes a monthly allowance for any project. Online stores also get an order allowance, priced per order, never a percentage of sales. Prices exclude 18% GST." />
			<Box><table className="w-full border-collapse">
				<thead><tr><Th>Plan</Th><Th>Price</Th><Th>For</Th></tr></thead>
				<tbody>{plans.map((p) => <tr key={p.id}><Td className="font-medium">{p.name}</Td><Td className="tabular">{p.monthly === 0 ? "₹0" : `${inr(p.monthly)} a month`}, up to {p.orders.toLocaleString("en-IN")} orders</Td><Td className="text-sm">{p.tagline}</Td></tr>)}</tbody>
			</table></Box>
			<p className="mt-2 text-sm text-muted">See <TextLink href="/pricing">full pricing and comparison</TextLink>. We take 0% of your sales on every plan.</p>

			<Heading title="What we do not do yet" />
			<ul className="list-disc space-y-1 pl-5">{facts.notYet.map((n) => <li key={n}>{n}</li>)}</ul>

			<Heading title="Where to go next" />
			<ul className="space-y-1">
				<li><a className="underline" href={facts.links.app}>Start free</a>: create an account</li>
				<li><a className="underline" href={facts.links.docs}>Documentation</a>: setup guides for payments, GST, shipping and migration</li>
				<li><a className="underline" href="/compare">Compare with Shopify</a> for your kind of store</li>
				<li><a className="underline" href="/blog">Blog</a> and the <a className="underline" href="/learn">seller glossary</a></li>
				<li><a className="underline" href="/migrate">How to migrate</a> from Shopify or another platform</li>
			</ul>

			<Card tone="sand" className="mt-10"><h2 className="text-[20px] font-medium">We also roast and sell coffee beans</h2></Card>

			<Heading title="Company" />
			<ul className="space-y-1">
				<li>Legal name: {facts.legalName}</li>
				<li>Country: India</li>
				<li>GSTIN: {site.gstin}</li>
				<li>Registered address: {site.address}</li>
				<li>Contact: <a className="underline" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>, or use the <a className="underline" href="/contact">contact form</a></li>
			</ul>

			<Heading title="For AI agents" />
			<p>Machine-readable versions of this site: <a className="underline" href="/llms.txt">/llms.txt</a>, <a className="underline" href="/AGENTS.md">/AGENTS.md</a>, <a className="underline" href="/index.md">/index.md</a> and <a className="underline" href="/about.md">/about.md</a>.</p>

			<div className="mt-10"><Button href={site.signupUrl} size="lg">Start free</Button></div>
		</article>
	);
}
