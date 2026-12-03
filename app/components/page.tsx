import type { ReactNode } from "react";
export function Page({ title, children, banner }: { title: string; children: ReactNode; banner?: string }) {
	return (
		<section className="section wrap prose-w">
			{banner && <p role="note" className="mb-6 rounded-card bg-warn-bg p-3 font-semibold">{banner}</p>}
			<h1 className="text-3xl sm:text-4xl font-bold md:text-5xl">{title}</h1>
			<div className="md mt-6">{children}</div>
		</section>
	);
}
export const LEGAL_BANNER = "Draft, to be reviewed by a lawyer before launch";
