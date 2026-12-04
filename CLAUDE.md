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
