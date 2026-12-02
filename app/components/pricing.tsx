import { useSearchParams } from "react-router";
import { plans, yearlySaving, inr, GST_PERCENT } from "../config/plans";
import { site } from "../config/site";
import { track } from "../lib/analytics";
import { Card } from "./ui";

export function BillingToggle() {
	const [sp, setSp] = useSearchParams();
	const yearly = sp.get("billing") !== "monthly";
	const set = (b: string) => { track("billing_toggle", { billing: b }); setSp({ billing: b }, { replace: true, preventScrollReset: true }); };
	return (
		<div role="group" aria-label="Billing period" className="inline-flex rounded-full border border-line bg-surface p-1">
			{(["monthly", "yearly"] as const).map((b) => (
				<button key={b} type="button" aria-pressed={(b === "yearly") === yearly} onClick={() => set(b)}
					className="min-h-11 rounded-full px-5 font-semibold capitalize aria-pressed:bg-brand aria-pressed:text-white">
					{b}{b === "yearly" && <span className="ml-2 text-sm">2 months free</span>}
				</button>
			))}
		</div>
	);
}

// ids to show; teaser uses a subset and no price toggle (defaults to yearly per month view = monthly list price).
export function PlanCards({ ids, yearly, compact }: { ids?: string[]; yearly: boolean; compact?: boolean }) {
	const list = plans.filter((p) => !ids || ids.includes(p.id));
	const free = (id: string) => id === "free";
	return (
		<div className={`grid gap-4 ${compact ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 xl:grid-cols-5"}`}>
			{list.map((p) => {
				const price = p.id === "business" ? "From " + inr(p.monthly) : free(p.id) ? "₹0" : yearly ? inr(p.yearly!) : inr(p.monthly);
				const per = free(p.id) ? " free plan" : p.id === "business" ? " a month + GST" : yearly ? " a year + GST" : " a month + GST";
				const href = p.id === "business" ? site.bookingUrl : `${site.signupUrl}?plan=${p.id}&billing=${yearly ? "yearly" : "monthly"}`;
				return (
					<Card key={p.id} tone="gray" className="flex flex-col gap-3">
						<div className="flex items-center justify-between"><h3 className="text-2xl font-bold">{p.name}</h3></div>
						<p className="text-muted">{p.tagline}</p>
						<p className="tabular text-3xl font-bold">{price}<span className="text-base font-normal text-muted">{per}</span></p>
						{yearly && yearlySaving(p) > 0 ? <p className="font-semibold text-success">Save {inr(yearlySaving(p))}</p>  : null}
						<ul className="list-disc space-y-1 pl-5">{(compact ? p.bullets.slice(0, 3) : p.bullets).map((b) => <li key={b}>{b}</li>)}</ul>
						<div className="mt-auto pt-2">
							<a href={href} onClick={() => track(compact ? "pricing_teaser_click" : "plan_card_click", { plan: p.id })}
								className="btn w-full btn-dark px-5 ">{p.id === "business" ? "Talk to us" : free(p.id) ? "Start free" : "Start free trial"}</a>
						</div>
					</Card>
				);
			})}
		</div>
	);
}
export const gstNote = `+ ${GST_PERCENT}% GST`;
