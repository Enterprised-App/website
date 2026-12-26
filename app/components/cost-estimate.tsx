import { useState } from "react";
import { CREDIT_PRICE, GST_PERCENT, inr, plans, priceOf, YEAR_MONTHS_PAID, type Interval, type Kind } from "../config/plans";
import { TextLink } from "./ui";

// What Enterprised costs, from the same plan table as /pricing (app/config/plans.ts), so the two cannot disagree.
// Store: pick orders a month; we show the smallest plan that covers them (no overage maths inside a plan).
// Lead website: no orders, so every plan's price is shown. Prices are before GST. Works from 320px up: stacked, 44px touch targets.
const MAX_ORDERS = 3000;
const pill = (on: boolean) => `min-h-11 flex-1 rounded-full px-4 text-sm font-medium transition-colors sm:flex-none ${on ? "bg-ink text-white" : "bg-surface hover:bg-black/5"}`;

export function CostEstimate({ kind: initial = "shop" }: { kind?: Kind }) {
	const [kind, setKind] = useState<Kind>(initial);
	const [interval, setInterval_] = useState<Interval>("month");
	const [orders, setOrders] = useState(100);
	const plan = plans.find((p) => orders <= p.orders) ?? plans[plans.length - 1];
	const extra = Math.max(0, orders - MAX_ORDERS) * CREDIT_PRICE;
	const base = priceOf(plan, kind, interval);
	const per = interval === "year" ? "a year" : "a month";
	return (
		<div className="rounded-card border border-line bg-surface p-4 sm:p-6">
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<div className="flex gap-2" role="group" aria-label="What are you building">
					<button type="button" className={pill(kind === "shop")} aria-pressed={kind === "shop"} onClick={() => setKind("shop")}>Online store</button>
					<button type="button" className={pill(kind === "leads")} aria-pressed={kind === "leads"} onClick={() => setKind("leads")}>Lead website</button>
				</div>
				<div className="flex gap-2" role="group" aria-label="How you pay">
					<button type="button" className={pill(interval === "month")} aria-pressed={interval === "month"} onClick={() => setInterval_("month")}>Monthly</button>
					<button type="button" className={pill(interval === "year")} aria-pressed={interval === "year"} onClick={() => setInterval_("year")}>Yearly: pay {YEAR_MONTHS_PAID} months</button>
				</div>
			</div>

			{kind === "shop" ? (
				<div className="mt-6 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center">
					<div>
						<label htmlFor="orders" className="block font-medium">Orders a month: <span className="tabular">{orders.toLocaleString("en-IN")}{orders >= MAX_ORDERS ? "+" : ""}</span></label>
						<input id="orders" type="range" min={0} max={MAX_ORDERS} step={25} value={orders} onChange={(e) => setOrders(Number(e.target.value))} className="mt-3 h-11 w-full accent-ink" />
						<div className="flex justify-between text-xs text-muted"><span>0</span><span>{MAX_ORDERS.toLocaleString("en-IN")}</span></div>
						<p className="mt-3 text-sm text-muted">An order is a paid order in a calendar month. We charge per order, never a percentage of the order value.</p>
					</div>
					<div className="rounded-lg bg-white p-4 text-center shadow-[0_0_0_1px_rgb(0_0_0/.08)]" aria-live="polite">
						<p className="text-sm text-muted">{plan.name} plan</p>
						<p className="tabular text-4xl font-semibold tracking-tight">{inr(base)}<span className="ml-1 text-base font-normal text-muted">{per}</span></p>
						<p className="mt-1 text-sm text-muted">{plan.monthly === 0 ? "Try it on a subdomain." : `Covers up to ${plan.orders.toLocaleString("en-IN")} orders a month`}{interval === "year" && plan.monthly > 0 ? `, ${inr(base / 12)} a month on average` : ""}</p>
						{extra > 0 && <p className="mt-1 text-sm">Beyond {MAX_ORDERS.toLocaleString("en-IN")} orders it is {inr(CREDIT_PRICE)} for each extra order.</p>}
					</div>
				</div>
			) : (
				<div className="mt-6">
					<p className="text-sm text-muted">A lead website collects enquiries and bookings instead of orders, so it costs about half of a store plan.</p>
					<ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
						{plans.map((p) => (
							<li key={p.id} className="rounded-lg bg-white p-4 shadow-[0_0_0_1px_rgb(0_0_0/.08)]">
								<p className="font-medium">{p.name}</p>
								<p className="tabular text-2xl font-semibold tracking-tight">{inr(priceOf(p, "leads", interval))}</p>
								<p className="text-xs text-muted">{per}{p.monthly === 0 ? ", subdomain only" : ""}</p>
							</li>
						))}
					</ul>
				</div>
			)}
			<p className="mt-4 text-sm text-muted">Prices are before {GST_PERCENT}% GST. See every plan and limit on the <TextLink href="/pricing">pricing page</TextLink>{kind === "shop" ? <>, or compare with Shopify in the <TextLink href="/online-store-pricing-calculator">pricing calculator</TextLink></> : null}.</p>
		</div>
	);
}
