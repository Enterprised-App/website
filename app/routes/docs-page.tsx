import { Link, data, redirect, useLocation } from "react-router";
import { useEffect, useState } from "react";
import type { Route } from "./+types/docs-page";
import { docs, getDoc, render, tree } from "../lib/docs.server";
import { site } from "../config/site";
import redirects from "../../content/redirects.json";
import { Feedback, CopyMarkdown, DocsSearchBox, SearchPalette } from "../components/docs";
import { JsonLd } from "../lib/seo";
import { GeistChevronLeft, GeistChevronRight } from "../components/icons/geist";

export function loader({ params }: Route.LoaderArgs) {
	const slug = params["*"].replace(/\/$/, "");
	const to = (redirects as Record<string, string>)[`/docs/${slug}`];
	if (to) throw redirect(to, 301);
	if (slug.endsWith(".md")) {
		const d = getDoc(slug.slice(0, -3));
		if (!d) throw data("Not found", { status: 404 });
		throw new Response(d.raw, { headers: { "content-type": "text/markdown; charset=utf-8" } });
	}
	const d = getDoc(slug);
	if (!d) throw data("Not found", { status: 404 });
	const i = docs.indexOf(d);
	const { html, toc } = render(d.body);
	return {
		d: { slug: d.slug, title: d.title, description: d.description, group: d.group, lastReviewed: d.lastReviewed, raw: d.raw }, html, toc,
		prev: docs[i - 1] && { slug: docs[i - 1].slug, title: docs[i - 1].title }, next: docs[i + 1] && { slug: docs[i + 1].slug, title: docs[i + 1].title },
		tree,
	};
}
export const meta = ({ data }: Route.MetaArgs) => data ? [{ title: `${data.d.title} | ${site.name} Docs` }, { name: "description", content: data.d.description }] : [];

export default function DocsPage({ loaderData: { d, html, toc, prev, next, tree } }: Route.ComponentProps) {
	const [menu, setMenu] = useState(false);
	const { pathname } = useLocation();
	useEffect(() => setMenu(false), [pathname]);
	const ld = { "@context": "https://schema.org", "@graph": [
		{ "@type": "Article", headline: d.title, description: d.description, dateModified: d.lastReviewed },
		{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Docs", item: `https://${site.domain}/docs` }, { "@type": "ListItem", position: 2, name: d.group }, { "@type": "ListItem", position: 3, name: d.title }] }] };
	const nav = (
		<nav aria-label="Docs" className="space-y-3 text-sm">
			{tree.map((g) => (
				<details key={g.group} open={g.pages.some((p) => p.slug === d.slug)}><summary className="min-h-8 cursor-pointer font-bold">{g.group}</summary>
					<ul className="mt-1 border-l border-line pl-3">{g.pages.map((p) => <li key={p.slug}><Link to={`/docs/${p.slug}`} aria-current={p.slug === d.slug ? "page" : undefined} className="block py-1 aria-[current=page]:font-bold aria-[current=page]:text-accent-text">{p.title}</Link></li>)}</ul></details>
			))}
		</nav>
	);
	return (
		<div className="wrap grid gap-8 py-8 lg:grid-cols-[240px_minmax(0,720px)_200px]">
			<JsonLd data={ld} /><SearchPalette />
			<div className="lg:hidden"><button aria-expanded={menu} onClick={() => setMenu(!menu)} className="min-h-11 rounded-full border border-line px-4">Docs menu</button>{menu && <div className="mt-2">{nav}</div>}</div>
			<aside className="hidden lg:block"><div className="sticky top-20 max-h-[calc(100vh-6rem)] space-y-3 overflow-auto"><DocsSearchBox />{nav}</div></aside>
			<article>
				<p className="text-sm text-muted"><Link to="/docs" className="underline">Docs</Link> / {d.group}</p>
				<h1 className="mt-1 text-2xl sm:text-4xl font-bold">{d.title}</h1>
				<p className="mt-1 text-lg text-muted">{d.description}</p>
				<p className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted">Last reviewed {d.lastReviewed} <CopyMarkdown md={d.raw} /></p>
				<div className="md mt-4" dangerouslySetInnerHTML={{ __html: html }} />
				<div className="mt-8"><Feedback page={d.slug} /></div>
				<p className="mt-4 text-sm"><a className="underline" href={`${site.docsRepoUrl}/edit/main/content/docs/${d.slug}.md`}>Edit this page</a></p>
				<div className="mt-8 flex justify-between gap-4">
					{prev ? <Link to={`/docs/${prev.slug}`} className="inline-flex items-center gap-1 underline"><GeistChevronLeft className="size-3.5 shrink-0" />{prev.title}</Link> : <span />}
					{next && <Link to={`/docs/${next.slug}`} className="inline-flex items-center gap-1 underline">{next.title}<GeistChevronRight className="size-3.5 shrink-0" /></Link>}</div>
			</article>
			<aside className="hidden lg:block"><nav aria-label="On this page" className="sticky top-20 text-sm"><p className="font-bold">On this page</p>
				<ul className="mt-2 space-y-1">{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="text-muted hover:text-accent-text">{t.text}</a></li>)}</ul></nav></aside>
		</div>
	);
}
