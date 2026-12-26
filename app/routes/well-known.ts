// /.well-known/* files that tell agents what the site offers. Only things that are true: the MCP server is the one API an agent can use,
// and it takes a bearer token (no OAuth), so there is no OAuth, auth.md or payment-protocol metadata here.
import type { Route } from "./+types/well-known";
import { backendStatus, site } from "../config/site";
import { backendCompetitors, backendPath } from "../../content/backend-competitors";
import { docs } from "../lib/docs.server";
import { posts } from "../lib/blog.server";
import { guides } from "../lib/guides.server";
import { features } from "../../content/features";
import { useCases } from "../../content/use-cases";
import { themes } from "../lib/themes";
import { plans } from "../config/plans";
import { competitors } from "../../content/competitors";
import { authCompetitors } from "../../content/auth-competitors";

const origin = `https://${site.domain}`;
const MCP_URL = "https://app.enterprised.app/mcp";
const MCP_DOCS = "https://docs.enterprised.app/docs/developers/mcp-server";

const SKILL = `---
name: enterprised-mcp
description: Connect an AI agent to Enterprised over MCP to list, read, edit and publish the code of a user's stores and websites.
---

# Enterprised MCP

Enterprised runs an MCP server at ${MCP_URL} (Streamable HTTP, bearer token).

1. The user signs in at https://app.enterprised.app/agent and creates a token. It starts with \`ent_\` and is shown once. It can change and publish every store the user owns, so never log or share it.
2. Add the server, for example in Claude Code: \`claude mcp add --transport http enterprised ${MCP_URL} --header "Authorization: Bearer <token>"\`.
3. Call \`list_stores\` first. Every other tool takes the store's address (its slug).

Full tool list and examples: ${MCP_DOCS}
`;

const json = (type: string, body: unknown) => new Response(JSON.stringify(body, null, 2), { headers: { "content-type": type, "cache-control": "public, max-age=300", "access-control-allow-origin": "*" } });
const md = (body: string) => new Response(body, { headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "public, max-age=300", "access-control-allow-origin": "*" } });
const sha256 = async (s: string) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, "0")).join("");

type Hit = { title: string; url: string; text: string };
const index = (): Hit[] => [
	...docs.map((d) => ({ title: d.title, url: `https://docs.enterprised.app/docs/${d.slug}`, text: `${d.description} ${d.body}` })),
	...posts.map((p) => ({ title: p.title, url: `${origin}/blog/${p.slug}`, text: `${p.description} ${p.body}` })),
	...guides.map((g) => ({ title: g.title, url: `${origin}/guides/${g.slug}`, text: `${g.description} ${g.body}` })),
	...useCases.map((u) => ({ title: u.name, url: `${origin}/use-cases/${u.slug}`, text: `${u.description} ${u.forWho}` })),
	...features.map((f) => ({ title: f.name, url: `${origin}/features/${f.slug}`, text: `${f.description} ${f.intro}` })),
	...competitors.map((c) => ({ title: `${c.name} vs ${site.name}`, url: `${origin}/compare/ecommerce/${c.slug}`, text: `${c.kind} ${c.tagline} ${c.pricing} ${c.feeModel}` })),
	...backendCompetitors.map((c) => ({ title: `${c.name} vs ${site.name} (backend, ${backendStatus().toLowerCase()})`, url: `${origin}${backendPath(c.slug)}`, text: `${c.kind} ${c.tagline} ${c.pricing}` })),
	{ title: "Compare auth providers", url: `${origin}/compare/auth`, text: `Clerk, Auth0, Supabase Auth and Firebase Authentication compared for signing in your app's users, against ${site.name}.` },
	...authCompetitors.map((c) => ({ title: `${c.name} vs ${site.name}`, url: `${origin}/compare/auth/${c.slug}`, text: `${c.name} alternative for app sign-in (auth). ${c.kind} ${c.pricing}` })),
	{ title: "Clothing store website for India", url: `${origin}/online-store/clothing`, text: "Clothing store website: size options in the Halo template, COD, GST invoices and Delhivery shipping, with free Halo and Noir templates. What is included and what is not." },
	{ title: "Free online store builder for India", url: `${origin}/free-online-store-builder`, text: `Start a free online store: up to ${plans[0].orders} orders a month and 50 products on a subdomain, with UPI, COD and GST invoices. What is free and when to upgrade.` },
	{ title: "Online store starter kit for India", url: `${origin}/in/online-store-starter-kit`, text: "How to start an online store in India, in order: registration and GST, payment gateway approval, products, shipping and COD, policies, launch and first orders, with a printable checklist." },
	{ title: "COD loss calculator", url: `${origin}/tools/cod-loss-calculator`, text: "Free COD loss calculator: enter your own orders, COD share, return rate, shipping and packaging cost to see your monthly COD return cost and the loss on each delivered order." },
	{ title: "Lead generation website builder for service businesses", url: `${origin}/lead-generation-website-builder`, text: "Lead generation website for service businesses: enquiry form, lead inbox with a pipeline (new, contacted, won), bookings, follow-up emails and a leads dashboard demo. Does not sell lead lists." },
	...useCases.map((u) => ({ title: u.name, url: `${origin}/use-cases/${u.slug}`, text: `${u.description} ${u.forWho}` })),
	...themes.map((t) => ({ title: `${t.name} template`, url: `${origin}/templates/${t.slug}`, text: `${t.tagline} ${t.bestFor} ${t.tags.join(" ")}` })),
	...useCases.map((u) => ({ title: u.name, url: `${origin}/use-cases/${u.slug}`, text: `${u.description} ${u.forWho}` })),
];

