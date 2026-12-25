// /alternatives/:slug: Enterprised against Supabase, Convex, Cloudflare or WordPress. Content lives in content/alternatives.ts.
import { Link, data } from "react-router";
import type { Route } from "./+types/alternative";
import { site } from "../config/site";
import { alternatives, altBySlug, altPath, altRowLabels, ALTERNATIVES_CHECKED_ON, type AltRow } from "../../content/alternatives";
import { Accordion, Button } from "../components/ui";
import { JsonLd, faqLd, breadcrumbLd } from "../lib/seo";

export function loader({ params }: Route.LoaderArgs) {
	if (!altBySlug(params.slug)) throw data("Not found", { status: 404 });
	return { slug: params.slug };
}
export const meta = ({ params }: Route.MetaArgs) => {
	const a = altBySlug(params.slug);
	if (!a) return [];
	const url = `https://${site.domain}${altPath(a.slug)}`;
	return [
		{ title: a.title }, { name: "description", content: a.description },
		{ tagName: "link", rel: "canonical", href: url },
		{ property: "og:type", content: "article" }, { property: "og:title", content: a.title },
		{ property: "og:description", content: a.description }, { property: "og:url", content: url },
	];
};

const rows = Object.keys(altRowLabels) as AltRow[];

export default function Alternative({ loaderData }: Route.ComponentProps) {
	const a = altBySlug(loaderData.slug)!;
	const others = alternatives.filter((x) => x.slug !== a.slug);
	const ld = [breadcrumbLd(site.domain, [["Home", "/"], ["Alternatives", "/alternatives"], [a.name, altPath(a.slug)]]), faqLd(a.faq)];
	return (
		<section className="section wrap">
			<JsonLd data={ld} />
			<div className="mx-auto max-w-[720px]">
				<p className="text-sm text-muted"><Link to="/" className="hover:text-ink">Home</Link> / <Link to="/alternatives" className="hover:text-ink">Alternatives</Link> / {a.name}</p>
				<h1 className="mt-3 text-4xl font-medium md:text-5xl">{a.h1}</h1>
				<p className="mt-6 rounded-card bg-surface p-5 text-lg">{a.answer}</p>
				<p className="mt-3 text-sm text-muted">{a.name}: {a.kind}</p>
			</div>

			<div className="mx-auto mt-12 max-w-[1200px]">
				<h2 className="text-2xl font-medium">{site.name} and {a.name} side by side</h2>
				<div className="mt-5 overflow-x-auto rounded-card border border-line" tabIndex={0} role="region" aria-label={`${site.name} compared with ${a.name}`}>
					<table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
						<thead><tr><th scope="col" className="w-40 border-b border-line bg-surface p-3"><span className="sr-only">Feature</span></th><th scope="col" className="border-b border-line bg-surface p-3">{site.name}</th><th scope="col" className="border-b border-line bg-surface p-3">{a.name}</th></tr></thead>
						<tbody>{rows.map((r) => (
							<tr key={r}><th scope="row" className="border-b border-line bg-surface p-3 align-top font-medium">{altRowLabels[r]}</th><td className="border-b border-line p-3 align-top">{a.rows[r][0]}</td><td className="border-b border-line p-3 align-top">{a.rows[r][1]}</td></tr>
						))}</tbody>
					</table>
				</div>
			</div>

			<div className="mx-auto mt-14 max-w-[720px] space-y-12">
				<div>
					<h2 className="text-2xl font-medium">When {a.name} is the better choice</h2>
					<ul className="mt-4 list-disc space-y-2 pl-6 text-lg">{a.better.map((b) => <li key={b}>{b}</li>)}</ul>
				</div>
				<div>
					<h2 className="text-2xl font-medium">Moving from {a.name} to {site.name}</h2>
					<ul className="mt-4 list-disc space-y-2 pl-6 text-lg">{a.moving.map((b) => <li key={b}>{b}</li>)}</ul>
					<h3 className="mt-6 text-xl font-medium">What is not supported</h3>
					<ul className="mt-3 list-disc space-y-2 pl-6 text-lg">{a.notSupported.map((b) => <li key={b}>{b}</li>)}</ul>
				</div>
				<div>
					<h2 className="text-3xl font-medium">Frequently asked questions</h2>
					<div className="mt-6"><Accordion items={a.faq} name={`alt-${a.slug}-faq`} /></div>
				</div>
				<div className="rounded-card bg-surface p-5 text-[15px]">
					<p><strong>Last checked {ALTERNATIVES_CHECKED_ON}.</strong> Details about {a.name} come from its own website and documentation. Their plans change, so confirm on their pages:</p>
					<p className="mt-2"><a href={a.links.docs} rel="noopener" className="underline">{a.name} official documentation</a> · <a href={a.links.pricing} rel="noopener" className="underline">{a.name} pricing</a> · <Link to="/pricing" className="underline">{site.name} pricing</Link></p>
				</div>
				<p className="flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/alternatives" variant="secondary" size="lg">All alternatives</Button></p>
				<p className="text-sm text-muted">Other comparisons: {others.map((o, i) => <span key={o.slug}>{i ? " · " : ""}<Link to={altPath(o.slug)} className="underline">{o.name}</Link></span>)}</p>
			</div>
		</section>
	);
}
