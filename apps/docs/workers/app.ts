import { createRequestHandler } from "react-router";

const handler = createRequestHandler(() => import("virtual:react-router/server-build"), import.meta.env.MODE);

// Every page as Markdown at /docs/<page>.md (and /docs.md for the home page), for agents: the app's read_docs MCP tool
// and llms.txt point here. Bundled at build time from content/docs.
const raw = import.meta.glob<string>("../content/docs/**/*.mdx", { query: "?raw", import: "default", eager: true });
const markdown = new Map(Object.entries(raw).map(([file, text]) => [file.slice("../content/docs".length, -".mdx".length).replace(/\/index$/, ""), text]));

// Every page in one file for AI assistants: title, address and text, in path order. Same source as the .md pages above.
const full = "# Enterprised Docs: full text\n\n> Every docs page in one file. The short index is https://docs.enterprised.app/llms.txt\n\n" + [...markdown].sort(([a], [b]) => a.localeCompare(b)).map(([path, text]) => {
	const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
	const title = m?.[1].match(/^title:\s*(.+)$/m)?.[1].replace(/^["']|["']$/g, "") ?? path;
	return `---\n\n# ${title}\nhttps://docs.enterprised.app/docs${path}\n\n${(m ? m[2] : text).trim()}\n`;
}).join("\n");

export default {
	fetch(request, env, ctx) {
		const { pathname } = new URL(request.url);
		if (pathname === "/llms-full.txt" && request.method === "GET") return new Response(full, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=300" } });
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
