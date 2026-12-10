import { Link, data } from "react-router";
import type { Route } from "./+types/compare-company";
import { companyPath } from "../../content/compare-hub";
import { site } from "../config/site";
import { competitorBySlug, competitors } from "../../content/competitors";
import { CompLogo, VsCalculator, VsTable } from "../components/vs";
import { PostCta } from "../components/blog";
import { Button, DiscordButton } from "../components/ui";
import { JsonLd } from "../lib/seo";

export function loader({ params }: Route.LoaderArgs) {
	if (!competitorBySlug(params.slug)) throw data("Not found", { status: 404 });
	return { slug: params.slug };
}
export const meta = ({ params }: Route.MetaArgs) => {
	const c = competitorBySlug(params.slug);
	return c ? [
		{ title: `${c.name} vs ${site.name}: online store builder compared for India | ${site.name}` },
		{ name: "description", content: `${c.name} vs ${site.name}: pricing, fees on your sales, payments, UPI, COD, GST and SEO compared. ${c.tagline}` },
		{ tagName: "link", rel: "canonical", href: `https://${site.domain}${companyPath(c.slug)}` },
	] : [];
};

// Ghost-style head-to-head: logo hero, a "hey there" intro, the feature table, a migration callout, the money section
// with a calculator (when the competitor's prices are verified), and an honest "when they're the better fit".
export default function CompareCompany({ loaderData }: Route.ComponentProps) {
	const c = competitorBySlug(loaderData.slug)!;
	const others = competitors.filter((x) => x.slug !== c.slug).slice(0, 6);
	const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Compare", item: `https://${site.domain}/compare` }, { "@type": "ListItem", position: 2, name: "Ecommerce platforms", item: `https://${site.domain}/compare/ecommerce` }, { "@type": "ListItem", position: 3, name: `${c.name} vs ${site.name}`, item: `https://${site.domain}${companyPath(c.slug)}` }] };
	return (
		<section className="section wrap">
			<JsonLd data={ld} />
			<div className="relative text-center">
				<svg viewBox="0 0 1200 160" className="pointer-events-none absolute inset-x-0 top-0 -z-0 hidden h-[84px] w-full md:block" aria-hidden preserveAspectRatio="none">
					{[["#d9b3ff", 28], ["#ad54ff", 21], ["#ff4f01", 14], ["#111111", 7]].map(([col, w]) => <path key={col} d="M0 90 C150 90 200 30 330 30 S520 130 600 130 S800 30 900 30 S1080 90 1200 90" fill="none" stroke={col as string} strokeWidth={w} />)}
				</svg>
				<div className="relative mx-auto flex w-fit items-center rounded-full bg-white max-w-full px-4 py-3.5 sm:px-8 sm:py-5 shadow-[0_6px_30px_rgba(0,0,0,0.08)] ring-1 ring-black/5">
					<CompLogo c={c} h={32} /><span className="mx-2.5 text-lg text-muted sm:mx-5 sm:text-xl">vs</span><img src="/logo.svg" alt="" className="size-7 sm:size-9" /><span className="ml-2 text-lg font-semibold sm:text-2xl">{site.name}</span>
				</div>
				<p className="relative mt-10 text-sm text-muted"><Link to="/compare" className="hover:text-ink">Compare</Link> / <Link to="/compare/ecommerce" className="hover:text-ink">Ecommerce platforms</Link></p>
				<h1 className="mt-4 text-4xl font-medium md:text-6xl">{c.name} vs {site.name}</h1>
				<p className="mx-auto mt-4 max-w-2xl text-lg text-[#cc3f00] md:text-xl">{c.tagline}</p>
			</div>

			<div className="mx-auto mt-12 max-w-[720px] space-y-4 text-lg">
				<p><strong>Hey there!</strong> Thinking about moving your online store, or choosing between {c.name} and {site.name} for the first time?</p>
				<p>{c.name} is {c.kind.charAt(0).toLowerCase() + c.kind.slice(1)} {site.name} is an online store builder for Indian sellers: UPI, COD and GST built in, payments straight into your own Razorpay or Cashfree account, and plans priced per order, never a percentage of your sales. Here's a straight comparison.</p>
			</div>

			<div className="mx-auto mt-10 max-w-[1000px]"><VsTable rivals={[c]} /></div>
			<p className="mx-auto mt-3 max-w-[1000px] text-xs text-muted">{c.name} details from <a className="underline" href={c.pricingUrl}>their website</a>. "Check their site" means we couldn't confirm it; we'd rather say so than guess.</p>

			<div className="mx-auto mt-10 flex max-w-[720px] items-start gap-4 rounded-card border border-line bg-white p-6">
				<span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface"><img src="/logo.svg" alt="" className="size-7" /></span>
				<div><p className="font-medium">Moving from {c.name} to {site.name}</p><p className="mt-1 text-muted">{c.moving}</p>
					<p className="mt-3 flex flex-wrap gap-2"><Button href="/migrate" variant="secondary">How to migrate</Button><DiscordButton>Ask on Discord</DiscordButton></p></div>
			</div>

			<div className="mx-auto mt-16 max-w-[720px] text-lg">
				<h2 className="text-center text-3xl font-medium md:text-4xl">Keep more of every order</h2>
				<p className="mt-4"><strong>{c.name}:</strong> {c.pricing}. {c.feeModel}.</p>
				<p className="mt-3"><strong>{site.name}:</strong> free for 25 orders a month, ₹599 a month for up to 300, and more orders cost more, but <strong>we never take a percentage of the order value</strong>. A ₹200 order and a ₹20,000 order cost you the same.</p>
			</div>
			{c.plans && <div className="mx-auto mt-8 max-w-[1000px]"><VsCalculator c={c} /></div>}

			<div className="mx-auto mt-16 max-w-[720px] text-lg">
				<h2 className="text-center text-3xl font-medium md:text-4xl">When {c.name} is the better fit</h2>
				<p className="mt-4">{c.betterFit}</p>
				<p className="mt-3">If you want a fast, India-first store with your own payments, GST invoices and no cut of your sales, {site.name} is the better choice. You can start free and decide with real orders.</p>
			</div>

			<div className="mx-auto max-w-[1000px]"><PostCta>Try {site.name} free</PostCta></div>

			<div className="mx-auto max-w-[1000px]">
				<h2 className="text-2xl font-medium">More comparisons</h2>
				<ul className="mt-4 flex flex-wrap gap-2">
					{others.map((o) => <li key={o.slug}><Link to={companyPath(o.slug)} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 hover:bg-surface"><CompLogo c={o} h={14} />{o.name} vs {site.name}</Link></li>)}
					<li><Link to="/compare/ecommerce" className="inline-flex rounded-full bg-[#111111] px-4 py-2 text-white">All ecommerce platforms</Link></li>
				</ul>
			</div>
		</section>
	);
}
