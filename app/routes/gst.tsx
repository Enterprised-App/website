import type { Route } from "./+types/gst";
import { site } from "../config/site";
import { en } from "../../content/en";
import { Button } from "../components/ui";
import { Eyebrow } from "../components/bits";

export const meta = (_: Route.MetaArgs) => [{ title: `GST invoices for online stores in India | ${site.name}` }, { tagName: "link", rel: "canonical", href: `https://${site.domain}/in/gst` }, { name: "description", content: "GST-ready invoices: HSN codes, CGST, SGST and IGST split, credit notes and monthly GSTR-1 figures." }];

export default function Gst() {
	return (
		<section className="section mx-auto max-w-[960px] px-4">
			<Eyebrow>GST</Eyebrow>
			<h1 className="text-2xl sm:text-4xl font-medium md:text-5xl">Invoices your accountant will not argue with</h1>
			<div className="mt-10 grid gap-8 md:grid-cols-2">
				<div className="tabular rounded-card bg-surface p-5 text-sm" aria-label="Sample invoice">
					<p className="font-bold">Sample Store · Tax invoice INV/26-27/00001</p>
					<p className="text-muted">GSTIN 29ABCDE1234F1Z5 (sample)</p>
					<table className="mt-3 w-full"><thead><tr className="text-left"><th>Item</th><th>HSN</th><th className="text-right">Taxable</th></tr></thead>
						<tbody><tr><td>Cotton kurta</td><td>6104</td><td className="text-right">₹1,000.00</td></tr>
						<tr><td colSpan={2}>CGST 2.5%</td><td className="text-right">₹25.00</td></tr><tr><td colSpan={2}>SGST 2.5%</td><td className="text-right">₹25.00</td></tr>
						<tr className="font-bold"><td colSpan={2}>Total</td><td className="text-right">₹1,050.00</td></tr></tbody></table>
				</div>
				<ul className="list-disc space-y-2 pl-5">{en.gstBullets.map((b) => <li key={b}>{b}</li>)}</ul>
			</div>
			<p className="mt-6 text-sm text-muted">Tax rules change. You set your rates; confirm your filing with your CA, CPA or CFA.</p>
			<div className="mt-8"><Button href={site.signupUrl}>Start free</Button></div>
		</section>
	);
}
