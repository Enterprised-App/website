import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { GeistChevronRight } from "./icons/geist";

// Renders nothing when there is no real content. Dev placeholders sit behind a flag that is off in production.
export const SHOW_PLACEHOLDER_PROOF = false;
type Quote = { quote: string; name: string; store: string };
const devQuotes: Quote[] = [{ quote: "[TESTIMONIAL — replace]", name: "[NAME]", store: "[STORE]" }];
const devLogos = ["[LOGO — replace]"];
export function SocialProof({ quotes = [], logos = [] }: { quotes?: Quote[]; logos?: string[] }) {
	const q = quotes.length ? quotes : SHOW_PLACEHOLDER_PROOF ? devQuotes : [];
	const l = logos.length ? logos : SHOW_PLACEHOLDER_PROOF ? devLogos : [];
	if (!q.length && !l.length) return null;
	return (
		<section className="section wrap" aria-label="Customers">
			<div className="grid gap-4 md:grid-cols-3">{q.map((x) => <figure key={x.quote} className="rounded-card border border-line bg-surface p-6"><blockquote>{x.quote}</blockquote><figcaption className="mt-2 text-sm text-muted">{x.name}, {x.store}</figcaption></figure>)}</div>
			<ul className="mt-6 flex flex-wrap gap-6 text-muted">{l.map((x) => <li key={x}>{x}</li>)}</ul>
		</section>
	);
}

