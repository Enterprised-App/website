import type { Route } from "./+types/dashboards";
import { site } from "../config/site";
import { Accordion, Button, Card, TextLink } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Admin dashboards for stores and websites | ${site.name}` },
	{ name: "description", content: `One admin dashboard for each kind of site: orders and products for a store, enquiries for a B2B lead website, posts for a blog, pages for a docs website. Try the live demo.` },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/dashboards` },
];

const faq = [
	{ q: "What is an admin dashboard?", a: "It is the private screen where you run your site: add products or pages, read orders or enquiries, and change settings. Each site you open on Enterprised gets its own." },
	{ q: "Can I try a dashboard before I sign up?", a: "Yes. The live demo is a read-only admin with sample data, so you can open it and look around. Changes are turned off." },
	{ q: "Can Claude or Codex use the dashboard?", a: "Yes. The same admin is open to Claude, Codex and your own agents, so they can do what you can do from the screen." },
	{ q: "Can I run more than one dashboard?", a: "Yes. One account can run several sites, and each has its own dashboard." },
];

// Each dashboard is the same admin, trimmed to what that kind of site needs. The demo stores are seeded in the app (scripts/demo-seed.sql).
const DASHBOARDS = [
	{ tone: "purple" as const, title: "Store dashboard", demo: "enterprised-demo", text: "Orders, products, customers, discounts and coupons, shipments and reviews, with reports by location and SEO tools.", cta: "Open an online store" },
	{ tone: "orange" as const, title: "B2B leads dashboard", demo: "enterprised-demo-leads", text: "Every form fill lands in one list with a status, from new to won. Plus your cities and services pages, and site settings.", cta: "Open a lead website" },
	{ tone: "purple" as const, title: "Docs dashboard", demo: "enterprised-demo-docs", text: "Write documentation pages in the editor and they appear on a Fumadocs site with a sidebar, search and a table of contents. Group pages with a tag.", cta: "Open a docs website" },
	{ tone: "sand" as const, title: "Blog dashboard", demo: "enterprised-demo-blog", text: "Your pages and blog posts, drafts and published, with SEO settings. Contact form enquiries arrive in the same place.", cta: "Open a personal website" },
];

export default function Dashboards() {
	return (
		<>
			<JsonLd data={faqLd(faq)} />
			<section className="section wrap">
				<h1 className="max-w-3xl text-4xl font-medium md:text-5xl">Admin dashboards for stores and websites</h1>
				<p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">Every site on {site.name} comes with its own admin dashboard, built for what that site does. Pick the kind of site you run, or open the live demo to see one.</p>
				<div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
					{DASHBOARDS.map((d) => (
						<Card key={d.title} tone={d.tone} className="flex flex-col items-start gap-2">
							<h2 className="text-[20px] font-medium">{d.title}</h2>
							<p className="text-muted">{d.text}</p>
							<div className="mt-auto flex flex-wrap gap-2 pt-4"><Button href={`${site.demoUrl}/stores/${d.demo}`}>Try the demo</Button><Button href={site.signupUrl} variant="secondary">{d.cta}</Button></div>
						</Card>
					))}
				</div>
				<div className="mt-10 flex flex-wrap gap-3">
					<Button href={site.demoUrl} size="lg">See all demo sites</Button>
					<Button href="/pricing" variant="secondary" size="lg">See plans</Button>
				</div>
				<p className="mt-6 text-muted">See everything the admin does on the <TextLink href="/features">features page</TextLink>, or start from a <TextLink href="/themes">template</TextLink>.</p>
			</section>
			<section className="section wrap prose-w" aria-labelledby="faq">
				<h2 id="faq" className="mb-6 text-3xl font-medium">Frequently asked questions</h2>
				<Accordion name="faq" items={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
			</section>
		</>
	);
}
