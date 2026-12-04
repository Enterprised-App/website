import { Link } from "react-router";
import type { Route } from "./+types/blog";
import { site } from "../config/site";
import { posts, readingTime } from "../lib/blog.server";
import { Eyebrow } from "../components/bits";
import { PostCover, PostCta } from "../components/blog";

export function loader() {
	return { posts: posts.map(({ slug, title, description, date, body }) => ({ slug, title, description, date, minutes: readingTime(body) })) };
}
export const meta = (_: Route.MetaArgs) => [
	{ title: `Blog: guides for Indian online sellers | ${site.name}` },
	{ name: "description", content: "Guides for Indian online sellers: starting a store, ecommerce platforms, Shopify alternatives, SEO, GST, COD, payments and shipping." },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/blog` },
];

export default function Blog({ loaderData }: Route.ComponentProps) {
	const [first, ...rest] = loaderData.posts;
	return (
		<section className="section wrap">
			<Eyebrow>Blog</Eyebrow>
			<h1 className="text-4xl font-medium md:text-5xl">Guides for Indian online sellers</h1>
			<p className="mt-4 max-w-2xl text-lg text-muted md:text-xl">How to start, run and grow an online store in India: platforms and costs, SEO, GST, payments, COD and shipping.</p>
			{first && <div className="relative mt-10 grid items-center gap-6 md:grid-cols-2">
				<PostCover slug={first.slug} title={first.title} minutes={first.minutes} big />
				<div><p className="text-sm text-muted">{first.date}</p>
					<h2 className="mt-2 text-2xl font-medium md:text-4xl"><Link to={`/blog/${first.slug}`} className="after:absolute after:inset-0">{first.title}</Link></h2>
					<p className="mt-3 text-lg text-muted">{first.description}</p></div>
			</div>}
			<ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
				{rest.map((p) => (
					<li key={p.slug} className="relative">
						<PostCover slug={p.slug} title={p.title} minutes={p.minutes} />
						<p className="mt-3 text-sm text-muted">{p.date}</p>
						<h2 className="mt-1 text-lg font-medium"><Link to={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h2>
						<p className="mt-1 line-clamp-2 text-muted">{p.description}</p>
					</li>
				))}
			</ul>
			<PostCta />
		</section>
	);
}
