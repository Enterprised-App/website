import { Hono } from "hono";
import { secureHeaders } from "hono/secure-headers";
import { createRequestHandler } from "react-router";

const app = new Hono();

// X and others need og:title to draw a link card. Copy each page's own <title> and description, so no route repeats them.
// They are added at </head>, once both have streamed past.
function shareTags(res: Response, pathname: string) {
	if (!res.headers.get("content-type")?.startsWith("text/html")) return res;
	let title = "";
	let description = "";
	const attr = (v: string) => v.replace(/"/g, "&quot;").replace(/</g, "&lt;");
	return new HTMLRewriter()
		.on("head > title", { text: (t) => { title += t.text; } })
		.on('head > meta[name="description"]', { element: (e) => { description = e.getAttribute("content") ?? ""; } })
		.on("head", {
			element: (head) => {
				head.onEndTag((end) => {
					// title is raw HTML text (already escaped); the attribute value from getAttribute is too, apart from quotes.
					const tags = { "og:type": "website", "og:url": `https://enterprised.app${pathname}`, "og:title": title, "og:description": description };
					end.before(Object.entries(tags).filter(([, v]) => v).map(([k, v]) => `<meta property="${k}" content="${attr(v)}">`).join(""), { html: true });
				});
			},
		})
		.transform(res);
}

// Security headers for every response. CSP allows Turnstile for the forms added later.
app.use(
	"*",
	secureHeaders({
		strictTransportSecurity: "max-age=63072000; includeSubDomains; preload",
		xContentTypeOptions: "nosniff",
		referrerPolicy: "strict-origin-when-cross-origin",
		permissionsPolicy: { camera: [], microphone: [], geolocation: [], payment: [] },
		contentSecurityPolicy: {
			defaultSrc: ["'self'"],
			// Google Tag Manager + GA4 hosts, per Google's CSP guide. Cloudflare Web Analytics (cookieless beacon) is injected by Cloudflare; GA4 stays the main analytics.
			scriptSrc: ["'self'", "'unsafe-inline'", "https://challenges.cloudflare.com", "https://*.googletagmanager.com", "https://static.cloudflareinsights.com"], // ponytail: unsafe-inline for RR hydration; move to nonces
			styleSrc: ["'self'", "'unsafe-inline'"],
			imgSrc: ["'self'", "data:", "https://*.google-analytics.com", "https://*.googletagmanager.com"],
			fontSrc: ["'self'"],
			frameSrc: ["https://challenges.cloudflare.com"],
			connectSrc: ["'self'", "https://*.google-analytics.com", "https://*.analytics.google.com", "https://*.googletagmanager.com", "https://cloudflareinsights.com"],
			objectSrc: ["'none'"],
			baseUri: ["'self'"],
			frameAncestors: ["'none'"],
		},
	}),
);

// Docs moved to docs.enterprised.app. Permanent redirect keeps old links and rankings (the docs changelog stays here).
app.all("*", async (c, next) => {
	const { pathname, search } = new URL(c.req.url);
	const moved = (pathname === "/docs" || pathname.startsWith("/docs/")) && !pathname.startsWith("/docs/changelog");
	if (moved) return c.redirect(`https://docs.enterprised.app${pathname}${search}`, 301);
	return next();
});

// Templates were called themes. Permanent redirect keeps old links and rankings (files such as /themes/bloom-home.jpg stay).
app.all("*", async (c, next) => {
	const { pathname, search } = new URL(c.req.url);
	// The head-to-head pages moved under /compare/ecommerce; keep old links and rankings.
	if (/^\/vs\/[a-z0-9-]+\/?$/.test(pathname)) return c.redirect(`/compare/ecommerce/${pathname.split("/")[2]}${search}`, 301);
	if ((pathname === "/themes" || pathname.startsWith("/themes/")) && !/\.[a-z0-9]+$/i.test(pathname)) return c.redirect(`/templates${pathname.slice("/themes".length)}${search}`, 301);
	return next();
});

// Form endpoint: honeypot, validation, rate limit, Turnstile, then store + notify. Never drops a submission silently.
const hits = new Map<string, number[]>(); // ponytail: per-isolate rate limit; use a Durable Object or the Rate Limiting binding for a global cap
const KINDS: Record<string, string[]> = { contact: ["name", "email", "message"], migration_call: ["name", "email"], theme_request: ["category", "email"], docs_feedback: ["page"] };

app.post("/api/form", async (c) => {
	const env = c.env as { TURNSTILE_SECRET?: string; FORMS?: KVNamespace; NOTIFY_WEBHOOK_URL?: string };
	const fd = await c.req.formData();
	const f = Object.fromEntries([...fd.entries()].map(([k, v]) => [k, String(v).slice(0, 5000)]));
	if (f.website) return c.json({ ok: true }); // honeypot: pretend success
	const need = KINDS[f.kind];
	if (!need || need.some((k) => !f[k]?.trim())) return c.json({ ok: false, error: "Please fill the required fields." }, 400);
	if (f.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) return c.json({ ok: false, error: "Enter a valid email." }, 400);
	const ip = c.req.header("cf-connecting-ip") ?? "x";
	const now = Date.now();
	const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
	if (recent.length >= 5) return c.json({ ok: false, error: "Too many requests. Try again in a minute." }, 429);
	hits.set(ip, [...recent, now]);
	if (f.kind !== "docs_feedback") {
		if (!env.TURNSTILE_SECRET) return c.json({ ok: false, error: "Form is not configured." }, 500);
		const v = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: f["cf-turnstile-response"] ?? "", remoteip: ip }) });
		if (!((await v.json()) as { success: boolean }).success) return c.json({ ok: false, error: "Verification failed. Please retry." }, 400);
	}
	const rec = JSON.stringify({ ...f, "cf-turnstile-response": undefined, at: new Date().toISOString() });
	let saved = false;
	if (env.FORMS) { await env.FORMS.put(`${f.kind}:${now}:${crypto.randomUUID()}`, rec); saved = true; }
	if (env.NOTIFY_WEBHOOK_URL) { const r = await fetch(env.NOTIFY_WEBHOOK_URL, { method: "POST", headers: { "content-type": "application/json" }, body: rec }); saved ||= r.ok; }
	if (!saved) return c.json({ ok: false, error: "We could not save your message. Please email us instead." }, 500);
	return c.json({ ok: true });
});

