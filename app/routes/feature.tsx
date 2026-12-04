import { Link, data } from "react-router";
import type { Route } from "./+types/feature";
import { site } from "../config/site";
import { featureBySlug, features } from "../../content/features";
import { getPost } from "../lib/blog.server";
import { Heading } from "../components/compare-ui";
import { Accordion, Button, Card } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";

export function loader({ params }: Route.LoaderArgs) {
	const f = featureBySlug(params.slug);
	if (!f) throw data("Not found", { status: 404 });
	return { slug: f.slug, posts: f.posts.map((s) => getPost(s)).filter((p) => !!p).map((p) => ({ slug: p.slug, title: p.title })) };
}
export const meta = ({ params }: Route.MetaArgs) => {
	const f = featureBySlug(params.slug);
	return f ? [
		{ title: `${f.metaTitle} | ${site.name}` },
		{ name: "description", content: f.description },
		{ tagName: "link", rel: "canonical", href: `https://${site.domain}/features/${f.slug}` },
	] : [];
};
const tones = ["purple", "orange", "gray", "sand"] as const;

export default function Feature({ loaderData }: Route.ComponentProps) {
	const f = featureBySlug(loaderData.slug)!;
	const url = `https://${site.domain}/features/${f.slug}`;
	const faq = f.faq.map(([q, a]) => ({ q, a }));
	const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Features", item: `https://${site.domain}/features` }, { "@type": "ListItem", position: 2, name: f.name, item: url }] };
	return (
		<article className="mx-auto max-w-[880px] px-4 py-10 md:py-16">
			<JsonLd data={ld} /><JsonLd data={faqLd(faq)} />
			<p className="text-sm text-muted"><Link to="/features" className="underline">Features</Link> / {f.name}</p>
			<h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">{f.h1}</h1>
			<p className="mt-4 max-w-2xl text-lg text-muted">{f.intro}</p>
			<div className="mt-6 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/pricing" variant="secondary" size="lg">See pricing</Button></div>
			<Heading title="What you get" />
			<ul className="grid grid-cols-2 gap-3 sm:gap-4">
				{f.points.map(([t, d], i) => <li key={t}><Card tone={tones[i % 4]} className="h-full"><h3 className="font-medium">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></Card></li>)}
			</ul>
			<Heading title="How to set it up" />
			<ol className="list-decimal space-y-2 pl-5">{f.steps.map((s) => <li key={s}>{s}</li>)}</ol>
			<Heading title="Questions" />
			<Accordion items={faq.map((q) => ({ q: q.q, a: <p>{q.a}</p> }))} />
			{loaderData.posts.length > 0 && <>
				<Heading title="Guides" />
				<ul className="space-y-2">{loaderData.posts.map((p) => <li key={p.slug}><Link to={`/blog/${p.slug}`} className="underline">{p.title}</Link></li>)}</ul>
			</>}
			<Heading title="More features" />
			<ul className="flex flex-wrap gap-2">{features.filter((x) => x.slug !== f.slug).map((x) => <li key={x.slug}><Link to={`/features/${x.slug}`} className="inline-block rounded-full bg-surface px-4 py-2 hover:bg-black/5">{x.name}</Link></li>)}</ul>
		</article>
	);
}
