// Single source of truth for prices and limits. Excludes GST. Feeds pricing, landing teaser, calculator.
export type PlanId = "free" | "starter" | "growth" | "scale";
export const GST_PERCENT = 18;
export const BADGE_DISCOUNT = 50; // ₹ off a month on any paid plan for showing the "Built with Enterprised" footer badge
export const PRICES_CHECKED_ON = "4 December 2026"; // Shopify prices check date; recheck quarterly
export const SHOPIFY_SOURCE = "https://www.shopify.com/in/pricing";

export const YEAR_MONTHS_PAID = 10; // a year costs 10 months: two free. [CONFIRM]. Mirrors workers/lib/billing-pure.ts in the app.
export type Kind = "shop" | "leads";
export type Interval = "month" | "year";
/** ₹ for one charge: a month, or a year. Lead websites (no orders) cost about half. */
export const priceOf = (p: { monthly: number }, kind: Kind, interval: Interval) => {
	const month = kind === "leads" ? leadMonthly[p.monthly as keyof typeof leadMonthly] : p.monthly;
	return interval === "year" ? month * YEAR_MONTHS_PAID : month;
};
const leadMonthly = { 0: 0, 599: 299, 1499: 749, 3749: 1875 } as const;
// Lead websites have no orders, so their cards list what a lead site gets. [CONFIRM] Growth and Scale have no extra limits for lead sites yet.
export const leadBullets: Record<string, string[]> = {
	free: ["Enquiry inbox", "Services and cities pages", "Subdomain only"],
	starter: ["Your own domain", "Unlimited services and cities", "Built-in AI assistant", "DDoS mitigation on Cloudflare's network", "99.99% uptime target", "SEO and AEO friendly: built to get found and cited by AI assistants"],
	growth: ["Everything in Starter", "For lead sites that want room to grow"],
	scale: ["Everything in Growth", "For agencies and busy lead sites"],
};

// A plan with `includes` gets everything in that plan; its bullets list only what it adds.
// Plans are priced by orders a month. Paid plans: price = included orders at ₹2, ₹1.50 and ₹1.25 each (rounded to a ₹…9 price); ₹1 an order above Scale.
export const plans = [
	{ id: "free", name: "Free", tagline: "Try it on a subdomain", monthly: 0, orders: 25,
	  bullets: ["Up to 25 orders a month", "Up to 50 products", "1 staff account", "Subdomain only", "Fully customizable checkout"] },
	{ id: "starter", name: "Starter", tagline: "For sellers just starting out", monthly: 599, orders: 300, perOrder: "₹2",
	  bullets: ["Up to 300 orders a month", "Unlimited products and staff", "Your own domain", "Tailor your store by region", "Fully customizable checkout", "Built-in commerce AI", "AI shopping chat on your store: 1 million tokens a month, or your own Gemini or OpenRouter key (coming soon)", "Voice ordering with your own Sarvam key (coming soon)", "Agent-ready store: MCP server and llms.txt for every store you open", "Automatic lossless image optimization to AVIF or WebP (coming soon)", "DDoS mitigation on Cloudflare's network", "99.99% uptime target", "SEO and AEO friendly: built to get found and cited by AI assistants"] },
	{ id: "growth", name: "Growth", tagline: "For brands selling every day", monthly: 1499, orders: 1000, perOrder: "₹1.50",
	  includes: "Starter", bullets: ["Up to 1,000 orders a month", "In-person sales (POS): 2 locations free, then ₹1,500 a month each", "Blog", "AI shopping chat: 2 million tokens a month, or your own key (coming soon)"] },
	{ id: "scale", name: "Scale", tagline: "For busy stores", monthly: 3749, orders: 3000, perOrder: "₹1.25",
	  includes: "Growth", bullets: ["Up to 3,000 orders a month", "High-volume checkout: 500 orders a minute", "Unlimited B2B catalogs", "Priority support", "AI shopping chat: 5 million tokens a month, or your own key (coming soon)"] },
] as const;

// The "Compare plans" table on /pricing: one row per feature, one value per plan (Free, Starter, Growth, Scale).
// [CONFIRM] Marketing features are planned for the dashboard; see docs/marketing-features.pdf in the app repo for the build list.
const all = ["Included", "Included", "Included", "Included"];
export const featureGroups: { group: string; rows: [string, string[]][] }[] = [
	{ group: "Marketing", rows: [
		["Unlimited contacts", all],
		["Create customer segments", all],
		["Create email campaigns", all],
		["SMS campaigns", ["Pay per send", "Pay per send", "Pay per send", "Pay per send"]],
		["Capture customer leads", all],
		["Chat with customers", all],
		["Create marketing automations", all],
		["Abandoned checkout recovery", all],
		["Create and share discount codes", all],
		["Sell gift cards", all],
	] },
	{ group: "Sell globally", rows: [
		["Translate your storefront", all],
		["Show prices in local currencies", all],
		["Localized selling by country", all],
		["Accept local payment methods", all],
		["Assign local domains", all],
		["Estimate and collect duties and taxes", all],
	] },
	{ group: "AI and search", rows: [
		["Built-in commerce AI in the store admin", ["—", "Included", "Included", "Included"]],
		["AI shopping chat (Gemini 2.5 Flash-Lite), coming soon", ["—", "1M tokens a month", "2M tokens a month", "5M tokens a month"]],
		["Bring your own Gemini or OpenRouter key for the chat, coming soon", ["—", "Included", "Included", "Included"]],
		["Spoken chat replies with your own ElevenLabs key, coming soon", ["—", "Included", "Included", "Included"]],
		["Voice ordering and dictation with your own Sarvam key, coming soon", ["—", "Included", "Included", "Included"]],
		["MCP server and llms.txt for every store you open", all],
		["SEO and AEO: structured data, sitemap, Markdown pages", all],
	] },
	{ group: "Performance and security", rows: [
		["Automatic lossless image optimization (AVIF or WebP), coming soon", all],
		["DDoS mitigation on Cloudflare's network", all],
		["99.99% uptime target (not a guarantee)", all],
	] },
	{ group: "Checkout", rows: [
		["Fully customizable checkout", all],
		["High-volume checkout, 500 orders a minute", ["—", "—", "—", "Included"]],
	] },
];

