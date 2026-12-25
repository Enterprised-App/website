import { Link, data } from "react-router";
import type { Route } from "./+types/migrate-platform";
import { site } from "../config/site";
import { en } from "../../content/en";
import { migrationBySlug, migrations } from "../../content/migrations";
import { CompLogo } from "../components/vs";
import { HowTag } from "../components/migrate";
import { PostCta } from "../components/blog";
import { Accordion, Button, DiscordButton } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";
import { GeistArrowRight } from "../components/icons/geist";

export function loader({ params }: Route.LoaderArgs) {
	if (!migrationBySlug(params.slug)) throw data("Not found", { status: 404 });
	return { slug: params.slug };
}
export const meta = ({ params }: Route.MetaArgs) => {
	const m = migrationBySlug(params.slug);
	return m ? [
		{ title: m.how === "fresh" ? `From ${m.name} to your own online store | ${site.name}` : `Migrate from ${m.name} to ${site.name}: step-by-step guide | ${site.name}` },
		{ name: "description", content: `${m.line} What moves, how to export from ${m.name}, and how to switch without losing your search traffic.` },
		{ tagName: "link", rel: "canonical", href: `https://${site.domain}/migrate/${m.slug}` },
	] : [];
};

const Num = ({ n }: { n: number }) => <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-[#111111] text-sm font-semibold text-white">{n}</span>;

export default function MigratePlatform({ loaderData }: Route.ComponentProps) {
	const m = migrationBySlug(loaderData.slug)!;
	const fresh = m.how === "fresh";
	const move: [string, string][] = fresh ? [] : [
		["Create your store", "Sign up free and build on a preview link. Nothing changes for your customers yet."],
		["Bring your data across", "Share your export in our Discord community and we'll help you bring products, customers and URLs in."],
		["Connect payments", "Connect your own Razorpay or Cashfree account and send a ₹1 test payment."],
		["Set up GST and shipping", "Add your GSTIN and HSN codes, COD rules and Delhivery."],
		["Check redirects and test", "Make sure every old URL redirects to its new page, and place test orders with UPI and COD."],
		["Switch over", "Switch outside a sale, then submit the new sitemap in Search Console. Connect your own domain from the Domains page on a paid plan; the Enterprised subdomain keeps working until it is active."],
	];
	const steps = [...m.exportSteps, ...move];
	const faq = m.faq.map(([q, a]) => ({ q, a }));
	const ld = { "@context": "https://schema.org", "@type": "HowTo", name: fresh ? `Start an online store from ${m.name}` : `Migrate from ${m.name} to ${site.name}`, step: steps.map(([name, text], i) => ({ "@type": "HowToStep", position: i + 1, name, text })) };
	const others = migrations.filter((x) => x.slug !== m.slug).slice(0, 8);
	return (
		<section className="section wrap">
			<JsonLd data={ld} /><JsonLd data={faqLd(faq)} />
			<div className="text-center">
				<div className="mx-auto flex w-fit items-center gap-2.5 sm:gap-4 rounded-full bg-white max-w-full px-4 py-3.5 sm:px-8 sm:py-5 shadow-[0_6px_30px_rgba(0,0,0,0.08)] ring-1 ring-black/5">
					<CompLogo c={m} h={30} /><GeistArrowRight className="size-5 shrink-0 text-muted sm:size-6" /><img src="/logo.svg" alt="" className="size-7 sm:size-9" /><span className="text-lg font-semibold sm:text-2xl">{site.name}</span>
				</div>
				<p className="mt-8 text-sm text-muted"><Link to="/migrate" className="underline">Migrate</Link> / {m.name}</p>
				<h1 className="mt-2 text-4xl font-medium md:text-6xl">{fresh ? `From ${m.name} to your own store` : `Move from ${m.name} to ${site.name}`}</h1>
				<p className="mx-auto mt-4 max-w-2xl text-lg text-muted md:text-xl">{m.line}</p>
				<p className="mt-4"><HowTag how={m.how} /></p>
			</div>

			<div className="mx-auto mt-12 max-w-[1000px]">
				<h2 className="text-2xl font-medium md:text-3xl">{fresh ? "What you'll set up" : "What moves"}</h2>
				<ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{m.moves.map(([t, d], i) => (
					<li key={t} className={`rounded-card p-5 ${["bg-[#f3e8ff]", "bg-[#ffeadd]", "bg-surface", "bg-[#f1ebe6]"][i % 4]}`}><p className="font-semibold">{t}</p><p className="mt-1 text-muted">{d}</p></li>))}</ul>
			</div>

			<div className="mx-auto mt-14 grid max-w-[1000px] gap-10 md:grid-cols-2">
				<div>
					<h2 className="text-2xl font-medium md:text-3xl">{fresh ? "Before you start" : `1. Get your data out of ${m.name}`}</h2>
					<ol className="mt-6 space-y-5">{m.exportSteps.map(([t, d], i) => <li key={t} className="flex gap-4"><Num n={i + 1} /><div><h3 className="font-semibold">{t}</h3><p className="text-muted">{d}</p></div></li>)}</ol>
				</div>
				{!fresh && <div>
					<h2 className="text-2xl font-medium md:text-3xl">2. Move to {site.name}</h2>
					<ol className="mt-6 space-y-5">{move.map(([t, d], i) => <li key={t} className="flex gap-4"><Num n={m.exportSteps.length + i + 1} /><div><h3 className="font-semibold">{t}</h3><p className="text-muted">{d}</p></div></li>)}</ol>
				</div>}
				{fresh && <div>
					<h2 className="text-2xl font-medium md:text-3xl">Then</h2>
					<ol className="mt-6 space-y-5">{[["Create your store", "Sign up free and pick a theme."], ["Add your products", "Photos, prices, sizes and an HSN code and GST rate for each."], ["Connect payments", "Your own Razorpay or Cashfree account: UPI, cards and COD at checkout."], ["Share your link", "Put it in your Instagram bio and WhatsApp Business profile."]].map(([t, d], i) => <li key={t} className="flex gap-4"><Num n={m.exportSteps.length + i + 1} /><div><h3 className="font-semibold">{t}</h3><p className="text-muted">{d}</p></div></li>)}</ol>
				</div>}
			</div>

			<div className="mx-auto mt-10 flex max-w-[1000px] flex-wrap gap-3">
				<Button href={site.signupUrl} size="lg">Start free</Button><DiscordButton size="lg">Get help on Discord</DiscordButton>
				{m.vs && <Button href={`/compare/ecommerce/${m.vs}`} variant="secondary" size="lg">{m.name} vs {site.name}</Button>}
			</div>

			{!fresh && <div className="mx-auto mt-14 max-w-[1000px] rounded-card border border-line bg-white p-6 md:p-8">
				<h2 className="text-2xl font-medium">Keep your search traffic</h2>
				<ul className="mt-4 grid gap-2 sm:grid-cols-2">{en.migrateSeo.map((s) => <li key={s} className="flex gap-2"><span className="text-[#15803d]">✓</span>{s}</li>)}</ul>
			</div>}

			<div className="mx-auto mt-14 max-w-[760px]">
				<h2 className="text-2xl font-medium md:text-3xl">Questions</h2>
				<div className="mt-4"><Accordion items={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} /></div>
			</div>

			<div className="mx-auto max-w-[1000px]"><PostCta>Start building on {site.name}</PostCta></div>
			<div className="mx-auto max-w-[1000px]">
				<h2 className="text-xl font-medium">Moving from somewhere else?</h2>
				<ul className="mt-4 flex flex-wrap gap-2">{others.map((o) => <li key={o.slug}><Link to={o.href ?? `/migrate/${o.slug}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 hover:bg-surface"><CompLogo c={o} h={14} />{o.name}</Link></li>)}</ul>
			</div>
		</section>
	);
}
