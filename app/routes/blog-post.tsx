import { Link, data } from "react-router";
import type { Route } from "./+types/blog-post";
import { site } from "../config/site";
import { getPost, renderPost } from "../lib/blog.server";
import { Button } from "../components/ui";
import { JsonLd } from "../lib/seo";

export function loader({ params }: Route.LoaderArgs) {
	const p = getPost(params.slug);
	if (!p) throw data("Not found", { status: 404 });
	return { post: { slug: p.slug, title: p.title, description: p.description, date: p.date, author: p.author }, html: renderPost(p.body) };
}
export const meta = ({ data }: Route.MetaArgs) => data ? [
	{ title: `${data.post.title} | ${site.name}` },
	{ name: "description", content: data.post.description },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/blog/${data.post.slug}` },
] : [];

export default function Post({ loaderData: { post, html } }: Route.ComponentProps) {
	const url = `https://${site.domain}/blog/${post.slug}`;
	const ld = { "@context": "https://schema.org", "@graph": [
		{ "@type": "BlogPosting", headline: post.title, description: post.description, datePublished: post.date, author: { "@type": "Organization", name: site.name }, mainEntityOfPage: url },
		{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Blog", item: `https://${site.domain}/blog` }, { "@type": "ListItem", position: 2, name: post.title, item: url }] }] };
	return (
		<article className="section mx-auto max-w-[720px] px-4">
			<JsonLd data={ld} />
			<p className="text-sm text-muted"><Link to="/blog" className="underline">Blog</Link> / {post.date}</p>
			<h1 className="mt-2 text-3xl font-medium md:text-5xl">{post.title}</h1>
			<p className="mt-2 text-muted">By {post.author}</p>
			<div className="md mt-6" dangerouslySetInnerHTML={{ __html: html }} />
			<div className="mt-10 flex flex-wrap gap-3"><Button href={site.signupUrl} size="lg">Start free</Button><Button href="/compare" variant="secondary" size="lg">Compare costs</Button></div>
		</article>
	);
}
