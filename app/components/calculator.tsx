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

export function Calculator({ presets = false }: { presets?: boolean }) {
	const [sales, setSales] = useState(500000);
	const clamp = (n: number) => Math.min(5000000, Math.max(50000, n || 50000));
	const r = compare(sales);
	const band = sales < 200000 ? "<2L" : sales < 1000000 ? "2-10L" : ">10L";
	const used = useRef(false);
	const touch = () => { if (!used.current) { used.current = true; track("calculator_used", { band }); } };
	return (
		<div className="rounded-card bg-surface p-6">
			<label htmlFor="sales-range" className="font-semibold">Monthly sales</label>
			<div className="mt-2 flex flex-wrap items-center gap-4">
				<input id="sales-range" type="range" min={50000} max={5000000} step={10000} value={sales}
					onChange={(e) => { setSales(+e.target.value); touch(); }} className="min-w-48 flex-1 accent-[var(--accent)]" />
				<label className="flex items-center gap-1">
					<span className="sr-only">Monthly sales in rupees</span>₹
					<input type="number" min={50000} max={5000000} step={10000} value={sales} className="tabular min-h-11 w-36 rounded-lg border border-line bg-bg px-2"
						onChange={(e) => { setSales(clamp(+e.target.value)); touch(); }} />
				</label>
			</div>
			{presets && (
				<div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Sales presets">
					{[[100000, "₹1 lakh"], [500000, "₹5 lakh"], [2000000, "₹20 lakh"]].map(([n, l]) => (
						<button key={n} type="button" onClick={() => { setSales(n as number); track("calculator_preset", { sales: n as number }); }}
							aria-pressed={sales === n} className="min-h-11 rounded-full border border-line px-4 font-medium aria-pressed:bg-brand aria-pressed:text-white">{l}</button>
					))}
				</div>
			)}
			<div className="tabular mt-6 grid gap-4 sm:grid-cols-2" aria-live="polite">
				<div className="rounded-card bg-white p-4">
					<h3 className="text-[18px] font-bold">On Shopify India</h3>
					<p className="text-muted">{r.shopify.name} plan {inr(r.shopify.monthly)} + {r.shopify.feePct}% fee ({inr(r.shopify.fee)})</p>
					<p className="mt-2 text-3xl font-bold">{inr(r.shopify.total)}<span className="text-base font-normal text-muted"> a month</span></p>
				</div>
				<div className="rounded-card bg-white p-4">
					<h3 className="text-[18px] font-bold">On {site.name}</h3>
					<p className="text-muted">{r.plan.name} plan {inr(r.plan.monthly)} + 0% fee</p>
					<p className="mt-2 text-3xl font-bold">{inr(r.plan.monthly)}<span className="text-base font-normal text-muted"> a month</span></p>
				</div>
			</div>
			<p className="tabular mt-4 text-xl font-bold text-success">
				You keep <CountUp value={Math.max(0, r.saving)} /> more every month, <CountUp value={Math.max(0, r.saving) * 12} /> a year
			</p>
			<p className="mt-3 text-sm text-muted">
				Shopify prices from <a className="underline" href={SHOPIFY_SOURCE}>shopify.in/pricing</a>, yearly billing, excluding GST, apps and gateway charges, checked on {PRICES_CHECKED_ON}. Gateway fees are the same on both platforms. Plan prices exclude GST.
			</p>
			<p className="mt-2"><TextLink href="/pricing">Compare all plans</TextLink></p>
		</div>
	);
}