// Above Scale: prepaid order credits, 1 credit = 1 order.
export const CREDIT_PRICE = 1; // ₹ per order
export const customPrice = (orders: number) => plans[3].monthly + Math.max(0, orders - plans[3].orders) * CREDIT_PRICE;

// The sales calculator works in ₹ of sales; plans work in orders. Assumed average order value:
export const AVG_ORDER = 1000;

export const shopifyTiers = [
	{ name: "Basic", monthly: 1499, feePct: 2 },
	{ name: "Grow", monthly: 5599, feePct: 1 },
	{ name: "Advanced", monthly: 22680, feePct: 0.6 },
];

export function compare(sales: number, orderCount?: number) {
	const sh = shopifyTiers
		.map((t) => ({ ...t, fee: Math.round((sales * t.feePct) / 100), total: t.monthly + Math.round((sales * t.feePct) / 100) }))
		.sort((a, b) => a.total - b.total)[0];
	const orders = orderCount ?? Math.ceil(sales / AVG_ORDER); // the calculator knows the real count; compare pages assume AVG_ORDER
	const p = plans.find((x) => x.monthly > 0 && orders <= x.orders);
	const plan = p ? { name: p.name, monthly: p.monthly } : { name: "Scale + credits", monthly: customPrice(orders) };
	return { shopify: sh, plan, saving: sh.total - plan.monthly };
}

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

// Usage rates, in US$ only. Each is priced at least 3.3x what it costs us (Workers for Platforms overage $0.30 per million requests plus CPU at 10 ms a request = $0.50,
// Gemini 2.5 Flash-Lite output $0.40 per million tokens, Cloudflare Email Sending $0.35 per 1,000), so every unit keeps a 70% margin or more.
// A store billed in another currency pays the equivalent at ₹85 to $1 (app: workers/lib/billing-pure.ts usageMinor). Mirrors the app's usage-pure.ts OVERAGE_USD.
export const usageRates = [
	{ unit: "Requests", what: "Store pages, API and MCP calls, dashboard reads", perMillion: 1.75, perThousand: 0.00175 },
	{ unit: "AI chat tokens", what: "The shopper chat on your store", perMillion: 1.4, perThousand: 0.0014 },
	{ unit: "Emails sent", what: "Order mail, cart recovery, campaigns", perMillion: 1300, perThousand: 1.3 },
] as const;
/** Object storage (Cloudflare R2: $0.0185 per GB-month, $4.50 per million writes and lists, $0.36 per million reads, no egress charge). Priced at 70% margin or more, in US$. */
export const storageRates = { perGbMonth: 0.07, writesPerMillion: 16, readsPerMillion: 1.3 } as const;
/** Included each month: requests, AI chat tokens, emails, object storage in GB, writes and lists, reads. A lead website gets half. Free has no AI chat. */
export type Allowance = { requests: number; tokens: number; emails: number; storageGb: number; writes: number; reads: number };
export const allowances: Record<PlanId, Allowance> = {
	free: { requests: 100_000, tokens: 0, emails: 100, storageGb: 1, writes: 10_000, reads: 100_000 },
	starter: { requests: 1_000_000, tokens: 1_000_000, emails: 1_000, storageGb: 10, writes: 50_000, reads: 500_000 },
	growth: { requests: 3_000_000, tokens: 2_000_000, emails: 4_000, storageGb: 50, writes: 50_000, reads: 500_000 },
	scale: { requests: 10_000_000, tokens: 5_000_000, emails: 12_000, storageGb: 75, writes: 50_000, reads: 500_000 },
};
// Convex, from https://www.convex.dev/pricing (US East, checked 24 December 2026). Their other regions cost 1.3x. Recheck quarterly.
export const CONVEX_CHECKED_ON = "24 December 2026";
export const CONVEX_SOURCE = "https://www.convex.dev/pricing";
export const convex = { callsStarter: 2.2, callsPro: 2, seatPro: 25, includedCallsPro: 25_000_000, includedCallsFree: 1_000_000, filePerGbPro: 0.03, egressPerGbPro: 0.12 };
