import { HomeLayout } from "fumadocs-ui/layouts/home";
import { baseOptions } from "~/lib/layout.shared";

export function meta() {
	return [{ title: "Enterprised Docs | Guides for building and running anything without code" }, { name: "description", content: "Enterprised is a platform for building and running websites, web apps, dashboards, internal tools and online stores without writing code: you." }];
}

const cards = [
	["Create your store", "/docs/getting-started/create-your-store"],
	["Connect Razorpay", "/docs/payments/connect-razorpay"],
	["Connect Cashfree", "/docs/payments/connect-cashfree"],
	["Set up GST", "/docs/gst-and-invoices/set-up-gst"],
	["Import from Shopify", "/docs/migrate-from-shopify/run-the-importer"],
	["Connect your domain", "/docs/getting-started/connect-your-domain"],
];

export default function Home() {
	return (
		<HomeLayout {...baseOptions()}>
			<section className="mx-auto w-full max-w-4xl px-4 py-16 text-center sm:py-24">
				<h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Documentation</h1>
				<p className="mx-auto mt-4 max-w-xl text-fd-muted-foreground">Written for sellers first. Payments, GST, shipping, email and moving from Shopify. Developer docs are at the end.</p>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<a className="btn btn-dark" href="/docs">Browse the docs</a>
					<a className="btn btn-paper" href="https://enterprised.app">Enterprised</a>
				</div>
			</section>
			<section className="mx-auto grid w-full max-w-4xl grid-cols-2 gap-3 px-4 pb-16 sm:grid-cols-3">
				{cards.map(([t, h]) => (
					<a key={t} href={h} className="rounded-xl bg-fd-card p-4 font-medium transition-colors hover:bg-fd-accent sm:p-6">{t}</a>
				))}
			</section>
			<section className="mx-auto w-full max-w-4xl px-4 pb-24">
				<div className="rounded-xl bg-fd-accent p-6">
					<h2 className="text-xl font-semibold">For developers <span className="ml-2 rounded-full bg-fd-background px-2 py-0.5 text-xs font-medium">Coming soon</span></h2>
					<p className="mt-1 text-fd-muted-foreground">API and webhooks docs will appear here when they ship. <a className="underline" href="/docs/developers/api-overview">Preview</a></p>
				</div>
			</section>
		</HomeLayout>
	);
}
