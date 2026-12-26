import { Link } from "react-router";
import type { Route } from "./+types/in";
import { site } from "../config/site";
import { posts } from "../lib/blog.server";
import { Button, TextLink } from "../components/ui";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Enterprised for India: GST and Indian checkout | ${site.name}` },
	{ name: "description", content: "Guides for Indian businesses and customers: GST invoices, HSN codes and GSTR-1, and getting paid with Razorpay or Cashfree." },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/in` },
];

// India-only articles: the GST page, and any blog post written for Indian businesses.
export function loader() {
	return { articles: posts.filter((p) => /\bGST\b|India|Razorpay|Cashfree/i.test(`${p.title} ${p.description}`)).map((p) => ({ slug: p.slug, title: p.title, description: p.description })) };
}

export default function India({ loaderData: { articles } }: Route.ComponentProps) {
	return (
		<section className="section wrap">
			<h1 className="max-w-3xl text-4xl font-medium md:text-5xl">Enterprised for India</h1>
			<p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">Guides for Indian businesses and customers. Everything here is about GST and how things work in India. The rest of the site is for everyone.</p>
			<ul className="mt-10 grid gap-8 md:grid-cols-3">
				<li className="relative"><h2 className="text-xl font-medium leading-snug"><Link to="/in/gst" className="after:absolute after:inset-0">GST invoices for online stores</Link></h2><p className="mt-2 text-muted">HSN codes, the CGST, SGST and IGST split, credit notes and GSTR-1.</p></li>
				<li className="relative"><h2 className="text-xl font-medium leading-snug"><Link to="/in/online-store-starter-kit" className="after:absolute after:inset-0">How to start an online store in India</Link></h2><p className="mt-2 text-muted">The guides in the order a new seller needs them, with a printable checklist.</p></li>
				{articles.map((a) => <li key={a.slug} className="relative"><h2 className="text-xl font-medium leading-snug"><Link to={`/blog/${a.slug}`} className="after:absolute after:inset-0">{a.title}</Link></h2><p className="mt-2 line-clamp-3 text-muted">{a.description}</p></li>)}
			</ul>
			<div className="mt-10 flex flex-wrap gap-3">
				<Button href={site.signupUrl} size="lg">Start free</Button>
				<Button href="/pricing" variant="secondary" size="lg">See plans</Button>
			</div>
			<p className="mt-6 text-muted">Looking for something else? Browse the <TextLink href="/blog">blog</TextLink> or the <TextLink href="/features">features</TextLink>.</p>
		</section>
	);
}
