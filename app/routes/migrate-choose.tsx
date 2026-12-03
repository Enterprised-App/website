import type { Route } from "./+types/migrate-choose";
import { site } from "../config/site";
import { Eyebrow } from "../components/bits";
import { Heading } from "../components/compare-ui";
import { Accordion, Button, Card, TextLink } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";

export const meta = (_: Route.MetaArgs) => [
	{ title: `How to migrate your online store to ${site.name}` },
	{ name: "description", content: "Step-by-step guide to moving your online store to Enterprised from Shopify or another platform, or opening a new store from Instagram or WhatsApp." },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/migrate` },
];

const shopifySteps: [string, string][] = [
	["Make a list of what matters", "Note your top products, collections and pages by traffic in Google Search Console, so you can check them after the move."],
	["Create your Enterprised store", "Start on the Free plan. You can preview everything before you pay or change your domain."],
	["Connect payments", "Connect your own Razorpay or Cashfree account and send a ₹1 test payment."],
	["Run the importer", "Products, variants, collections, customers and past orders come across from Shopify."],
	["Check the redirect report", "Every old product, collection and page URL should redirect (301) to its new page."],
	["Rebuild your look", "Shopify themes cannot be imported. Pick a theme and recreate your brand, or ask for the ₹4,999 assisted migration with a theme rebuild."],
	["Set up GST and shipping", "Add your GSTIN, HSN codes and rates, invoice numbering, COD rules and Shiprocket or Delhivery."],
	["Preview and test", "Place test orders on the preview link, including COD and UPI, and check invoices."],
	["Switch your domain", "Point your domain at Enterprised when ready, outside a sale period, and submit the new sitemap in Search Console."],
	["Watch the first four weeks", "Check Search Console for 404s and add redirects for anything missed."],
];

const newSteps: [string, string][] = [
	["Create your store", "Sign up free. The Free plan has unlimited products on a subdomain."],
	["Add products", "Add photos, prices, variants, and an HSN code and GST rate for each product."],
	["Connect payments", "Connect your own Razorpay or Cashfree account. Money goes straight to you."],
	["Set up delivery", "Add Shiprocket or Delhivery, pincode rules and, if you want, cash on delivery with a fee and order limit."],
	["Pick a theme", "Choose a theme for your category and edit sections without code."],
	["Go live", "Share your store link on Instagram and WhatsApp. Move to a paid plan to connect your own domain."],
];

const faq = [
	{ q: "How long does a Shopify migration take?", a: "The importer is designed to bring in up to 5,000 products in about 30 minutes. This is a target. Theme and settings work takes longer." },
	{ q: "Will I lose my Google ranking?", a: "Redirects protect most of it, but no one can promise rankings. Follow the checklist and watch Search Console after the switch." },
	{ q: "Can I move from WooCommerce, Wix or another platform?", a: "We only have a one-click importer for Shopify today. For other platforms, book a free migration call and we will plan the move with you." },
	{ q: "Does my store go offline during the move?", a: "No. You build and test on a preview link and switch the domain only when ready." },
	{ q: "Do I need to pay to try it?", a: "No. Start on the Free plan. Paid plans add your own domain." },
];

function Steps({ steps }: { steps: [string, string][] }) {
	return (
		<ol className="space-y-4">
			{steps.map(([t, d], i) => (
				<li key={t} className="flex gap-4">
					<span className="tabular flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">{i + 1}</span>
					<div><h3 className="font-semibold">{t}</h3><p className="text-muted">{d}</p></div>
				</li>
			))}
		</ol>
	);
}

export default function MigrateChoose() {
	const ld = { "@context": "https://schema.org", "@type": "HowTo", name: `How to migrate your online store to ${site.name}`, step: shopifySteps.map(([t, d], i) => ({ "@type": "HowToStep", position: i + 1, name: t, text: d })) };
	return (
		<article className="mx-auto max-w-[760px] px-4 py-10 md:py-16">
			<JsonLd data={ld} /><JsonLd data={faqLd(faq)} />
			<Eyebrow>Migrate</Eyebrow>
			<h1 className="text-3xl font-semibold tracking-tight md:text-4xl">How to migrate your online store to {site.name}</h1>
			<p className="mt-4 text-lg text-muted">Whether you are leaving Shopify, moving from another platform or opening your first store from Instagram or WhatsApp, here is how to get your store running on {site.name}.</p>

			<div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
				<Card tone="purple" className="flex flex-col gap-2"><h2 className="font-semibold">From Shopify</h2><p className="text-sm text-muted">One-click importer with redirects.</p><a href="#from-shopify" className="mt-auto text-sm font-semibold underline">See the steps</a></Card>
				<Card tone="sand" className="flex flex-col gap-2"><h2 className="font-semibold">From another platform</h2><p className="text-sm text-muted">We plan the move with you.</p><a href="#other-platforms" className="mt-auto text-sm font-semibold underline">See how</a></Card>
				<Card tone="orange" className="flex flex-col gap-2"><h2 className="font-semibold">Starting fresh</h2><p className="text-sm text-muted">From Instagram or WhatsApp to a real store.</p><a href="#new-store" className="mt-auto text-sm font-semibold underline">Open a store</a></Card>
			</div>

			<section id="from-shopify" className="scroll-mt-24">
				<Heading title="Migrate from Shopify to Enterprised" sub="Ten steps. Most of the work is your theme and settings." />
				<Steps steps={shopifySteps} />
				<p className="mt-4"><TextLink href="/migrate-from-shopify">What moves and what you rebuild</TextLink></p>
			</section>

			<section id="other-platforms" className="scroll-mt-24">
				<Heading title="Migrate from WooCommerce, Wix or another platform" />
				<p>We only have a one-click importer for Shopify today. For other platforms, book a free migration call. We look at your catalogue, customers, orders and URLs, and plan the move, including redirects for your old links.</p>
				<div className="mt-4"><Button href={site.bookingUrl} variant="secondary">Book a free migration call</Button></div>
			</section>

			<section id="new-store" className="scroll-mt-24">
				<Heading title="Open a new online store" sub="Selling on Instagram or WhatsApp today? Six steps to a real store." />
				<Steps steps={newSteps} />
			</section>

			<Heading title="Questions" />
			<Accordion items={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />

			<div className="mt-10 flex flex-wrap gap-3">
				<Button href={site.signupUrl} size="lg">Start free</Button>
				<Button href="/compare" variant="secondary" size="lg">Compare with Shopify</Button>
			</div>
			<p className="mt-6 text-sm text-muted">Related: <TextLink href="/blog/how-to-move-from-shopify-without-losing-seo">Move from Shopify without losing search traffic</TextLink></p>
		</article>
	);
}
