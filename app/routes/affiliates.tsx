import type { Route } from "./+types/affiliates";
import { site } from "../config/site";
import { Accordion, Button, TextLink } from "../components/ui";
import { Eyebrow } from "../components/bits";
import { JsonLd, faqLd } from "../lib/seo";

const faq = [
	{ q: "Who can join the Enterprised affiliate program?", a: "Anyone with an Enterprised account. Open your dashboard, choose Get your link, and share it. There is nothing to apply for." },
	{ q: "How much do I earn?", a: "15% of the referred store's first payment, before tax. If they start on a yearly plan, you earn 15% of the whole year's payment. It is a one-time commission on that first payment." },
	{ q: "How does Enterprised know a store came from me?", a: "Your link carries your code. When someone opens it we keep your code for 60 days, and the account they create in that time is tied to you." },
	{ q: "Do I earn if the store only uses the free plan?", a: "No. A commission is added when the store makes its first payment to Enterprised." },
	{ q: "Can I refer my own store?", a: "No. Your own account never earns you a commission, and refunded payments do not count." },
	{ q: "How and when do I get paid?", a: "Add a UPI ID or bank details on your affiliate page. We pay out what you have earned using those details. [CONFIRM] payout day and minimum amount." },
];

export const meta = (_: Route.MetaArgs) => [
	{ title: `Affiliate program: earn 15% on every referral's first payment | ${site.name}` },
	{ name: "description", content: "Join the Enterprised affiliate program. Refer an online store and earn 15% of their first payment, even when it is a yearly plan. Anyone with an account can join." },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/affiliates` },
];

export default function Affiliates() {
	return (
		<section className="section mx-auto max-w-[960px] px-4">
			<JsonLd data={faqLd(faq)} />
			<Eyebrow>Affiliate program</Eyebrow>
			<h1 className="text-3xl font-medium sm:text-4xl md:text-5xl">Earn 15% when a store you refer makes its first payment</h1>
			<p className="mt-5 max-w-2xl text-lg text-muted">The {site.name} affiliate program pays you 15% of the first payment of every online store you refer, before tax. If they choose a yearly plan, you earn 15% of the year. Anyone with an account can join, and there is no sign-up form.</p>
			<div className="mt-8 flex flex-wrap gap-3">
				<Button href={`${site.signupUrl.replace("/signup", "")}/affiliates`} size="lg">Get your referral link</Button>
				<Button href="/pricing" variant="secondary" size="lg">See the plans</Button>
			</div>

			<h2 className="mt-14 text-2xl font-medium md:text-3xl">How the affiliate program works</h2>
			<ol className="mt-5 grid gap-4 md:grid-cols-3">
				{[["1. Get your link", "Log in and open your affiliate page. Your link is ready, with your own code."], ["2. Share it", "Send it to sellers, put it on your blog or YouTube channel, or add it to a newsletter. It lasts 60 days on their device."], ["3. Earn on their first payment", "When the store you referred pays for a plan, 15% of that payment is added to your earnings."]].map(([t, d]) => (
					<li key={t} className="rounded-card bg-surface p-5"><h3 className="font-medium">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p></li>
				))}
			</ol>

			<h2 className="mt-14 text-2xl font-medium md:text-3xl">Who it suits</h2>
			<p className="mt-3 max-w-2xl text-muted">Web designers and agencies setting up stores for clients, accountants who advise small sellers, creators who teach selling online, and anyone who knows a seller looking for an online store builder with GST invoices and payments straight to their own account. Read <TextLink href="/features">what the store builder does</TextLink> and <TextLink href="/pricing">what it costs</TextLink> so you can explain it, or see <TextLink href="/migrate-from-shopify">how sellers move over from Shopify</TextLink>.</p>

			<h2 className="mt-14 text-2xl font-medium md:text-3xl">Affiliate program terms</h2>
			<ul className="mt-3 max-w-2xl list-disc space-y-1 pl-5 text-muted">
				<li>15% of the first payment before tax, once per referred account.</li>
				<li>Your own account never earns you a commission. Refunded payments do not count.</li>
				<li>Please be honest about what {site.name} does. No fake reviews, and no ads on our brand name.</li>
			</ul>

			<h2 className="mt-14 text-2xl font-medium md:text-3xl">Frequently asked questions</h2>
			<div className="mt-5"><Accordion items={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} /></div>
			<div className="mt-10 flex flex-wrap gap-3"><Button href={`${site.signupUrl.replace("/signup", "")}/affiliates`}>Get your referral link</Button><Button href="/contact" variant="secondary">Ask a question</Button></div>
		</section>
	);
}
