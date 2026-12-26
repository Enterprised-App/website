import type { Route } from "./+types/lead-generation-website-builder";
import { site } from "../config/site";
import { Accordion, Button, Callout, Card, TextLink } from "../components/ui";
import { Heading } from "../components/compare-ui";
import { JsonLd, breadcrumbLd, faqLd } from "../lib/seo";
import { CostEstimate } from "../components/cost-estimate";
import { FreeThemes } from "../components/free-themes";

const TITLE = `Lead Generation Website Builder for Service Businesses | ${site.name}`;
const DESC = "Build a lead generation website for your service business: enquiry form, lead inbox with a simple pipeline, bookings and follow-up emails. Free plan.";
const URL = `https://${site.domain}/lead-generation-website-builder`;

export const meta = (_: Route.MetaArgs) => [
	{ title: TITLE },
	{ name: "description", content: DESC },
	{ tagName: "link", rel: "canonical", href: URL },
	{ property: "og:title", content: TITLE },
	{ property: "og:description", content: DESC },
	{ property: "og:url", content: URL },
	{ property: "og:type", content: "website" },
];

const LEADS_DEMO = "https://leads-demo.enterprised.app";
const tones = ["purple", "orange", "gray", "sand"] as const;

const steps = [
	["A visitor finds a page", "A service page, a city page or a blog post. Search engines can read it: the site has a sitemap, editable robots.txt and SEO titles and descriptions."],
	["They send an enquiry or book a time", "The contact form saves what they typed. Visitors can also book a time with you."],
	["It lands in your lead inbox", "One list in your admin, with name, phone, what they asked for and the date."],
	["You follow up", "Move each lead from new to contacted to won, and send a follow-up email."],
];

const faq = [
	{ q: "What is a lead generation website?", a: "A website built to turn visitors into enquiries: clear service pages, a form or a booking option, and a place where every enquiry is kept so you can follow it up. It does not bring visitors by itself. You still need to be found on search or to share the link." },
	{ q: "Do you sell leads or send me customers?", a: "No. Every lead in your inbox is someone who filled in your own form or booked a time on your own site. We do not sell or buy lead lists." },
	{ q: "Can I take bookings as well as enquiries?", a: "Yes. Visitors can book a time with you, next to the enquiry form." },
	{ q: "Can I send newsletters or WhatsApp messages to my leads?", a: "Not yet. Email campaigns and your own sender domain are built but not switched on, and WhatsApp is not available. Follow-up emails after an enquiry or booking work today." },
	{ q: "What does it cost?", a: "There is a free plan on a subdomain. To use your own domain you need a paid plan. Plan prices are on the pricing page and exclude 18% GST." },
];

