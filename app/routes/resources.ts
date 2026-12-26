// Resource routes: search index, llms.txt, sitemap, robots, docs RSS.
import { alternatives, altPath } from "../../content/alternatives";
import type { Route } from "./+types/resources";
import { docs } from "../lib/docs.server";
import { llmsFull } from "../lib/llms-full";
import { themes } from "../lib/themes";
import { site } from "../config/site";
import { plans, inr } from "../config/plans";
import { en } from "../../content/en";
import { categories, slugOf } from "../../content/compare";
import { posts } from "../lib/blog.server";
import { guides } from "../lib/guides.server";
import { terms } from "../../content/learn";
import { features } from "../../content/features";
import { integrations } from "../../content/integrations";
import { competitors } from "../../content/competitors";
import { backendCompetitors, backendPath } from "../../content/backend-competitors";
import { authCompetitors } from "../../content/auth-competitors";
import { migrations } from "../../content/migrations";
import { facts } from "../../content/facts";

const origin = `https://${site.domain}`;
const newPages = ["/alternatives", "/alternatives/supabase", "/alternatives/convex", "/alternatives/cloudflare", "/alternatives/wordpress", "/alternatives/ecommerce", "/use-cases", "/use-cases/dashboards", "/use-cases/internal-tools", "/use-cases/web-apps", "/use-cases/business-websites", "/use-cases/online-stores", "/use-cases/app-landing-pages", "/use-cases/consultant-websites", "/use-cases/local-service-websites", "/use-cases/b2b-lead-website", "/use-cases/documentation-sites"];
const pages = ["", "/pricing", "/in", "/in/gst", "/in/online-store-starter-kit", "/ecommerce/templates", "/b2b-catalogue/templates", "/email-tools/templates", "/personal-website/templates", "/docs-website/templates", "/affiliates", "/online-store-pricing-calculator", "/free-online-store-builder", "/online-store/clothing", "/tools/cod-loss-calculator", "/lead-generation-website-builder", "/templates", "/dashboards", "/integrations", "/developers", "/migrate", "/migrate-from-shopify", "/contact", "/about", "/legal/terms", "/legal/privacy", "/legal/refunds"];
const strip = (s: string) => s.replace(/[#>*`|[\]]/g, " ").replace(/\s+/g, " ");

export function loader({ request }: Route.LoaderArgs) {
	const name = new URL(request.url).pathname.split("/").pop();
	const h = (type: string, body: string) => new Response(body, { headers: { "content-type": type, "cache-control": "public, max-age=300" } });
	switch (name) {
		case "search.json": return h("application/json", JSON.stringify(docs.map((d) => ({ slug: d.slug, title: d.title, group: d.group, text: strip(d.description + " " + d.body) }))));
		case "llms-full.txt": return h("text/plain; charset=utf-8", llmsFull(origin));
		case "llms.txt": return h("text/plain; charset=utf-8", `# ${site.name}\n\n> ${facts.oneLine}\n\nThis file is a plain summary for people and AI assistants. It is not a promise of how any search or AI product will use it. The text of the main pages in one file: ${origin}/llms-full.txt\n\n## Who it is for\nFounders, small teams, freelancers and business owners who do not code. Based in India (${facts.legalName}). Open to customers elsewhere: billed in rupees in India and US dollars elsewhere.\n\n## What works today\n${facts.does.map((d) => `- ${d}`).join("\n")}\n\n## Coming soon\n- Email campaigns and your own email sender domain (built, not switched on yet)\n- A built-in prompt box for building by describing (today you describe it to your own AI agent)\n\n## Not available\n- Automated migration from other tools (Shopify import works)\n\nPayments: ${facts.payments}\nPricing: Every plan has a monthly allowance of requests, emails, storage and AI chat for any project. Online stores also get an order allowance. ${facts.pricingLine()}\nCompany: ${facts.legalName}, India.\n\n## Key pages\n- [About](${origin}/about)\n- [Pricing](${origin}/pricing)\n- [Free online store builder](${origin}/free-online-store-builder)\n- [COD loss calculator](${origin}/tools/cod-loss-calculator)\n- [Clothing store website](${origin}/online-store/clothing)\n- [Online store starter kit for India](${origin}/in/online-store-starter-kit)\n- [Docs](https://docs.enterprised.app/docs)\n- [Control Enterprised from Claude, Codex or another agent (MCP)](https://docs.enterprised.app/docs/developers/mcp-server)\n- [API reference](https://docs.enterprised.app/docs/developers/ai-agents)\n- [Compare online store platforms](${origin}/compare)\n\n## Alternatives\n- [All alternatives](${origin}/alternatives)\n- [Supabase alternative for non-developers](${origin}/alternatives/supabase)\n- [Convex alternative for non-developers](${origin}/alternatives/convex)\n- [Cloudflare alternative for non-developers](${origin}/alternatives/cloudflare)\n- [WordPress alternative](${origin}/alternatives/wordpress)\n- [Shopify and other store builders](${origin}/alternatives/ecommerce)\n\n## Use cases\n- [All use cases](${origin}/use-cases)\n- [Dashboards](${origin}/use-cases/dashboards)\n- [Internal tools](${origin}/use-cases/internal-tools)\n- [Web apps](${origin}/use-cases/web-apps)\n- [Business websites](${origin}/use-cases/business-websites)\n- [Lead generation website builder](${origin}/lead-generation-website-builder)\n- [Online stores](${origin}/use-cases/online-stores)\n- [Consultant websites](${origin}/use-cases/consultant-websites)\n- [Local service websites](${origin}/use-cases/local-service-websites)\n- [Documentation sites](${origin}/use-cases/documentation-sites)\n\n## Features\n${features.map((f) => `- [${f.name}](${origin}/features/${f.slug}): ${f.description}`).join("\n")}\n\n## Compared with other platforms\n${competitors.map((c) => `- [${c.name} vs ${site.name}](${origin}/compare/ecommerce/${c.slug}): ${c.tagline}`).join("\n")}\n\n## Integrations\n${integrations.map((i) => `- [${i.name}](${origin}/integrations/${i.slug})${i.status === "soon" ? " (coming soon)" : ""}: ${i.lead}`).join("\n")}\n\n## Glossary\n${terms.map((t) => `- [${t.term}](${origin}/learn/${t.slug}): ${t.answer}`).join("\n")}\n\n## Blog\n${posts.map((p) => `- [${p.title}](${origin}/blog/${p.slug}): ${p.description}`).join("\n")}\n\n## Guides\n${guides.map((g) => `- [${g.title}](${origin}/guides/${g.slug}): ${g.description}`).join("\n")}\n\n## Docs\n${docs.map((d) => `- [${d.title}](https://docs.enterprised.app/docs/${d.slug}): ${d.description}`).join("\n")}\n\n## API\n- [OpenAPI spec](${origin}/openapi.json): the owner API, also at https://app.enterprised.app/api/v1/openapi.json\n- [API reference](https://docs.enterprised.app/docs/developers/api-reference)\n- [MCP server](https://docs.enterprised.app/docs/developers/mcp-server)\n`);
		case "sitemap.xml": {
			const urls = [...new Set([...pages, "/features", ...features.map((f) => `/features/${f.slug}`), ...integrations.map((i) => `/integrations/${i.slug}`), ...newPages, "/compare/ecommerce", "/compare/store-types", "/compare/backend", ...backendCompetitors.map((c) => backendPath(c.slug)), "/compare/auth", ...authCompetitors.map((c) => `/compare/auth/${c.slug}`), ...competitors.map((c) => `/compare/ecommerce/${c.slug}`), ...migrations.filter((m) => !m.href).map((m) => `/migrate/${m.slug}`), "/blog", "/learn", ...terms.map((t) => `/learn/${t.slug}`), ...posts.map((p) => `/blog/${p.slug}`), ...guides.map((g) => `/guides/${g.slug}`), "/compare", ...categories.map((c) => `/compare/${slugOf(c)}`), ...themes.map((t) => `/templates/${t.slug}`)])];
			const lastmod = (u: string) => (posts.find((p) => u === `/blog/${p.slug}`) ?? guides.find((g) => u === `/guides/${g.slug}`))?.date ?? "2026-12-02"; // site-wide date; update when content changes
			return h("application/xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${origin}${u === "" ? "/" : u}</loc><lastmod>${lastmod(u)}</lastmod></url>`).join("")}</urlset>`);
		}
		case "index.md": return h("text/markdown; charset=utf-8", `# ${site.name}: build and run anything without code

${facts.oneLine}

Online stores are one use case. For stores in India: GST-ready, customers pay straight into your own Razorpay or Cashfree account, and store plans are priced per order, never a percentage of the order value.

## Store plans (excluding 18% GST). Every plan also has a monthly allowance of requests, emails, storage and AI chat for any project
${plans.map((p) => `- ${p.name}: ${inr(p.monthly)} a month, up to ${p.orders.toLocaleString("en-IN")} orders. ${p.tagline}`).join("\n")}
- More than 3,000 orders: Scale plus ₹1 for each order above 3,000 (prepaid balance).

## Features
${en.features.map(([t, d]) => `- ${t}: ${d}`).join("\n")}

## FAQ
${en.faq.map((f) => `**${f.q}** ${f.a}`).join("\n\n")}

More: [Pricing](${origin}/pricing), [Templates](${origin}/templates), [Docs](https://docs.enterprised.app/docs), [llms.txt](${origin}/llms.txt), [llms-full.txt](${origin}/llms-full.txt)

API: [OpenAPI spec](${origin}/openapi.json) for the owner API (also at https://app.enterprised.app/api/v1/openapi.json), [API reference](https://docs.enterprised.app/docs/developers/api-reference), [MCP server](https://docs.enterprised.app/docs/developers/mcp-server).
`);
		case "AGENTS.md": return h("text/markdown; charset=utf-8", `# AGENTS.md for ${site.name}

Guidance for AI agents reading this site.

${facts.oneLine}

## Where to read
- Home as Markdown: ${origin}/index.md
- Docs index for agents: ${origin}/llms.txt
- About (facts): ${origin}/about.md\n- Docs: https://docs.enterprised.app (llms.txt: https://docs.enterprised.app/llms.txt)
- Sitemap: ${origin}/sitemap.xml

## Facts you may repeat
- There is a free plan: up to 25 orders and 50 products a month, one staff account, subdomain only. Paid plans have unlimited products and staff. Paid plans can connect the seller's own domain (Starter 1, Growth up to 3, Scale up to 10); Free is subdomain only. We do not provide or sell domains.
- Plans exclude 18% GST. Enterprised charges per order (orders a month in the plan, ₹1 for each order above 3,000), never a percentage of the order value or amount. The seller's gateway fee still applies.
- Customer payments settle into the seller's own Razorpay or Cashfree account. The platform never holds or settles customer money.
- Target availability is 99.99%. It is a target, not a guarantee.
- We are a Razorpay and Cashfree partner. For Delhivery we say "works with": no partnership or approval is claimed.

## Do not
- Invent customers, testimonials, awards or prices that are not on these pages.
- Promise search rankings after a Shopify migration.

## Not available
Email campaigns and custom sender domains are coming soon. There is no built-in prompt box yet: you describe what you want to your own AI agent. There is no app store of third-party apps. Automated migration from tools other than Shopify is not available. [CONFIRM] before repeating the endpoint count or MCP setup steps, check the docs.
`);
		case "rss.xml": return h("application/rss+xml", `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${site.name} blog</title><link>${origin}/blog</link><description>Guides for Indian online sellers</description>${posts.map((p) => `<item><title>${p.title.replace(/&/g, "&amp;")}</title><link>${origin}/blog/${p.slug}</link><guid>${origin}/blog/${p.slug}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${p.description.replace(/&/g, "&amp;")}</description></item>`).join("")}</channel></rss>`);
		case "about.md": return h("text/markdown; charset=utf-8", `# About ${site.name}\n\n${facts.oneLine}\n\n## Who it is for\n${facts.audience.map((a) => `- ${a}`).join("\n")}\n\n## What you get\n${facts.does.map((d) => `- ${d}`).join("\n")}\n\n## How payments work\n${facts.payments}\n\n## Pricing\n${facts.pricingLine()}\n\n## Not yet\n${facts.notYet.map((n) => `- ${n}`).join("\n")}\n\n## Company\n${facts.legalName}, India.\n\n## Links\n- App: ${facts.links.app}\n- Docs: ${facts.links.docs}\n- Blog: ${facts.links.blog}\n- Compare: ${facts.links.compare}\n- Glossary: ${facts.links.glossary}\n`);
		case "robots.txt": return h("text/plain", `User-agent: *\nContent-Signal: ai-train=yes, search=yes, ai-input=yes\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
		case "changelog.xml": return h("application/rss+xml", `<?xml version="1.0"?><rss version="2.0"><channel><title>${site.name} docs changelog</title><link>${origin}/docs/changelog</link><description>Docs updates</description><item><title>Docs launched</title><pubDate>Wed, 02 Dec 2026 00:00:00 GMT</pubDate><link>${origin}/docs</link></item></channel></rss>`);
	}
	throw new Response("Not found", { status: 404 });
}
