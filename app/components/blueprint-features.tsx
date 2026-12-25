// "Everything your agent can build with": the parts Enterprised provides, drawn as a blueprint (dashed guide lines,
// square handles on the corners) in the four logo colours. Plain HTML and CSS, so it reads without JavaScript.
// Status is honest: "Early access" and "Coming soon" match site.ts and the plan pages. Update both when a status changes.
const PARTS: { name: string; text: string; color: string; tag?: string }[] = [
	{ name: "Dashboard", text: "Totals, charts and tables for orders, enquiries or your own data, with ready templates.", color: "#5b21e6" },
	{ name: "Website", text: "Stores, blogs, lead sites and docs sites, with pages, posts and themes.", color: "#4fb3e8" },
	{ name: "Emails", text: "Order, enquiry and sign-in emails to your customers.", color: "#4caf50", tag: "Campaigns coming soon" },
	{ name: "Database", text: "Tables and records your agent defines, with a live connection point.", color: "#d9a21f", tag: "Early access" },
	{ name: "Storage", text: "Images and files for your site, counted by use.", color: "#dd4a77" },
	{ name: "Admin panel", text: "Products, orders, enquiries, staff and settings in one place.", color: "#5b21e6" },
	{ name: "Payments", text: "Razorpay, Cashfree or Stripe, paid straight into your own account.", color: "#4caf50" },
	{ name: "Publishing", text: "Every change is a release. Go back to the last good one in a click.", color: "#4fb3e8" },
	{ name: "Agent control", text: "Claude, Codex and other agents can do all of this through one connection.", color: "#dd4a77" },
	{ name: "Your own domain", text: "Connect a domain you already own.", color: "#d9a21f", tag: "Coming soon" },
];

const Handle = ({ pos }: { pos: string }) => <i aria-hidden className={`absolute size-2 border bg-white ${pos}`} style={{ borderColor: "var(--c)" }} />;

export function BlueprintFeatures() {
	return (
		<section className="wrap mt-16 md:mt-28" aria-labelledby="parts-h">
			<div className="text-center">
				<p className="font-mono text-[12.5px] uppercase tracking-[0.12em] text-muted">What you and your agent get</p>
				<h2 id="parts-h" className="mx-auto mt-3 max-w-3xl text-balance text-3xl font-medium md:text-5xl">Dashboard + Website + Emails + Database + Storage, and more</h2>
				<p className="mx-auto mt-4 max-w-2xl text-lg text-muted">Everything in one place, so your agent can build almost anything on it without you buying and joining up separate tools.</p>
			</div>
			<ul className="mx-auto mt-10 grid max-w-[1200px] grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-5">
				{PARTS.map((p) => (
					<li key={p.name} className="relative min-w-0 border border-dashed p-4 pb-5" style={{ ["--c" as string]: p.color, borderColor: p.color, background: `color-mix(in srgb, ${p.color} 7%, white)` }}>
						<Handle pos="-left-1 -top-1" /><Handle pos="-right-1 -top-1" /><Handle pos="-left-1 -bottom-1" /><Handle pos="-right-1 -bottom-1" />
						<h3 className="text-xl font-medium" style={{ color: p.color }}>{p.name}</h3>
						<p className="mt-2 text-[15px] leading-snug text-ink">{p.text}</p>
						{p.tag && <span className="mt-3 inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs" style={{ borderColor: p.color, color: p.color }}>{p.tag}</span>}
					</li>
				))}
			</ul>
		</section>
	);
}
