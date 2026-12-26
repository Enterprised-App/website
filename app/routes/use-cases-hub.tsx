import { Link } from "react-router";
import type { Route } from "./+types/use-cases-hub";
import { site } from "../config/site";
import { useCases } from "../../content/use-cases";
import { facts } from "../../content/facts";
import { Button, Card } from "../components/ui";
import { JsonLd, breadcrumbLd } from "../lib/seo";

const title = `What you can build on ${site.name}: dashboards, apps, websites and stores`;
const description = "What people run on Enterprised without writing code: dashboards, internal tools, web apps, business websites, online stores, consultant and local service sites, B2B catalogues and app landing pages.";
export const meta = (_: Route.MetaArgs) => [
	{ title },
	{ name: "description", content: description },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/use-cases` },
	{ property: "og:title", content: title },
	{ property: "og:description", content: description },
	{ property: "og:url", content: `https://${site.domain}/use-cases` },
	{ property: "og:type", content: "website" },
];
const tones = ["purple", "orange", "gray", "sand", "purple"] as const;

export default function UseCasesHub() {
	return (
		<section className="mx-auto max-w-[880px] px-4 py-10 md:py-16">
			<JsonLd data={breadcrumbLd(site.domain, [["Home", "/"], ["Use cases", "/use-cases"]])} />
			<p className="text-sm text-muted"><Link to="/" className="underline">Home</Link> / Use cases</p>
			<h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">What you can build and run on {site.name}</h1>
			<p className="mt-4 max-w-2xl text-lg text-muted">{facts.oneLine}</p>
			<ul className="mt-8 grid gap-4 sm:grid-cols-2">
				{useCases.map((u, i) => (
					<li key={u.slug}>
						<Card tone={tones[i % tones.length]} className="relative h-full transition-shadow hover:shadow-md">
							<h2 className="text-xl font-medium"><Link to={`/use-cases/${u.slug}`} className="after:absolute after:inset-0">{u.name}</Link></h2>
							<p className="mt-2 text-sm text-muted">{u.description}</p>
						</Card>
					</li>
				))}
			</ul>
			<div className="mt-10 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/dashboards" variant="secondary" size="lg">See the demo dashboards</Button></div>
		</section>
	);
}
