import { Link } from "react-router";
import type { Route } from "./+types/learn";
import { site } from "../config/site";
import { terms } from "../../content/learn";
import { Eyebrow } from "../components/bits";
import { Card } from "../components/ui";
import { JsonLd } from "../lib/seo";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Seller glossary: GST, HSN, COD and RTO | ${site.name}` },
	{ name: "description", content: "Plain-English answers for Indian online sellers: GST, CGST, SGST, IGST, HSN codes, GSTIN, GSTR-1, COD, RTO, UPI and more." },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/learn` },
];
const tones = ["purple", "orange", "gray", "sand"] as const;

export default function Learn() {
	const ld = { "@context": "https://schema.org", "@type": "DefinedTermSet", name: "Enterprised seller glossary", hasDefinedTerm: terms.map((t) => ({ "@type": "DefinedTerm", name: t.term, description: t.answer, url: `https://${site.domain}/learn/${t.slug}` })) };
	return (
		<section className="section mx-auto max-w-[960px] px-4">
			<JsonLd data={ld} />
			<Eyebrow>Learn</Eyebrow>
			<h1 className="text-4xl font-medium md:text-5xl">Seller glossary</h1>
			<p className="mt-3 max-w-2xl text-lg text-muted">Short, plain answers to the terms Indian online sellers meet every day.</p>
			<ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
				{terms.map((t, i) => (
					<li key={t.slug}><Card tone={tones[i % 4]} className="relative h-full">
						<h2 className="text-[16px] font-medium capitalize"><Link to={`/learn/${t.slug}`} className="after:absolute after:inset-0">{t.term}</Link></h2>
						<p className="mt-1 line-clamp-3 text-sm text-muted">{t.answer}</p>
					</Card></li>
				))}
			</ul>
			<p className="mt-8 text-sm text-muted">Tax rules change. Confirm your own case with your CA, CPA or CFA.</p>
		</section>
	);
}
