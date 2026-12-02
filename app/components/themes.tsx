import { Link } from "react-router";
import type { Theme } from "../lib/themes";
import { site } from "../config/site";
import { track } from "../lib/analytics";
import { ScreenshotPlaceholder } from "./bits";

export const themeUrl = (slug: string) => `${site.signupUrl}?theme=${slug}`;

export function ThemeCard({ t }: { t: Theme }) {
	return (
		<article className="relative flex w-72 shrink-0 flex-col gap-3 rounded-card bg-surface p-4">
			<ScreenshotPlaceholder label={`${t.name} desktop`} tone={t.styles[0].colors.bg} />
			<div>
				<h3 className="text-[20px] font-medium">
					<Link to={`/themes/${t.slug}`} onClick={() => track("theme_card_click", { theme: t.slug })} className="after:absolute after:inset-0">{t.name}</Link>
				</h3>
				<p className="text-sm text-muted">{t.category} · {t.tagline}</p>
			</div>
			<div className="relative z-10 mt-auto flex items-center gap-4">
				<a href={themeUrl(t.slug)} onClick={() => track("theme_use_click", { theme: t.slug })} className="btn btn-dark px-5">Use this theme</a>
				<Link to={`/themes/${t.slug}/preview`} onClick={() => track("theme_preview_open", { theme: t.slug })} className="font-medium hover:underline">Preview</Link>
			</div>
		</article>
	);
}