function search(q: string) {
	const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
	const scored = index().map((h) => {
		const title = h.title.toLowerCase(), text = h.text.toLowerCase();
		return { h, score: words.reduce((n, w) => n + (title.includes(w) ? 5 : 0) + Math.min(5, text.split(w).length - 1), 0) };
	}).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 10);
	const snippet = (t: string) => t.replace(/[#>*`|[\]{}"]/g, " ").replace(/\s+/g, " ").trim().slice(0, 200);
	const body = scored.map(({ h }) => `- [${h.title}](${h.url}): ${snippet(h.text)}`).join("\n");
	return `# Search results for: ${q}\n\n${scored.length ? body : "No results."}\n`;
}

export async function loader({ request }: Route.LoaderArgs) {
	const url = new URL(request.url);
	switch (url.pathname) {
		case "/.well-known/api-catalog":
			return json("application/linkset+json", { linkset: [{ anchor: MCP_URL, "service-doc": [{ href: MCP_DOCS, type: "text/html" }] }, { anchor: "https://app.enterprised.app/api/v1", "service-desc": [{ href: "https://app.enterprised.app/api/v1/openapi.json", type: "application/json" }], "service-doc": [{ href: "https://docs.enterprised.app/docs/developers/api-reference", type: "text/html" }] }] });
		case "/.well-known/mcp/server-card.json":
			return json("application/json", {
				serverInfo: { name: "enterprised", title: site.name, version: "1.0.0" },
				description: "List, read, edit and publish the code of your Enterprised stores and websites.",
				transport: { type: "streamable-http", endpoint: MCP_URL },
				authentication: { required: true, schemes: ["bearer"], description: "Create a token at https://app.enterprised.app/agent. It starts with ent_ and is shown once." },
				capabilities: { tools: {} },
				documentation: MCP_DOCS,
			});
		case "/.well-known/poppy.json":
			return json("application/json", { protocol_version: "0.1", organization: { name: site.name, domain: site.domain }, web: {} });
		case "/.well-known/agent-skills/index.json":
			return json("application/json", { $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json", skills: [{ name: "enterprised-mcp", type: "skill-md", description: "Connect an AI agent to Enterprised over MCP to list, read, edit and publish the code of a user's stores and websites.", url: `${origin}/.well-known/agent-skills/enterprised-mcp/SKILL.md`, digest: `sha256:${await sha256(SKILL)}` }] });
		case "/.well-known/agent-skills/enterprised-mcp/SKILL.md":
			return md(SKILL);
		case "/.well-known/search": {
			const q = (url.searchParams.get("q") ?? "").trim().slice(0, 200);
			const res = md(q ? search(q) : "# Search results for: \n\nAdd ?q= with what you are looking for.\n");
			res.headers.set("accept-query", "text/plain");
			return res;
		}
	}
	throw new Response("Not found", { status: 404 });
}
