// Feature pages at /features/:slug. Every claim here matches what app.enterprised.app does today
// (Enterprised-App/app: workers/lib/seo.ts, discounts.ts, mcp.ts, store-api.ts, mobile-app.ts, integrations).
// Add a feature only after it ships.

export type Feature = {
	slug: string;
	name: string;
	h1: string;
	metaTitle: string;
	description: string;
	intro: string;
	points: [string, string][];
	steps: string[];
	faq: [string, string][];
	posts: string[];
};

export const features: Feature[] = [
	{
		slug: "seo",
		name: "SEO for every store",
		h1: "An online store that Google can read from day one",
		metaTitle: "Ecommerce SEO built in: sitemap, schema, meta tags",
		description: "Every Enterprised store gets a sitemap, robots.txt, canonical tags, Open Graph tags and Product schema with price and stock, with no app or plugin.",
		intro: "Most store SEO work is plumbing: a sitemap, correct titles, canonical links, structured data. Enterprised writes all of it for every store automatically, so you can spend your time on product pages and content.",
		points: [
			["Sitemap", "A sitemap.xml with your home page and every product page, updated as you add products."],
			["robots.txt you can edit", "A sensible default that keeps checkout out of search, or your own rules from Settings. The sitemap line is added for you."],
			["Titles and descriptions", "Set an SEO title and description for the store and for each product, or let them fall back to the product name and description."],
			["Product schema", "Product JSON-LD with price in rupees, brand, SKU and in-stock or out-of-stock status, so Google can show price and availability."],
			["Canonical and social tags", "A canonical link on every page, plus Open Graph and Twitter tags so shared links show the right title and image."],
			["Works with any theme", "The tags are written over whatever the theme puts in the page head, so switching themes never breaks your SEO."],
		],
		steps: ["Add products with clear names, descriptions and photos.", "Open Settings and set your store's SEO title, description and share image.", "Give your best products their own SEO title and description.", "Submit yoursite/sitemap.xml in Google Search Console."],
		faq: [
			["Do I need an SEO app?", "No. The sitemap, robots.txt, meta tags and Product schema are part of every store, on every plan."],
			["Where is my sitemap?", "At /sitemap.xml on your store's domain. Your robots.txt points to it too."],
			["Can I mark a product out of stock?", "Yes. Stock status shows in the Product schema and the Google feed, so search results don't send buyers to something you can't ship."],
			["Will a custom domain affect SEO?", "Canonical links always use the address the page is served on, so connect your domain before you submit the sitemap."],
		],
		posts: ["how-to-add-a-sitemap-to-your-online-store", "product-schema-markup-for-online-stores", "how-to-write-product-titles-and-meta-descriptions", "robots-txt-for-online-stores"],
	},
	{
		slug: "google-shopping-feed",
		name: "Google Shopping feed",
		h1: "List your products on Google Shopping for free",
		metaTitle: "Free Google Merchant Center product feed for your store",
		description: "Every Enterprised store publishes a Google Merchant Center product feed at /products.xml, with price, image, link and stock, ready for free listings on Google Shopping.",
		intro: "Google shows products from Merchant Center in Shopping results, Images and Search, and free listings cost nothing. You only need a product feed. Enterprised publishes one for every store.",
		points: [
			["Always current", "The feed is built from your live products, so prices and stock match the store."],
			["Uses your SEO fields", "Product SEO titles and descriptions go into the feed when you set them."],
			["In rupees", "Prices are in INR with the store's currency, the way Merchant Center expects them."],
			["Stock status", "Out-of-stock products are marked out_of_stock instead of disappearing."],
		],
		steps: ["Create a Google Merchant Center account and verify your store's domain.", "Add a data source and choose a scheduled fetch.", "Enter yoursite/products.xml as the file URL.", "Turn on free listings and fix anything Merchant Center flags."],
		faq: [
			["What is the feed URL?", "/products.xml on your store's domain."],
			["Do free listings cost anything?", "No. Free listings are free. Paid Shopping ads are separate and optional."],
			["What about GTIN or barcode?", "The feed sets identifier_exists to no, which suits handmade and own-brand products without barcodes."],
		],
		posts: ["how-to-list-products-on-google-shopping-for-free-in-india", "product-schema-markup-for-online-stores"],
	},
	{
		slug: "ai-search",
		name: "Found by AI assistants",
		h1: "Get your store recommended by ChatGPT, Claude and Perplexity",
		metaTitle: "AI search for online stores: llms.txt, Markdown and MCP",
		description: "Enterprised stores publish llms.txt, a Markdown version of every page and an MCP server, so AI assistants can read your products and send shoppers to checkout.",
		intro: "Shoppers now ask AI assistants what to buy. An assistant can only recommend what it can read. Every Enterprised store gives assistants three things: a map, clean text and tools.",
		points: [
			["llms.txt", "A short file listing your store and every product with its price, at /llms.txt."],
			["Markdown pages", "Your home page and every product page also exist as .md, linked from the page head, with price, stock and a buy link."],
			["Shopper MCP server", "Assistants can search products, price a cart with a coupon, check delivery to a pincode, give the shopper a checkout link, look up an order and ask for a return. They never handle payment."],
			["You decide", "Turn the MCP off under SEO in your store admin (Customer MCP server), or switch off single tools there. llms.txt then leaves it out."],
		],
		steps: ["Write product descriptions that answer what a buyer would ask.", "Check yoursite/llms.txt reads well.", "Share your store's MCP address with customers who use AI assistants."],
		faq: [
			["What is the MCP address?", "/mcp on your store's domain. It speaks the Model Context Protocol over HTTP."],
			["Can an assistant take money?", "No. It can only make a checkout link. The shopper enters their address and pays on your store."],
			["Does this replace Google SEO?", "No, it adds to it. The same product data powers your sitemap, schema and Google feed."],
		],
		posts: ["how-to-get-your-online-store-recommended-by-chatgpt", "make-your-online-store-agent-friendly"],
	},
	{
		slug: "coupons-and-referrals",
		name: "Coupons and referrals",
		h1: "Coupons by pincode, state or first order, plus referrals",
		metaTitle: "Coupon codes and referral program for Indian online stores",
		description: "Create coupons limited by minimum order, products, state, city, pincode, first order, dates and usage, and run a referral program that rewards both buyers.",
		intro: "Discounts work best when they're aimed. Enterprised coupons can be as broad as 10% off everything or as narrow as ₹100 off for first orders delivered to one pincode.",
		points: [
			["Percent or flat", "Percent off with an optional cap, or a fixed rupee amount."],
			["Where it applies", "Limit by delivery state, city, or 6-digit pincode or 3-digit prefix."],
			["Who it's for", "First orders only, one customer's email, or a limit per customer."],
			["When and how much", "Start and end dates in Indian time, a minimum order and a total usage limit."],
			["Clear errors", "Buyers see why a code didn't work, such as how much more to add to reach the minimum."],
			["Referrals", "After a paid order a buyer gets a referral code. Friends get a discount and the referrer gets a reward."],
		],
		steps: ["Open Discounts in your store admin.", "Create a code and set its value.", "Add only the conditions you need.", "Turn on the referral program and set both rewards."],
		faq: [
			["Can a coupon work only for some products?", "Yes. The minimum order then counts only those products."],
			["Can AI assistants apply coupons?", "Yes. The shopper MCP can price a cart with a code before making the checkout link."],
		],
		posts: ["how-to-run-coupons-by-pincode-or-state"],
	},
	{
		slug: "payments",
		name: "Payments",
		h1: "Payments straight to your own Razorpay or Cashfree account",
		metaTitle: "Online store payments with Razorpay or Cashfree, no % of sales",
		description: "Connect your own Razorpay or Cashfree account. Customers pay you directly, Enterprised never holds your money, and we charge per order, never a percentage of it.",
		intro: "Your gateway account, your settlements. Enterprised connects to it, never takes a share of the order value and never touches the money.",
		points: [
			["Your account", "Customers pay into your Razorpay or Cashfree account and settlements follow your gateway's schedule."],
			["Checked keys", "Keys are checked with the gateway before they are saved, so a typo shows up now, not at checkout."],
			["Encrypted", "Keys are stored encrypted and only sent to your store when you publish."],
			["Verified orders", "Payments are verified with the gateway before an order is marked paid."],
		],
		steps: ["Open Integrations and choose Razorpay or Cashfree.", "Paste your API keys.", "Choose which one to use at checkout and publish."],
		faq: [
			["Does Enterprised charge a percentage?", "No. The gateway charges its own fee. Enterprised charges only your plan."],
			["Can I refund from Enterprised?", "Yes. Open the order, choose Refund, and the money goes back through Razorpay, Cashfree or Stripe, whichever took it. You can refund a part, or just some of the items and put them back in stock. The buyer is emailed and a GST credit note is made. For cash on delivery it only records the refund, because you return that money yourself."],
			["Is cash on delivery supported?", "Yes, with an optional fee, order limits and pincode rules."],
		],
		posts: ["razorpay-vs-cashfree-for-your-online-store", "how-much-does-an-online-store-cost-in-india"],
	},
	{
		slug: "gst-cod-and-refunds",
		name: "GST, COD and refunds",
		h1: "GST invoices, cash on delivery and refunds for Indian stores",
		metaTitle: "GST invoices, COD and refunds for your online store",
		description: "Numbered GST invoices with CGST, SGST or IGST, cash on delivery with fees and pincode rules, delivery charges, stock counts and refunds to Razorpay or Cashfree.",
		intro: "What an Indian store needs after the cart: the right total at checkout, a proper invoice after it, and a way to send money back.",
		points: [
			["GST invoices", "Tax split by state, HSN codes, numbered invoices and credit notes, and monthly figures for your GSTR-1."],
			["Cash on delivery", "Offer it with a fee, order limits and pincode rules."],
			["Delivery and stock", "Charge for delivery by state or make it free above a value, and stop selling what has run out."],
			["Refunds and disputes", "Refund all or part of an order from its page, and hear about chargebacks with the date to reply by."],
		],
		steps: ["Open Checkout in your store admin.", "Set delivery charges and cash on delivery.", "Enter your GSTIN if you are registered."],
		faq: [
			["Do my prices include GST?", "Yes. The invoice shows the tax inside each price."],
			["Can I upload the GSTR-1 file to the portal?", "Not directly. You get spreadsheets of the figures to fill in your return."],
			["Is e-invoicing included?", "No, not yet."],
		],
		posts: ["cash-on-delivery-for-online-stores-india"],
	},
	{
		slug: "shipping",
		name: "Shipping with Delhivery",
		h1: "Pincode checks, labels and tracking with Delhivery",
		metaTitle: "Delhivery shipping for your online store: labels and tracking",
		description: "Connect your Delhivery account to check pincodes, create shipments, print labels and track parcels from your store admin.",
		intro: "Connect your own Delhivery account once and ship from the same place you take orders.",
		points: [
			["Pincode checks", "Check whether Delhivery serves a pincode."],
			["Shipments", "Create a shipment from an order."],
			["Labels", "Print shipping labels from the admin."],
			["Tracking", "Follow each parcel until it is delivered."],
		],
		steps: ["Open Integrations and choose Delhivery.", "Paste your Delhivery API token.", "Create shipments from Shipments in the admin."],
		faq: [["Do I need my own Delhivery account?", "Yes. You use your own account and rates, and Delhivery bills you directly."]],
		posts: ["cash-on-delivery-for-online-stores-india"],
	},
	{
		slug: "claude-and-mcp",
		name: "Run your store with Claude",
		h1: "Manage your store from Claude with the Enterprised MCP",
		metaTitle: "Store admin MCP: manage orders, coupons and code from Claude",
		description: "Connect Claude to your store with one command. Ask it about orders and customers, create coupons, edit your theme's files and deploy.",
		intro: "The Enterprised MCP lets an assistant like Claude Code work on your store with your permission: answer questions about sales, set up a sale, or change the theme.",
		points: [
			["Orders and customers", "List orders, read one with its address, mark it fulfilled or cancel it, and see customers with their spend."],
			["Coupons", "List coupons with their usage and create new ones with every condition."],
			["Your store's code", "Read, write and delete files in your store's codebase, then deploy."],
			["Assistant in the admin", "Or chat with Claude or Codex inside the admin, to ask questions or build changes."],
		],
		steps: ["Open Agent in app.enterprised.app and create a token.", "Run: claude mcp add --transport http enterprised https://app.enterprised.app/mcp --header \"Authorization: Bearer <token>\"", "Ask Claude about your store."],
		faq: [
			["Can it refund customers?", "Yes, after you agree to it: the assistant has to tell you what it will refund first."],
			["Are file changes live at once?", "No. Changes go live when you or the assistant deploy."],
		],
		posts: ["make-your-online-store-agent-friendly"],
	},
	{
		slug: "store-api",
		name: "Store API",
		h1: "A headless store API for apps and custom sites",
		metaTitle: "Headless ecommerce API for Indian stores",
		description: "Every store has an API for products, cart pricing, checkout and orders, with secret keys for admin routes. Build your own site or app on it.",
		intro: "The same API that powers your store website, mobile app and MCP server is open to you.",
		points: [
			["Public routes", "Store info, products, cart pricing with coupons, checkout, payment confirmation and a buyer's own order."],
			["Admin routes", "Orders and customers with a secret key from API keys in Settings."],
			["Open CORS", "Call the public routes from any website."],
		],
		steps: ["Read products from /api/v1/stores/<your-store>/products.", "Create an API key in Settings for admin routes.", "Send it as Authorization: Bearer sk_…"],
		faq: [["Is there a rate or call fee?", "No. The API is part of your store."]],
		posts: [],
	},
	{
		slug: "dashboard",
		name: "Your own dashboard",
		h1: "An order dashboard you can arrange your way",
		metaTitle: "Customisable ecommerce dashboard with live order updates",
		description: "Choose what your Enterprised store dashboard shows: orders, revenue, charts, top products and recent orders, with new orders appearing while it is open.",
		intro: "Every seller watches different numbers. Press Customise on your store dashboard and pick what goes on it, or ask Claude or Codex to set it up for you.",
		points: [
			["Pick your widgets", "Orders, revenue, average order, customers and products, for today, 7, 30 or 90 days, or all time."],
			["Charts", "Orders or revenue by day, as an area or bar chart, in the colour you choose."],
			["Arrange it", "Add, remove, rename, resize and reorder widgets, or go back to the default at any time."],
			["New orders as they arrive", "While the dashboard is open, a new paid order updates the numbers and shows a notice within about 15 seconds."],
			["Your agent can build it", "The layout is a dashboard.json file in your store, so Claude or Codex can change it over MCP and you can copy it to another store."],
			["On your phone", "The same dashboard opens in your phone's browser."],
		],
		steps: ["Open your store dashboard and press Customise.", "Add widgets, then choose what each one shows and how wide it is.", "Move them into the order you like.", "Press Save."],
		faq: [
			["Which sites have this?", "Online stores. Lead, blog and docs websites keep their own dashboards."],
			["Does changing the dashboard change my store?", "No. Shoppers never see it, and you don't need to publish."],
			["How is revenue counted?", "It is what customers paid on paid and fulfilled orders, not profit. Orders in other currencies are converted at fixed rates, so those totals are approximate."],
			["Is there an iPhone app for the dashboard?", "An iPhone app with new order notifications is coming soon."],
		],
		posts: [],
	},
	{
		slug: "mobile-app",
		name: "Android and iOS app",
		h1: "Your own Android and iOS shopping app for ₹5,000",
		metaTitle: "Android and iOS app for your online store, ₹5,000 one-time",
		description: "Buy your store's Android and iOS app once for ₹5,000 and download a ready Expo project, set up for your store, to publish on Play Store and App Store.",
		intro: "A store app, without hiring an agency. Pay once and download the app's source, already connected to your store.",
		points: [
			["One-time ₹5,000", "No monthly app fee."],
			["Your source code", "A full Expo (React Native) project you own and can change."],
			["Connected", "It reads products and takes orders through your store's API."],
		],
		steps: ["Open Mobile app in your store admin and pay.", "Download the project.", "Build Android and iOS files with EAS and publish them under your own developer accounts."],
		faq: [["Do I need developer accounts?", "Yes. Google Play and Apple charge for their own developer accounts. You publish under your name."]],
		posts: [],
	},
	{
		slug: "blog-and-pages",
		name: "Blog and pages",
		h1: "A built-in blog for your online store",
		metaTitle: "Blog CMS for your online store: write guides that rank",
		description: "Write blog posts and pages in your store admin with a rich editor. Guides and buying advice bring search traffic that product pages alone can't.",
		intro: "Product pages answer \"what does it cost\". A blog answers everything shoppers ask before that, and that is where most search traffic is.",
		points: [
			["Posts and pages", "Blog posts for guides and news, and pages for About, policies and FAQs."],
			["Rich editor", "Headings, images, lists and links, with no HTML needed."],
			["On your domain", "Posts live on your store, so links and traffic help your store rank."],
		],
		steps: ["Open Posts in your store admin.", "Answer one question your buyers ask.", "Link the post to the products it mentions."],
		faq: [["Which plans include the blog?", "Growth and Scale."]],
		posts: ["how-to-write-product-titles-and-meta-descriptions"],
	},
];

export const featureBySlug = (slug?: string) => features.find((f) => f.slug === slug);
