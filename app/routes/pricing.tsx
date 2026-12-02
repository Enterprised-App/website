import { useSearchParams } from "react-router";
import type { Route } from "./+types/pricing";
import { site } from "../config/site";
import { addOns, comparisonGroups, comparisonHead, GST_PERCENT, plans, inr } from "../config/plans";
import { en } from "../../content/en";
import { BillingToggle, PlanCards } from "../components/pricing";
import { Calculator } from "../components/calculator";
import { Accordion, Button, Callout, ComparisonTable, TextLink } from "../components/ui";
import { Eyebrow, NoFeeSection } from "../components/bits";
import { JsonLd, faqLd } from "../lib/seo";
import { track } from "../lib/analytics";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Pricing – ${site.name}: free plan, paid from ₹499 a month` },
	{ name: "description", content: "A free plan, then flat monthly plans from ₹499 plus GST. 0% platform transaction fee. Unlimited products." },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/pricing` },
];

export default function Pricing() {
	const [sp] = useSearchParams();
	const yearly = sp.get("billing") !== "monthly";
	const ld = {
		"@context": "https://schema.org", "@graph": plans.map((p) => ({
			"@type": "Product", name: `${site.name} ${p.name}`, description: p.tagline,
			offers: { "@type": "Offer", priceCurrency: "INR", price: String(yearly && p.yearly ? p.yearly : p.monthly), availability: "https://schema.org/InStock" },
		})),
	};
	return (
		<>
			<JsonLd data={ld} /><JsonLd data={faqLd(en.pricingFaq)} />
			<section className="section wrap">
				<Eyebrow>Pricing</Eyebrow>
				<h1 className="max-w-3xl text-5xl font-bold">Flat pricing. No cut of your sales.</h1>
				<p className="prose-w mt-4 text-lg text-muted">Pick a plan, connect your own Razorpay or Cashfree, and keep every rupee of your sales. Your gateway's own fee still applies.</p>
				<div className="mt-6"><BillingToggle /></div>
				<p className="mt-3 text-sm text-muted">All prices in ₹, excluding {GST_PERCENT}% GST. 14-day free trial, then ₹99 a month for your first 3 months.</p>
				<div className="mt-8"><PlanCards yearly={yearly} /></div>
			</section>

			<NoFeeSection points={en.noFee} />

			<section className="section wrap" aria-labelledby="compare">
				<h2 id="compare" className="mb-6 text-3xl font-bold">Compare plans</h2>
				<div onClick={() => track("comparison_expand")}>
					{comparisonGroups.map((g) => (
						<details key={g.group} open className="mb-4">
							<summary className="min-h-11 cursor-pointer py-2 text-xl font-bold">{g.group}</summary>
							<ComparisonTable head={comparisonHead} rows={g.rows} />
						</details>
					))}
				</div>
				<h3 className="mt-10 text-2xl font-bold">Add-ons</h3>
				<ComparisonTable head={["Add-on", "Price"]} rows={addOns.map((a) => [...a])} />
			</section>

			<section className="section wrap">
				<h2 className="mb-6 max-w-3xl text-3xl font-bold md:text-5xl">Same headline price. Very different real cost.</h2>
				<Calculator presets />
				<div className="mt-6"><Callout variant="info">
					<strong>What we do not do yet.</strong>
					<ul className="mt-2 list-disc pl-5">{en.notYet.map((n) => <li key={n}>{n}</li>)}</ul>
				</Callout></div>
			</section>

			<section className="section wrap prose-w">
				<h2 className="mb-6 text-3xl font-bold">Pricing questions</h2>
				<Accordion items={en.pricingFaq.map((f) => ({ q: f.q, a: <p>{f.a}{f.q.startsWith("What are your refund") && <> <TextLink href="/legal/refunds">Refund terms</TextLink></>}</p> }))} />
			</section>

			<section className="section bg-brand text-white">
				<div className="wrap text-center">
					<h2 className="text-3xl font-bold md:text-5xl">Try it free for 14 days. Cancel any time.</h2>
					<div className="mt-6 flex flex-col items-center gap-4">
						<a href={site.signupUrl} className="btn btn-light px-6">Start free trial</a>
						<a href={site.bookingUrl} className="underline">Prefer to talk first? Book a free call.</a>
					</div>
				</div>
			</section>
		</>
	);
}
