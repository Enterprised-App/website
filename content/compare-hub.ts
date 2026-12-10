// /compare: categories of products people compare us with. A category is listed only when every company in it has
// verified facts (content/competitors.ts rules). Backend platforms (content/backend-competitors.ts) are listed while our backend
// is in development: those pages read BACKEND_LIVE and recommend the other product for anything shipped today.
import { backendCompetitors } from "./backend-competitors";
import { BACKEND_LIVE } from "../app/config/site";
import { competitors } from "./competitors";

import type { Competitor } from "./competitors";

export type CompareCategory = { slug: string; name: string; blurb: string; tone: string; logos: Pick<Competitor, "name" | "logo">[] };

export const compareCategories: CompareCategory[] = [
	{ slug: "ecommerce", name: "Ecommerce platforms", blurb: "Shopify, Dukaan, Wix, WooCommerce and more: pricing, fees on your sales, payments, GST and SEO side by side.",
		tone: "bg-[#f3e8ff]", logos: competitors.slice(0, 3) },
	{ slug: "store-types", name: "Shopify vs Enterprised, by store type", blurb: "Coffee, fashion, jewellery, electronics and more: what each kind of store pays and needs on each platform.",
		tone: "bg-[#ffeadd]", logos: competitors.filter((c) => c.slug === "shopify") },
	{ slug: "backend", name: "Backend platforms", blurb: `Convex, Supabase, Firebase and PocketBase: database, live updates, functions, sign-in, files and pricing side by side.${BACKEND_LIVE ? "" : " Our backend is in development."}`,
		tone: "bg-[#f1ebe6]", logos: backendCompetitors.slice(0, 3) },
];

export const companyPath = (slug: string) => `/compare/ecommerce/${slug}`;
