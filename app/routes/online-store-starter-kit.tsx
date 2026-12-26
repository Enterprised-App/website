import { Link } from "react-router";
import type { Route } from "./+types/online-store-starter-kit";
import { site } from "../config/site";
import { plans, GST_PERCENT } from "../config/plans";
import { Heading } from "../components/compare-ui";
import { Accordion, Button, Callout } from "../components/ui";
import { JsonLd, breadcrumbLd, faqLd } from "../lib/seo";

const url = `https://${site.domain}/in/online-store-starter-kit`;
const title = `Start an Online Store in India: Starter Kit | ${site.name}`;
const description = "How to start an online store in India, in order: registration and GST, payment gateway approval, products, shipping and COD, policies and launch. With a printable checklist.";
export const meta = (_: Route.MetaArgs) => [
	{ title },
	{ name: "description", content: description },
	{ tagName: "link", rel: "canonical", href: url },
	{ property: "og:title", content: title },
	{ property: "og:description", content: description },
	{ property: "og:url", content: url },
	{ property: "og:type", content: "website" },
];

const free = plans[0];
const b = (s: string) => `/blog/${s}`;
// Every step restates what the linked guide says, then points to it. Do not add new legal or tax claims here.
const steps: { id: string; title: string; intro: string; links: [string, string][]; check: string[] }[] = [
	{ id: "registration-gst", title: "1. Registration and GST", intro: "You are either registered, unregistered or on the composition scheme, and your turnover, what you sell and where you sell decide which applies. Our GST guide explains each step, and your CA, CPA or CFA should confirm your own case.",
		links: [["How to charge GST on an online store in India", b("how-to-charge-gst-on-an-online-store-in-india")], ["GST invoices for online stores", "/in/gst"], ["What a GSTIN is", "/learn/gstin"], ["The composition scheme", "/learn/composition-scheme"], ["Set up GST in the store admin", "https://docs.enterprised.app/docs/gst-and-invoices/set-up-gst"]],
		check: ["Find out your GST registration type with your CA, CPA or CFA", "Note the HSN code and GST rate for each product"] },
	{ id: "payment-gateway", title: "2. Payment gateway approval", intro: "Indian payment gateways verify every business before they let it accept money. Keep your PAN, bank and application names identical, upload clear documents and finish your website first. Pick the guide that matches how you trade.",
		links: [["10 tips that work with any gateway", b("how-to-get-approved-by-payment-gateways-in-india")], ["As an individual", b("how-to-get-approved-by-payment-gateways-as-an-individual-in-india")], ["As a private limited company", b("how-to-get-approved-by-payment-gateways-as-a-private-limited-company-in-india")], ["As an LLP", b("how-to-get-approved-by-payment-gateways-as-an-llp-in-india")], ["Razorpay approval", b("how-to-get-razorpay-account-approved-in-india")], ["Cashfree verification", b("how-to-get-verified-on-cashfree-in-india")], ["Razorpay vs Cashfree", b("razorpay-vs-cashfree-for-your-online-store")]],
		check: ["Gather PAN, bank and business documents for your business type", "Make the names on PAN, bank and application match exactly", "Apply to Razorpay or Cashfree with a finished website"] },
	{ id: "products", title: "3. Products", intro: `Add your products with photos, prices, an HSN code and a GST rate. The Free plan takes up to 50 products. Write titles and meta descriptions in the words buyers search with.`,
		links: [["How to write product titles and meta descriptions", b("how-to-write-product-titles-and-meta-descriptions")], ["Product schema markup for online stores", b("product-schema-markup-for-online-stores")], ["Pick a theme", "/templates"]],
		check: ["Choose a theme", "Add products with photos, prices, HSN code and GST rate", "Write a clear title and meta description for each product"] },
	{ id: "shipping-cod", title: "4. Shipping and COD", intro: "Shipping on Enterprised is with Delhivery only, using your own Delhivery account. Cash on delivery can carry a fee, an order limit and pincode rules; read what it costs and the risks before you switch it on.",
		links: [["Cash on delivery for online stores in India", b("cash-on-delivery-for-online-stores-india")], ["Shipping with Delhivery", "/features/shipping"], ["GST, COD and refunds", "/features/gst-cod-and-refunds"], ["Pincode serviceability", "/learn/pincode-serviceability"], ["RTO (return to origin)", "/learn/rto"]],
		check: ["Connect your own Delhivery account", "Decide your COD fee, order limit and pincode rules", "Set delivery charges"] },
	{ id: "policies", title: "5. Policies", intro: "Gateways review your website, so it should show prices, delivery times, contact details, a refund policy, a privacy policy and terms before you apply. We have no policy templates, so write these yourself or with an adviser.",
		links: [["What gateways check on your website", b("how-to-get-approved-by-payment-gateways-in-india")], ["Razorpay: what your website must show", b("how-to-get-razorpay-account-approved-in-india")]],
		check: ["Publish a refund policy, privacy policy and terms", "Show delivery times and contact details on your store"] },
	{ id: "launch", title: "6. Launch", intro: "Before you announce the store, send a ₹1 test payment from Integrations, then place a test order yourself. Add a sitemap and, if you want your products in Google Shopping, a product feed.",
		links: [["Payments", "/features/payments"], ["Add a sitemap and submit it to Google", b("how-to-add-a-sitemap-to-your-online-store")], ["List products on Google Shopping for free", b("how-to-list-products-on-google-shopping-for-free-in-india")], ["Built-in SEO", "/features/seo"]],
		check: ["Send a ₹1 test payment and place a test order", "Submit your sitemap in Google Search Console", "Share your store's link"] },
	{ id: "first-orders", title: "7. Your first ten orders", intro: `Once orders arrive, watch your COD returns and use coupons to test regions. On the Free plan, after ${free.orders} orders in a month the backend stops taking orders until you upgrade, so plan for that.`,
		links: [["Coupons by pincode, city or state", b("how-to-run-coupons-by-pincode-or-state")], ["Get your store recommended by ChatGPT", b("how-to-get-your-online-store-recommended-by-chatgpt")], ["Coupons and referrals", "/features/coupons-and-referrals"], ["What an online store costs in India", b("how-much-does-an-online-store-cost-in-india")]],
		check: ["Track your COD returns", "Try one location-based coupon", `Upgrade before you pass ${free.orders} orders a month, if you are on Free`] },
];

