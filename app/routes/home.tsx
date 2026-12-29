import type { Route } from "./+types/home";
import { site } from "../config/site";
import { facts } from "../../content/facts";
import { Button, Card } from "../components/ui";
import { AgentHeadline } from "../components/agent-setup";
import { BlueprintFeatures } from "../components/blueprint-features";
import { PromptBand } from "../components/prompt-band";
import { AgentSetup, SkillLine } from "../components/agent-setup";
import { AdminDemo, TerminalDemo } from "../components/agent-demos";
import { AgentFlow } from "../components/agent-flow";
import { AgentMap } from "../components/agent-map";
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

// The same choices the app's setup offers (app/routes/start.tsx in the app repo); each link opens setup with it picked.
const BUILDS = [
	["Websites", [["shop", "Online store", "Products and payments"], ["leads", "Leads website", "Enquiries by form and WhatsApp"], ["portfolio", "Personal website", "Your work and a blog"], ["docs", "Docs website", "Sidebar and search"], ["dashboard", "Dashboard", "Contacts and deals"]]],
	["Apps and code", [["bot", "Bot", "Webhooks and scheduled runs"], ["fullstack", "Full-stack app", "Frontend, tables and sign-in"], ["backend", "Backend server", "Serverless functions and cron jobs"], ["frontend", "Frontend", "A site you have built"]]],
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

			<Section id="build" eyebrow="What you can build" title="Start with a site, or bring your code" lead="Pick one to begin. Sites start from a theme; apps, bots and backends run as projects your agent or the command line deploys.">
				<div className="mx-auto max-w-[800px] space-y-6">
					{BUILDS.map(([group, items]) => (
						<div key={group}>
							<h3 className="mb-2 text-[14px] font-medium">{group}</h3>
							<ul className="grid grid-cols-2 gap-2 md:grid-cols-3">
								{items.map(([kind, title, text]) => (
									<li key={kind}>
										<a href={`${site.signupUrl}?next=${encodeURIComponent(`/start?kind=${kind}`)}`} onClick={() => track("cta_click", { place: "build", kind })}
											className="block h-full rounded-xl bg-[#f4f2f0] px-4 py-3 ring-[#ad54ff] transition hover:bg-[#f8f1ff] hover:ring-2 focus-visible:ring-2 active:scale-[.97]">
											<span className="block text-[15px] font-medium">{title}</span>
											<span className="mt-0.5 block text-[13px] leading-snug text-muted">{text}</span>
										</a>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</Section>

			<Section id="claude" eyebrow="Claude and Codex" title="An admin your agents can run" lead="Ask Claude or Codex about your business, or have it change your site and content. From your admin, or from the tools you already use.">
				<Cabinet />
				<div className="mx-auto max-w-[720px] space-y-14">
					<div>
						<AdminDemo />
						<div className="mt-5 flex flex-col items-center gap-2 text-center">
							<span className="flex gap-2"><img src="/claude.svg" alt="" width="28" height="28" /><img src="/codex.svg" alt="" width="28" height="28" /></span>
							<h3 className="text-[20px] font-medium">Claude and Codex in your admin</h3>
							<p className="max-w-xl text-muted">Every site has an Assistant page. Connect Claude or Codex with your own key, ask questions in Ask mode, or let Build mode edit your site. Replies stream in as they are written.</p>
							<div className="pt-2"><Button href="https://docs.enterprised.app/docs/developers/claude-in-your-admin">How it works</Button></div>
						</div>
					</div>
					<div>
						<TerminalDemo />
						<div className="mt-5 flex flex-col items-center gap-2 text-center">
							<h3 className="text-[20px] font-medium">MCP server</h3>
							<p className="max-w-xl text-muted">One command connects Claude Code, Cursor or any MCP client to all your sites. Your agent reads the code, makes the change and publishes it.</p>
							<div className="pt-2"><Button href="https://docs.enterprised.app/docs/developers/mcp-server">Set up MCP</Button></div>
						</div>
					</div>
				</div>
			</Section>

			<Section eyebrow="Software factory" title="Agents build. You approve." lead="Give an agent a draft key and it proposes changes instead of making them. Each one waits in your admin until you approve or reject it.">
				<div className="mx-auto mb-6 max-w-[860px]"><AgentMap /></div>
				<div className="mx-auto max-w-[720px]"><AgentFlow /></div>
				<p className="mt-4 text-center text-[14px] text-muted">Illustration with sample data. In your admin, agents work on branches of your store's files and open pull requests; only you can accept them or send them back.</p>
			</Section>

			<div className="wrap mx-auto mt-10 max-w-[960px] md:mt-14"><VmCard /></div>

			<Section id="compare" eyebrow="Compared with" title="Looking for a Supabase, Convex, Cloudflare or WordPress alternative?" lead="Those are strong tools, built for developers. Enterprised is for people who want the finished site or app as well, without managing the parts themselves.">
				<div className="flex flex-wrap justify-center gap-3">
					{rivals.map(([n, h]) => <Button key={h} href={h} variant="secondary">{n} alternative</Button>)}
					<Button href="/alternatives" variant="secondary">All alternatives</Button>
				</div>
			</Section>

			<Faces />
			</div>
		</>
	);
}
