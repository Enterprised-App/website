import { data } from "react-router";
import type { Route } from "./+types/templates-group";
import { site } from "../config/site";
import { ThemeCard } from "../components/themes";
import { Button, TextLink } from "../components/ui";
import { JsonLd } from "../lib/seo";
import { GROUPS, groupOf, themes, type Group } from "../lib/themes";

export function loader({ params }: Route.LoaderArgs) {
	if (!(params.group in GROUPS)) throw data("Not found", { status: 404 });
	return { group: params.group as Group };
}

export const meta = ({ data }: Route.MetaArgs) => data ? [
	{ title: `${GROUPS[data.group].title} | ${site.name}` },
	{ name: "description", content: GROUPS[data.group].intro },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/${data.group}/templates` },
] : [];

export default function TemplatesGroup({ loaderData: { group } }: Route.ComponentProps) {
	const g = GROUPS[group];
	const list = themes.filter((t) => groupOf(t) === group);
	const ld = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: list.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: `https://${site.domain}/templates/${t.slug}` })) };
	return (
		<section className="section mx-auto max-w-[1200px] px-4">
			<JsonLd data={ld} />
			<h1 className="max-w-3xl text-4xl font-medium md:text-5xl">{g.title}</h1>
			<p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{g.intro}</p>
			{list.length ? (
				<ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">{list.map((t) => <li key={t.slug} className="flex"><ThemeCard t={t} /></li>)}</ul>
			) : (
				<p className="mt-10 max-w-xl rounded-card bg-surface p-6">There are no {g.name.toLowerCase()} templates yet. Tell us what you need on the <TextLink href="/contact">contact page</TextLink>.</p>
			)}
			<div className="mt-10 flex flex-wrap gap-3">
				<Button href={site.signupUrl} size="lg">Start free trial</Button>
				<Button href="/templates" variant="secondary" size="lg">All templates</Button>
			</div>
			<p className="mt-6 text-muted">Compare <TextLink href="/pricing">plans</TextLink> or see the <TextLink href="/dashboards">admin dashboards</TextLink>.</p>
		</section>
	);
}
