import { Link, data } from "react-router";
import type { Route } from "./+types/integration";
import { site } from "../config/site";
import { integrationBySlug, integrations } from "../../content/integrations";
import { IntegrationLogo } from "../components/integrations";
import { Accordion, Button, DiscordButton } from "../components/ui";
import { PostCta } from "../components/blog";
import { JsonLd, faqLd } from "../lib/seo";

export function loader({ params }: Route.LoaderArgs) {
	if (!integrationBySlug(params.slug)) throw data("Not found", { status: 404 });
	return { slug: params.slug };
}
export const meta = ({ params }: Route.MetaArgs) => {
	const i = integrationBySlug(params.slug);
	return i ? [
		{ title: `${i.name} + ${site.name}: ${i.category === "Payments" ? "accept payments on your online store" : `${i.category.toLowerCase()} for your online store`} | ${site.name}` },
		{ name: "description", content: i.lead },
		{ tagName: "link", rel: "canonical", href: `https://${site.domain}/integrations/${i.slug}` },
	] : [];
};

// Ghost-style integration page: the two logos together, then a card with the lead, what it does and numbered steps,
// and a sidebar with "On this page" and related integrations.
export default function IntegrationPage({ loaderData }: Route.ComponentProps) {
	const i = integrationBySlug(loaderData.slug)!;
	const soon = i.status === "soon";
	const related = integrations.filter((x) => x.slug !== i.slug && x.category === i.category).concat(integrations.filter((x) => x.category !== i.category && x.status === "available")).slice(0, 5);
	const faq = i.faq.map(([q, a]) => ({ q, a }));
	const url = `https://${site.domain}/integrations/${i.slug}`;
	const ld = { "@context": "https://schema.org", "@graph": [
		{ "@type": "HowTo", name: `How to connect ${i.name} to ${site.name}`, description: i.lead, step: i.steps.map(([name, text], n) => ({ "@type": "HowToStep", position: n + 1, name, text })) },
		{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Integrations", item: `https://${site.domain}/integrations` }, { "@type": "ListItem", position: 2, name: i.name, item: url }] }] };
	return (
		<section className="section wrap">
			<JsonLd data={ld} /><JsonLd data={faqLd(faq)} />
			<div className="text-center">
				<div className="flex items-center justify-center">
					<span className="grid size-24 place-items-center rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] ring-1 ring-black/5"><IntegrationLogo i={i} size={30} /></span>
					<span className="-ml-3 grid size-24 place-items-center rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] ring-1 ring-black/5"><img src="/logo.svg" alt="" className="size-11" /></span>
				</div>
				<h1 className="mt-6 text-4xl font-medium md:text-6xl">{i.name} + {site.name}</h1>
				<p className="mx-auto mt-3 max-w-xl text-lg text-muted md:text-xl">How to use {i.name} with your {site.name} store</p>
				{soon && <p className="mx-auto mt-4 inline-block rounded-full bg-[#ffeadd] px-4 py-1.5 text-sm font-medium text-[#cc3f00]">Coming soon: here's how it will work</p>}
			</div>
			<div className="mx-auto mt-12 grid max-w-[1100px] gap-10 rounded-[28px] border border-line bg-white p-6 md:p-12 lg:grid-cols-[minmax(0,1fr)_240px]">
				<div className="md md-article min-w-0">
					<p className="!mt-0 text-sm text-muted"><Link to="/integrations" className="!text-muted">Integrations</Link> / <span className="font-medium text-ink">{i.category}</span></p>
					<p className="text-xl text-muted md:text-2xl">{i.lead}</p>
					<h2 id="what-it-does">What it does</h2>
					<ul>{i.does.map((d) => <li key={d}>{d}</li>)}</ul>
					<h2 id="set-up">{soon ? "How it will work" : `Connect ${i.name}`}</h2>
					<ol className="!list-none !pl-0">{i.steps.map(([t, d], n) => (
						<li key={t} className="!my-6 flex gap-4">
							<span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-surface text-sm font-semibold">{n + 1}</span>
							<div><h3 className="!m-0">{t}</h3><p className="!mt-1">{d}</p></div>
						</li>))}</ol>
					<p className="btn-row">
						{soon ? <DiscordButton>Get notified on Discord</DiscordButton> : <Button href={site.signupUrl}>Start free</Button>}
						{i.docs && <Button href={i.docs} variant="secondary">Read the guide</Button>}
						<Button href="/pricing" variant="secondary">See pricing</Button>
					</p>
					<h2 id="questions">Questions</h2>
					<div className="text-base"><Accordion items={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} /></div>
				</div>
				<aside className="hidden lg:block">
					<div className="sticky top-24 space-y-8 text-sm">
						<nav aria-label="On this page"><p className="mb-2 font-semibold uppercase tracking-wide">On this page</p>
							{[["what-it-does", "What it does"], ["set-up", soon ? "How it will work" : "Connect"], ["questions", "Questions"]].map(([id, t]) => <a key={id} href={`#${id}`} className="block py-1 text-muted hover:text-ink">{t}</a>)}</nav>
						<div><p className="mb-3 font-semibold uppercase tracking-wide">You might also like</p>
							<ul className="space-y-3">{related.map((r) => <li key={r.slug}><Link to={`/integrations/${r.slug}`} className="flex items-center gap-3 text-muted hover:text-ink"><span className="grid w-12 shrink-0 place-items-center"><IntegrationLogo i={r} size={20} /></span>{r.name}</Link></li>)}</ul></div>
					</div>
				</aside>
			</div>
			<div className="mx-auto max-w-[1100px]"><PostCta /></div>
		</section>
	);
}
