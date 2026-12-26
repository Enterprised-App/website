// Use-case pages at /use-cases/:slug. Every claim here follows the truth table the owner gave for this task and the website rule:
// never promise what the app does not do. Anything unverified is marked [CONFIRM] in a comment, never on the page.
// [CONFIRM] site.ts has BACKEND_LIVE = false (the comparison pages call our database "in development"); the owner's truth table lists
//   backend projects (tables, records, live API, deploy a web app) as LIVE. The web-apps and internal-tools pages follow the truth table.
// [CONFIRM] "Your agent or a developer can work on the project with developer tools" (web-apps): the truth table gives a git address for each store, not for backend projects.
// [CONFIRM] Lead-inbox notifications to the owner's own mailbox, and notes on enquiries, are not in the truth table and are not claimed.
// [CONFIRM] Prices and plan limits are deliberately not stated here; plans point to /pricing.

export type UseCase = {
	slug: string;
	resultTitle?: string; // overrides the "What you get" heading, for the page's keyword
	name: string;
	h1: string;
	metaTitle: string;
	description: string;
	forWho: string;
	whoHeading?: string;
	prompt: string;
	promptNote: string;
	result: [string, string][];
	manage: [string, string][];
	limits: string[];
	faq: [string, string][];
	related: [string, string][];
	sections?: [string, string][];
	image?: { src: string; alt: string; caption: string; demoUrl: string };
	cost?: "shop" | "leads"; // show the "What it will cost" estimate, starting on this plan type
	themes?: string[]; // theme slugs shown as free templates to start from
};

const ALT = [
	["Enterprised or Supabase", "/alternatives/supabase"],
	["Enterprised or Convex", "/alternatives/convex"],
	["Enterprised or Cloudflare", "/alternatives/cloudflare"],
	["Enterprised or WordPress", "/alternatives/wordpress"],
] as [string, string][];

const AGENT_NOTE = "You type this to your own AI agent (Claude, Codex or another one) after connecting it to your Enterprised account. There is no built-in box on Enterprised that builds a site from a sentence yet.";

