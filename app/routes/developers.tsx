// /developers: what a developer (or their agent) can use today, and the backend SDK we are building.
// Only the MCP server, tokens, Claude in the admin and Backblaze storage are live; the SDK section says "in development".
import type { Route } from "./+types/developers";
import { site } from "../config/site";
import { AgentSetup } from "../components/agent-setup";
import { Eyebrow } from "../components/bits";
import { Heading } from "../components/compare-ui";
import { Button, TextLink } from "../components/ui";
import { JsonLd, faqLd } from "../lib/seo";

const url = `https://${site.domain}/developers`;
const title = "Ecommerce backend for developers and their agents";
const description = "Connect Claude Code, Cursor or any MCP client to your Enterprised store, run it from your agent, and keep files in your own storage. A backend SDK is in development.";

export const meta = (_: Route.MetaArgs) => [
	{ title: `${title} | ${site.name}` },
	{ name: "description", content: description },
	{ tagName: "link", rel: "canonical", href: url },
];

const today: [string, string, string][] = [
	["MCP server", "List your stores, read and change each store's code and publish it from Claude Code, Cursor or any MCP client.", "https://docs.enterprised.app/docs/developers/mcp-server"],
	["Agent tokens", "Create a token per device at app.enterprised.app/agent. Each one is shown once and can be revoked.", "https://app.enterprised.app/agent"],
	["Claude and Codex in your admin", "Connect your own Claude or OpenAI key and ask the Assistant page to change your store.", "/integrations/claude"],
	["Your own file storage", "Uploads use Enterprised storage by default. Connect a Backblaze B2 bucket to keep new files in your own account.", "/integrations/backblaze-b2"],
];

const sdk = [
	"Your own tables, with a schema that checks every write",
	"Server functions: queries that read, and mutations that change data all at once or not at all",
	"Live queries: your app updates the moment the data behind it changes",
	"End-to-end types, so a wrong field name or argument fails before it ships",
	"A generated admin panel to browse and edit your data and run your functions",
	"Hosted on Enterprised's Cloudflare compute, next to your store",
];

const faq = [
	{ q: "What is Enterprised for developers?", a: "Enterprised is an admin panel, CMS and backend for your website. Developers and their agents can run a store from Claude Code, Cursor or any MCP client through the Enterprised MCP server." },
	{ q: "How do I connect my agent?", a: "Create a token at app.enterprised.app/agent, then add the MCP server at https://app.enterprised.app/mcp with the header Authorization: Bearer and your token. In Claude Code that is one claude mcp add command." },
	{ q: "Can I use Enterprised as the backend for my own app?", a: "Not yet. A backend SDK with your own tables, server functions, live queries and a generated admin panel is in development. Today you can run your store from your agent through the MCP server." },
	{ q: "Where are my uploaded files stored?", a: "In Enterprised storage on Cloudflare by default. You can connect your own Backblaze B2 bucket in Integrations, and new uploads go there with the same links." },
	{ q: "Is there a REST API?", a: "A public store API is being written and is not documented yet. The MCP server is the supported way to work with your stores from code today." },
];

export default function Developers() {
	const ld = { "@context": "https://schema.org", "@type": "WebPage", name: title, url, description };
	return (
		<article className="mx-auto max-w-[960px] px-4 py-10 md:py-16">
			<JsonLd data={ld} /><JsonLd data={faqLd(faq)} />
			<Eyebrow>Developers</Eyebrow>
			<h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
			<p className="mt-4 max-w-2xl text-lg">Enterprised is the ecommerce backend for developers who work with agents. Connect Claude Code, Cursor or any MCP client to your store in one command, then ask it to build pages, change your theme or publish. Your admin panel, CMS and storefront stay in one place.</p>

			<div className="mt-8"><AgentSetup /></div>

			<Heading title="What you can use today" />
			<ul className="grid gap-3 md:grid-cols-2">
				{today.map(([name, text, href]) => (
					<li key={name} className="rounded-2xl border border-[#e6dfdb] bg-white p-5">
						<h3 className="text-[17px] font-medium">{name}</h3>
						<p className="mt-1 text-muted">{text}</p>
						<TextLink href={href}>Learn more</TextLink>
					</li>
				))}
			</ul>

			<Heading title="Enterprised as your app's backend (in development)" sub="We are building an SDK so your own apps can use Enterprised as their backend, with a dashboard generated for you. It is not available yet." />
			<ul className="list-disc space-y-1 pl-5">{sdk.map((s) => <li key={s}>{s}</li>)}</ul>
			<p className="mt-3 text-muted">Want early access? <TextLink href="/contact">Tell us what you would build</TextLink> or join the <TextLink href={site.discordUrl}>Discord community</TextLink>.</p>

			<Heading title="Related" />
			<ul className="space-y-1">
				<li><TextLink href="/integrations">All integrations</TextLink>: payments, shipping, AI and storage</li>
				<li><TextLink href="/features">Features</TextLink>: what the admin and storefront do</li>
				<li><TextLink href="/pricing">Pricing</TextLink>: per order, never a percentage of sales</li>
				<li><TextLink href="https://docs.enterprised.app/docs/developers/mcp-server">MCP server docs</TextLink>: tokens, clients and tools</li>
			</ul>

			<div className="mt-10 flex flex-wrap gap-3">
				<Button href={site.signupUrl} size="lg">Start free trial</Button>
				<Button href="https://docs.enterprised.app/docs/developers/mcp-server" variant="secondary" size="lg">Read the MCP docs</Button>
			</div>

			<Heading title="Frequently asked questions" />
			<div className="space-y-2">{faq.map((f) => <details key={f.q} className="rounded-xl border border-[#e6dfdb] bg-white p-4"><summary className="cursor-pointer font-medium">{f.q}</summary><p className="mt-2 text-muted">{f.a}</p></details>)}</div>
		</article>
	);
}
