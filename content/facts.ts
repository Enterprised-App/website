// One source of truth for "what is Enterprised", reused by the About page, llms.txt, index.md, AGENTS.md and JSON-LD.
// Only facts confirmed by the team belong here. Anything unconfirmed stays out or is marked [CONFIRM].
import { plans, inr } from "../app/config/plans";

export const facts = {
	name: "Enterprised",
	legalName: "Gray Cup Enterprises Private Limited",
	oneLine: "Enterprised is a platform for building and running websites, web apps, dashboards, internal tools and online stores without writing code: you describe what you want to Claude, Codex or another AI agent, or use the built-in admin, and the database, admin panel, emails and publishing are included.",
	audience: [
		"Instagram and WhatsApp sellers who want a real store",
		"D2C brand founders who are tired of percentage fees and app costs",
		"Shopify India merchants who want to move without losing products, orders and search traffic",
	],
	does: [
		"GST invoices: HSN codes, CGST, SGST and IGST split, sequential invoices, credit notes and monthly GSTR-1 figures",
		"Checkout for India: UPI first, then cards, netbanking and wallets, plus cash on delivery with fees, order limits and pincode rules",
		"Shipping with Delhivery: pincode checks, shipments, labels and tracking",
		"Your own domain with SSL on any paid plan, and a subdomain on the Free plan",
		"Unlimited products and staff accounts on every paid plan, and a blog on Growth and Scale",
		"Free themes with product pages, a cart, Buy now and an Indian checkout, each a Cloudflare Worker you can edit",
		"A Shopify importer that brings products, variants, collections, customers and orders, with redirects for old URLs",
		"Daily backups, point-in-time restore, a weekly encrypted off-platform copy and one-click export of everything",
		"Built-in SEO: sitemap, editable robots.txt, SEO titles and descriptions, Product schema with price and stock, and a Google Merchant Center feed",
		"Coupons by state, city, pincode, product, first order, dates and usage limits, plus a referral program",
		"Fully customizable checkout on every plan, including Free",
		"Tailor your store by region on every paid plan",
		"Unlimited B2B catalogs on Scale",
		"High-volume checkout on Scale: 500 orders a minute",
		"Sell globally on every plan: translated storefront, local currencies, selling by country, local payment methods, local domains, duties and taxes",
		"In-person sales (POS) on Growth and Scale: 2 locations included, then ₹1,500 a month for each extra location",
		"Built-in commerce AI in the store admin",
		"Coming soon on paid plans: an AI shopping chat on your store (Gemini 2.5 Flash-Lite), with 1 million tokens a month per store on Starter, 2 million on Growth and 5 million on Scale, or your own Gemini or OpenRouter key",
		"Agent-friendly stores: Markdown pages, llms.txt, AGENTS.md and an MCP for your store",
	],
	payments: "Customers pay straight into the seller's own Razorpay or Cashfree account. Enterprised never holds, collects or settles customer money. The payment gateway still charges its own fee (Razorpay's standard domestic rate is 2% plus GST).",
	notYet: ["No app store of thousands of apps", "No custom-code apps"],
	pricingLine: () => plans.map((p) => `${p.name} ${p.monthly === 0 ? "₹0" : `${inr(p.monthly)} a month`} for up to ${p.orders.toLocaleString("en-IN")} orders`).join(", ") + ". Above 3,000 orders, Scale plus ₹1 for each extra order. Unlimited products and staff on paid plans. Prices exclude 18% GST.",
	links: { site: "https://enterprised.app", app: "https://app.enterprised.app", docs: "https://docs.enterprised.app", blog: "https://enterprised.app/blog", compare: "https://enterprised.app/compare", glossary: "https://enterprised.app/learn", llms: "https://enterprised.app/llms.txt", agents: "https://enterprised.app/AGENTS.md" },
};
