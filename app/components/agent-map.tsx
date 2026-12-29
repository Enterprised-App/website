// How an agent builds on Enterprised, drawn like a metro map: it takes your ask, connects over MCP, goes through the hosting
// you pick, adds the parts you want side by side, and waits for your approval before it goes live. Click a stop to add or
// drop it. Plays only while on screen; with reduced motion it holds the frame that waits for approval.
import { useEffect, useRef, useState } from "react";

type Pt = [number, number];
type Part = "signin" | "email" | "database" | "storage" | "seo" | "limits";
type Host = "serverless" | "metal";

const INK = "#18181b", AGENT = "#c9603f", APP = "#2f5fd6", DATA = "#2b9183", WEB = "#8a4fd0", HOST = "#6b7287";
// Every line runs left to right, so one number (how far right the work has got) drives all of them.
const path = (...p: Pt[]) => p;
const hostLine = (y: number) => path([205, 170], [215, 170], [255, y], [330, y], [370, 170]);
const partLine = (y: number) => path([370, 170], [420, y], [570, y], [620, 170]);
const PARTS: { color: string; name: string; y: number; stops: [Part, string, number][] }[] = [
	{ color: APP, name: "Your app", y: 80, stops: [["signin", "Sign-in", 450], ["email", "Email", 540]] },
	{ color: DATA, name: "Your data", y: 170, stops: [["database", "Database", 450], ["storage", "Storage", 540]] },
	{ color: WEB, name: "Found and safe", y: 260, stops: [["seo", "SEO", 450], ["limits", "Limits", 540]] },
];
const yAt = (p: Pt[], x: number) => {
	const i = p.findIndex((q) => q[0] >= x);
	if (i < 1) return i ? p[p.length - 1][1] : p[0][1];
	const [a, b] = [p[i - 1], p[i]];
	return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
};
const d = (p: Pt[]) => `M${p.map((q) => q.join(" ")).join("L")}`;

// Seconds: the work reaches `WAIT_X` at BUILT, is approved at APPROVE (by you, or on its own), and the loop ends at END.
const BUILT = 8, APPROVE = 10.5, END = 14, START_X = 50, WAIT_X = 620, LIVE_X = 735;
const headAt = (t: number) => (t < APPROVE ? START_X + (WAIT_X - START_X) * Math.min(t / BUILT, 1) : WAIT_X + (LIVE_X - WAIT_X) * Math.min((t - APPROVE) / 1.2, 1));

