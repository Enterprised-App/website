// /alternatives/:slug: Enterprised against Supabase, Convex, Cloudflare and WordPress, for people who don't write code.
// Competitor facts were read from their official pages on ALTERNATIVES_CHECKED_ON. Anything unconfirmed is phrased neutrally ("check their pricing page").
// Facts about Enterprised come only from the owner's truth table: live = admin panel, dashboards, CMS, deploys and rollback, a git address per store,
// agent control (MCP / API), usage-based pricing, backend projects managed by an agent or developer tools. Partial = emails (campaigns and custom sender domains not on yet),
// building by describing works through the user's own AI agent (no built-in prompt box). Not available = custom domains, automatic migration tools, hosting arbitrary server code.
// [CONFIRM] Do not add prices or limits for Enterprised here; they live in app/config/plans.ts and /pricing.
export const ALTERNATIVES_CHECKED_ON = "25 December 2026";

export type AltRow = "setup" | "coding" | "database" | "admin" | "dashboards" | "emails" | "hosting" | "agents" | "pricing";
export const altRowLabels: Record<AltRow, string> = {
	setup: "Setup", coding: "Coding needed", database: "Database and backend", admin: "Admin panel", dashboards: "Dashboards",
	emails: "Emails", hosting: "Hosting", agents: "AI agent support", pricing: "Pricing",
};

export type Alt = {
	slug: "supabase" | "convex" | "cloudflare" | "wordpress";
	name: string;
	kind: string;                       // one line for the hub
	title: string; description: string; // meta
	h1: string;
	answer: string;                     // 2-3 sentences: who should pick which
	rows: Record<AltRow, [string, string]>; // [Enterprised, them]
	better: string[];                   // when they are the better choice
	moving: string[];                   // what moving over involves
	notSupported: string[];             // what is NOT supported
	faq: { q: string; a: string }[];
	links: { docs: string; pricing: string };
};

const NO_TOOL = "There is no automatic migration tool. Moving is done by hand, or by asking your AI agent to recreate things for you.";

