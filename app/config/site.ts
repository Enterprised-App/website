// Fill these before launch. Every [BRACKET] in copy reads from here.
export const site = {
	name: "Enterprised",
	domain: "enterprised.app",
	signupUrl: "https://app.enterprised.app/signup",
	loginUrl: "https://app.enterprised.app/login",
	demoUrl: "https://admin-demo.enterprised.app", // read-only demo admin
	bookingUrl: "https://example.com/book", // [BOOKING_URL]
	discordUrl: "https://discord.gg/DUxdcCmG73",
	docsRepoUrl: "https://github.com/example/docs", // [DOCS_REPO_URL]
	legalName: "Gray Cup Enterprises Private Limited",
	supportEmail: "support@example.com", // [CONFIRM]
};

export const nav = [
	{ label: "Features", href: "/features" },
	{ label: "Integrations", href: "/integrations" },
	{ label: "Themes", href: "/themes" },
	{ label: "Pricing", href: "/pricing" },
	{ label: "Docs", href: "https://docs.enterprised.app/docs" },
	{ label: "Migrate", href: "/migrate" },
];

export const footerCols = [
	{ title: "Product", links: [["Features", "/features"], ["SEO", "/features/seo"], ["Google Shopping feed", "/features/google-shopping-feed"], ["Pricing", "/pricing"], ["GST and invoices", "/gst"], ["Themes", "/themes"], ["Compare", "/compare"], ["Alternatives", "/alternatives"], ["Integrations", "/integrations"], ["MCP server", "https://docs.enterprised.app/docs/developers/mcp-server"], ["Docs", "https://docs.enterprised.app/docs"]] },
	{ title: "Switch", links: [["How to migrate", "/migrate"], ["Migrate from Shopify", "/migrate-from-shopify"], ["Discord community", site.discordUrl]] },
	{ title: "Company", links: [["About", "/about"], ["Blog", "/blog"], ["Glossary", "/learn"], ["Contact", "/contact"]] },
	{ title: "Legal", links: [["Terms", "/legal/terms"], ["Privacy", "/legal/privacy"], ["Refunds", "/legal/refunds"]] },
] as const;
