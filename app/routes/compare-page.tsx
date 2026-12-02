import { Link, data } from "react-router";
import type { Route } from "./+types/compare-page";
import { site } from "../config/site";
import { bySlug, categories, slugOf } from "../../content/compare";
import { compare, inr, plans, PRICES_CHECKED_ON, SHOPIFY_SOURCE } from "../config/plans";
import { Calculator } from "../components/calculator";
import { Eyebrow } from "../components/bits";
import { Accordion, Button, Callout, Card, ComparisonTable, TextLink } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";
import { themes } from "../lib/themes";
import { en } from "../../content/en";

export function loader({ params }: Route.LoaderArgs) {
	const c = bySlug(params.slug);
	if (!c) throw data("Not found", { status: 404 });
	return { slug: params.slug };
}

export const meta = ({ params }: Route.MetaArgs) => {
	const c = bySlug(params.slug);
	if (!c) return [];
	const r = compare(500000);
	return [
		{ title: `Shopify vs ${site.name} for a ${c.noun} store` },
		{ name: "description", content: `Cost, GST, COD and shipping compared for a ${c.noun} store. At ₹5 lakh a month Shopify India costs about ${inr(r.shopify.total)} and ${site.name} ${inr(r.plan.monthly)}.` },
		{ tagName: "link", rel: "canonical", href: `https://${site.domain}/compare/${params.slug}` },
	];
};

const scenarios = [100000, 500000, 2000000];

export default function ComparePage({ loaderData }: Route.ComponentProps) {
	const c = bySlug(loaderData.slug)!;
	const theme = themes.find((t) => t.category === c.theme);
	const rows = scenarios.map((s) => { const r = compare(s); return [inr(s), `${r.shopify.name}: ${inr(r.shopify.total)}`, `${r.plan.name}: ${inr(r.plan.monthly)}`, inr(Math.max(0, r.saving) * 12)]; });
	const faq = [
		...c.faq,
		["Do I pay a fee on each order?", `No. ${site.name} charges a flat monthly plan and no percentage of your sales. Your payment gateway still charges its own fee, the same as on Shopify.`],
		["Where does the customer's money go?", "Straight to your own Razorpay or Cashfree account. We never hold it."],
	].map(([q, a]) => ({ q, a }));
	const related = categories.filter((x) => x.slug !== c.slug && x.theme === c.theme).concat(categories.filter((x) => x.theme !== c.theme)).slice(0, 6);
	const url = `https://${site.domain}/compare/${slugOf(c)}`;
	const ld = { "@context": "https://schema.org", "@graph": [
		{ "@type": "Article", headline: `Shopify vs ${site.name} for a ${c.noun} store`, mainEntityOfPage: url },
		{ "@type": "BreadcrumbList", itemListElement: [
			{ "@type": "ListItem", position: 1, name: "Compare", item: `https://${site.domain}/compare` },
			{ "@type": "ListItem", position: 2, name: `${c.noun} store`, item: url }] }] };
	const first = compare(500000);
	return (
		<>
			<JsonLd data={ld} /><JsonLd data={faqLd(faq)} />
			<article className="section mx-auto max-w-[960px] px-4">
				<p className="text-sm text-muted"><Link to="/compare" className="underline">Compare</Link> / {c.noun} store</p>
				<Eyebrow>Shopify vs {site.name}</Eyebrow>
				<h1 className="text-4xl font-medium md:text-5xl">Shopify vs {site.name} for a {c.noun} store</h1>
				<p className="mt-3 max-w-2xl text-lg text-muted">{c.intro}</p>

				<Card tone="purple" className="mt-8">
					<h2 className="text-[20px] font-medium">The short answer</h2>
					<p className="tabular mt-2">At ₹5,00,000 of monthly sales, the cheapest Shopify India plan comes to about <b>{inr(first.shopify.total)}</b> a month ({first.shopify.name} plan plus a {first.shopify.feePct}% fee on third-party gateway sales). {site.name} {first.plan.name} is <b>{inr(first.plan.monthly)}</b> a month with no fee on sales. That is about <b>{inr(first.saving * 12)}</b> a year.</p>
					<p className="mt-2 text-sm text-muted">Shopify prices from <a className="underline" href={SHOPIFY_SOURCE}>shopify.in/pricing</a>, yearly billing, excluding GST, apps and gateway charges, checked on {PRICES_CHECKED_ON}. Gateway fees are the same on both platforms. Plan prices exclude GST.</p>
				</Card>

				<h2 className="mb-4 mt-12 text-2xl font-medium">What a {c.noun} store pays each month</h2>
				<ComparisonTable head={["Monthly sales", "Shopify India", site.name, "Saved a year"]} rows={rows} />
				<div className="mt-6"><Calculator /></div>

				<h2 className="mb-4 mt-12 text-2xl font-medium">What a {c.noun} store needs</h2>
				<ul className="grid grid-cols-2 gap-3 sm:gap-4">
					{c.needs.map(([t, d], i) => <li key={t}><Card tone={(["gray", "sand", "orange", "purple"] as const)[i % 4]} className="h-full"><h3 className="text-[16px] font-medium">{t}</h3><p className="mt-1 text-muted">{d}</p></Card></li>)}
				</ul>
				<p className="mt-4 text-muted"><b>Watch out:</b> {c.watch}</p>

				<h2 className="mb-4 mt-12 text-2xl font-medium">Side by side</h2>
				<ComparisonTable head={["", "Shopify India", site.name]} rows={[
					["Pricing", "Monthly plan plus 2%, 1% or 0.6% on third-party gateway sales", "Flat monthly plan, no fee on sales"],
					["Free plan", "See shopify.in/pricing", "Yes: unlimited products, subdomain only"],
					["Products", "See shopify.in/pricing", "Unlimited on every plan"],
					["GST invoices", "Check Shopify's current India features", "HSN, CGST, SGST and IGST, credit notes, GSTR-1 export"],
					["COD and pincodes", "Check Shopify's current India features", "COD with fee, order limits and pincode rules"],
					["Shipping", "Check Shopify's current India features", "Shiprocket and Delhivery"],
					["App store", "Thousands of apps", "Not yet"],
				]} />

				<Callout variant="info">
					<b>Where Shopify is the better fit.</b> If you need a large app store, point-of-sale, multi-currency stores or custom-code apps, Shopify does those today and {site.name} does not yet. {en.notYet.join(". ")}.
				</Callout>

				<h2 className="mb-4 mt-12 text-2xl font-medium">Moving from Shopify</h2>
				<p className="max-w-2xl">Products, variants, collections, customers and past orders come across, and your old URLs redirect. Shopify themes cannot be imported, so we rebuild your look in a theme{theme ? <>, such as <Link className="underline" to={`/themes/${theme.slug}`}>{theme.name}</Link>,</> : null} here. See <TextLink href="/migrate-from-shopify">how migration works</TextLink>.</p>

				<h2 className="mb-4 mt-12 text-2xl font-medium">Questions</h2>
				<Accordion items={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />

				<div className="mt-12 flex flex-wrap items-center gap-3">
					<Button href={site.signupUrl} size="lg">Start free</Button>
					<Button href={site.bookingUrl} variant="secondary" size="lg">Book a free migration call</Button>
				</div>

				<h2 className="mb-4 mt-16 text-xl font-medium">More comparisons</h2>
				<ul className="flex flex-wrap gap-2">{related.map((x) => <li key={x.slug}><Link to={`/compare/${slugOf(x)}`} className="inline-block rounded-full bg-surface px-4 py-2 capitalize hover:bg-black/5">{x.noun} store</Link></li>)}</ul>
			</article>
		</>
	);
}
void plans;
