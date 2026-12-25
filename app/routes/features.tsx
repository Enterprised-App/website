import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/features";
import { site } from "../config/site";
import { features } from "../../content/features";
import { Eyebrow, MoneyChat, RibbonEnd } from "../components/bits";
import { Button, Card } from "../components/ui";
import { JsonLd } from "../lib/seo";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Online store features: SEO, payments, shipping and more | ${site.name}` },
	{ name: "description", content: "Everything in an Enterprised store: built-in SEO, a Google Shopping feed, AI search, coupons, Razorpay and Cashfree payments, Delhivery shipping, an API and a mobile app." },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/features` },
];
const tones = ["purple", "orange", "gray", "sand"] as const;

// One example order moving through a store: the ribbon colours run behind the four stages like a conveyor.
// Each card holds a tiny piece of the admin it stands for: the order, the payment, the label, the tracking.
const Row = ({ a, b, strong }: { a: string; b: string; strong?: boolean }) => (
	<div className={`flex justify-between gap-2 ${strong ? "border-t border-line pt-1.5 font-medium text-ink" : ""}`}><span>{a}</span><span className="tabular">{b}</span></div>
);
const FLOW = [
	{ step: "New order", bg: "bg-surface", dot: "#111111", body: (
		<div className="space-y-1.5 text-xs text-muted">
			<div className="flex items-center gap-2"><i className="size-6 shrink-0 rounded-md bg-[#ffeadd]" /><span className="flex-1 truncate">Cotton kurta</span><span className="tabular">₹999</span></div>
			<div className="flex items-center gap-2"><i className="size-6 shrink-0 rounded-md bg-[#f3e8ff]" /><span className="flex-1 truncate">Dupatta</span><span className="tabular">₹500</span></div>
			<Row a="Total" b="₹1,499" strong />
		</div>) },
	{ step: "Paid", bg: "bg-[#f3e8ff]", dot: "#ad54ff", body: (
		<div className="text-xs text-muted">
			<p className="tabular text-2xl font-semibold tracking-tight text-ink">₹1,499</p>
			<p className="mt-0.5">to your Razorpay, by UPI</p>
			<div className="mt-2"><Row a="Platform fee" b="₹0" strong /></div>
		</div>) },
	{ step: "Shipped", bg: "bg-[#ffeadd]", dot: "#ff4f01", body: (
		<div className="text-xs text-muted">
			<div className="h-7 rounded-sm" style={{ background: "repeating-linear-gradient(90deg,#27272a 0 2px,transparent 2px 4px,#27272a 4px 5px,transparent 5px 8px)" }} />
			<p className="mt-1.5 font-medium text-ink">Delhivery label</p>
			<p>Pickup booked for today</p>
		</div>) },
	{ step: "Delivered", bg: "bg-[#f1ebe6]", dot: "#d9b3ff", body: (
		<div className="text-xs text-muted">
			<div className="flex items-center">{[0, 1, 2, 3].map((i) => <span key={i} className={`flex items-center ${i ? "flex-1" : ""}`}>{i > 0 && <i className="h-0.5 flex-1 bg-[#ad54ff]" />}<i className="size-2.5 rounded-full bg-[#ad54ff]" /></span>)}</div>
			<p className="mt-2.5 font-medium text-ink">Bengaluru, in 2 days</p>
			<p>Referral code sent to the buyer</p>
		</div>) },
];
function OrderFlow() {
	return (
		<div className="relative mt-10 select-none" aria-hidden>
			<div className="absolute inset-x-0 top-1/2 hidden -translate-y-1/2 md:block">
				{["#111111", "#ff4f01", "#ad54ff", "#d9b3ff"].map((c) => <div key={c} className="h-2" style={{ background: c }} />)}
			</div>
			<ol className="relative grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
				{FLOW.map(({ step, bg, dot, body }, i) => (
					<li key={step} className={`flex flex-col rounded-card p-2 ring-1 ring-black/5 ${bg}`}>
						<p className="flex items-center gap-2 px-2 pb-2 pt-1 text-xs font-medium text-ink">
							<span className="grid size-5 place-items-center rounded-full text-[11px] text-white" style={{ background: dot }}>{i + 1}</span>{step}
						</p>
						<div className="flex-1 rounded-xl bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">{body}</div>
					</li>
				))}
			</ol>
			<p className="mt-3 text-center text-xs text-muted">An example order, from checkout to doorstep.</p>
		</div>
	);
}

