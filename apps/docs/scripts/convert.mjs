// One-off: converts ../../content/docs/**/*.md into Fumadocs MDX + meta.json files.
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve("../../content/docs");
const OUT = path.resolve("content/docs");
const GROUPS = ["Getting started","Payments","GST and invoices","Orders and shipping","Sell and market","Email and WhatsApp","Migrate from Shopify","Data and backups","Account and billing","Developers","Trust"];
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const MARKETING = "https://enterprised.app";

const CALLOUT = { NOTE: "info", TIP: "idea", WARNING: "warn" };

function convertBody(body) {
	// > [!NOTE]\n> text  ->  <Callout type="info">text</Callout>
	body = body.replace(/^> \[!(NOTE|TIP|WARNING)\]\n((?:>.*\n?)+)/gm, (_, k, rest) => {
		const text = rest.split("\n").map((l) => l.replace(/^>\s?/, "")).join("\n").trim();
		return `<Callout type="${CALLOUT[k]}">\n${text}\n</Callout>\n`;
	});
	// links to the marketing site pages
	body = body.replace(/\]\(\/(pricing|themes|gst|migrate[a-z-]*|integrations|contact|about|legal\/[a-z]+)\)/g, `](${MARKETING}/$1)`);
	return body;
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
let count = 0;
for (const g of GROUPS) {
	const dir = path.join(SRC, slug(g));
	const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
	const pages = files.map((f) => {
		const raw = fs.readFileSync(path.join(dir, f), "utf8");
		const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
		const fm = Object.fromEntries(m[1].split("\n").map((l) => { const i = l.indexOf(":"); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
		return { file: f.replace(/\.md$/, ""), fm, body: m[2] };
	}).sort((a, b) => Number(a.fm.order) - Number(b.fm.order));
	fs.mkdirSync(path.join(OUT, slug(g)), { recursive: true });
	for (const p of pages) {
		const desc = p.fm.description.replace(/"/g, '\\"');
		const title = p.fm.title.replace(/"/g, '\\"');
		const mdx = `---\ntitle: "${title}"\ndescription: "${desc}"\n---\n\n_Last reviewed ${p.fm.lastReviewed}_\n\n${convertBody(p.body).trim()}\n`;
		fs.writeFileSync(path.join(OUT, slug(g), `${p.file}.mdx`), mdx);
		count++;
	}
	fs.writeFileSync(path.join(OUT, slug(g), "meta.json"), JSON.stringify({ title: g, pages: pages.map((p) => p.file) }, null, 2) + "\n");
}
fs.writeFileSync(path.join(OUT, "meta.json"), JSON.stringify({ pages: ["index", ...GROUPS.map(slug)] }, null, 2) + "\n");
fs.writeFileSync(path.join(OUT, "index.mdx"), `---
title: Documentation
description: Guides for sellers first, developers at the end.
---

Welcome to the Enterprised docs. They are written for sellers first. Developer docs are at the bottom and marked coming soon.

<Cards>
  <Card title="Create your store" href="/docs/getting-started/create-your-store" description="Start here." />
  <Card title="Connect Razorpay" href="/docs/payments/connect-razorpay" description="Take payments straight into your own account." />
  <Card title="Connect Cashfree" href="/docs/payments/connect-cashfree" description="Use Cashfree instead." />
  <Card title="Set up GST" href="/docs/gst-and-invoices/set-up-gst" description="HSN codes, tax split and invoices." />
  <Card title="Import from Shopify" href="/docs/migrate-from-shopify/run-the-importer" description="Bring products, customers and orders." />
  <Card title="Connect your domain" href="/docs/getting-started/connect-your-domain" description="Use your own domain on a paid plan." />
</Cards>

Need a hand? Email support or [book a free migration call](https://enterprised.app/migrate).
`);
console.log(count, "articles converted");
