import { useEffect, useRef, useState } from "react";
import { GeistBox, GeistCart, GeistCreditCard, GeistInvoice, GeistPlus, GeistSettingsGear, GeistSparkles, GeistStar, GeistTag, GeistUsers, GeistHome, GeistLocation } from "./icons/geist";

// A picture of the product: you tell an agent what you want, and the dashboard and the site change.
// The figures and the curve are the live demo's sample data (admin-demo.enterprised.app); testimonials are made up.
const NAV = [
	[GeistCart, "Orders"], [GeistBox, "Products"], [GeistLocation, "Locations"], [GeistUsers, "Customers"], [GeistTag, "Discounts"], [GeistInvoice, "Invoices"], [GeistStar, "Reviews"],
] as const;
const STATS = [["Products", "6"], ["Orders", "44"], ["Revenue", "₹60,343.00"], ["Average order", "₹1,371.43"]];
const DAYS = [50, 52, 18, 8, 90, 56, 8, 12, 24, 42, 58, 52, 40, 36, 38, 52, 50, 40, 22, 16, 18, 30, 46, 34, 4, 0, 0, 0, 0, 0];
const QUOTES = [["Priya", "Best beans I've had in months."], ["Karan", "Arrived fresh, and the grind was right."], ["Meera", "My Monday morning sorted."]];
const COMMANDS = [
	{ say: "Add a Testimonials section: name, quote and a rating. Show the good ones on my site.", reply: "Done. Testimonials is in your sidebar. Customers can send one from a form on your site, and you publish the ones you like.", tab: "dashboard" },
	{ say: "Add the latest testimonials to my dashboard.", reply: "Added. Your dashboard now lists the newest testimonials.", tab: "dashboard" },
	{ say: "Change my homepage heading to “Fresh roasted, shipped every Monday” and make the buttons orange.", reply: "Done. The heading is changed and your buttons are orange. Have a look at your site.", tab: "site" },
] as const;
type Msg = { me?: boolean; text: string };

// A smooth line through the points, and the same line closed down to the bottom for the fill.
const curve = (v: number[], w: number, h: number) => {
	const pts = v.map((y, i): [number, number] => [(i / (v.length - 1)) * w, h - (y / 100) * h]);
	return pts.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [px, py] = pts[i - 1], mx = (px + x) / 2; return `C${mx} ${py} ${mx} ${y} ${x} ${y}`; }).join("");
};
const Bubble = ({ me, children }: { me?: boolean; children: React.ReactNode }) => (
	<div className={`showcase-in max-w-[88%] rounded-2xl px-4 py-2.5 text-[14px] leading-snug ${me ? "ml-auto bg-brand text-white" : "bg-white text-ink ring-1 ring-black/5"}`}>{children}</div>
);

