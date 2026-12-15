import type { Route } from "./+types/docs-changelog";
import { site } from "../config/site";
export const meta = (_: Route.MetaArgs) => [{ title: `Docs changelog | ${site.name}` }];
export default function C() {
	return <section className="section wrap prose-w"><h1 className="text-2xl sm:text-4xl font-bold">Docs changelog</h1>
		<ul className="mt-4 list-disc pl-5"><li><strong>15 Dec 2026</strong>: The owner API and MCP tools now cover the whole store. <a className="underline" href="https://docs.enterprised.app/docs/developers/ai-agents">Building with AI agents</a> and <a className="underline" href="https://docs.enterprised.app/docs/developers/api-reference">API reference</a>.</li><li><strong>15 Dec 2026</strong>: Cash on delivery, GST invoices, delivery charges, stock counts and refunds. <a className="underline" href="https://docs.enterprised.app/docs/orders-and-shipping/order-lifecycle">Order lifecycle</a>.</li><li><strong>15 Dec 2026</strong>: Store dashboards can be customised, and new orders appear while they are open. <a className="underline" href="https://docs.enterprised.app/docs/getting-started/customise-your-dashboard">Customise your dashboard</a>.</li><li><strong>2 Dec 2026</strong>: Docs launched. Three full articles, the rest are drafts.</li></ul>
		<p className="mt-4"><a className="underline" href="/docs/changelog.xml">RSS feed</a></p></section>;
}
