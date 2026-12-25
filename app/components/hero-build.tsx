import { site } from "../config/site";

// Server-rendered hero visual: a prompt, the steps an agent takes, and the result.
// The picture is public/dashboards/store.jpg, a screenshot of the live read-only demo (sample data).
// Steps map to real operations: create a site from a template, write dashboard.json, publish, share the link.
const STEPS = [
	["Starts a store from a template", "create a site"],
	["Writes the dashboard", "dashboard.json with stat tiles"],
	["Publishes it", "deploy"],
	["Sends you the link", "your site's address"],
] as const;

export function HeroBuild() {
	return (
		<section className="wrap mt-10 w-full max-w-[1100px] md:mt-14" aria-labelledby="hero-build">
			<h2 id="hero-build" className="sr-only">An example: a dashboard built and published by an AI agent</h2>
			<div className="grid min-w-0 gap-4 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.5fr)] md:items-start">
				<div className="flex min-w-0 flex-col gap-4">
					<div className="rounded-2xl bg-surface p-4">
						<p className="text-sm text-muted">You tell your agent (Claude, Codex or similar)</p>
						<p className="mt-2 rounded-2xl bg-brand px-4 py-3 text-[15px] leading-snug text-white">“Set up a store dashboard for my coffee roastery: products, orders and revenue at a glance. Publish it and send me the link.”</p>
					</div>
					<div className="rounded-2xl bg-surface p-4">
						<p className="text-sm text-muted">Your agent builds and publishes it</p>
						<ol className="mt-3 space-y-3">
							{STEPS.map(([t, d], i) => (
								<li key={t} className="flex min-w-0 items-start gap-3">
									<span className="grid size-6 shrink-0 place-items-center rounded-full bg-white text-[13px] font-medium ring-1 ring-black/10">{i + 1}</span>
									<span className="min-w-0"><span className="block text-[15px] font-medium leading-tight">{t}</span><span className="block text-[13px] text-muted">{d}</span></span>
								</li>
							))}
						</ol>
					</div>
				</div>
				<figure className="min-w-0">
					<div className="overflow-hidden rounded-2xl ring-1 ring-black/10">
						<div className="flex items-center gap-1.5 bg-surface px-3 py-2" aria-hidden>
							{[0, 1, 2].map((d) => <i key={d} className="size-2.5 rounded-full bg-black/15" />)}
							<span className="ml-2 min-w-0 truncate rounded-full bg-white px-3 py-0.5 text-[12px] text-muted">admin-demo.enterprised.app</span>
						</div>
						<img src="/dashboards/store.jpg" width="1440" height="900" loading="eager" fetchPriority="high" decoding="async" className="block h-auto w-full" alt="A store dashboard for a coffee roastery: 6 products, 44 orders, revenue, and a setup checklist. Sample data from the live demo." />
					</div>
					<figcaption className="mt-3 text-center text-sm text-muted">Example. Built from a prompt like this. Demo with sample data, not a real shop. <a className="underline underline-offset-2 hover:text-ink" href={site.demoUrl}>Open the live demo</a></figcaption>
				</figure>
			</div>
		</section>
	);
}
