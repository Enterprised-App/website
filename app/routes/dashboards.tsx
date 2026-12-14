import type { Route } from "./+types/dashboards";
import { site } from "../config/site";
import { Accordion, Button, TextLink } from "../components/ui";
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

// Each dashboard is the same admin, trimmed to what that kind of site needs. Each has its own demo address (DEMO_SITES in the app's workers/lib/demo.ts);
// the screenshots are of those demos (public/dashboards).
const DASHBOARDS = [
	{ title: "Store dashboard", url: `${site.demoUrl}/stores/enterprised-demo`, shot: "store", alt: "The store dashboard with products, orders, revenue and a setup checklist", cta: "Open an online store" },
	{ title: "B2B leads dashboard", url: "https://leads-demo.enterprised.app", shot: "leads", alt: "The B2B leads dashboard with enquiries counted by status", cta: "Open a lead website" },
	{ title: "Docs dashboard", url: "https://docs-demo.enterprised.app", shot: "docs", alt: "The docs dashboard listing documentation pages", cta: "Open a docs website" },
	{ title: "Blog dashboard", url: "https://blog-demo.enterprised.app", shot: "blog", alt: "The blog dashboard listing posts and drafts", cta: "Open a personal website" },
];

export default function Dashboards() {
	return (
		<>
			<JsonLd data={faqLd(faq)} />
			<section className="section wrap">
				<h1 className="max-w-3xl text-4xl font-medium md:text-5xl">Admin dashboards for stores and websites</h1>
				<p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">Every site on {site.name} comes with its own admin dashboard, built for what that site does, and you can <TextLink href="/features/dashboard">arrange a store dashboard your way</TextLink>. Pick the kind of site you run, or open the live demo to see one.</p>
				<div className="mt-10 grid gap-4 sm:grid-cols-2">
					{DASHBOARDS.map((d) => (
						<article key={d.title} className="group relative flex flex-col gap-3 rounded-card bg-surface p-4 transition-shadow hover:shadow-[0_0_0_1px_rgb(0_0_0/.1),0_12px_32px_-16px_rgb(0_0_0/.35)]">
							<img src={`/dashboards/${d.shot}.jpg`} alt={d.alt} width="1440" height="900" loading="lazy" className="aspect-[16/10] w-full rounded-lg object-cover object-top shadow-[0_0_0_1px_rgb(0_0_0/.08)]" />
							<h2 className="text-[20px] font-medium"><a href={d.url} className="after:absolute after:inset-0 group-hover:underline">{d.title}</a></h2>
							<div className="relative z-10 flex flex-wrap items-center gap-x-4 gap-y-2">
								<Button href={d.url}>Try the demo</Button>
								<a href={site.signupUrl} className="font-medium hover:underline">{d.cta}</a>
							</div>
						</article>
					))}
				</div>
				<div className="mt-10 flex flex-wrap gap-3">
					<Button href={site.demoUrl} size="lg">See all demo sites</Button>
					<Button href="/pricing" variant="secondary" size="lg">See plans</Button>
				</div>
				<p className="mt-6 text-muted">See everything the admin does on the <TextLink href="/features">features page</TextLink>, or start from a <TextLink href="/templates">template</TextLink>.</p>
			</section>
			<section className="section wrap prose-w" aria-labelledby="faq">
				<h2 id="faq" className="mb-6 text-3xl font-medium">Frequently asked questions</h2>
				<Accordion name="faq" items={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
			</section>
		</>
	);
}
