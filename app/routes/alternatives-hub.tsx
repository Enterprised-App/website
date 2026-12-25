// /alternatives: hub linking to every comparison.
import { Link } from "react-router";
import type { Route } from "./+types/alternatives-hub";
import { site } from "../config/site";
import { alternatives, altPath, ALTERNATIVES_CHECKED_ON } from "../../content/alternatives";
import { JsonLd, breadcrumbLd } from "../lib/seo";

const TITLE = `${site.name} alternatives: Supabase, Convex, Cloudflare, WordPress and online stores`;
const DESC = `See how ${site.name} compares with Supabase, Convex, Cloudflare, WordPress and online store builders, for people who build websites, apps and dashboards without writing code.`;
export const meta = (_: Route.MetaArgs) => {
	const url = `https://${site.domain}/alternatives`;
	return [
		{ title: `${TITLE} | ${site.name}` }, { name: "description", content: DESC },
		{ tagName: "link", rel: "canonical", href: url },
		{ property: "og:type", content: "website" }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESC }, { property: "og:url", content: url },
	];
};

export default function AlternativesHub() {
	const items = [
		...alternatives.map((a) => ({ to: altPath(a.slug), name: `${a.name} vs ${site.name}`, kind: a.kind })),
		{ to: "/alternatives/ecommerce", name: `Online stores: Shopify, Dukaan and more vs ${site.name}`, kind: "Store builders compared on pricing, fees, payments and GST." },
	];
	return (
		<section className="section wrap">
			<JsonLd data={breadcrumbLd(site.domain, [["Home", "/"], ["Alternatives", "/alternatives"]])} />
			<div className="mx-auto max-w-[720px] text-center">
				<p className="text-sm text-muted"><Link to="/" className="hover:text-ink">Home</Link> / Alternatives</p>
				<h1 className="mt-3 text-4xl font-medium md:text-5xl">{site.name} alternatives</h1>
				<p className="mt-4 text-lg text-muted">Supabase, Convex, Cloudflare and WordPress are strong tools, mostly for developers. {site.name} is for people who want the finished website, app or dashboard, with the database, admin panel and emails included. Pick the one you're weighing up; every page says when the other tool is the better choice.</p>
			</div>
			<ul className="mx-auto mt-12 grid max-w-[1200px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
				{items.map((i) => (
					<li key={i.to}><Link to={i.to} className="int-card flex h-full flex-col rounded-card border border-line bg-white p-6">
						<p className="text-xl font-semibold">{i.name}</p><p className="mt-2 text-[15px] text-muted">{i.kind}</p>
					</Link></li>
				))}
			</ul>
			<p className="mx-auto mt-8 max-w-[1200px] text-xs text-muted">Details about other companies come from their own websites, last checked {ALTERNATIVES_CHECKED_ON}.</p>
		</section>
	);
}
