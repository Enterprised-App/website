import { Link } from "react-router";
import type { Route } from "./+types/online-store-clothing";
import { site } from "../config/site";
import { plans, inr, GST_PERCENT } from "../config/plans";
import { Heading } from "../components/compare-ui";
import { Accordion, Button, Callout, Card } from "../components/ui";
import { JsonLd, breadcrumbLd, faqLd } from "../lib/seo";
import { CostEstimate } from "../components/cost-estimate";
import { FreeThemes } from "../components/free-themes";

const url = `https://${site.domain}/online-store/clothing`;
const title = `Clothing Store Website for India | ${site.name}`;
const description = "Start a clothing store website for ₹0: size options, UPI, COD, GST invoices and Delhivery shipping, with free Halo and Noir templates. See what is included.";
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
	["Can I make a clothing store website for free?", `Yes, to start. The Free plan costs ₹0 and covers up to ${free.orders} orders a month and 50 products on a ${site.name} subdomain. After ${free.orders} orders in a month, ordering switches off until you upgrade, though the storefront still shows.`],
	["Can customers pick a size?", "Yes in Halo: its demo product pages show a Size choice, such as S, M, L and XL on a tee, next to Add to cart and Buy now. We have not confirmed colour options in the demo, so check them in your own store before you plan a range around them."],
	["Can I offer cash on delivery on clothes?", "Yes. Cash on delivery is part of checkout, with an optional fee, order limits and pincode rules that you set. Read cash on delivery for online stores before you switch it on."],
	["How do returns and refunds work?", "You decide your own return and exchange rules and write them on the store's refunds page. When you refund a customer, you do it from the order through your payment gateway, Razorpay or Cashfree. We add no fee and never hold the money."],
	["Which couriers can I use?", "Delhivery only, with pincode checks, shipments, labels and tracking. Other couriers are not available yet."],
	["Which template should a clothing brand pick?", "Halo if you sell sizes and want a story, reviews and a blog. Noir if you lead with one hero product and big photos. Both are free."],
];

