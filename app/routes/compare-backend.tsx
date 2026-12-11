// /compare/backend: backend platforms (Convex, Supabase, Firebase, PocketBase) against Enterprised's backend.
// Keyword cluster: "compare backend platforms", "backend as a service comparison", "firebase alternatives", "supabase alternatives".
// Not in seo/keyword-stats-*.csv yet: needs a Keyword Planner export for these terms. Reads BACKEND_LIVE: while false our side is
// "In development" and the other platforms are recommended for anything shipped today.
import { Link } from "react-router";
import type { Route } from "./+types/compare-backend";
import { BACKEND_LIVE, backendStatus, site } from "../config/site";
import { backendCompetitors, backendPath, BACKEND_CHECKED_ON } from "../../content/backend-competitors";
import { CompLogo } from "../components/vs";
import { Accordion, Button, DiscordButton } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";
import { GeistChevronRight } from "../components/icons/geist";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Compare backend platforms: Convex, Supabase, Firebase and PocketBase | ${site.name}` },
	{ name: "description", content: `Compare backend platforms side by side: database, live updates, server functions, sign-in, files, search, pricing and MCP for Convex, Supabase, Firebase and PocketBase, against ${site.name}'s backend (${backendStatus().toLowerCase()}).` },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/compare/backend` },
];

const FAQ = [
	{ q: "What should I compare between backend platforms?", a: "The database underneath (Postgres, SQLite or a document store), whether the app updates live, how you write server functions, how your users sign in, files, search, scheduled jobs, whether you can self-host or export your data, and how the price grows with your usage." },
	{ q: `Is ${site.name}'s backend available?`, a: BACKEND_LIVE
		? `Yes. ${site.name}'s backend gives your app its own tables, typed server functions, live queries and a generated dashboard, hosted on Cloudflare.`
		: `Not yet. It is in development: your own tables, typed server functions, live queries and a generated dashboard, hosted on Cloudflare. For anything you ship today, use one of the platforms on this page.` },
	{ q: `How much will ${site.name}'s backend cost?`, a: "Pricing for the backend is not announced yet. We won't guess a number here; it will be on our pricing page when it is set." },
	{ q: "How do you keep these comparisons fair?", a: `Facts about other companies come only from their own websites, checked on ${BACKEND_CHECKED_ON}, with prices in the currency they show. Anything we couldn't confirm says "Check their site", and every page says when the other platform is the better fit.` },
];

export default function CompareBackend() {
	const ld = [
		{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Compare", item: `https://${site.domain}/compare` }, { "@type": "ListItem", position: 2, name: "Backend platforms", item: `https://${site.domain}/compare/backend` }] },
		{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: backendCompetitors.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: `${c.name} vs ${site.name}`, url: `https://${site.domain}${backendPath(c.slug)}` })) },
		faqLd(FAQ),
	];
	return (
		<section className="section wrap">
			<JsonLd data={ld} />
			<div className="text-center">
				<p className="text-sm text-muted"><Link to="/compare" className="hover:text-ink">Compare</Link> / Backend platforms</p>
				<h1 className="mt-3 text-4xl font-medium md:text-5xl">Compare backend platforms</h1>
				<p className="mx-auto mt-4 max-w-2xl text-lg text-muted md:text-xl">Compare backend platforms on the database underneath, live updates, server functions, sign-in, files and what you'd pay. {BACKEND_LIVE
					? `Pick one to see it side by side with ${site.name}'s backend.`
					: `${site.name}'s backend is in development, so for anything you ship today, pick one of these. Each page shows how it compares with what we're building.`}</p>
			</div>

			<h2 className="mx-auto mt-14 max-w-[1200px] text-2xl font-medium">Backend platforms compared with {site.name}</h2>
			<ul className="mx-auto mt-5 grid max-w-[1200px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
				{backendCompetitors.map((c) => (
					<li key={c.slug}>
						<Link to={backendPath(c.slug)} className="int-card group relative flex h-full flex-col rounded-card border border-line bg-white p-3">
							<div className="flex aspect-[16/9] items-center justify-center gap-4 rounded-xl bg-surface">
								<span className="grid h-16 min-w-16 place-items-center rounded-2xl bg-white px-3 shadow-sm"><CompLogo c={c} h={30} /></span>
								<span className="text-sm text-muted">vs</span>
								<span className="grid size-16 place-items-center rounded-2xl bg-white shadow-sm"><img src="/logo.svg" alt="" className="size-8" /></span>
							</div>
							<div className="flex flex-1 flex-col px-2 pb-2 pt-4">
								<p className="text-xl font-semibold">{c.name} vs {site.name}</p>
								<p className="mt-2 text-[15px] leading-relaxed text-muted">{c.kind}</p>
								<dl className="mt-4 flex-1 border-t border-line pt-4 text-sm">
									<dt className="text-xs font-semibold uppercase tracking-wide text-muted">Their pricing</dt><dd className="mt-0.5">{c.pricing}</dd>
								</dl>
								<p className="mt-4 flex items-center justify-end gap-1 text-xs font-medium text-ink transition-transform group-hover:translate-x-0.5">Compare <GeistChevronRight className="size-3 shrink-0" /></p>
							</div>
						</Link>
					</li>
				))}
			</ul>
			<div className="mx-auto mt-8 max-w-[1200px] rounded-card bg-surface p-5 text-[15px]">
				<p><strong>{site.name}'s backend ({backendStatus().toLowerCase()}):</strong> your own tables, typed server functions, live queries, files, full-text and vector search, scheduled jobs and a generated dashboard, hosted on Cloudflare, and an MCP server so your agents can build it for you. Pricing is not announced yet. <Link to="/developers" className="underline">Read about it</Link>.</p>
				<p className="mt-2 text-sm text-muted">Other companies' details come from their own websites, checked on {BACKEND_CHECKED_ON}, in the currency they show. Looking for sign-in? See <Link to="/compare/auth" className="underline">auth platforms compared</Link>.</p>
			</div>

			<div className="mx-auto mt-16 max-w-[720px]">
				<h2 className="text-3xl font-medium">Frequently asked questions</h2>
				<div className="mt-6"><Accordion items={FAQ} name="compare-backend-faq" /></div>
				<p className="mt-8 flex flex-wrap gap-3">{BACKEND_LIVE
					? <><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/developers" variant="secondary" size="lg">For developers</Button></>
					: <><Button href="/developers" size="lg">Read about the backend</Button><DiscordButton size="lg">Follow along on Discord</DiscordButton></>}
					<Button href="/compare" variant="secondary" size="lg">All comparisons</Button></p>
			</div>
		</section>
	);
}