// Agent discovery. HTML pages point to the API catalog, the MCP docs and llms.txt (RFC 8288 Link headers); asking for Markdown on a page
// that has a Markdown version returns it. shortcut: only "/" and "/about" have one, so other pages stay HTML even when Markdown is asked for.
const MARKDOWN_PAGES: Record<string, string> = { "/": "/index.md", "/about": "/about.md" };
const LINKS = '</.well-known/api-catalog>; rel="api-catalog", <https://docs.enterprised.app/docs/developers/mcp-server>; rel="service-doc", </llms.txt>; rel="describedby"; type="text/plain"';

// The owner API's OpenAPI spec, served here too so agents that look for /openapi.json on this domain find it. The spec itself lives on the app.
app.get("/openapi.json", async () => {
	const res = await fetch("https://app.enterprised.app/api/v1/openapi.json", { cf: { cacheTtl: 3600, cacheEverything: true } });
	return new Response(res.body, { status: res.status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=3600", "access-control-allow-origin": "*" } });
});

app.get("*", async (c, next) => {
	const { pathname } = new URL(c.req.url);
	const md = MARKDOWN_PAGES[pathname];
	if (md && /text\/markdown/.test(c.req.header("accept") ?? "") && !/^text\/html/.test(c.req.header("accept") ?? "")) {
		const res = await app.fetch(new Request(new URL(md, c.req.url), { headers: c.req.raw.headers }), c.env, c.executionCtx);
		const text = await res.text();
		return new Response(text, { status: res.status, headers: { "content-type": "text/markdown; charset=utf-8", vary: "Accept", "x-markdown-tokens": String(Math.ceil(text.length / 4)), link: LINKS } });
	}
	await next();
	// A missing page asked for as Markdown gets a short Markdown explanation, still with status 404.
	if (c.res.status === 404 && /text\/markdown/.test(c.req.header("accept") ?? "") && !/^text\/html/.test(c.req.header("accept") ?? "")) {
		const origin = new URL(c.req.url).origin;
		c.res = new Response(`# 404: page not found\n\nThere is nothing at \`${pathname}\` on Enterprised. Try the [home page](${origin}/), the [docs](https://docs.enterprised.app/docs), the [sitemap](${origin}/sitemap.xml) or [llms.txt](${origin}/llms.txt).\n`, { status: 404, headers: { "content-type": "text/markdown; charset=utf-8", vary: "Accept", link: LINKS } });
		return;
	}
	if (c.res.headers.get("content-type")?.startsWith("text/html")) { c.res.headers.append("Link", LINKS); c.res.headers.append("Vary", "Accept"); }
});

app.get("*", (c) => {
	const requestHandler = createRequestHandler(
		() => import("virtual:react-router/server-build"),
		import.meta.env.MODE,
	);
	return requestHandler(c.req.raw, {
		cloudflare: { env: c.env, ctx: c.executionCtx },
	}).then((res) => shareTags(res, new URL(c.req.url).pathname));
});

export default app;
