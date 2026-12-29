// Four agents shipping one change, drawn like a metro map: each rides its own line, stations light up as it passes, and
// nothing goes live until a person presses Approve. A 15.5s loop that plays only while on screen; with reduced motion it
// holds the frame that waits for approval. Everything in it is sample content.
import { useEffect, useRef, useState } from "react";

type Pt = [number, number];
type Agent = "claude" | "codex" | "cursor" | "grok";
const COLOR: Record<Agent, string> = { claude: "#c9603f", codex: "#2f5fd6", cursor: "#6b7287", grok: "#2b9183" };
const NAME: Record<Agent, string> = { claude: "Claude", codex: "Codex", cursor: "Cursor", grok: "Grok Bot" };

// A straight run is a point; a bend is [control, end] of a quadratic curve. Sampled so length and position need no DOM.
type Seg = Pt | [Pt, Pt];
const sample = (from: Pt, segs: Seg[]) => {
	const out: Pt[] = [from];
	for (const s of segs) {
		if (typeof s[0] === "number") { out.push(s as Pt); continue; }
		const [c, e] = s as [Pt, Pt], a = out[out.length - 1];
		for (let i = 1; i <= 8; i++) { const t = i / 8, u = 1 - t; out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * e[0], u * u * a[1] + 2 * u * t * c[1] + t * t * e[1]]); }
	}
	return out;
};
const LINE: Record<Agent, Pt[]> = {
	grok: sample([58, 111], [[147, 111], [[167, 111], [177, 121]], [237, 181], [297, 121], [[307, 111], [327, 111]], [505, 111], [[525, 111], [535, 121]], [594, 181]]),
	claude: sample([58, 181], [[683, 181]]),
	codex: sample([237, 181], [[296, 240], [[306, 250], [326, 250]], [415, 250], [[435, 250], [445, 240]], [505, 181]]),
	cursor: sample([326, 250], [[386, 310], [[396, 320], [416, 320]], [505, 320], [[525, 320], [535, 310]], [594, 250], [594, 181]]),
};
const dist = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const length = (p: Pt[]) => p.slice(1).reduce((n, q, i) => n + dist(p[i], q), 0);
const pointAt = (p: Pt[], d: number): Pt => {
	for (let i = 1; i < p.length; i++) {
		const l = dist(p[i - 1], p[i]);
		if (d <= l) { const t = l ? d / l : 0; return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]; }
		d -= l;
	}
	return p[p.length - 1];
};
/** How far along a line the first point at this x is. */
const reach = (p: Pt[], x: number) => {
	let d = 0;
	for (let i = 1; i < p.length; i++) {
		if (p[i][0] >= x && p[i][0] > p[i - 1][0]) return d + dist(p[i - 1], p[i]) * Math.max(0, (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0]));
		d += dist(p[i - 1], p[i]);
	}
	return d;
};

// [seconds, x on the line]. Times are read off the recording this follows. Cursor's last stretch is vertical, so "end" is used.
const APPROVE = 12, END = 15.5, WAIT = 11;
const MOVES: Record<Agent, [number, number | "end"][]> = {
	grok: [[0, 58], [0.9, 147], [1.8, 185], [2.6, 208], [3.4, 215], [4.2, 326], [5.3, 326], [5.9, 415], [6.8, 425], [7.6, 505], [9, 505], [10, 558], [APPROVE, 558], [APPROVE + 0.5, 594]],
	claude: [[0, 58], [0.9, 120], [1.8, 147], [2.8, 205], [3.4, 215], [4.2, 326], [5.6, 326], [6.4, 415], [7.3, 440], [8.4, 505], [9.4, 540], [10, 560], [APPROVE, 560], [APPROVE + 1, 683]],
	codex: [[3.5, 237], [4.2, 326], [5.6, 326], [6.4, 415], [7.4, 440], [8.6, 505]],
	cursor: [[5.3, 326], [6.2, 415], [7, 420], [7.6, 505], [8.6, 505], [9.3, 594], [10.4, "end"], [APPROVE, "end"], [APPROVE + 0.5, 999]], // 999: past the last x, the whole line
};
const travelled = (a: Agent, t: number) => {
	const k = MOVES[a], d = (x: number | "end") => (x === "end" ? length(LINE[a]) - 30 : reach(LINE[a], x));
	if (t <= k[0][0]) return 0;
	for (let i = 1; i < k.length; i++) if (t < k[i][0]) { const p = (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]), e = p * p * (3 - 2 * p); return d(k[i - 1][1]) + (d(k[i][1]) - d(k[i - 1][1])) * e; }
	return d(k[k.length - 1][1]);
};

