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
	const r = compare(sales);
	const band = sales < 200000 ? "<2L" : sales < 1000000 ? "2-10L" : ">10L";
	const used = useRef(false);
	const touch = () => { if (!used.current) { used.current = true; track("calculator_used", { band }); } };
	const save = Math.max(0, r.saving);
	return (
		<div className="rounded-card bg-surface p-5 md:p-8">
			<label htmlFor="sales-range" className="text-muted">Your monthly sales</label>
			<p className="tabular mt-1 font-display text-xl sm:text-3xl sm:text-5xl font-medium tracking-tight md:text-6xl">{inr(sales)}</p>
			<input id="sales-range" type="range" min={50000} max={5000000} step={10000} value={sales}
				onChange={(e) => { setSales(+e.target.value); touch(); }} className="mt-4 w-full accent-[var(--brand)]" />
			<div className="flex justify-between text-sm text-muted"><span>₹50,000</span><span>₹50 lakh</span></div>
			{presets && (
				<div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Sales presets">
					{[[100000, "₹1 lakh"], [500000, "₹5 lakh"], [2000000, "₹20 lakh"]].map(([n, l]) => (
						<button key={n} type="button" onClick={() => { setSales(n as number); track("calculator_preset", { sales: n as number }); }}
							aria-pressed={sales === n} className="min-h-11 rounded-full bg-white px-4 font-medium aria-pressed:bg-brand aria-pressed:text-white">{l}</button>
					))}
				</div>
			)}
			<div className="tabular mt-6 grid gap-3 sm:grid-cols-2" aria-live="polite">
				<div className="rounded-card bg-white p-5">
					<p className="text-muted">Shopify India · {r.shopify.name}</p>
					<p className="mt-1 text-2xl sm:text-4xl font-medium tracking-tight">{inr(r.shopify.total)}<span className="text-base font-normal text-muted"> a month</span></p>
					<p className="mt-1 text-sm text-muted">{inr(r.shopify.monthly)} plan + {r.shopify.feePct}% fee ({inr(r.shopify.fee)})</p>
				</div>
				<div className="rounded-card bg-[#f3e8ff] p-5">
					<p className="text-muted">{site.name} · {r.plan.name}</p>
					<p className="mt-1 text-2xl sm:text-4xl font-medium tracking-tight">{inr(r.plan.monthly)}<span className="text-base font-normal text-muted"> a month</span></p>
					<p className="mt-1 text-sm text-muted">Flat price, no fee on sales</p>
				</div>
			</div>
			<p className="tabular mt-5 text-xl font-medium text-success">
				You keep <CountUp value={save} /> more every month, <CountUp value={save * 12} /> a year.
			</p>
			<p className="mt-4 text-sm text-muted">
				Shopify prices from <a className="underline" href={SHOPIFY_SOURCE}>shopify.in/pricing</a>, yearly billing, excluding GST, apps and gateway charges, checked on {PRICES_CHECKED_ON}. Gateway fees are the same on both platforms. <TextLink href="/pricing">Compare all plans</TextLink>
			</p>
		</div>
	);
}
