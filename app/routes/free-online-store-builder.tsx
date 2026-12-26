import { Link } from "react-router";
import type { Route } from "./+types/free-online-store-builder";
import { site } from "../config/site";
import { plans, inr, GST_PERCENT } from "../config/plans";
import { Heading } from "../components/compare-ui";
import { Accordion, Button, Callout, Card, ComparisonTable } from "../components/ui";
import { JsonLd, breadcrumbLd, faqLd } from "../lib/seo";
import { CostEstimate } from "../components/cost-estimate";
import { FreeThemes } from "../components/free-themes";

const url = `https://${site.domain}/free-online-store-builder`;
const title = `Free Online Store Builder for India | ${site.name}`;
const description = "Start a free online store for ₹0: up to 25 orders a month and 50 products on a subdomain, with UPI, cards, COD and GST invoices. See what is free and when to upgrade.";
export const meta = (_: Route.MetaArgs) => [
	{ title },
	{ name: "description", content: description },
	{ tagName: "link", rel: "canonical", href: url },
	{ property: "og:title", content: title },
	{ property: "og:description", content: description },
	{ property: "og:url", content: url },
	{ property: "og:type", content: "website" },
];

const [free, starter] = plans;
const tones = ["purple", "orange", "gray", "sand"] as const;
const faq: [string, string][] = [
	["Is there really a free online store builder for India?", `Yes. ${site.name}'s Free plan costs ₹0 and covers up to ${free.orders} orders a month and 50 products, with one staff account, on an ${site.name} subdomain. Your payment gateway still charges its own fee on each payment.`],
	["Can I use my own domain on the free plan?", `No. Free stays on a ${site.name} subdomain. Your own domain starts on Starter (${inr(starter.monthly)} a month plus ${GST_PERCENT}% GST), which lets you connect 1 domain. We do not sell domains, so you bring your own.`],
	["Do you take a percentage of my sales?", "No. We charge per order through your plan, never a percentage of the order value. A ₹200 order and a ₹20,000 order cost the same. Customers pay straight into your own Razorpay or Cashfree account, which charges its own fee."],
	["What counts as an order on the free plan?", `Every paid order placed on your store in a calendar month. Cancelled and unpaid orders don't count. Free covers up to ${free.orders} of them a month.`],
	["What happens after 25 orders on the free plan?", "After 25 orders in a month the backend stops taking orders: your storefront still shows, but ordering is switched off until you upgrade. Upgrading to a paid plan switches it back on."],
	["Do GST invoices work on the free plan?", "Yes. GST invoices work on the Free plan, with HSN codes, the CGST, SGST and IGST split, and sequential numbering."],
	["Can I take cash on delivery on a free store?", "Cash on delivery is part of the store's checkout, with fees, order limits and pincode rules you set. The pricing page lists no plan restriction on it. Shipping is through Delhivery only."],
];

