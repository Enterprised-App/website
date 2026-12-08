import type { Route } from "./+types/home";
import { site } from "../config/site";
import { facts } from "../../content/facts";
import { Button, Card } from "../components/ui";
import { HeroBoard } from "../components/hero-board";
import { LogoStrip, MeetPanel, Rail, RibbonArt, Section } from "../components/bits";
import { JsonLd } from "../lib/seo";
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
			<JsonLd data={org} />
			<div className="ribbon-zone">
			<RibbonArt />
			<div className="relative z-10 mx-auto max-w-[calc(760px+8*var(--sw)+48px)] px-[calc(4*var(--sw)+24px)] pt-10 md:pt-16">
				<HeroBoard className="block w-full" />
			</div>
			<section className="wrap relative z-10 pb-6 pt-8 text-center md:pt-12">
				<h1 className="mx-auto max-w-3xl text-4xl font-medium sm:text-5xl md:text-6xl">Agentic Commerce Platform for B2B</h1>
				<p className="mx-auto mt-5 max-w-xl text-lg text-muted">Run your business from one admin that you, Claude, Codex and your own agents can all use. Open an online store or a B2B lead website on your own domain, and get paid straight into your own Razorpay or Cashfree account.</p>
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

			<Section eyebrow="One platform" title="An admin for your business, online" lead="Pick what you run. Both come with an admin that you, Claude, Codex and your own agents can use.">
				<div className="grid gap-4 md:grid-cols-2">
					<Card tone="purple" className="flex flex-col items-start gap-2">
						<h3 className="text-[20px] font-medium">Online store</h3>
						<p className="text-muted">A GST-ready store on your own domain. Customers pay straight into your own Razorpay or Cashfree account, and we charge per order, never a percentage of what you sell.</p>
						<div className="mt-auto flex flex-wrap gap-3 pt-4"><Button href={site.signupUrl}>Open a store</Button><Button href="/online-store-pricing-calculator" variant="secondary">Pricing calculator</Button></div>
					</Card>
					<Card tone="orange" className="flex flex-col items-start gap-2">
						<h3 className="text-[20px] font-medium">Lead website for B2B</h3>
						<p className="text-muted">A website with a page for every service and city you cover, and an enquiry inbox in your admin. For businesses that sell by quote, not by cart.</p>
						<div className="mt-auto flex flex-wrap gap-3 pt-4"><Button href={site.signupUrl}>Open a lead website</Button><Button href="/themes" variant="secondary">See themes</Button></div>
					</Card>
				</div>
			</Section>

			<Section id="claude" eyebrow="Claude and Codex" title="An admin your agents can run" lead="Ask Claude or Codex about your business, or have it change your site and content. From your admin, or from the tools you already use.">
				<div className="grid gap-4 md:grid-cols-2">
					<Card tone="sand" className="flex flex-col items-start gap-2">
						<span className="mb-2 flex gap-2"><img src="/claude.svg" alt="" width="32" height="32" /><img src="/codex.svg" alt="" width="32" height="32" /></span>
						<h3 className="text-[20px] font-medium">Claude and Codex in your admin</h3>
						<p className="text-muted">Every site has an Assistant page. Connect Claude or Codex with your own key, ask questions in Ask mode, or let Build mode edit your site. Replies stream in as they are written.</p>
						<div className="mt-auto pt-4"><Button href="https://docs.enterprised.app/docs/developers/claude-in-your-admin">How it works</Button></div>
					</Card>
					<Card tone="gray" className="flex min-w-0 flex-col items-start gap-2">
						<h3 className="text-[20px] font-medium">MCP server</h3>
						<p className="text-muted">One command connects Claude Code, Cursor or any MCP client to all your sites. Your agent reads the code, makes the change and publishes it.</p>
						<pre className="mt-2 w-full overflow-x-auto rounded-2xl bg-[#27272a] p-4 text-[12px] leading-relaxed text-white"><code>{`claude mcp add --transport http enterprised \\
  https://app.enterprised.app/mcp \\
  --header "Authorization: Bearer ent_…"`}</code></pre>
						<div className="mt-auto pt-4"><Button href="https://docs.enterprised.app/docs/developers/mcp-server">Set up MCP</Button></div>
					</Card>
				</div>
			</Section>

			</div>
		</>
	);
}