// [label, x, y, line it belongs to, where on that line, label position]
const STATIONS: [string, number, number, Agent, number | "end", "above" | "below" | "right" | "under-right"][] = [
	["Requests", 58, 111, "grok", 58, "above"], ["Summary", 147, 111, "grok", 147, "above"], ["Audit", 58, 181, "claude", 58, "above"], ["Colours", 147, 181, "claude", 147, "above"],
	["Plan", 237, 181, "claude", 237, "below"], ["Notes", 326, 111, "grok", 326, "above"], ["Pictures", 415, 111, "grok", 415, "above"], ["Help page", 505, 111, "grok", 505, "above"],
	["Tokens", 326, 181, "claude", 326, "above"], ["Contrast", 415, 181, "claude", 415, "above"], ["Review", 505, 181, "claude", 505, "above"], ["Switch", 326, 250, "codex", 326, "above"],
	["Tests", 415, 250, "codex", 415, "above"], ["Charts", 415, 320, "cursor", 415, "below"], ["Phones", 505, 320, "cursor", 505, "below"], ["Tablets", 594, 250, "cursor", 594, "right"],
	["Sign-off", 594, 181, "claude", 594, "under-right"], ["Live", 683, 181, "claude", 683, "above"],
];
const HUBS = new Set(["Plan", "Switch", "Review"]);
// The step counter, as the recording shows it: [from second, steps done].
const COUNT: [number, number][] = [[0, 0], [0.4, 1], [0.9, 2], [1.8, 3], [2.2, 4], [3.5, 5], [4.9, 6], [5.3, 8], [6.6, 10], [7.1, 12], [8.4, 15], [9.3, 16], [APPROVE + 0.4, 17], [APPROVE + 1, 18]];

const ICON: Record<Agent, string | null> = { claude: "/logos/claude.svg", codex: "/logos/codex.svg", grok: "/logos/grok.svg", cursor: null };
function Token({ agent, at: [x, y] }: { agent: Agent; at: Pt }) {
	const icon = ICON[agent];
	return (
		<g transform={`translate(${x} ${y})`}>
			<rect x={-12} y={-12} width={24} height={24} rx={7} fill="#fff" stroke={COLOR[agent]} strokeOpacity={0.45} strokeWidth={1.5} />
			{icon ? <image href={icon} x={-8} y={-8} width={16} height={16} /> : <path d="M0-7.5 6.5-3.75V3.75L0 7.5-6.5 3.75V-3.75ZM-6.5-3.75 0 0 6.5-3.75M0 0V7.5" fill="none" stroke="#18181b" strokeWidth={1.6} strokeLinejoin="round" />}
		</g>
	);
}

