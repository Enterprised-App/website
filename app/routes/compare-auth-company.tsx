// /compare/auth/:slug: one auth provider against Enterprised's sign-in for your app's users.
// Keywords: "<name> alternative", "<name> vs Enterprised" (no auth terms in seo/keyword-stats-2026-12-04.csv yet).
import { Link, data } from "react-router";
import type { Route } from "./+types/compare-auth-company";
import { BACKEND_LIVE, backendStatus, site } from "../config/site";
import { AUTH_CHECKED_ON, authBySlug, authCompetitors, authPath, authRowLabels, authUs, type AuthRowKey } from "../../content/auth-competitors";
import { CompLogo, Mark } from "../components/vs";
import { Accordion, Button } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";

export function loader({ params }: Route.LoaderArgs) {
	if (!authBySlug(params.slug)) throw data("Not found", { status: 404 });
	return { slug: params.slug };
}
export const meta = ({ params }: Route.MetaArgs) => {
	const c = authBySlug(params.slug);
	return c ? [
		{ title: `${c.name} vs ${site.name}: a ${c.name} alternative for app sign-in? | ${site.name}` },
		{ name: "description", content: `Looking for a ${c.name} alternative? ${c.name} vs ${site.name} for signing in your app's users: free tier, pricing, MFA, SSO and SMS compared, and how to use both.` },
		{ tagName: "link", rel: "canonical", href: `https://${site.domain}${authPath(c.slug)}` },
	] : [];
};

const faq = (name: string) => [
	{ q: `Is ${site.name} a ${name} alternative?`, a: BACKEND_LIVE
		? `Not for sign-in itself yet: ${site.name} projects accept ${name}'s sign-in tokens, so you keep ${name} for signing users in and use ${site.name} for your data and functions.`
		: `Not today. ${site.name}'s backend, including sign-in for your app's users, is in development, and it has no sign-in of its own yet: its projects are built to accept tokens from providers like ${name}. For anything you ship today, use ${name}.` },
	{ q: `Can I use ${name} with ${site.name}?`, a: `Yes, that's how ${site.name} projects handle sign-in. Your app passes the user's ${name} ID token to ${site.name}, you add ${name} as a trusted provider (its issuer URL and your app's client ID), and your functions see who is calling. Tokens are checked against the provider's published keys (RS256 or ES256), issuer, audience and expiry.` },
	{ q: `How much does ${site.name} cost compared with ${name}?`, a: `Pricing for the ${site.name} backend, sign-in included, has not been announced. ${name}'s prices on this page come from its own site, checked on ${AUTH_CHECKED_ON}.` },
];

