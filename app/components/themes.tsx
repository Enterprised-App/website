import { Link } from "react-router";
import type { Theme } from "../lib/themes";
import { site } from "../config/site";
import { track } from "../lib/analytics";

export const themeUrl = (slug: string) => `${site.signupUrl}?theme=${slug}`;

export function ThemeCard({ t }: { t: Theme }) {
	return (
		<article className="group relative flex w-full min-w-0 shrink-0 flex-col gap-3 rounded-card bg-surface p-4 transition-shadow hover:shadow-[0_0_0_1px_rgb(0_0_0/.1),0_12px_32px_-16px_rgb(0_0_0/.35)]">
			<img src={t.screenshots[0].src} alt={t.screenshots[0].alt} width="1440" height="900" loading="lazy" className="aspect-[16/10] w-full rounded-lg object-cover object-top shadow-[0_0_0_1px_rgb(0_0_0/.08)] transition-transform duration-300 group-hover:scale-[1.015]" />
			<div>
				<h3 className="text-[20px] font-medium">
					<Link to={`/themes/${t.slug}`} onClick={() => track("theme_card_click", { theme: t.slug })} className="after:absolute after:inset-0 group-hover:underline">{t.name}</Link>
				</h3>
				<p className="text-sm text-muted">{t.tagline}</p>
				<p className="mt-1 text-sm text-muted">{t.category}</p>
			</div>
			<div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-4 gap-y-2">
				<a href={themeUrl(t.slug)} onClick={() => track("theme_use_click", { theme: t.slug })} className="btn btn-dark w-full px-3 sm:w-auto sm:px-5">Use this theme</a>
				<a href={t.previewUrl} target="_blank" rel="noreferrer" onClick={() => track("theme_preview_open", { theme: t.slug })} className="font-medium hover:underline">Preview<span aria-hidden> ↗</span><span className="sr-only"> (opens in a new tab)</span></a>
			</div>
		</article>
	);
}
