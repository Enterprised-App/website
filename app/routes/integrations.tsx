import type { Route } from "./+types/integrations";
import { site } from "../config/site";
import { en } from "../../content/en";
import { Eyebrow, ToolGrid } from "../components/bits";
import { LearnRow } from "../components/bits";

export const meta = (_: Route.MetaArgs) => [{ title: `Integrations | ${site.name} online store builder` }, { name: "description", content: "Works with Razorpay, Cashfree, Shiprocket, Delhivery, WhatsApp, Tally and Zoho Books." }];

export default function Integrations() {
	return (
		<section className="section mx-auto max-w-[960px] px-4">
			<Eyebrow>Integrations</Eyebrow>
			<h1 className="text-2xl sm:text-4xl font-medium md:text-5xl">Works with the tools you already use</h1>
			<p className="mt-3 max-w-2xl text-lg text-muted">Connect your own accounts. We say works with: these are not partnerships or endorsements.</p>
			<div className="mt-8"><ToolGrid tools={en.worksWith} /></div>
			<LearnRow links={[["Connect Razorpay", "https://docs.enterprised.app/docs/payments/connect-razorpay"], ["Connect Cashfree", "https://docs.enterprised.app/docs/payments/connect-cashfree"], ["Shiprocket", "https://docs.enterprised.app/docs/orders-and-shipping/shiprocket"], ["More", "https://docs.enterprised.app/docs"]]} />
		</section>
	);
}