export default function CompareAuthCompany({ loaderData }: Route.ComponentProps) {
	const c = authBySlug(loaderData.slug)!;
	const others = authCompetitors.filter((x) => x.slug !== c.slug);
	const rows = Object.keys(authRowLabels) as AuthRowKey[];
	const FAQ = faq(c.name);
	const ld = [
		{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Compare", item: `https://${site.domain}/compare` }, { "@type": "ListItem", position: 2, name: "Auth", item: `https://${site.domain}/compare/auth` }, { "@type": "ListItem", position: 3, name: `${c.name} vs ${site.name}`, item: `https://${site.domain}${authPath(c.slug)}` }] },
		faqLd(FAQ),
	];
	const cell = (i: number) => `border-l border-line px-4 py-3 ${i < rows.length - 1 ? "border-b" : ""}`;
	return (
		<section className="section wrap">
			<JsonLd data={ld} />
			<div className="relative text-center">
				<div className="relative mx-auto flex w-fit items-center rounded-full bg-white px-8 py-5 shadow-[0_6px_30px_rgba(0,0,0,0.08)] ring-1 ring-black/5">
					<CompLogo c={c} h={32} /><span className="ml-2 text-2xl font-semibold">{c.name}</span><span className="mx-5 text-xl text-muted">vs</span><img src="/logo.svg" alt="" className="size-9" /><span className="ml-2 text-2xl font-semibold">{site.name}</span>
				</div>
				<p className="relative mt-10 text-sm text-muted"><Link to="/compare" className="hover:text-ink">Compare</Link> / <Link to="/compare/auth" className="hover:text-ink">Auth</Link></p>
				<h1 className="mt-4 text-4xl font-medium md:text-6xl">{c.name} vs {site.name}</h1>
				<p className="mx-auto mt-4 max-w-2xl text-lg text-[#cc3f00] md:text-xl">Sign-in for your app's users: what {c.name} does, what {site.name} does, and how they work together.</p>
			</div>

			<div className="mx-auto mt-12 max-w-[720px] space-y-4 text-lg">
				<p>Looking for a {c.name} alternative? {BACKEND_LIVE
					? <>{site.name} doesn't replace {c.name} for sign-in yet: its projects accept {c.name}'s tokens, so you can keep {c.name} and use {site.name} for your data and functions.</>
					: <><strong>Short answer: for anything you ship today, {c.name} is the better choice.</strong> {site.name}'s backend, including sign-in for your app's users, is in development, and it has no sign-in of its own yet.</>}</p>
				<p>{c.name} is {c.kind.charAt(0).toLowerCase() + c.kind.slice(1)} {site.name} projects take a different route: you bring a sign-in provider such as {c.name}, and {site.name} checks its tokens so your functions know who is calling.</p>
				<p className="flex flex-wrap items-center gap-2 text-base"><span className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium">{site.name} backend: {backendStatus()}</span><span className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium">{c.name}: Live</span></p>
			</div>

			<div className="mx-auto mt-10 max-w-[1000px] overflow-x-auto rounded-card border border-line bg-white">
				<table className="w-full min-w-[640px] border-collapse text-left text-sm">
					<thead><tr className="bg-surface">
						<th className="w-[22%] border-b border-line px-4 py-3" />
						<th className="border-b border-l border-line px-4 py-3"><span className="flex items-center gap-2 font-medium"><img src="/logo.svg" alt="" className="size-5" />{site.name}</span></th>
						<th className="border-b border-l border-line px-4 py-3"><span className="flex items-center gap-2 font-medium"><CompLogo c={c} h={16} />{c.name}</span></th>
					</tr></thead>
					<tbody>{rows.map((k, i) => (
						<tr key={k}>
							<th className={`px-4 py-3 font-medium ${i < rows.length - 1 ? "border-b border-line" : ""}`}>{authRowLabels[k]}</th>
							<td className={cell(i)}><Mark {...authUs[k]} /></td>
							<td className={cell(i)}><Mark {...c.rows[k]} /></td>
						</tr>))}</tbody>
				</table>
			</div>
			<p className="mx-auto mt-3 max-w-[1000px] text-xs text-muted">{c.name} details from {c.sources.map((u, i) => <span key={u}>{i ? " and " : ""}<a className="underline" href={u}>{new URL(u).hostname + new URL(u).pathname}</a></span>)}, checked on {AUTH_CHECKED_ON}. "Check their site" means we couldn't confirm it; we'd rather say so than guess.</p>

			<div className="mx-auto mt-16 max-w-[720px] text-lg">
				<h2 className="text-center text-3xl font-medium md:text-4xl">Is {site.name} a {c.name} alternative?</h2>
				<p className="mt-4">Not for sign-in itself, yet. {site.name} doesn't sign people in on its own today; a project trusts the providers you list (an issuer URL and your app's client ID) and refuses tokens from anyone else. {BACKEND_LIVE
					? `So the useful question is whether to keep ${c.name} for sign-in and put your data and functions on ${site.name}.`
					: `When the backend is live you won't have to choose: keep ${c.name} for sign-in and use ${site.name} for your data and functions.`}</p>
				<p className="mt-3"><strong>{c.name}:</strong> {c.pricing}.</p>
				<p className="mt-3"><strong>{site.name}:</strong> pricing for the backend, sign-in included, has not been announced.</p>
			</div>

			<div className="mx-auto mt-16 max-w-[720px] text-lg">
				<h2 className="text-center text-3xl font-medium md:text-4xl">When {c.name} is the better fit</h2>
				<p className="mt-4">{BACKEND_LIVE ? "" : `Today, for any app you ship: ${site.name}'s backend is in development. Beyond that, `}{c.betterFit}</p>
				<p className="mt-3">{BACKEND_LIVE
					? `${site.name} is worth a look if you want your app's data, live queries and server functions in one hosted project that already understands ${c.name}'s sign-in.`
					: `${site.name} is for later, if you want your app's data, live queries and server functions in one hosted project that understands ${c.name}'s sign-in. Follow along on Discord.`}</p>
			</div>

			<div className="mx-auto mt-16 max-w-[720px]">
				<h2 className="text-3xl font-medium">Frequently asked questions</h2>
				<div className="mt-6"><Accordion items={FAQ} name="compare-auth-faq" /></div>
				<p className="mt-8 flex flex-wrap gap-3"><Button href="/developers" size="lg">{site.name} for developers</Button><Button href="/compare/auth" variant="secondary" size="lg">All auth providers</Button><Button href="/compare/backend" variant="secondary" size="lg">Compare backend platforms</Button></p>
			</div>

			<div className="mx-auto mt-16 max-w-[1000px]">
				<h2 className="text-2xl font-medium">More auth comparisons</h2>
				<ul className="mt-4 flex flex-wrap gap-2">
					{others.map((o) => <li key={o.slug}><Link to={authPath(o.slug)} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-4 py-2 hover:bg-surface"><CompLogo c={o} h={14} />{o.name} vs {site.name}</Link></li>)}
					<li><Link to="/compare/backend" className="inline-flex cursor-pointer rounded-full bg-[#111111] px-4 py-2 text-white">Backend platforms</Link></li>
				</ul>
			</div>
		</section>
	);
}
