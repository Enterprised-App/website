import { Link } from "react-router";
import type { Route } from "./+types/docs-home";
import { site } from "../config/site";
import { facts } from "../../content/facts";
import { Card, Chip } from "../components/ui";
import { DocsSearchBox } from "../components/docs";

export const meta = (_: Route.MetaArgs) => [{ title: `Documentation | ${site.name}` }, { name: "description", content: "Guides for building and running websites, apps, dashboards and stores: payments, GST, shipping, email, AI agents and moving from Shopify." }];

const quick = [["Create your store", "getting-started/create-your-store"], ["Connect Razorpay", "payments/connect-razorpay"], ["Connect Cashfree", "payments/connect-cashfree"], ["Set up GST", "gst-and-invoices/set-up-gst"], ["Import from Shopify", "migrate-from-shopify/run-the-importer"], ["Connect your domain", "getting-started/connect-your-domain"]];
const popular = ["payments/connect-razorpay", "gst-and-invoices/set-up-gst", "email-and-whatsapp/verify-your-sending-domain", "migrate-from-shopify/redirects-and-seo-checklist"];

export default function DocsHome() {
	return (
		<section className="section wrap">
			<h1 className="text-xl sm:text-3xl sm:text-5xl font-bold">Documentation</h1>
			<p className="mt-2 max-w-3xl text-lg text-muted">{facts.oneLine}</p>
			<p className="mt-2 text-muted">Written for sellers first. Developer docs are at the bottom.</p>
			<div className="mt-6 max-w-xl"><DocsSearchBox /></div>
			<ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">{quick.map(([t, s]) => <li key={s}><Card><Link className="text-xl font-bold after:absolute after:inset-0" to={`/docs/${s}`}>{t}</Link></Card></li>)}</ul>
			<h2 className="mt-12 text-2xl font-bold">Popular articles</h2>
			<ul className="mt-2 list-disc pl-5">{popular.map((s) => <li key={s}><Link className="text-accent-text underline" to={`/docs/${s}`}>{s.split("/")[1].replace(/-/g, " ")}</Link></li>)}</ul>
			<Card className="mt-8"><h2 className="text-[20px] font-bold">For developers <Chip>Coming soon</Chip></h2><p className="mt-1 text-muted">API and webhooks docs will be here when they ship. <Link className="text-accent-text underline" to="/docs/developers/api-overview">Preview</Link></p></Card>
			<Card className="mt-4"><h2 className="text-[20px] font-bold">Need a hand?</h2><p>Email <a className="underline" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> or ask in our <a className="underline" href={site.discordUrl}>Discord community</a>.</p></Card>
		</section>
	);
}
