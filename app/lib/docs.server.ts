import { marked } from "marked";

const files = import.meta.glob("../../content/docs/**/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export type Doc = { slug: string; title: string; description: string; group: string; order: number; lastReviewed: string; tags: string[]; raw: string; body: string };

function parse(path: string, src: string): Doc {
	const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;
	const fm: Record<string, string> = {};
	for (const l of m[1].split("\n")) { const i = l.indexOf(":"); fm[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
	return {
		slug: path.replace(/^.*content\/docs\//, "").replace(/\.md$/, ""),
		title: fm.title, description: fm.description, group: fm.group, order: Number(fm.order),
		lastReviewed: fm.lastReviewed, tags: fm.tags.replace(/[[\]]/g, "").split(",").map((s) => s.trim()),
		raw: src, body: m[2],
	};
}

const groupOrder = ["Getting started","Payments","GST and invoices","Orders and shipping","Sell and market","Email and WhatsApp","Migrate from Shopify","Data and backups","Account and billing","Developers","Trust"];
export const docs = Object.entries(files).map(([p, s]) => parse(p, s))
	.sort((a, b) => groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group) || a.order - b.order);

export const getDoc = (slug: string) => docs.find((d) => d.slug === slug);
export const tree = groupOrder.map((g) => ({ group: g, pages: docs.filter((d) => d.group === g).map((d) => ({ slug: d.slug, title: d.title })) }));

const slugify = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function render(body: string) {
	const toc: { id: string; text: string }[] = [];
	let html = marked.parse(body, { async: false }) as string;
	html = html.replace(/<h2>(.*?)<\/h2>/g, (_, t) => { const id = slugify(t); toc.push({ id, text: t.replace(/<[^>]+>/g, "").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&amp;/g, "&") }); return `<h2 id="${id}">${t}</h2>`; });
	html = html.replace(/<blockquote>\s*<p>\[!(NOTE|TIP|WARNING)\]\s*/g, (_, k: string) => `<blockquote data-callout="${k.toLowerCase()}"><p><strong>${k[0] + k.slice(1).toLowerCase()}: </strong>`);
	return { html, toc };
}
