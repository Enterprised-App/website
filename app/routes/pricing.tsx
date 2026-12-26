import { useEffect, useRef, useState } from "react";
import type { Route } from "./+types/pricing";
import { site } from "../config/site";
import { BADGE_DISCOUNT, CREDIT_PRICE, type Interval, type Kind, customPrice, featureGroups, GST_PERCENT, plans } from "../config/plans";
import { useCurrency, useMoney } from "../lib/currency";
import { PlanCards, useTaxNote } from "../components/pricing";
import { UsageRates } from "../components/usage-rates";
import { VmCard } from "../components/vm-calculator";
import { en } from "../../content/en";
import { Accordion, Button, TextLink } from "../components/ui";
import { NoFeeSection, RibbonEnd } from "../components/bits";
import { JsonLd, breadcrumbLd, faqLd } from "../lib/seo";

export const meta = (_: Route.MetaArgs) => [
	{ title: `Pricing | ${site.name}: build and run anything without code, from ₹0` },
	{ name: "description", content: "Free to start. Every plan includes a monthly allowance of requests, emails, storage and AI chat for any website, app, dashboard or tool. Online stores also get an order allowance, from ₹599 a month for 300 orders. Never a percentage of sales. Prices exclude GST." },
	{ tagName: "link", rel: "canonical", href: `https://${site.domain}/pricing` },
];

// A month of orders, live: the count climbs, the logo rides our ribbon from plan to plan, and the matching plan card lights up.
// One smooth curve from 0 to 20,000 orders (the end of the snake): the logo moves at a constant speed along the ribbon and the count grows
// at a steady rate (no change of speed at plan boundaries). K sets how much of the ribbon the small numbers get.
const STOPS = [0, 25, 300, 1000, 3000, 20000];
const ZONES = ["Free", "Starter", "Growth", "Scale", "3,000+"];
const K = 6, MAX = 20000, EK = Math.exp(K) - 1, FINAL = 50000; // the count reaches FINAL as the tail catches up
const toOrders = (p: number) => Math.round((MAX * (Math.exp(K * p) - 1)) / EK);
const toPos = (o: number) => Math.log(1 + (o * EK) / MAX) / K;
const zoneOf = (p: number) => { const o = toOrders(p); return Math.max(0, STOPS.findIndex((s, i) => i < 5 && o <= STOPS[i + 1])); };
export const planFor = (o: number) => (o <= 25 ? "free" : o <= 300 ? "starter" : o <= 1000 ? "growth" : "scale");

const START = toPos(1248); // shown before JS runs and for reduced motion
const label = (o: number) => {
	const id = planFor(o), plan = plans.find((x) => x.id === id)!;
	return { id, name: o > 3000 ? `Scale + ${(o - 3000).toLocaleString("en-IN")} extra orders` : plan.name, price: o > 3000 ? customPrice(o) : plan.monthly };
};

// A month of orders as a snake: the logo is the head of a fixed-length ribbon body that slides along a faint track
// from Free to 20,000 orders while the count and price update.
// 60fps: one requestAnimationFrame loop moves the logo (getPointAtLength), fills the ribbon (stroke-dashoffset) and writes
// the numbers straight to the DOM. React re-renders only when the zone changes, to bold its label.
const SNAKE = "M24 34 H316 C364 34 364 104 316 104 H84 C36 104 36 174 84 174 H376";
// Length of SNAKE for the server-rendered first frame (the browser measures it again on load).
const SNAKE_LEN = (() => {
	const cubic = (p: number[][]) => { let l = 0, prev = p[0]; for (let i = 1; i <= 64; i++) { const t = i / 64, u = 1 - t;
		const pt = [0, 1].map((k) => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]);
		l += Math.hypot(pt[0] - prev[0], pt[1] - prev[1]); prev = pt; } return l; };
	return 292 + cubic([[316, 34], [364, 34], [364, 104], [316, 104]]) + 232 + cubic([[84, 104], [36, 104], [36, 174], [84, 174]]) + 292;
})();
// The moving snake body: a fixed-length stretch of ribbon whose head is the logo (share of the whole track).
const BODY = 0.3;
const BAND = [["#d9b3ff", 26], ["#ad54ff", 19.5], ["#ff4f01", 13], ["#111111", 6.5]] as const;

// The page snake: draw(p) for p in 0..1, and the length its head travels in screen px (path + body).
type PageDraw = ((p: number) => boolean) & { travel: number };