export const useCases: UseCase[] = [
	{
		slug: "dashboards",
		name: "Dashboards",
		h1: "Dashboards that show your numbers, without a developer",
		metaTitle: "Build a dashboard without code",
		description: "Turn your orders, enquiries or any list you keep into a dashboard with charts and totals. Describe it to your AI agent and manage it from the admin.",
		forWho: "Founders and small teams who keep their numbers in several places and want one screen that shows what changed today: sales, enquiries, sign-ups, stock or whatever else they track.",
		prompt: "Make me a dashboard for my business. At the top, show enquiries this week, enquiries this month and how many are still waiting for a reply. Under that, a line chart of enquiries per day for the last 30 days and a list of the 10 newest ones. Use my 'Enquiries' collection as the data. Add a second tab for bookings with a count per week.",
		promptNote: AGENT_NOTE,
		result: [
			["Number tiles and charts", "Totals, counts and charts (such as enquiries per day) made from the data in your collections. A collection is a list you keep on Enterprised, such as products, enquiries or bookings."],
			["Saved as a file you can read", "The dashboard is defined in a file that your agent edits for you. You can copy it to another site or put it back the way it was."],
			["Starts from a template", "You can begin with a ready-made dashboard and ask your agent to change it, instead of starting from a blank screen."],
			["A live demo to look at first", "The demo dashboards are read-only with sample data, so you can see how one looks before you sign up."],
		],
		manage: [
			["Rearrange it", "Add, remove, rename and reorder the tiles and charts from the admin, or ask your agent to do it."],
			["Change the data behind it", "Add or edit the records in your collections. The numbers update."],
			["Go back", "Releases and rollbacks let you return to an earlier version if a change made it worse."],
			["Share access", "Give staff a role or give your agent a key, so each can see only what you allow."],
		],
		limits: [
			"The data has to be in Enterprised collections. Connecting a dashboard to other tools you use, such as a spreadsheet or another database, is not something we promise today.",
			"There is no drag-and-drop dashboard designer for any kind of data yet. Changes to the layout of custom dashboards go through your agent or the dashboard file.",
			"Revenue figures count what customers paid. They are not profit, and tax or costs are not worked out for you.",
		],
		faq: [
			["Do I need to know how to code?", "No. You describe the dashboard to your AI agent in normal sentences. Someone who can read a file can check the result, but you do not need to."],
			["Where does the data come from?", "From collections on Enterprised: the lists you keep there, such as orders, enquiries or bookings. Importing from other tools is not promised today."],
			["Can I try one first?", "Yes. The demo dashboards are read-only with sample data."],
			["Can my team see it too?", "Yes, through the admin roles and keys that exist today. Detailed staff permissions beyond those are not available yet."],
		],
		related: [["Admin dashboards for each kind of site", "/dashboards"], ["Arrange a store dashboard", "/features/dashboard"], ["Customise your dashboard (guide)", "/docs/getting-started/customise-your-dashboard"], ["Connect your AI agent", "/docs/developers/ai-agents"], ...ALT],
		image: { src: "/dashboards/leads.jpg", alt: "A demo dashboard with enquiries counted by status", caption: "A demo dashboard with sample data: enquiries counted by status.", demoUrl: "https://leads-demo.enterprised.app" },
	},
	{
		slug: "internal-tools",
		name: "Internal tools",
		h1: "Internal tools for your own team, built by describing them",
		metaTitle: "Build an internal tool without code",
		description: "Make a private app for you and your team, such as a tracker or an approvals list, on tables and an admin screen, with an AI agent doing the building.",
		forWho: "Business owners and small teams who run something on spreadsheets and messages, such as stock counts, supplier orders, job cards or approvals, and want a proper private app for it.",
		prompt: "Build me a private tool to track supplier orders. Each order needs a supplier name, items, amount, expected delivery date and a status (placed, shipped, received). I want a page to add new orders, a list I can filter by status, and a highlight on anything late by more than 2 days. Only my team should be able to open it.",
		promptNote: AGENT_NOTE,
		result: [
			["Tables for your records", "Your agent sets up the tables (like sheets with fixed columns) and the records in them, such as one row per supplier order."],
			["An admin-style web app", "A web app on top of those tables: forms to add and edit, lists you can filter and search."],
			["Ready for other software", "Every table can also be read and changed by other software, which is how your agent works with it."],
			["Published for you", "The app is published from Enterprised. You do not set up servers."],
		],
		manage: [
			["Look at and edit records", "Open the admin to read, change or delete rows, and download them."],
			["Give limited access", "Give a teammate an admin role, or give a tool or agent an API key that can do only what you allow."],
			["Releases and rollbacks", "Every change is published as a release. If it breaks, go back to the one before."],
			["Keep going with your agent", "Ask for a new column, a new page or a new filter and it is added to the same app."],
		],
		limits: [
			"Hosting apps and databases for your own projects is in development, so treat internal tools as early access.",
			"Today an internal tool is an admin-style app built on tables or collections, used by you and the people you give an admin role or a key to.",
			"There are no separate staff logins with their own pages and permissions beyond the admin and API-key roles that exist today. If every employee needs their own sign-in and their own view, this is not ready for that yet.",
			"There is no automated move from other tools. Your agent can set up the tables, and you bring the records in.",
			"Building from a sentence works through your own AI agent. There is no built-in prompt box yet.",
		],
		faq: [
			["Is this like a spreadsheet?", "It starts like one: rows and columns. The difference is that it also gets forms, filters, an admin screen and a published web app."],
			["Can my whole staff sign in?", "Not with their own logins and pages yet. Today the people you give an admin role, or a key, can use it."],
			["What if my agent breaks something?", "Each change is a release, and you can roll back to the previous one."],
			["Can I get my data out?", "Yes. You can export your data from the admin."],
		],
		related: [["Web apps", "/use-cases/web-apps"], ["Dashboards", "/use-cases/dashboards"], ["Staff roles and keys (guide)", "/docs/account-and-billing/staff-roles-and-2fa"], ["Export everything (guide)", "/docs/data-and-backups/export-everything"], ["Connect your AI agent", "/docs/developers/ai-agents"], ...ALT],
	},
	{
		slug: "web-apps",
		name: "Web apps",
		h1: "Web apps with a database, built by your AI agent",
		metaTitle: "Build and run a web app without writing code",
		description: "Describe a web app to your AI agent and run it on Enterprised with a database, an admin screen and one-click publishing, rollbacks included.",
		forWho: "Founders and freelancers with an app idea, such as a booking tool, a members area or a small product, who want it live without hiring someone or setting up servers.",
		prompt: "Create a web app where clients of my yoga studio can pick a class, choose a time and book a spot. Each class has a name, a teacher, a time and a maximum number of people. Show 'Full' when a class has no spots left. I should be able to see all bookings in an admin page and download them as a spreadsheet.",
		promptNote: AGENT_NOTE,
		result: [
			["A database with live records", "Tables and records for your app, such as classes and bookings, kept by Enterprised."],
			["The web app itself", "Your agent writes the pages and publishes the app. It runs on top of the tables and records, through a live address the app talks to."],
			["An admin panel", "A place for you to see and edit what the app collected."],
			["Emails", "Emails are part of your plan, counted with requests, AI chat and storage."],
		],
		manage: [
			["Edit records", "Add, change or remove records from the admin."],
			["Publish and roll back", "Each version is a release. Go back to the last good one if something goes wrong."],
			["Hand it to a developer", "Your agent or a developer can work on the project with developer tools."],
			["Plans by use", "Plans are based on use: requests, AI chat, emails and storage. See the pricing page."],
		],
		limits: [
			"Hosting apps and databases for your own projects is in development. Stores, lead sites and blogs are live today. Do not rely on a custom app for your business yet.",
			"The agent that builds the app is yours (Claude, Codex or another). There is no prompt box on Enterprised that builds the app for you yet.",
			"Custom sign-in for your app's own users, beyond the admin and key roles that exist today, is not something we promise yet.",
			"Moving an existing app over is not automated.",
		],
		faq: [
			["Do I need to code?", "No, but your agent writes code for you, and that code is real. Keep it checked by someone you trust if the app matters to your business."],
			["Can I use my own domain?", "Yes, on a paid plan. Free is subdomain only."],
			["What happens if the agent makes a mistake?", "Roll back to the previous release from the admin."],
			["How is it priced?", "By use: requests, AI chat, emails and storage. See the pricing page for the plans."],
			["Can a developer take over later?", "Yes. A backend project can be managed with developer tools as well as by an AI agent."],
		],
		related: [["Internal tools", "/use-cases/internal-tools"], ["Developers: how agents connect", "/developers"], ["Connect your AI agent", "/docs/developers/ai-agents"], ["Plans and limits", "/pricing"], ...ALT],
	},
	{
		slug: "business-websites",
		name: "Business websites",
		h1: "Business website builder that collects enquiries and bookings",
		metaTitle: "Business Website Builder: Enquiries and Bookings",
		description: "A business website builder with an enquiry inbox, a simple pipeline, bookings and follow-up emails. Blogs and docs websites work the same way.",
		forWho: "Service businesses, consultants, agencies and local businesses who need a good-looking site that brings in enquiries, and a place to follow them up.",
		prompt: "Make a website for my interior design studio in Pune. Pages: home, services (full-home design, kitchens, wardrobes), recent projects, about and contact. The contact form should save enquiries to my inbox, and let visitors book a 30-minute call. When someone sends an enquiry, email them a thank-you with our phone number.",
		promptNote: AGENT_NOTE,
		result: [
			["The website", "Pages, a blog if you want one, and a documentation section if you need it. Posts, collections and pages are all managed in the admin."],
			["A lead inbox", "Enquiries from your forms land in an inbox with a simple pipeline (for example new, contacted, won)."],
			["Bookings", "Visitors can book a time with you."],
			["Follow-up emails", "A thank-you or follow-up email goes out after an enquiry or a booking."],
		],
		manage: [
			["Work the inbox", "Move enquiries through the pipeline and see what is waiting."],
			["Edit pages and posts", "Change text, add posts and update pages without a developer."],
			["See a dashboard", "A leads dashboard counts enquiries by status. There is a live demo."],
			["Publish and roll back", "Each change is a release. Go back to an earlier version if needed."],
		],
		limits: [
			"Email campaigns to a list (newsletters) and sending from your own domain are built but not switched on yet.",
			"There is no automated move from WordPress or other website tools. You bring your pages and posts across yourself or ask your agent to.",
			"Building from a sentence works through your own AI agent. There is no built-in prompt box yet.",
		],
		faq: [
			["Where do enquiries go?", "Into your lead inbox in the admin. Follow-up emails can be sent to the person who asked."],
			["Can I write a blog?", "Yes. Posts, collections and pages are part of it."],
			["Can I use my own domain name?", "Yes, on a paid plan. Free is subdomain only."],
			["Can I send newsletters?", "Not yet. Email campaigns are built and will be switched on later."],
		],
		related: [["Lead generation website builder", "/lead-generation-website-builder"], ["Admin dashboards for each kind of site", "/dashboards"], ["Blog and pages", "/features/blog-and-pages"], ["Templates", "/templates"], ["Plans and limits", "/pricing"], ...ALT],
		image: { src: "/dashboards/leads.jpg", alt: "The demo dashboard of a lead website, with enquiries counted by status", caption: "The admin of a demo lead website, with sample data.", demoUrl: "https://leads-demo.enterprised.app" },
		resultTitle: "What you get from the business website builder",
	},
	{
		slug: "online-stores",
		name: "Online stores",
		h1: "Online store builder for India: payments, GST and shipping included",
		metaTitle: "Online Store Builder for India: UPI, COD and GST",
		description: "An online store builder for India: themes, products, orders, GST invoices, UPI, cards and cash on delivery, and Delhivery shipping. Online stores are one use of Enterprised.",
		forWho: "Sellers in India who want an online store builder that handles the basics: Instagram and WhatsApp sellers, small brands and shops that need GST invoices, UPI and cash on delivery.",
		prompt: "Set up my store for handmade candles. Use a clean light theme. Add 12 products with names, descriptions, prices in rupees and 18% GST. Turn on UPI, cards and cash on delivery. Ship with Delhivery. Add a 10% welcome discount code and ask buyers for a review after delivery.",
		promptNote: AGENT_NOTE + " You can also do all of this by hand in the admin.",
		result: [
			["A themed storefront", "Pick a theme, then add products and pages."],
			["Checkout that takes payments", "UPI, cards and cash on delivery."],
			["GST invoices", "Invoices with GST are made for orders."],
			["Shipping", "Shipping with Delhivery."],
			["Ways to sell more", "Discounts, reviews, loyalty points, referrals and promotions, in India-first form."],
		],
		manage: [
			["Orders and products", "Run orders from paid to delivered, and manage products and stock from the admin."],
			["A store dashboard", "Orders, revenue and top products on one screen, arranged your way."],
			["Customers and emails", "See customers and the emails sent to them."],
			["Releases and rollbacks", "Publish changes as releases and roll back a bad one. Each store also has a git address."],
		],
		limits: [
			"Built India-first. If most of your buyers are outside India, check that the payments and couriers you need are supported.",
			"Email campaigns and sending from your own domain are built but not switched on yet.",
			"There is no automated migration from other store platforms in this flow. See the Shopify migration guide for what exists.",
		],
		faq: [
			["Do I pay a share of every sale?", "Plans are based on use, not a percentage of what you sell. See the pricing page for current plans."],
			["Is GST handled?", "Invoices with GST are made for orders. Check your own filing needs with your accountant."],
			["Can I use my own domain?", "Yes, on a paid plan. Free is subdomain only."],
			["Is this only for stores?", "No. A store is one of the things you can run on Enterprised, next to websites, web apps, dashboards and internal tools."],
		],
		related: [["Free online store builder", "/free-online-store-builder"], ["Clothing store website", "/online-store/clothing"], ["Store features", "/features"], ["Templates", "/templates"], ["Compare with other store builders", "/compare"], ["Move from Shopify", "/migrate-from-shopify"], ["Plans and limits", "/pricing"], ...ALT],
		image: { src: "/dashboards/store.jpg", alt: "The demo store dashboard with products, orders, revenue and a setup checklist", caption: "The admin of a demo store, with sample data.", demoUrl: "https://admin-demo.enterprised.app/stores/enterprised-demo" },
		resultTitle: "What you get from the online store builder",
	},
	{
		slug: "b2b-lead-website",
		cost: "leads", themes: ["trade"],
		name: "B2B lead website",
		h1: "B2B lead generation websites: a product catalogue that brings in quote requests",
		metaTitle: "B2B lead generation websites with a quote form",
		description: "B2B lead generation websites for manufacturers, wholesalers and exporters: a product catalogue, a quote request form and an enquiries inbox. No cart or payments.",
		forWho: "Manufacturers, wholesalers, exporters and distributors whose buyers ask for a price before they order: factories, workshops and procurement teams that send a part number and a quantity, not add to a cart. This page is about products and quotes. If you sell services and take bookings, see business websites.",
		whoHeading: "Who B2B lead generation websites are for",
		prompt: "Set up the Trade template for my fastener and bearing business in Pune. Product lines: bolts and nuts, bearings, power tools and safety equipment. The quote form should ask for name, phone, company, what they need and the city. Put my phone number and a WhatsApp button on every page. List the cities we serve.",
		promptNote: AGENT_NOTE + " You can also set up the Trade template by hand in the admin.",
		result: [
			["A catalogue by product line", "The Trade template lists your product lines, such as fasteners, bearings, power tools and safety equipment, each with its own page. Its demo shows four product lines."],
			["A specification checklist", "Next to the form, a short list tells the buyer what to send for an accurate quote: part number or size, material and grade, quantity and delivery place, and any certificates."],
			["A quote request form", "Name, phone, company, what they need, city and a message. The demo form asks for the product line and the city from lists you set."],
			["Click-to-call and a WhatsApp button", "Your phone number can be called with one tap, and a WhatsApp button sits at the bottom right. It opens a chat on your own number."],
			["Why no cart", "A B2B buyer often needs a written quote first: price by quantity, grade, delivery. So this template has no cart, checkout or payments. The buyer asks, you quote, and you agree the order outside the site."],
			["Pages for the places you serve", "The demo has an area page and a list for five Indian cities. The area names and the phone number are your own details. The demo is sample content."],
		],
		manage: [
			["Quote requests in an inbox", "Each form goes to the enquiries inbox in the admin, where you move it through a simple pipeline (for example new, contacted, won)."],
			["Following up", "Phone or WhatsApp the buyer yourself. A follow-up email can also go to the person who asked."],
			["Edit your catalogue", "Change product lines, text, phone number and cities from the admin, or ask your agent."],
			["Your own domain", "Free is a subdomain only. A paid plan lets you connect your own domain."],
			["Count enquiries", "A leads dashboard counts enquiries by status. There is a live demo of it."],
			["Publish and roll back", "Each change is a release. Go back to an earlier version if needed."],
		],
		limits: [
			"The Trade template has no cart, checkout or payments. Nobody can pay on this site, and Enterprised does not hold any money for you. Agree prices, terms and payment with the buyer yourself.",
			"It is a catalogue of product lines with a quote form. It does not have buyer logins, price lists by customer, minimum order rules or invoicing on credit. If you want wholesale ordering online, that is a different kind of site, and it is not what this page offers.",
			"The WhatsApp button opens a chat on your number. Enterprised does not send WhatsApp messages for you.",
			"Email newsletters and sending from your own domain are not switched on yet.",
			"The demo is written for India: Indian cities, a GST invoice answer and a +91 number. Nothing in the template is specific to the UAE, so any UAE details are text you write yourself.",
			"Building from a sentence works through your own AI agent. There is no built-in prompt box yet.",
		],
		faq: [
			["Can buyers pay or order on this website?", "No. The Trade template has no cart, checkout or payments. Buyers send a quote request, and you reply with a written quote."],
			["Where do quote requests go?", "Into the enquiries inbox in your admin. You can move each one from new to contacted to won, and follow up by phone, WhatsApp or email."],
			["Does it work for exporters and for the UAE?", "The template is a quote form, a catalogue and your contact details, so you can write them for any market. The demo shows Indian cities and a GST answer. We have not built anything UAE-specific, such as VAT invoices."],
			["What does it cost?", "The Trade template is free to use. A lead website can start on the Free plan, on a subdomain, at ₹0. Connecting your own domain needs a paid plan. See the pricing page for the current prices, which are before 18% GST."],
			["How is this different from a B2B online store?", "This site collects quote requests. A B2B store takes orders online. This template does not."],
		],
		related: [["Trade template", "/templates/trade"], ["Business websites with bookings", "/use-cases/business-websites"], ["How to build a B2B e-commerce website in India", "/blog/b2b-ecommerce-website-india"], ["Free website builder for a small business", "/blog/free-website-builder-for-small-business"], ["Connect your domain (guide)", "/docs/getting-started/connect-your-domain"], ["Plans and limits", "/pricing"]],
		image: { src: "/themes/trade-home.jpg", alt: "The Trade demo website for an industrial supplier, with a request-a-quote button and product lines", caption: "The Trade demo website, with sample content.", demoUrl: "https://trade.enterprised.app" },
	},
	{
		slug: "consultant-websites",
		cost: "leads", themes: ["practice", "keyforce"],
		name: "Consultant websites",
		h1: "A consultant website that brings in enquiries and bookings",
		metaTitle: "Consultant website with bookings and enquiries",
		description: "A consultant website lists your services and credentials, takes bookings and sends every enquiry to one inbox. Practice and Keyforce templates, free to start.",
		forWho: "Independent consultants, accountants, advisers and small consulting firms who sell their time or fixed-scope projects, and want clients to read what they do, trust them and get in touch, without a cart or online payment.",
		prompt: "Make a consultant website for me, a GST and income tax consultant in Pune. Use the Practice template. Services: GST registration, income tax filing, bookkeeping. Add an About page with my qualifications and years of practice, and a 'Book a consultation' form that saves to my enquiries inbox. Show my phone number at the top.",
		promptNote: AGENT_NOTE + " You can also pick a template and edit the text yourself in the admin.",
		result: [
			["Services pages", "Practice has a page for each service and an enquiry form on the home page. Keyforce has services, pricing plans with a comparison table set in the admin, a blog and an About page with team and company story."],
			["An enquiry inbox", "The form on either template saves to the enquiries inbox in the admin, where you can move each enquiry through a simple pipeline such as new, contacted and won."],
			["A 'Book a consultation' button", "In the Practice demo the button opens an enquiry form and the firm calls back to fix a time. Keyforce has 'Book a call' and 'Book a free audit' buttons. Visitors booking a time is also part of Enterprised business websites."],
			["Click to call", "Practice shows a phone number that opens the dialler on a phone, plus a WhatsApp button that opens a chat from your own number."],
		],
		sections: [
			["Services: what a consultant website should say", "Give each service its own page, in plain words. Practice lists services such as GST registration, income tax filing and bookkeeping. Keyforce can show fixed-scope pricing plans, which you set in the admin. Prices on the template demos are sample text: put your own, in ₹, and say that GST is extra if it is."],
			["Credentials: put your proof where clients look first", "Add your qualifications, registrations, years in practice and client names you have permission to show. Practice has a trust points block on the home page and an About page; Keyforce has an About page with team and company story. These are blank spaces for your facts. Enterprised does not check or certify a credential for you."],
			["Bookings and enquiries: one inbox", "Every form submission lands in the lead inbox. Follow-up emails can go to the person who asked, from Enterprised. Sending from your own email domain and newsletters are not switched on yet."],
			["Example: see both templates live", "Practice (https://practice.enterprised.app) is a sample accounting and tax firm. Keyforce (https://keyforce.enterprised.app) is a sample AI consulting firm. Both are demos with sample names, phone numbers and prices, not real customers."],
		],
		image: { src: "/themes/practice-home.jpg", alt: "Practice template home page: consultation form, services and trust points for a sample accounting firm", caption: "The Practice template, for a sample accounting and tax firm.", demoUrl: "https://practice.enterprised.app" },
		manage: [
			["Work the inbox", "Move enquiries from new to contacted to won, and see what is waiting."],
			["Edit pages and posts", "Change services, About text and blog posts without a developer. Keyforce includes a blog."],
			["Use your own domain", "On a paid plan. Free is subdomain only. Lead websites start free. See the pricing page for paid plans, which are before 18% GST."],
			["Publish and roll back", "Each change is a release. Go back to an earlier version if needed."],
		],
		limits: [
			"No online payment or cart: both templates take enquiries and calls, not fees. You collect fees yourself.",
			"A calendar that shows free slots and confirms a time on its own is not what the demos show. The Practice button opens an enquiry form and you call back.",
			"Newsletters and sending email from your own domain are built but not switched on yet. WhatsApp is a button that opens a chat. Enterprised does not send WhatsApp messages for you.",
			"There is no automated move from WordPress or other website tools.",
			"Professional rules on advertising differ by profession. Check what your own regulator allows you to say.",
		],
		faq: [
			["Which template should a consultant pick?", "Practice if you are an accountant, lawyer or adviser who wants a calm page with a consultation form and phone number. Keyforce if you sell fixed-scope projects or monthly retainers and want pricing plans, a blog and a bolder look."],
			["Can clients book a time?", "Visitors can book a time with you on Enterprised business websites. In the Practice demo the booking button opens an enquiry form and you call back to fix the time."],
			["Where do the enquiries go?", "Into the enquiries inbox in your admin. Follow-up emails can be sent to the person who asked."],
			["Can I take payment for a consultation on the site?", "Not with these templates. They have no cart, checkout or payments. Online payments exist for Enterprised stores, not for these two templates."],
			["Do I need to code?", "No. Pick a template and edit the text in the admin, or describe changes to your own AI agent."],
		],
		related: [["Practice template", "/templates/practice"], ["Keyforce template", "/templates/keyforce"], ["Business websites with enquiries and bookings", "/use-cases/business-websites"], ["Free website builder for small business (article)", "/blog/free-website-builder-for-small-business"], ["Choose and edit a theme (guide)", "/docs/getting-started/choose-and-edit-a-theme"], ["Connect your own domain (guide)", "/docs/getting-started/connect-your-domain"], ["Blog and pages", "/features/blog-and-pages"], ["Plans and limits", "/pricing"]],
	},
	{
		slug: "local-service-websites",
		cost: "leads", themes: ["fixit"],
		name: "Local service websites",
		h1: "A local business website that gets you calls and quote requests",
		metaTitle: "Local business website: click to call, quotes",
		description: "A local business website shows your services and areas, lets people call with one tap and sends quote requests to one inbox. Fixit template, free to start.",
		forWho: "Repair shops, home-service providers and other local businesses that win work through phone calls and quote requests in the area they serve, not through online payment.",
		prompt: "Make a local business website for my laptop repair shop in Pune, using the Fixit template. Services: laptop repair, desktop repair, data recovery. Areas: Kothrud, Baner and Wakad. Show my phone number at the top so people can tap to call, and save the quote form to my enquiries inbox.",
		promptNote: AGENT_NOTE + " You can also pick the template and edit the text yourself in the admin.",
		result: [
			["Service pages and area pages", "Fixit has a page for each service and each place you list. Its demo has four services and five cities, such as Fixit Computer Repair in Pune."],
			["Click to call", "The phone number is a link that opens the dialler on a phone. A WhatsApp button, bottom right, opens a chat from your own number."],
			["A quote form that saves", "The form asks for name, phone, the service and the place, and saves to the enquiries inbox in the admin."],
			["Your business details on every page", "The footer carries your name, phone, email and address, and the pages carry LocalBusiness structured data, so search engines can read the same details a visitor sees."],
		],
		sections: [
			["Services and area: what a local business website needs", "List your services and the places you serve once, and Fixit makes a page for each. Add only the areas you really cover. Keep it to one site: Enterprised does not need a separate website for each city."],
			["Click to call: a phone number that dials", "Most local customers want to speak to someone. On a phone, tapping the number starts the call, and the 'Get a free quote' button takes them to the form. The Fixit demo shows both at the top of every page."],
			["Enquiries: every quote request in one place", "Each quote request saves to the lead inbox in the admin. Move it from new to contacted to won, so no request is lost in a chat thread."],
			["Google Business Profile: keep the details the same", "Enterprised does not connect to, read or change your Google Business Profile. What Fixit gives you is a site with the same name, phone number and address in the footer and in its LocalBusiness data. Use identical details in both places. The demo does not show an embedded map or opening hours."],
		],
		image: { src: "/themes/fixit-home.jpg?v=20261209", alt: "Fixit template home page: quote form and repair services for a sample computer repair business", caption: "The Fixit template, for a sample computer repair business.", demoUrl: "https://fixit.enterprised.app" },
		manage: [
			["Work the inbox", "See each quote request, move it from new to contacted to won."],
			["Edit pages and posts", "Change text and update pages without a developer."],
			["Use your own domain", "On a paid plan. Free is subdomain only. Lead websites start free. See the pricing page for paid plans, which are before 18% GST."],
			["Publish and roll back", "Each change is a release. Go back to an earlier version if needed."],
		],
		limits: [
			"No cart, checkout or online payment: Fixit takes calls and quote requests. You collect payment yourself.",
			"No link to your Google Business Profile: no posting, reviews or listing edits from Enterprised, and no map or opening hours block in the demo.",
			"WhatsApp is a button that opens a chat. Enterprised does not send WhatsApp messages for you.",
			"Newsletters and sending email from your own domain are built but not switched on yet.",
			"The demo name, phone number and address are samples. Replace them with your own before you go live.",
		],
		faq: [
			["Do I need a separate website for each city?", "No. One site holds all your services and the areas you serve. Fixit makes a page for each service and place you list."],
			["Can customers call me from the site?", "Yes. The phone number is a tap-to-call link on a phone, on every page."],
			["Does it manage my Google Business Profile?", "No. Enterprised does not connect to Google Business Profile. Keep your name, phone and address the same on the site and on your profile."],
			["Can I take online payments?", "Not with Fixit. It has no cart, checkout or payments. If you also sell products, see online stores."],
			["Can I use my own domain?", "Yes, on a paid plan. Free is subdomain only."],
		],
		related: [["Fixit template", "/templates/fixit"], ["Business websites with enquiries and bookings", "/use-cases/business-websites"], ["Free website builder for small business (article)", "/blog/free-website-builder-for-small-business"], ["Choose and edit a theme (guide)", "/docs/getting-started/choose-and-edit-a-theme"], ["Connect your own domain (guide)", "/docs/getting-started/connect-your-domain"], ["Plans and limits", "/pricing"]],
	},
	{
		slug: "app-landing-pages",
		cost: "leads", themes: ["anvil", "nudge"],
		name: "App landing pages",
		resultTitle: "What you get on your app landing page",
		h1: "An app landing page: a website for your app, with the pages app stores ask for",
		metaTitle: "App landing page with privacy policy and support page",
		description: "An app landing page for your Android or iOS app: a ready template, a privacy policy page, a support page and a form for launch interest.",
		forWho: "People making a mobile app who need a website for it: a page to explain the app, a privacy policy and a support page to give Apple and Google, and a form to hear from people before and after launch. This is a website for your app. It is not a backend inside your app.",
		prompt: "Make a website for my budgeting app. Start from the Nudge template. Headline: 'Know where your money went.' Add a page for each of three features: bill reminders, monthly summary and shared budgets. Reword the form to 'Join the launch list', asking for name and email. Add a Privacy page and a Support page with my email address. Add an FAQ.",
		promptNote: AGENT_NOTE + " You can also edit the pages by hand in the admin.",
		result: [
			["A template to start from", "Anvil (dark) or Nudge (light). Both have a headline with a form, trust points, a page for each feature and an FAQ. They were made for software products that book demos, so you change the words to fit your app. The demo sites use sample text."],
			["A privacy policy page", "The templates come with a Privacy page at its own web address, with a short sample line about the form. Replace it with a policy for your app. Apple and Google both ask for a link to one (see below)."],
			["A support page", "Pages are managed in the admin, so you can add a Support page with your email address and answers to common questions. The templates show a contact email in the footer, which you replace with yours."],
			["A form for launch interest", "Whatever visitors send in the form lands in your enquiries inbox. Use it for people who want to hear when the app is out, or who need help. There is no separate waitlist tool."],
			["Updates", "A blog is part of the Growth and Scale plans, if you want to post release notes. See pricing."],
			["Apple: a privacy policy link", "Apple's App Review Guidelines (5.1.1) say all apps must link to their privacy policy in the App Store Connect metadata and inside the app. Checked 26 December 2026."],
			["Apple: a Support URL", "Apple's guidelines (1.5) ask that your app and its Support URL include an easy way to contact you. Checked 26 December 2026."],
			["Google Play: a privacy policy link", "Google asks for a link to a privacy policy on your store listing and inside your app. The page must be public, on https, not a PDF and not behind a login. Checked 26 December 2026."],
		],
		manage: [
			["Edit pages and posts", "Change text, add pages and update the policy without a developer, in the admin or through your agent."],
			["See who wrote in", "Enquiries from your form arrive in the inbox with a simple pipeline."],
			["Use your own domain", "Paid plans can connect a domain of your own. The Free plan uses a subdomain. See pricing."],
			["Publish and roll back", "Each change is a release. Go back to an earlier version if an edit goes wrong."],
		],
		limits: [
			"The templates have no App Store or Google Play buttons, and no screenshot gallery built in. Anvil and Nudge are made for software products that book demos, so you add or change these yourself.",
			"This is a website for your app, not a backend. Enterprised does not give your app user sign-in, push notifications, an iOS or Android SDK or offline sync.",
			"There is no waitlist tool and no launch email to everyone on your list. Email campaigns are built but not switched on yet.",
			"The sample Privacy page only mentions the form. Write a policy that covers what your app collects, and have someone qualified check it. Apple and Google can review it. This page is not legal advice.",
			"Apple's and Google's rules change. Read their pages before you submit: Apple's App Review Guidelines and Google's \"Prepare your app for review\" (linked below).",
			"Building from a sentence works through your own AI agent. There is no built-in prompt box yet.",
		],
		faq: [
			["Do I need an app landing page to publish on the App Store or Google Play?", "Not a landing page as such, but both stores ask for a privacy policy link, and Apple asks for a Support URL. A small website with a Privacy page and a Support page covers those links."],
			["Which template should I choose?", "Nudge is light and Anvil is dark. Both are made for software products and have the same parts. Open the two live demos and pick the look you prefer."],
			["Can I put my app's users and data on Enterprised?", "Not as a mobile backend. This page is about the website for your app. There is no user sign-in, push notifications, SDK or offline sync for your app."],
			["What does it cost?", "Free is ₹0 on an Enterprised subdomain. Connecting a domain of your own needs a paid plan. See the pricing page for current prices, which are before 18% GST."],
			["Can visitors join a waitlist?", "They can send their details in the form, and you see them in your inbox. There is no separate waitlist tool, and no email to the whole list yet."],
		],
		related: [["Business websites", "/use-cases/business-websites"], ["Web apps", "/use-cases/web-apps"], ["Anvil template", "/templates/anvil"], ["Nudge template", "/templates/nudge"], ["Blog and pages", "/features/blog-and-pages"], ["Free website builder for small business", "/blog/free-website-builder-for-small-business"], ["Meta titles and descriptions", "/blog/how-to-write-product-titles-and-meta-descriptions"], ["Plans and limits", "/pricing"], ["Apple App Review Guidelines (checked 26 December 2026)", "https://developer.apple.com/app-store/review/guidelines/"], ["Google Play: Prepare your app for review (checked 26 December 2026)", "https://support.google.com/googleplay/android-developer/answer/9859455"]],
		image: { src: "/themes/anvil-home.jpg", alt: "The Anvil template: a dark home page with a headline and a demo form", caption: "The Anvil template with sample text. Nudge is the light version.", demoUrl: "https://anvil.enterprised.app" },
	},
	{
		slug: "documentation-sites",
		themes: ["manual"],
		name: "Documentation sites",
		resultTitle: "What the Manual template gives your documentation site",
		h1: "Documentation website builder for help pages and guides",
		metaTitle: "Documentation website builder: sidebar and search",
		description: "A documentation website builder with a sidebar, search and a table of contents. Start from the free Manual template and publish guides in minutes.",
		whoHeading: "Who a documentation website builder is for",
		forWho: "A documentation website builder is for people who publish guides: a product's help pages, developer docs, an open source project's manual or a team handbook. Enterprised has a free documentation template, Manual, with a sidebar, search and a table of contents. This is for writing and publishing pages. It is not for selling.",
		prompt: "Set up my documentation site using the Manual template. Name it 'Acme Help'. Make three chapters: Get started, Guides and Reference. Move 'Install' and 'First steps' into Get started. Replace the sample articles with mine, and put the pages in that order.",
		promptNote: AGENT_NOTE + " You can also write and edit every page in the admin's editor.",
		result: [
			["A sidebar with chapters", "Pages are grouped into chapters in the sidebar. A page's first tag decides its chapter."],
			["Search on every page", "A search box (⌘ K on a keyboard) is in the header. Manual builds its search from your pages, so a new page can be found after you publish it."],
			["A table of contents", "Each page shows an outline of its headings, with links to each section. Previous and next links lead the reader on."],
			["Light and dark modes", "The template is built on Fumadocs and has both. It works on a phone as well as a laptop."],
		],
		sections: [
			["Structure: chapters, order and addresses", "Each guide has its own address, /docs/ followed by its slug. You choose the chapters through the tags and set the page order in one setting, docs.nav. Pages you do not list still show in their chapter, sorted by title."],
			["Search: readers find a page by a word in it", "The Manual demo has a search box in the header, and it finds pages by what they contain. We checked this on the demo on 26 December 2026. Your own pages are searchable after you publish them."],
			["Own domain: put the docs on your address", "Every site gets an Enterprised subdomain. A paid plan can connect a domain of your own, such as docs.yourproduct.com: Starter 1 domain, Growth up to 3, Scale up to 10. Docs sites have no orders, so see the pricing page for what a plan costs."],
		],
		image: { src: "/themes/manual-page.jpg?v=20261209", alt: "Manual documentation page with sidebar, code example and table of contents", caption: "The Manual template: sidebar, a code example and a table of contents.", demoUrl: "https://manual.enterprised.app" },
		manage: [
			["Write and edit pages", "Use the admin's editor, or ask your own AI agent to draft and edit pages."],
			["Reorder chapters", "Change the order of chapters and pages in one setting."],
			["Publish and roll back", "Each change is a release. Go back to an earlier version if an edit goes wrong."],
			["Change the template", "Every component and page is in the template, so Claude or Codex can change anything."],
		],
		limits: [
			"Manual has no cart, checkout or payments. It is for documentation, not selling.",
			"The demo has no Markdown or llms.txt address for AI tools. We do not claim your Manual site offers one.",
			"Search works from the pages on your own site. It does not search other sites or a separate help desk.",
			"The demo articles are sample text about Manual itself. Replace them with your own before you go live.",
			"Building from a sentence works through your own AI agent. There is no built-in prompt box yet.",
		],
		faq: [
			["Is the Manual template free?", "Yes. Manual is a free template and the Free plan starts at ₹0 on an Enterprised subdomain. A domain of your own needs a paid plan, before 18% GST."],
			["Does the documentation site have search?", "Yes. Manual has a search box in the header that finds pages by what they contain. Check it on the live demo first."],
			["Can I use my own domain for my docs?", "Yes, on a paid plan. Free is subdomain only."],
			["Do I need to code?", "No. Write pages in the admin's editor, or describe changes to your own AI agent."],
			["How is this different from docs.enterprised.app?", "Our own docs site is built separately. Manual is the template you get, and its features are the ones listed on this page."],
		],
		related: [["Manual template", "/templates/manual"], ["All documentation templates", "/docs-website/templates"], ["Business websites", "/use-cases/business-websites"], ["Blog and pages", "/features/blog-and-pages"], ["Choose and edit a theme (guide)", "/docs/getting-started/choose-and-edit-a-theme"], ["Connect your own domain (guide)", "/docs/getting-started/connect-your-domain"], ["Enterprised docs", "https://docs.enterprised.app/docs"], ["Plans and limits", "/pricing"]],
	},
];

export const useCaseBySlug = (slug: string) => useCases.find((u) => u.slug === slug);
