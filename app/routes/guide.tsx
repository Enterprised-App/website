import { data } from "react-router";
import type { Route } from "./+types/guide";
import { site } from "../config/site";
import { faqOf, readingTime, renderPost } from "../lib/blog.server";
import { getGuide } from "../lib/guides.server";
import { JsonLd, faqLd } from "../lib/seo";

export function loader({ params }: Route.LoaderArgs) {
	const g = getGuide(params.slug);
	if (!g) throw data("Not found", { status: 404 });
	// the blog's automatic store sign-up block does not belong on a developer guide
	const { html, toc } = renderPost(g.body);
	return { guide: { slug: g.slug, title: g.title, seoTitle: g.seoTitle, description: g.description, date: g.date, author: g.author }, html: html.replace(/<div data-embed="cta"><\/div>/g, ""), toc, faq: faqOf(g.body), minutes: readingTime(g.body) };
}
export const meta = ({ data }: Route.MetaArgs) => data ? [
	{ title: `${data.guide.seoTitle} | ${site.name}` },
	{ name: "description", content: data.guide.description },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/guides/${data.guide.slug}` },
	{ property: "og:type", content: "article" },
	{ property: "og:title", content: data.guide.seoTitle },
	{ property: "og:description", content: data.guide.description },
] : [];

export default function Guide({ loaderData: { guide, html, toc, faq, minutes } }: Route.ComponentProps) {
	const url = `https://${site.domain}/guides/${guide.slug}`;
	const ld = { "@context": "https://schema.org", "@graph": [
		{ "@type": "Article", headline: guide.title, description: guide.description, datePublished: guide.date, dateModified: guide.date, author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name, logo: `https://${site.domain}/logo.svg` }, mainEntityOfPage: url },
		{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Guides" }, { "@type": "ListItem", position: 2, name: guide.title, item: url }] }] };
	return (
		<article className="section wrap">
			<JsonLd data={ld} />{faq.length > 0 && <JsonLd data={faqLd(faq)} />}
			<header className="mx-auto max-w-[860px]">
				<p className="text-sm text-muted">Guide · {guide.date} · {minutes} min read</p>
				<h1 className="mt-3 text-4xl font-medium tracking-tight md:text-5xl">{guide.title}</h1>
				<p className="mt-4 text-lg text-muted md:text-xl">{guide.description}</p>
			</header>
			<div className="mx-auto mt-12 grid max-w-[1100px] gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
				<div className="md md-article min-w-0" dangerouslySetInnerHTML={{ __html: html }} />
				{toc.length > 1 && <aside className="hidden lg:block"><nav aria-label="On this page" className="sticky top-24"><p className="mb-2 text-sm font-semibold">On this page</p>
					<ul className="space-y-1.5 border-l border-line text-sm">{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="-ml-px block border-l border-transparent pl-3 text-muted hover:border-[#ff4f01] hover:text-ink">{t.text}</a></li>)}</ul></nav></aside>}
			</div>
		</article>
	);
}
