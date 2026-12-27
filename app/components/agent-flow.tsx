// Agents propose, the owner decides: a looping picture of draft keys and the admin's Changes page. Everything shown is
// sample content. It plays only while on screen; with reduced motion it stays on the first frame.
import { useEffect, useRef, useState } from "react";

const AGENTS = [
	{ name: "Claude", color: "#c25e00" },
	{ name: "Codex", color: "#0f766e" },
	{ name: "SEO agent", color: "#7c3aed" },
];
type Item = { id: string; agent: number; title: string };
const P: Item[] = [
	{ id: "a", agent: 0, title: "Add pages for Pune and Surat" },
	{ id: "b", agent: 1, title: "New checkout banner" },
	{ id: "c", agent: 2, title: "Rewrite 12 product titles" },
];
const B2: Item = { id: "b2", agent: 1, title: "Checkout banner, shorter" };
const [A, B, C] = P;
type Log = { id: string; agent: number; title: string; note: string };
const START: Log[] = [
	{ id: "l3", agent: 2, title: "Checked titles on 40 products", note: "Read" },
	{ id: "l2", agent: 1, title: "Drafted a checkout banner", note: "Proposed" },
	{ id: "l1", agent: 0, title: "Read this week's enquiries", note: "Read" },
];

type Frame = { waiting: Item[]; log: Log[]; open?: Item; press?: "approve" | "reject"; toast?: string; ms: number };
const add = (log: Log[], i: Item, note: string, title = i.title): Log[] => [{ id: i.id + note, agent: i.agent, title, note }, ...log];
const L1 = add(START, A, "Approved", `${A.title}: applied`);
const L2 = add(L1, B, "Rejected", `${B.title}: "Make it shorter"`);
const L3 = add(L2, B2, "Proposed");
const L4 = add(L3, C, "Approved", `${C.title}: applied`);
const L5 = add(L4, B2, "Approved", `${B2.title}: applied`);
const FRAMES: Frame[] = [
	{ waiting: [A, B, C], log: START, ms: 2200 },
	{ waiting: [A, B, C], log: START, open: A, ms: 2400 },
	{ waiting: [A, B, C], log: START, open: A, press: "approve", ms: 500 },
	{ waiting: [B, C], log: L1, toast: "Approved and applied.", ms: 2000 },
	{ waiting: [B, C], log: L1, open: B, ms: 2200 },
	{ waiting: [B, C], log: L1, open: B, press: "reject", ms: 900 },
	{ waiting: [C], log: L2, toast: "Rejected. Nothing was changed.", ms: 2000 },
	{ waiting: [C, B2], log: L3, ms: 1800 },
	{ waiting: [B2], log: L4, toast: "Approved and applied.", ms: 1600 },
	{ waiting: [], log: L5, toast: "Approved and applied.", ms: 2400 },
];

const LINE = "#e6dfdb";
const lane = (agent: number) => 46 + agent * 18; // x of an agent's line
const ROW = 56, TOP = 36;

