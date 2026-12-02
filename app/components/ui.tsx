import { useState, type ReactNode, type ComponentProps } from "react";
import { Link } from "react-router";

export function Button({
	href,
	variant = "primary",
	size,
	children,
	...rest
}: { href: string; variant?: "primary" | "secondary" | "light" | "ghost"; size?: "lg"; children: ReactNode } & Omit<ComponentProps<"a">, "href">) {
	const cls = `btn ${size ? "btn-lg " : ""}btn-${variant === "primary" ? "dark" : variant === "secondary" ? "paper" : variant}`;
	const external = /^https?:/.test(href);
	return external ? (
		<a href={href} className={cls} {...rest}>{children}</a>
	) : (
		<Link to={href} className={cls}>{children}</Link>
	);
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
	return (
		<Link to={href} className="font-semibold text-accent-text underline-offset-4 hover:underline">
			{children} <span aria-hidden>→</span>
		</Link>
	);
}

const tones = { gray: "bg-surface", purple: "bg-[#f3e8ff]", orange: "bg-[#ffeadd]", sand: "bg-[#f1ebe6]", white: "border border-line bg-white" };
export function Card({ children, className = "", tone = "gray" }: { children: ReactNode; className?: string; tone?: keyof typeof tones }) {
	return <div className={`rounded-card p-4 sm:p-6 ${tones[tone]} ${className}`}>{children}</div>;
}

// UPI, COD, GST, WhatsApp, Razorpay... Text label, so meaning never relies on colour.
export function Chip({ children }: { children: ReactNode }) {
	return <span className="inline-flex items-center rounded-full bg-black/[0.06] px-3 py-0.5 text-sm font-medium">{children}</span>;
}

const calloutStyle = {
	info: ["bg-info-bg", "Note"],
	tip: ["bg-success-bg", "Tip"],
	warning: ["bg-warn-bg", "Warning"],
} as const;

export function Callout({ variant = "info", children }: { variant?: keyof typeof calloutStyle; children: ReactNode }) {
	const [bg, label] = calloutStyle[variant];
	return (
		<aside className={`rounded-card border border-line p-4 ${bg}`}>
			<strong>{label}: </strong>
			{children}
		</aside>
	);
}

// Native <details>: keyboard accessible, works without JS. Pass `name` for one-open-at-a-time.
export function Accordion({ items, name }: { items: { q: string; a: ReactNode }[]; name?: string }) {
	return (
		<div className="divide-y divide-white rounded-card bg-surface">
			{items.map((it) => (
				<details key={it.q} name={name} className="group p-4">
					<summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold">
						{it.q}
						<span aria-hidden className="transition-transform group-open:rotate-45">+</span>
					</summary>
					<div className="pt-2 text-muted">{it.a}</div>
				</details>
			))}
		</div>
	);
}

// Rows scroll horizontally on mobile; first column sticks.
export function ComparisonTable({ head, rows }: { head: string[]; rows: string[][] }) {
	return (
		<div className="overflow-x-auto rounded-card border border-line" tabIndex={0} role="region" aria-label="Plan comparison">
			<table className="w-full min-w-[640px] border-collapse text-left tabular">
				<thead>
					<tr>{head.map((h, i) => (
						<th key={h} scope="col" className={`border-b border-line bg-surface p-3 ${i === 0 ? "sticky left-0" : ""}`}>{h}</th>
					))}</tr>
				</thead>
				<tbody>
					{rows.map((r) => (
						<tr key={r[0]}>{r.map((c, i) =>
							i === 0 ? (
								<th key={i} scope="row" className="sticky left-0 border-b border-line bg-surface p-3 font-medium">{c}</th>
							) : (
								<td key={i} className="border-b border-line p-3">{c}</td>
							),
						)}</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

export function CodeBlock({ code, lang }: { code: string; lang: string }) {
	const [done, setDone] = useState(false);
	return (
		<figure className="overflow-hidden rounded-card border border-line bg-surface">
			<figcaption className="flex items-center justify-between border-b border-line px-3 py-1 text-sm text-muted">
				{lang}
				<button
					type="button"
					className="min-h-11 px-2 font-semibold text-accent-text"
					onClick={() => navigator.clipboard.writeText(code).then(() => setDone(true))}
				>
					{done ? "Copied" : "Copy"}
				</button>
			</figcaption>
			<pre className="overflow-x-auto p-4 text-sm"><code>{code}</code></pre>
		</figure>
	);
}
