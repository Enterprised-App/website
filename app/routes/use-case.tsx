import { Link, data } from "react-router";
import type { Route } from "./+types/use-case";
import { site } from "../config/site";
import { useCaseBySlug, useCases } from "../../content/use-cases";
import { Heading } from "../components/compare-ui";
import { Accordion, Button, Callout, Card } from "../components/ui";
import { JsonLd, breadcrumbLd, faqLd } from "../lib/seo";
import { CostEstimate } from "../components/cost-estimate";
import { FreeThemes } from "../components/free-themes";

export function loader({ params }: Route.LoaderArgs) {
	if (!useCaseBySlug(params.slug)) throw data("Not found", { status: 404 });
	return { slug: params.slug };
}
export const meta = ({ params }: Route.MetaArgs) => {
	const u = useCaseBySlug(params.slug);
	if (!u) return [];
	const url = `https://${site.domain}/use-cases/${u.slug}`;
	const title = `${u.metaTitle} | ${site.name}`;
	return [
		{ title },
		{ name: "description", content: u.description },
		{ tagName: "link", rel: "canonical", href: url },
		{ property: "og:title", content: title },
		{ property: "og:description", content: u.description },
		{ property: "og:url", content: url },
		{ property: "og:type", content: "website" },
	];
};
const tones = ["purple", "orange", "gray", "sand"] as const;

export default function UseCase({ loaderData }: Route.ComponentProps) {
	const u = useCaseBySlug(loaderData.slug)!;
	const faq = u.faq.map(([q, a]) => ({ q, a }));
	return (
		<article className="mx-auto max-w-[880px] px-4 py-10 md:py-16">
			<JsonLd data={breadcrumbLd(site.domain, [["Home", "/"], ["Use cases", "/use-cases"], [u.name, `/use-cases/${u.slug}`]])} />
			<JsonLd data={faqLd(faq)} />
			<p className="text-sm text-muted"><Link to="/" className="underline">Home</Link> / <Link to="/use-cases" className="underline">Use cases</Link> / {u.name}</p>
			<h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">{u.h1}</h1>
			<p className="mt-4 max-w-2xl text-lg text-muted">{u.description}</p>
			<div className="mt-6 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/pricing" variant="secondary" size="lg">See pricing</Button></div>

			<Heading title={u.whoHeading ?? "Who this is for"} />
			<p className="max-w-2xl">{u.forWho}</p>

			<Heading title="What you would type" sub="A real example, in plain words." />
			<blockquote className="rounded-card border border-line bg-surface p-4 text-lg sm:p-6">{u.prompt}</blockquote>
			<p className="mt-3 text-sm text-muted">{u.promptNote}</p>

			<Heading title={u.resultTitle ?? "What you get"} />
			<ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
				{u.result.map(([t, d], i) => <li key={t}><Card tone={tones[i % 4]} className="h-full"><h3 className="font-medium">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></Card></li>)}
			</ul>
			{u.image && (
				<figure className="mt-6">
					<img src={u.image.src} alt={u.image.alt} width="1440" height="900" loading="lazy" className="aspect-[16/10] w-full rounded-lg object-cover object-top shadow-[0_0_0_1px_rgb(0_0_0/.08)]" />
					<figcaption className="mt-2 text-sm text-muted">{u.image.caption} <a href={u.image.demoUrl} className="underline">Open the demo</a></figcaption>
				</figure>
			)}

			{u.sections?.map(([t, d]) => <section key={t}><Heading title={t} /><p className="max-w-2xl">{d}</p></section>)}

			<Heading title="What you can manage afterwards" />
			<ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
				{u.manage.map(([t, d], i) => <li key={t}><Card tone={tones[(i + 2) % 4]} className="h-full"><h3 className="font-medium">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></Card></li>)}
			</ul>

			{u.themes && <><Heading title="Free templates to start from" sub="Pick one, then change it by describing what you want to your own AI agent, or in the admin." /><FreeThemes slugs={u.themes} /></>}
			{u.cost && <><Heading title="What it will cost" sub="Move the slider or switch plan type. This uses the same prices as the pricing page." /><CostEstimate kind={u.cost} /></>}

			<Heading title="What is not supported yet" />
			<Callout variant="warning">
				<ul className="mt-1 list-disc space-y-1 pl-5">{u.limits.map((l) => <li key={l}>{l}</li>)}</ul>
			</Callout>

			<Heading title="Frequently asked questions" />
			<Accordion items={faq.map((q) => ({ q: q.q, a: <p>{q.a}</p> }))} />

			<Heading title="Keep reading" />
			<ul className="flex flex-wrap gap-2">{u.related.map(([label, href]) => <li key={href}><Link to={href} className="inline-block rounded-full bg-surface px-4 py-2 hover:bg-black/5">{label}</Link></li>)}</ul>
			<p className="mt-6 text-sm text-muted">Other uses: {useCases.filter((x) => x.slug !== u.slug).map((x, i) => <span key={x.slug}>{i ? ", " : ""}<Link to={`/use-cases/${x.slug}`} className="underline">{x.name}</Link></span>)}.</p>
			<div className="mt-8 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/pricing" variant="secondary" size="lg">See pricing</Button></div>
		</article>
	);
}
