import { WebMcp } from "./components/webmcp";
import {
	isRouteErrorResponse,
	Links,
	useLocation,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
	useRouteLoaderData,
} from "react-router";

import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/root";
import "./app.css";
import { Header, Footer, RIBBON_PAGES } from "./components/layout";
import { site } from "./config/site";
import { CurrencyProvider, indiaOf, pickCurrency } from "./lib/currency";

const GTM_ID = "GTM-W9G27BBS";
const GTM_INIT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
try{if(localStorage.getItem('consent')==='yes')gtag('consent','update',{analytics_storage:'granted'})}catch(e){}
dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';document.head.appendChild(s);`;

export const links: Route.LinksFunction = () => [
	{ rel: "preload", href: "/fonts/inter-latin.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
	{ rel: "preload", href: "/fonts/inter-latin-ext.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
];

export function loader({ context, request }: Route.LoaderArgs) {
	return { cur: pickCurrency(request), india: indiaOf(request), turnstileSiteKey: (context as { cloudflare: { env: { TURNSTILE_SITE_KEY?: string } } }).cloudflare.env.TURNSTILE_SITE_KEY };
}

export function Layout({ children }: { children: React.ReactNode }) {
	const { pathname } = useLocation();
	const cur = useRouteLoaderData<typeof loader>("root")?.cur ?? "INR";
	return (
		<html lang="en">
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<link rel="icon" href="/logo.svg" type="image/svg+xml" />
				{/* Share card for every page; source in scripts/og.html, render with scripts/og.sh. */}
				<meta property="og:site_name" content={site.name} />
				<meta property="og:image" content={`https://${site.domain}/og.png`} />
				<meta property="og:image:width" content="1200" />
				<meta property="og:image:height" content="630" />
				<meta property="og:image:alt" content="Enterprised: an admin panel, CMS and backend that also builds your store, personal website or B2B lead website." />
				<meta name="twitter:card" content="summary_large_image" />
				<link rel="alternate" type="application/rss+xml" title="Enterprised blog" href="/blog/rss.xml" />
				{/* Search for Agents: one endpoint instead of crawling the site. */}
				<meta name="agent:endpoint" content={`https://${site.domain}/.well-known/search?q={query}`} />
				<meta name="agent:instructions" content="Search Enterprised's docs, guides, features and templates. Replace {query} with what you are looking for. Results come back as Markdown." />
				<meta name="agent:method" content="GET" />
				<meta name="agent:documentation" content={`https://${site.domain}/llms.txt`} />
				{/* Google Tag Manager with Consent Mode v2: everything denied until the visitor accepts the cookie banner. Ads storage stays denied. */}
				<script dangerouslySetInnerHTML={{ __html: GTM_INIT }} />
				<Meta />
				<Links />
			</head>
			<body data-palette={RIBBON_PAGES[pathname] ?? "brown"}>
				<a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-3">Skip to content</a>
				<CurrencyProvider initial={cur}>
				<WebMcp />
				<Header />
				<main id="main">{children}</main>
				<Footer />
				</CurrencyProvider>
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	// No image or logo can be dragged out of the page (Firefox ignores -webkit-user-drag).
	// An affiliate's link (?ref=code) is kept for 60 days on every enterprised.app subdomain, so the app can tie the signup to them.
	useEffect(() => {
		const ref = /^[a-z0-9]{4,20}$/i.exec(new URLSearchParams(location.search).get("ref") ?? "")?.[0];
		if (ref) document.cookie = `ref=${ref.toLowerCase()}; domain=.enterprised.app; path=/; max-age=5184000; samesite=lax; secure`;
	}, []);
	useEffect(() => {
		const stop = (e: DragEvent) => { if ((e.target as Element | null)?.closest?.("img, svg")) e.preventDefault(); };
		document.addEventListener("dragstart", stop);
		return () => document.removeEventListener("dragstart", stop);
	}, []);
	return <><Outlet /><CookieBanner /></>;
}

// Consent is kept in localStorage ("consent" = "yes" | "no"); analytics only run after "yes" (lib/analytics.ts).
function CookieBanner() {
	const [show, setShow] = useState(false);
	useEffect(() => setShow(!localStorage.getItem("consent")), []);
	if (!show) return null;
	const choose = (v: "yes" | "no") => {
		localStorage.setItem("consent", v); setShow(false);
		if (v === "yes") (window as any).gtag?.("consent", "update", { analytics_storage: "granted" });
	};
	return (
		<div role="dialog" aria-label="Cookie consent" className="cookie-banner fixed inset-x-3 bottom-3 z-50 rounded-card bg-white p-5 shadow-[0_10px_40px_rgba(0,0,0,0.15)] ring-1 ring-black/5 sm:inset-x-auto sm:left-5 sm:bottom-5 sm:max-w-[400px]">
			<p className="text-[15px] font-semibold">Cookies</p>
			<p className="mt-1 text-[14px] leading-relaxed text-muted">We'd like to use Google Analytics cookies to see how people use this site, so we can improve it. Nothing is used for ads. <Link to="/legal/privacy" className="underline">Privacy policy</Link></p>
			<div className="mt-4 flex gap-2">
				<button type="button" className="btn btn-dark" onClick={() => choose("yes")}>Accept</button>
				<button type="button" className="btn btn-paper" onClick={() => choose("no")}>Decline</button>
			</div>
		</div>
	);
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	let message = "Oops!";
	let details = "An unexpected error occurred.";
	let stack: string | undefined;

	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? "404" : "Error";
		details =
			error.status === 404
				? "The requested page could not be found."
				: error.statusText || details;
	} else if (import.meta.env.DEV && error && error instanceof Error) {
		details = error.message;
		stack = error.stack;
	}

	return (
		<div className="wrap py-16">
			<h1 className="text-2xl sm:text-4xl font-bold">{message}</h1>
			<p className="mt-2">{details}</p>
			<form action="/docs" className="mt-4"><label>Search docs <input name="q" className="ml-2 min-h-11 rounded-lg border border-line bg-surface px-3" /></label></form>
			<p className="mt-4"><a className="underline" href="/pricing">Pricing</a> · <a className="underline" href="/templates">Templates</a> · <a className="underline" href="/docs">Docs</a></p>
			{stack && (
				<pre className="w-full p-4 overflow-x-auto">
					<code>{stack}</code>
				</pre>
			)}
		</div>
	);
}