function OrderMeter({ page }: { page: React.MutableRefObject<PageDraw | null> }) {
	const guide = useRef<SVGPathElement>(null), knob = useRef<SVGGElement>(null), fills = useRef<SVGGElement>(null);
	const count = useRef<HTMLParagraphElement>(null), name = useRef<HTMLParagraphElement>(null), price = useRef<HTMLSpanElement>(null);
	const [zone, setZone] = useState(zoneOf(START));
	const money = useMoney(), fmt = useRef(money);
	fmt.current = money;
	useEffect(() => {
		const len = guide.current!.getTotalLength();
		const strokes = [...fills.current!.querySelectorAll("path")];
		const full = len * BODY;
		knob.current!.style.visibility = "visible";
		let lastZone = -1, t0 = -1, raf = 0;
		// pos: where the head (logo) is; tail: 0..1, how far the tail has caught up at the end (the body shrinks into the head)
		const draw = (pos: number, tail = 0) => {
			const o = tail ? Math.round(MAX * (FINAL / MAX) ** tail) : toOrders(pos), l = label(o), pt = guide.current!.getPointAtLength(pos * len);
			const body = Math.max(0.01, Math.min(full, pos * len) * (1 - tail));
			strokes.forEach((el) => { el.style.strokeDasharray = `${body} ${len * 2}`; el.style.strokeDashoffset = `${body - pos * len}`; }); // body ends at the logo
			knob.current!.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
			count.current!.textContent = o.toLocaleString("en-IN");
			name.current!.textContent = l.name;
			price.current!.textContent = fmt.current(l.price);
			const z = zoneOf(pos); if (z !== lastZone) { lastZone = z; setZone(z); }
		};
		draw(START);
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		// 1. run to 20,000 with the head at the end of the track; 2. the tail slides in while the count climbs to 50,000;
		// 3. the logo leaves the card and a free snake (no track) weaves through the plan cards (PageSnake, desktop only);
		// 4. short rest, then start again from Free.
		const run = 14000, tailIn = 3000, out = 300, rest = 700;
		// The page snake moves at the same on-screen speed as the head in this card: card track length in px / run time.
		const svgEl = guide.current!.ownerSVGElement!;
		let pageRun = 0, cycle = 0, planned = false;
		const start = (t: number) => { t0 = t; pageRun = 0; planned = false; cycle = run + tailIn + out + rest; };
		// worked out when the page snake is about to start, so it is measured by then
		const plan = () => {
			planned = true;
			const speed = (len * svgEl.clientWidth) / 400 / run; // px per ms
			pageRun = page.current && matchMedia("(min-width: 1024px)").matches ? page.current.travel / speed : 0;
			cycle = run + tailIn + out + pageRun + rest;
		};
		const tick = (t: number) => {
			if (t0 < 0 || t - t0 >= cycle) start(t);
			if (!planned && t - t0 >= run + tailIn + out) plan();
			const e = t - t0, end = run + tailIn;
			const op = e > end ? Math.max(0, 1 - (e - end) / out) : Math.min(1, e / 400);
			fills.current!.style.opacity = knob.current!.style.opacity = String(op);
			draw(e > run ? 1 : e / run, e > run ? Math.min(1, (e - run) / tailIn) : 0);
			if (pageRun) page.current?.(e > end + out ? Math.min(1, (e - end - out) / pageRun) : 0);
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, []);
	const l0 = label(toOrders(START));
	return (
		<div className="pointer-events-none select-none rounded-[28px] bg-[var(--panel)] p-5 md:p-6" aria-hidden>
			<div className="flex items-end justify-between gap-4">
				<div><p className="text-xs text-muted">Orders this month</p><p ref={count} className="tabular text-4xl font-semibold tracking-tight">{toOrders(START).toLocaleString("en-IN")}</p></div>
				<div className="text-right"><p ref={name} className="text-xs text-muted">{l0.name}</p><p className="tabular text-2xl font-semibold tracking-tight"><span ref={price}>{money(l0.price)}</span><span className="text-sm font-normal text-muted"> a month</span></p></div>
			</div>
			<svg viewBox="0 0 400 208" className="mt-3 w-full overflow-visible">
				<path ref={guide} d={SNAKE} fill="none" />
				<g opacity={0.18}>{BAND.map(([c, w]) => <path key={c} d={SNAKE} fill="none" stroke={c} strokeWidth={w} />)}</g>
				<g ref={fills}>{BAND.map(([c, w]) => <path key={c} d={SNAKE} fill="none" stroke={c} strokeWidth={w} strokeDasharray={`${SNAKE_LEN * BODY} ${SNAKE_LEN * 2}`} strokeDashoffset={SNAKE_LEN * (BODY - START)} />)}</g>
				<g ref={knob} style={{ visibility: "hidden", filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.18))" }}><circle r={19} fill="#fff" /><image href="/logo.svg" x={-11} y={-11} width={22} height={22} /></g>
			</svg>
			<div className="mt-2 grid grid-cols-5 text-center text-[11px]">
				{ZONES.map((z, i) => <div key={z} className={i === zone ? "font-semibold text-ink" : "text-muted"}>{z}<span className="tabular block font-normal text-muted">{i < 4 ? `≤ ${STOPS[i + 1].toLocaleString("en-IN")}` : `+${money(CREDIT_PRICE)} an order`}</span></div>)}
			</div>
		</div>
	);
}

// After the meter finishes, the logo leaves the card and a free snake (no track behind it) weaves through the plan cards:
// down the left of Free, along the gap below the row, up between Free and Starter, over the top, down between Starter
// and Growth, and so on, ending beyond Scale. Measured from the rendered cards; desktop (one row of four) only.
const SMALL = [["#d9b3ff", 24], ["#ad54ff", 18], ["#ff4f01", 12], ["#111111", 6]] as const; // fits the 32px gaps between plan cards on desktop
function roundedPath(pts: number[][], r: number) {
	let d = `M${pts[0][0]} ${pts[0][1]}`;
	for (let i = 1; i < pts.length - 1; i++) {
		const [px, py] = pts[i], [ax, ay] = pts[i - 1], [bx, by] = pts[i + 1];
		const l1 = Math.hypot(px - ax, py - ay), l2 = Math.hypot(bx - px, by - py), k = Math.min(r, l1 / 2, l2 / 2);
		d += ` L${px - ((px - ax) / l1) * k} ${py - ((py - ay) / l1) * k} Q${px} ${py} ${px + ((bx - px) / l2) * k} ${py + ((by - py) / l2) * k}`;
	}
	return d + ` L${pts[pts.length - 1][0]} ${pts[pts.length - 1][1]}`;
}
function PageSnake({ box, page }: { box: React.RefObject<HTMLDivElement | null>; page: React.MutableRefObject<PageDraw | null> }) {
	const svg = useRef<SVGSVGElement>(null), top = useRef<SVGSVGElement>(null), guide = useRef<SVGPathElement>(null), body = useRef<SVGGElement>(null), head = useRef<SVGGElement>(null);
	const [d, setD] = useState("");
	useEffect(() => {
		const measure = () => {
			const o = box.current!.getBoundingClientRect();
			const cards = [...(box.current!.querySelector("[data-plans]")?.children ?? [])].map((c) => c.getBoundingClientRect());
			if (cards.length !== 4 || cards[1].top !== cards[0].top) return setD("");
			const top = cards[0].top - o.top, bottom = cards[0].bottom - o.top;
			const above = top - 28, below = bottom + 28, left = cards[0].left - o.left - 24, right = cards[3].right - o.left + 24;
			const gaps = [0, 1, 2].map((i) => (cards[i].right + cards[i + 1].left) / 2 - o.left);
			const pts = [[left, top + 20], [left, below], [gaps[0], below], [gaps[0], above], [gaps[1], above], [gaps[1], below], [gaps[2], below], [gaps[2], above], [right, above], [right, below]];
			setD(roundedPath(pts, 22));
		};
		measure();
		const ro = new ResizeObserver(measure); ro.observe(box.current!);
		return () => ro.disconnect();
	}, [box]);
	useEffect(() => {
		if (!d) { page.current = null; return; }
		const len = guide.current!.getTotalLength(), size = len * 0.22;
		const strokes = [...body.current!.querySelectorAll("path")];
		const draw = (p: number) => {
			const visible = p > 0 && p < 1;
			svg.current!.style.opacity = top.current!.style.opacity = visible ? "1" : "0";
			const h = p * (len + size), from = Math.max(0, h - size), to = Math.min(h, len); // head runs to the end, then the tail slides in
			strokes.forEach((el) => { el.style.strokeDasharray = `${Math.max(0.01, to - from)} ${len * 2}`; el.style.strokeDashoffset = `${-from}`; });
			const pt = guide.current!.getPointAtLength(to);
			head.current!.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
			return visible;
		};
		page.current = Object.assign(draw, { travel: len + size });
		return () => { page.current = null; };
	}, [d, page]);
	// the body runs behind the cards (showing in the gaps); the logo rides on top of them
	return <>
		<svg ref={svg} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible opacity-0" aria-hidden>
			<path ref={guide} d={d} fill="none" />
			<g ref={body}>{SMALL.map(([c, w]) => <path key={c} d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray="0.01 99999" />)}</g>
		</svg>
		<svg ref={top} className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible opacity-0" aria-hidden>
			<g ref={head} style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.18))" }}><circle r={20} fill="#fff" /><image href="/logo.svg" x={-12} y={-12} width={24} height={24} /></g>
		</svg>
	</>;
}

