import type { Route } from "./+types/home";
import { site } from "../config/site";
import { en } from "../../content/en";
import { facts } from "../../content/facts";
import { Accordion, Button, Card, Chip, TextLink } from "../components/ui";
import { Calculator } from "../components/calculator";
import { HeroBoard } from "../components/hero-board";
import { Eyebrow, LearnRow, LogoStrip, NoFeeSection, MeetPanel, SquadSection, Rail, RibbonArt, Section, SocialProof, StatTrio, ToolGrid } from "../components/bits";
import { JsonLd, faqLd } from "../lib/seo";
import { track } from "../lib/analytics";
import { useMoney } from "../lib/currency";

export const meta = (_: Route.MetaArgs) => [
	{ title: `${site.name} | Agentic commerce and B2B platform: online stores and lead websites` },
	{ name: "description", content: "An agentic commerce and B2B platform: open a GST-ready online store, or a B2B leads website with city and service pages, on your own domain. Customers pay your own Razorpay or Cashfree account. No fee on sales." },
];

const cta = (loc: string) => () => track("cta_click", { location: loc });

export default function Home() {
	const money = useMoney();
	const org = { "@context": "https://schema.org", "@graph": [{ "@type": "Organization", name: site.name, legalName: site.legalName, url: `https://${site.domain}`, logo: `https://${site.domain}/logo.svg`, description: facts.oneLine, areaServed: "IN" }, { "@type": "WebSite", name: site.name, url: `https://${site.domain}` }] };
	return (
		<>
			<JsonLd data={org} /><JsonLd data={faqLd(en.faq)} />
			<div className="ribbon-zone">
			<RibbonArt />
			<div className="relative z-10 mx-auto max-w-[calc(760px+8*var(--sw)+48px)] px-[calc(4*var(--sw)+24px)] pt-10 md:pt-16">
				<HeroBoard className="block w-full" />
			</div>
			<section className="wrap relative z-10 pb-6 pt-8 text-center md:pt-12">
				<Eyebrow>Agentic Commerce &amp; B2B Platform</Eyebrow>
				<h1 className="mx-auto max-w-3xl text-4xl font-medium sm:text-5xl md:text-6xl">Your store. Your payments. Priced per order.</h1>
				<p className="mx-auto mt-5 max-w-xl text-lg text-muted">Open a GST-ready online store on your own domain. Customers pay straight into your own Razorpay or Cashfree account. We charge per order, never a percentage of what you sell.</p>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<span onClick={cta("hero")}><Button href={site.signupUrl} size="lg">Start free trial</Button></span>
					<Button href={site.demoUrl} variant="secondary" size="lg">See the live demo</Button>
				</div>
				<p className="mt-4 text-sm text-muted">14 days free, then {money(99)} a month for 3 months.</p>
			</section>
			<div className="relative z-10 mx-auto max-w-[960px] px-4 pb-6 pt-2">
				<p className="mb-4 text-center text-sm text-muted">Works with</p>
				<LogoStrip items={[{ name: "Razorpay", src: "/logos/razorpay.svg" }, { name: "Cashfree", src: "/logos/cashfree.svg" }, { name: "PayU", src: "/logos/payu.svg" }, { name: "Tally", src: "/logos/tally.svg" }]} />
			</div>

			<MeetPanel name={site.name} line="Your counterpart for selling" text="Selling online means fees, apps and paperwork. Enterprised gives you a GST-ready store on your own domain, with payments going straight to your own Razorpay or Cashfree account." />
			</div>

			<div className="relative"><Rail />

			<Section eyebrow="Compare" title={`${site.name} saves you more money`} lead={`Use the calculator to see why starting your online store on ${site.name} costs less than an ecommerce platform that takes a percentage of every sale. Set your average order and orders a month.`}><Calculator /></Section>

			<Section id="features" eyebrow="Built for India" title="Everything an Indian store needs" lead="GST, UPI, COD, shipping and backups are built in, so you are not hunting for apps.">
				<div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">{[...en.features, ...en.dataCards, en.export].map(([t, d], i) => <Card key={t} tone={(["purple", "orange", "gray", "sand", "purple", "orange", "gray", "sand", "purple"] as const)[i % 9]}><h3 className="text-[20px] font-bold">{t}</h3><p className="mt-2 text-muted">{d}</p></Card>)}</div>
			<LearnRow links={[["GST and invoices", "/gst"], ["Backups and export", "https://docs.enterprised.app/docs/data-and-backups/how-backups-work"], ["Connect Razorpay", "https://docs.enterprised.app/docs/payments/connect-razorpay"], ["Cash on delivery", "https://docs.enterprised.app/docs/payments/cash-on-delivery"], ["More", "https://docs.enterprised.app/docs"]]} />
			</Section>

			<Section eyebrow="Three steps" title="How it works">
				<ol className="grid gap-4 md:grid-cols-3">{en.steps.map((s, i) => <li key={s}><Card><span className="tabular mb-3 flex size-9 items-center justify-center rounded-full bg-brand font-semibold text-white">{i + 1}</span><p className="mt-2 text-lg font-semibold">{s}</p></Card></li>)}</ol>
				<p className="mt-6 text-lg">Most of the work is the products. The rest is a few clicks.</p>
			</Section>

			<Section id="claude" eyebrow="Claude and Codex" title="Run your store with AI" lead="Ask Claude or Codex about your store, or have it change your theme and products. From your admin, or from the tools you already use.">
				<div className="grid gap-4 md:grid-cols-2">
					<Card tone="sand" className="flex flex-col items-start gap-2">
						<span className="mb-2 flex gap-2"><img src="/claude.svg" alt="" width="32" height="32" /><img src="/codex.svg" alt="" width="32" height="32" /></span>
						<h3 className="text-[20px] font-medium">Claude and Codex in your admin</h3>
						<p className="text-muted">Every store has an Assistant page. Connect Claude or Codex with your own key, ask questions in Ask mode, or let Build mode edit your store. Replies stream in as they are written.</p>
						<div className="mt-auto pt-4"><Button href="https://docs.enterprised.app/docs/developers/claude-in-your-admin">How it works</Button></div>
					</Card>
					<Card tone="gray" className="flex min-w-0 flex-col items-start gap-2">
						<h3 className="text-[20px] font-medium">MCP server</h3>
						<p className="text-muted">One command connects Claude Code, Cursor or any MCP client to all your stores. Your agent reads the code, makes the change and publishes it.</p>
						<pre className="mt-2 w-full overflow-x-auto rounded-2xl bg-[#27272a] p-4 text-[12px] leading-relaxed text-white"><code>{`claude mcp add --transport http enterprised \\
  https://app.enterprised.app/mcp \\
  --header "Authorization: Bearer ent_…"`}</code></pre>
						<div className="mt-auto pt-4"><Button href="https://docs.enterprised.app/docs/developers/mcp-server">Set up MCP</Button></div>
					</Card>
				</div>
			</Section>

			<SquadSection />

			<NoFeeSection points={en.noFee} />

			<SocialProof />

			<Section eyebrow="Explore" title="Find your way around">
				<div className="grid grid-cols-2 gap-3 sm:gap-4">
					{[
						["Integrations", "Works with Razorpay, Cashfree, Delhivery, Claude and Google Shopping, with PayU, Stripe, PayPal and more on the way.", "View all integrations", "/integrations", "purple"],
						["Themes", "Free and paid themes, mobile-first and built for Indian checkout.", "View all themes", "/themes", "orange"],
						["Moving to Enterprised?", "Bring your products, customers and orders. Old links redirect so search traffic stays. Ask us anything on Discord.", "Join our Discord community", site.discordUrl, "sand"],
						["How to migrate", "Tell us where you are coming from and we will show you the steps.", "How to migrate", "/migrate", "gray"],
					].map(([t, d, cta, href, tone]) => (
						<Card key={t} tone={tone as "gray"} className="flex flex-col items-start gap-2">
							<h3 className="text-[20px] font-medium">{t}</h3>
							<p className="text-muted">{d}</p>
							<div className="mt-auto pt-4"><Button href={href}>{cta}</Button></div>
						</Card>
					))}
				</div>
			</Section>

			<Section eyebrow="Facts" title="What you get, in numbers" lead="Facts about the plans, not customer claims.">
				<StatTrio items={[
					{ big: "Unlimited", text: "products and staff accounts on every paid plan.", href: "/pricing", cta: "See pricing" },
					{ big: "Free", text: "plan to start with: unlimited products on a subdomain.", href: "/pricing", cta: "Compare plans" },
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
