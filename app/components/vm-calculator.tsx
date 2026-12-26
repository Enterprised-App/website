import { useState } from "react";
import { bareMetal, BARE_METAL_FROM_USD, cheapest, families, HOURS_PER_MONTH, stopOf, usdMoney, VM_PRICES_CHECKED_ON, VM_REGION } from "../config/vms";
import { GST_PERCENT } from "../config/plans";
import { FX, useCurrency } from "../lib/currency";
import { Button } from "./ui";

/** AWS prices are in dollars. Visitors in India see rupees at the site's rate (like the rest of this page, with GST on top); everyone else sees dollars. */
function useVmMoney() {
	const { cur } = useCurrency();
	return (usd: number, digits = 2) => cur === "INR" ? `₹${(usd * FX.USD.rate).toLocaleString("en-IN", { minimumFractionDigits: usd * FX.USD.rate < 1 ? 4 : 2, maximumFractionDigits: usd * FX.USD.rate < 1 ? 4 : 2 })}` : usdMoney(usd, digits);
}

const TAX = `Amounts exclude GST; Indian bills add ${GST_PERCENT}%, and rupees are worked out at ₹${FX.USD.rate} to the dollar. Storage and data transfer are not in these prices: tell us what you need when you ask.`;
const BASIS = `Virtual machines are priced at AWS's own on-demand rate for Linux in ${VM_REGION}, checked ${VM_PRICES_CHECKED_ON}. ${TAX}`;
const BARE_BASIS = `On-demand servers are priced by the hour, and a month is ${HOURS_PER_MONTH} hours. ${TAX}`;

const pill = (on: boolean) => `cursor-pointer rounded-full border px-4 py-1.5 text-sm transition-colors ${on ? "border-ink bg-ink text-white" : "border-line bg-white text-muted hover:text-ink"}`;

