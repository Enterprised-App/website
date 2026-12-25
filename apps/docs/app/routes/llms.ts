import { source } from "~/lib/source";
import { DOCS } from "~/lib/layout.shared";

export function loader() {
	const lines = source.getPages().map((p) => `- [${p.data.title}](${DOCS}${p.url}.md): ${p.data.description ?? ""}`);
	return new Response(`# Enterprised Docs\n\n> Enterprised is a platform for building and running websites, web apps, dashboards, internal tools and online stores without writing code: you describe what you want to Claude, Codex or another AI agent, or use the built-in admin, and the database, admin panel, emails and publishing are included.\n\nEach page is Markdown at its link; drop .md for the web page. All pages in one file: https://docs.enterprised.app/llms-full.txt\n\n## Pages\n${lines.join("\n")}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
