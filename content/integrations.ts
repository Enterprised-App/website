// The /integrations directory. "available" means it works in app.enterprised.app today (Enterprised-App/app:
// Integrations page, SEO feeds, assistant); "soon" is planned. We say "works with": none of these are partnerships.
export type Integration = { name: string; category: Category; logo?: string; status: "available" | "soon"; text: string; docs?: string };
export const categories = ["Payments", "Shipping", "AI", "Marketing", "Analytics", "Accounting"] as const;
export type Category = (typeof categories)[number];

const D = "https://docs.enterprised.app/docs";
export const integrations: Integration[] = [
	// Payment gateways: customers pay into the seller's own account; one is used at checkout.
	{ name: "Razorpay", category: "Payments", logo: "razorpay", status: "available", text: "UPI, cards, netbanking and wallets, paid into your own Razorpay account.", docs: `${D}/payments/connect-razorpay` },
	{ name: "Cashfree", category: "Payments", logo: "cashfree", status: "available", text: "UPI, cards and netbanking, paid into your own Cashfree account.", docs: `${D}/payments/connect-cashfree` },
	{ name: "PayU", category: "Payments", logo: "payu", status: "soon", text: "Take payments through your own PayU account." },
	{ name: "Stripe", category: "Payments", logo: "stripe", status: "soon", text: "Cards and international payments through your own Stripe account." },
	{ name: "PayPal", category: "Payments", logo: "paypal", status: "soon", text: "Let buyers abroad pay with PayPal." },
	{ name: "Adyen", category: "Payments", logo: "adyen", status: "soon", text: "Global payments for high-volume stores." },
	{ name: "Whop", category: "Payments", status: "soon", text: "Sell digital products and memberships with Whop payments." },
	// Shipping
	{ name: "Delhivery", category: "Shipping", logo: "delhivery", status: "available", text: "Pincode checks, shipments, labels and tracking." },
	{ name: "Shiprocket", category: "Shipping", status: "soon", text: "Compare courier rates and ship through Shiprocket." },
	// AI
	{ name: "Claude", category: "AI", logo: "claude", status: "available", text: "Ask about your store or build changes from the admin, or connect Claude through our MCP." },
	{ name: "Codex", category: "AI", logo: "codex", status: "available", text: "Use Codex in the store admin to ask questions or build changes." },
	// Marketing and sales channels
	{ name: "Google Merchant Center", category: "Marketing", logo: "googlemerchantcenter", status: "available", text: "A product feed for free listings on Google Shopping.", docs: "/features/google-shopping-feed" },
	{ name: "Google Search Console", category: "Marketing", logo: "googlesearchconsole", status: "available", text: "Submit your store's sitemap and watch how you rank.", docs: "/features/seo" },
	{ name: "WhatsApp", category: "Marketing", logo: "whatsapp", status: "soon", text: "Order updates and chats with customers on WhatsApp." },
	{ name: "Instagram", category: "Marketing", logo: "instagram", status: "soon", text: "Tag your products in posts and send shoppers to your store." },
	// Analytics
	{ name: "Google Analytics", category: "Analytics", logo: "googleanalytics", status: "soon", text: "See where visitors come from and what they buy." },
	// Accounting
	{ name: "Tally", category: "Accounting", logo: "tally", status: "soon", text: "Send sales and GST invoices to Tally." },
	{ name: "Zoho Books", category: "Accounting", logo: "zoho", status: "soon", text: "Sync orders and invoices with Zoho Books." },
];