export function Section({ id, eyebrow, title, lead, children, dark }: { id?: string; eyebrow?: string; title: string; lead?: ReactNode; children: ReactNode; dark?: boolean }) {
	return (
		<section id={id} className={`section ${dark ? "bg-brand text-white" : ""}`}>
			<div className="mx-auto max-w-[960px] px-4">
				<div className="text-center">
					{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
					<h2 className="text-2xl sm:text-3xl font-medium md:text-4xl">{title}</h2>
					{lead && <p className={`mx-auto mt-3 max-w-2xl text-lg ${dark ? "text-white/70" : "text-muted"}`}>{lead}</p>}
				</div>
				<div className="mt-8">{children}</div>
			</div>
		</section>
	);
}

// Cycles through gateway names. All words share one grid cell, so width never shifts. Static when motion is reduced.
// Four grainy shapes (half-pill, circle, circle, half-pill) in the logo colours. Decorative.
export function Shapes({ className = "" }: { className?: string }) {
	return (
		<svg viewBox="0 0 400 400" aria-hidden className={className}>
			<defs>
				<filter id="grain" x="0" y="0" width="100%" height="100%">
					<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
					<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.45 0" result="g" />
					<feComposite in="g" in2="SourceGraphic" operator="in" result="gc" />
					<feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="gc" /></feMerge>
				</filter>
			</defs>
			<g filter="url(#grain)">
				<path d="M200 0H100a100 100 0 0 0 0 200h100z" fill="#ad54ff" />
				<circle cx="300" cy="100" r="92" fill="#ff4f01" />
				<circle cx="100" cy="300" r="92" fill="#111111" />
				<path d="M200 200h100a100 100 0 0 1 0 200H200z" fill="#ad54ff" />
			</g>
		</svg>
	);
}

// "Meet X" panel: soft rounded card, text on the left, shapes breaking out of the right edge.
export function MeetPanel({ name, line, text }: { name: string; line: string; text: string }) {
	return (
		<section className="section wrap">
			<div className="relative z-10 grid items-center gap-8 rounded-[28px] bg-[var(--panel)] p-8 md:grid-cols-2 md:p-14">
				<div>
					<h2 className="flex flex-wrap items-center gap-3 text-2xl sm:text-4xl lg:text-5xl">
						Meet
						<span className="inline-flex items-center gap-2 rounded-2xl bg-white px-3 py-1"><img src="/logo.svg" alt="" width="36" height="36" />{name}</span>
					</h2>
					<p className="mt-2 font-display text-2xl sm:text-4xl font-light tracking-tight lg:text-5xl">{line}</p>
					<p className="mt-6 max-w-md text-lg text-muted">{text}</p>
				</div>
				<Shapes className="mx-auto w-56 md:absolute md:-top-8 md:right-[-24px] md:mx-0 md:w-72 lg:w-[22rem]" />
			</div>
		</section>
	);
}

// Ribbon colours: index 0 is innermost on the left (merges into the footer), 3 outermost. Set per page by the palette (app.css).
const RIBBON = ["var(--rib-1)", "var(--rib-2)", "var(--rib-3)", "var(--rib-4)"];
const v = (i: number, c: string) => ({ "--i": i, "--c": c }) as React.CSSProperties;

// Goes inside a `.ribbon-zone` that holds the hero and an opaque panel the ribbon passes behind.
export function RibbonArt() {
	return (
		<div className="ribbon-art" aria-hidden>
			{RIBBON.map((c, i) => <div key={`r${i}`} className="rr" style={v(i, c)} />)}
			{RIBBON.map((_, i) => <div key={`l${i}`} className="rl" style={v(i, RIBBON[3 - i])} />)}
		</div>
	);
}

// Plain vertical stripes down the left edge, lined up with the curve above.
export function Rail() {
	return <div className="rail" aria-hidden>{RIBBON.map((_, i) => <i key={i} style={v(i, RIBBON[3 - i])} />)}</div>;
}

// "Learn [chip] [chip] More >" row under a section.
export function LearnRow({ links }: { links: [string, string][] }) {
	return (
		<div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
			<span className="text-muted">Learn</span>
			{links.slice(0, -1).map(([t, h]) => <a key={t} href={h} className="rounded-full border border-line bg-white px-3 py-1.5 hover:bg-black/5">{t}</a>)}
			<a href={links[links.length - 1][1]} className="inline-flex items-center gap-1 px-2 py-1.5 hover:underline">{links[links.length - 1][0]} <GeistChevronRight className="size-3.5 shrink-0" /></a>
		</div>
	);
}

export function StatTrio({ items }: { items: { big: string; text: string; href: string; cta: string }[] }) {
	return (
		<div className="grid gap-8 md:grid-cols-3">
			{items.map((s) => (
				<div key={s.big} className="border-t border-line pt-4">
					<p className="tabular font-display text-xl sm:text-3xl sm:text-5xl font-medium tracking-tight">{s.big}</p>
					<p className="mt-2">{s.text}</p>
					<a href={s.href} className="mt-3 inline-flex items-center gap-1 text-muted hover:text-ink">{s.cta} <GeistChevronRight className="size-3.5 shrink-0" /></a>
				</div>
			))}
		</div>
	);
}

export function ToolGrid({ tools }: { tools: string[] }) {
	return (
		<ul className="grid overflow-hidden rounded-card bg-surface grid-cols-2 lg:grid-cols-3">
			{tools.map((t) => <li key={t} className="flex min-h-14 items-center gap-3 border-b border-r border-white px-4 py-3 font-medium last:border-b-0"><span aria-hidden className="size-2 rounded-full bg-accent" />{t}</li>)}
		</ul>
	);
}

// Small label above a heading.
export function Eyebrow({ children }: { children: ReactNode }) {
	return <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#f3e8ff] px-3 py-1 text-sm font-medium text-[#6b21c8]"><span aria-hidden className="size-1.5 rounded-full bg-[#ad54ff]" />{children}</p>;
}

// Pills that gently bob around the hero. Decorative, wide screens only.
export function FloatingChips() {
	const c = "float-chip absolute hidden rounded-full bg-white px-4 py-2 text-sm font-medium shadow-float lg:block";
	return (
		<div aria-hidden className="pointer-events-none absolute inset-0">
			<span className={c} style={{ left: "10%", top: "22%", "--rot": "-6deg" } as React.CSSProperties}>UPI ✓</span>
			<span className={c} style={{ right: "11%", top: "18%", "--rot": "5deg", animationDelay: "-2s" } as React.CSSProperties}>COD available</span>
			<span className={c} style={{ left: "14%", top: "62%", "--rot": "4deg", animationDelay: "-4s" } as React.CSSProperties}>Tax invoice</span>
			<span className={c} style={{ right: "13%", top: "58%", "--rot": "-4deg", animationDelay: "-1s" } as React.CSSProperties}>₹0 platform fee</span>
		</div>
	);
}

// Endlessly scrolling row of names (list is repeated so the loop is seamless). Stops under reduced motion.
export function Marquee({ items }: { items: string[] }) {
	const row = [...items, ...items];
	return (
		<div className="marquee overflow-hidden py-4" aria-label={`Works with ${items.join(", ")}`}>
			<div className="marquee-track gap-3" aria-hidden>{row.map((t, i) => <span key={i} className="mr-3 rounded-full bg-surface px-5 py-2 font-medium">{t}</span>)}</div>
		</div>
	);
}

// "Per order, not %" section. Example maths: 2% of ₹5,00,000 = ₹10,000; 500 orders = Growth, ₹1,499.
export function NoFeeSection({ points }: { points: string[] }) {
	return (
		<Section eyebrow="Per order, not %" title="We charge per order, not by order value" lead="Your plan covers a number of orders a month. A ₹200 order and a ₹20,000 order cost you exactly the same. We never take a share of what you sell.">
			<div className="grid items-center gap-6 md:grid-cols-[auto_1fr]">
				<div className="rounded-card bg-[#f3e8ff] p-8 text-center">
					<p className="tabular font-display text-xl sm:text-3xl sm:text-5xl sm:text-7xl font-medium tracking-tight">0%</p>
					<p className="mt-1 text-muted">of your order value</p>
				</div>
				<div>
					<ul className="space-y-2">{points.map((p) => <li key={p} className="flex gap-2"><span aria-hidden>✓</span>{p}</li>)}</ul>
					<p className="tabular mt-5 rounded-card bg-surface p-4">500 orders worth ₹5,00,000 cost ₹10,000 in a 2% fee. On Enterprised they are 500 orders on the Growth plan, ₹1,499 a month, whatever each order is worth.</p>
				</div>
			</div>
		</Section>
	);
}

// Logo row: grayscale until hovered or focused. Names are shown to say what works with the product, not to claim partnerships (only Razorpay and Cashfree are partners).
export function LogoStrip({ items }: { items: { name: string; src: string }[] }) {
	return (
		<ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4" aria-label="Works with">
			{items.map((l) => (
				<li key={l.name}>
					<img src={l.src} alt={l.name} height="24" className="h-6 w-auto opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 focus-visible:opacity-100 focus-visible:grayscale-0" tabIndex={0} />
				</li>
			))}
		</ul>
	);
}

// A page ending: the big ribbon comes in down the right edge (fading in), passes behind this panel and runs down the left
// into the footer. Add the page to RIBBON_PAGES in layout.tsx so the footer picks it up.
export function RibbonEnd({ title, text, children }: { title: string; text: string; children: ReactNode }) {
	return (
		<div className="ribbon-zone ribbon-fade">
			<RibbonArt />
			<section className="section wrap">
				<div className="relative z-10 rounded-[28px] bg-[var(--panel)] p-8 text-center md:p-14">
					<h2 className="mx-auto max-w-2xl text-3xl font-medium md:text-5xl">{title}</h2>
					<p className="mx-auto mt-4 max-w-xl text-lg text-muted md:text-xl">{text}</p>
					<div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
				</div>
			</section>
		</div>
	);
}

/** "Add the whole squad": unlimited staff, shown as you plus a few teammates (cats not included). */
export function SquadSection() {
	const team = ["cat1", "cat2", "cat3", "cat4"];
	return (
		<section className="section">
			<div className="mx-auto max-w-[960px] px-4">
				<div className="rounded-[28px] bg-[#f6f8f8] p-6 sm:p-10 md:p-14">
					<h2 className="max-w-md text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">add the whole squad.</h2>
					<p className="mt-4 text-muted">unlimited staff</p>
					<div className="mt-10 flex flex-col items-center gap-3 sm:gap-5">
						<img src="/team/you.jpg" alt="You" width="143" height="143" loading="lazy" className="size-28 rounded-full object-cover sm:size-40 md:size-44" />
						<div className="flex justify-center gap-2 sm:gap-5">
							{team.map((c, i) => <img key={c} src={`/team/${c}.jpg`} alt={`Teammate ${i + 1}`} width="103" height="103" loading="lazy" className="size-16 rounded-full object-cover sm:size-28 md:size-32" />)}
						</div>
					</div>
					<div className="mt-10 flex items-center gap-4 text-sm font-medium sm:text-base"><span>no per-seat fee</span><span aria-hidden className="h-px flex-1 bg-ink" /><span>on paid plans</span></div>
					<p className="mt-4 text-right text-xs text-muted">Cats not included.</p>
				</div>
			</div>
		</section>
	);
}

/** "Where's my money?" as a little chat: Enterprised never holds the money. */
export function MoneyChat() {
	return (
		<div className="my-8 rounded-[28px] bg-[#00b97e] p-6 text-[#10151a] sm:p-10">
			<div className="flex flex-col gap-3 text-lg font-medium sm:text-2xl">
				<p className="m-0 max-w-[85%] self-end rounded-3xl rounded-br-md bg-[#f6f8f8] px-5 py-3 sm:px-7 sm:py-4">did enterprised keep it?</p>
				<p className="m-0 max-w-[85%] self-start rounded-3xl rounded-bl-md bg-[#10151a] px-5 py-3 text-white sm:px-7 sm:py-4">nope. we never hold it.</p>
				<p className="m-0 max-w-[90%] self-start rounded-3xl rounded-bl-md bg-[#ffd400] px-5 py-3 sm:px-7 sm:py-4">it’s in your gateway account</p>
			</div>
		</div>
	);
}
