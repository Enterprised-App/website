import { useEffect, useState } from "react";
import { Link, data } from "react-router";
import type { Route } from "./+types/theme-preview";
import { getTheme } from "../lib/themes";
import { site } from "../config/site";
import { themeUrl } from "../components/themes";
import { ScreenshotPlaceholder } from "../components/bits";
import { track } from "../lib/analytics";
import { Select } from "../components/ui";

export function loader({ params }: Route.LoaderArgs) {
	const t = getTheme(params.slug);
	if (!t) throw data("Not found", { status: 404 });
	return { t };
}
export const meta = ({ data }: Route.MetaArgs) => [{ title: `${data?.t.name ?? "Theme"} theme preview | ${site.name}` }, { name: "robots", content: "noindex" }];

const widths = { desktop: "100%", tablet: "820px", mobile: "390px" } as const;

export default function Preview({ loaderData: { t } }: Route.ComponentProps) {
	const [dev, setDev] = useState<keyof typeof widths>("desktop");
	const [style, setStyle] = useState(0);
	const [failed, setFailed] = useState(false);
	const [loaded, setLoaded] = useState(false);
	useEffect(() => { track("theme_preview_open", { theme: t.slug }); const id = setTimeout(() => setFailed(!loaded), 5000); return () => clearTimeout(id); }, [t.slug, loaded]);
	const btn = "min-h-11 rounded-full border border-line px-3 text-sm aria-pressed:bg-brand aria-pressed:text-white";
	return (
		<div className="flex h-[calc(100dvh-4rem)] flex-col">
			<div className="flex flex-wrap items-center gap-3 border-b border-line bg-surface px-4 py-2">
				<Link to={`/themes/${t.slug}`} className="font-medium">← Back</Link>
				<strong>{t.name}</strong>
				<div role="group" aria-label="Device" className="flex gap-1">{(Object.keys(widths) as (keyof typeof widths)[]).map((d) => <button key={d} className={`${btn} capitalize`} aria-pressed={dev === d} onClick={() => setDev(d)}>{d}</button>)}</div>
				<div className="flex items-center gap-2 text-sm">Style <Select label="Style" defaultValue="0" options={t.styles.map((x, i) => [String(i), x.name] as [string, string])} onChange={(v) => { setStyle(+v); track("theme_style_change", { theme: t.slug }); }} className="w-40" /></div>
				<a href={themeUrl(t.slug)} className="ml-auto btn btn-dark px-5 ">Use this theme</a>
			</div>
			<div className="flex flex-1 justify-center overflow-auto bg-bg p-4">
				<div style={{ width: widths[dev], maxWidth: "100%" }} className="h-full">
					{failed ? (
						<div><p role="status" className="mb-3">The live demo did not load. Here is a static preview.</p><ScreenshotPlaceholder label={`${t.name} – ${t.styles[style].name}`} tone={t.styles[style].colors.bg} /></div>
					) : (
						// Demo domain is ours: scripts and same-origin allowed, nothing else. Demo shows a "Demo store with sample products" banner and has checkout disabled.
						<iframe title={`${t.name} demo store`} src={`${t.previewUrl}?style=${encodeURIComponent(t.styles[style].name)}`} sandbox="allow-scripts allow-same-origin" onLoad={() => setLoaded(true)} className="size-full rounded-card border border-line bg-white" />
					)}
				</div>
			</div>
		</div>
	);
}
