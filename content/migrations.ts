// /migrate hub cards and /migrate/:slug guides. Shopify has its own page (/migrate-from-shopify).
// "importer": a one-click importer; "assisted": we help you bring the data across (ask on Discord); "fresh": nothing to move.
// Export steps describe the source platform's own export tools; keep them general where a platform's menus aren't confirmed.
export type Migration = {
	slug: string; name: string; logo?: string; how: "importer" | "assisted" | "fresh"; href?: string;
	line: string;                       // the card's one line
	exportSteps: [string, string][];    // getting your data out of the old platform
	moves: [string, string][];          // what comes across, and how
	faq: [string, string][];
	vs?: string;                        // slug of its /vs page
};

const usual = (theme: string): [string, string][] => [
	["Products and variants", "Yes, from your export"], ["Categories or collections", "Yes"], ["Customers", "Yes, where your platform can export them"],
	["Past orders", "On request, for your records"], ["Old URLs", "Redirected (301) by you, one by one or from a CSV, so search traffic stays"], ["Theme and design", theme], ["Apps and plugins", "Rebuilt with built-in features or integrations"],
];
const commonFaq = (name: string): [string, string][] => [
	[`Will my store go offline while I move from ${name}?`, "No. You build and test on a preview link, and switch your domain only when you're ready."],
	["Will I lose my Google rankings?", "Redirects from your old URLs protect most of it, but nobody can promise rankings. Follow the SEO checklist and watch Search Console for four weeks."],
	["How do I get help?", "Ask in our Discord community. Share your store's link and we'll help you plan the move."],
];

