// /compare: categories of products people compare us with. A category is listed only when every company in it has
// verified facts (content/competitors.ts rules). Auth (sign-in for your app's users) lives in content/auth-competitors.ts:
// its pages read BACKEND_LIVE (config/site.ts) and say our side is in development until the backend is live.
import { categories as storeTypes } from "./compare";
import { competitors } from "./competitors";
import { authCompetitors } from "./auth-competitors";

import type { Competitor } from "./competitors";

export type CompareCategory = { slug: string; name: string; blurb: string; count: number; tone: string; logos: Pick<Competitor, "name" | "logo">[] };

export const compareCategories: CompareCategory[] = [
	{ slug: "ecommerce", name: "Ecommerce platforms", blurb: "Shopify, Dukaan, Wix, WooCommerce and more: pricing, fees on your sales, payments, GST and SEO side by side.",
		count: competitors.length, tone: "bg-[#f3e8ff]", logos: competitors.slice(0, 3) },
	{ slug: "store-types", name: "Shopify vs Enterprised, by store type", blurb: "Coffee, fashion, jewellery, electronics and more: what each kind of store pays and needs on each platform.",
		count: storeTypes.length, tone: "bg-[#ffeadd]", logos: competitors.filter((c) => c.slug === "shopify") },
	{ slug: "auth", name: "Auth: sign-in for your app's users", blurb: "Clerk, Auth0, Supabase Auth and Firebase Authentication: free tiers, pricing, MFA and SSO, and how each works with Enterprised.",
		count: authCompetitors.length, tone: "bg-[#f1ebe6]", logos: authCompetitors.slice(0, 3) },
];

export const companyPath = (slug: string) => `/compare/ecommerce/${slug}`;
