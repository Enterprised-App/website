import { Link } from "react-router";
import type { Route } from "./+types/migrate-choose";
import { site } from "../config/site";
import { en } from "../../content/en";
import { migrations } from "../../content/migrations";
import { CompLogo } from "../components/vs";
import { HowTag } from "../components/migrate";
import { PostCta } from "../components/blog";
import { Accordion, Button, DiscordButton } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";
import { GeistArrowRight } from "../components/icons/geist";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Migrate your online store to ${site.name}: Shopify, WooCommerce, Wix and more | ${site.name}` },
	{ name: "description", content: `Move your online store to ${site.name} from Shopify, WooCommerce, Wix, Squarespace, Dukaan, Instamojo and other platforms, or start from Instagram and WhatsApp. Platform-by-platform guides.` },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/migrate` },
];

const EVERY: [string, string][] = [
	["Build on a preview link", "Your old store keeps selling while you set up the new one."],
	["Bring your data", "Products, customers and URLs come across; we help where there's no importer."],
	["Keep your rankings", "You add 301 redirects from your old URLs (Shopify's redirect export can be imported), and you resubmit your sitemap."],
	["Switch when ready", "Switch your old store over outside a sale. Your own domain is coming soon; until then the store runs on an Enterprised subdomain."],
];
const faq = [
	{ q: "How long does a migration take?", a: "Setting up a small store takes an afternoon. Bigger catalogues, theme work and checking redirects take longer; plan a few days and switch outside a sale." },
	{ q: "Will I lose my Google ranking?", a: "Redirects protect most of it, but no one can promise rankings. Follow the checklist on your platform's guide and watch Search Console after the switch." },
	{ q: "Does my store go offline during the move?", a: "No. You build and test on a preview link and switch the domain only when ready." },
	{ q: "Do I need to pay to try it?", a: "No. Start on the Free plan for up to 25 orders a month. Paid plans add more room, and your own domain once it launches (coming soon)." },
	{ q: "Can someone help me move?", a: "Yes. Ask in our Discord community and share your store link." },
];

// Platform cards (Shopify has its own page; every other platform has a guide at /migrate/:slug).
export default function MigrateChoose() {
	const ld = { "@context": "https://schema.org", "@type": "ItemList", name: `Migrate to ${site.name}`, itemListElement: migrations.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.name, url: `https://${site.domain}${m.href ?? `/migrate/${m.slug}`}` })) };
	return (
		<section className="section wrap">
			<JsonLd data={ld} /><JsonLd data={faqLd(faq)} />
			<div className="text-center">
				<h1 className="text-4xl font-medium md:text-6xl">Move your store to {site.name}</h1>
				<p className="mx-auto mt-4 max-w-2xl text-lg text-muted md:text-xl">Pick where you sell today. Each guide shows what moves, how to export your data and how to switch without losing your search traffic.</p>
			</div>
			<ul className="mx-auto mt-12 grid max-w-[1100px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
				{migrations.map((m) => (
					<li key={m.slug}><Link to={m.href ?? `/migrate/${m.slug}`} className="int-card relative flex h-full flex-col rounded-card border border-line bg-white p-3">
						<div className="grid aspect-[16/9] place-items-center rounded-xl bg-surface">
							{m.logo ? <span className="flex items-center gap-4"><CompLogo c={m} h={40} /><GeistArrowRight className="size-5 shrink-0 text-muted" /><img src="/logo.svg" alt="" className="size-9" /></span>
								: <span className="flex items-center gap-4"><span className="grid size-10 place-items-center rounded-xl bg-[#111111] text-lg font-semibold text-white">{m.name[0]}</span><GeistArrowRight className="size-5 shrink-0 text-muted" /><img src="/logo.svg" alt="" className="size-9" /></span>}
						</div>
						<div className="flex flex-1 flex-col px-2 pb-2 pt-4">
							<p className="text-xl font-semibold">From {m.name}</p>
							<p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{m.line}</p>
							<p className="mt-4"><HowTag how={m.how} /></p>
						</div>
					</Link></li>
				))}
			</ul>

			<div className="mx-auto mt-16 max-w-[1100px]">
				<h2 className="text-center text-3xl font-medium md:text-4xl">Every move includes</h2>
				<ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{EVERY.map(([t, d], i) => (
					<li key={t} className={`rounded-card p-5 ${["bg-[#f3e8ff]", "bg-[#ffeadd]", "bg-surface", "bg-[#f1ebe6]"][i]}`}>
						<span className="grid size-8 place-items-center rounded-full bg-[#111111] text-sm font-semibold text-white">{i + 1}</span>
						<p className="mt-3 font-semibold">{t}</p><p className="mt-1 text-muted">{d}</p>
					</li>))}</ol>
			</div>

			<div className="mx-auto mt-14 max-w-[1100px] rounded-card border border-line bg-white p-6 md:p-8">
				<h2 className="text-2xl font-medium">SEO checklist for any move</h2>
				<ul className="mt-4 grid gap-2 sm:grid-cols-2">{en.migrateSeo.map((s) => <li key={s} className="flex gap-2"><span className="text-[#15803d]">✓</span>{s}</li>)}</ul>
				<p className="mt-6 flex flex-wrap gap-3"><Button href={site.signupUrl}>Start free</Button><DiscordButton>Get help on Discord</DiscordButton></p>
			</div>

			<div className="mx-auto mt-14 max-w-[760px]">
				<h2 className="text-2xl font-medium md:text-3xl">Questions</h2>
				<div className="mt-4"><Accordion items={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} /></div>
			</div>
			<div className="mx-auto max-w-[1100px]"><PostCta>Start your move today</PostCta></div>
		</section>
	);
}