// Above Scale: pick your monthly orders and see the exact bill.
function Credits() {
	const money = useMoney(), tax = useTaxNote();
	const [orders, setOrders] = useState(10000);
	const extra = orders - plans[3].orders;
	return (
		<div className="grid items-center gap-6 rounded-card bg-[#f1ebe6] p-6 md:grid-cols-2 md:p-10">
			<div>
				<h2 className="text-2xl font-medium md:text-3xl">More than 3,000 orders a month?</h2>
				<p className="mt-3 text-lg text-muted">Stay on Scale. Every order above 3,000 costs {money(CREDIT_PRICE)}, and nothing else changes. Top up your balance from the admin so orders never stop.</p>
			</div>
			<div className="rounded-card bg-white p-5">
				<label htmlFor="orders" className="text-muted">Orders a month</label>
				<p className="tabular mt-1 text-3xl font-medium tracking-tight">{orders.toLocaleString("en-IN")}</p>
				<input id="orders" type="range" min={3000} max={100000} step={1000} value={orders} onChange={(e) => setOrders(+e.target.value)} className="logo-range mt-3" style={{ "--p": ((orders - 3000) / 97000) * 100 } as React.CSSProperties} />
				<div className="tabular mt-4 space-y-1 text-sm">
					<div className="flex justify-between"><span className="text-muted">Scale plan, first 3,000 orders</span><span>{money(plans[3].monthly)}</span></div>
					<div className="flex justify-between"><span className="text-muted">{extra.toLocaleString("en-IN")} extra orders × {money(CREDIT_PRICE)}</span><span>{money(extra * CREDIT_PRICE)}</span></div>
					<div className="flex justify-between border-t border-line pt-2 text-base font-medium"><span>Total a month</span><span>{money(customPrice(orders))} {tax}</span></div>
				</div>
			</div>
		</div>
	);
}