export const migrations: Migration[] = [
	{ slug: "shopify", name: "Shopify", logo: "shopify", how: "importer", href: "/migrate-from-shopify", vs: "shopify",
		line: "Import products, then add redirects for your old URLs.", exportSteps: [], moves: [], faq: [] },
	{ slug: "woocommerce", name: "WooCommerce", logo: "woocommerce", how: "assisted", vs: "woocommerce",
		line: "Export products from WordPress and bring your catalogue across.",
		exportSteps: [["Export your products", "In WordPress, open Products, choose Export and download the CSV. It includes variations and categories."], ["Export customers and orders", "WooCommerce doesn't export these on its own; use an export plugin you trust, or ask us."], ["List your top URLs", "From Google Search Console, note your most-visited product and category pages so you can check their redirects."]],
		moves: usual("Rebuilt in an Enterprised theme; WordPress themes can't be imported"), faq: commonFaq("WooCommerce") },
	{ slug: "wix", name: "Wix", logo: "wix", how: "assisted", vs: "wix",
		line: "Export your Wix Stores products and contacts and move them over.",
		exportSteps: [["Export your products", "In your Wix dashboard, open Store Products and export them to a CSV file."], ["Export contacts", "Open Contacts and export them to CSV."], ["List your top URLs", "Note your most-visited pages in Search Console so you can check their redirects after the move."]],
		moves: usual("Rebuilt in an Enterprised theme; Wix designs can't be exported"), faq: commonFaq("Wix") },
	{ slug: "squarespace", name: "Squarespace", logo: "squarespace", how: "assisted", vs: "squarespace",
		line: "Export your Squarespace products and bring them across.",
		exportSteps: [["Export your products", "In Squarespace, open your product inventory and export products to CSV."], ["Export customers", "Export your customer list from your Squarespace profiles or contacts, if your plan allows."], ["List your top URLs", "Note your most-visited pages in Search Console."]],
		moves: usual("Rebuilt in an Enterprised theme"), faq: commonFaq("Squarespace") },
	{ slug: "bigcommerce", name: "BigCommerce", logo: "bigcommerce", how: "assisted", vs: "bigcommerce",
		line: "Export products, customers and orders from BigCommerce.",
		exportSteps: [["Export products", "In BigCommerce, go to Products and use Export to download a CSV."], ["Export customers and orders", "Use the Export option on the Customers and Orders pages."], ["List your top URLs", "Note your most-visited pages in Search Console."]],
		moves: usual("Rebuilt in an Enterprised theme"), faq: commonFaq("BigCommerce") },
	{ slug: "dukaan", name: "Dukaan", logo: "dukaan", how: "assisted", vs: "dukaan",
		line: "Move your Dukaan catalogue and keep selling in India, without a service fee per order.",
		exportSteps: [["Get your product list", "Export your products from your Dukaan dashboard if your plan offers it, or share your store link with us and we'll help."], ["Note your customers", "Keep a list of your customers and their consent to hear from you."], ["List your top URLs", "Note your most-visited pages in Search Console."]],
		moves: usual("Rebuilt in an Enterprised theme"), faq: commonFaq("Dukaan") },
	{ slug: "instamojo", name: "Instamojo", logo: "instamojo", how: "assisted", vs: "instamojo",
		line: "Move your store and connect your own Razorpay or Cashfree account.",
		exportSteps: [["Get your product list", "Export your products from your Instamojo dashboard if available, or share your store link with us."], ["Plan your payments", "Instamojo is your payment gateway today. Open your own Razorpay or Cashfree account before you switch."], ["List your top URLs", "Note your most-visited pages in Search Console."]],
		moves: usual("Rebuilt in an Enterprised theme"), faq: commonFaq("Instamojo") },
	{ slug: "zoho-commerce", name: "Zoho Commerce", logo: "zoho", how: "assisted", vs: "zoho-commerce",
		line: "Bring your Zoho Commerce products across.",
		exportSteps: [["Export your items", "Export your items from Zoho Commerce or Zoho Inventory to a file."], ["Export customers", "Export your customer list."], ["List your top URLs", "Note your most-visited pages in Search Console."]],
		moves: usual("Rebuilt in an Enterprised theme"), faq: commonFaq("Zoho Commerce") },
	{ slug: "magento", name: "Magento", how: "assisted", vs: "magento",
		line: "Move off self-hosted Magento without a development team.",
		exportSteps: [["Export products and customers", "In the Magento admin, open System, then Data Transfer, choose Export and export Products, then Customers."], ["Export orders", "Export orders from the Orders page under Sales, or ask your developer."], ["List your top URLs", "Magento URLs often end in .html; note your top ones so redirects are right."]],
		moves: usual("Rebuilt in an Enterprised theme"), faq: commonFaq("Magento") },
	{ slug: "instagram-whatsapp", name: "Instagram or WhatsApp", logo: "instagram", how: "fresh",
		line: "Selling in DMs today? Turn your posts into a store with a real checkout.",
		exportSteps: [["Collect your best products", "Pick 10 to 20 products you sell most, with clear photos and prices."], ["Write the details once", "Sizes, materials, delivery time and returns: the questions you answer in chats every day."], ["Keep your link handy", "You'll add your store link to your Instagram bio and WhatsApp Business profile."]],
		moves: [["Products", "You add them, once"], ["Customers", "They join as they order"], ["Payments", "UPI, cards and COD at checkout, no more screenshots"], ["Your followers", "Stay where they are: send them to your store link"]],
		faq: [["Do I have to stop selling on Instagram?", "No. Keep posting; send buyers to your store to pay and check out."], ["Is it free to start?", "Yes, the Free plan covers up to 25 orders and 50 products a month."], ["How do I get help?", "Ask in our Discord community."]] },
	{ slug: "other", name: "Another platform", how: "assisted",
		line: "Using something else? Tell us and we'll help you plan the move.",
		exportSteps: [["Export what you can", "Most platforms export products to CSV. Customers and orders vary."], ["Share your store link", "Post it in our Discord community with what you sell and how many products you have."], ["List your top URLs", "Note your most-visited pages in Search Console."]],
		moves: usual("Rebuilt in an Enterprised theme"), faq: commonFaq("your platform") },
];
export const migrationBySlug = (slug?: string) => migrations.find((m) => m.slug === slug && !m.href);
