import { GeistBox, GeistCart, GeistCreditCard, GeistInvoice, GeistPlus, GeistSettingsGear, GeistSparkles, GeistStar, GeistTag, GeistUsers, GeistHome, GeistLocation } from "./icons/geist";

// A picture of the product: an agent chat beside the store dashboard, drawn the way the real admin looks.
// The figures and the curve are the live demo's sample data (admin-demo.enterprised.app), not real sales.
const NAV = [
	[GeistCart, "Orders"], [GeistBox, "Products"], [GeistLocation, "Locations"], [GeistUsers, "Customers"], [GeistTag, "Discounts"], [GeistInvoice, "Invoices"], [GeistStar, "Reviews"],
] as const;
const STATS = [["Products", "6"], ["Orders", "44"], ["Revenue", "₹60,343.00"], ["Average order", "₹1,371.43"]];
const DAYS = [50, 52, 18, 8, 90, 56, 8, 12, 24, 42, 58, 52, 40, 36, 38, 52, 50, 40, 22, 16, 18, 30, 46, 34, 4, 0, 0, 0, 0, 0];

// A smooth line through the points, and the same line closed down to the bottom for the fill.
const curve = (v: number[], w: number, h: number) => {
	const pts = v.map((y, i): [number, number] => [(i / (v.length - 1)) * w, h - (y / 100) * h]);
	return pts.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [px, py] = pts[i - 1], mx = (px + x) / 2; return `C${mx} ${py} ${mx} ${y} ${x} ${y}`; }).join("");
};
const Bubble = ({ me, children }: { me?: boolean; children: React.ReactNode }) => (
	<div className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-[14px] leading-snug ${me ? "ml-auto bg-brand text-white" : "bg-white text-ink ring-1 ring-black/5"}`}>{children}</div>
);

export function DashboardShowcase() {
	const line = curve(DAYS, 1000, 150);
	return (
		<section className="wrap w-full max-w-[1180px]" aria-label="An agent adds a Testimonials section to a store dashboard">
			<div className="rounded-[28px] bg-[#3a14e0] p-3 sm:p-5 md:p-7">
				<div className="grid gap-3 overflow-hidden rounded-[22px] bg-white p-3 md:grid-cols-[minmax(0,.85fr)_minmax(0,1.7fr)]" aria-hidden>
					{/* the agent */}
					<div className="flex flex-col gap-3 rounded-2xl bg-surface p-4">
						<div className="flex items-center gap-2 text-[15px] font-semibold"><span className="grid size-7 place-items-center rounded-full bg-white ring-1 ring-black/10"><img src="/claude.svg" alt="" width="16" height="16" /></span>Your agent</div>
						<Bubble me>Add a Testimonials section: name, quote and a rating. Show the good ones on my site.</Bubble>
						<Bubble>Done. Testimonials is in your sidebar. Customers can send one from a form on your site, and you publish the ones you like.</Bubble>
						<div className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-black/5">
							<span className="grid size-9 place-items-center rounded-lg bg-brand text-[14px] font-semibold text-white">H</span>
							<div className="text-[14px] leading-tight"><div className="font-semibold">Hill Roast Coffee</div><div className="text-muted">Testimonials · Orders · Products</div></div>
						</div>
						<div className="mt-auto rounded-full bg-white px-4 py-2.5 text-[14px] text-muted ring-1 ring-black/5">Ask anything…</div>
					</div>
					{/* the dashboard, as the admin draws it */}
					<div className="grid min-w-0 overflow-hidden rounded-2xl ring-1 ring-black/10 md:grid-cols-[210px_minmax(0,1fr)]">
						<div className="hidden flex-col border-r border-black/5 bg-white md:flex">
							<div className="flex items-center gap-2.5 p-4 text-[14px] font-semibold"><span className="grid size-8 place-items-center rounded-lg bg-brand text-white">H</span>Hill Roast Coffee</div>
							<div className="px-4 pb-1 pt-2 text-[11px] font-medium uppercase tracking-wide text-muted">Your content</div>
							<ul className="px-2 text-[14px]">
								<li className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5"><GeistStar width="15" height="15" />Testimonials</li>
								<li className="flex items-center gap-2.5 px-2.5 py-1.5 text-muted"><GeistPlus width="15" height="15" />Manage collections</li>
							</ul>
							<ul className="mt-3 px-2 text-[14px]">
								<li className="flex items-center gap-2.5 rounded-lg bg-surface px-2.5 py-1.5"><GeistHome width="15" height="15" />Dashboard</li>
								<li className="flex items-center gap-2.5 px-2.5 py-1.5"><GeistSparkles width="15" height="15" />Assistant</li>
							</ul>
							<ul className="mt-3 px-2 text-[14px]">
								{NAV.map(([Icon, n]) => <li key={n} className="flex items-center gap-2.5 px-2.5 py-1.5"><Icon width="15" height="15" />{n}</li>)}
							</ul>
							<ul className="mt-auto border-t border-black/5 px-2 py-2 text-[14px]">
								<li className="flex items-center gap-2.5 px-2.5 py-1.5"><GeistCreditCard width="15" height="15" />Billing</li>
								<li className="flex items-center gap-2.5 px-2.5 py-1.5"><GeistSettingsGear width="15" height="15" />Settings</li>
							</ul>
						</div>
						<div className="min-w-0 bg-white p-4 md:p-6">
							<div className="flex items-center justify-between gap-3">
								<div className="text-3xl font-medium tracking-tight text-ink md:text-4xl">Dashboard</div>
								<span className="rounded-full border border-black/10 px-3.5 py-1 text-[13px]">Customise</span>
							</div>
							<div className="mt-5 grid grid-cols-2 gap-2.5">
								{STATS.map(([k, v]) => <div key={k} className="rounded-xl border border-black/10 p-3.5"><div className="text-[12px] text-muted">{k}</div><div className="mt-1 whitespace-nowrap text-xl font-medium md:text-2xl">{v}</div></div>)}
							</div>
							<div className="mt-2.5 rounded-xl border border-black/10 p-4">
								<div className="flex justify-between text-[12px] text-muted"><span>Revenue by day</span><span>Last 30 days</span></div>
								<svg viewBox="0 0 1000 150" preserveAspectRatio="none" className="mt-3 h-28 w-full overflow-visible md:h-52">
									{[0, 50, 100, 150].map((y) => <path key={y} d={`M0 ${y}H1000`} stroke="#e4e4e7" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
									<path d={`${line}L1000 150L0 150Z`} fill="#e4e4e7" />
									<path d={line} fill="none" stroke="#111" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
								</svg>
							</div>
						</div>
					</div>
				</div>
			</div>
			<p className="mt-3 text-center text-[13px] text-muted">Sample data from the live demo. Ask your agent for the section you need.</p>
		</section>
	);
}
