import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { RootProvider } from "fumadocs-ui/provider/react-router";
import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
	{ rel: "icon", href: "/logo.svg", type: "image/svg+xml" },
	{ rel: "preload", href: "/fonts/inter-latin.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
	{ rel: "preload", href: "/fonts/inter-latin-ext.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
];

export function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				{/* Same share card as the marketing site (scripts/og.html there). */}
				<meta property="og:site_name" content="Enterprised Docs" />
				<meta property="og:image" content="https://enterprised.app/og.png" />
				<meta property="og:image:width" content="1200" />
				<meta property="og:image:height" content="630" />
				<meta name="twitter:card" content="summary_large_image" />
				<Meta />
				<Links />
			</head>
			<body className="flex min-h-screen flex-col">
				<RootProvider>{children}</RootProvider>
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	const notFound = isRouteErrorResponse(error) && error.status === 404;
	return (
		<main className="mx-auto max-w-xl p-8 text-center">
			<h1 className="text-3xl font-semibold">{notFound ? "Page not found" : "Something went wrong"}</h1>
			<p className="mt-2 text-fd-muted-foreground">{notFound ? "That docs page does not exist." : "Please try again."}</p>
			<a className="btn btn-dark mt-6" href="/docs">Back to the docs</a>
		</main>
	);
}
