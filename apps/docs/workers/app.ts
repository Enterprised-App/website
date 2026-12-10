import { createRequestHandler } from "react-router";

const handler = createRequestHandler(() => import("virtual:react-router/server-build"), import.meta.env.MODE);

// Every page as Markdown at /docs/<page>.md (and /docs.md for the home page), for agents: the app's read_docs MCP tool
// and llms.txt point here. Bundled at build time from content/docs.
const raw = import.meta.glob<string>("../content/docs/**/*.mdx", { query: "?raw", import: "default", eager: true });
const markdown = new Map(Object.entries(raw).map(([file, text]) => [file.slice("../content/docs".length, -".mdx".length).replace(/\/index$/, ""), text]));

export default {
	fetch(request, env, ctx) {
		const { pathname } = new URL(request.url);
		const md = pathname.match(/^\/docs(\/[a-z0-9\/-]+)?\.md$/);
		if (md && request.method === "GET") {
			const text = markdown.get(md[1] ?? "");
			return text === undefined
				? new Response("Not found\n", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } })
				: new Response(text, { headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "public, max-age=300" } });
		}
		return handler(request, { cloudflare: { env, ctx } });
	},
} satisfies ExportedHandler;
