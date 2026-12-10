// /compare: categories of products people compare us with. A category is listed only when every company in it has
// verified facts (content/competitors.ts rules). Not yet: auth and backend comparisons (Supabase, Firebase, Convex);
// add them when the Enterprised backend is live and their facts are checked from their own sites.
import { categories as storeTypes } from "./compare";
import { competitors } from "./competitors";

import type { Competitor } from "./competitors";

export type CompareCategory = { slug: string; name: string; blurb: string; count: number; tone: string; logos: Pick<Competitor, "name" | "logo">[] };

export const compareCategories: CompareCategory[] = [
	{ slug: "ecommerce", name: "Ecommerce platforms", blurb: "Shopify, Dukaan, Wix, WooCommerce and more: pricing, fees on your sales, payments, GST and SEO side by side.",
		count: competitors.length, tone: "bg-[#f3e8ff]", logos: competitors.slice(0, 3) },
	{ slug: "store-types", name: "Shopify vs Enterprised, by store type", blurb: "Coffee, fashion, jewellery, electronics and more: what each kind of store pays and needs on each platform.",
		count: storeTypes.length, tone: "bg-[#ffeadd]", logos: competitors.filter((c) => c.slug === "shopify") },
];

export const companyPath = (slug: string) => `/compare/ecommerce/${slug}`;
