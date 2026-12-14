import { Fragment } from "react";
import { Link, data } from "react-router";
import type { Route } from "./+types/blog-post";
import { site } from "../config/site";
import { faqOf, getPost, readingTime, relatedTo, renderPost } from "../lib/blog.server";
import { EMBEDS, PostCover, PostCta } from "../components/blog";
import { Button } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";

export function loader({ params }: Route.LoaderArgs) {
	const p = getPost(params.slug);
	if (!p) throw data("Not found", { status: 404 });
	const { html, toc } = renderPost(p.body);
	return {
		post: { slug: p.slug, title: p.title, description: p.description, date: p.date, author: p.author },
		html, toc, faq: faqOf(p.body), minutes: readingTime(p.body), related: relatedTo(p.slug),
	};
}
export const meta = ({ data }: Route.MetaArgs) => data ? [
	{ title: `${data.post.title} | ${site.name}` },
	{ name: "description", content: data.post.description },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/blog/${data.post.slug}` },
	{ property: "og:type", content: "article" },
	{ property: "og:title", content: data.post.title },
	{ property: "og:description", content: data.post.description },
] : [];

export default function Post({ loaderData: { post, html, toc, faq, minutes, related } }: Route.ComponentProps) {
	const url = `https://${site.domain}/blog/${post.slug}`;
	const ld = { "@context": "https://schema.org", "@graph": [
		{ "@type": "BlogPosting", headline: post.title, description: post.description, datePublished: post.date, author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name, logo: `https://${site.domain}/logo.svg` }, mainEntityOfPage: url },
		{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Blog", item: `https://${site.domain}/blog` }, { "@type": "ListItem", position: 2, name: post.title, item: url }] }] };
	// split the body on embed placeholders: even parts are HTML, odd parts are embed names
	const parts = html.split(/<div data-embed="(\w+)"><\/div>/);
	return (
		<>
			<div className="read-progress" aria-hidden><i /><i /><i /><i /></div>
			<article className="section wrap">
				<JsonLd data={ld} />{faq.length > 0 && <JsonLd data={faqLd(faq)} />}
				<header className="mx-auto max-w-[860px]">
					<p className="text-sm text-muted"><Link to="/blog" className="underline">Blog</Link> · {post.date} · {minutes} min read</p>
					<h1 className="mt-3 text-4xl font-medium tracking-tight md:text-6xl">{post.title}</h1>
					<p className="mt-4 text-lg text-muted md:text-xl">{post.description}</p>
					<div className="mt-8"><PostCover slug={post.slug} title={post.title} minutes={minutes} big /></div>
				</header>
				<div className="mx-auto mt-12 grid max-w-[1100px] gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
					<div className="md md-article min-w-0">
						{parts.map((part, i) => i % 2
							? <Fragment key={i}>{EMBEDS[part]?.()}</Fragment>
							: <div key={i} dangerouslySetInnerHTML={{ __html: part }} />)}
					</div>
					<aside className="hidden lg:block">
						<div className="sticky top-24 space-y-6">
							{toc.length > 1 && <nav aria-label="On this page"><p className="mb-2 text-sm font-semibold">On this page</p>
								<ul className="space-y-1.5 border-l border-line text-sm">{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="-ml-px block border-l border-transparent pl-3 text-muted hover:border-[#ff4f01] hover:text-ink">{t.text}</a></li>)}</ul></nav>}
							<div className="rounded-card bg-[var(--panel)] p-5">
								<img src="/logo.svg" alt="" className="size-8" />
								<p className="mt-3 font-medium">Build your store on {site.name}</p>
								<p className="mt-1 text-sm text-muted">Free plan with enough usage to test the platform. Never a % of your sales.</p>
								<div className="mt-4 flex flex-col gap-2"><Button href={site.signupUrl}>Start free</Button><Button href={site.loginUrl} variant="secondary">Sign in</Button></div>
							</div>
						</div>
					</aside>
				</div>
				<div className="mx-auto max-w-[1100px]">
					<PostCta>Ready to start selling?</PostCta>
					{related.length > 0 && <section aria-labelledby="related">
						<h2 id="related" className="text-2xl font-medium md:text-3xl">Related guides</h2>
						<ul className="mt-8 grid gap-8 md:grid-cols-3">{related.map((r) => (
							<li key={r.slug} className="relative">
								<PostCover slug={r.slug} title={r.title} />
								<h3 className="mt-5 text-xl font-medium leading-snug"><Link to={`/blog/${r.slug}`} className="after:absolute after:inset-0">{r.title}</Link></h3>
								<p className="mt-2 line-clamp-3 text-base leading-relaxed text-muted">{r.description}</p>
							</li>))}</ul>
					</section>}
				</div>
			</article>
		</>
	);
}