const faq: [string, string][] = [
	["How do I start an online store in India?", "Sort out your registration and GST, get a payment gateway approved, add products, set up shipping and cash on delivery, publish your policies, test a payment and launch. This page lists each step with the guide to read."],
	["Do I need GST to start an online store?", "It depends on your registration type, which turns on your turnover, what you sell and where you sell. Read our GST guide, and ask your CA, CPA or CFA about your own case."],
	["Can I start an online store without a company?", "Our guide to gateway approval as an individual says you do not need a company to accept online payments. It lists the documents an individual needs."],
	["How much does it cost to start?", `The Free plan costs ₹0 for up to ${free.orders} orders a month and 50 products, on a ${site.name} subdomain. Your payment gateway charges its own fee. Paid plans are on the pricing page, before ${GST_PERCENT}% GST.`],
	["Which payment gateways and couriers can I use?", "Razorpay and Cashfree for payments, and Delhivery for shipping. Other gateways and couriers are not available yet."],
];

export default function OnlineStoreStarterKit() {
	return (
		<article className="mx-auto max-w-[880px] px-4 py-10 md:py-16">
			{/* Printing keeps only the checklist: the site header and footer go too. */}
			<style>{"@media print{header,footer,nav{display:none!important}}"}</style>
			<JsonLd data={breadcrumbLd(site.domain, [["Home", "/"], ["India", "/in"], ["Online store starter kit", "/in/online-store-starter-kit"]])} />
			<JsonLd data={faqLd(faq.map(([q, a]) => ({ q, a })))} />
			<div className="print:hidden">
				<p className="text-sm text-muted"><Link to="/" className="underline">Home</Link> / <Link to="/in" className="underline">India</Link> / Online store starter kit</p>
				<h1 className="mt-3 text-4xl font-medium tracking-tight md:text-5xl">How to start an online store in India: a starter kit and checklist</h1>
				<p className="mt-4 max-w-2xl text-lg leading-relaxed md:text-xl">To start an online store in India, do seven things in order: registration and GST, payment gateway approval, products, shipping and COD, policies, launch, and your first orders. This starter kit puts our existing guides in that order, with a printable checklist at the end.</p>
				<p className="mt-3 max-w-2xl text-muted">The guides are general information, not legal or tax advice. Checked 26 December 2026.</p>
				<div className="mt-6 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><a href="#checklist" className="btn btn-lg btn-paper">Jump to the checklist</a></div>

				<Heading title="Your online store starter kit, step by step" sub="Read each step's guides, then tick it off in the checklist." />
				<ol className="space-y-8">
					{steps.map((s) => (
						<li key={s.id} id={s.id}>
							<h3 className="text-xl font-medium">{s.title}</h3>
							<p className="mt-2 max-w-2xl">{s.intro}</p>
							<ul className="mt-3 list-disc space-y-1 pl-5">
								{s.links.map(([label, to]) => <li key={to + label}>{/^https?:/.test(to) ? <a href={to} className="underline">{label}</a> : <Link to={to} className="underline">{label}</Link>}</li>)}
							</ul>
						</li>
					))}
				</ol>

				<Heading title="What it costs to start" />
				<p className="max-w-2xl">Starting is free: the Free plan covers up to {free.orders} orders a month and 50 products on a {site.name} subdomain, with UPI, cards, COD and GST invoices. Customers pay straight into your own Razorpay or Cashfree account, and {site.name} never holds your customers' money. See <Link to="/free-online-store-builder" className="underline">the free online store builder</Link>, <Link to="/pricing" className="underline">pricing</Link> and the <Link to="/use-cases/online-stores" className="underline">online stores</Link> page.</p>

				<Heading title="Not included: honest limits" />
				<Callout variant="warning">
					<ul className="mt-1 list-disc space-y-1 pl-5">
						<li>This page links to guides. It does not file your GST, register your business or get your gateway approved for you.</li>
						<li>Free is limited to {free.orders} orders a month, 50 products, one staff account and a subdomain. After {free.orders} orders the backend stops taking orders until you upgrade.</li>
						<li>Payments are Razorpay and Cashfree, and shipping is Delhivery only.</li>
						<li>No policy templates, and no app store or custom-code apps.</li>
					</ul>
				</Callout>
			</div>

			<section id="checklist" className="scroll-mt-24">
				<div className="mb-5 mt-14 flex flex-wrap items-center justify-between gap-3 print:mt-0">
					<h2 className="text-2xl font-semibold tracking-tight">Online store checklist for India</h2>
					<button type="button" onClick={() => window.print()} className="btn btn-paper print:hidden">Print this checklist</button>
				</div>
				<div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 print:block print:columns-2">
					{steps.map((s) => (
						<div key={s.id} className="break-inside-avoid">
							<h3 className="font-medium">{s.title}</h3>
							<ul className="mt-1 space-y-1">
								{s.check.map((c) => <li key={c}><label className="flex items-start gap-2"><input type="checkbox" className="mt-1 size-4 shrink-0" /><span>{c}</span></label></li>)}
							</ul>
						</div>
					))}
				</div>
				<p className="mt-4 hidden text-sm print:block">{site.name} starter kit: {url.replace("https://", "")}</p>
			</section>

			<div className="print:hidden">
				<Heading title="Frequently asked questions" />
				<Accordion items={faq.map(([q, a]) => ({ q, a: <p>{a}</p> }))} />
				<div className="mt-10 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/pricing" variant="secondary" size="lg">See plans</Button><Button href="/in" variant="secondary" size="lg">More for India</Button></div>
				<p className="mt-6 text-sm text-muted">Sources: the guides linked above, and {site.name} plan settings, checked 26 December 2026. Questions? <a href={`mailto:${site.supportEmail}`} className="underline">{site.supportEmail}</a>.</p>
			</div>
		</article>
	);
}
