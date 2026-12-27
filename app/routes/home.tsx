import type { Route } from "./+types/home";
import { site } from "../config/site";
import { facts } from "../../content/facts";
import { Button, Card } from "../components/ui";
import { AgentHeadline } from "../components/agent-setup";
import { BlueprintFeatures } from "../components/blueprint-features";
import { PromptBand } from "../components/prompt-band";
import { AgentSetup, SkillLine } from "../components/agent-setup";
import { AgentFlow } from "../components/agent-flow";
import { AgentStack, Cabinet, Letters } from "../components/agent-stack";
import { HeroBuild } from "../components/hero-build";
import { DashboardShowcase } from "../components/dashboard-showcase";
import { CornerFaces, Faces, SideFaces } from "../components/faces";
import { VmCard } from "../components/vm-calculator";
import { MeetPanel, Rail, RibbonArt, Section } from "../components/bits";
import { JsonLd, appLd, orgLd } from "../lib/seo";
import { track } from "../lib/analytics";
import { useMoney } from "../lib/currency";

export const meta = (_: Route.MetaArgs) => [
	{ title: `${site.name}: website builder for sites, apps, dashboards and stores, no code` },
	{ name: "description", content: "Enterprised is a website builder you run with your own AI agent. Describe what you want to Claude, Codex or another agent, and get the site or app, database, admin panel, emails and publishing, without needing a developer." },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/` },
	{ property: "og:title", content: `${site.name}: build and run anything without code` },
	{ property: "og:description", content: facts.oneLine },
	{ property: "og:url", content: `https://${site.domain}/` },
];

// Example builds. [CONFIRM] These are example prompts for what an owner could ask their AI agent, not customer builds; the dashboard has a real live demo.
const examples = [
	{ kind: "Dashboard", tone: "purple", ask: "Show this month's enquiries and sales by city, and email me a summary every Monday.", note: "Live demo available", href: "/use-cases/dashboards", demo: true },
	{ kind: "Internal tool", tone: "gray", ask: "A tracker for my team's supplier orders, with a list, filters and a CSV download.", note: "Example prompt", href: "/use-cases/internal-tools" },
	{ kind: "Booking app", tone: "sand", ask: "A booking page for my salon with services, a request form and an inbox for new bookings.", note: "Example prompt", href: "/use-cases/business-websites" },
	{ kind: "Content site", tone: "orange", ask: "A blog and a few pages I can edit myself, with posts, categories and a contact form.", note: "Example prompt", href: "/use-cases/business-websites" },
	{ kind: "Web app", tone: "gray", ask: "A members-only app where clients log in, see their projects and send me requests.", note: "Example prompt", href: "/use-cases/web-apps" },
	{ kind: "Online store", tone: "sand", ask: "A store for my bakery with products, checkout, orders and GST invoices.", note: "Example prompt", href: "/use-cases/online-stores" },
] as const;
const rivals = [["Supabase", "/alternatives/supabase"], ["Convex", "/alternatives/convex"], ["Cloudflare", "/alternatives/cloudflare"], ["WordPress", "/alternatives/wordpress"]] as const;

const cta = (loc: string) => () => track("cta_click", { location: loc });