function Switch<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: [T, string][] }) {
	return (
		<div role="group" aria-label={label} className="inline-flex rounded-full border border-line bg-white p-1 text-sm">
			{options.map(([v, text]) => (
				<button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)} className={`cursor-pointer rounded-full px-4 py-1.5 ${value === v ? "bg-ink text-white" : "text-muted hover:text-ink"}`}>{text}</button>
			))}
		</div>
	);
}

export default function Pricing() {
	const money = useMoney(), { cur } = useCurrency();
	const [tab, setTab] = useState<"usage" | "ecommerce">("usage"), [kind, setKind] = useState<Kind>("shop"), [interval, setInterval_] = useState<Interval>("month");
	const cardsBox = useRef<HTMLDivElement>(null), page = useRef<PageDraw | null>(null);
	const ld = {
		"@context": "https://schema.org", "@graph": plans.map((p) => ({
			"@type": "Product", name: `${site.name} ${p.name}`, description: `${p.tagline}. Up to ${p.orders.toLocaleString("en-IN")} orders a month.`,
			offers: { "@type": "Offer", priceCurrency: "INR", price: String(p.monthly), availability: "https://schema.org/InStock" },
		})),
	};
	return (
		<>
			<JsonLd data={ld} /><JsonLd data={faqLd(en.pricingFaq)} /><JsonLd data={breadcrumbLd(site.domain, [["Home", "/"], ["Pricing", "/pricing"]])} />
			<div className="wrap flex justify-center pt-8"><Switch label="Pricing" value={tab} onChange={setTab} options={[["usage", "Usage for any project"], ["ecommerce", "Plans for online stores"]]} /></div>
			{tab === "usage" ? <UsageRates /> : <>
			<section className="section wrap">
				<div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
					<div>
						<h1 className="text-4xl font-medium md:text-5xl">Online store plans: pay for orders, not for apps</h1>
						<p className="mt-4 max-w-xl text-lg leading-relaxed text-muted md:text-xl">These plans are for online stores. Building a website, web app, dashboard or internal tool? The usage tab shows what every plan allows for any project. For stores, start free, then {money(plans[1].monthly)} a month for up to 300 orders, with unlimited products and staff. We charge per order, never a percentage of the order value. Prices exclude {GST_PERCENT}% GST.</p>
					</div>
					<div className="mx-auto w-full max-w-[460px]"><OrderMeter page={page} /></div>
				</div>
				<div ref={cardsBox} className="relative">
					<PageSnake box={cardsBox} page={page} />
					<div className="relative z-10 mt-10 flex flex-wrap items-center justify-center gap-3 lg:mt-14">
						<Switch label="Plan type" value={kind} onChange={setKind} options={[["shop", "Online store"], ["leads", "Lead website"]]} />
						<Switch label="Billing" value={interval} onChange={setInterval_} options={[["month", "Monthly"], ["year", "Yearly: 2 months free"]]} />
					</div>
					{kind === "leads" && <p className="relative z-10 mt-3 text-center text-sm text-muted">A lead website collects enquiries instead of orders, so it costs about half.</p>}
					<div className="relative z-10 mt-6 lg:mt-8"><PlanCards kind={kind} interval={interval} /></div>
					{kind === "shop" && <div className="relative z-10 mt-6 lg:mt-14"><Credits /></div>}
				</div>
			</section>

			<section className="wrap" aria-labelledby="badge">
				<div className="mx-auto flex max-w-[1100px] flex-col items-start gap-5 rounded-card border border-line bg-white p-6 md:flex-row md:items-center md:justify-between md:p-8">
					<div>
						<h2 id="badge" className="text-2xl font-medium">Save {money(BADGE_DISCOUNT)} a month with a badge</h2>
						<p className="mt-2 max-w-xl text-base leading-relaxed text-muted">On any paid plan, show a small "Built with Enterprised" badge in your store's footer and take {money(BADGE_DISCOUNT)} off your monthly price{cur === "INR" ? ", before GST" : ""}. It links to enterprised.app. Turn it on in Settings, and off again whenever you like.</p>
					</div>
					<span className="inline-flex h-8 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white px-3 text-[13px] text-muted shadow-sm"><img src="/logo.svg" alt="" width="22" height="20" />Built with <strong className="font-semibold text-ink">Enterprised</strong></span>
				</div>
			</section>

			<section className="section wrap" aria-labelledby="compare-plans">
				<h2 id="compare-plans" className="text-3xl font-medium">Compare plans</h2>
				<p className="mt-2 text-sm text-muted md:hidden">Swipe a table sideways to see every plan.</p>
				{featureGroups.map((g) => (
					<div key={g.group} className="mt-6 overflow-x-auto rounded-card border border-line bg-white">
						<table className="w-full min-w-[640px] table-fixed border-collapse text-left text-sm sm:text-base">
							<colgroup><col className="w-[32%]" />{plans.map((p) => <col key={p.id} className="w-[17%]" />)}</colgroup>
							<thead><tr className="bg-surface">
								<th className="sticky left-0 z-10 border-b border-line bg-surface px-4 py-3 font-semibold">{g.group}</th>
								{plans.map((p) => <th key={p.id} className="border-b border-l border-line px-4 py-3 font-medium">{p.name}</th>)}
							</tr></thead>
							<tbody>{g.rows.map(([name, vals], i) => (
								<tr key={name} id={name.startsWith("Built-in commerce AI") ? "commerce-ai" : undefined} className="scroll-mt-24">
									<th className={`sticky left-0 z-10 bg-white px-4 py-3 font-normal ${i < g.rows.length - 1 ? "border-b border-line" : ""}`}>{name}</th>
									{vals.map((v, j) => <td key={j} className={`border-l border-line px-4 py-3 ${i < g.rows.length - 1 ? "border-b" : ""} ${v === "Included" ? "" : "text-muted"}`}>{v === "Included" ? <span className="inline-flex items-center gap-1.5"><span className="text-[#15803d]">✓</span>Included</span> : v}</td>)}
								</tr>
							))}</tbody>
						</table>
					</div>
				))}
			</section>
			<NoFeeSection points={en.noFee} />
			</>}

			<section className="wrap"><VmCard onClick={() => { setTab("usage"); setTimeout(() => document.getElementById("virtual-machines")?.scrollIntoView({ behavior: "smooth" }), 50); }} /></section>

			<section className="section wrap prose-w">
				<h2 className="mb-6 text-3xl font-medium">Pricing questions</h2>
				<Accordion items={en.pricingFaq.map((f) => ({ q: f.q, a: <p>{f.a}{f.q.startsWith("What are your refund") && <> <TextLink href="/legal/refunds">Refund terms</TextLink></>}</p> }))} />
			</section>
			<RibbonEnd title="Start free. Pay as you grow." text={`${money(0)} while you set up and sell your first orders. ${money(plans[1].monthly)} a month after that, with an order allowance if you run a store. Never a % of the order value.`}>
				<Button href={site.signupUrl} size="lg">Start free</Button><Button href="/features" variant="secondary" size="lg">See every feature</Button>
			</RibbonEnd>
		</>
	);
}
