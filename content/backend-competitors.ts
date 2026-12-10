// /compare/backend and /compare/backend/:slug. Facts about each company come only from the pages in its `sources`, read on
// BACKEND_CHECKED_ON; anything we could not confirm there says "Check their site". Prices stay in the currency they show (USD).
// Our column comes only from the enterprised-sdk README. Our backend pricing is not announced: never put a number on it.
import { check, no, partial, yes, type Cell } from "./competitors";

export const BACKEND_CHECKED_ON = "11 December 2026";

export const backendRowLabels = {
	pricing: "Pricing", free: "Free plan", database: "Database", live: "Live updates in the app", functions: "Server functions",
	auth: "Sign-in for your app's users", files: "File storage", search: "Full-text and vector search", jobs: "Scheduled jobs and crons",
	selfHost: "Open source or self-host", mcp: "MCP server for AI agents", export: "Data import and export",
} as const;
export type BackendRowKey = keyof typeof backendRowLabels;

export type BackendCompetitor = {
	slug: string; name: string; logo?: string; site: string; pricingUrl: string;
	sources: string[];                // every page a fact below was read from
	kind: string;                     // one line: what it is
	tagline: string;                  // the vs page subtitle
	pricing: string;                  // short pricing summary, in their currency
	rows: Record<BackendRowKey, Cell>;
	betterFit: string;                // when they are the better choice, even after our backend is live
};

// Enterprised's own column, from ~/Documents/GitHub/enterprised-sdk/README.md ("What it guarantees" and "Not yet" included).
export const backendUs: Record<BackendRowKey, Cell> = {
	pricing: check("Not announced yet"), free: check("Not announced yet"),
	database: yes("Your own tables in SQLite, one project per Cloudflare Durable Object, up to 10 GB"),
	live: yes("Live queries that update when a table they read changes"),
	functions: yes("Queries, mutations, actions and HTTP routes, typed through to the client"),
	auth: partial("Bring any OpenID Connect provider (Clerk, Auth0, Firebase, Supabase…); our own sign-in is not built yet"),
	files: yes("Files in Cloudflare R2"), search: yes("Full-text search and vector search"),
	jobs: yes("Scheduled functions and crons; a scheduled mutation runs exactly once"),
	selfHost: partial("Runs locally with enterprised dev; licence not announced"),
	mcp: yes("Agents create projects, tables and data over MCP"),
	export: no("Not yet: data import and export are on the list"),
};

