import { Link, data } from "react-router";
import type { Route } from "./+types/compare-page";
import { site } from "../config/site";
import { bySlug, categories, slugOf } from "../../content/compare";
import { compare, inr, plans, PRICES_CHECKED_ON, SHOPIFY_SOURCE } from "../config/plans";
import { Calculator } from "../components/calculator";
import { Accordion, Button, DiscordButton, TextLink } from "../components/ui";
import { Card, DashMark, Dot, ENT, Heading, Heads, Logo, NotChecked, Price, SHOPIFY, Td, Th, Tick } from "../components/compare-ui";
import { JsonLd, faqLd } from "../lib/seo";
import { themes } from "../lib/themes";
import { en } from "../../content/en";
import { GeistChevronRight } from "../components/icons/geist";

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
		{ title: `Shopify vs ${site.name} for a ${c.noun} store | Online store builder` },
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
		["Do I pay a fee on each order?", `Not a percentage. ${site.name} charges per order: your plan covers a set number of orders a month (₹599 for up to 300), whatever each order is worth. Shopify charges a percentage of each sale on top of its plan when you use your own gateway. Your payment gateway charges its own fee on both.`],
		["Where does the customer's money go?", "Straight to your own Razorpay or Cashfree account. We never hold it."],
	].map(([q, a]) => ({ q, a }));
	const related = categories.filter((x) => x.slug !== c.slug && x.theme === c.theme).concat(categories.filter((x) => x.theme !== c.theme)).slice(0, 6);
	const url = `https://${site.domain}/compare/${slugOf(c)}`;
	const ld = { "@context": "https://schema.org", "@graph": [
		{ "@type": "Article", headline: `Shopify vs ${site.name} for a ${c.noun} store | Online store builder`, mainEntityOfPage: url },
		{ "@type": "BreadcrumbList", itemListElement: [
			{ "@type": "ListItem", position: 1, name: "Compare", item: `https://${site.domain}/compare` },
			{ "@type": "ListItem", position: 2, name: `${c.noun} store`, item: url }] }] };
		const sc = scenarios.map((n) => ({ n, ...compare(n) }));
	const pct = (a: number, b: number) => Math.round((1 - a / b) * 100);
	const feat: [string, "yes" | "no" | "check", "yes" | "no" | "check"][] = [
		["App store with thousands of apps", "yes", "no"],
		["Point-of-sale", "yes", "yes"],
		["Multi-currency stores", "yes", "yes"],
		["No percentage of the order value on third-party gateway sales", "no", "yes"],
		["Free plan", "check", "yes"],
		["GST invoices with HSN and monthly GSTR-1 figures", "check", "yes"],
		["COD with fee, order limits and pincode rules", "check", "yes"],
		["Delhivery shipping", "check", "yes"],
		["Unlimited products", "check", "yes"],
	];
	const mark = (v: "yes" | "no" | "check") => (v === "yes" ? <Tick /> : v === "no" ? <DashMark /> : <NotChecked />);
	return (
		<>
			<JsonLd data={ld} /><JsonLd data={faqLd(faq)} />
			<article className="mx-auto max-w-[960px] px-4 py-10 md:py-16">
				<p className="text-sm text-muted"><Link to="/compare" className="underline">Compare</Link> / <Link to="/compare/store-types" className="underline">Store types</Link> / {c.noun} store</p>
				<div className="mt-4 flex items-center gap-3"><Logo src={SHOPIFY.logo} name="Shopify" size={36} /><span className="text-muted">vs</span><Logo src={ENT.logo} name={site.name} size={36} /></div>
				<h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Shopify vs {site.name} for a {c.noun} store: pricing &amp; pros (2026)</h1>
				<p className="mt-3 max-w-2xl text-lg text-muted">{c.intro}</p>

				<Heading title="What's good about each" />
				<div className="grid gap-6 md:grid-cols-2">
					<div><div className="mb-3 flex items-center gap-2 font-semibold"><Logo src={SHOPIFY.logo} name="Shopify" size={24} />Shopify</div>
						<ul className="space-y-2">{["A very large app store", "Custom-code apps"].map((x) => <li key={x} className="flex gap-2"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-neutral-400" />{x}</li>)}</ul></div>
					<div><div className="mb-3 flex items-center gap-2 font-semibold"><Logo src={ENT.logo} name={site.name} size={24} />{site.name}</div>
						<ul className="space-y-2">{["Charged per order, never a % of the order value", ...c.needs.map(([t]) => t)].map((x) => <li key={x} className="flex gap-2"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[#ff4f01]" />{x}</li>)}</ul></div>
				</div>

				<Heading title="Price comparison" sub={`Cheapest Shopify India plan against the ${site.name} plan that fits, monthly list price in INR.`} />
				<Card><table className="w-full border-collapse">
					<thead><tr><Th>Monthly sales</Th><Th><Dot color={SHOPIFY.dot}>Shopify</Dot></Th><Th><Dot color={ENT.dot}>{site.name}</Dot></Th><Th right>Difference</Th></tr></thead>
					<tbody>
						{sc.map((x) => (
							<tr key={x.n}>
								<Td className="font-medium">{inr(x.n)}</Td>
								<Td><Price value={inr(x.shopify.total)} detail={`${x.shopify.name} plan ${inr(x.shopify.monthly)} + ${x.shopify.feePct}% fee (${inr(x.shopify.fee)})`} /></Td>
								<Td><Price value={inr(x.plan.monthly)} detail={`${x.plan.name} plan, per order, no % of sales`} /></Td>
								<Td right className="text-sm">{pct(x.plan.monthly, x.shopify.total)}% cheaper on {site.name}</Td>
							</tr>
						))}
						<tr><Td className="font-medium">Fee on sales</Td><Td><Price value="0.6% to 2%" unit="" detail="On third-party gateway sales" /></Td><Td><Price value="0%" unit="" detail="Flat plan, your gateway still charges its own fee" /></Td><Td /></tr>
						<tr><Td className="font-medium">Free plan</Td><Td><span className="text-neutral-400">--</span><p className="text-xs text-neutral-500">See shopify.in/pricing</p></Td><Td><Price value="₹0" unit="/mo" detail="Unlimited products, subdomain only" /></Td><Td /></tr>
					</tbody></table></Card>
				<Heads>Shopify prices from <a className="underline" href={SHOPIFY_SOURCE}>shopify.in/pricing</a>, yearly billing, excluding GST, apps and gateway charges, checked on {PRICES_CHECKED_ON}. Gateway fees are the same on both platforms. {site.name} plans exclude GST.</Heads>
				<div className="mt-6"><Calculator /></div>

				<Heading title="Features" sub="A tick means built in. A dash means not available. Not verified means we have not confirmed Shopify's current offer." />
				<Card><table className="w-full border-collapse">
					<thead><tr><Th>Feature</Th><Th><Dot color={SHOPIFY.dot}>Shopify</Dot></Th><Th><Dot color={ENT.dot}>{site.name}</Dot></Th></tr></thead>
					<tbody>{feat.map(([f, a, b]) => <tr key={f}><Td>{f}</Td><Td>{mark(a)}</Td><Td>{mark(b)}</Td></tr>)}</tbody></table></Card>
				<Heads>{c.watch}</Heads>

				<Heading title="Where Shopify is the better fit" />
				<p className="max-w-2xl">If you need a large app store or custom-code apps, Shopify does those today and {site.name} does not yet. {en.notYet.join(". ")}.</p>

				<Heading title="Moving from Shopify" />
				<p className="max-w-2xl">Products and variants come across with the importer. You then add redirects for your old URLs, and can import Shopify's redirect export. Shopify themes cannot be imported, so we rebuild your look in a theme{theme ? <>, such as <Link className="underline" to={`/templates/${theme.slug}`}>{theme.name}</Link>,</> : null} here. See <TextLink href="/migrate-from-shopify">how migration works</TextLink>.</p>

				<Heading title="Company details" />
				<Card><table className="w-full border-collapse">
					<thead><tr><Th>Fact</Th><Th><Dot color={SHOPIFY.dot}>Shopify</Dot></Th><Th><Dot color={ENT.dot}>{site.name}</Dot></Th></tr></thead>
					<tbody>
						<tr><Td className="font-medium">Company</Td><Td>Shopify Inc.</Td><Td>{site.legalName}</Td></tr>
						<tr><Td className="font-medium">Headquarters</Td><Td>Ottawa, Canada</Td><Td>India</Td></tr>
						<tr><Td className="font-medium">Website</Td><Td><a className="underline" href="https://www.shopify.com/in">shopify.com/in</a></Td><Td><a className="underline" href="/">{site.domain}</a></Td></tr>
					</tbody></table></Card>
				<p className="mt-2 text-xs text-neutral-500">We are not affiliated with Shopify. Its name and logo belong to Shopify Inc. and are used only to identify it in this comparison.</p>

				<Heading title="Questions" />
				<Accordion items={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />

				<div className="mt-10 flex flex-wrap items-center gap-3">
					<Button href={site.signupUrl} size="lg">Start free</Button>
					<DiscordButton size="lg" />
				</div>

				<Heading title="Other comparisons" sub="Shopify vs Enterprised for other kinds of store." />
				<ul className="divide-y divide-neutral-100 rounded-xl border border-neutral-200 bg-white">
					{related.map((x) => (
						<li key={x.slug}><Link to={`/compare/${slugOf(x)}`} className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-neutral-50">
							<span className="flex items-center gap-3"><Logo src={SHOPIFY.logo} name="Shopify" size={20} /><Logo src={ENT.logo} name={site.name} size={20} /><span className="capitalize">{x.noun} store</span></span>
							<GeistChevronRight className="size-4 shrink-0 text-muted" /></Link></li>
					))}
				</ul>
				<p className="mt-4 text-sm text-muted"><TextLink href="/compare/store-types">All store types</TextLink> · <TextLink href="/compare/ecommerce">Compare ecommerce platforms</TextLink> · <TextLink href="/blog/top-5-shopify-alternatives-in-india">Top 5 Shopify alternatives in India</TextLink></p>
				<p className="mt-6 text-xs text-neutral-500">Our data was last updated on {PRICES_CHECKED_ON}.</p>
			</article>
		</>
	);
}
void plans;
