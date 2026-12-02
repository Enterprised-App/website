import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	route("gst", "routes/gst.tsx"),
	route("pricing", "routes/pricing.tsx"),
	route("themes", "routes/themes.tsx"),
	route("themes/:slug", "routes/theme.tsx"),
	route("themes/:slug/preview", "routes/theme-preview.tsx"),
	route("docs", "routes/docs-home.tsx"),
	route("docs/changelog", "routes/docs-changelog.tsx"),
	route("docs/search.json", "routes/resources.ts", { id: "r-search" }),
	route("docs/changelog.xml", "routes/resources.ts", { id: "r-rss" }),
	route("docs/*", "routes/docs-page.tsx"),
	route("index.md", "routes/resources.ts", { id: "r-index" }),
	route("AGENTS.md", "routes/resources.ts", { id: "r-agents" }),
	route("llms.txt", "routes/resources.ts", { id: "r-llms" }),
	route("sitemap.xml", "routes/resources.ts", { id: "r-sitemap" }),
	route("robots.txt", "routes/resources.ts", { id: "r-robots" }),
	route("migrate-from-shopify", "routes/migrate.tsx"),
	route("contact", "routes/contact.tsx"),
	route("about", "routes/about.tsx"),
	route("legal/:doc", "routes/legal.tsx"),
] satisfies RouteConfig;
