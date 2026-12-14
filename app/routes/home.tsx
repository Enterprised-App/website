import type { Route } from "./+types/home";
import { site } from "../config/site";
import { facts } from "../../content/facts";
import { Button, Card } from "../components/ui";
import { PromptBand } from "../components/prompt-band";
import { AgentSetup } from "../components/agent-setup";
import { MeetPanel, Rail, RibbonArt, Section } from "../components/bits";
import { JsonLd } from "../lib/seo";
import { track } from "../lib/analytics";
import { useMoney } from "../lib/currency";

export const meta = (_: Route.MetaArgs) => [
	{ title: `${site.name} | Agentic platform for everyone, admin and CMS` },
	{ name: "description", content: "An agentic platform for everyone: an admin panel, CMS and backend that also builds your online store, personal website with a blog or B2B lead website." },
];

const cta = (loc: string) => () => track("cta_click", { location: loc });

export default function Home() {
	const money = useMoney();
	const org = { "@context": "https://schema.org", "@graph": [{ "@type": "Organization", name: site.name, legalName: site.legalName, url: `https://${site.domain}`, logo: `https://${site.domain}/logo.svg`, description: facts.oneLine, areaServed: "IN" }, { "@type": "WebSite", name: site.name, url: `https://${site.domain}` }] };
	return (
		<>
			<JsonLd data={org} />
			<section className="wrap pt-10 text-center md:pt-14">
				<h1 className="mx-auto max-w-4xl text-balance text-3xl font-medium sm:text-4xl md:text-5xl">Reactive Agentic Platform for Everyone</h1>
				<p className="mx-auto mt-5 max-w-xl text-lg text-muted">Enterprised is an admin panel, CMS and backend for your website, and it builds the site too: an online store, a personal website with a blog, or a B2B lead website, on your own domain. You, Claude, Codex and your own agents all run it from the same admin.</p>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<span onClick={cta("hero")}><Button href={site.signupUrl} size="lg">
						{/* white discs: the Codex mark is near black and the button is too */}
						<span className="flex -space-x-1.5" aria-hidden>{["claude", "codex"].map((a) => <span key={a} className="grid size-6 place-items-center rounded-full bg-white ring-1 ring-black/10"><img src={`/${a}.svg`} alt="" width="15" height="15" /></span>)}</span>
						Use your agents
					</Button></span>
					<Button href={site.demoUrl} variant="secondary" size="lg">See the live demo</Button>
				</div>
			</section>
			<div className="mt-8 md:mt-10"><PromptBand /></div>
			<section className="wrap mt-10 max-w-[920px] md:mt-14">
				<AgentSetup />
				<p className="mt-3 text-center text-[14.5px] text-muted">Building on Enterprised? <a className="underline underline-offset-2 hover:text-ink" href="/developers">See what developers can use</a>.</p>
			</section>
			<div className="ribbon-zone ribbon-fade">
			<RibbonArt />

			<MeetPanel name={site.name} line="Your counterpart for selling" text="Selling online means fees, apps and paperwork. Enterprised gives you a tax-ready store on your own domain, with payments going straight to your own Razorpay or Cashfree account." />
			</div>

			<div className="relative"><Rail />

			<Section eyebrow="One platform" title="The admin, and the site on top of it" lead="Pick the site you want built. All three come with the same admin and backend, and your agents can use it too.">
				<div className="grid gap-4 md:grid-cols-3">
					<Card tone="purple" className="flex flex-col items-start gap-2">
						<h3 className="text-[20px] font-medium">Online store</h3>
						<p className="text-muted">A tax-ready store on your own domain. Customers pay straight into your own Razorpay or Cashfree account, and we charge per order, never a percentage of what you sell.</p>
						<div className="mt-auto flex flex-wrap gap-3 pt-4"><Button href={site.signupUrl}>Open a store</Button><Button href="/online-store-pricing-calculator" variant="secondary">Pricing calculator</Button></div>
					</Card>
					<Card tone="sand" className="flex flex-col items-start gap-2">
						<h3 className="text-[20px] font-medium">Personal website with a blog</h3>
						<p className="text-muted">A personal or portfolio website with your own pages and a blog, plus analytics, on your own domain.</p>
						<div className="mt-auto flex flex-wrap gap-3 pt-4"><Button href={site.signupUrl}>Open a personal website</Button><Button href="/templates" variant="secondary">See templates</Button></div>
					</Card>
					<Card tone="orange" className="flex flex-col items-start gap-2">
						<h3 className="text-[20px] font-medium">Lead website for B2B</h3>
						<p className="text-muted">A website with a page for every service and city you cover, and an enquiry inbox in your admin. For businesses that sell by quote, not by cart.</p>
						<div className="mt-auto flex flex-wrap gap-3 pt-4"><Button href={site.signupUrl}>Open a lead website</Button><Button href="/templates" variant="secondary">See templates</Button></div>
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