export default function OnlineStoreClothing() {
	return (
		<article className="mx-auto max-w-[880px] px-4 py-10 md:py-16">
			<JsonLd data={breadcrumbLd(site.domain, [["Home", "/"], ["Online stores", "/use-cases/online-stores"], ["Clothing store website", "/online-store/clothing"]])} />
			<JsonLd data={faqLd(faq.map(([q, a]) => ({ q, a })))} />
			<p className="text-sm text-muted"><Link to="/" className="underline">Home</Link> / <Link to="/use-cases/online-stores" className="underline">Online stores</Link> / Clothing store website</p>
			<h1 className="mt-3 text-4xl font-medium tracking-tight md:text-5xl">Clothing store website for India: sizes, COD and returns</h1>
			<p className="mt-4 max-w-2xl text-lg leading-relaxed md:text-xl">A clothing store website needs size choices, clear photos, cash on delivery, a returns page and shipping that reaches every pincode. With {site.name} you can start one for ₹0 with a free template, up to {free.orders} orders a month and 50 products, then pay a flat plan, never a cut of each sale.</p>
			<p className="mt-3 max-w-2xl text-muted">Prices exclude {GST_PERCENT}% GST. Checked 26 December 2026.</p>
			<div className="mt-6 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/templates/halo" variant="secondary" size="lg">See the Halo template</Button></div>

			<Heading title="What a clothing store website needs" sub="The same few things decide whether a buyer orders or leaves." />
			<ul className="list-disc space-y-1 pl-5">
				<li>A size choice on the product page, with a size guide, so fewer parcels come back.</li>
				<li>Photos that show the fit and fabric on a phone.</li>
				<li>Cash on delivery, because many buyers still want it, with rules so it does not eat your margin.</li>
				<li>A returns and exchange page written before the first order.</li>
				<li>A delivery check by pincode and tracking after dispatch.</li>
			</ul>
			<p className="mt-3 max-w-2xl">The rest of this page shows what each of these looks like in {site.name}. For the general steps, read <Link to="/blog/how-to-create-an-online-store-for-free" className="underline">how to create an online store for free</Link>, or the <Link to="/free-online-store-builder" className="underline">free online store builder</Link> page for what the Free plan covers.</p>

			<Heading title="Sizes and variants" sub="What we saw in the Halo and Noir demo stores on 26 December 2026." />
			<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
				<Card tone="purple"><h3 className="font-medium">Halo</h3><p className="mt-1 text-sm text-muted">A product page with a Size choice (the Essential Tee shows S, M, L and XL; the Rust Bomber Jacket shows M, L and XL), a quantity box, Add to cart, Buy now, and a pincode delivery check. Below that: fabric and fit, a size guide in inches, care notes, shipping and returns, and star reviews.</p></Card>
				<Card tone="orange"><h3 className="font-medium">Noir</h3><p className="mt-1 text-sm text-muted">Its demo product pages show a price, quantity, Add to cart, Buy now, a pincode check and reviews, but no size picker. If you sell in sizes, start from Halo.</p></Card>
			</div>
			<p className="mt-3 max-w-2xl">Halo's template lists "product options with their own prices". We did not see a colour choice in either demo, so this page does not promise one. If you sell the same shirt in several colours, check how it behaves in your own store first. If you are moving from Shopify, the importer turns variants into choices on one product when every variant has the same price, and into separate products when prices differ. See <a href="https://docs.enterprised.app/docs/migrate-from-shopify/run-the-importer" className="underline">the importer guide</a> or <Link to="/migrate-from-shopify" className="underline">moving from Shopify</Link>.</p>

			<Heading title="Product photos" />
			<p className="max-w-2xl">Each product page shows a photo of the item next to its price and size choice, and the home page of both templates leads with big imagery. Photos are yours to upload when you set up your products. The pictures in the demos are sample pictures. Show the back and the fabric as well as the front: the buyer cannot touch it.</p>
			<figure className="mt-4">
				<img src="/themes/halo-product.jpg" alt="Halo product page with size options, Add to cart and Buy now" width="1440" height="900" loading="lazy" className="aspect-[16/10] w-full rounded-lg object-cover object-top shadow-[0_0_0_1px_rgb(0_0_0/.08)]" />
				<figcaption className="mt-2 text-sm text-muted">A Halo product page in the demo store, with sample data. <a href="https://halo.enterprised.app" className="underline">Open the Halo demo</a>.</figcaption>
			</figure>

			<Heading title="COD and returns" />
			<p className="max-w-2xl">Cash on delivery is part of checkout. You can add a fee, set an order limit and block it for pincodes where it fails. That matters for clothes, where size returns are common. We cannot tell you what return policy to run, and this page is not legal advice. What the store gives you is a page for it: both templates ship a refunds and cancellation page you edit. Halo's demo copy, for example, covers size exchanges and refunds, and Noir's covers cancellation before dispatch and damaged parcels. That text is sample text for you to replace.</p>
			<p className="mt-3 max-w-2xl">When you refund a customer, you do it from the order through your payment gateway. {site.name} never holds customer money. Read <Link to="/features/gst-cod-and-refunds" className="underline">GST, COD and refunds</Link>, then <Link to="/blog/cash-on-delivery-for-online-stores-india" className="underline">cash on delivery for online stores</Link>, and our <Link to="/legal/refunds" className="underline">refund policy</Link> for the plan fee itself: a paid plan can be refunded within 3 days if no more than 5% of the compute is used.</p>

			<Heading title="Shipping" />
			<p className="max-w-2xl">Shipping is with Delhivery: pincode checks, shipments, labels and tracking. Both templates have a delivery check on product pages and a Track order page. You can charge delivery by state or make it free above a value. Delhivery is the only courier, so check it serves your main pincodes. See <Link to="/features/shipping" className="underline">shipping</Link>.</p>
			<p className="mt-3 max-w-2xl">GST invoices work on every plan, including Free: HSN codes, the CGST, SGST and IGST split, and numbered invoices with credit notes.</p>

			<Heading title="Free clothing store templates" sub="Both are free to use." />
			<FreeThemes slugs={["halo", "noir"]} />

			<Heading title="Cost" sub="Move the slider to your orders a month." />
			<p className="mb-4 max-w-2xl">Free is ₹0 for up to {free.orders} orders a month. Starter is {inr(starter.monthly)} a month for up to {starter.orders} orders, with your own domain and unlimited products. Your payment gateway still charges its own fee on each payment. See <Link to="/pricing" className="underline">pricing</Link> or <Link to="/blog/how-much-does-an-online-store-cost-in-india" className="underline">how much an online store costs in India</Link>.</p>
			<CostEstimate kind="shop" />

			<Heading title="Not included: honest limits" />
			<Callout variant="warning">
				<ul className="mt-1 list-disc space-y-1 pl-5">
					<li>Free: {free.orders} orders a month, 50 products, one staff account and a subdomain. After {free.orders} orders ordering is off until you upgrade.</li>
					<li>Colour options are not confirmed in the demos. Noir's demo has no size picker.</li>
					<li>Shipping is Delhivery only. PayU, Stripe and PayPal are not available yet.</li>
					<li>No app store and no custom-code apps. Email campaigns and your own sender domain are not switched on yet.</li>
					<li>Return rules are yours to set. {site.name} does not decide who pays for a return.</li>
				</ul>
			</Callout>

			<Heading title="Frequently asked questions" />
			<Accordion items={faq.map(([q, a]) => ({ q, a: <p>{a}</p> }))} />

			<div className="mt-10 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/templates/noir" variant="secondary" size="lg">See the Noir template</Button><Button href="/use-cases/online-stores" variant="secondary" size="lg">Online stores</Button></div>
			<p className="mt-6 text-sm text-muted">Sources: the Halo and Noir demo stores (halo.enterprised.app, noir.enterprised.app), the {site.name} pricing page and refund policy, all checked 26 December 2026.</p>
		</article>
	);
}
