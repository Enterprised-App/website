import { useState } from "react";
import { bareMetal, HOURS_PER_MONTH, usdMoney, VM_PRICES_CHECKED_ON, VM_REGION, vms } from "../config/vms";
import { GST_PERCENT } from "../config/plans";
import { Button } from "./ui";

const BASIS = `Priced at AWS's own on-demand rate for Linux in ${VM_REGION}, checked ${VM_PRICES_CHECKED_ON}. In US dollars; Indian bills add ${GST_PERCENT}% GST. Storage and data transfer are not in these prices: tell us what you need when you ask.`;

/** The pricing page's always-on servers: a slider through the sizes, then whole physical servers. */
export function VmCalculator() {
	const [i, setI] = useState(1);
	const vm = vms[i];
	return (
		<section id="virtual-machines" aria-labelledby="vm-h" className="scroll-mt-24">
			<h2 id="vm-h" className="mt-12 text-2xl font-medium">Always-on servers for your backend</h2>
			<p className="mt-2 max-w-2xl text-muted">Serverless is the default, and it suits most projects. If your backend needs a server that stays on, 24 hours a day, ask for a virtual machine. They are for backends, not for your website's pages. Available on request.</p>
			<div className="mt-4 rounded-card border border-line bg-white p-5 md:p-6">
				<label htmlFor="vm-size" className="text-sm font-medium">Size: {vm.vcpu} vCPU, {vm.ramGb} GB memory</label>
				<input id="vm-size" type="range" min={0} max={vms.length - 1} step={1} value={i} onChange={(e) => setI(+e.target.value)} className="mt-3 block w-full cursor-pointer accent-brand" aria-valuetext={`${vm.vcpu} vCPU, ${vm.ramGb} GB memory`} />
				<div className="mt-1 flex justify-between text-xs text-muted tabular"><span>{vms[0].vcpu} vCPU</span><span>{vms[vms.length - 1].vcpu} vCPU</span></div>
				<div className="mt-5 grid gap-4 sm:grid-cols-2">
					<div><p className="text-sm text-muted">Per month, running all the time</p><p className="text-4xl font-medium tabular">{usdMoney(vm.perHour * HOURS_PER_MONTH)}</p></div>
					<div><p className="text-sm text-muted">Per hour</p><p className="text-4xl font-medium tabular">{usdMoney(vm.perHour)}</p></div>
				</div>
				<p className="mt-4 text-sm text-muted">A month is {HOURS_PER_MONTH} hours. General purpose, AWS size {vm.name}.</p>
				<div className="mt-4"><Button href="/contact">Ask for a virtual machine</Button></div>
			</div>

			<h3 className="mt-8 text-xl font-medium">Bare metal, on demand</h3>
			<p className="mt-2 max-w-2xl text-muted">Need a whole physical server to yourself? We can set one up on demand.</p>
			<div className="mt-3 overflow-x-auto rounded-card border border-line bg-white">
				<table className="w-full min-w-[520px] border-collapse text-left text-sm sm:text-base">
					<thead className="bg-surface"><tr><th className="border-b border-line px-4 py-3 font-medium">Server</th><th className="border-b border-line px-4 py-3 font-medium">vCPU</th><th className="border-b border-line px-4 py-3 font-medium">Memory</th><th className="border-b border-line px-4 py-3 font-medium">Per hour</th><th className="border-b border-line px-4 py-3 font-medium">Per month</th></tr></thead>
					<tbody>{bareMetal.map((b) => <tr key={b.name}><th className="border-b border-line px-4 py-3 font-medium">{b.name}</th><td className="border-b border-line px-4 py-3 tabular">{b.vcpu}</td><td className="border-b border-line px-4 py-3 tabular">{b.ramGb} GB</td><td className="border-b border-line px-4 py-3 tabular">{usdMoney(b.perHour)}</td><td className="border-b border-line px-4 py-3 tabular">{usdMoney(b.perHour * HOURS_PER_MONTH)}</td></tr>)}</tbody>
				</table>
			</div>
			<p className="mt-2 text-sm text-muted">{BASIS}</p>
			<div className="mt-4"><Button href="/contact">Ask for a bare metal server</Button></div>
		</section>
	);
}

/** A short card for the landing page and the store plans tab. */
export function VmCard({ href = "/pricing#virtual-machines", onClick }: { href?: string; onClick?: () => void }) {
	const from = vms[0];
	return (
		<div className="flex flex-col items-start gap-2 rounded-card bg-surface p-6 md:p-8">
			<span className="text-sm text-muted">For backends · available on request</span>
			<h3 className="text-[22px] font-medium">Want a server that stays on, instead of serverless?</h3>
			<p className="max-w-2xl text-muted">Ask for a virtual machine that runs 24/7, or a whole bare metal server on demand. Priced at AWS's own rate: from {usdMoney(from.perHour * HOURS_PER_MONTH)} a month for {from.vcpu} vCPU and {from.ramGb} GB, with a slider on the pricing page to work out your size.</p>
			<div className="pt-3">{onClick ? <button type="button" onClick={onClick} className="btn btn-dark cursor-pointer">Work out the price</button> : <Button href={href}>Work out the price</Button>}</div>
		</div>
	);
}
