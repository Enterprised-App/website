import type { Route } from "./+types/migrate";
import { site } from "../config/site";
import { en } from "../../content/en";
import { Accordion, Card, ComparisonTable } from "../components/ui";
import { ApiForm } from "../components/forms";
import { JsonLd, faqLd } from "../lib/seo";

export const meta = (_: Route.MetaArgs) => [{ title: `Migrate from Shopify to ${site.name} | Online store builder` }, { name: "description", content: "Move products, customers, orders and URLs from Shopify. Old links redirect so search traffic survives." }];

export default function Migrate() {
	return (
		<section className="section wrap">
			<JsonLd data={faqLd(en.migrateFaq)} />
			<h1 className="max-w-3xl text-xl sm:text-3xl sm:text-5xl font-bold">Move from Shopify without losing a thing</h1>
			<ul className="mt-6 grid gap-3 md:grid-cols-2">{en.shopifyPoints.map((p) => <li key={p} className="flex gap-2"><span aria-hidden>✓</span>{p}</li>)}</ul>
			<p className="mt-3 text-sm text-muted">Designed to import up to 5,000 products in about 30 minutes (target).</p>
			<ol className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">{en.migrateSteps.map(([t, d], i) => <li key={t}><Card><span className="tabular text-2xl font-bold text-accent-text">{i + 1}</span><h2 className="text-[20px] font-bold">{t}</h2><p className="text-muted">{d}</p></Card></li>)}</ol>
			<h2 className="mt-12 mb-4 text-xl sm:text-3xl font-bold">What moves, and what you rebuild</h2>
			<ComparisonTable head={["Item", "What happens"]} rows={en.migrateMoves.map((r) => [...r])} />
			<p className="mt-3 text-muted">Shopify themes cannot be imported directly. We are honest about the limits: no one can promise your rankings.</p>
			<h2 className="mt-12 mb-4 text-xl sm:text-3xl font-bold">SEO checklist</h2>
			<ul className="list-disc pl-5">{en.migrateSeo.map((s) => <li key={s}>{s}</li>)}</ul>
			<div className="mt-12 grid gap-8 md:grid-cols-2">
				<Card><h2 className="mb-3 text-2xl font-bold">Book a free migration call</h2>
					<ApiForm kind="migration_call" submit="Request a call" fields={[{ name: "name", label: "Name", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "phone", label: "Phone", type: "tel" }, { name: "shopifyUrl", label: "Your Shopify store URL", type: "url" }]} /></Card>
				<div><h2 className="mb-3 text-2xl font-bold">Questions</h2><Accordion items={en.migrateFaq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} /></div>
			</div>
		</section>
	);
}