/** The pricing page's always-on servers: pick a type, slide through the sizes, set how many, then whole physical servers. */
export function VmCalculator() {
	const money = useVmMoney();
	const { cur } = useCurrency();
	const [f, setF] = useState(2), [i, setI] = useState(1), [count, setCount] = useState(1);
	const list = families[f].vms, vm = list[Math.min(i, list.length - 1)];
	const month = vm.perHour * HOURS_PER_MONTH * count;
	return (
		<section id="virtual-machines" aria-labelledby="vm-h" className="scroll-mt-24">
			<h2 id="vm-h" className="mt-12 text-2xl font-medium">Always-on servers for your backend</h2>
			<p className="mt-2 max-w-2xl text-muted">Serverless is the default, and it suits most projects. If your backend needs a server that stays on, 24 hours a day, ask for a virtual machine. They are for backends, not for your website's pages. Available on request.</p>
			<div className="mt-4 rounded-card border border-line bg-white p-5 md:p-6">
				<div role="group" aria-label="Type of server" className="flex flex-wrap gap-2">
					{families.map((x, n) => <button key={x.id} type="button" aria-pressed={n === f} onClick={() => { setF(n); setI((v) => Math.min(v, families[n].vms.length - 1)); }} className={pill(n === f)}>{x.label}</button>)}
				</div>
				<p className="mt-2 text-sm text-muted">{families[f].note}</p>

				<label htmlFor="vm-size" className="mt-5 block text-sm font-medium">Size: {vm.vcpu} vCPU, {vm.ramGb} GB memory{vm.gpu ? `, ${vm.gpu} GPU` : ""}</label>
				<input id="vm-size" type="range" min={0} max={list.length - 1} step={1} value={list.indexOf(vm)} onChange={(e) => setI(+e.target.value)} className="mt-3 block w-full cursor-pointer accent-brand" aria-valuetext={`${vm.vcpu} vCPU, ${vm.ramGb} GB memory${vm.gpu ? `, ${vm.gpu} GPU` : ""}`} />
				<div aria-hidden className="mt-1 flex justify-between text-xs text-muted tabular">{list.map((v) => <span key={v.name} className={v === vm ? "font-medium text-ink" : ""}>{stopOf(v.name)}</span>)}</div>

				<div className="mt-5 flex items-center gap-3">
					<label htmlFor="vm-count" className="text-sm font-medium">Servers</label>
					<div className="flex items-center rounded-full border border-line">
						<button type="button" aria-label="One fewer server" disabled={count <= 1} onClick={() => setCount((c) => Math.max(1, c - 1))} className="size-9 cursor-pointer rounded-full text-lg disabled:cursor-not-allowed disabled:opacity-30">−</button>
						<input id="vm-count" inputMode="numeric" value={count} onChange={(e) => { const v = parseInt(e.target.value.replace(/\D/g, ""), 10); setCount(Number.isNaN(v) ? 1 : Math.min(50, Math.max(1, v))); }} className="w-10 bg-transparent text-center tabular outline-none" />
						<button type="button" aria-label="One more server" disabled={count >= 50} onClick={() => setCount((c) => Math.min(50, c + 1))} className="size-9 cursor-pointer rounded-full text-lg disabled:cursor-not-allowed disabled:opacity-30">+</button>
					</div>
				</div>

				<div className="mt-6 grid gap-4 sm:grid-cols-2" aria-live="polite">
					<div><p className="text-sm text-muted">Per month, running all the time</p><p className="text-4xl font-medium tabular">{money(month)}</p></div>
					<div><p className="text-sm text-muted">Per hour{count > 1 ? `, for ${count} servers` : ""}</p><p className="text-4xl font-medium tabular">{money(vm.perHour * count, 4)}</p></div>
				</div>
				<p className="mt-4 text-sm text-muted">{count > 1 ? `${money(vm.perHour * HOURS_PER_MONTH)} a month each. ` : ""}A month is {HOURS_PER_MONTH} hours. {cur === "INR" ? `Plus ${GST_PERCENT}% GST. ` : ""}AWS size {vm.name}.</p>
				<p className="mt-3 text-sm text-muted">{BASIS}</p>
				<div className="mt-4"><Button href="/contact">Ask for a virtual machine</Button></div>
			</div>

			<h3 className="mt-8 text-xl font-medium">Bare metal, on demand</h3>
			<p className="mt-2 max-w-2xl text-muted">Need a whole physical server to yourself? We can set one up on demand, from small servers at {money(BARE_METAL_FROM_USD)} a month to very large ones.</p>
			<div className="mt-3 overflow-x-auto rounded-card border border-line bg-white">
				<table className="w-full min-w-[520px] border-collapse text-left text-sm sm:text-base">
					<thead className="bg-surface"><tr>{["Server", "vCPU", "Memory", "Per hour", "Per month"].map((h) => <th key={h} className="border-b border-line px-4 py-3 font-medium">{h}</th>)}</tr></thead>
					<tbody><tr><th className="border-b border-line px-4 py-3 font-medium">Starter</th><td className="border-b border-line px-4 py-3 text-muted" colSpan={2}>Ask us for the current options</td><td className="border-b border-line px-4 py-3 text-muted">Monthly</td><td className="border-b border-line px-4 py-3 tabular">From {money(BARE_METAL_FROM_USD)}</td></tr>{bareMetal.map((b) => <tr key={b.name}><th className="border-b border-line px-4 py-3 font-medium">{b.name}</th><td className="border-b border-line px-4 py-3 tabular">{b.vcpu}</td><td className="border-b border-line px-4 py-3 tabular">{b.ramGb} GB</td><td className="border-b border-line px-4 py-3 tabular">{money(b.perHour)}</td><td className="border-b border-line px-4 py-3 tabular">{money(b.perHour * HOURS_PER_MONTH)}</td></tr>)}</tbody>
				</table>
			</div>
			<p className="mt-2 text-sm text-muted">{BARE_BASIS}</p>
			<div className="mt-4"><Button href="/contact">Ask for a bare metal server</Button></div>
		</section>
	);
}

/** A short card for the landing page and the store plans tab. */
export function VmCard({ href = "/pricing#virtual-machines", onClick }: { href?: string; onClick?: () => void }) {
	const money = useVmMoney();
	const from = cheapest;
	return (
		<div className="flex flex-col items-start gap-2 rounded-card bg-surface p-6 md:p-8">
			<span className="text-sm text-muted">For backends · available on request</span>
			<h3 className="text-[22px] font-medium">Want a server that stays on, instead of serverless?</h3>
			<p className="max-w-2xl text-muted">Ask for a virtual machine that runs 24/7, priced at AWS's own rate: from {money(from.perHour * HOURS_PER_MONTH)} a month for {from.vcpu} vCPU and {from.ramGb} GB, with a calculator on the pricing page to work out your size. Or ask for a bare metal server, from {money(BARE_METAL_FROM_USD)} a month.</p>
			<div className="pt-3">{onClick ? <button type="button" onClick={onClick} className="btn btn-dark cursor-pointer">Work out the price</button> : <Button href={href}>Work out the price</Button>}</div>
		</div>
	);
}
