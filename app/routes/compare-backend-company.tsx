// /compare/backend/:slug: one backend platform against Enterprised's backend. Keyword cluster per page: "<name> vs Enterprised",
// "<name> alternative" (no rows in seo/keyword-stats-*.csv yet; needs a Keyword Planner export). Reads BACKEND_LIVE: while false
// our column says "In development", there is no signup button, and the page recommends them for anything shipped today.
import { Link, data } from "react-router";
import type { Route } from "./+types/compare-backend-company";
import { BACKEND_LIVE, backendStatus, site } from "../config/site";
import { backendBySlug, backendCompetitors, backendPath, backendRowLabels, backendUs, BACKEND_CHECKED_ON } from "../../content/backend-competitors";
import { CompLogo, VsTable } from "../components/vs";
import { Accordion, Button, DiscordButton } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";

export function loader({ params }: Route.LoaderArgs) {
	if (!backendBySlug(params.slug)) throw data("Not found", { status: 404 });
	return { slug: params.slug };
}
export const meta = ({ params }: Route.MetaArgs) => {
	const c = backendBySlug(params.slug);
	return c ? [
		{ title: `${c.name} vs ${site.name}: a ${c.name} alternative compared | ${site.name}` },
		{ name: "description", content: `${c.name} vs ${site.name}: database, live updates, functions, sign-in, files, pricing and MCP compared. ${BACKEND_LIVE ? c.tagline : `${site.name}'s backend is in development; for anything you ship today, ${c.name} is the better choice.`}` },
		{ tagName: "link", rel: "canonical", href: `https://${site.domain}${backendPath(c.slug)}` },
	] : [];
};

const faq = (name: string) => [
	{ q: `Is ${site.name} a ${name} alternative?`, a: BACKEND_LIVE
		? `Yes. ${site.name}'s backend gives your app its own tables, typed server functions, live queries, files, search, scheduled jobs and a generated dashboard on Cloudflare. The table above shows where each one is stronger.`
		: `Not yet. ${site.name}'s backend is in development and not open for customers. For anything you ship today, use ${name}; this page shows how the two will compare.` },
	{ q: `How much does ${site.name}'s backend cost?`, a: "Pricing for the backend is not announced yet. We won't guess a number; it will be on our pricing page when it is set." },
	{ q: `Can I sign users in with ${site.name}'s backend?`, a: "Your app signs people in with any OpenID Connect provider (Clerk, Auth0, Google, Firebase, Supabase and others), and your functions then know who is calling. Our own sign-in for your app's users is not built yet." },
	{ q: `Where do ${name}'s details on this page come from?`, a: `From ${name}'s own website and docs, checked on ${BACKEND_CHECKED_ON}, in the currency they show. Anything we couldn't confirm says "Check their site".` },
];

export default function CompareBackendCompany({ loaderData }: Route.ComponentProps) {
	const c = backendBySlug(loaderData.slug)!;
	const others = backendCompetitors.filter((x) => x.slug !== c.slug);
	const FAQ = faq(c.name);
	const ld = [
		{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Compare", item: `https://${site.domain}/compare` }, { "@type": "ListItem", position: 2, name: "Backend platforms", item: `https://${site.domain}/compare/backend` }, { "@type": "ListItem", position: 3, name: `${c.name} vs ${site.name}`, item: `https://${site.domain}${backendPath(c.slug)}` }] },
		faqLd(FAQ),
	];
	return (
		<section className="section wrap">
			<JsonLd data={ld} />
			<div className="relative text-center">
				<svg viewBox="0 0 1200 160" className="pointer-events-none absolute inset-x-0 top-0 -z-0 hidden h-[84px] w-full md:block" aria-hidden preserveAspectRatio="none">
					{[["#d9b3ff", 28], ["#ad54ff", 21], ["#ff4f01", 14], ["#111111", 7]].map(([col, w]) => <path key={col} d="M0 90 C150 90 200 30 330 30 S520 130 600 130 S800 30 900 30 S1080 90 1200 90" fill="none" stroke={col as string} strokeWidth={w} />)}
				</svg>
				<div className="relative mx-auto flex w-fit items-center rounded-full bg-white max-w-full px-4 py-3.5 sm:px-8 sm:py-5 shadow-[0_6px_30px_rgba(0,0,0,0.08)] ring-1 ring-black/5">
					<CompLogo c={c} h={32} /><span className="ml-2 text-lg font-semibold sm:text-2xl">{c.name}</span><span className="mx-2.5 text-lg text-muted sm:mx-5 sm:text-xl">vs</span><img src="/logo.svg" alt="" className="size-7 sm:size-9" /><span className="ml-2 text-lg font-semibold sm:text-2xl">{site.name}</span>
				</div>
				<p className="relative mt-10 text-sm text-muted"><Link to="/compare" className="hover:text-ink">Compare</Link> / <Link to="/compare/backend" className="hover:text-ink">Backend platforms</Link></p>
				<h1 className="mt-4 text-4xl font-medium md:text-6xl">{c.name} vs {site.name}</h1>
				<p className="mx-auto mt-4 max-w-2xl text-lg text-[#cc3f00] md:text-xl">{c.tagline}</p>
			</div>

			<div className="mx-auto mt-12 max-w-[720px] space-y-4 text-lg">
				<p><strong>Short answer:</strong> {BACKEND_LIVE
					? `${c.name} and ${site.name} both give your app a hosted backend. Pick ${c.name} for the cases further down; pick ${site.name} if you want typed functions, live queries and an MCP server your agents can build with, on Cloudflare.`
					: `use ${c.name} for anything you ship today. ${site.name}'s backend is in development and not open for customers yet, so if you're looking for a ${c.name} alternative to use now, we aren't it yet.`}</p>
				<p>{c.name} is {c.kind.charAt(0).toLowerCase() + c.kind.slice(1)} {site.name}'s backend gives your app its own tables, typed server functions, live queries, files, search, scheduled jobs and a generated dashboard, hosted on Cloudflare. Here's how {c.name} vs {site.name} compares, row by row.</p>
			</div>

			<h2 className="mx-auto mt-12 max-w-[1000px] text-2xl font-medium">{c.name} vs {site.name}, feature by feature</h2>
			<div className="mx-auto mt-4 max-w-[1000px]"><VsTable rivals={[c]} labels={backendRowLabels} ours={backendUs} status={backendStatus()} /></div>
			<p className="mx-auto mt-3 max-w-[1000px] text-xs text-muted">{c.name} details from {c.sources.map((u, i) => <span key={u}>{i ? ", " : ""}<a className="underline" href={u}>{new URL(u).host + new URL(u).pathname}</a></span>)}, checked on {BACKEND_CHECKED_ON}. "Check their site" means we couldn't confirm it; we'd rather say so than guess.</p>

			<div className="mx-auto mt-16 max-w-[720px] text-lg">
				<h2 className="text-center text-3xl font-medium md:text-4xl">What it costs</h2>
				<p className="mt-4"><strong>{c.name}:</strong> {c.pricing}. <a className="underline" href={c.pricingUrl}>See their pricing</a>.</p>
				<p className="mt-3"><strong>{site.name}:</strong> pricing for the backend is not announced yet. We won't put a number here until it's set.</p>
			</div>

			<div className="mx-auto mt-16 max-w-[720px] text-lg">
				<h2 className="text-center text-3xl font-medium md:text-4xl">When {c.name} is the better fit</h2>
				{!BACKEND_LIVE && <p className="mt-4"><strong>Today, {c.name} is the better choice for anything you ship.</strong> {site.name}'s backend is in development; we'll say so here when it's live.</p>}
				<p className="mt-4">{c.betterFit}</p>
				{BACKEND_LIVE && <p className="mt-3">If you want typed functions from your code to your client, live queries, a generated dashboard and an MCP server your agents can build with, on Cloudflare, {site.name} is the better choice.</p>}
			</div>

			<div className="mx-auto mt-16 max-w-[1000px]">
				<h2 className="text-2xl font-medium">More backend comparisons</h2>
				<ul className="mt-4 flex flex-wrap gap-2">
					{others.map((o) => <li key={o.slug}><Link to={backendPath(o.slug)} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 hover:bg-surface"><CompLogo c={o} h={14} />{o.name} vs {site.name}</Link></li>)}
					<li><Link to="/compare/auth" className="inline-flex rounded-full border border-line bg-white px-4 py-2 hover:bg-surface">Auth platforms compared</Link></li>
					<li><Link to="/developers" className="inline-flex rounded-full border border-line bg-white px-4 py-2 hover:bg-surface">{site.name} for developers</Link></li>
					<li><Link to="/compare/backend" className="inline-flex rounded-full bg-[#111111] px-4 py-2 text-white">All backend platforms</Link></li>
				</ul>
			</div>

			<div className="mx-auto mt-16 max-w-[720px]">
				<h2 className="text-3xl font-medium">Frequently asked questions</h2>
				<div className="mt-6"><Accordion items={FAQ} name="compare-backend-faq" /></div>
				<p className="mt-8 flex flex-wrap gap-3">{BACKEND_LIVE
					? <><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/developers" variant="secondary" size="lg">For developers</Button></>
					: <><Button href="/developers" size="lg">Read about the backend</Button><DiscordButton size="lg">Follow along on Discord</DiscordButton></>}
					<Button href="/compare/backend" variant="secondary" size="lg">All backend platforms</Button></p>
			</div>
		</section>
	);
}