export default function FreeOnlineStoreBuilder() {
	return (
		<article className="mx-auto max-w-[880px] px-4 py-10 md:py-16">
			<JsonLd data={breadcrumbLd(site.domain, [["Home", "/"], ["Free online store builder", "/free-online-store-builder"]])} />
			<JsonLd data={faqLd(faq.map(([q, a]) => ({ q, a })))} />
			<p className="text-sm text-muted"><Link to="/" className="underline">Home</Link> / Free online store builder</p>
			<h1 className="mt-3 text-4xl font-medium tracking-tight md:text-5xl">Free online store builder for India: start your store for ₹0</h1>
			<p className="mt-4 max-w-2xl text-lg leading-relaxed md:text-xl">A free online store builder lets you open a store without paying a monthly fee. With {site.name} you can start for ₹0 with up to {free.orders} orders a month and 50 products, on a {site.name} subdomain. Checkout is built for India: UPI, cards and cash on delivery, with GST invoices.</p>
			<p className="mt-3 max-w-2xl text-muted">Prices exclude {GST_PERCENT}% GST. Checked 26 December 2026.</p>
			<div className="mt-6 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/pricing" variant="secondary" size="lg">See pricing</Button></div>

			<Heading title="What a free online store builder should give you" sub="Before you pick one, check these."/>
			<ul className="list-disc space-y-1 pl-5">
				<li>A real checkout that takes UPI, cards and cash on delivery, not only a catalogue.</li>
				<li>Clear limits on orders and products, so you know when you will pay.</li>
				<li>No percentage taken from each sale. Payment gateway fees are separate and unavoidable.</li>
				<li>A way to grow: your own domain and more orders without rebuilding the store.</li>
			</ul>
			<p className="mt-3">Our longer guide, <Link to="/blog/how-to-create-an-online-store-for-free" className="underline">how to create an online store for free</Link>, covers the steps in general. This page is about what the {site.name} Free plan gives you.</p>

			<Heading title="What's free on the Enterprised plan" />
			<ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
				{[
					["Up to 25 orders a month", "Every paid order in a calendar month counts. Cancelled and unpaid orders don't."],
					["Up to 50 products", "Enough to test an idea or a small range."],
					["1 staff account", "You run the store. More staff accounts come with paid plans."],
					["A subdomain", `Your store lives on a ${site.name} address.`],
					["A fully customizable checkout", "Listed on the Free plan, like every plan."],
					["Free themes", "Themes with product pages, a cart, Buy now and an Indian checkout. Each is a Cloudflare Worker you can edit."],
				].map(([t, d], i) => <li key={t}><Card tone={tones[i % 4]} className="h-full"><h3 className="font-medium">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></Card></li>)}
			</ul>

			<Heading title="What isn't free" />
			<ul className="list-disc space-y-1 pl-5">
				<li><strong>Your own domain.</strong> Starting on Starter, {inr(starter.monthly)} a month, you can connect one. You buy the domain elsewhere.</li>
				<li><strong>More than one staff account, and more than 50 products.</strong> Paid plans have unlimited products and staff.</li>
				<li><strong>The payment gateway's fee.</strong> Razorpay's standard domestic rate is 2% plus GST. It goes to the gateway, not to us.</li>
				<li><strong>Built-in commerce AI.</strong> It is listed from Starter up, not on Free.</li>
			</ul>

			<Heading title="UPI, COD and GST in your free store" />
			<p className="max-w-2xl">Customers pay straight into your own Razorpay or Cashfree account. {site.name} never holds or settles customer money. Checkout puts UPI first, then cards, netbanking and wallets, and you can offer cash on delivery with fees, order limits and pincode rules. Shipping is with Delhivery: pincode checks, shipments, labels and tracking. GST invoices carry HSN codes and the CGST, SGST and IGST split, and are numbered in sequence, with credit notes and monthly GSTR-1 figures. See <Link to="/features/payments" className="underline">payments</Link> and <Link to="/features/gst-cod-and-refunds" className="underline">GST, COD and refunds</Link>. For COD, read <Link to="/blog/cash-on-delivery-for-online-stores-india" className="underline">cash on delivery for online stores</Link> first.</p>

			<Heading title="Set up your free store" />
			<ol className="list-decimal space-y-2 pl-5">
				<li><a href={site.signupUrl} className="underline">Sign up</a> and open your store.</li>
				<li>Pick a theme from <Link to="/templates" className="underline">the templates</Link>.</li>
				<li>Add up to 50 products, with photos, prices and your shipping choices.</li>
				<li>Connect <Link to="/integrations/razorpay" className="underline">Razorpay</Link> or Cashfree. Your gateway will ask for documents such as PAN and bank details: see <Link to="/blog/razorpay-vs-cashfree-for-your-online-store" className="underline">Razorpay vs Cashfree</Link>.</li>
				<li>Place a test order yourself, then share your store's link.</li>
			</ol>

			<Heading title="Proof: a real store you can open" sub="A demo store with sample data." />
			<figure>
				<img src="/themes/enterprised-checkout.jpg" alt="Checkout page of the Enterprised theme: contact details, delivery address with pincode, city and state, and an order summary with a Pay button" width="1440" height="900" loading="lazy" className="aspect-[16/10] w-full rounded-lg object-cover object-top shadow-[0_0_0_1px_rgb(0_0_0/.08)]" />
				<figcaption className="mt-2 text-sm text-muted">The checkout of the Enterprised theme, with example data. <a href="https://enterprised-demo.stores.enterprised.app" className="underline">Open the demo store</a> or <a href="https://admin-demo.enterprised.app" className="underline">its admin</a>.</figcaption>
			</figure>
			<figure className="mt-6">
				<img src="/dashboards/store.jpg" alt="The demo store dashboard with products, orders, revenue and a setup checklist" width="1440" height="900" loading="lazy" className="aspect-[16/10] w-full rounded-lg object-cover object-top shadow-[0_0_0_1px_rgb(0_0_0/.08)]" />
				<figcaption className="mt-2 text-sm text-muted">The admin of a demo store, with sample data.</figcaption>
			</figure>

			<Heading title="When to upgrade" />
			<p className="max-w-2xl">Upgrade when you want your own domain, more than {free.orders} orders a month, more than 50 products or more staff. Plans are priced per order, never a percentage of your sales. Starter is {inr(starter.monthly)} a month for up to {starter.orders} orders, about {starter.perOrder} an order. Yearly billing gives two months free. Use the <Link to="/online-store-pricing-calculator" className="underline">pricing calculator</Link> for your own numbers, or read <Link to="/blog/how-much-does-an-online-store-cost-in-india" className="underline">how much an online store costs in India</Link>.</p>

			<Heading title="Free plans compared" sub="Shopify checked on 26 December 2026 at shopify.com/pricing; its India page may show a different offer." />
			<ComparisonTable head={["", `${site.name} Free`, "Shopify"]} rows={[
				["Free plan", `Yes: ${free.orders} orders a month, 50 products, subdomain`, "No permanent free plan. A short trial, then a paid plan"],
				["How you're charged", "Per order through your plan, not by order value", "A monthly plan, plus a fee on payments made through an outside provider (2%, 1% or 0.6% by plan, per our check)"],
			]} />
			<p className="mt-3 max-w-2xl"><strong>Choose Shopify if</strong> you rely on a large app store: {site.name} has none, and no custom-code apps. <strong>Choose {site.name} if</strong> you sell in India and want UPI, COD, GST invoices and Delhivery built in, and a ₹0 start. More in <Link to="/alternatives/ecommerce" className="underline">Shopify and other store builders</Link> and <Link to="/migrate-from-shopify" className="underline">moving from Shopify</Link>.</p>

			<Heading title="Free store templates to start from" sub="Every template is free to use." />
			<FreeThemes slugs={["halo", "noir", "enterprised", "bloom", "orbit", "linen"]} />

			<Heading title="What it will cost as you grow" sub="Move the slider to your orders a month." />
			<CostEstimate kind="shop" />

			<Heading title="Not included: honest limits" />
			<Callout variant="warning">
				<ul className="mt-1 list-disc space-y-1 pl-5">
					<li>Free is limited to {free.orders} orders a month, 50 products, one staff account and a subdomain. After {free.orders} orders the backend stops taking orders: the storefront still shows, but ordering is off until you upgrade.</li>
					<li>Shipping is Delhivery only. PayU, Stripe and PayPal are not available yet.</li>
					<li>No app store, and no custom-code apps.</li>
					<li>Email campaigns and your own sender domain are not switched on yet.</li>
					<li>There is no built-in prompt box: to build by describing, use your own AI agent.</li>
					<li>The 99.99% availability figure is a target, not a guarantee.</li>
				</ul>
			</Callout>

			<Heading title="Frequently asked questions" />
			<Accordion items={faq.map(([q, a]) => ({ q, a: <p>{a}</p> }))} />

			<div className="mt-10 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/pricing" variant="secondary" size="lg">See plans</Button><Button href="/use-cases/online-stores" variant="secondary" size="lg">Online stores</Button></div>
			<p className="mt-6 text-sm text-muted">Sources: {site.name} pricing page and plan settings, checked 26 December 2026; shopify.com/pricing, checked 26 December 2026.</p>
		</article>
	);
}
