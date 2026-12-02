import type { Route } from "./+types/migrate-choose";
import { site } from "../config/site";
import { Eyebrow } from "../components/bits";
import { Button, Card } from "../components/ui";

export const meta = (_: Route.MetaArgs) => [{ title: `How to migrate – ${site.name}` }, { name: "description", content: "Choose where you are coming from: Shopify or another platform." }];

export default function MigrateChoose() {
	return (
		<section className="section mx-auto max-w-[960px] px-4">
			<Eyebrow>Migrate</Eyebrow>
			<h1 className="text-2xl sm:text-4xl font-medium md:text-5xl">Where are you moving from?</h1>
			<p className="mt-3 max-w-2xl text-lg text-muted">Pick your platform and we will show you the steps.</p>
			<div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
				<Card tone="purple" className="flex flex-col items-start gap-2">
					<h2 className="text-[20px] font-medium">Shopify</h2>
					<p className="text-muted">Our importer brings across products, variants, collections, customers and past orders, and redirects your old URLs.</p>
					<div className="mt-auto pt-4"><Button href="/migrate-from-shopify">Migrate from Shopify</Button></div>
				</Card>
				<Card tone="sand" className="flex flex-col items-start gap-2">
					<h2 className="text-[20px] font-medium">Another platform</h2>
					<p className="text-muted">We only have a one-click importer for Shopify today. For anything else, book a free call and we will plan the move with you.</p>
					<div className="mt-auto pt-4"><Button href={site.bookingUrl} variant="secondary">Book a free migration call</Button></div>
				</Card>
			</div>
		</section>
	);
}
