import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { site } from "../config/site";
import { track } from "../lib/analytics";

type Hit = { slug: string; title: string; group: string; text: string };
let index: Hit[] | null = null;
async function load() { return (index ??= await (await fetch("/docs/search.json")).json()); }

// Static JSON index searched in the browser: no server. ponytail: substring match; swap for Pagefind/MiniSearch if the docs outgrow it.
function useSearch(q: string) {
	const [hits, setHits] = useState<Hit[]>([]);
	useEffect(() => {
		if (q.length < 2) return setHits([]);
		load().then((all) => {
			const w = q.toLowerCase().split(/\s+/);
			const r = all!.filter((h) => w.every((x) => (h.title + " " + h.text).toLowerCase().includes(x))).slice(0, 8);
			setHits(r);
		});
	}, [q]);
	return hits;
}

export function DocsSearchBox() {
	return <button type="button" onClick={() => window.dispatchEvent(new Event("open-search"))} className="flex min-h-11 w-full items-center justify-between rounded-full border border-line bg-surface px-4 text-muted">Search docs <kbd className="text-sm">Ctrl K</kbd></button>;
}

export function SearchPalette() {
	const [open, setOpen] = useState(false);
	const [q, setQ] = useState("");
	const hits = useSearch(q);
	const nav = useNavigate();
	const ref = useRef<HTMLDialogElement>(null);
	useEffect(() => {
		const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(true); } };
		const o = () => setOpen(true);
		addEventListener("keydown", k); addEventListener("open-search", o);
		return () => { removeEventListener("keydown", k); removeEventListener("open-search", o); };
	}, []);
	useEffect(() => { open ? ref.current?.showModal() : ref.current?.close(); }, [open]);
	useEffect(() => { if (q.length >= 2) { const id = setTimeout(() => track(hits.length ? "docs_search" : "docs_zero_results", { results: hits.length }), 800); return () => clearTimeout(id); } }, [q, hits.length]);
	return (
		<dialog ref={ref} onClose={() => setOpen(false)} className="m-auto w-[min(90vw,40rem)] rounded-card border border-line bg-bg p-4 text-ink backdrop:bg-black/40">
			<label className="sr-only" htmlFor="dq">Search documentation</label>
			<input id="dq" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search docs" className="min-h-11 w-full rounded-lg border border-line bg-surface px-3"
				onKeyDown={(e) => { if (e.key === "Enter" && hits[0]) { setOpen(false); nav(`/docs/${hits[0].slug}`); } }} />
			<ul className="mt-2">{hits.map((h) => <li key={h.slug}><Link onClick={() => setOpen(false)} to={`/docs/${h.slug}`} className="block rounded-lg p-2 hover:bg-surface"><strong>{h.title}</strong> <span className="text-sm text-muted">{h.group}</span><br /><span className="text-sm text-muted">{h.text.slice(0, 110)}</span></Link></li>)}</ul>
			{q.length >= 2 && !hits.length && <p className="p-2">No results. <a className="underline" href={`mailto:${site.supportEmail}`}>Contact support</a>.</p>}
		</dialog>
	);
}

export function Feedback({ page }: { page: string }) {
	const [s, setS] = useState<"" | "yes" | "no" | "sent">("");
	const [text, setText] = useState("");
	const send = (helpful: string, missing = "") => {
		track("docs_feedback", { page, helpful });
		const fd = new FormData(); fd.set("kind", "docs_feedback"); fd.set("page", page); fd.set("helpful", helpful); fd.set("message", missing);
		fetch("/api/form", { method: "POST", body: fd }).catch(() => {});
	};
	if (s === "sent" || s === "yes") return <p role="status">Thanks for the feedback.</p>;
	return (
		<div className="rounded-card border border-line p-4"><p className="font-semibold">Was this helpful?</p>
			<div className="mt-2 flex gap-2">
				<button className="min-h-11 rounded-full border border-line px-4" onClick={() => { setS("yes"); send("yes"); }}>Yes</button>
				<button className="min-h-11 rounded-full border border-line px-4" onClick={() => setS("no")}>No</button></div>
			{s === "no" && <div className="mt-3"><label>What was missing?<textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} className="mt-1 block w-full rounded-lg border border-line bg-surface p-2" /></label>
				<button className="mt-2 min-h-11 btn btn-dark px-4 " onClick={() => { send("no", text); setS("sent"); }}>Send</button></div>}
		</div>
	);
}

export function CopyMarkdown({ md }: { md: string }) {
	const [d, setD] = useState(false);
	return <button className="min-h-11 rounded-full border border-line px-4 text-sm" onClick={() => navigator.clipboard.writeText(md).then(() => setD(true))}>{d ? "Copied" : "Copy page as Markdown"}</button>;
}