export default function Home() {
	const money = useMoney();
	const org = { "@context": "https://schema.org", "@graph": [orgLd(site, facts.oneLine), { "@type": "WebSite", name: site.name, url: `https://${site.domain}` }, appLd(site, facts.oneLine)] };
	return (
		<>
			<JsonLd data={org} />
			{/* Same order on every screen:
			    heading with the drawing, set-up panel, showcase, Meet. */}
			<div className="flex flex-col">
			{/* first in the page source, so the h1 is the first heading; the order-* classes keep the on-screen order */}
			<div className="order-1">
			{/* the cabinet drawing leads the page, above the heading */}
			<div className="relative mx-auto mt-4 w-full max-w-[900px] md:mt-8">
				<div className="md:hidden"><Rail /></div>
				<AgentStack letters={false} prompt />
			</div>
			<section className="wrap relative mt-4 text-center md:mt-10">
				<SideFaces />
				<h1 className="mx-auto max-w-4xl text-balance text-3xl font-medium sm:text-4xl md:text-5xl">Build and run anything, without code</h1>
				<p className="mx-auto mt-5 max-w-xl text-lg text-muted">Websites, web apps, dashboards, internal tools and online stores, from one place. Everything you'd need Supabase, Cloudflare and WordPress for, without needing a developer.</p>
				<p className="mx-auto mt-4 max-w-2xl text-base text-muted">{facts.oneLine}</p>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<span onClick={cta("hero")}><Button href={site.signupUrl} size="lg">
						{/* white discs: the Codex mark is near black and the button is too */}
						<span className="flex -space-x-1.5" aria-hidden>{["claude", "codex"].map((a) => <span key={a} className="grid size-6 place-items-center rounded-full bg-white ring-1 ring-black/10"><img src={`/${a}.svg`} alt="" width="15" height="15" /></span>)}</span>
						Use your agents
					</Button></span>
					<Button href={site.demoUrl} variant="secondary" size="lg">See the live demo</Button>
				</div>
				<SkillLine />
			</section>
			<HeroBuild />
			{/* the big blueprint lettering, below the prompt and dashboard */}
			<div className="relative z-10 mt-10 md:mt-14"><CornerFaces /><Letters /></div>
			<div className="mt-8 md:mt-10"><PromptBand /></div>
			</div>
			<section className="wrap mt-10 w-full max-w-[920px] order-3 md:mt-14">
				<AgentHeadline />
				<AgentSetup />
				<p className="mt-3 text-center text-[14.5px] text-muted">Building on Enterprised? <a className="underline underline-offset-2 hover:text-ink" href="/developers">See what developers can use</a>.</p>
			</section>
			<div className="mt-10 order-4 md:mt-24"><DashboardShowcase /></div>
			<div className="order-4"><BlueprintFeatures /></div>
			<div className="ribbon-zone ribbon-fade order-5">
			<RibbonArt />

			<MeetPanel name={site.name} line="Your counterpart for building" text="Building online usually means a developer, a database, hosting, an admin panel and email, all bought separately. Enterprised puts them in one place. If you sell, it also gives you a tax-ready store, with payments going straight to your own Razorpay or Cashfree account." />
			</div>
			</div>

			<div className="relative"><Rail />

			<Section id="claude" eyebrow="Claude and Codex" title="An admin your agents can run" lead="Ask Claude or Codex about your business, or have it change your site and content. From your admin, or from the tools you already use.">
				<Cabinet />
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

			<Section id="examples" eyebrow="What you can build" title="One platform, many kinds of project" lead="These are examples of what you could ask your AI agent to build. They are example prompts, not customer stories.">
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
					{examples.map((e) => (
						<Card key={e.kind} tone={e.tone} className="flex flex-col items-start gap-2">
							<span className="text-sm text-muted">{e.note}{"demo" in e ? <> · <a className="underline underline-offset-2" href={site.demoUrl}>Open the demo</a></> : null}</span>
							<h3 className="text-[20px] font-medium">{e.kind}</h3>
							<p className="text-muted">"{e.ask}"</p>
							<div className="mt-auto pt-4"><Button href={e.href}>See how it works</Button></div>
						</Card>
					))}
				</div>
				<p className="mt-6 text-center text-muted"><a className="underline underline-offset-2 hover:text-ink" href="/use-cases">See all use cases</a>. Based in India and open to customers elsewhere. Billed in rupees in India and US dollars elsewhere.</p>
			</Section>

			<div className="wrap mx-auto mt-10 max-w-[960px] md:mt-14"><VmCard /></div>

			<Section id="compare" eyebrow="Compared with" title="Looking for a Supabase, Convex, Cloudflare or WordPress alternative?" lead="Those are strong tools, built for developers. Enterprised is for people who want the finished site or app as well, without managing the parts themselves.">
				<div className="flex flex-wrap justify-center gap-3">
					{rivals.map(([n, h]) => <Button key={h} href={h} variant="secondary">{n} alternative</Button>)}
					<Button href="/alternatives" variant="secondary">All alternatives</Button>
				</div>
			</Section>

			<Section eyebrow="Software factory" title="Agents build. You approve." lead="Give an agent a draft key and it proposes changes instead of making them. Each one waits in your admin until you approve or reject it.">
				<div className="mx-auto max-w-[720px]"><AgentFlow /></div>
				<p className="mt-4 text-center text-[14px] text-muted">Illustration with sample data. In your admin, agents work on branches of your store's files and open pull requests; only you can accept them or send them back.</p>
			</Section>

			<Faces />
			</div>
		</>
	);
}