export const alternatives: Alt[] = [
	{
		slug: "supabase", name: "Supabase", kind: "A database and sign-in service that developers build apps on.",
		title: "Supabase alternative for people who don't code | Enterprised",
		description: "Enterprised vs Supabase: Supabase gives developers a database and building blocks. Enterprised gives non-developers the finished app, admin panel and database in one place. Honest comparison.",
		h1: "A Supabase alternative for people who don't write code",
		answer: "Choose Enterprised if you want a working website, app or dashboard with its database, admin panel and emails already included, and you'd rather describe it to an AI agent than hire a developer. Choose Supabase if you or your developers want to build your own app on a standard Postgres database and need full control over it.",
		rows: {
			setup: ["Open an account, then describe what you want to Claude, Codex or another AI agent, or use the built-in admin.", "Create a project, then design tables and connect your own app to it."],
			coding: ["No. Your AI agent or the admin does the building.", "Yes. It is a toolkit for developers; you write or generate the app that uses it."],
			database: ["In development. Backend projects have tables, records and a live connection point. Today an AI agent or developer tools manage them, not a point-and-click screen.", "A Postgres database with sign-in, file storage, live updates and server functions."],
			admin: ["Included: about 80 pages for the things you run.", "A dashboard with a table editor and SQL editor for the data. It is not a finished admin panel for your customers or staff."],
			dashboards: ["Included, with templates and a live demo.", "You build your own, or connect another tool."],
			emails: ["Order, enquiry and sign-in emails work. Email campaigns and your own sender address are built but not switched on yet (coming soon).", "Check their docs for which emails are included. Marketing emails usually need a separate email service."],
			hosting: ["Your site runs on Cloudflare's network. You don't manage servers.", "Hosts your database, sign-in, files and functions. Your website or app is hosted somewhere else."],
			agents: ["Every feature can be used by Claude, Codex and other agents.", "Has an official server that lets AI tools work with your project."],
			pricing: ["Usage-based, with Free, Starter, Growth and Scale plans. See our pricing page.", "A free plan, then paid plans from $25 a month (Pro). Free projects pause after a week of no activity. Check their pricing page."],
		},
		better: [
			"You have a developer and want a standard Postgres database you fully control.",
			"You are building a custom app with its own sign-in, and need your own database design.",
			"You want to run the whole stack yourself (Supabase is open source and can be self-hosted).",
			"You already use Supabase and your app depends on it.",
		],
		moving: [
			"Enterprised does not read a Supabase project. You decide what you want to keep, such as tables of records, and recreate it here.",
			"Your AI agent can help: export your data from Supabase as files, then ask the agent to load it into an Enterprised backend project.",
			"Sign-in, file storage and server functions you wrote in Supabase would need to be rebuilt; we don't copy them.",
		],
		notSupported: [NO_TOOL, "Postgres itself: Enterprised's database is not a Postgres you connect to directly.", "Supabase row-level rules and server functions do not carry over."],
		faq: [
			{ q: "Is Enterprised a Supabase replacement?", a: "For some people. If you only wanted a database so you could build a simple app or site without a developer, Enterprised gives you that and the finished app around it. If your app needs Postgres or code you control, stay with Supabase." },
			{ q: "Do I need to know SQL?", a: "No. SQL is the language developers use to ask a database for information. With Enterprised you describe what you want to your AI agent or use the admin." },
			{ q: "Can I move my Supabase data over?", a: "Yes, by hand. Export your tables from Supabase as files and ask your AI agent to load them into an Enterprised backend project. There is no one-click migration tool." },
			{ q: "Does Enterprised have sign-in for my own app's users?", a: "Not as a ready-made feature for your own customers' logins. If you need that, Supabase is the better choice today." },
			{ q: "Which is cheaper?", a: "They charge in different ways. Supabase charges per project with a free plan; Enterprised charges by usage such as requests, emails and storage. Compare the two pricing pages with your own numbers." },
		],
		links: { docs: "https://supabase.com/docs", pricing: "https://supabase.com/pricing" },
	},
	{
		slug: "convex", name: "Convex", kind: "A live-updating database where developers write server code in TypeScript.",
		title: "Convex alternative for non-developers | Enterprised",
		description: "Enterprised vs Convex: Convex is a live database for developers who write TypeScript. Enterprised gives non-developers the finished app, admin panel and database without code. Honest comparison.",
		h1: "A Convex alternative if you don't want to write TypeScript",
		answer: "Choose Enterprised if you want a finished website, app or dashboard that already has its database and admin panel, built by describing it to an AI agent. Choose Convex if you or your team are developers who want to write your own server code, with data that updates live on screen as it changes.",
		rows: {
			setup: ["Open an account, then describe what you want to your AI agent, or use the built-in admin.", "Create a project and write your app and its server functions in code, usually with a coding agent."],
			coding: ["No.", "Yes. Database queries are written as TypeScript code."],
			database: ["In development. Backend projects have tables, records and a live connection point, managed today by an AI agent or developer tools.", "A database that updates your screen automatically when data changes, plus a place for your server functions."],
			admin: ["Included: about 80 pages for the things you run.", "A dashboard to view data and function logs. It is for developers, not a finished admin panel for your team."],
			dashboards: ["Included, with templates and a live demo.", "You build your own. Convex's dashboard is for monitoring your project."],
			emails: ["Order, enquiry and sign-in emails work. Campaigns and custom sender addresses are coming soon.", "Not included as a ready feature. Your code calls an email service."],
			hosting: ["Your site runs on Cloudflare's network.", "Hosts your database and server functions. Your website or app is usually hosted elsewhere."],
			agents: ["Every feature can be used by Claude, Codex and other agents.", "Its documentation has guides for working with Claude Code, Codex and other coding agents."],
			pricing: ["Usage-based, with Free, Starter, Growth and Scale plans. See our pricing page.", "A free plan with pay-as-you-go beyond it, then $25 per developer per month (Professional). Check their pricing page."],
		},
		better: [
			"Your team writes TypeScript and wants server code and database queries in one place.",
			"Your app needs screens that update instantly for many people at once, such as chat or shared boards.",
			"You need to run your own server functions that call other services.",
			"You want the open-source version of the database.",
		],
		moving: [
			"There is nothing to import automatically. You choose which tables of records you want, and recreate them in Enterprised.",
			"Ask your AI agent to read your exported data and load it into an Enterprised backend project.",
			"Server functions you wrote in TypeScript do not move across. Enterprised does not host server code written by non-developers.",
		],
		notSupported: [NO_TOOL, "Running your own TypeScript server functions on Enterprised.", "Convex client libraries: apps built for Convex will not run against Enterprised without changes."],
		faq: [
			{ q: "What is Convex, in plain words?", a: "A database made for developers, where your screen updates by itself when the data changes. You use it by writing code." },
			{ q: "Is Enterprised a Convex alternative?", a: "For people who don't write code, yes: you get a database, admin panel and finished app without writing server functions. For developers who want that code, Convex is the better fit." },
			{ q: "Can I move my Convex data to Enterprised?", a: "By hand only. Export your data and ask your AI agent to load it into a backend project. There is no migration tool." },
			{ q: "Will my screens update live like they do on Convex?", a: "Enterprised's backend projects have a live connection point, but we don't promise the same instant-update behaviour. If that is central to your app, test it or use Convex." },
			{ q: "Do I pay per developer?", a: "Convex's Professional plan is priced per developer. Enterprised is not priced per developer; it is based on usage. See each pricing page." },
		],
		links: { docs: "https://docs.convex.dev", pricing: "https://www.convex.dev/pricing" },
	},
	{
		slug: "cloudflare", name: "Cloudflare", kind: "Internet infrastructure for developers: hosting code, storing files, DNS and protection.",
		title: "Cloudflare alternative without managing servers | Enterprised",
		description: "Enterprised vs Cloudflare Workers: Cloudflare is infrastructure for developers. Enterprised handles deployment so you don't manage it, and itself runs on Cloudflare. Honest comparison.",
		h1: "Enterprised and Cloudflare: infrastructure or the finished site?",
		answer: "Choose Enterprised if you want a website or app that is already deployed, with an admin panel, database and emails, and you don't want to manage infrastructure. Choose Cloudflare if you are a developer who wants to run your own code and assemble your own setup. Enterprised is not a replacement for Cloudflare: it runs on Cloudflare's network.",
		rows: {
			setup: ["Open an account and describe what you want, or use the admin. Publishing is included.", "Sign up, then write code and deploy it with their command-line tool or dashboard."],
			coding: ["No.", "Yes, to build anything on Workers. Their docs list JavaScript and other languages."],
			database: ["In development. Backend projects have tables and records, managed today by an AI agent or developer tools.", "Separate products you choose and connect: for example key-value storage and object storage (R2)."],
			admin: ["Included: about 80 pages for the things you run.", "A dashboard for managing your Cloudflare account and resources. It is not an admin panel for your business."],
			dashboards: ["Included, with templates and a live demo.", "Not a business-dashboard product. You build your own."],
			emails: ["Order, enquiry and sign-in emails work. Campaigns and custom sender addresses are coming soon.", "Email products exist; you set them up yourself."],
			hosting: ["Included. Your site runs on Cloudflare's network.", "Yes: you deploy code to their global network, including static files."],
			agents: ["Every feature can be used by Claude, Codex and other agents.", "Check their docs for the current agent tools."],
			pricing: ["Usage-based, with Free, Starter, Growth and Scale plans. See our pricing page.", "Workers has a free plan (100,000 requests a day) and a paid plan from $5 a month, with usage charges. Check their pricing page."],
		},
		better: [
			"You are a developer who wants to run your own code, with full control.",
			"You need Cloudflare's DNS, CDN, firewall or DDoS protection for a site hosted somewhere else. Enterprised does not replace these.",
			"You want to choose and combine individual storage, database and compute products.",
			"You need to host something Enterprised doesn't do, such as your own server code.",
		],
		moving: [
			"If your site is a simple content or business site, ask your AI agent to recreate the pages and content in Enterprised, then publish.",
			"If your Cloudflare setup is running custom code, that code does not move across. Keep it on Cloudflare.",
			"You can keep using Cloudflare for DNS and protection alongside Enterprised.",
		],
		notSupported: [NO_TOOL, "Custom domains need a paid plan (Starter 1, Growth up to 3, Scale up to 10). The Free plan is subdomain only.", "Hosting your own server code. Enterprised does not run arbitrary code written by non-developers.", "Enterprised does not replace Cloudflare's CDN, DNS or DDoS protection."],
		faq: [
			{ q: "Does Enterprised run on Cloudflare?", a: "Yes. Your Enterprised site runs on Cloudflare's network. You get that without setting anything up." },
			{ q: "Can Enterprised replace my Cloudflare account?", a: "No. Cloudflare also provides DNS, caching and protection against attacks, which Enterprised does not replace. Enterprised replaces the work of building and deploying a site or app on top of infrastructure." },
			{ q: "What does Cloudflare Workers do?", a: "It runs code written by developers on Cloudflare's network, close to your visitors." },
			{ q: "Do I still need a developer if I use Cloudflare?", a: "To build on Cloudflare's developer products, usually yes. With Enterprised you describe what you want to an AI agent or use the admin." },
			{ q: "Can I use my own domain?", a: "Yes, on a paid plan. Add your domain under Domains, add the DNS records it shows, and your site answers on it once it is active. Free is subdomain only." },
		],
		links: { docs: "https://developers.cloudflare.com", pricing: "https://www.cloudflare.com/plans/developer-platform/" },
	},
	{
		slug: "wordpress", name: "WordPress", kind: "The most widely used website and blog software, free to download and run yourself or buy as a hosted service.",
		title: "WordPress alternative with hosting, admin and database included | Enterprised",
		description: "Enterprised vs WordPress: WordPress is strong for content but often needs plugins, hosting and upkeep. Enterprised puts content, hosting, admin and database in one place. Honest comparison.",
		h1: "A WordPress alternative with fewer parts to look after",
		answer: "Choose Enterprised if you want a site or app where hosting, admin panel, database and emails come in one place, so you don't piece together plugins and maintenance. Choose WordPress if content is your main job, you want its huge range of themes and plugins, or you already have a WordPress site that works.",
		rows: {
			setup: ["Open an account and describe what you want to your AI agent, or use the admin. Publishing is included.", "WordPress.com: sign up and pick a plan. WordPress.org software: find a host, install it, then add themes and plugins."],
			coding: ["No.", "Not for basic pages and posts. Custom features often mean plugins or a developer."],
			database: ["Included. Collections, pages and posts for content; backend projects for other records.", "Part of WordPress. On self-hosted WordPress your host usually sets it up."],
			admin: ["Included: about 80 pages for the things you run, plus a CMS for collections, pages and posts.", "A familiar dashboard for pages, posts and settings."],
			dashboards: ["Included, with templates and a live demo.", "Through plugins."],
			emails: ["Order, enquiry and sign-in emails work. Campaigns and custom sender addresses are coming soon.", "Check their site for what is included. Email campaigns usually need a plugin or a separate service."],
			hosting: ["Included. Your site runs on Cloudflare's network.", "WordPress.com plans include hosting. WordPress.org is free software that needs a web host you choose."],
			agents: ["Every feature can be used by Claude, Codex and other agents.", "WordPress.com says its guided builder can create a site by chatting with AI. Check their site for details of other agent tools."],
			pricing: ["Usage-based, with Free, Starter, Growth and Scale plans. See our pricing page.", "WordPress.com has a free plan and paid plans billed monthly or yearly. WordPress.org software is free, but hosting and extras cost money. Check their pricing page."],
		},
		better: [
			"Content is your business: a blog, a magazine or a large publication.",
			"You want the very large range of themes and plugins. WordPress.com's pricing page lists over 60,000 plugins on paid plans.",
			"You already have a WordPress site, your readers and your search rankings, and it works.",
			"You want to own and move the software between hosts (WordPress.org).",
		],
		moving: [
			"There is no automatic importer from WordPress to Enterprised. You bring pages and posts over by hand, or ask your AI agent to recreate them from your content.",
			"Check the links to your old pages. If addresses change, visitors and search engines need redirects, and you should check each one.",
			"Plugins and themes don't carry across. Features they gave you need to be rebuilt or left out.",
		],
		notSupported: [NO_TOOL, "WordPress plugins and themes.", "Custom domains need a paid plan, and a bare domain (example.com) needs a registrar that supports CNAME flattening or ALIAS."],
		faq: [
			{ q: "What is the difference between WordPress.com and WordPress.org?", a: "WordPress.org is free software you put on a web host you pay for. WordPress.com is a hosted service with plans." },
			{ q: "Do I need plugins with Enterprised?", a: "No. Admin panel, content tools, dashboards and emails are built in. What isn't built in yet, like email campaigns, is marked coming soon." },
			{ q: "Can I move my WordPress blog to Enterprised?", a: "By hand. There is no importer. Your AI agent can help recreate posts and pages, and you should set up redirects for old addresses." },
			{ q: "Will my search rankings survive a move?", a: "No one can promise that. Keep your page addresses the same where you can, redirect the rest, and check your pages after the move." },
			{ q: "Is Enterprised better for a blog?", a: "It has a CMS with collections, pages and posts. If your site is mostly writing and you want WordPress's wide range of plugins and themes, WordPress is the safer choice." },
		],
		links: { docs: "https://wordpress.org/documentation/", pricing: "https://wordpress.com/pricing/" },
	},
];

export const altBySlug = (slug?: string) => alternatives.find((a) => a.slug === slug);
export const altPath = (slug: string) => `/alternatives/${slug}`;
