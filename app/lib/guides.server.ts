// Guides: /guides/<slug>, written as Markdown in content/guides (same front matter as blog posts, plus an optional seoTitle).
const files = import.meta.glob("../../content/guides/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export type Guide = { slug: string; title: string; seoTitle: string; description: string; date: string; author: string; body: string };

export const guides: Guide[] = Object.entries(files).map(([path, src]) => {
	const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;
	const fm: Record<string, string> = {};
	for (const l of m[1].split("\n")) { const i = l.indexOf(":"); fm[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
	return { slug: path.replace(/^.*\/|\.md$/g, ""), title: fm.title, seoTitle: fm.seoTitle || fm.title, description: fm.description, date: fm.date, author: fm.author, body: m[2] };
}).sort((a, b) => b.date.localeCompare(a.date));

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
