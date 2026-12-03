import { Link } from "react-router";
import type { Route } from "./+types/blog";
import { site } from "../config/site";
import { posts } from "../lib/blog.server";
import { Eyebrow } from "../components/bits";
import { Card } from "../components/ui";

export function loader() {
	return { posts: posts.map(({ slug, title, description, date }) => ({ slug, title, description, date })) };
}
export const meta = (_: Route.MetaArgs) => [
	{ title: `Blog | ${site.name} online store builder` },
	{ name: "description", content: "Guides for Indian online sellers: platforms, GST, COD, shipping and agent-friendly stores." },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/blog` },
];

export default function Blog({ loaderData }: Route.ComponentProps) {
	return (
		<section className="section mx-auto max-w-[960px] px-4">
			<Eyebrow>Blog</Eyebrow>
			<h1 className="text-4xl font-medium md:text-5xl">Blog</h1>
			<p className="mt-3 max-w-2xl text-lg text-muted">Guides for Indian online sellers.</p>
			<ul className="mt-8 grid gap-3 sm:grid-cols-2">
				{loaderData.posts.map((p) => (
					<li key={p.slug}>
						<Card tone="sand" className="relative h-full">
							<p className="text-sm text-muted">{p.date}</p>
							<h2 className="mt-1 text-[18px] font-medium"><Link to={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h2>
							<p className="mt-2 text-muted">{p.description}</p>
						</Card>
					</li>
				))}
			</ul>
		</section>
	);
}
