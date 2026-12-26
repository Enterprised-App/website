import { VmCalculator } from "./vm-calculator";
import { allowances, plans, storageRates, usageRates } from "../config/plans";

const n = (v: number) => v.toLocaleString("en-IN");
const usd = (v: number) => `$${v >= 1 ? v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : v.toFixed(5).replace(/0+$/, "").padEnd(4, "0")}`;
const th = "border-b border-line px-4 py-3 font-medium";
const td = "border-b border-line px-4 py-3";

/** The pricing page's Platform tab: what each unit costs, what each plan includes. */
export function UsageRates() {
	const req = usageRates[0];
	const ours = req.perMillion;
	return (
		<section className="section wrap relative" aria-labelledby="usage">
			<img src="/faces/7.svg" alt="" aria-hidden width="288" height="288" draggable={false} className="face mb-5 size-28 rounded-full xl:absolute xl:right-6 xl:top-10 xl:mb-0 xl:size-72" />
			<h1 id="usage" className="text-4xl font-medium md:text-5xl">Pay per million, not per seat</h1>
			<p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">Websites, web apps, dashboards, internal tools and stores all run on the same meter. Every plan includes a monthly allowance of requests, emails, storage and AI chat, whatever you build. Orders are an extra allowance that only applies to online stores. Beyond it, these are the rates. Prices are in US dollars. A store billed in rupees, euros or pounds pays the equivalent, and Indian bills add GST.</p>
			<p className="mt-3 max-w-2xl rounded-card border border-line bg-white px-4 py-3 text-sm text-muted">Your usage is counted for each store and shown under Billing in your dashboard. Add dollars to your account balance, or turn on autopay, and anything beyond the allowance is billed at these rates the next month, with amounts under $0.10 waived. With neither, a store stops at its allowance. AI chat always stops at its allowance. Object storage is counted once a day and billed on the month's average. Coming soon: metering for writes, lists and reads, which for now are included in fair use.</p>

			<h2 className="mt-10 text-2xl font-medium">Rates</h2>
			<div className="mt-4 overflow-x-auto rounded-card border border-line bg-white">
				<table className="w-full min-w-[640px] border-collapse text-left text-sm sm:text-base">
					<thead className="bg-surface"><tr><th className={th}>What</th><th className={th}>Per 1,000</th><th className={th}>Per 10,000</th><th className={th}>Per 1 million</th></tr></thead>
					<tbody>{usageRates.map((r) => (
						<tr key={r.unit}>
							<th className={`${td} font-normal`}>{r.unit}<span className="block text-sm text-muted">{r.what}</span></th>
							<td className={`${td} tabular`}>{usd(r.perThousand)}</td>
							<td className={`${td} tabular${r.unit === "Emails sent" ? " font-medium" : ""}`}>{usd(r.perThousand * 10)}</td>
							<td className={`${td} tabular font-medium`}>{usd(r.perMillion)}</td>
						</tr>
					))}</tbody>
				</table>
			</div>
			<p className="mt-2 text-sm text-muted">The same rate in every region. Outside India it is billed in US dollars. In India it is converted at ₹85 to $1 (plus GST), with no price parity markup.</p>

			<h2 className="mt-12 text-2xl font-medium">Object storage</h2>
			<p className="mt-2 max-w-2xl text-muted">Images, files and uploads. Downloads are never charged for: there is no egress fee.</p>
			<div className="mt-4 overflow-x-auto rounded-card border border-line bg-white">
				<table className="w-full min-w-[640px] border-collapse text-left text-sm sm:text-base">
					<thead className="bg-surface"><tr><th className={th}>What</th><th className={th}>Per 1,000</th><th className={th}>Per 10,000</th><th className={th}>Per 1 million</th></tr></thead>
					<tbody>
						<tr><th className={`${td} font-normal`}>Stored data<span className="block text-sm text-muted">Per GB, per month</span></th><td className={`${td} tabular font-medium`} colSpan={3}>{usd(storageRates.perGbMonth)} per GB a month <span className="font-normal text-muted">· 100 GB is {usd(storageRates.perGbMonth * 100)} a month, 1 TB is {usd(storageRates.perGbMonth * 1000)}</span></td></tr>
						<tr><th className={`${td} font-normal`}>Writes and lists<span className="block text-sm text-muted">Uploading, copying and listing files</span></th><td className={`${td} tabular`}>{usd(storageRates.writesPerMillion / 1000)}</td><td className={`${td} tabular`}>{usd(storageRates.writesPerMillion / 100)}</td><td className={`${td} tabular font-medium`}>{usd(storageRates.writesPerMillion)}</td></tr>
						<tr><th className={`${td} font-normal`}>Reads<span className="block text-sm text-muted">Serving and fetching files</span></th><td className={`${td} tabular`}>{usd(storageRates.readsPerMillion / 1000)}</td><td className={`${td} tabular`}>{usd(storageRates.readsPerMillion / 100)}</td><td className={`${td} tabular font-medium`}>{usd(storageRates.readsPerMillion)}</td></tr>
						<tr><th className={`${td} font-normal`}>Downloads (egress)<span className="block text-sm text-muted">Per GB</span></th><td className={`${td} font-medium`} colSpan={3}>Free, no charge per GB</td></tr>
					</tbody>
				</table>
			</div>

			<h2 className="mt-12 text-2xl font-medium">Included every month</h2>
			<div className="mt-4 overflow-x-auto rounded-card border border-line bg-white">
				<table className="w-full min-w-[760px] border-collapse text-left text-sm sm:text-base">
					<thead className="bg-surface"><tr><th className={th}>Plan</th><th className={th}>Requests</th><th className={th}>AI chat tokens</th><th className={th}>Emails</th><th className={th}>Object storage</th><th className={th}>Writes / reads</th></tr></thead>
					<tbody>{plans.map((p) => {
						const a = allowances[p.id];
						return <tr key={p.id}><th className={`${td} font-medium`}>{p.name}</th><td className={`${td} tabular`}>{n(a.requests)}</td><td className={`${td} tabular`}>{a.tokens ? n(a.tokens) : "None"}</td><td className={`${td} tabular`}>{n(a.emails)}</td><td className={`${td} tabular`}>{a.storageGb} GB</td><td className={`${td} tabular`}>{n(a.writes)} / {n(a.reads)}</td></tr>;
					})}</tbody>
				</table>
			</div>
			<p className="mt-2 text-sm text-muted">A lead website gets half of each. Allowances are per store, per month.</p>

			<VmCalculator />

			<h2 className="mt-12 text-2xl font-medium">Add dollars to your account</h2>
			<p className="mt-2 max-w-2xl text-muted">Put $5 to $500 on your account balance under Billing, whenever you like. Usage beyond your allowance is taken from it the month after, and your store keeps running past the allowance while the balance lasts. Prefer not to top up? Turn on autopay instead. Rupee bills add GST.</p>
		</section>
	);
}