export function DashboardShowcase() {
	const final = { msgs: COMMANDS.flatMap((c): Msg[] => [{ me: true, text: c.say }, { text: c.reply }]).slice(-3), typed: "", thinking: false, applied: 3, tab: "site" };
	const [s, setS] = useState(final); // the finished picture, which is what you get without scripts or with reduced motion
	const root = useRef<HTMLElement>(null);
	useEffect(() => {
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let dead = false;
		const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
		const set = (p: Partial<typeof s>) => !dead && setS((o) => ({ ...o, ...p }));
		const add = (m: Msg) => !dead && setS((o) => ({ ...o, msgs: [...o.msgs, m].slice(-4) }));
		const play = async () => {
			while (!dead) {
				set({ msgs: [], typed: "", thinking: false, applied: 0, tab: "dashboard" });
				await sleep(1000);
				for (const [i, c] of COMMANDS.entries()) {
					for (let k = 1; k <= c.say.length && !dead; k++) { set({ typed: c.say.slice(0, k) }); await sleep(24); }
					await sleep(400);
					add({ me: true, text: c.say }); set({ typed: "" });
					await sleep(500); set({ thinking: true }); await sleep(1200); set({ thinking: false });
					add({ text: c.reply });
					await sleep(600);
					set({ tab: c.tab }); await sleep(c.tab === "site" ? 700 : 0);
					set({ applied: i + 1 });
					await sleep(3000);
				}
				await sleep(1800);
			}
		};
		const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); void play(); } });
		o.observe(root.current!);
		set({ msgs: [], typed: "", thinking: false, applied: 0, tab: "dashboard" }); // start from the empty picture until it scrolls into view
		return () => { dead = true; o.disconnect(); };
	}, []);
	const line = curve(DAYS, 1000, 150);
	const { applied, tab } = s;
	return (
		<section ref={root} className="wrap w-full max-w-[1180px]" aria-label="An agent changes a store's dashboard and website when you ask">
			<div className="rounded-[28px] bg-[#3a14e0] p-3 sm:p-5 md:p-7">
				<div className="grid gap-3 overflow-hidden rounded-[22px] bg-white p-3 md:grid-cols-[minmax(0,.85fr)_minmax(0,1.7fr)]" aria-hidden>
					{/* the agent */}
					<div className="flex min-h-[360px] flex-col gap-3 rounded-2xl bg-surface p-4">
						<div className="flex items-center gap-2 text-[15px] font-semibold"><span className="grid size-7 place-items-center rounded-full bg-white ring-1 ring-black/10"><img src="/claude.svg" alt="" width="16" height="16" /></span>Your agent</div>
						<div className="flex flex-1 flex-col justify-end gap-3 overflow-hidden">
							{s.msgs.map((m) => <Bubble key={m.text} me={m.me}>{m.text}</Bubble>)}
							{s.thinking && <div className="showcase-in flex w-fit gap-1 rounded-2xl bg-white px-4 py-3 ring-1 ring-black/5">{[0, 1, 2].map((d) => <span key={d} className="showcase-dot size-1.5 rounded-full bg-muted" style={{ animationDelay: `${d * 0.15}s` }} />)}</div>}
						</div>
						<div className="flex min-h-[46px] items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-[14px] ring-1 ring-black/5">
							<span className={`min-w-0 flex-1 ${s.typed ? "text-ink" : "text-muted"}`}>{s.typed || "Ask anything…"}{s.typed && <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-ink" />}</span>
							<span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-white">↑</span>
						</div>
					</div>
					{/* what it changes: the dashboard, or the site */}
					<div className="min-w-0 overflow-hidden rounded-2xl ring-1 ring-black/10">
						<div className="flex gap-1 border-b border-black/5 bg-white p-2 text-[13px]">
							{[["dashboard", "Dashboard"], ["site", "Your site"]].map(([k, label]) => <span key={k} className={`rounded-full px-3.5 py-1 transition-colors duration-300 ${tab === k ? "bg-brand text-white" : "text-muted"}`}>{label}</span>)}
						</div>
						{tab === "dashboard" ? (
							<div key="d" className="showcase-in grid min-h-[540px] md:grid-cols-[210px_minmax(0,1fr)]">
								<div className="hidden flex-col border-r border-black/5 bg-white md:flex">
									<div className="flex items-center gap-2.5 p-4 text-[14px] font-semibold"><span className="grid size-8 place-items-center rounded-lg bg-brand text-white">H</span>Hill Roast Coffee</div>
									<div className="px-4 pb-1 pt-2 text-[11px] font-medium uppercase tracking-wide text-muted">Your content</div>
									<ul className="px-2 text-[14px]">
										<li className={`grid transition-[grid-template-rows] duration-500 ${applied >= 1 ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><div className="overflow-hidden"><div className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 ${applied === 1 ? "showcase-flash" : ""}`}><GeistStar width="15" height="15" />Testimonials</div></div></li>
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
										<svg viewBox="0 0 1000 150" preserveAspectRatio="none" className="mt-3 h-24 w-full overflow-visible">
											{[0, 50, 100, 150].map((y) => <path key={y} d={`M0 ${y}H1000`} stroke="#e4e4e7" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
											<path d={`${line}L1000 150L0 150Z`} fill="#e4e4e7" />
											<path d={line} fill="none" stroke="#111" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
										</svg>
									</div>
									<div className="mt-2.5 min-h-[150px]">
										{applied >= 2 && (
											<div className="showcase-in rounded-xl border border-black/10 p-4">
												<div className="flex justify-between text-[12px] text-muted"><span>Testimonials</span><span>Latest</span></div>
												<ul className="mt-2 divide-y divide-black/5 text-[14px]">
													{QUOTES.map(([who, q]) => <li key={who} className="flex items-center gap-3 py-1.5"><span className="w-14 shrink-0 font-medium">{who}</span><span className="min-w-0 flex-1 truncate text-muted">{q}</span><span className="text-[12px]">★★★★★</span></li>)}
												</ul>
											</div>
										)}
									</div>
								</div>
							</div>
						) : (
							<div key="s" className="showcase-in min-h-[540px] bg-surface p-4 md:p-6">
								<div className="overflow-hidden rounded-xl bg-white ring-1 ring-black/10">
									<div className="flex items-center gap-2 border-b border-black/5 px-3 py-2"><span className="flex gap-1.5">{[0, 1, 2].map((d) => <span key={d} className="size-2.5 rounded-full bg-black/10" />)}</span><span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-surface px-3 py-1 text-[12px] text-muted">enterprised-demo.stores.enterprised.app</span></div>
									<div className="flex items-center justify-between px-6 py-4 text-[14px]"><span className="font-semibold">Hill Roast Coffee</span><span className="flex gap-5 text-muted"><span>Shop</span><span>Cart</span></span></div>
									<div className="px-6 pb-8 pt-6 text-center">
										<h3 key={applied >= 3 ? "new" : "old"} className={`mx-auto max-w-md text-balance text-3xl font-medium tracking-tight ${applied >= 3 ? "showcase-in" : ""}`}>{applied >= 3 ? "Fresh roasted, shipped every Monday" : "Small-batch coffee from the hills"}</h3>
										<span className={`mt-5 inline-block rounded-full px-5 py-2 text-[14px] font-medium text-white transition-colors duration-700 ${applied >= 3 ? "bg-[#f97316]" : "bg-brand"}`}>Shop now</span>
									</div>
									<div className="grid grid-cols-3 gap-3 px-6 pb-6">{[0, 1, 2].map((i) => <div key={i} className="aspect-[4/3] rounded-lg bg-surface" />)}</div>
									{applied >= 1 && (
										<div className="showcase-in border-t border-black/5 px-6 py-5">
											<div className="text-[12px] font-medium uppercase tracking-wide text-muted">What customers say</div>
											<div className="mt-3 grid gap-3 sm:grid-cols-2">
												{QUOTES.slice(0, 2).map(([who, q]) => <div key={who} className="rounded-lg bg-surface p-3 text-[13px]"><div>“{q}”</div><div className="mt-1 text-muted">{who} · ★★★★★</div></div>)}
											</div>
										</div>
									)}
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
			<p className="mt-3 text-center text-[13px] text-muted">Example: the revenue figures are sample data from the live demo, and the testimonials are made up. Tell your agent what you want changed.</p>
		</section>
	);
}
