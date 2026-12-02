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
export const renderPost = (body: string) => render(body).html;
