import { useState } from "react";
import { data } from "react-router";
import type { Route } from "./+types/theme";
import { site } from "../config/site";
import { getTheme, themes } from "../lib/themes";
import { ThemeCard, themeUrl } from "../components/themes";
import { TextLink } from "../components/ui";
import { track } from "../lib/analytics";

export function loader({ params }: Route.LoaderArgs) {
	const t = getTheme(params.slug);
	if (!t) throw data("Not found", { status: 404 });
	return { t };
}
export const meta = ({ data }: Route.MetaArgs) => data ? [
	{ title: `${data.t.name}: free online store template | ${site.name}` },
	{ name: "description", content: `${data.t.tagline}. ${data.t.bestFor}` },
] : [];

export default function Theme({ loaderData: { t } }: Route.ComponentProps) {
	const [shot, setShot] = useState(0);
	const s = t.screenshots[shot];
	return (
		<>
			{/* Screenshots on the left, everything you need to decide on the right, so the image never takes over the page. */}
			<section className="section wrap grid items-start gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
				<div>
					<img src={s.src} alt={s.alt} width="1440" height="900" className="aspect-[16/10] w-full rounded-card object-cover object-top shadow-[0_0_0_1px_rgb(0_0_0/.08)]" />
					<ul className="mt-3 grid grid-cols-4 gap-2" aria-label="Screenshots">
						{t.screenshots.map((x, n) => (
							<li key={x.src}>
								<button type="button" aria-pressed={n === shot} aria-label={x.alt} onClick={() => { setShot(n); track("theme_screenshot", { theme: t.slug, n }); }}
									className="block w-full overflow-hidden rounded-lg opacity-60 shadow-[0_0_0_1px_rgb(0_0_0/.08)] transition-opacity hover:opacity-100 aria-pressed:opacity-100 aria-pressed:shadow-[0_0_0_2px_var(--brand)]">
									<img src={x.src} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
								</button>
							</li>
						))}
					</ul>
				</div>
				<div className="order-first lg:order-none lg:sticky lg:top-24">
					<p className="text-muted">{t.category}</p>
					<h1 className="text-3xl font-bold md:text-4xl">{t.name}</h1>
					<p className="mt-2 text-lg text-muted">{t.tagline}</p>
					<div className="mt-6 flex flex-wrap gap-3">
						<a href={themeUrl(t.slug)} onClick={() => track("theme_use_click", { theme: t.slug })} className="btn btn-dark px-6">Use this theme</a>
						<a href={t.previewUrl} target="_blank" rel="noreferrer" onClick={() => track("theme_preview_open", { theme: t.slug })} className="btn btn-paper px-6">
							Live preview<span className="sr-only"> (opens in a new tab)</span>
						</a>
					</div>
					<h2 className="mt-8 font-semibold">Best for</h2>
					<p className="mt-1">{t.bestFor}</p>
					<p className="mt-1 text-sm text-muted">{t.tags.includes("Lead form") ? "Example services" : "Example products"}: {t.exampleProducts.join(", ")}.</p>
					<h2 className="mt-6 font-semibold">What is included</h2>
					<ul className="mt-1 space-y-1">{t.sections.map((x) => <li key={x}>✓ {x}</li>)}</ul>
				</div>
			</section>
			<section className="wrap pb-14"><h2 className="mb-2 text-2xl font-bold">Make it yours</h2>
				<p className="prose-w">Change your {t.tags.includes("Lead form") ? "services, cities" : "products"}, name and tagline from your admin, edit the template's code in the browser, or ask Claude or Codex on the Assistant page to change it for you. Changes go live when you publish.</p></section>
			<section className="wrap pb-14"><h2 className="mb-2 text-2xl font-bold">Changelog</h2>
				<ul>{t.changelog.slice(0, 3).map((c) => <li key={c.version}><strong>{c.version}</strong> · {c.date} · {c.note}</li>)}</ul></section>
			<section className="wrap pb-14"><h2 className="mb-2 text-2xl font-bold">Coming from Shopify?</h2>
				<p className="prose-w">Shopify templates cannot be imported directly. We rebuild your look in a template here. See the <TextLink href="/pricing">₹4,999 assisted migration</TextLink> or <TextLink href="/migrate-from-shopify">how migration works</TextLink>.</p></section>
			<section className="wrap pb-24"><h2 className="mb-4 text-2xl font-bold">Other templates</h2>
				<ul className="grid gap-3 grid-cols-2 md:grid-cols-3">{themes.filter((x) => x.slug !== t.slug).slice(0, 3).map((x) => <li key={x.slug} className="flex"><ThemeCard t={x} /></li>)}</ul></section>
		</>
	);
}
