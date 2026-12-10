// /alternatives and /compare/ecommerce/:slug. Prices and fees were read from each company's own pricing page on COMPETITORS_CHECKED_ON;
// anything we could not confirm says "Check their site" instead of guessing. Recheck before changing the date.
export const COMPETITORS_CHECKED_ON = "4 December 2026";

// A plan we can price: monthly ₹, a % of each order and a fixed ₹ per order, with an optional cap per order.
export type FeePlan = { name: string; monthly: number; pct: number; fixed?: number; cap?: number };
export type Cell = { v: "yes" | "no" | "partial" | "check"; note: string };
export const yes = (note = "Yes"): Cell => ({ v: "yes", note }), no = (note = "No"): Cell => ({ v: "no", note }),
	partial = (note: string): Cell => ({ v: "partial", note }), check = (note = "Check their site"): Cell => ({ v: "check", note });

export const groups = ["Hosted platforms", "Made in India", "Website builders", "Open source"] as const;
export type Group = (typeof groups)[number];

export type Competitor = {
	slug: string; name: string; logo?: string; site: string; pricingUrl: string;
	kind: string;                     // one line: what it is
	group: Group;                     // which shelf it sits on at /compare/ecommerce
	tagline: string;                  // the vs page subtitle
	pricing: string;                  // short pricing summary
	feeModel: string;                 // how it charges on sales
	plans?: FeePlan[];                // for the calculator; only when verified
	gatewayIncluded?: boolean;        // its fee already covers payment processing
	rows: Record<RowKey, Cell>;
	betterFit: string;                // when they are the better choice
	moving: string;
};
export const rowLabels = {
	pricing: "Pricing", fee: "Fee on your sales", free: "Free plan", ownGateway: "Payments into your own gateway account",
	hosting: "Hosting, updates and security included", india: "UPI, COD and GST invoices built in", seo: "SEO built in (sitemap, product schema)",
	agents: "AI-ready store (llms.txt, Markdown pages, MCP)", openSource: "Open source", export: "Export all your data",
} as const;
export type RowKey = keyof typeof rowLabels;

// Enterprised's own column, from config/plans.ts and what the app does.
export const us: Record<RowKey, Cell> = {
	pricing: yes("Free for 25 orders a month; ₹599 a month for up to 300"), fee: yes("0%: charged per order, never a % of the order value"),
	free: yes("Up to 25 orders and 50 products a month"), ownGateway: yes("Razorpay or Cashfree, settled to you"),
	hosting: yes("Included"), india: yes("Included"), seo: yes("Included on every store"), agents: yes("Included on every store"),
	openSource: no("No, but every store's code is editable"), export: yes("Yes, any time"),
};

