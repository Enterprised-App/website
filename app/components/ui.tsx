import { useEffect, useId, useRef, useState, type ReactNode, type ComponentProps } from "react";
import { Link } from "react-router";
import { GeistChevronRight } from "./icons/geist";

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

// "Join our Discord community": replaces every "book a call" button on the site.
export function DiscordButton({ variant = "secondary", size, children = "Join our Discord community" }: { variant?: "primary" | "secondary" | "light" | "ghost"; size?: "lg"; children?: ReactNode }) {
	return <Button href="https://discord.gg/DUxdcCmG73" variant={variant} size={size} target="_blank" rel="noopener"><span className="inline-flex items-center gap-2"><img src="/logos/discord.svg" alt="" className="size-5" />{children}</span></Button>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
	return (
		<Link to={href} className="inline-flex items-center gap-1 font-semibold text-accent-text underline-offset-4 hover:underline">
			{children} <GeistChevronRight className="size-3.5 shrink-0" />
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
				<details key={it.q} name={name} className="acc group px-6 py-5 md:px-8 md:py-6">
					<summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-6 text-[18px] font-semibold leading-snug md:text-[21px] [&::-webkit-details-marker]:hidden">
						{it.q}
						<span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-2xl leading-none transition-transform duration-300 ease-out group-open:rotate-45">+</span>
					</summary>
					<div className="pt-3 text-[16px] leading-relaxed text-muted md:text-[18px]">{it.a}</div>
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

// Custom dropdown (replaces the native <select>): button + listbox with keyboard support.
// Renders a hidden input so it still posts with plain forms.
export function Select({ name, label, options, defaultValue, onChange, required, className = "" }: {
	name?: string; label: string; options: [string, string][]; defaultValue?: string; onChange?: (value: string) => void; required?: boolean; className?: string;
}) {
	const id = useId();
	const [open, setOpen] = useState(false);
	const [value, setValue] = useState(defaultValue ?? options[0][0]);
	const [active, setActive] = useState(0);
	const root = useRef<HTMLDivElement>(null);
	const list = useRef<HTMLUListElement>(null);
	const current = options.find(([v]) => v === value) ?? options[0];

	useEffect(() => {
		if (!open) return undefined;
		const away = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
		document.addEventListener("mousedown", away);
		return () => document.removeEventListener("mousedown", away);
	}, [open]);
	useEffect(() => { if (open) list.current?.focus(); }, [open]);

	const pick = (v: string) => { setValue(v); setOpen(false); onChange?.(v); root.current?.querySelector("button")?.focus(); };
	const openList = () => { setActive(Math.max(0, options.findIndex(([v]) => v === value))); setOpen(true); };

	return (
		<div ref={root} className={`relative ${className}`}>
			{name && <input type="hidden" name={name} value={value} required={required} />}
			<button type="button" id={`${id}-btn`} aria-haspopup="listbox" aria-expanded={open} aria-label={`${label}: ${current[1]}`}
				onClick={() => (open ? setOpen(false) : openList())}
				onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); openList(); } }}
				className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg bg-surface px-3 text-left font-normal">
				<span>{current[1]}</span>
				<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}><path d="M5 8l5 5 5-5" /></svg>
			</button>
			{open && (
				<ul ref={list} role="listbox" tabIndex={-1} aria-labelledby={`${id}-btn`} aria-activedescendant={`${id}-o${active}`}
					onKeyDown={(e) => {
						if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(options.length - 1, a + 1)); }
						else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
						else if (e.key === "Home") { e.preventDefault(); setActive(0); }
						else if (e.key === "End") { e.preventDefault(); setActive(options.length - 1); }
						else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(options[active][0]); }
						else if (e.key === "Escape") { e.preventDefault(); setOpen(false); root.current?.querySelector("button")?.focus(); }
						else if (e.key === "Tab") setOpen(false);
					}}
					className="absolute z-30 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white p-1 shadow-float outline-none">
					{options.map(([v, l], i) => (
						<li key={v} id={`${id}-o${i}`} role="option" aria-selected={v === value} onMouseEnter={() => setActive(i)} onClick={() => pick(v)}
							className={`flex min-h-10 cursor-pointer items-center justify-between rounded-md px-3 ${i === active ? "bg-black/[0.06]" : ""}`}>
							{l}{v === value && <span aria-hidden>✓</span>}
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