export const backendCompetitors: BackendCompetitor[] = [
	{ slug: "convex", name: "Convex", logo: "convex", site: "https://www.convex.dev", pricingUrl: "https://www.convex.dev/pricing",
		sources: ["https://www.convex.dev/pricing", "https://docs.convex.dev/self-hosting", "https://docs.convex.dev/ai/convex-mcp-server"],
		kind: "A reactive database with server functions, for TypeScript apps.",
		tagline: "Enterprised's backend follows the same idea: typed functions, live queries and a dashboard, run on Cloudflare.",
		pricing: "Free & Starter $0 (pay as you go), Professional $25 per developer a month, Business & Enterprise from a $2,500 monthly minimum",
		rows: { pricing: partial("Free, then $25 per developer a month"), free: yes("1M function calls and 0.5 GB of database included"),
			database: yes("Reactive database"), live: yes("Reactive queries"), functions: yes("Queries, mutations and Node.js actions"),
			auth: yes("Auth on every plan"), files: yes("File storage"), search: yes("Text search and vector search"), jobs: yes("Crons"),
			selfHost: partial("Self-hostable; FSL Apache 2.0 licence, with limits on competing use"), mcp: yes("Convex MCP server"), export: check() },
		betterFit: "You are shipping now and want a reactive TypeScript backend that is live today, with preview deployments on the free plan, daily backups and HIPAA/SOC 2 reports on Professional, and SAML/SSO and service SLAs on Business. You can also self-host it." },
	{ slug: "supabase", name: "Supabase", logo: "supabase", site: "https://supabase.com", pricingUrl: "https://supabase.com/pricing",
		sources: ["https://supabase.com/pricing", "https://supabase.com/", "https://supabase.com/docs/guides/ai-tools/mcp"],
		kind: "A Postgres development platform: a database with auth, APIs, realtime, functions and storage.",
		tagline: "Supabase gives you Postgres; Enterprised's backend gives you typed functions and live queries on Cloudflare.",
		pricing: "Free $0, Pro from $25 a month, Team from $599 a month, Enterprise custom; compute from $10 a month per project, with $10 of compute credit on paid plans",
		rows: { pricing: partial("Free, then Pro from $25 a month plus compute"), free: yes("2 active projects, 500 MB database, 50,000 monthly active users; paused after a week idle"),
			database: yes("A Postgres database for each project"), live: yes("Realtime"), functions: yes("Edge Functions"),
			auth: yes("Built-in authentication"), files: yes("Storage"), search: partial("Vector embeddings; check their site for full-text search"), jobs: check(),
			selfHost: yes("Open source, can be self-hosted"), mcp: yes("Supabase MCP server"), export: yes("A portable Postgres database") },
		betterFit: "You want SQL on a Postgres database you can take anywhere, built-in sign-in for up to 50,000 monthly active users on the free plan, an open-source stack you can self-host, and a backend that is live today." },
	{ slug: "firebase", name: "Firebase", logo: "firebase", site: "https://firebase.google.com", pricingUrl: "https://firebase.google.com/pricing",
		sources: ["https://firebase.google.com/pricing", "https://firebase.google.com/", "https://firebase.google.com/docs/ai-assistance/mcp-server"],
		kind: "Google's app development platform for mobile and web apps.",
		tagline: "Firebase is Google's whole app toolkit; Enterprised's backend is typed functions, live queries and a dashboard on Cloudflare.",
		pricing: "Spark plan at no cost; Blaze plan pay as you go, with $300 of free credit if eligible",
		rows: { pricing: partial("Spark (no cost) or Blaze (pay as you go)"), free: yes("Spark: Firestore 1 GiB stored, 50K reads and 20K writes a day"),
			database: yes("Cloud Firestore"), live: yes("Real-time updates in Firestore"), functions: partial("Cloud Functions on the Blaze plan"),
			auth: yes("Authentication, 50K monthly active users at no cost"), files: partial("Cloud Storage on the Blaze plan"), search: check(), jobs: check(),
			selfHost: check(), mcp: yes("Firebase MCP server"), export: check() },
		betterFit: "You build mobile apps (Android, iOS, Flutter, Unity) and want the wider Google toolkit next to your backend: Analytics, Crashlytics, Cloud Messaging, App Distribution and A/B Testing, all live today." },
	{ slug: "pocketbase", name: "PocketBase", logo: "pocketbase", site: "https://pocketbase.io", pricingUrl: "https://pocketbase.io/faq/",
		sources: ["https://pocketbase.io/", "https://pocketbase.io/faq/", "https://pocketbase.io/docs/"],
		kind: "An open-source backend in one file: SQLite, auth, files and an admin dashboard, run on your own server.",
		tagline: "PocketBase is one file you host yourself; Enterprised's backend is hosted for you, with typed functions and live queries.",
		pricing: "Free and open source; self-hosted only, so you pay for your own server",
		rows: { pricing: yes("Free; you pay for your own server"), free: yes("Free and open source"),
			database: yes("Embedded SQLite"), live: yes("Realtime subscriptions"), functions: partial("No cloud functions; extend it as a Go or JavaScript framework"),
			auth: yes("Built-in auth with 15+ OAuth2 providers"), files: yes("File storage"), search: check(), jobs: check(),
			selfHost: yes("Open source, self-hosted only"), mcp: check(), export: no("No built-in import or export helpers yet, per their FAQ") },
		betterFit: "You want one file on your own server, with no bill beyond the server, a built-in admin dashboard, sign-in with 15+ OAuth2 providers and realtime subscriptions, for a small or mid-size app. It is a volunteer-run project before version 1.0, so read their notes on production use." },
];
export const backendBySlug = (slug?: string) => backendCompetitors.find((c) => c.slug === slug);
export const backendPath = (slug: string) => `/compare/backend/${slug}`;
