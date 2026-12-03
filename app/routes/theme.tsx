import { useState } from "react";
import { data } from "react-router";
import type { Route } from "./+types/theme";
import { site } from "../config/site";
import { frameworks, getTheme, themes } from "../lib/themes";
import { ScreenshotPlaceholder } from "../components/bits";
import { ThemeCard, themeUrl } from "../components/themes";
import { Button, Card, Chip, TextLink } from "../components/ui";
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
	const [i, setI] = useState(0);
	const [fw, setFw] = useState(t.frameworks[0]);
	const s = t.styles[i];
	const india = ["COD and pincode check on the product page", "UPI-first checkout layout", "GST price display", "WhatsApp share button"];
	return (
		<>
			<section className="section wrap">
				<p className="text-muted">{t.category}</p>
				<h1 className="text-xl sm:text-3xl sm:text-5xl font-bold">{t.name}</h1>
				<p className="mt-2 text-lg text-muted">{t.tagline}</p>
				<div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Style">
					{t.styles.map((x, n) => (
						<button key={x.name} type="button" aria-pressed={n === i} onClick={() => { setI(n); track("theme_style_change", { theme: t.slug, style: x.name }); }}
							className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 aria-pressed:border-2 aria-pressed:border-accent">
							<span aria-hidden className="size-4 rounded-full border border-line" style={{ background: x.colors.accent }} />{x.name}</button>
					))}
				</div>
				{(() => {
					const list = frameworks.filter((f) => t.frameworks.includes(f.id));
					const chip = "inline-flex min-h-10 items-center gap-2 rounded-full bg-surface px-4";
					const logo = (f: (typeof list)[number]) => <span className="inline-flex size-5 items-center justify-center rounded-full bg-white"><img src={f.logo} alt="" width="14" height="14" /></span>;
					// A theme can be built in one framework or several. One: just say so. Several: let the buyer pick.
					return list.length === 1 ? (
						<p className="mt-4 text-sm text-muted">Built with <span className={`${chip} ml-1 font-medium text-ink`}>{logo(list[0])}{list[0].name}</span></p>
					) : (
						<div className="mt-4" role="group" aria-label="Framework">
							<p className="mb-2 text-sm text-muted">Choose your framework</p>
							<div className="flex flex-wrap gap-2">{list.map((f) => (
								<button key={f.id} type="button" aria-pressed={fw === f.id} onClick={() => { setFw(f.id); track("theme_framework_change", { theme: t.slug, framework: f.id }); }}
									className={`${chip} aria-pressed:bg-brand aria-pressed:text-white`}>{logo(f)}{f.name}</button>
							))}</div>
						</div>
					);
				})()}
				<div className="mt-6"><ScreenshotPlaceholder label={`${t.name} – ${s.name} style`} tone={s.colors.bg} /></div>
				<div className="mt-6 flex flex-wrap gap-3">
					<Button href={`/themes/${t.slug}/preview`}>Live preview</Button>
					<a href={themeUrl(t.slug, fw)} onClick={() => track("theme_use_click", { theme: t.slug })} className="btn btn-paper px-5 ">Use this theme</a>
				</div>
			</section>
			<section className="wrap grid gap-8 pb-14 md:grid-cols-2">
				<div><h2 className="mb-2 text-2xl font-bold">Best for</h2><p>{t.bestFor}</p><p className="mt-2 text-muted">Example products: {t.exampleProducts.join(", ")}.</p></div>
				<div><h2 className="mb-2 text-2xl font-bold">What is included</h2>
					<ul className="space-y-1">{[...t.sections, ...india].map((x) => <li key={x}>✓ {x}</li>)}</ul></div>
			</section>
			<section className="wrap pb-14"><h2 className="mb-2 text-2xl font-bold">Make it yours without code</h2>
				<p className="prose-w">Use the section editor to change colours and fonts, reorder and hide sections, edit text, and add your logo and announcement bar. [REPLACE WITH 10-SECOND SILENT SCREEN RECORDING, with a pause control]</p></section>
			{t.performance && <section className="wrap pb-14"><h2 className="mb-2 text-2xl font-bold">Performance</h2><p className="tabular">Mobile Lighthouse score {t.performance.score}, measured {t.performance.date}.</p></section>}
			<section className="wrap pb-14"><h2 className="mb-2 text-2xl font-bold">Changelog</h2>
				<ul>{t.changelog.slice(0, 3).map((c) => <li key={c.version}><strong>{c.version}</strong> · {c.date} · {c.note}</li>)}</ul></section>
			<section className="wrap pb-14"><h2 className="mb-2 text-2xl font-bold">Coming from Shopify?</h2>
				<p className="prose-w">Shopify themes cannot be imported directly. We rebuild your look in a theme here. See the <TextLink href="/pricing">₹4,999 assisted migration</TextLink> or <TextLink href="/migrate-from-shopify">how migration works</TextLink>.</p></section>
			<section className="wrap pb-24"><h2 className="mb-4 text-2xl font-bold">Related themes</h2>
				<ul className="grid gap-3 grid-cols-2 md:grid-cols-3">{themes.filter((x) => x.slug !== t.slug).slice(0, 3).map((x) => <li key={x.slug} className="flex"><ThemeCard t={x} /></li>)}</ul>
				<div className="mt-8"><a href={themeUrl(t.slug, fw)} className="btn btn-light px-6">Start free trial with {t.name}</a></div></section>
		</>
	);
}
void Chip; void Card;
