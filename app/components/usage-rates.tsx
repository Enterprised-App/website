import { allowances, CONVEX_CHECKED_ON, CONVEX_SOURCE, convex, GST_PERCENT, plans, USD_RATE, usageRates } from "../config/plans";

const n = (v: number) => v.toLocaleString("en-IN");
const inr = (v: number) => `₹${v < 1 ? v.toFixed(3) : v.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const usd = (v: number) => `$${v < 0.01 ? v.toFixed(5) : v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const th = "border-b border-line px-4 py-3 font-medium";
const td = "border-b border-line px-4 py-3";

/** The pricing page's Platform tab: what each unit costs, what each plan includes, and how that compares with Convex. */
export function UsageRates() {
	const req = usageRates[0];
	const ours = req.perMillion / USD_RATE;
	return (
		<section className="section wrap" aria-labelledby="usage">
			<h1 id="usage" className="text-4xl font-medium md:text-5xl">Pay per million, not per seat</h1>
			<p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">Dashboards, APIs, agents and stores run on the same meter. Every plan includes a monthly allowance. Beyond it, these are the rates. Prices exclude {GST_PERCENT}% GST.</p>
			<p className="mt-3 max-w-2xl rounded-card border border-line bg-white px-4 py-3 text-sm text-muted">Your usage is counted for each store and shown under Billing in your dashboard. With autopay on, anything beyond the allowance is billed at these rates the next month, and amounts under ₹10 are waived. Without autopay, and on the Free plan, a store stops at its allowance. AI chat always stops at its allowance.</p>

			<h2 className="mt-10 text-2xl font-medium">Rates</h2>
			<div className="mt-4 overflow-x-auto rounded-card border border-line bg-white">
				<table className="w-full min-w-[640px] border-collapse text-left text-sm sm:text-base">
					<thead className="bg-surface"><tr><th className={th}>What</th><th className={th}>Per 1,000</th><th className={th}>Per 1 million</th><th className={th}>Per 1 million in US$</th></tr></thead>
					<tbody>{usageRates.map((r) => (
						<tr key={r.unit}>
							<th className={`${td} font-normal`}>{r.unit}<span className="block text-sm text-muted">{r.what}</span></th>
							<td className={`${td} tabular`}>{inr(r.perThousand)}</td>
							<td className={`${td} tabular font-medium`}>{inr(r.perMillion)}</td>
							<td className={`${td} tabular text-muted`}>{usd(r.perMillion / USD_RATE)}</td>
						</tr>
					))}</tbody>
				</table>
			</div>
			<p className="mt-2 text-sm text-muted">US$ at ₹{USD_RATE} to $1, with no price parity markup. The rate is the same in every region.</p>

			<h2 className="mt-12 text-2xl font-medium">Included every month</h2>
			<div className="mt-4 overflow-x-auto rounded-card border border-line bg-white">
				<table className="w-full min-w-[640px] border-collapse text-left text-sm sm:text-base">
					<thead className="bg-surface"><tr><th className={th}>Plan</th><th className={th}>Requests</th><th className={th}>AI chat tokens</th><th className={th}>Emails</th></tr></thead>
					<tbody>{plans.map((p) => {
						const [r, t, e] = allowances[p.id];
						return <tr key={p.id}><th className={`${td} font-medium`}>{p.name}</th><td className={`${td} tabular`}>{n(r)}</td><td className={`${td} tabular`}>{t ? n(t) : "None"}</td><td className={`${td} tabular`}>{n(e)}</td></tr>;
					})}</tbody>
				</table>
			</div>
			<p className="mt-2 text-sm text-muted">A lead website gets half of each. Allowances are per store, per month.</p>

			<h2 className="mt-12 text-2xl font-medium">Compared with Convex</h2>
			<p className="mt-2 max-w-2xl text-muted">Convex is a backend you build an app on. Enterprised is the finished store, dashboard and checkout on top of one. The closest unit to compare is a request against a Convex function call.</p>
			<div className="mt-4 overflow-x-auto rounded-card border border-line bg-white">
				<table className="w-full min-w-[640px] border-collapse text-left text-sm sm:text-base">
					<thead className="bg-surface"><tr><th className={th}></th><th className={th}>Enterprised</th><th className={th}>Convex</th></tr></thead>
					<tbody>
						<tr><th className={`${td} font-normal`}>Each million requests beyond the allowance</th><td className={`${td} tabular font-medium`}>{usd(ours)}, the same on every plan</td><td className={`${td} tabular text-muted`}>{usd(convex.callsPro)} on Professional, {usd(convex.callsStarter)} on Starter</td></tr>
						<tr><th className={`${td} font-normal`}>Seats</th><td className={`${td} font-medium`}>No per-developer fee. Unlimited staff on paid plans.</td><td className={`${td} text-muted`}>${convex.seatPro} per developer a month on Professional</td></tr>
						<tr><th className={`${td} font-normal`}>Email sending</th><td className={`${td} tabular font-medium`}>{usd(usageRates[2].perThousand / USD_RATE)} per 1,000, built in</td><td className={`${td} text-muted`}>Not on their price list</td></tr>
						<tr><th className={`${td} font-normal`}>A store, checkout and dashboard</th><td className={`${td} font-medium`}>Included</td><td className={`${td} text-muted`}>You build them</td></tr>
						<tr><th className={`${td} font-normal`}>AI</th><td className={`${td} text-muted`}>Chat tokens at {usd(usageRates[1].perMillion / USD_RATE)} per million</td><td className={`${td} text-muted`}>Model prices at OpenRouter's rates</td></tr>
						<tr><th className={`${td} font-normal`}>Calls included with the first paid tier</th><td className={`${td} tabular text-muted`}>{n(allowances.starter[0])} on Starter</td><td className={`${td} tabular font-medium`}>{n(convex.includedCallsPro)} on Professional, which is ${convex.seatPro} per developer</td></tr>
					</tbody>
				</table>
			</div>
			<p className="mt-2 text-sm text-muted">Convex prices from <a className="underline" href={CONVEX_SOURCE} rel="noopener">convex.dev/pricing</a>, US East, checked {CONVEX_CHECKED_ON}. Their other regions cost 1.3 times as much. A request and a function call are not identical units.</p>
		</section>
	);
}