export function AgentMap() {
	const ref = useRef<HTMLDivElement>(null);
	const clock = useRef(0);
	const [t, setT] = useState(0);
	const [host, setHost] = useState<Host>("serverless");
	const [on, setOn] = useState<Record<Part, boolean>>({ signin: true, email: true, database: true, storage: true, seo: true, limits: true });
	const jump = (to: number) => { clock.current = to; setT(to); };

	useEffect(() => {
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return jump(BUILT);
		let frame = 0, last = 0;
		const tick = (now: number) => {
			clock.current = (clock.current + Math.min(now - (last || now), 100) / 1000) % END;
			last = now;
			setT(clock.current);
			frame = requestAnimationFrame(tick);
		};
		const seen = new IntersectionObserver((entries) => { cancelAnimationFrame(frame); last = 0; if (entries.at(-1)!.isIntersecting) frame = requestAnimationFrame(tick); }, { threshold: 0.25 });
		seen.observe(ref.current!);
		return () => { seen.disconnect(); cancelAnimationFrame(frame); };
	}, []);

	const head = headAt(t), metal = host === "metal";
	const waiting = t >= BUILT && t < APPROVE, live = head >= LIVE_X;
	const status = live ? (metal ? "Built. We set up your server on request" : "Live") : waiting ? "Waiting for you" : t >= APPROVE ? "Deploying"
		: head < 130 ? "Reading what you asked for" : head < 205 ? "Connecting over MCP" : head < 255 ? "Planning" : head < 370 ? (metal ? "Planning for bare metal" : "Setting up serverless") : "Adding what you picked";

	/** One line: faint all the way, solid up to where the work has got. */
	const Line = ({ p, color, used = true }: { p: Pt[]; color: string; used?: boolean }) => (
		<>
			<path d={d(p)} fill="none" stroke={color} strokeOpacity={0.25} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
			{used && <path d={d(p)} fill="none" stroke={color} strokeWidth={3} strokeLinejoin="round" clipPath="url(#map-head)" />}
		</>
	);
	const stop = (label: string, x: number, y: number, color: string, opts: { pressed?: boolean; toggle?: () => void; below?: boolean; hub?: boolean } = {}) => {
		const picked = opts.pressed ?? true, lit = picked && head >= x;
		return (
			<g key={label} {...(opts.toggle && { role: "button", tabIndex: 0, "aria-pressed": picked, "aria-label": label, className: "cursor-pointer", onClick: opts.toggle, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); opts.toggle!(); } } })}>
				{opts.toggle && <rect x={x - 42} y={y - 40} width={84} height={opts.below ? 82 : 52} fill="transparent" />}
				<circle cx={x} cy={y} r={opts.hub ? 7.5 : 6.5} fill={picked && opts.toggle ? (lit ? color : "#fff") : "#fff"} strokeWidth={2.5} stroke={opts.hub ? (lit ? INK : "#a1a1aa") : picked ? color : "#c4c4cc"} strokeDasharray={picked ? undefined : "3 2.5"} />
				<text x={x} y={opts.below ? y + 32 : y - 18} textAnchor="middle" className="text-[14px] max-sm:text-[19px]" fill={lit ? INK : "#8b8b93"} textDecoration={picked ? undefined : "line-through"}>{label}</text>
			</g>
		);
	};
	const token = (p: Pt[], color: string, key: string) => (
		<g key={key} transform={`translate(${head} ${yAt(p, head)})`}>
			<rect x={-12} y={-12} width={24} height={24} rx={7} fill="#fff" stroke={color} strokeOpacity={0.5} strokeWidth={1.5} />
			<image href="/logos/claude.svg" x={-8} y={-8} width={16} height={16} />
		</g>
	);
	const trunk = path([START_X, 170], [205, 170]), end = path([WAIT_X, 170], [LIVE_X, 170]);
	const flying = head < 370 ? [token(head < 205 ? trunk : hostLine(metal ? 225 : 115), AGENT, "a")]
		: head < WAIT_X ? PARTS.filter((l) => l.stops.some(([k]) => on[k])).map((l) => token(partLine(l.y), l.color, l.name))
		: [token(end, AGENT, "a")];

	return (
		<div ref={ref} className="rounded-[24px] border border-black/5 bg-white p-4 text-left shadow-sm sm:p-6">
			<div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[15px]">
				<span className="font-medium">“Build me a members’ club app”</span>
				<span className="text-[14px] text-muted" aria-hidden="true">{status}</span>
			</div>

			<div className="relative">
				<svg viewBox="12 40 760 270" className="mt-3 w-full" role="group" aria-label="Your agent connects to Enterprised, uses the hosting you pick, adds the parts you pick, and waits for your approval before going live.">
					<clipPath id="map-head"><rect x={0} y={0} width={head} height={340} /></clipPath>
					<Line p={trunk} color={AGENT} />
					<Line p={hostLine(115)} color={HOST} used={!metal} />
					<Line p={hostLine(225)} color={HOST} used={metal} />
					{PARTS.map((l) => <Line key={l.name} p={partLine(l.y)} color={l.color} used={l.stops.some(([k]) => on[k])} />)}
					<Line p={end} color={AGENT} />
					{stop("You ask", START_X, 170, AGENT)}
					{stop("Connect", 130, 170, AGENT)}
					{stop("Plan", 205, 170, AGENT, { hub: true, below: true })}
					{stop("Serverless", 292, 115, HOST, { pressed: !metal, toggle: () => setHost("serverless") })}
					{stop("Bare metal", 292, 225, HOST, { pressed: metal, toggle: () => setHost("metal"), below: true })}
					{stop("Build", 370, 170, AGENT, { hub: true, below: true })}
					{PARTS.flatMap((l) => l.stops.map(([k, label, x]) => stop(label, x, l.y, l.color, { pressed: on[k], toggle: () => setOn((o) => ({ ...o, [k]: !o[k] })), below: l.y === 260 })))}
					{stop("Deploy", WAIT_X, 170, AGENT, { hub: true, below: true })}
					{stop("Live", LIVE_X, 170, AGENT)}
					<image href="/faces/4.svg" x={662} y={154} width={32} height={32} style={{ transformOrigin: "678px 170px", transform: waiting ? "scale(1.25)" : "none", transition: "transform .3s" }} />
					{flying}
				</svg>
				{waiting && (
					<button type="button" onClick={() => jump(APPROVE)} className="ui-pop absolute -translate-x-1/2 cursor-pointer whitespace-nowrap rounded-[8px] bg-[#18181b] px-3 py-1 text-[12px] font-medium text-white sm:text-[14px]"
						style={{ left: `${((678 - 12) / 760) * 100}%`, top: `${((214 - 40) / 270) * 100}%` }}>Approve</button>
				)}
			</div>

			<div className="mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[13px] sm:text-[14px]">
				<ul className="flex flex-wrap gap-x-4 gap-y-1 sm:gap-x-6">
					{[{ name: "Hosting", color: HOST }, ...PARTS].map((l) => <li key={l.name} className="flex items-center gap-2"><span className="h-1 w-3.5 rounded-full" style={{ background: l.color }} />{l.name}</li>)}
				</ul>
				<span className="text-muted">{metal ? <a href="/contact" className="underline">Bare metal is set up on request</a> : "Click a stop to add or drop it"}</span>
			</div>
		</div>
	);
}
