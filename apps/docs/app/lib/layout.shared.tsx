import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export const SITE = "https://enterprised.app";
export const APP = "https://app.enterprised.app";
export const DOCS = "https://docs.enterprised.app";

export function baseOptions(): BaseLayoutProps {
	return {
		nav: {
			title: (
				<span className="flex items-center gap-2 font-semibold">
					<img src="/logo.svg" alt="" width={26} height={26} />
					Enterprised Docs
				</span>
			),
			url: "/",
		},
		links: [
			{ text: "Enterprised", url: SITE, external: true },
			{ text: "Log in", url: `${APP}/login`, external: true },
		],
	};
}