// Three store pages drawn as isometric line art, lit one after another (styles in app.css, .iso-*).
const dots = <div className="mb-2 flex items-center gap-1.5"><img src="/logo.svg" alt="" className="size-4" /><div className="l w-12" /></div>;
function IsoPages() {
	return (
		<div className="iso-stage pointer-events-none select-none" aria-hidden>
			<div className="iso">
				<div className="iso-page">{dots}
					<div className="mt-1 grid grid-cols-3 gap-3">{[0, 1, 2].map((i) => <div key={i}><div className="b h-20" /><div className="l mt-2 w-10" /></div>)}</div>
				</div>
				<div className="iso-page">{dots}
					<div className="flex gap-4"><div className="b h-28 w-28" /><div className="flex-1 pt-1">
						<div className="l w-20" />
						<p className="mt-2 text-[13px] font-semibold" style={{ color: "var(--c)" }}>₹1,499</p>
						<div className="mt-6 h-6 rounded-full" style={{ background: "var(--c)" }} />
					</div></div>
				</div>
				<div className="iso-page">{dots}
					<div className="b grid h-8 place-items-center"><img src="/logos/upi.svg" alt="" className="h-4" /></div>
					<div className="mt-2 grid grid-cols-4 gap-2">{([["googlepay", "h-6 w-9"], ["phonepe", "size-4"], ["paytm", "h-6 w-9"], ["mastercard", "h-4"]] as const).map(([l, c]) => <div key={l} className="b grid h-8 place-items-center"><img src={`/logos/${l}.svg`} alt="" className={c} /></div>)}</div>
					<div className="mt-4 h-7 rounded-full" style={{ background: "var(--c)" }} />
				</div>
			</div>
		</div>
	);
}

// The site ribbon threaded through the feature cards: along each row (behind the cards, showing in the gaps),
// down at alternating ends, then out under the last row in a snake that ends at the logo.
// Measured from the rendered grid, so it follows the 2-column and 3-column layouts.
const RIBBON = [["#d9b3ff", 4], ["#ad54ff", 3], ["#ff4f01", 2], ["#111111", 1]] as const;

function rounded(pts: [number, number][], r: number) {
	let d = `M${pts[0][0]} ${pts[0][1]}`;
	for (let i = 1; i < pts.length - 1; i++) {
		const [px, py] = pts[i], [ax, ay] = pts[i - 1], [bx, by] = pts[i + 1];
		const l1 = Math.hypot(px - ax, py - ay), l2 = Math.hypot(bx - px, by - py);
		const k = Math.min(r, l1 / 2, l2 / 2);
		d += ` L${px - ((px - ax) / l1) * k} ${py - ((py - ay) / l1) * k} Q${px} ${py} ${px + ((bx - px) / l2) * k} ${py + ((by - py) / l2) * k}`;
	}
	const [lx, ly] = pts[pts.length - 1];
	return d + ` L${lx} ${ly}`;
}

const TAIL = 210; // px of room under the grid for the snake and logo

