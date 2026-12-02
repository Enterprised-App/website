import { plans, inr, GST_PERCENT } from "../config/plans";
import { site } from "../config/site";
import { track } from "../lib/analytics";
import { Card } from "./ui";

// ids to show; the home page could use a subset.
export function PlanCards({ ids, compact }: { ids?: string[]; compact?: boolean }) {
	const list = plans.filter((p) => !ids || ids.includes(p.id));
	const free = (id: string) => id === "free";
	return (
		<div className={`grid gap-4 ${compact ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-2 xl:grid-cols-5"}`}>
			{list.map((p) => {
				const price = p.id === "business" ? "From " + inr(p.monthly) : free(p.id) ? "₹0" : inr(p.monthly);
				const per = free(p.id) ? " free plan" : " a month + GST";
				const href = p.id === "business" ? site.bookingUrl : `${site.signupUrl}?plan=${p.id}`;
				return (
					<Card key={p.id} tone="gray" className="flex flex-col gap-3">
						<div className="flex items-center justify-between"><h3 className="text-2xl font-bold">{p.name}</h3></div>
						<p className="text-muted">{p.tagline}</p>
						<p className="tabular text-xl sm:text-3xl font-bold">{price}<span className="text-base font-normal text-muted">{per}</span></p>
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
