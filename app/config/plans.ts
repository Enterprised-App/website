// Single source of truth for prices and limits. Excludes GST. Feeds pricing, landing teaser, calculator.
export type PlanId = "free" | "starter" | "growth" | "scale" | "business";
export const GST_PERCENT = 18;
export const PRICES_CHECKED_ON = "[DATE]"; // Shopify prices check date; recheck quarterly
export const SHOPIFY_SOURCE = "https://www.shopify.com/in/pricing";

export const plans = [
	{ id: "free", name: "Free", tagline: "Try it and sell on a subdomain", monthly: 0, yearly: 0, maxSales: 0,
	  bullets: ["Unlimited products", "Subdomain only", "Razorpay and Cashfree checkout"] },
	{ id: "starter", name: "Starter", tagline: "For sellers just starting out", monthly: 499, yearly: 4990, maxSales: 200000,
	  bullets: ["Unlimited products", "Unlimited staff accounts", "Connect your own domain", "2,000 emails a month", "7-day restore window", "Email support"] },
	{ id: "growth", name: "Growth", tagline: "For brands growing on their own domain", monthly: 1499, yearly: 14990, maxSales: 1000000,
	  bullets: ["Unlimited products", "Unlimited staff accounts", "Connect your own domain", "Blog CMS", "10,000 emails a month", "30-day restore window", "Chat support"] },
	{ id: "scale", name: "Scale", tagline: "For busy stores and small teams", monthly: 4999, yearly: 49990, maxSales: Infinity,
	  bullets: ["Unlimited products", "Unlimited staff accounts", "Connect your own domain", "Blog CMS", "50,000 emails a month", "90-day restore window", "Priority chat and phone"] },
	{ id: "business", name: "Business", tagline: "For high volume and custom needs", monthly: 14999, yearly: null, from: true, maxSales: Infinity,
	  bullets: ["Unlimited products", "Unlimited staff accounts", "Multiple domains", "200,000 or more emails a month", "Custom restore window", "Named manager, contractual SLA"] },
] as const;

export const yearlySaving = (p: (typeof plans)[number]) => (p.yearly ? p.monthly * 12 - p.yearly : 0);

export const shopifyTiers = [
	{ name: "Basic", monthly: 1499, feePct: 2 },
	{ name: "Shopify", monthly: 5599, feePct: 1 },
	{ name: "Advanced", monthly: 22680, feePct: 0.6 },
];

export function compare(sales: number) {
	const sh = shopifyTiers
		.map((t) => ({ ...t, fee: Math.round((sales * t.feePct) / 100), total: t.monthly + Math.round((sales * t.feePct) / 100) }))
		.sort((a, b) => a.total - b.total)[0];
	const plan = plans.find((p) => sales <= p.maxSales && p.id !== "business" && p.id !== "free")!;
	return { shopify: sh, plan, saving: sh.total - plan.monthly };
}

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

// The Free plan is not in this table yet: its other limits are not confirmed. Known: unlimited products, subdomain only, 0% fee.
export const comparisonHead = ["Feature", "Starter", "Growth", "Scale", "Business"];
export const comparisonGroups: { group: string; rows: string[][] }[] = [
	{ group: "Store", rows: [
		["Products", "Unlimited", "Unlimited", "Unlimited", "Unlimited"],
		["Orders", "Unlimited (fair use)", "Unlimited (fair use)", "Unlimited (fair use)", "Unlimited"],
		["Staff accounts", "Unlimited", "Unlimited", "Unlimited", "Unlimited"],
		["Domain (bring your own)", "Custom domain", "Custom domain", "Custom domain", "Multiple domains"],
		["Themes", "All", "All", "All", "All plus custom build"],
		["Blog CMS", "Not available", "Yes", "Yes", "Yes"]] },
	{ group: "Checkout and payments", rows: [
		["Razorpay and Cashfree", "Yes", "Yes", "Yes", "Yes"],
		["UPI, cards, netbanking, wallets", "Yes", "Yes", "Yes", "Yes"],
		["COD with fee and pincode rules", "Yes", "Yes", "Yes", "Yes"]] },
	{ group: "GST and invoicing", rows: [
		["GST invoices and credit notes", "Yes", "Yes", "Yes", "Yes"],
		["GSTR-1 export", "Yes", "Yes", "Yes", "Yes"],
		["E-invoicing (IRN)", "Not available", "Add-on", "Add-on", "Add-on"]] },
	{ group: "Shipping", rows: [["Shiprocket and Delhivery", "Yes", "Yes", "Yes", "Yes"]] },
	{ group: "Email and messaging", rows: [
		["Emails per month", "2,000", "10,000", "50,000", "200,000 or more"],
		["Extra emails", "₹99 per 1,000", "₹99 per 1,000", "₹99 per 1,000", "Custom"],
		["Dedicated email IP", "Not available", "Not available", "Add-on", "Included"],
		["WhatsApp and SMS", "Prepaid credits", "Prepaid credits", "Prepaid credits", "Prepaid credits"]] },
	{ group: "Data and backups", rows: [
		["Daily backups, restore window", "7 days", "30 days", "90 days", "Custom"],
		["Export everything", "Yes", "Yes", "Yes", "Yes"],
		["Shopify importer", "Yes", "Yes", "Yes", "Yes, assisted"]] },
	{ group: "Team and developers", rows: [
		["API and webhooks", "Not available", "Yes", "Higher limits", "Yes, with SLA"],
		["Audit log and 2FA", "Yes", "Yes", "Yes", "Yes"]] },
	{ group: "Support", rows: [
		["Channel", "Email", "Chat", "Priority chat and phone", "Named manager"],
		["Uptime SLA", "Target 99.9%", "Target 99.9%", "Target 99.9%", "Contractual"]] },
];

export const addOns = [
	["Extra emails", "₹99 per 1,000"],
	["Dedicated email IP", "₹3,000 a month"],
	["Assisted Shopify migration with theme rebuild", "₹4,999 one-time"],
	["WhatsApp, SMS and e-invoicing", "At cost plus a small margin, as prepaid credits"],
];
