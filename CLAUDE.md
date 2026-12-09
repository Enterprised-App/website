# Enterprised website

Marketing site for enterprised.app (React Router 7 + Hono on Cloudflare Workers). Docs site in `apps/docs`.

Before building or writing anything, read `DESIGN.md`: it holds the design, copy and SEO rules we keep to.

## Writing and SEO (always)

- **Every page and article is written for search.** Pick the target keyword cluster from the latest `seo/keyword-stats-*.csv` (Google Keyword Planner export; UTF-16, tab separated) before writing.
- **Main keyword placement:** title, H1, meta description, slug, first paragraph and an H2. Use close variants naturally; no keyword stuffing.
- **Structure:**
  - answer the searcher's question first, then show how Enterprised does it
  - link 2+ related articles and a feature, pricing or integration page
  - end with a button row and a "Frequently asked questions" section
- **Accuracy:**
  - Plain Indian English and ₹. Never invent claims, testimonials or numbers.
  - Competitor prices come from their own pricing page, with the checked date (`content/competitors.ts`).
- Full checklist: `DESIGN.md` → section 10, "Write for search".

## Shipping

- `npm run typecheck`, then `npm run build`, then `npx wrangler deploy`.
- Docs: `cd apps/docs && npm run build && npx wrangler deploy --config build/server/wrangler.json`.
- No AI attribution lines in commits.

## Agent discovery (always check)

The site serves Link headers, `Accept: text/markdown` for `/` and `/about`, `/.well-known/` (api-catalog, mcp server-card, agent-skills, search, poppy) and WebMCP tools (`app/components/webmcp.tsx`). Keep them true:
- Add a Markdown version to `MARKDOWN_PAGES` (workers/app.ts) when a page gets one; add new docs, posts and features to the search index in `app/routes/well-known.ts`.
- Do not publish OAuth, auth.md, x402, MPP, UCP or ACP metadata until the app really supports them (the MCP server uses a bearer token). Template-side rules live in the themes repo's CLAUDE.md; revisit its "Not now" list when the app gains one of those.
