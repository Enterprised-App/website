import { useEffect, useRef, useState } from "react";
import { useRouteLoaderData } from "react-router";
import { Select } from "./ui";

export type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "textarea" | "select" | "url"; required?: boolean; options?: string[] };

// Posts to /api/form with Turnstile token + honeypot. Never sends form text to analytics.
export function ApiForm({ kind, fields, submit = "Send", extra }: { kind: string; fields: Field[]; submit?: string; extra?: Record<string, string> }) {
	const root = useRouteLoaderData("root") as { turnstileSiteKey?: string } | undefined;
	const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
	const [msg, setMsg] = useState("");
	const tsRef = useRef<HTMLDivElement>(null);
	const siteKey = root?.turnstileSiteKey;

	useEffect(() => {
		if (!siteKey || !tsRef.current) return undefined;
		const s = document.createElement("script");
		s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
		s.async = true;
		s.onload = () => (window as any).turnstile?.render(tsRef.current, { sitekey: siteKey });
		document.head.appendChild(s);
		return () => { s.remove(); };
	}, [siteKey]);

	async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setState("sending");
		const form = e.currentTarget; // gone from the event after the await
		const fd = new FormData(form);
		fd.set("kind", kind);
		for (const [k, v] of Object.entries(extra ?? {})) fd.set(k, v);
		try {
			const r = await fetch("/api/form", { method: "POST", body: fd });
			const j = (await r.json()) as { ok: boolean; error?: string };
			if (j.ok) { setState("ok"); form.reset(); } else { setState("error"); setMsg(j.error ?? "Something went wrong."); }
		} catch { setState("error"); setMsg("Could not reach the server. Please try again."); }
	}

	if (state === "ok") return <p role="status" className="rounded-card bg-success-bg p-4 font-medium">Thanks. We have your message and will reply by email.</p>;
	const input = "mt-1 block min-h-11 w-full rounded-lg border border-line bg-surface px-3";
	return (
		<form onSubmit={onSubmit} className="grid gap-4">
			{fields.map((f) => (
				<label key={f.name} className="block font-medium">
					{f.label}{f.required ? "" : " (optional)"}
					{f.type === "textarea" ? <textarea name={f.name} required={f.required} rows={4} className={input} />
					: f.type === "select" ? <Select name={f.name} label={f.label} required={f.required} options={f.options!.map((o) => [o, o] as [string, string])} className="mt-1" />
					: <input name={f.name} type={f.type ?? "text"} required={f.required} className={input} />}
				</label>
			))}
			<input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
			{siteKey && <div ref={tsRef} />}
			<button disabled={state === "sending"} className="inline-flex min-h-11 items-center justify-center btn btn-dark px-5  disabled:opacity-60">{state === "sending" ? "Sending…" : submit}</button>
			{state === "error" && <p role="alert" className="font-medium text-red-700 dark:text-red-300">{msg}</p>}
		</form>
	);
}
