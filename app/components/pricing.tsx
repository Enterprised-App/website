import { plans, GST_PERCENT, leadBullets, priceOf, YEAR_MONTHS_PAID, type Interval, type Kind } from "../config/plans";
import { useCurrency, useMoney } from "../lib/currency";
import { site } from "../config/site";
import { track } from "../lib/analytics";
import { Card } from "./ui";

const tones = ["gray", "purple", "orange", "sand"] as const;

// Cards show the first few bullets; the rest sit in "Compare plans" below, which "View other features" scrolls to.
// ids to show; the home page could use a subset.
export function PlanCards({ ids, compact, kind = "shop", interval = "month" }: { ids?: string[]; compact?: boolean; kind?: Kind; interval?: Interval }) {
	const money = useMoney();
	const list = plans.filter((p) => !ids || ids.includes(p.id));
	return (
		<div data-plans className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-8">
			{list.map((p, i) => {
				const free = p.monthly === 0;
				return (
					<Card key={p.id} tone={tones[i % 4]} className="flex flex-col gap-3">
						<h3 className="text-xl font-medium sm:text-2xl">{p.name}</h3>
						<p className="tabular text-2xl font-semibold tracking-tight sm:text-4xl">{money(priceOf(p, kind, interval))}<span className="text-sm font-normal text-muted">{free ? " free" : interval === "year" ? " a year" : " a month"}</span></p>
						{!free && interval === "year" && <p className="text-sm font-medium">{YEAR_MONTHS_PAID} months for 12: 2 months free</p>}
						{kind === "shop" && "perOrder" in p && <p className="text-sm font-medium">About {money(Number(p.perOrder.replace("₹", "")))} an order</p>}
						<p className="text-muted">{kind === "leads" ? `For ${p.id === "free" ? "trying it out" : p.id === "starter" ? "a business getting its first enquiries" : p.id === "growth" ? "a steady flow of enquiries" : "many services and cities"}` : p.tagline}</p>
						{kind === "shop" && "includes" in p && <p className="text-sm font-medium">Everything in {p.includes}, plus:</p>}
						<ul className="space-y-1.5 text-sm">{(kind === "leads" ? leadBullets[p.id] : p.bullets).slice(0, compact ? 2 : 5).map((b) => <li key={b} className="flex gap-2"><span className="text-[#ad54ff]">✓</span>{b}</li>)}</ul>
						{!compact && <a href="#commerce-ai" onClick={() => track("plan_more_features_click", { plan: p.id })} className="btn btn-paper w-full px-5">View other features</a>}
						<div className="mt-auto pt-2">
							<a href={`${site.signupUrl}?plan=${p.id}`} onClick={() => track(compact ? "pricing_teaser_click" : "plan_card_click", { plan: p.id })}
								className={`btn w-full px-5 ${free ? "btn-paper" : "btn-dark"}`}>{free ? "Start free" : `Choose ${p.name}`}</a>
						</div>
					</Card>
				);
			})}
		</div>
	);
}
export const gstNote = `+ ${GST_PERCENT}% GST`;
/** GST only applies to Indian customers. */
export const useTaxNote = () => (useCurrency().cur === "INR" ? gstNote : "+ local taxes where they apply");
