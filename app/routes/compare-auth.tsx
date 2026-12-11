// /compare/auth: sign-in for your app's users (Clerk, Auth0, Supabase Auth, Firebase Authentication) against Enterprised.
// Keyword cluster (not in seo/keyword-stats-2026-12-04.csv, which has no auth terms; needs a Keyword Planner export):
// "compare auth providers", "authentication providers compared", "clerk alternative", "auth0 alternative".
import { Link } from "react-router";
import type { Route } from "./+types/compare-auth";
import { BACKEND_LIVE, backendStatus, site } from "../config/site";
import { AUTH_CHECKED_ON, authCompetitors, authPath } from "../../content/auth-competitors";
import { CompLogo } from "../components/vs";
import { Accordion, Button } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";
import { GeistChevronRight } from "../components/icons/geist";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Compare auth providers: Clerk, Auth0, Supabase Auth and Firebase Authentication | ${site.name}` },
	{ name: "description", content: `Compare auth providers for signing in your app's users: Clerk, Auth0, Supabase Auth and Firebase Authentication on free tiers, pricing, MFA, SSO and SMS, and how each works with ${site.name}.` },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/compare/auth` },
];

const FAQ = [
	{ q: "What should I compare between auth providers?", a: "How many monthly active users the free tier covers and what each user costs after that, which sign-in methods you get (email, social, passwordless, phone), multi-factor authentication, enterprise SSO for business customers, and whether the provider's tokens work with the backend you use." },
	{ q: `Does ${site.name} have its own sign-in for my app's users?`, a: `Not yet. ${site.name} projects accept sign-in tokens from OpenID Connect providers you bring, such as Clerk, Auth0, Firebase or Supabase: your functions then know who is calling. ${BACKEND_LIVE ? "" : `The ${site.name} backend itself is in development, so for an app you ship today, use one of these providers with the backend it suits.`}` },
	{ q: `How much does sign-in on ${site.name} cost?`, a: `Pricing for the ${site.name} backend, sign-in included, has not been announced. The other providers' prices on these pages come from their own pricing pages, checked on ${AUTH_CHECKED_ON}.` },
	{ q: "How do you keep these comparisons fair?", a: `Facts about other companies come only from their own websites, with the date we checked (${AUTH_CHECKED_ON}). Anything we couldn't confirm says "Check their site", and every page says when the other provider is the better fit.` },
];

export default function CompareAuth() {
	const ld = [
		{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Compare", item: `https://${site.domain}/compare` }, { "@type": "ListItem", position: 2, name: "Auth", item: `https://${site.domain}/compare/auth` }] },
		{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: authCompetitors.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: `${c.name} vs ${site.name}`, url: `https://${site.domain}${authPath(c.slug)}` })) },
		faqLd(FAQ),
	];
	return (
		<section className="section wrap">
			<JsonLd data={ld} />
			<div className="text-center">
				<p className="text-sm text-muted"><Link to="/compare" className="hover:text-ink">Compare</Link> / Auth</p>
				<h1 className="mt-3 text-4xl font-medium md:text-5xl">Compare auth providers</h1>
				<p className="mx-auto mt-4 max-w-2xl text-lg text-muted md:text-xl">Compare auth providers for signing in your app's users: Clerk, Auth0, Supabase Auth and Firebase Authentication on free tiers, what each extra user costs, MFA, enterprise SSO and phone sign-in. All four are live today and have free tiers.</p>
			</div>

			<div className="mx-auto mt-10 max-w-[720px] rounded-card bg-surface p-5 text-[15px]">
				<p><span className="mr-2 rounded-full bg-white px-2.5 py-1 text-xs font-medium">{site.name}: {backendStatus()}</span>
					{BACKEND_LIVE
						? `${site.name} projects accept sign-in from any of these providers, so you can keep the one you like and use ${site.name} for your data and functions.`
						: `${site.name}'s backend, including sign-in for your app's users, is in development. For anything you ship today, pick one of these providers. ${site.name} won't replace them: its projects are built to accept their sign-in tokens.`}</p>
			</div>

			<h2 className="mx-auto mt-14 max-w-[1200px] text-2xl font-medium">Auth providers compared with {site.name}</h2>
			<ul className="mx-auto mt-5 grid max-w-[1200px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
				{authCompetitors.map((c) => (
					<li key={c.slug}>
						<Link to={authPath(c.slug)} className="int-card group relative flex h-full cursor-pointer flex-col rounded-card border border-line bg-white p-3">
							<div className="flex aspect-[16/9] items-center justify-center gap-4 rounded-xl bg-[#f3e8ff]">
								<span className="grid h-16 min-w-16 place-items-center rounded-2xl bg-white px-3 shadow-sm"><CompLogo c={c} h={30} /></span>
								<span className="text-sm text-muted">vs</span>
								<span className="grid size-16 place-items-center rounded-2xl bg-white shadow-sm"><img src="/logo.svg" alt="" className="size-8" /></span>
							</div>
							<div className="flex flex-1 flex-col px-2 pb-2 pt-4">
								<p className="text-xl font-semibold">{c.name} vs {site.name}</p>
								<p className="mt-2 text-[15px] leading-relaxed text-muted">{c.kind}</p>
								<dl className="mt-4 flex-1 space-y-2 border-t border-line pt-4 text-sm">
									<div><dt className="text-xs font-semibold uppercase tracking-wide text-muted">Free tier</dt><dd className="mt-0.5">{c.rows.free.note}</dd></div>
									<div><dt className="text-xs font-semibold uppercase tracking-wide text-muted">Their pricing</dt><dd className="mt-0.5">{c.pricing}</dd></div>
								</dl>
								<p className="mt-4 flex items-center justify-end gap-1 text-xs font-medium text-ink transition-transform group-hover:translate-x-0.5">Compare <GeistChevronRight className="size-3 shrink-0" /></p>
							</div>
						</Link>
					</li>
				))}
			</ul>
			<p className="mx-auto mt-4 max-w-[1200px] text-xs text-muted">Other companies' details come from their own websites, checked on {AUTH_CHECKED_ON}. Prices change; check their site before you decide. Looking for a whole backend, not just sign-in? See <Link to="/compare/backend" className="underline">backend platforms compared</Link>.</p>

			<div className="mx-auto mt-16 max-w-[720px]">
				<h2 className="text-3xl font-medium">Frequently asked questions</h2>
				<div className="mt-6"><Accordion items={FAQ} name="compare-auth-faq" /></div>
				<p className="mt-8 flex flex-wrap gap-3"><Button href="/developers" size="lg">{site.name} for developers</Button><Button href="/compare/backend" variant="secondary" size="lg">Compare backend platforms</Button><Button href="/compare" variant="secondary" size="lg">All comparisons</Button></p>
			</div>
		</section>
	);
}
