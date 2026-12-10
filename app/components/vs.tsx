import { useState } from "react";
import { compare, inr } from "../config/plans";
import { site } from "../config/site";
import { COMPETITORS_CHECKED_ON, planCost, rowLabels, us, type Cell, type Competitor } from "../../content/competitors";

// A competitor's logo, or a lettermark tile when we have no clean SVG.
// Some brands only publish a white logo (for dark backgrounds); invert those so they read on white.
const WHITE_LOGOS = new Set(["instamojo"]);
export const CompLogo = ({ c, h = 24 }: { c: Pick<Competitor, "name" | "logo">; h?: number }) =>
	c.logo ? <img src={`/logos/${c.logo}.svg`} alt="" style={{ height: h, maxWidth: h * 5, filter: WHITE_LOGOS.has(c.logo) ? "invert(1) hue-rotate(180deg)" : undefined }} className="w-auto object-contain" />
		: <span className="inline-grid place-items-center rounded-lg bg-[#111111] font-semibold text-white" style={{ width: h, height: h, fontSize: h / 2 }}>{c.name[0]}</span>;

const MARK = { yes: ["✓", "text-[#15803d]"], no: ["✕", "text-[#cc3f00]"], partial: ["!", "text-[#b45309]"], check: ["–", "text-muted"] } as const;
export const Mark = ({ v, note }: { v: keyof typeof MARK; note: string }) => (
	<span className="flex items-start gap-2"><span aria-hidden className={`mt-0.5 font-bold ${MARK[v][1]}`}>{MARK[v][0]}</span><span>{note}</span></span>
);

// Feature table: Enterprised against one or more competitors. Ecommerce rows by default; backend pages pass their own.
type Rival = Pick<Competitor, "slug" | "name" | "logo"> & { rows: Record<string, Cell> };
export function VsTable({ rivals, labels = rowLabels, ours = us, status, rows = Object.keys(labels) }: { rivals: Rival[]; labels?: Record<string, string>; ours?: Record<string, Cell>; status?: string; rows?: string[] }) {
	const brands = [{ key: "us", name: site.name, logo: <img src="/logo.svg" alt="" className="size-4" />, cell: (k: string) => ours[k] },
		...rivals.map((c) => ({ key: c.slug, name: c.name, logo: <CompLogo c={c} h={16} />, cell: (k: string) => c.rows[k] }))];
	return (<>
		{/* Phones: one card per row, each brand on its own line, so no column is pushed off-screen. */}
		<div className="space-y-3 md:hidden">
			{status && <p className="text-sm text-muted">{site.name}: <span className="rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-ink">{status}</span></p>}
			{rows.map((k) => (
				<div key={k} className="rounded-card border border-line bg-white p-4 text-sm">
					<p className="font-medium">{labels[k]}</p>
					<dl className="mt-2.5 space-y-2">{brands.map((b) => (
						<div key={b.key} className="grid grid-cols-[minmax(0,7.5rem)_1fr] items-start gap-3">
							<dt className="flex min-w-0 items-center gap-1.5 text-muted">{b.logo}<span className="truncate">{b.name}</span></dt>
							<dd className="min-w-0"><Mark {...b.cell(k)} /></dd>
						</div>))}</dl>
				</div>))}
		</div>
		<div className="hidden overflow-x-auto rounded-card border border-line bg-white md:block">
			<table className="w-full min-w-[640px] border-collapse text-left text-sm">
				<thead><tr className="bg-surface">
					<th className="w-[22%] border-b border-line px-4 py-3" />
					<th className="border-b border-l border-line px-4 py-3"><span className="flex items-center gap-2 font-medium"><img src="/logo.svg" alt="" className="size-5" />{site.name}{status && <span className="rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-muted">{status}</span>}</span></th>
					{rivals.map((c) => <th key={c.slug} className="border-b border-l border-line px-4 py-3"><span className="flex items-center gap-2 font-medium"><CompLogo c={c} h={16} />{c.name}</span></th>)}
				</tr></thead>
				<tbody>{rows.map((k, i) => (
					<tr key={k}>
						<th className={`px-4 py-3 font-medium ${i < rows.length - 1 ? "border-b border-line" : ""}`}>{labels[k]}</th>
						<td className={`border-l border-line px-4 py-3 ${i < rows.length - 1 ? "border-b" : ""}`}><Mark {...ours[k]} /></td>
						{rivals.map((c) => <td key={c.slug} className={`border-l border-line px-4 py-3 ${i < rows.length - 1 ? "border-b" : ""}`}><Mark {...c.rows[k]} /></td>)}
					</tr>))}</tbody>
			</table>
		</div>
	</>);
}

