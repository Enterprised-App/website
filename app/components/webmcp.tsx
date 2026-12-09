// WebMCP: tools an AI agent in the browser can call on this site (document.modelContext). Does nothing in browsers without it.
import { useEffect } from "react";
import { plans } from "../config/plans";

type Tool = { name: string; description: string; inputSchema: object; execute: (args: Record<string, string>) => Promise<{ content: { type: "text"; text: string }[] }> };
const text = (t: string) => ({ content: [{ type: "text" as const, text: t }] });

const TOOLS: Tool[] = [
	{ name: "search_site", description: "Search Enterprised's docs, guides, features and templates. Returns Markdown.", inputSchema: { type: "object", properties: { query: { type: "string", description: "What to look for" } }, required: ["query"] },
		execute: async ({ query }) => text(await (await fetch(`/.well-known/search?q=${encodeURIComponent(query)}`)).text()) },
	{ name: "get_plans", description: "Enterprised plans: monthly price in Indian rupees (excluding 18% GST for Indian customers), orders a month and what is included.", inputSchema: { type: "object", properties: {} },
		execute: async () => text(plans.map((p) => `${p.name}: ₹${p.monthly} a month, up to ${p.orders} orders. ${p.bullets.join("; ")}`).join("\n")) },
	{ name: "open_page", description: "Open a page of the site: pricing, features, templates, dashboards, integrations or contact.", inputSchema: { type: "object", properties: { page: { type: "string", enum: ["pricing", "features", "templates", "dashboards", "integrations", "contact"] } }, required: ["page"] },
		execute: async ({ page }) => { if (!["pricing", "features", "templates", "dashboards", "integrations", "contact"].includes(page)) return text("Unknown page."); location.assign(`/${page}`); return text(`Opening /${page}`); } },
];

export function WebMcp() {
	useEffect(() => {
		const mc = (document as unknown as { modelContext?: { registerTool: (t: Tool, o?: { signal: AbortSignal }) => Promise<unknown> } }).modelContext;
		if (!mc?.registerTool) return;
		const ctl = new AbortController();
		for (const t of TOOLS) mc.registerTool(t, { signal: ctl.signal }).catch(() => {});
		return () => ctl.abort();
	}, []);
	return null;
}
