import { source } from "~/lib/source";
import { DOCS } from "~/lib/layout.shared";

export function loader() {
	const urls = [`${DOCS}/`, ...source.getPages().map((p) => `${DOCS}${p.url}`)];
	return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${u}</loc><lastmod>2026-12-02</lastmod></url>`).join("")}</urlset>`, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=300" } });
}
