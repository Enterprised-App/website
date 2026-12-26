// Fill these before launch. Every [BRACKET] in copy reads from here.
export const site = {
	name: "Enterprised",
	domain: "enterprised.app",
	signupUrl: "https://app.enterprised.app/signup",
	loginUrl: "https://app.enterprised.app/login",
	demoUrl: "https://admin-demo.enterprised.app", // read-only demo admin
	discordUrl: "https://discord.gg/DUxdcCmG73",
	docsRepoUrl: "https://github.com/example/docs", // [DOCS_REPO_URL]
	legalName: "Gray Cup Enterprises Private Limited",
	gstin: "07AAMCG4985H1Z2",
	address: "4th Floor, 13/29 E-Block, Harsha Bhawan, Middle Circle, Connaught Place, New Delhi, Delhi 110001",
	// The same address, split for structured data. Keep the two in step.
	addressLd: { "@type": "PostalAddress", streetAddress: "4th Floor, 13/29 E-Block, Harsha Bhawan, Middle Circle, Connaught Place", addressLocality: "New Delhi", addressRegion: "Delhi", postalCode: "110001", addressCountry: "IN" },
	supportEmail: "arjun@enterprised.app",
	// Profiles confirmed to be ours. Add the X, LinkedIn and Instagram pages here once the exact addresses are known.
	sameAs: ["https://github.com/Enterprised-App", "https://discord.gg/DUxdcCmG73"],
	alternateName: ["Enterprised App", "Enterprised website builder"],
};

export const nav = [
	{ label: "Features", href: "/features" },
	{ label: "Use cases", href: "/use-cases" },
	{ label: "Alternatives", href: "/alternatives" },
	{ label: "Integrations", href: "/integrations" },
	{ label: "Templates", href: "/templates" },
	{ label: "Dashboards", href: "/dashboards" },
	{ label: "Pricing", href: "/pricing" },
	{ label: "Docs", href: "https://docs.enterprised.app/docs" },
];

export const footerCols = [
	{ title: "Product", links: [["Features", "/features"], ["SEO", "/features/seo"], ["Google Shopping feed", "/features/google-shopping-feed"], ["Pricing", "/pricing"], ["Templates", "/templates"], ["Compare", "/compare"], ["Alternatives", "/alternatives"], ["Supabase alternative", "/alternatives/supabase"], ["Convex alternative", "/alternatives/convex"], ["Cloudflare alternative", "/alternatives/cloudflare"], ["WordPress alternative", "/alternatives/wordpress"], ["Use cases", "/use-cases"], ["Integrations", "/integrations"], ["Developers", "/developers"], ["MCP server", "https://docs.enterprised.app/docs/developers/mcp-server"], ["Docs", "https://docs.enterprised.app/docs"]] },
	{ title: "Switch", links: [["How to migrate", "/migrate"], ["Migrate from Shopify", "/migrate-from-shopify"], ["Discord community", site.discordUrl]] },
	{ title: "Company", links: [["About", "/about"], ["Affiliate program", "/affiliates"], ["Blog", "/blog"], ["Glossary", "/learn"], ["Contact", "/contact"]] },
	{ title: "Legal", links: [["Terms", "/legal/terms"], ["Privacy", "/legal/privacy"], ["Refunds", "/legal/refunds"]] },
] as const;

/**
 * The launch switch for Enterprised's backend (database, functions, sign-in for your app's users). While false, every
 * backend and auth comparison labels our side "in development" and recommends the other product for anything you ship
 * today. Flip it to true only when the backend is live for customers; the copy that reads it changes everywhere.
 */
export const BACKEND_LIVE = false;
export const backendStatus = () => (BACKEND_LIVE ? "Live" : "In development");
