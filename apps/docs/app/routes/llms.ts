import { source } from "~/lib/source";
import { DOCS } from "~/lib/layout.shared";

export function loader() {
	const lines = source.getPages().map((p) => `- [${p.data.title}](${DOCS}${p.url}): ${p.data.description ?? ""}`);
	return new Response(`# Enterprised Docs\n\n> Guides for Enterprised sellers. Online store builder for India, priced per order, never a percentage of sales.\n\n## Pages\n${lines.join("\n")}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