export const competitors: Competitor[] = [
	{ slug: "shopify", group: "Hosted platforms", name: "Shopify", logo: "shopify", site: "https://www.shopify.com/in", pricingUrl: "https://www.shopify.com/in/pricing",
		kind: "The best-known hosted store builder, with the biggest app store.",
		tagline: "Enterprised is a simpler, India-first alternative to Shopify that never takes a percentage of your sales.",
		pricing: "Basic ₹1,499, Grow ₹5,599, Advanced ₹22,680 a month", feeModel: "2%, 1% or 0.6% of each sale on third-party gateways, by plan",
		plans: [{ name: "Basic", monthly: 1499, pct: 2 }, { name: "Grow", monthly: 5599, pct: 1 }, { name: "Advanced", monthly: 22680, pct: 0.6 }],
		rows: { pricing: partial("From ₹1,499 a month"), fee: no("2%, 1% or 0.6% on third-party gateway sales"), free: no("Trial only"), ownGateway: partial("Yes, with a fee on top"),
			hosting: yes("Included"), india: check("Through apps; check their site"), seo: yes("Included"), agents: check(), openSource: no(), export: yes("Yes") },
		betterFit: "You need a specific app from Shopify's app store, you sell mostly abroad, or you want point-of-sale hardware Shopify supports in your country.",
		moving: "Our importer brings products, variants, collections, customers and orders across, with redirects for your old URLs." },
	{ slug: "dukaan", group: "Made in India", name: "Dukaan", logo: "dukaan", site: "https://mydukaan.io", pricingUrl: "https://mydukaan.io/pricing",
		kind: "An Indian store builder that started on mobile.",
		tagline: "Enterprised charges per order, not a service fee on every sale like Dukaan.",
		pricing: "Free, Starter ₹299, Growth ₹999, Infinity ₹5,999 a month", feeModel: "4.99%, 3.99%, 1.99% or 0.99% service fee per order by plan, capped at ₹200 an order",
		plans: [{ name: "Free", monthly: 0, pct: 4.99, cap: 200 }, { name: "Starter", monthly: 299, pct: 3.99, cap: 200 }, { name: "Growth", monthly: 999, pct: 1.99, cap: 200 }, { name: "Infinity", monthly: 5999, pct: 0.99, cap: 200 }],
		rows: { pricing: yes("Free plan, then from ₹299 a month"), fee: no("0.99% to 4.99% service fee per order, capped at ₹200"), free: yes("1 store, 1 staff account"), ownGateway: check(),
			hosting: yes("Included"), india: check("Check their site"), seo: check(), agents: check(), openSource: no(), export: check() },
		betterFit: "You want a multi-vendor marketplace (on Dukaan's Infinity plan) or you already run your business in the Dukaan app.",
		moving: "Export your products from Dukaan as a file and import them; ask us in Discord and we'll help with redirects." },
	{ slug: "instamojo", group: "Made in India", name: "Instamojo", logo: "instamojo", site: "https://www.instamojo.com", pricingUrl: "https://www.instamojo.com/pricing/",
		kind: "An Indian payments company with an online store builder.",
		tagline: "With Enterprised, payments go to your own gateway and there's no 5% transaction fee.",
		pricing: "Lite ₹0, Starter ₹6,999, Growth ₹14,999 a year", feeModel: "5% + ₹3 per transaction (2% + ₹3 on Growth), payment gateway included",
		plans: [{ name: "Lite", monthly: 0, pct: 5, fixed: 3 }, { name: "Starter", monthly: 583, pct: 5, fixed: 3 }, { name: "Growth", monthly: 1250, pct: 2, fixed: 3 }],
		gatewayIncluded: true,
		rows: { pricing: yes("Free plan, then from ₹6,999 a year"), fee: no("5% + ₹3, or 2% + ₹3 on Growth (includes payment processing)"), free: yes("Lite plan"), ownGateway: no("Instamojo's own gateway"),
			hosting: yes("Included"), india: partial("COD on all plans; check GST invoices"), seo: partial("SEO options on Growth"), agents: check(), openSource: no(), export: check() },
		betterFit: "You want payments and the store from one company with nothing to set up, and your volumes are small.",
		moving: "Bring your products across and connect your own Razorpay or Cashfree; ask us in Discord for help." },
	{ slug: "woocommerce", group: "Open source", name: "WooCommerce", logo: "woocommerce", site: "https://woocommerce.com", pricingUrl: "https://woocommerce.com/pricing/",
		kind: "The free, open-source store plugin for WordPress.",
		tagline: "Enterprised gives you a hosted store with no plugins, servers or updates to manage.",
		pricing: "Free plugin; hosting $25–$350 a month and extensions $29–$299 a year each, per WooCommerce", feeModel: "0% revenue share; you pay hosting and extensions",
		rows: { pricing: partial("Free plugin, plus hosting and extensions"), fee: yes("0% revenue share"), free: yes("The plugin is free"), ownGateway: yes("Yes"),
			hosting: no("You host and update it"), india: partial("Through plugins"), seo: partial("Through plugins"), agents: check(), openSource: yes(), export: yes("Yes") },
		betterFit: "You already run WordPress, have a developer, or need a plugin that only exists for WooCommerce.",
		moving: "Export products and customers from WooCommerce and import them; we'll help you redirect old URLs." },
	{ slug: "squarespace", group: "Website builders", name: "Squarespace", logo: "squarespace", site: "https://www.squarespace.com", pricingUrl: "https://www.squarespace.com/pricing",
		kind: "A design-led website builder with commerce features.",
		tagline: "Enterprised is built for Indian selling: UPI, COD and GST, with no fee on your sales.",
		pricing: "₹810, ₹1,080 or ₹1,530 a month (less when paid yearly)", feeModel: "2% online store transaction fee on the entry plan; 0% on higher plans",
		plans: [{ name: "Basic", monthly: 810, pct: 2 }, { name: "Core", monthly: 1080, pct: 0 }, { name: "Advanced", monthly: 1530, pct: 0 }],
		rows: { pricing: partial("From ₹810 a month"), fee: partial("2% on the entry plan, 0% above it"), free: no("Trial only"), ownGateway: check(),
			hosting: yes("Included"), india: check(), seo: yes("Included"), agents: check(), openSource: no(), export: check() },
		betterFit: "Design is the product (portfolios, studios, a few products), and you sell mostly outside India.",
		moving: "Export your products and pages and import them; we'll help with redirects." },
	{ slug: "wix", group: "Website builders", name: "Wix", logo: "wix", site: "https://www.wix.com", pricingUrl: "https://www.wix.com/plans",
		kind: "A drag-and-drop website builder with store features.", tagline: "Enterprised is a store first, built for how India buys.",
		pricing: "Paid plans for selling; check Wix's current pricing", feeModel: "Check Wix's site",
		rows: { pricing: check(), fee: check(), free: partial("Free website; selling needs a paid plan"), ownGateway: check(), hosting: yes("Included"), india: check(), seo: yes("Included"), agents: check(), openSource: no(), export: check() },
		betterFit: "You want free-form drag-and-drop design for a brochure site with a small shop.", moving: "Export your products and import them; we'll help with redirects." },
	{ slug: "bigcommerce", group: "Hosted platforms", name: "BigCommerce", logo: "bigcommerce", site: "https://www.bigcommerce.com", pricingUrl: "https://www.bigcommerce.com/essentials/pricing/",
		kind: "A hosted ecommerce platform for mid-size and large stores.", tagline: "Enterprised is simpler and priced in rupees per order for Indian sellers.",
		pricing: "Check BigCommerce's current pricing", feeModel: "Check BigCommerce's site",
		rows: { pricing: check(), fee: check(), free: no("Trial only"), ownGateway: check(), hosting: yes("Included"), india: check(), seo: yes("Included"), agents: check(), openSource: no(), export: check() },
		betterFit: "You run a large catalogue across several countries and need its B2B and multi-storefront features.", moving: "Export your catalogue and import it; we'll help with redirects." },
	{ slug: "zoho-commerce", group: "Made in India", name: "Zoho Commerce", logo: "zoho", site: "https://www.zoho.com/in/commerce/", pricingUrl: "https://www.zoho.com/in/commerce/pricing.html",
		kind: "Zoho's store builder, connected to the Zoho suite.", tagline: "Enterprised works with the tools you choose, with no fee on your sales.",
		pricing: "Check Zoho's current pricing", feeModel: "Check Zoho's site",
		rows: { pricing: check(), fee: check(), free: check(), ownGateway: check(), hosting: yes("Included"), india: check(), seo: check(), agents: check(), openSource: no(), export: check() },
		betterFit: "Your accounts, CRM and inventory already run on Zoho.", moving: "Export products and customers and import them." },
	{ slug: "magento", group: "Open source", name: "Adobe Commerce (Magento)", site: "https://business.adobe.com/products/magento/magento-commerce.html", pricingUrl: "https://business.adobe.com/products/magento/magento-commerce.html",
		kind: "Enterprise ecommerce; Magento Open Source is free to self-host.", tagline: "Enterprised gives you a working Indian store in a day, without a development team.",
		pricing: "Magento Open Source is free; Adobe Commerce is quoted", feeModel: "Adobe Commerce: check with Adobe",
		rows: { pricing: partial("Free open source, or a quote for Adobe Commerce"), fee: check(), free: partial("Open Source edition"), ownGateway: yes("Yes"), hosting: partial("Self-host, or Adobe's cloud"), india: partial("Through extensions"), seo: yes("Included"), agents: check(), openSource: partial("Magento Open Source"), export: yes("Yes") },
		betterFit: "You are a large business with a development team and complex, custom requirements.", moving: "We'll help you plan a move from Magento: ask in Discord." },
	{ slug: "medusa", group: "Open source", name: "Medusa", logo: "medusa", site: "https://medusajs.com", pricingUrl: "https://medusajs.com/pricing/",
		kind: "Open-source commerce for developers to build on.", tagline: "Enterprised is ready to sell today; Medusa is a framework to build with.",
		pricing: "Open source; hosted Cloud plans available", feeModel: "None on the open-source version",
		rows: { pricing: partial("Free to self-host; Cloud plans"), fee: yes("None on open source"), free: yes("Open source"), ownGateway: yes("Yes"), hosting: partial("Self-host, or Medusa Cloud"), india: no("You build it"), seo: partial("You build it"), agents: partial("Agent-friendly framework"), openSource: yes(), export: yes("Yes") },
		betterFit: "You have developers and want full control to build exactly what you need.", moving: "Bring your catalogue across; our store API helps developers sync." },
];
export const competitorBySlug = (slug?: string) => competitors.find((c) => c.slug === slug);

// Monthly platform cost on a plan for a given order value and count (gateway fees separate, unless the plan includes them).
export const planCost = (p: FeePlan, aov: number, orders: number) => {
	const perOrder = Math.min((aov * p.pct) / 100 + (p.fixed ?? 0), p.cap ?? Infinity);
	return Math.round(p.monthly + perOrder * orders);
};
