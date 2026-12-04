import { useEffect, useRef, useState } from "react";
import { compare, inr, PRICES_CHECKED_ON, SHOPIFY_SOURCE } from "../config/plans";
import { site } from "../config/site";
import { track } from "../lib/analytics";
import { TextLink } from "./ui";

function CountUp({ value }: { value: number }) {
	const [v, setV] = useState(value);
	const first = useRef(true);
	useEffect(() => {
		// Animate once on first view; later changes update instantly.
		if (!first.current || matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(value); return; }
		first.current = false;
		const t0 = performance.now();
		let raf = requestAnimationFrame(function f(t) {
			const p = Math.min(1, (t - t0) / 800);
			setV(value * p);
			if (p < 1) raf = requestAnimationFrame(f);
		});
		return () => cancelAnimationFrame(raf);
	}, [value]);
	return <>{inr(v)}</>;
}

// Order value × orders a month = monthly sales. Both are sliders; the plan is picked from the real order count.
// ₹ with paise for small per-order amounts, and a cost as a share of the order value
const inr2 = (n: number) => "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pctOf = (cost: number, value: number) => `${((cost / value) * 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })}%`;

// stacked: for narrow columns (blog articles), the savings sit under the tables instead of beside them.
export function Calculator({ stacked = false }: { stacked?: boolean }) {
	const [aov, setAov] = useState(1000);
	const [orders, setOrders] = useState(500);
	const sales = aov * orders;
	const r = compare(sales, orders);
	const band = sales < 200000 ? "<2L" : sales < 1000000 ? "2-10L" : ">10L";
	const used = useRef(false);
	const touch = () => { if (!used.current) { used.current = true; track("calculator_used", { band }); } };
	const save = Math.max(0, r.saving);
	const pct = (v: number, min: number, max: number) => ({ "--p": ((v - min) / (max - min)) * 100 }) as React.CSSProperties;
	return (
		<div className="rounded-card bg-surface p-5 md:p-8">
			<div className="grid gap-6 sm:grid-cols-2 sm:gap-10">
				<div>
					<label htmlFor="aov-range" className="text-muted">Average order value</label>
					<p className="tabular mt-1 text-3xl font-medium tracking-tight md:text-4xl">{inr(aov)}</p>
					<input id="aov-range" type="range" min={100} max={10000} step={50} value={aov} onChange={(e) => { setAov(+e.target.value); touch(); }} className="logo-range mt-2" style={pct(aov, 100, 10000)} />
					<div className="flex justify-between text-sm text-muted"><span>₹100</span><span>₹10,000</span></div>
				</div>
				<div>
					<label htmlFor="orders-range" className="text-muted">Orders a month</label>
					<p className="tabular mt-1 text-3xl font-medium tracking-tight md:text-4xl">{orders.toLocaleString("en-IN")}</p>
					<input id="orders-range" type="range" min={10} max={10000} step={10} value={orders} onChange={(e) => { setOrders(+e.target.value); touch(); }} className="logo-range mt-2" style={pct(orders, 10, 10000)} />
					<div className="flex justify-between text-sm text-muted"><span>10</span><span>10,000</span></div>
				</div>
			</div>
			<div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-t border-line pt-5">
				<p className="text-muted">Monthly sales</p>
				<p className="tabular font-display text-3xl font-medium tracking-tight sm:text-5xl md:text-6xl">{inr(sales)}</p>
			</div>
			{/* Bordered comparison table on the left, the savings stacked on the right */}
			<div className={`tabular mt-6 grid gap-3 ${stacked ? "" : "md:grid-cols-[minmax(0,1fr)_260px]"}`} aria-live="polite">
				<div className="grid gap-3">
				<div className="overflow-hidden rounded-card border border-line bg-white">
					<table className="w-full table-fixed border-collapse text-left text-sm sm:text-base">
						<colgroup><col className="w-[30%]" /><col className="w-[35%]" /><col className="w-[35%]" /></colgroup>
						<thead><tr className="bg-surface">
							<th className="border-b border-line px-4 py-3 font-normal text-muted" />
							<th className="border-b border-l border-line px-4 py-3 font-medium"><span className="inline-flex items-center gap-2"><img src="/logos/shopify.svg" alt="" className="size-5" />Shopify India</span></th>
							<th className="border-b border-l border-line px-4 py-3 font-medium"><span className="inline-flex items-center gap-2"><img src="/logo.svg" alt="" className="size-5" />{site.name}</span></th>
						</tr></thead>
						<tbody>
							{[
								["How you're charged", "Plan + % of each sale", "Per order, not order value"],
								["Plan", r.shopify.name, r.plan.name],
								["Plan price", inr(r.shopify.monthly), inr(r.plan.monthly)],
								["% of your sales", `${r.shopify.feePct}% · ${inr(r.shopify.fee)}`, "0% · ₹0"],
							].map(([k, a, b]) => (
								<tr key={k}>
									<th className="border-b border-line px-4 py-3 font-normal text-muted">{k}</th>
									<td className="border-b border-l border-line px-4 py-3">{a}</td>
									<td className="border-b border-l border-line px-4 py-3">{b}</td>
								</tr>
							))}
							<tr className="font-semibold">
								<th className="px-4 py-3">Total a month</th>
								<td className="border-l border-line px-4 py-3 text-lg sm:text-2xl">{inr(r.shopify.total)}</td>
								<td className="border-l border-line px-4 py-3 text-lg sm:text-2xl">{inr(r.plan.monthly)}</td>
							</tr>
						</tbody>
					</table>
				</div>
				{/* Cost per order: what each order really costs you on each platform */}
				<div className="overflow-hidden rounded-card border border-line bg-white">
					<table className="w-full table-fixed border-collapse text-left text-sm sm:text-base">
						<colgroup><col className="w-[30%]" /><col className="w-[35%]" /><col className="w-[35%]" /></colgroup>
						<thead><tr className="bg-surface">
							<th className="border-b border-line px-4 py-3 font-medium">Cost per order</th>
							<th className="border-b border-l border-line px-4 py-3 font-medium"><span className="inline-flex items-center gap-2"><img src="/logos/shopify.svg" alt="" className="size-5" />Shopify India</span></th>
							<th className="border-b border-l border-line px-4 py-3 font-medium"><span className="inline-flex items-center gap-2"><img src="/logo.svg" alt="" className="size-5" />{site.name}</span></th>
						</tr></thead>
						<tbody>
							{[
								["Each order costs you", inr2(r.shopify.total / orders), inr2(r.plan.monthly / orders)],
								["Share of a ₹" + aov.toLocaleString("en-IN") + " order", pctOf(r.shopify.total / orders, aov), pctOf(r.plan.monthly / orders, aov)],
							].map(([k, x, y], i, all) => (
								<tr key={k} className={i === all.length - 1 ? "" : ""}>
									<th className={`px-4 py-3 font-normal text-muted ${i < all.length - 1 ? "border-b border-line" : ""}`}>{k}</th>
									<td className={`border-l border-line px-4 py-3 ${i < all.length - 1 ? "border-b" : ""}`}>{x}</td>
									<td className={`border-l border-line px-4 py-3 font-semibold ${i < all.length - 1 ? "border-b" : ""}`}>{y}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				</div>
				<div className={`grid grid-cols-2 gap-3 ${stacked ? "" : "md:grid-cols-1"}`}>
					<div className="flex flex-col justify-center rounded-card border border-line bg-white p-5"><p className="text-muted">You save every month</p><p className="mt-1 text-2xl font-semibold tracking-tight text-[#15803d] sm:text-4xl"><CountUp value={save} /></p></div>
					<div className="flex flex-col justify-center rounded-card border border-line bg-white p-5"><p className="text-muted">You save every year</p><p className="mt-1 text-2xl font-semibold tracking-tight text-[#15803d] sm:text-4xl"><CountUp value={save * 12} /></p></div>
				</div>
			</div>
			<p className="mt-4 text-sm text-muted">
				{site.name} charges per order, not by the order value or amount: {orders.toLocaleString("en-IN")} orders cost the same whether each is ₹100 or ₹10,000. Shopify prices from <a className="underline" href={SHOPIFY_SOURCE}>shopify.in/pricing</a>, yearly billing, excluding GST, apps and gateway charges, checked on {PRICES_CHECKED_ON}. Gateway fees are the same on both platforms. <TextLink href="/pricing">See plans</TextLink>
			</p>
		</div>
	);
}
