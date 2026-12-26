import { getTheme } from "../lib/themes";
import { ThemeCard } from "./themes";
import { TextLink } from "./ui";

/** A few free templates to start from. Every Enterprised template is free (content/themes: price "free"). One column on a phone, up to three on a laptop. */
export function FreeThemes({ slugs }: { slugs: string[] }) {
	const list = slugs.map(getTheme).filter((t): t is NonNullable<typeof t> => !!t && t.price === "free");
	if (!list.length) return null;
	return (
		<div>
			<ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{list.map((t) => <li key={t.slug} className="flex min-w-0"><ThemeCard t={t} /></li>)}
			</ul>
			<p className="mt-4 text-sm text-muted">Every template is free. Open a preview, or <TextLink href="/templates">browse all templates</TextLink>.</p>
		</div>
	);
}