export function AgentMap() {
	const ref = useRef<HTMLDivElement>(null);
	const clock = useRef(0);
	const [t, setT] = useState(0);
	const [hover, setHover] = useState<Agent | "approve" | null>(null);
	const jump = (to: number) => { clock.current = to; setT(to); };

	useEffect(() => {
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return jump(WAIT);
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

	const at = Object.fromEntries((Object.keys(LINE) as Agent[]).map((a) => [a, travelled(a, t)])) as Record<Agent, number>;
	const lit = (a: Agent, x: number | "end") => t >= MOVES[a][0][0] && at[a] >= reach(LINE[a], x as number) - 0.5;
	const done = COUNT.filter(([from]) => t >= from).at(-1)![1];
	const waiting = t >= 10.4 && t < APPROVE, approved = t >= APPROVE && t < APPROVE + 0.6;
	// Hovering a line, or Approve, fades the others: what you'd be approving is the lines still waiting.
	const faded = (a: Agent) => (hover === "approve" ? (waiting && a === "codex") : hover !== null && hover !== a);
	const token = (a: Agent) => t >= MOVES[a][0][0] && !(a === "codex" && t > 8.6) && !(a !== "claude" && t >= APPROVE);
	const d = (p: Pt[]) => `M${p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join("L")}`;

	return (
		<div ref={ref} className="rounded-[24px] border border-black/5 bg-white p-4 text-left shadow-sm sm:p-6">
			<div className="flex items-center justify-between gap-3 text-[15px]">
				<span className="font-medium">Ship dark mode</span>
				<span className="flex items-center gap-2 whitespace-nowrap text-[14px] text-muted" aria-hidden="true">
					{!waiting && !approved && done < 18 && <svg viewBox="0 0 16 16" className="size-4 animate-spin" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">{[0, 45, 90, 135, 180, 225, 270, 315].map((r, i) => <path key={r} d="M8 1.5V4" transform={`rotate(${r} 8 8)`} opacity={0.3 + i * 0.1} />)}</svg>}
					{done === 18 && "✓"}
					{waiting ? "Waiting for Mara" : approved ? "Mara approved it" : `${done} of 18 steps`}
					{done === 18 && <button type="button" onClick={() => jump(0)} className="cursor-pointer" aria-label="Play again">↻</button>}
				</span>
			</div>

			<div className="relative">
				<svg viewBox="6 70 737 296" className="mt-3 w-full" role="img" aria-label="Four agents, Claude, Codex, Cursor and Grok Bot, work along their own lines towards one sign-off by a person, and only then does the change go live.">
					{(Object.keys(LINE) as Agent[]).map((a) => (
						<g key={a} opacity={faded(a) ? 0.15 : 1} style={{ transition: "opacity .25s" }} onPointerEnter={() => setHover(a)} onPointerLeave={() => setHover(null)}>
							<path d={d(LINE[a])} fill="none" stroke={COLOR[a]} strokeOpacity={0.28} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
							{at[a] > 0 && <path d={d(LINE[a])} fill="none" stroke={COLOR[a]} strokeWidth={3} strokeLinejoin="round" strokeDasharray={`${at[a]} ${length(LINE[a]) + 10}`} />}
						</g>
					))}
					{STATIONS.map(([label, x, y, a, on, place]) => {
						const is = lit(a, on);
						const [tx, ty, anchor] = place === "above" ? [x, y - 22, "middle"] : place === "below" ? [x, y + 32, "middle"] : place === "right" ? [x + 20, y + 5, "start"] : [x + 18, y + 26, "start"];
						return (
							<g key={label} opacity={faded(a) ? 0.3 : 1} style={{ transition: "opacity .25s" }}>
								{label !== "Sign-off" && <circle cx={x} cy={y} r={HUBS.has(label) ? 7.5 : 6} fill="#fff" strokeWidth={2.5} stroke={is ? (HUBS.has(label) ? "#18181b" : COLOR[a]) : HUBS.has(label) ? "#a1a1aa" : `${COLOR[a]}66`} />}
								<text x={tx} y={ty} textAnchor={anchor as "middle" | "start"} className="text-[14px] max-sm:text-[18px]" fill={is ? "#18181b" : "#8b8b93"}>{label}</text>
							</g>
						);
					})}
					<image href="/faces/4.svg" x={578} y={165} width={32} height={32} style={{ transformOrigin: "594px 181px", transform: waiting ? "scale(1.25)" : "none", transition: "transform .3s" }} />
					{(Object.keys(LINE) as Agent[]).map((a) => token(a) && <Token key={a} agent={a} at={pointAt(LINE[a], at[a])} />)}
				</svg>
				{waiting && (
					<button type="button" onClick={() => jump(APPROVE)} onPointerEnter={() => setHover("approve")} onPointerLeave={() => setHover(null)} onFocus={() => setHover("approve")} onBlur={() => setHover(null)}
						className="ui-pop absolute -translate-y-1/2 cursor-pointer whitespace-nowrap rounded-[8px] bg-[#18181b] px-3 py-1 text-[12px] font-medium text-white sm:text-[14px]"
						style={{ left: `${((610 - 6) / 737) * 100}%`, top: `${((206 - 70) / 296) * 100}%` }}>Approve</button>
				)}
			</div>

			<ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] sm:gap-x-6 sm:text-[14px]">
				{(Object.keys(NAME) as Agent[]).map((a) => (
					<li key={a} onPointerEnter={() => setHover(a)} onPointerLeave={() => setHover(null)} className="flex cursor-default items-center gap-2" style={{ opacity: faded(a) ? 0.35 : 1 }}>
						<span className="h-1 w-3.5 rounded-full" style={{ background: COLOR[a] }} />{NAME[a]}
					</li>
				))}
			</ul>
		</div>
	);
}
