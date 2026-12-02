import { DOCS } from "~/lib/layout.shared";

export function loader() {
	return new Response(`User-agent: *\nAllow: /\nSitemap: ${DOCS}/sitemap.xml\n`, { headers: { "content-type": "text/plain" } });
}
