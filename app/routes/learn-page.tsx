import { Link, data } from "react-router";
import type { Route } from "./+types/learn-page";
import { site } from "../config/site";
import { termBySlug, terms } from "../../content/learn";
import { Heading } from "../components/compare-ui";
import { Accordion, Button, Callout } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";

export function loader({ params }: Route.LoaderArgs) {
	if (!termBySlug(params.slug)) throw data("Not found", { status: 404 });
	return { slug: params.slug };
}
export const meta = ({ params }: Route.MetaArgs) => {
	const t = termBySlug(params.slug);
	return t ? [
		{ title: `What is ${t.term}? | ${site.name}` },
		{ name: "description", content: t.answer.slice(0, 155) },
		{ tagName: "link", rel: "canonical", href: `https://${site.domain}/learn/${params.slug}` },
	] : [];
};

export default function LearnPage({ loaderData }: Route.ComponentProps) {
	const t = termBySlug(loaderData.slug)!;
	const url = `https://${site.domain}/learn/${t.slug}`;
	const ld = { "@context": "https://schema.org", "@graph": [
		{ "@type": "DefinedTerm", name: t.term, description: t.answer, url, inDefinedTermSet: `https://${site.domain}/learn` },
		{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Learn", item: `https://${site.domain}/learn` }, { "@type": "ListItem", position: 2, name: t.term, item: url }] }] };
	const faq = t.faq.map(([q, a]) => ({ q, a }));
	return (
		<article className="mx-auto max-w-[720px] px-4 py-10 md:py-16">
			<JsonLd data={ld} /><JsonLd data={faqLd(faq)} />
			<p className="text-sm text-muted"><Link to="/learn" className="underline">Learn</Link> / {t.term}</p>
			<h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">What is {t.term}?</h1>
			<p className="mt-4 text-lg">{t.answer}</p>
			{t.body.map((p) => <p key={p} className="mt-4 text-muted">{p}</p>)}
			<Heading title={`${t.term} in Enterprised`} />
			<p>{t.inApp}</p>
			<div className="mt-6"><Callout variant="info">Tax and legal rules change. Confirm your own case with your CA, CPA or CFA.</Callout></div>
			<Heading title="Questions" />
			<Accordion items={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
			<Heading title="Related" />
			<ul className="flex flex-wrap gap-2">{t.related.map((s) => { const r = terms.find((x) => x.slug === s)!; return <li key={s}><Link to={`/learn/${s}`} className="inline-block rounded-full bg-surface px-4 py-2 hover:bg-black/5">{r.term}</Link></li>; })}</ul>
			<div className="mt-10 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/in/gst" variant="secondary" size="lg">GST features</Button></div>
		</article>
	);
}