function RibbonGrid({ children }: { children: React.ReactNode }) {
	const box = useRef<HTMLDivElement>(null);
	const [ribbon, setRibbon] = useState<{ grid: string; tail: string; w: number; end: [number, number]; flip: boolean } | null>(null);
	useEffect(() => {
		const el = box.current!;
		const draw = () => {
			const o = el.getBoundingClientRect();
			const cards = [...el.querySelectorAll("li")].map((li) => li.getBoundingClientRect());
			if (!cards.length) return;
			const ys = [...new Set(cards.map((c) => Math.round(c.top - o.top + c.height / 2)))];
			const xs = cards.map((c) => c.left - o.left + c.width / 2);
			const xL = Math.min(...xs), xR = Math.max(...xs), W = o.width, H = o.height - TAIL;
			const pts: [number, number][] = [];
			ys.forEach((y, i) => { const [a, b] = i % 2 ? [xR, xL] : [xL, xR]; pts.push([a, y], [b, y]); });
			const side = pts[pts.length - 1][0];
			const y1 = H + 70, y2 = H + 150;
			// The tail snakes away from whichever side the last row ended on; the logo sits at its far end.
			const flip = side > W / 2, fx = (x: number) => (flip ? W - x : x);
			const endX = fx(W - (W < 640 ? 130 : 170));
			// Split where the ribbon leaves the last card: faint behind the grid, full colour after.
			const exit: [number, number] = [side, cards[cards.length - 1].bottom - o.top];
			const tail: [number, number][] = [exit, [side, y1], [fx(W * 0.34), y1], [fx(W * 0.34), y2], [fx(W * 0.6), y2], [fx(W * 0.6), y1], [endX, y1]];
			const w = W < 640 ? 7 : 10;
			setRibbon({ grid: rounded([...pts, exit], w * 5), tail: rounded(tail, w * 5), w, end: [endX, y1], flip });
		};
		draw();
		const ro = new ResizeObserver(draw);
		ro.observe(el);
		return () => ro.disconnect();
	}, []);
	return (
		<div ref={box} className="relative mt-8" style={{ paddingBottom: TAIL }}>
			{ribbon && <>
				<svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
					{(["grid", "tail"] as const).map((part) => <g key={part} opacity={part === "grid" ? 0.4 : 1}>
						{RIBBON.map(([c, n]) => <path key={c} d={ribbon[part]} fill="none" stroke={c} strokeWidth={ribbon.w * n} />)}
					</g>)}
				</svg>
				<a href="/" className="absolute z-10 grid size-16 place-items-center rounded-full bg-white shadow-[0_2px_12px_rgba(0,0,0,0.12)] ring-1 ring-black/5 sm:size-20"
					style={{ left: ribbon.end[0] + (ribbon.flip ? 16 : -16), top: ribbon.end[1], transform: `translate(${ribbon.flip ? "-100%" : "0"}, -50%)` }} aria-label={site.name}>
					<img src="/logo.svg" alt="" className="size-10 sm:size-12" />
				</a>
			</>}
			{children}
		</div>
	);
}

export default function Features() {
	const ld = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: features.map((f, i) => ({ "@type": "ListItem", position: i + 1, name: f.name, url: `https://${site.domain}/features/${f.slug}` })) };
	return (
		<>
		<section className="section mx-auto max-w-[960px] px-4">
			<JsonLd data={ld} />
			<div className="grid items-center gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
				<div>
					<Eyebrow>Features</Eyebrow>
					<h1 className="text-4xl font-medium md:text-5xl">Everything your store needs to sell and be found</h1>
					<p className="mt-4 max-w-xl text-lg leading-relaxed text-muted md:text-xl">Included in every store, with no apps to install: SEO and a free Google Shopping feed, AI search, coupons, payments to your own Razorpay or Cashfree, and Delhivery shipping.</p>
				</div>
				<IsoPages />
			</div>
			<OrderFlow />
			<p className="mt-8 max-w-3xl text-lg leading-relaxed md:text-xl">Enterprised is a platform for building websites, web apps, dashboards, internal tools and online stores without code. Every store comes with the things you would otherwise buy as apps or hire someone to set up: a sitemap and Product schema so Google can read your pages, a free Google Shopping feed, files that help ChatGPT and other AI assistants recommend your products, coupons by pincode or state, payments straight to your own Razorpay or Cashfree account, and Delhivery shipping. You pay per order through your plan, never a percentage of the order value.</p>
			<MoneyChat />
			<RibbonGrid><ul className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
				{features.map((f, i) => (
					<li key={f.slug}><Card tone={tones[i % 4]} className="relative h-full">
						<h2 className="text-[16px] font-medium"><Link to={`/features/${f.slug}`} className="after:absolute after:inset-0">{f.name}</Link></h2>
						<p className="mt-1 line-clamp-3 text-sm text-muted">{f.description}</p>
					</Card></li>
				))}
			</ul></RibbonGrid>
		</section>
		<RibbonEnd title="Every feature, on every store" text="Start free on a subdomain. Your own domain on paid plans is coming soon. Charged per order, never a % of your sales.">
			<Button href={site.signupUrl} size="lg">Start free</Button><Button href="/pricing" variant="secondary" size="lg">See pricing</Button>
		</RibbonEnd>
		</>
	);
}
