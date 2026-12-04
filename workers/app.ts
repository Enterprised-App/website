import { Hono } from "hono";
import { secureHeaders } from "hono/secure-headers";
import { createRequestHandler } from "react-router";

const app = new Hono();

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

app.get("*", (c) => {
	const requestHandler = createRequestHandler(
		() => import("virtual:react-router/server-build"),
		import.meta.env.MODE,
	);
	return requestHandler(c.req.raw, {
		cloudflare: { env: c.env, ctx: c.executionCtx },
	});
});

export default app;
