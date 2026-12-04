import { render } from "./docs.server";

const files = import.meta.glob("../../content/blog/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export type Post = { slug: string; title: string; description: string; date: string; author: string; body: string };

export const posts: Post[] = Object.entries(files).map(([path, src]) => {
	const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;
	const fm: Record<string, string> = {};
	for (const l of m[1].split("\n")) { const i = l.indexOf(":"); fm[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
	return { slug: path.replace(/^.*\/|\.md$/g, ""), title: fm.title, description: fm.description, date: fm.date, author: fm.author, body: m[2] };
}).sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

// Body HTML with embeds: write <div data-embed="calculator|cta|plans"></div> in a post's Markdown; a CTA is added
// before the third section when the post doesn't place one itself. The page swaps these placeholders for components.
// A paragraph made only of links ("[Start free](…) or [See pricing](…)") becomes a row of buttons: the first dark, the rest outlined.
const buttonRows = (html: string) => html.replace(/<p>((?:\s*(?:or|and|·|,|\.)?\s*<a [^>]+>[^<]+<\/a>)+)\s*\.?\s*<\/p>/g, (_, inner: string) => {
	let n = 0;
	const btns = [...inner.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(([, href, text]) =>
		`<a href="${href}" class="btn ${n++ ? "btn-paper" : "btn-dark"}">${text}</a>`);
	return `<p class="btn-row">${btns.join("")}</p>`;
});

export function renderPost(body: string) {
	const { html, toc } = render(body);
	let out = buttonRows(html);
	if (!/data-embed="cta"/.test(out)) {
		let n = 0;
		out = out.replace(/<h2 id=/g, (h) => (++n === 3 ? `<div data-embed="cta"></div>${h}` : h));
	}
	return { html: out, toc: toc.filter((t) => !/frequently asked questions/i.test(t.text)) };
}

// "## Frequently asked questions" with "### Question" + answer paragraphs → FAQPage JSON-LD.
export function faqOf(body: string) {
	const sec = body.split(/^## Frequently asked questions\s*$/m)[1];
	if (!sec) return [];
	return sec.split(/^### /m).slice(1).map((b) => {
		const [q, ...rest] = b.split("\n");
		return { q: q.trim(), a: rest.join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "").replace(/\s+/g, " ").trim() };
	}).filter((f) => f.a);
}

// Related posts by shared words in title and description (no tags to maintain).
const STOP = new Set("a an and are as at be by for from how in is it of on or the to what with your you india indian online store stores 2026 vs".split(" "));
const words = (p: Post) => new Set(`${p.title} ${p.description}`.toLowerCase().match(/[a-z]+/g)!.filter((w) => w.length > 2 && !STOP.has(w)));
export function relatedTo(slug: string, n = 3) {
	const me = getPost(slug)!, mine = words(me);
	return posts.filter((p) => p.slug !== slug)
		.map((p) => ({ p, score: [...words(p)].filter((w) => mine.has(w)).length }))
		.sort((a, b) => b.score - a.score || b.p.date.localeCompare(a.p.date))
		.slice(0, n).map(({ p }) => ({ slug: p.slug, title: p.title, description: p.description }));
}

// Minutes to read at ~220 words a minute.
export const readingTime = (body: string) => Math.max(2, Math.round(body.split(/\s+/).length / 220));
