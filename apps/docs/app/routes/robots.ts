import { DOCS } from "~/lib/layout.shared";

export function loader() {
	return new Response(`User-agent: *\nAllow: /\nSitemap: ${DOCS}/llms.txt\n`, { headers: { "content-type": "text/plain" } });
}