// What a month of orders costs on the competitor's cheapest plan for your numbers, against Enterprised.
// When the competitor's fee already includes payment processing, Razorpay's standard 2% is added to our side to be fair.
export function VsCalculator({ c }: { c: Competitor }) {
	const [aov, setAov] = useState(1000), [orders, setOrders] = useState(300);
	const sales = aov * orders, ours = compare(sales, orders).plan;
	const gw = c.gatewayIncluded ? Math.round(sales * 0.02) : 0;
	const theirs = c.plans!.map((p) => ({ p, total: planCost(p, aov, orders) })).sort((a, b) => a.total - b.total)[0];
	const save = theirs.total - (ours.monthly + gw);
	const pct = (v: number, min: number, max: number) => ({ "--p": ((v - min) / (max - min)) * 100 }) as React.CSSProperties;
	return (
		<div className="rounded-[28px] bg-[var(--panel)] p-6 md:p-10">
			<div className="grid gap-8 md:grid-cols-2">
				<div><label htmlFor="vs-aov" className="text-muted">Average order value</label><p className="tabular text-3xl font-medium">{inr(aov)}</p>
					<input id="vs-aov" type="range" min={100} max={10000} step={50} value={aov} onChange={(e) => setAov(+e.target.value)} className="logo-range" style={pct(aov, 100, 10000)} /></div>
				<div><label htmlFor="vs-orders" className="text-muted">Orders a month</label><p className="tabular text-3xl font-medium">{orders.toLocaleString("en-IN")}</p>
					<input id="vs-orders" type="range" min={10} max={5000} step={10} value={orders} onChange={(e) => setOrders(+e.target.value)} className="logo-range" style={pct(orders, 10, 5000)} /></div>
			</div>
			<div className="tabular mt-6 grid gap-3 md:grid-cols-3" aria-live="polite">
				<div className="rounded-card border border-line bg-white p-5"><p className="flex items-center gap-2 text-muted"><CompLogo c={c} h={16} /> {theirs.p.name} plan</p><p className="mt-1 text-3xl font-semibold">{inr(theirs.total)}</p><p className="text-sm text-muted">a month, plan and fees on {inr(sales)} of sales</p></div>
				<div className="rounded-card border border-line bg-white p-5"><p className="flex items-center gap-2 text-muted"><img src="/logo.svg" alt="" className="size-4" /> {ours.name}</p><p className="mt-1 text-3xl font-semibold">{inr(ours.monthly + gw)}</p><p className="text-sm text-muted">a month{gw ? `, including ${inr(gw)} gateway fees` : ", charged per order"}</p></div>
				<div className="rounded-card border border-line bg-white p-5"><p className="text-muted">You save every month</p><p className="mt-1 text-3xl font-semibold text-[#15803d]">{inr(Math.max(0, save))}</p><p className="text-sm text-muted">{inr(Math.max(0, save) * 12)} a year</p></div>
			</div>
			<p className="mt-4 text-xs text-muted">{c.name} prices from <a className="underline" href={c.pricingUrl}>their pricing page</a>, checked on {COMPETITORS_CHECKED_ON}, excluding GST. We pick their cheapest plan for your numbers. {c.gatewayIncluded ? `${c.name}'s fee includes payment processing, so Razorpay's standard 2% is added to ${site.name}.` : "Payment gateway fees are extra on both."}</p>
		</div>
	);
}
