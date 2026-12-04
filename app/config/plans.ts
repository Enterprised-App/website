// Single source of truth for prices and limits. Excludes GST. Feeds pricing, landing teaser, calculator.
export type PlanId = "free" | "starter" | "growth" | "scale";
export const GST_PERCENT = 18;
export const PRICES_CHECKED_ON = "2 December 2026"; // Shopify prices check date; recheck quarterly
export const SHOPIFY_SOURCE = "https://www.shopify.com/in/pricing";

// Plans are priced by orders a month. [CONFIRM] Free limits, Growth and Scale prices and the credit price are proposals.
export const plans = [
	{ id: "free", name: "Free", tagline: "Try it on a subdomain", monthly: 0, orders: 25,
	  bullets: ["Up to 25 orders a month", "Up to 50 products", "1 staff account", "Subdomain only"] },
	{ id: "starter", name: "Starter", tagline: "For sellers just starting out", monthly: 499, orders: 300,
	  bullets: ["Up to 300 orders a month", "Unlimited products and staff", "Your own domain"] },
	{ id: "growth", name: "Growth", tagline: "For brands selling every day", monthly: 1499, orders: 1000,
	  bullets: ["Up to 1,000 orders a month", "Unlimited products and staff", "Your own domain", "Blog"] },
	{ id: "scale", name: "Scale", tagline: "For busy stores", monthly: 3999, orders: 3000,
	  bullets: ["Up to 3,000 orders a month", "Unlimited products and staff", "Your own domain", "Blog", "Priority support"] },
] as const;

// Above Scale, or for a busy month on any paid plan: prepaid order credits, 1 credit = 1 order.
export const CREDIT_PRICE = 1; // ₹ per order
export const customPrice = (orders: number) => plans[3].monthly + Math.max(0, orders - plans[3].orders) * CREDIT_PRICE;

// The sales calculator works in ₹ of sales; plans work in orders. Assumed average order value:
export const AVG_ORDER = 1000;

export const shopifyTiers = [
	{ name: "Basic", monthly: 1499, feePct: 2 },
	{ name: "Shopify", monthly: 5599, feePct: 1 },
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
