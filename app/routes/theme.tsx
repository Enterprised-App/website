import { useState } from "react";
import { data } from "react-router";
import type { Route } from "./+types/theme";
import { site } from "../config/site";
import { getTheme, themes } from "../lib/themes";
import { ThemeCard, themeUrl } from "../components/themes";
import { Button, TextLink } from "../components/ui";
import { track } from "../lib/analytics";

export function loader({ params }: Route.LoaderArgs) {
	const t = getTheme(params.slug);
	if (!t) throw data("Not found", { status: 404 });
	return { t };
}
export const meta = ({ data }: Route.MetaArgs) => data ? [
	{ title: `${data.t.name} theme for your online store | ${site.name}` },
	{ name: "description", content: `${data.t.tagline}. ${data.t.bestFor}` },
] : [];

export default function Theme({ loaderData: { t } }: Route.ComponentProps) {
	const [shot, setShot] = useState(0);
	const s = t.screenshots[shot];
	return (
		<>
			<section className="section wrap">
				<p className="text-muted">{t.category}</p>
				<h1 className="text-xl sm:text-3xl sm:text-5xl font-bold">{t.name}</h1>
				<p className="mt-2 text-lg text-muted">{t.tagline}</p>
				<figure className="mt-6">
					<img src={s.src} alt={s.alt} width="1440" height="900" className="aspect-[16/10] w-full rounded-card object-cover object-top shadow-[0_0_0_1px_rgb(0_0_0/.08)]" />
					<figcaption className="sr-only">{s.alt}</figcaption>
				</figure>
				<ul className="mt-3 grid grid-cols-4 gap-2 sm:gap-3" aria-label="Screenshots">
					{t.screenshots.map((x, n) => (
						<li key={x.src}>
							<button type="button" aria-pressed={n === shot} aria-label={x.alt} onClick={() => { setShot(n); track("theme_screenshot", { theme: t.slug, n }); }}
								className="block w-full overflow-hidden rounded-lg opacity-70 shadow-[0_0_0_1px_rgb(0_0_0/.08)] transition-opacity hover:opacity-100 aria-pressed:opacity-100 aria-pressed:shadow-[0_0_0_2px_var(--brand)]">
								<img src={x.src} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
							</button>
						</li>
					))}
				</ul>
				<div className="mt-6 flex flex-wrap gap-3">
					<Button href={`/themes/${t.slug}/preview`}>Live preview</Button>
					<a href={themeUrl(t.slug)} onClick={() => track("theme_use_click", { theme: t.slug })} className="btn btn-paper px-5 ">Use this theme</a>
				</div>
			</section>
			<section className="wrap grid gap-8 pb-14 md:grid-cols-2">
				<div><h2 className="mb-2 text-2xl font-bold">Best for</h2><p>{t.bestFor}</p><p className="mt-2 text-muted">Example products: {t.exampleProducts.join(", ")}.</p></div>
				<div><h2 className="mb-2 text-2xl font-bold">What is included</h2>
					<ul className="space-y-1">{t.sections.map((x) => <li key={x}>✓ {x}</li>)}</ul></div>
			</section>
			<section className="wrap pb-14"><h2 className="mb-2 text-2xl font-bold">Make it yours</h2>
				<p className="prose-w">Change your products, name and tagline from your store's admin, edit the theme's code in the browser, or ask Claude or Codex on the Assistant page to change it for you. Changes go live when you publish.</p></section>
			<section className="wrap pb-14"><h2 className="mb-2 text-2xl font-bold">Changelog</h2>
				<ul>{t.changelog.slice(0, 3).map((c) => <li key={c.version}><strong>{c.version}</strong> · {c.date} · {c.note}</li>)}</ul></section>
			<section className="wrap pb-14"><h2 className="mb-2 text-2xl font-bold">Coming from Shopify?</h2>
				<p className="prose-w">Shopify themes cannot be imported directly. We rebuild your look in a theme here. See the <TextLink href="/pricing">₹4,999 assisted migration</TextLink> or <TextLink href="/migrate-from-shopify">how migration works</TextLink>.</p></section>
			<section className="wrap pb-24"><h2 className="mb-4 text-2xl font-bold">Other themes</h2>
				<ul className="grid gap-3 grid-cols-2 md:grid-cols-3">{themes.filter((x) => x.slug !== t.slug).slice(0, 3).map((x) => <li key={x.slug} className="flex"><ThemeCard t={x} /></li>)}</ul>
				<div className="mt-8"><a href={themeUrl(t.slug)} className="btn btn-light px-6">Start free trial with {t.name}</a></div></section>
		</>
	);
}
