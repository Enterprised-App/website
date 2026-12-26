import { useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/cod-loss-calculator";
import { site } from "../config/site";
import { Heading } from "../components/compare-ui";
import { Accordion, Button, Callout } from "../components/ui";
import { JsonLd, breadcrumbLd, faqLd } from "../lib/seo";
import { codLoss } from "../lib/cod-loss";

const url = `https://${site.domain}/tools/cod-loss-calculator`;
const title = "COD Loss Calculator: Return Cost per Order | Enterprised";
const description = "Free COD loss calculator. Enter your own orders, COD share, return rate and shipping cost to see your monthly COD return cost and the loss on each delivered order.";
export const meta = (_: Route.MetaArgs) => [
	{ title },
	{ name: "description", content: description },
	{ tagName: "link", rel: "canonical", href: url },
	{ property: "og:title", content: title },
	{ property: "og:description", content: description },
	{ property: "og:url", content: url },
	{ property: "og:type", content: "website" },
];

const rs = (n: number) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
const rs2 = (n: number) => "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const cnt = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 1 });
const parse = (s: string) => Number(s.replace(/,/g, "")) || 0;

// Example numbers only, to show how it works. They are not an industry figure: replace every one with yours.
const example = { orders: "1000", codShare: "40", returnRate: "25", forward: "70", back: "70", packaging: "15", productLoss: "0" };
const empty = { orders: "", codShare: "", returnRate: "", forward: "", back: "", packaging: "", productLoss: "" };
type K = keyof typeof example;
const fields: { k: K; label: string; hint: string; unit: "n" | "%" | "₹" }[] = [
	{ k: "orders", label: "Orders a month (all payment types)", hint: "Orders placed, prepaid and COD together.", unit: "n" },
	{ k: "codShare", label: "Share of orders that are COD", hint: "Your own figure, 0 to 100.", unit: "%" },
	{ k: "returnRate", label: "Share of COD orders that come back", hint: "Refused or undelivered COD parcels, 0 to 100.", unit: "%" },
	{ k: "forward", label: "Shipping cost to send one parcel", hint: "Include any COD handling fee your courier charges.", unit: "₹" },
	{ k: "back", label: "Shipping cost when it returns", hint: "What your courier bills for the return leg.", unit: "₹" },
	{ k: "packaging", label: "Packaging cost per parcel", hint: "Bag, box, tape and label that cannot be reused.", unit: "₹" },
	{ k: "productLoss", label: "Product loss per return (optional)", hint: "Leave 0 if returned stock goes back on the shelf.", unit: "₹" },
];

const faq: [string, string][] = [
	["How do I work out my COD return cost?", "Add what one returned COD parcel costs you: the shipping to send it, the shipping when it comes back and the packaging. Multiply by the number of COD orders that came back in the month. This calculator does it from your own numbers."],
	["What is a good COD return rate?", `We do not quote one. Return rates differ by product, price, area and courier, and we have no source we can stand behind for a single figure. Use your own courier reports, and look at the rate by pincode and product.`],
	["Does the calculator include the product cost?", "Only if you enter it. A returned parcel usually goes back to stock, so the product cost is left out by default. If damaged or unsellable returns are common for you, put the average loss per return in the optional field."],
	["Does COD on Enterprised reduce my returns?", `We do not claim that. ${site.name} lets you set a COD fee, an order limit and pincode rules, so you decide where and how much COD to offer. Whether that changes your returns depends on your store.`],
	["Why is the loss spread across delivered orders?", "Delivered orders are the ones that earn you money. Dividing the monthly loss by them shows how much each sale has to cover, which helps when you set prices or a COD fee."],
];

export default function CodLossCalculator() {
	const [v, setV] = useState(example);
	const r = codLoss({ orders: parse(v.orders), codShare: parse(v.codShare), returnRate: parse(v.returnRate), forward: parse(v.forward), back: parse(v.back), packaging: parse(v.packaging), productLoss: parse(v.productLoss) });
	const isExample = JSON.stringify(v) === JSON.stringify(example);
	return (
		<article className="mx-auto max-w-[1080px] px-4 py-10 md:py-16">
			<JsonLd data={breadcrumbLd(site.domain, [["Home", "/"], ["COD loss calculator", "/tools/cod-loss-calculator"]])} />
			<JsonLd data={faqLd(faq.map(([q, a]) => ({ q, a })))} />
			<p className="text-sm text-muted"><Link to="/" className="underline">Home</Link> / COD loss calculator</p>
			<h1 className="mt-3 text-4xl font-medium tracking-tight md:text-5xl">COD loss calculator: what your COD returns cost</h1>
			<p className="mt-4 max-w-2xl text-lg leading-relaxed md:text-xl">This COD loss calculator shows your monthly COD return cost: the shipping both ways and the packaging you lose on every cash on delivery parcel that comes back. It also spreads that loss over each delivered order. Enter your own numbers.</p>

			<div className="mt-8 rounded-card bg-surface p-4 sm:p-6 md:p-8">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<p className="text-sm text-muted">{isExample ? "The numbers below are an example, not an industry figure. Replace every one with yours." : "Your numbers. Nothing is saved or sent."}</p>
					<div className="flex gap-2">
						<button type="button" onClick={() => setV(empty)} className="min-h-11 rounded-full bg-white px-4 text-sm font-medium shadow-[0_0_0_1px_rgb(0_0_0/.08)] hover:bg-black/5">Clear all</button>
						<button type="button" onClick={() => setV(example)} className="min-h-11 rounded-full bg-white px-4 text-sm font-medium shadow-[0_0_0_1px_rgb(0_0_0/.08)] hover:bg-black/5">Show example</button>
					</div>
				</div>
				<div className="mt-5 grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-start">
					<div className="grid gap-4 sm:grid-cols-2">
						{fields.map((f) => (
							<div key={f.k} className={f.k === "orders" || f.k === "productLoss" ? "sm:col-span-2" : ""}>
								<label htmlFor={`cod-${f.k}`} className="block text-sm font-medium">{f.label}</label>
								<div className="mt-1 flex min-h-11 items-center gap-2 rounded-lg bg-white px-3 shadow-[0_0_0_1px_rgb(0_0_0/.15)] focus-within:shadow-[0_0_0_2px_#000]">
									{f.unit === "₹" && <span className="text-muted" aria-hidden="true">₹</span>}
									<input id={`cod-${f.k}`} type="text" inputMode="decimal" autoComplete="off" value={v[f.k]} placeholder="0" aria-describedby={`cod-${f.k}-h`} onChange={(e) => setV({ ...v, [f.k]: e.target.value })} className="tabular h-11 min-w-0 flex-1 bg-transparent text-base outline-none" />
									{f.unit === "%" && <span className="text-muted" aria-hidden="true">%</span>}
								</div>
								<p id={`cod-${f.k}-h`} className="mt-1 text-xs text-muted">{f.hint}</p>
							</div>
						))}
					</div>
					<div className="tabular rounded-lg bg-white p-5 shadow-[0_0_0_1px_rgb(0_0_0/.08)] md:sticky md:top-24" aria-live="polite" aria-atomic="true">
						<p className="text-sm text-muted">Monthly COD return loss</p>
						<p className="text-4xl font-semibold tracking-tight sm:text-5xl">{rs(r.loss)}</p>
						<p className="mt-1 text-sm text-muted">{cnt(r.returned)} returned COD orders × {rs2(r.perReturn)} each</p>
						<dl className="mt-4 grid gap-3 border-t border-line pt-4">
							<div><dt className="text-sm text-muted">Loss on each delivered order (prepaid and COD)</dt><dd className="text-2xl font-semibold">{rs2(r.perDelivered)}</dd></div>
							<div><dt className="text-sm text-muted">Loss on each delivered COD order</dt><dd className="text-2xl font-semibold">{rs2(r.perDeliveredCod)}</dd></div>
							<div className="text-sm text-muted">{cnt(r.delivered)} delivered orders in all, {cnt(r.deliveredCod)} of them COD.</div>
						</dl>
					</div>
				</div>
			</div>
			<div className="mt-6 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/features/gst-cod-and-refunds" variant="secondary" size="lg">COD on {site.name}</Button></div>

			<Heading title="How this COD return cost is worked out" sub="Plain arithmetic on your own numbers." />
			<ol className="list-decimal space-y-2 pl-5">
				<li><strong>Returned COD orders</strong> = orders × COD share × return rate.</li>
				<li><strong>Cost of one return</strong> = shipping to send + shipping to return + packaging (+ product loss, if you enter it).</li>
				<li><strong>Monthly loss</strong> = returned COD orders × cost of one return.</li>
				<li><strong>Delivered orders</strong> = all orders − returned COD orders. Prepaid orders count as delivered.</li>
				<li><strong>Loss per delivered order</strong> = monthly loss ÷ delivered orders. <strong>Per delivered COD order</strong> = monthly loss ÷ (COD orders − returned COD orders).</li>
			</ol>
			<p className="mt-4 max-w-2xl"><strong>Worked example</strong> (example numbers, not a benchmark): 1,000 orders, 40% COD, 25% of COD orders returned, ₹70 to send, ₹70 to return, ₹15 packaging. COD orders are 400 and returned ones are 100. One return costs ₹155, so the month loses ₹15,500. Delivered orders are 900, so each carries ₹17.22; the 300 delivered COD orders carry ₹51.67 each.</p>

			<Heading title="What COD costs you beyond this number" />
			<p className="max-w-2xl">A returned COD parcel is paid for twice in shipping and once in packaging, and the sale never happens. Cash also reaches you after delivery, not at checkout. Our guide to <Link to="/blog/cash-on-delivery-for-online-stores-india" className="underline">cash on delivery for online stores in India</Link> covers the fee, order-limit and pincode rules sellers use, and <Link to="/learn/rto" className="underline">RTO</Link> explains the term. Pricing your products? See <Link to="/blog/how-much-does-an-online-store-cost-in-india" className="underline">how much an online store costs in India</Link>.</p>

			<Heading title="COD on Enterprised" />
			<p className="max-w-2xl">{site.name} supports cash on delivery with a fee, order limits and pincode rules that you set. Shipping is through Delhivery only: pincode checks, shipments, labels and tracking. These are controls for you to use. We do not claim they reduce your returns. See <Link to="/features/gst-cod-and-refunds" className="underline">GST, COD and refunds</Link> and <Link to="/features/shipping" className="underline">shipping</Link>. You can try it on the <Link to="/free-online-store-builder" className="underline">free plan</Link>: up to 25 orders a month, after which ordering switches off until you upgrade.</p>

			<Heading title="Not included: honest limits" />
			<Callout variant="warning">
				<ul className="mt-1 list-disc space-y-1 pl-5">
					<li>It leaves out payment gateway fees, courier surcharges and COD handling fees, unless you add them to the shipping figures.</li>
					<li>It assumes no prepaid order comes back, and that returned packaging is lost. Enter your own packaging cost if some is reused.</li>
					<li>Product cost is counted only if you enter a product loss per return.</li>
					<li>It is an estimate for planning, not tax or accounting advice.</li>
				</ul>
			</Callout>

			<Heading title="Frequently asked questions" />
			<Accordion items={faq.map(([q, a]) => ({ q, a: <p>{a}</p> }))} />

			<div className="mt-10 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/pricing" variant="secondary" size="lg">See plans</Button><Button href="/use-cases/online-stores" variant="secondary" size="lg">Online stores</Button></div>
		</article>
	);
}