export default function LeadGenerationWebsiteBuilder() {
	return (
		<>
			<JsonLd data={breadcrumbLd(site.domain, [["Home", "/"], ["Lead generation website builder", "/lead-generation-website-builder"]])} />
			<JsonLd data={faqLd(faq)} />
			<article className="mx-auto max-w-[880px] px-4 py-10 md:py-16">
				<p className="text-sm text-muted"><a href="/" className="underline">Home</a> / Lead generation website builder</p>
				<h1 className="mt-3 text-4xl font-medium tracking-tight md:text-5xl">A website that turns visitors into enquiries</h1>
				<p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink md:text-xl">
					A lead generation website builder gives a service business pages that get found, a form or booking option, and a place to keep every enquiry. With {site.name}, every enquiry goes into a lead inbox, where you can move it from new to contacted to won.
				</p>
				<p className="mt-3 max-w-2xl text-muted">For consultants, agencies, clinics, repair and home-service businesses. It does not sell lead lists: your leads are people who contacted you.</p>
				<div className="mt-6 flex flex-wrap gap-3">
					<Button href={site.signupUrl} size="lg">Start free</Button>
					<Button href={LEADS_DEMO} variant="secondary" size="lg">Open the leads demo</Button>
				</div>

				<Heading title="How an enquiry flows through your lead generation website" sub="A form is only half the job. The other half is what happens after it is sent." />
				<ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
					{steps.map(([t, d], i) => <li key={t}><Card tone={tones[i % 4]} className="h-full"><p className="text-sm text-muted tabular">Step {i + 1}</p><h3 className="font-medium">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></Card></li>)}
				</ol>

				<Heading title="Lead inbox" />
				<p className="max-w-2xl">Enquiries from your forms land in one inbox in the admin, with a simple pipeline: for example new, contacted and won. You see what is waiting and what you have already answered, so no enquiry sits unread. The demo inbox also has filters and an export button.</p>

				<Heading title="Bookings" />
				<p className="max-w-2xl">Some people would rather pick a time than write a message. Visitors can book a time with you from your site, and the booking sits with your other enquiries.</p>

				<Heading title="Follow-up emails" />
				<p className="max-w-2xl">A thank-you or follow-up email goes to the person after an enquiry or a booking, so they know it reached you. These are one-to-one emails sent by {site.name}. Newsletters and sending from your own domain are not available yet.</p>

				<Heading title="Leads dashboard" sub="See the inbox after the form, not only the form." />
				<figure>
					<img src="/dashboards/leads.jpg" alt="The demo leads dashboard with enquiries counted by status: new, contacted, won and lost" width="1440" height="900" loading="lazy" className="aspect-[16/10] w-full rounded-lg object-cover object-top shadow-[0_0_0_1px_rgb(0_0_0/.08)]" />
					<figcaption className="mt-2 text-sm text-muted">A demo lead website with sample data: enquiries counted by status. <a href={LEADS_DEMO} className="underline">Open the live demo</a>. Changes are turned off in the demo.</figcaption>
				</figure>

				<Heading title="Templates for service businesses" sub="Start from a site that already has the enquiry form." />
				<ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
					<li><Card tone="purple" className="h-full"><h3 className="font-medium"><a href="/templates/practice" className="underline">Practice</a></h3><p className="mt-1 text-sm text-muted">For accountants, lawyers, clinics and consultants. Headline and enquiry form, service pages, city pages, FAQ and an enquiries inbox in the admin.</p></Card></li>
					<li><Card tone="orange" className="h-full"><h3 className="font-medium"><a href="/templates/fixit" className="underline">Fixit</a></h3><p className="mt-1 text-sm text-muted">For repair shops and home services. Quote form, service pages, city pages, click-to-call number and an enquiries inbox. No cart or payments.</p></Card></li>
				</ul>
				<p className="mt-4 text-muted">See all <TextLink href="/templates">templates</TextLink>. More on the <TextLink href="/use-cases/business-websites">business website</TextLink> use case, and the <TextLink href="/dashboards">admin dashboards</TextLink> for each kind of site.</p>

				<Heading title="What you pay" />
				<p className="max-w-2xl">There is a free plan on a subdomain. To use your own domain you need a paid plan. Prices are on the <TextLink href="/pricing">pricing page</TextLink> and exclude 18% GST. Payments are not part of a lead site, so we never hold your customers' money.</p>

				<Heading title="Free templates to start from" sub="Every template is free to use." />
				<FreeThemes slugs={["practice", "fixit", "keyforce", "anvil"]} />

				<Heading title="What it will cost" sub="Lead websites start free. This uses the same prices as the pricing page." />
				<CostEstimate kind="leads" />

				<Heading title="What isn't included" />
				<Callout variant="warning">
					<ul className="mt-1 list-disc space-y-1 pl-5">
						<li>No lead lists. We do not sell, buy or find leads for you, and we do not run ads or bring traffic.</li>
						<li>No newsletters or email campaigns yet, and no sending from your own domain.</li>
						<li>No WhatsApp messages.</li>
						<li>No built-in prompt box that builds the site from a sentence. You describe it to your own AI agent, such as Claude or Codex, or use the admin.</li>
					</ul>
				</Callout>

				<Heading title="Frequently asked questions" />
				<Accordion name="faq" items={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />

				<div className="mt-10 flex flex-wrap gap-3">
					<Button href={site.signupUrl} size="lg">Start free</Button>
					<Button href="/pricing" variant="secondary" size="lg">See pricing</Button>
					<Button href="/templates" variant="secondary" size="lg">Browse templates</Button>
				</div>
				<p className="mt-6 text-sm text-muted">Related reading: <TextLink href="/blog/free-website-builder-for-small-business">free website builder for small business</TextLink> and <TextLink href="/features/blog-and-pages">blog and pages</TextLink>. Facts checked against our own pages and the live demo on 26 December 2026.</p>
			</article>
		</>
	);
}