export function AgentFlow() {
	const ref = useRef<HTMLDivElement>(null);
	const [i, setI] = useState(0);
	const [seen, setSeen] = useState(false);
	useEffect(() => {
		if (!ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
		io.observe(ref.current);
		return () => io.disconnect();
	}, []);
	useEffect(() => {
		if (!seen) return;
		const t = setTimeout(() => setI((n) => (n + 1) % FRAMES.length), FRAMES[i].ms);
		return () => clearTimeout(t);
	}, [i, seen]);
	const f = FRAMES[i];
	const logTop = TOP + f.waiting.length * ROW + 16;
	// Waiting rows first, then the log below the "now" line. Everything slides to its new place.
	const rows = [
		...f.waiting.map((w, n) => ({ ...w, y: TOP + n * ROW, note: "" })),
		...f.log.slice(0, 7).map((l, n) => ({ ...l, y: logTop + 12 + n * ROW })),
	];
	return (
		<div ref={ref} role="img" aria-label="Example: agents propose changes, the owner approves or rejects each one, and only approved changes are applied"
			className="relative h-[460px] overflow-hidden rounded-[22px] bg-white text-left text-ink" style={{ boxShadow: `inset 0 0 0 1px ${LINE}` }}>
			<div aria-hidden="true">
				<div className="flex items-center justify-between px-5 py-4 text-[14px]">
					<span className="font-medium">your-store</span>
					<span className="flex items-center gap-1.5 text-muted">{AGENTS.map((a) => <i key={a.name} className="size-1.5 animate-pulse rounded-full" style={{ background: a.color }} />)}3 agents working</span>
				</div>
				<div className="relative h-[408px] [mask-image:linear-gradient(#000_80%,transparent)]">
					<p className="absolute left-[112px] top-1 text-[13px] font-medium">Waiting for you: {f.waiting.length}</p>
					<i className="absolute bottom-0 left-[22px] top-2 w-0.5 bg-[#111]" />
					{AGENTS.map((a, n) => <i key={a.name} className="absolute bottom-0 w-0.5 transition-all duration-500" style={{ left: lane(n), top: logTop, background: a.color }} />)}
					<i className="absolute left-4 right-4 h-px bg-ink/30 transition-all duration-500" style={{ top: logTop }} />
					{f.waiting.map((w, n) => (
						<i key={w.id} className="flow-in absolute border-l-2 border-dashed transition-all duration-500" style={{ left: lane(w.agent), top: TOP + n * ROW + ROW / 2 + 6, height: logTop - (TOP + n * ROW + ROW / 2 + 6), borderColor: AGENTS[w.agent].color }} />
					))}
					{rows.map((r) => (
						<div key={r.id} className="flow-in absolute left-0 right-0 top-0 flex h-[56px] items-center transition-transform duration-500" style={{ transform: `translateY(${r.y}px)` }}>
							<i className="absolute size-3 rounded-full border-2 bg-white" style={{ left: (r.note === "Approved" ? 23 : lane(r.agent) + 1) - 6, borderColor: r.note === "Approved" ? "#111" : AGENTS[r.agent].color }} />
							<div className="ml-[112px] min-w-0 flex-1">
								<p className="truncate text-[14px] font-medium leading-tight">{r.title}</p>
								<p className="text-[12px] leading-tight" style={{ color: AGENTS[r.agent].color }}>{AGENTS[r.agent].name}</p>
							</div>
							<span className={`mx-4 shrink-0 text-[13px] ${r.note ? "text-muted" : "rounded-full bg-[#111] px-3 py-1 font-medium text-white"}`}>{r.note || "Review"}</span>
						</div>
					))}
				</div>
				{f.open && (
					<div key={f.open.id} className="flow-in absolute left-4 right-4 top-[88px] rounded-2xl bg-white p-4 shadow-[0_12px_40px_rgba(0,0,0,.14),0_0_0_1px_#e6dfdb] sm:left-[104px]">
						<p className="text-[15px] font-medium">{f.open.title}</p>
						<p className="mt-1 text-[13px] text-muted">{AGENTS[f.open.agent].name} proposed this. Nothing is live until you approve it.</p>
						<div className="mt-3 flex items-center gap-2 text-[13px] font-medium">
							<span className={`rounded-full bg-[#111] px-3.5 py-1.5 text-white transition-transform ${f.press === "approve" ? "scale-90" : ""}`}>Approve and apply</span>
							<span className={`rounded-full px-3.5 py-1.5 transition-transform ${f.press === "reject" ? "scale-90 bg-[#f3efec]" : ""}`} style={{ boxShadow: `inset 0 0 0 1px ${LINE}` }}>Reject</span>
							{f.press === "reject" && <span className="flow-in truncate font-normal text-muted">Make it shorter</span>}
						</div>
					</div>
				)}
				{f.toast && <p key={i} className="flow-in absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-[#111] px-4 py-2 text-[13px] text-white">{f.toast}</p>}
			</div>
		</div>
	);
}
