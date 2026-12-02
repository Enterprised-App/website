import type { Route } from "./+types/home";
import { site } from "../config/site";
import { en } from "../../content/en";
import { Accordion, Button, Card, Chip, TextLink } from "../components/ui";
import { Calculator } from "../components/calculator";
import { PlanCards } from "../components/pricing";
import { Eyebrow, LearnRow, Marquee, NoFeeSection, MeetPanel, Rail, RibbonArt, RotatingWord, Section, SocialProof, StatTrio, ToolGrid } from "../components/bits";
import { ThemeCard } from "../components/themes";
import { JsonLd, faqLd } from "../lib/seo";
import { themes } from "../lib/themes";
import { track } from "../lib/analytics";

export const meta = (_: Route.MetaArgs) => [
	{ title: `${site.name} – Online store builder for India, 0% transaction fee` },
	{ name: "description", content: "Open a GST-ready online store on your own domain. Customers pay into your own Razorpay or Cashfree account. No platform fee on sales." },
];

const cta = (loc: string) => () => track("cta_click", { location: loc });

export default function Home() {
	const org = { "@context": "https://schema.org", "@graph": [{ "@type": "Organization", name: site.name, url: `https://${site.domain}` }, { "@type": "WebSite", name: site.name, url: `https://${site.domain}` }] };
	return (
		<>
			<JsonLd data={org} /><JsonLd data={faqLd(en.faq)} />
			<div className="ribbon-zone">
			<RibbonArt />
			<section className="wrap relative z-10 pb-6 pt-16 text-center md:pt-24">
				<h1 className="mx-auto max-w-3xl text-5xl font-medium md:text-6xl">Your store. Your <RotatingWord words={["Razorpay", "Cashfree", "PayU"]} />. Zero platform fee.</h1>
				<p className="mx-auto mt-5 max-w-xl text-lg text-muted">Open a GST-ready online store on your own domain. Customers pay straight into your own Razorpay or Cashfree account. We never take a cut.</p>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<span onClick={cta("hero")}><Button href={site.signupUrl} size="lg">Start free trial</Button></span>
					<Button href={site.bookingUrl} variant="secondary" size="lg">See a live demo store</Button>
				</div>
				<p className="mt-4 text-sm text-muted">14 days free, then ₹99 a month for 3 months.</p>
			</section>
			<div className="relative z-10 mx-auto max-w-[960px] px-4 pb-4"><Marquee items={en.worksWith} /></div>

			<MeetPanel name={site.name} line="Your counterpart for selling" text="Selling online means fees, apps and paperwork. Enterprised gives you a GST-ready store on your own domain, with payments going straight to your own Razorpay or Cashfree account." />
			</div>

			<div className="relative"><Rail />

			<Section eyebrow="Compare" title="See what the 2% fee costs you"><Calculator /></Section>

			<Section id="features" eyebrow="Built for India" title="Everything an Indian store needs" lead="GST, UPI, COD, shipping and backups are built in, so you are not hunting for apps.">
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[...en.features, ...en.dataCards, en.export].map(([t, d], i) => <Card key={t} tone={(["purple", "orange", "gray", "sand", "purple", "orange", "gray", "sand", "purple"] as const)[i % 9]}><h3 className="text-[20px] font-bold">{t}</h3><p className="mt-2 text-muted">{d}</p></Card>)}</div>
			<LearnRow links={[["GST and invoices", "/gst"], ["Backups and export", "/docs/data-and-backups/how-backups-work"], ["Connect Razorpay", "/docs/payments/connect-razorpay"], ["Cash on delivery", "/docs/payments/cash-on-delivery"], ["More", "/docs"]]} />
			</Section>

			<Section eyebrow="Three steps" title="How it works">
				<ol className="grid gap-4 md:grid-cols-3">{en.steps.map((s, i) => <li key={s}><Card><span className="tabular mb-3 flex size-9 items-center justify-center rounded-full bg-brand font-semibold text-white">{i + 1}</span><p className="mt-2 text-lg font-semibold">{s}</p></Card></li>)}</ol>
				<p className="mt-6 text-lg">Most of the work is the products. The rest is a few clicks.</p>
			</Section>

			<Section dark eyebrow="Switching" title="Leaving Shopify without losing anything">
				<ul className="grid gap-3 md:grid-cols-2">{en.shopifyPoints.map((p) => <li key={p} className="flex gap-2"><span aria-hidden>✓</span>{p}</li>)}</ul>
				<p className="mt-4 text-sm opacity-80">Designed to import up to 5,000 products in about 30 minutes (target).</p>
				<div className="mt-6 flex flex-wrap gap-3"><Button href="/migrate-from-shopify" variant="light">How migration works</Button><Button href={site.bookingUrl} variant="ghost">Book a free migration call</Button></div>
			</Section>

			<Section eyebrow="Themes" title="Start from a theme that already sells">
				<ul className="flex snap-x gap-4 overflow-x-auto pb-4">{themes.map((t) => <li key={t.slug} className="snap-start"><ThemeCard t={t} /></li>)}</ul>
				<div className="mt-4"><Button href="/themes">Browse all themes</Button></div>
			</Section>

			<NoFeeSection points={en.noFee} />

			<Section eyebrow="Pricing" title="Simple pricing. No fee on your sales.">
				<PlanCards ids={["free", "starter", "growth", "scale"]} yearly={false} compact />
				<p className="mt-4"><TextLink href="/pricing">See the full comparison</TextLink> <span className="ml-3 text-sm text-muted">+ 18% GST</span></p>
			</Section>

			<SocialProof />

			<Section eyebrow="Integrations" title="Works with the tools you already use" lead="Connect your own accounts. We say works with: these are not partnerships.">
				<ToolGrid tools={en.worksWith} />
				<LearnRow links={[["Connect Razorpay", "/docs/payments/connect-razorpay"], ["Connect Cashfree", "/docs/payments/connect-cashfree"], ["Shiprocket", "/docs/orders-and-shipping/shiprocket"], ["More", "/docs"]]} />
			</Section>

			<Section eyebrow="Facts" title="What you get, in numbers" lead="Facts about the plans, not customer claims.">
				<StatTrio items={[
					{ big: "Unlimited", text: "products and staff accounts on every paid plan.", href: "/pricing", cta: "See pricing" },
					{ big: "2 months", text: "free when you pay yearly.", href: "/pricing", cta: "Compare plans" },
					{ big: "~30 min", text: "target time to import up to 5,000 products from Shopify.", href: "/migrate-from-shopify", cta: "How migration works" },
				]} />
			</Section>

			<Section eyebrow="FAQ" title="Questions">
				<div className="prose-w" onClick={(e) => { const q = (e.target as HTMLElement).closest("summary")?.textContent; if (q) track("faq_open", { id: en.faq.findIndex((f) => q.startsWith(f.q)) }); }}>
					<Accordion name="faq" items={en.faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
				</div>
			</Section>

			</div>
		</>
	);
}
