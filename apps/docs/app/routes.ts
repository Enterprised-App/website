import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	route("docs/*", "routes/docs.tsx"),
	route("api/search", "routes/search.ts"),
	route("llms.txt", "routes/llms.ts"),
	route("robots.txt", "routes/robots.ts"),
	route("sitemap.xml", "routes/sitemap.ts"),
] satisfies RouteConfig;
