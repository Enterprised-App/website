// A branch timeline that reviews itself: work lands on branches, pull requests are read, accepted or sent back, and merged
// into main. A 26.5s loop, drawn at 720×630 and scaled to fit. Everything in it is sample content, and reviewing branches
// is not in the product yet (the home page says so under it). It plays only while on screen; with reduced motion it holds
// the first frame.
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

const C = { blue: "#1d5fd1", green: "#0b8a5b", purple: "#b517bd", teal: "#0b8793", violet: "#6344dd", red: "#d31f4e", ink: "#18181b", grey: "#d4d4d8", muted: "#71717a" };
const TINT: Record<string, string> = { [C.green]: "#e3f5ec", [C.purple]: "#fbe8fb", [C.teal]: "#ddf3f5", [C.violet]: "#eeeafd", [C.red]: "#fde8ee" };

const BRANCH = {
	unlock: { label: "Faster unlock", color: C.violet, x: 205 },
	night: { label: "Dark mode", color: C.purple, x: 163 },
	history: { label: "Ride history", color: C.teal, x: 184 },
	pay: { label: "Apple Pay checkout", color: C.green, x: 142 },
	battery: { label: "Battery level on bikes", color: C.red, x: 120 },
} as const;
type Branch = keyof typeof BRANCH;

const PEOPLE: Record<string, [bg: string, skin: string, hair: string, shirt: string, long?: boolean]> = {
	Tomas: ["#e8a4a4", "#e3b08c", "#3b2418", "#2b2b30"],
	Maya: ["#ddd6d0", "#d9a27e", "#2a1a14", "#f4f1ee", true],
	Leo: ["#d9dde0", "#8d5a3b", "#17100c", "#3f4750"],
	Ines: ["#c9d8d4", "#e8b896", "#8a5a30", "#5b6b73", true],
	Jonas: ["#24494d", "#e6b795", "#c8a27a", "#dfe7ea"],
	Noah: ["#e7d9cf", "#dfa985", "#5a3a22", "#f1f1f1"],
};
function Face({ who, size }: { who: string; size: number }) {
	const [bg, skin, hair, shirt, long] = PEOPLE[who];
	return (
		<svg width={size} height={size} viewBox="0 0 32 32" className="block rounded-full">
			<rect width="32" height="32" fill={bg} />
			{long && <path d="M8 26V13a8 8 0 0 1 16 0v13z" fill={hair} />}
			<path d="M4 32c1-7 6-9 12-9s11 2 12 9z" fill={shirt} />
			<circle cx="16" cy="14.5" r="6.8" fill={skin} />
			<path d="M9 13c0-5 3-7.5 7-7.5s7 2.500 7 7.5c-3 0-6-1-8-3.5-1.500 2-3.500 3.200-6 3.500z" fill={hair} />
		</svg>
	);
}

type Pr = { id: string; title: string; who: string; color: string; time: string; line: string; asked: string; body: string; files: [string, number, number][]; commits: number; team: string };
const PR: Record<"bikes" | "pay" | "dark", Pr> = {
	bikes: { id: "bikes", title: "Group bikes on the map", who: "Tomas", color: C.blue, time: "1:05", line: "Tomas wants to add this to main", asked: "Tomas asked 1 h ago", body: "Bikes parked close together now share one pin with a number on it. Zooming in splits them apart.", files: [["map/cluster.ts", 114, 11], ["map/PinLayer.tsx", 40, 31]], commits: 3, team: "Engineering" },
	pay: { id: "pay", title: "Apple Pay checkout", who: "Maya", color: C.green, time: "1:35", line: "Maya wants to add this to main", asked: "Maya asked 1 h ago", body: "Riders can pay with Apple Pay at the end of a ride. A declined card now offers another card instead of ending the ride.", files: [["pay/AppleButton.tsx", 74, 0], ["pay/Sheet.tsx", 45, 14], ["pay/Receipt.tsx", 57, 0]], commits: 3, team: "Design" },
	dark: { id: "dark", title: "Dark mode", who: "Leo", color: C.purple, time: "2:31", line: "Leo wants to add this to main", asked: "Leo asked 18 min ago", body: "The whole app follows the phone’s light or dark setting. The map has its own night colours.", files: [["theme/colors.ts", 64, 22], ["theme/index.ts", 9, 3], ["map/style-night.json", 118, 0]], commits: 2, team: "Design" },
};

type Row = { id: string; kind: "push" | "start" | "pull" | "accept" | "sent"; title: string; who: string; branch?: Branch; time?: string };
const row = (id: string, kind: Row["kind"], title: string, who: string, branch?: Branch, time?: string): Row => ({ id, kind, title, who, branch, time });
const PREVIEW: Record<string, { who: string; when: string; text: string; files: string; add: number; del: number }> = {
	battery: { who: "Noah", when: "just now", text: "Refreshes every minute while the map is open.", files: "1 file changed", add: 47, del: 2 },
	retry: { who: "Ines", when: "3 min ago", text: "Tries three times before showing an error.", files: "2 files changed", add: 48, del: 4 },
};

type State = {
	clock: string; working: number; prs: (Pr & { checking?: number })[]; rows: Row[]; merged: Branch[]; toast?: string;
	review?: string; press?: "accept" | "back"; typed?: number; hover?: string; drawing?: string;
};
const START: State = {
	clock: "2:40", working: 5, merged: [],
	prs: [PR.bikes, PR.pay, { ...PR.dark, checking: 2 }],
	rows: [
		row("unlock", "push", "Unlock while the camera closes", "Ines", "unlock"),
		row("colours", "push", "Give the map night colours", "Leo", "night"),
		row("branch-unlock", "start", "New branch: Faster unlock", "Ines", "unlock", "2:05"),
		row("caught", "pull", "Jonas caught up with main", "Jonas", "history"),
		row("screen", "push", "Add the ride history screen", "Jonas", "history"),
		row("receipt", "push", "Show the receipt after payment", "Maya", "pay"),
	],
};

const add = (s: State, r: Row): State => ({ ...s, rows: [r, ...s.rows] });
const without = (s: State, id: string) => s.prs.filter((p) => p.id !== id);
const TYPED = "Make the button larger";
// [seconds, what changes]. Times are read off the recording this follows.
const EVENTS: [number, (s: State) => State][] = [
	[0.7, (s) => add({ ...s, clock: "2:41" }, row("month", "push", "Group rides by month", "Jonas", "history"))],
	[1.3, (s) => ({ ...s, prs: s.prs.map((p) => (p.id === "dark" ? { ...p, checking: 3 } : p)) })],
	[2.4, (s) => add({ ...s, clock: "2:42" }, row("retry", "push", "Try again when the signal drops", "Ines", "unlock"))],
	[2.6, (s) => ({ ...s, prs: s.prs.map((p) => ({ ...p, checking: undefined })) })],
	[3.2, (s) => ({ ...s, review: "bikes" })],
	[4.9, (s) => ({ ...s, press: "accept" })],
	[5.2, (s) => ({ ...s, review: undefined, press: undefined, drawing: "bikes" })],
	[6.0, (s) => add({ ...s, clock: "2:43", working: 4, drawing: undefined, prs: without(s, "bikes"), toast: "Group bikes on the map is now in main." }, row("in-bikes", "accept", "Group bikes on the map is now in main", "You", undefined, "2:43"))],
	[6.8, (s) => add({ ...s, clock: "2:44", working: 5 }, row("branch-battery", "start", "New branch: Battery level on bikes", "Noah", "battery", "2:44"))],
	[7.8, (s) => add({ ...s, clock: "2:45" }, row("battery", "push", "Read the battery level from bikes", "Noah", "battery"))],
	[8.1, (s) => ({ ...s, toast: undefined })],
	[8.6, (s) => ({ ...s, hover: "battery" })],
	[9.8, (s) => ({ ...s, hover: "retry" })],
	[11.0, (s) => ({ ...s, hover: undefined })],
	[11.4, (s) => ({ ...s, review: "pay" })],
	[12.5, (s) => ({ ...s, press: "back" })],
	[12.7, (s) => ({ ...s, press: undefined, typed: 0 })],
	...[...TYPED].map((_, i): [number, (s: State) => State] => [13.3 + i * 0.062, (s) => ({ ...s, typed: i + 1 })]),
	[14.8, (s) => ({ ...s, review: undefined, typed: undefined })],
	[15.2, (s) => add({ ...s, clock: "2:46", prs: without(s, "pay"), toast: "Sent back to Maya." }, row("sent", "sent", "You asked for changes", "You", "pay", "2:46"))],
	[16.0, (s) => add({ ...s, clock: "2:47" }, row("route", "push", "Draw the route on each ride", "Jonas", "history"))],
	[16.9, (s) => ({ ...s, toast: undefined })],
	[17.0, (s) => add({ ...s, clock: "2:48" }, row("card", "push", "Show the battery on the bike card", "Noah", "battery"))],
	[17.5, (s) => add({ ...s, clock: "2:49", prs: [...s.prs, { ...PR.pay, time: "2:49", line: "Maya fixed what you asked for", asked: "Maya fixed it 1 min ago", checking: 3 }] }, row("fix", "push", "Fix what you asked for", "Maya", "pay"))],
	[18.4, (s) => ({ ...s, prs: s.prs.map((p) => ({ ...p, checking: undefined })) })],
	[18.8, (s) => ({ ...s, review: "dark" })],
	[19.9, (s) => ({ ...s, press: "accept" })],
	[20.1, (s) => ({ ...s, review: undefined, press: undefined, drawing: "dark" })],
	[20.8, (s) => add({ ...s, clock: "2:50", working: 4, drawing: undefined, merged: ["night"], prs: without(s, "dark"), toast: "Dark mode is now in main." }, row("in-dark", "accept", "Dark mode is now in main", "You", undefined, "2:50"))],
	[21.4, (s) => ({ ...s, review: "pay" })],
	[22.2, (s) => ({ ...s, press: "accept" })],
	[22.4, (s) => ({ ...s, review: undefined, press: undefined, drawing: "pay" })],
	[23.1, (s) => add({ ...s, clock: "2:51", working: 3, drawing: undefined, merged: ["night", "pay"], prs: [], toast: "Apple Pay checkout is now in main." }, row("in-pay", "accept", "Apple Pay checkout is now in main", "You", undefined, "2:51"))],
	[24.9, (s) => ({ ...s, toast: undefined })],
	[25.4, () => START],
];
const LOOP = 26.5;
const FRAMES = EVENTS.reduce<State[]>((all, [, f]) => [...all, f(all[all.length - 1])], [START]);

const at = (x: number, y: number, style?: CSSProperties): CSSProperties => ({ position: "absolute", left: 0, top: 0, transform: `translate(${x}px, ${y}px)`, ...style });
const MOVE = "transition-[transform,opacity,height,border-color] duration-500 ease-in-out";
const Dot = ({ x, y, r, color, fill = "#fff" }: { x: number; y: number; r: number; color: string; fill?: string }) =>
	<i className={MOVE} style={at(x - r, y - r, { width: r * 2, height: r * 2, borderRadius: r, border: `1.5px solid ${color}`, background: fill })} />;

/** A pull request's branch: out of main under its row, right to its lane, then down. */
function Fork({ x, y, color, strong, dim }: { x: number; y: number; color: string; strong?: boolean; dim?: boolean }) {
	const line = `${strong ? 2.5 : 1.5}px dashed ${color}`;
	return (
		<div className={MOVE} style={at(0, y, { opacity: dim ? 0.2 : 1 })}>
			<i style={{ position: "absolute", left: 95, top: 6, width: 10, height: 17, borderLeft: line, borderBottom: line, borderBottomLeftRadius: 8 }} />
			<i style={{ position: "absolute", left: 105, top: 21.5, width: x - 104, height: 12, borderTop: line, borderRight: line, borderTopRightRadius: 8 }} />
			<i style={{ position: "absolute", left: x - (strong ? 1.5 : 0.5), top: 33, height: 600, borderLeft: line }} />
		</div>
	);
}

const ICON: Record<Row["kind"], [string, string, string]> = { push: ["↑", "Pushed", C.muted], start: ["+", "Started", C.muted], pull: ["↓", "Pulled", C.muted], accept: ["✓", "Accepted", C.green], sent: ["↩", "Sent back", "#c2410c"] };
const Btn = ({ children, className = "", pressed }: { children: ReactNode; className?: string; pressed?: boolean }) =>
	<span className={`grid h-[30px] place-items-center whitespace-nowrap rounded-lg px-3.5 text-[13px] font-medium transition-transform ${pressed ? "scale-90" : ""} ${className}`}>{children}</span>;
const OUTLINE = "shadow-[inset_0_0_0_1px_#e4e4e7]";
const Diff = ({ add, del }: { add: number; del: number }) => <><span style={{ color: C.green }}>+{add}</span> <span style={{ color: "#dc4a26" }}>−{del}</span></>;

function Review({ pr, s }: { pr: Pr; s: State }) {
	const max = Math.max(...pr.files.map(([, a, d]) => a + d));
	const [a, d] = pr.files.reduce(([x, y], f) => [x + f[1], y + f[2]], [0, 0]);
	return (
		<div key={pr.id} className="flow-open absolute left-[221px] top-[118px] w-[480px] overflow-hidden rounded-[14px] bg-white shadow-[0_14px_36px_rgba(0,0,0,.12)]" style={{ border: `1px solid ${pr.color}55` }}>
			<div className="relative px-[13px] pb-[13px] pt-[10px]">
				<div className="flex items-start gap-2.5">
					<Face who={pr.who} size={33} />
					<div className="min-w-0 flex-1"><p className="text-[14px] font-medium leading-[18px]">{pr.title}</p><p className="text-[12px] leading-4" style={{ color: C.muted }}>{pr.asked}</p></div>
					<Btn className={OUTLINE}>Close</Btn>
				</div>
				<div className="pl-[40px]">
					<p className="mt-2.5 text-[13px] leading-[18px] text-[#3f3f46]">{pr.body}</p>
					<div className="mt-2.5 border-y border-[#efeff1] py-1.5">
						{pr.files.map(([name, add, del]) => (
							<div key={name} className="flex h-[25px] items-center text-[12px]">
								<span className="flex-1">{name}</span>
								<span className="mr-3 flex w-[68px] gap-0.5"><i className="h-1 rounded-full" style={{ width: (add / max) * 62, background: "#1fa463" }} /><i className="h-1 rounded-full" style={{ width: (del / max) * 62, background: "#e5532d" }} /></span>
								<span className="w-9 text-right" style={{ color: C.green }}>+{add}</span><span className="w-9 text-right" style={{ color: "#dc4a26" }}>−{del}</span>
							</div>
						))}
					</div>
					<div className="mt-2 grid grid-cols-[66px_152px_66px_1fr] gap-y-2 text-[13px] leading-[18px]" style={{ color: C.muted }}>
						<span>Checks</span><span className="text-[#18181b]">☑ 3/3</span><span>Team</span><span className="text-[#18181b]">{pr.team}</span>
						<span>Commits</span><span className="text-[#18181b]">⊸ {pr.commits}</span><span>Lines</span><span>± <Diff add={a} del={d} /></span>
					</div>
					<div className="mt-3 flex gap-2">
						{s.typed === undefined ? <>
							<Btn className="bg-[#1d5fe8] text-white" pressed={s.press === "accept"}>Accept</Btn>
							<Btn className={OUTLINE} pressed={s.press === "back"}>Send back</Btn>
						</> : <>
							<span className="flex h-[30px] flex-1 items-center rounded-lg border-[1.5px] border-[#1d5fe8] px-2.5 text-[13px] shadow-[0_0_0_3px_#1d5fe81f]">{s.typed ? TYPED.slice(0, s.typed) : null}<i className="h-3.5 w-px animate-pulse bg-[#18181b]" />{!s.typed && <span className="text-[#a1a1aa]">What should {pr.who} change?</span>}</span>
							<Btn className="bg-[#1d5fe8] text-white">Send</Btn><Btn className={OUTLINE}>Cancel</Btn>
						</>}
					</div>
				</div>
			</div>
		</div>
	);
}

function Scene({ s }: { s: State }) {
	const n = s.prs.length;
	const nowY = n ? 139 + n * 63 : 202;
	const prY = (i: number) => 147 + i * 63;
	const rowY = (i: number) => nowY + 42 + i * 46.25;
	const review = s.prs.find((p) => p.id === s.review);
	const dim = review ? 0.2 : 1;
	const hovered = s.rows.findIndex((r) => r.id === s.hover);
	const preview = s.hover ? PREVIEW[s.hover] : undefined;
	const gone = (r: Row) => r.branch !== undefined && s.merged.includes(r.branch);
	return <>
		<span className="absolute left-[18px] top-[13px] grid size-[27px] place-items-center rounded-lg bg-[#e5eefc]">
			<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke={C.blue} strokeWidth="1.8" strokeLinecap="round"><path d="M4 2v12M4 11c5 0 8-2 8-5" /><circle cx="12" cy="4" r="1.6" /></svg>
		</span>
		<span className="absolute left-[55px] top-[16px] text-[15px] font-medium">rider-app</span>
		<span className="absolute right-[19px] top-[19px] flex items-center gap-1 text-[12px]" style={{ color: C.muted }}>
			{[C.blue, C.teal, C.purple, C.teal, C.violet].slice(0, s.working).map((c, i) => <i key={i} className="size-1.5 animate-pulse rounded-full" style={{ background: c, animationDelay: `${i * 0.25}s` }} />)}
			<span className="ml-1">{s.working} working now</span>
		</span>
		<span className="absolute left-[68px] top-[82px] rounded-md border border-[#e4e4e7] bg-[#f4f4f5] px-[7px] text-[12px] leading-[19px]">⑂ main</span>
		<span className="absolute left-[234px] top-[84px] flex items-center gap-2.5 text-[14px] leading-[18px]">Pull requests{n > 0 && <span className="rounded-md bg-[#e5eefc] px-1.5 text-[12px] font-medium" style={{ color: C.blue }}>{n}</span>}</span>
		{n === 0 && <p className="flow-in absolute left-[234px] top-[129px] text-[12px]" style={{ color: C.muted }}>You are all caught up. New requests will land here.</p>}

		<div className="absolute inset-x-0 bottom-0 top-0 [clip-path:inset(0_0_32px_0)] [mask-image:linear-gradient(#000_555px,transparent_598px)]">
			{/* main: dashed and grey above now, solid below */}
			<i className="absolute left-[94.5px] top-[106px] border-l border-dashed border-[#c4c4c8]" style={{ height: nowY - 106 }} />
			<i className={`${MOVE} w-[2px]`} style={at(94, nowY, { height: 640 - nowY, background: C.ink, opacity: dim === 1 ? 1 : 0.9 })} />

			{/* lanes under now */}
			<div style={{ opacity: dim, transition: "opacity .4s" }}>
				{(Object.keys(BRANCH) as Branch[]).map((b) => {
					const { x, color } = BRANCH[b];
					const mine = s.rows.findIndex((r) => r.branch === b);
					// like the recording: an open pull request's branch stays dashed, turning solid only from its first commit
					if (mine < 0 || (b === "pay" && !s.rows.some((r) => r.kind === "sent"))) return null;
					const done = s.merged.includes(b);
					const start = s.rows.findIndex((r) => r.branch === b && r.kind === "start");
					const end = start < 0 ? 640 : rowY(start) + 14;
					const c = done ? C.grey : color;
					// a merged lane hangs from its "is now in main" row instead of from now
					const into = done ? s.rows.findIndex((r) => r.id === (b === "night" ? "in-dark" : "in-pay")) : -1;
					const top = into >= 0 ? rowY(into) + 24 : b === "night" ? rowY(mine) : nowY;
					return (
						<div key={b} className="flow-in">
							<i className={MOVE} style={at(x - 0.75, top, { width: 1.5, height: end - top, background: c })} />
							{into >= 0 && <i className={MOVE} style={at(95, rowY(into) + 8, { width: x - 94, height: 16, borderTop: `1.5px solid ${c}`, borderRight: `1.5px solid ${c}`, borderTopRightRadius: 8 })} />}
							{start >= 0 && <i className={MOVE} style={at(95, end - 1, { width: x - 94, height: 16, borderBottom: `1.5px solid ${c}`, borderRight: `1.5px solid ${c}`, borderBottomRightRadius: 8 })} />}
							{into < 0 && b !== "night" && <Dot x={x} y={nowY} r={3.5} color={color} fill={color} />}
						</div>
					);
				})}
			</div>

			{s.prs.map((p, i) => {
				const on = p.id === s.review;
				return (
					<div key={p.id} className="flow-in">
						<Fork x={p.id === "bikes" ? 121 : p.id === "pay" ? 142 : 163} y={prY(i)} color={p.color} strong={on} dim={!!review && !on} />
						<i className={MOVE} style={at(100, prY(i) - 0.5, { width: 117, height: on ? 2 : 1, background: p.color, opacity: on ? 1 : review ? 0.15 : 0.4 })} />
						<Dot x={95} y={prY(i)} r={5} color={p.color} />
						<Dot x={221} y={prY(i)} r={3.5} color={p.color} />
						<span className={`${MOVE} w-[90px] text-center text-[12px]`} style={at(0, prY(i) - 9, { color: C.muted, opacity: on ? 1 : dim })}>{p.time}</span>
						<div className={`${MOVE} h-[36px]`} style={at(0, prY(i) - 18, { width: 720, opacity: dim })}>
							<span className="absolute left-[232px] top-px"><Face who={p.who} size={34} /></span>
							<p className="absolute left-[275px] top-0 text-[14px] font-medium leading-[18px]">{p.title}</p>
							<p className="absolute left-[275px] top-[19px] text-[12px] leading-4" style={{ color: C.muted }}>{p.line}</p>
							{p.checking && <span className="absolute right-[118px] top-[9px] flex items-center gap-2 text-[12px]" style={{ color: C.muted }}><span className="h-1 w-[52px] overflow-hidden rounded-full bg-[#e4e4e7]"><i className="block h-full animate-pulse rounded-full bg-[#ea580c]" style={{ width: `${p.checking * 28}%` }} /></span>Checking {p.checking}/3</span>}
							<Btn className={`absolute right-[32px] top-[5px] h-[26px]! ${p.checking ? OUTLINE : "bg-[#e5eefc] text-[#1d5fd1] shadow-[inset_0_0_0_1px_#c9dcf8]"}`}>Review</Btn>
						</div>
					</div>
				);
			})}

			{/* now */}
			<i className={`${MOVE} h-px w-[620px]`} style={at(76, nowY, { background: `linear-gradient(to right, ${C.blue}88 60%, transparent)`, opacity: review ? 0.5 : 1 })} />
			<Dot x={76} y={nowY} r={3} color={C.blue} fill={C.blue} />
			<span className={`${MOVE} rounded-md border border-[#c9dcf8] bg-[#e5eefc] text-center text-[12px] font-medium leading-[18px]`} style={at(27, nowY - 10, { width: 38, color: C.blue })}>{s.clock}</span>

			{hovered >= 0 && <i className="flow-in rounded-lg bg-[#f4f4f5]" style={at(196, rowY(hovered) - 23, { width: 625 - 14, height: 45 })} />}

			<div style={{ opacity: dim, transition: "opacity .4s" }}>
				{s.rows.map((r, i) => {
					const b = r.branch ? BRANCH[r.branch] : undefined;
					const old = gone(r);
					const soft = old || r.kind === "start" || r.kind === "pull" || r.kind === "sent";
					const [glyph, word, tone] = ICON[r.kind];
					const x = b ? b.x : 95;
					return (
						<div key={r.id} className={`flow-in ${MOVE} h-[36px]`} style={at(0, rowY(i) - 18, { width: 720 })}>
							{r.time && <span className="absolute left-0 top-[9px] w-[90px] text-center text-[12px]" style={{ color: C.muted }}>{r.time}</span>}
							{r.kind === "accept" ? <span className="absolute left-[86px] top-[9px] grid size-[18px] place-items-center rounded-full bg-[#18181b] text-[11px] text-white">✓</span>
								: r.kind === "push" ? <span className={`absolute top-[7px] rounded-full border-[1.5px] bg-white p-px ${old ? "opacity-50 grayscale" : ""}`} style={{ left: x - 11.5, borderColor: old ? C.grey : b?.color }}><Face who={r.who} size={18} /></span>
								: <i className="absolute rounded-full border-[1.5px] bg-white" style={{ left: x - (r.kind === "sent" ? 7 : 4.5), top: r.kind === "sent" ? 11 : 13.5, width: r.kind === "sent" ? 14 : 9, height: r.kind === "sent" ? 14 : 9, borderColor: old ? C.grey : b?.color }} />}
							<p className={`absolute left-[234px] top-0 text-[13px] leading-[18px] ${soft ? "" : "font-medium"}`} style={{ color: soft ? C.muted : C.ink }}>{r.title}</p>
							<p className="absolute left-[234px] top-[18px] flex items-center gap-2 text-[12px] leading-[18px]" style={{ color: C.muted }}>{r.who}{b && <span className="rounded px-1 text-[11.5px] font-medium leading-4" style={{ background: old ? "#f4f4f5" : TINT[b.color], color: old ? C.muted : b.color }}>{b.label}</span>}</p>
							<span className="absolute left-[620px] top-[9px] text-[12px]" style={{ color: tone }}>{glyph}</span>
							<span className="absolute left-[634px] top-[9px] text-[12px]" style={{ color: C.muted }}>{word}</span>
						</div>
					);
				})}
			</div>

			{/* the accepted branch drawing itself up into main */}
			{s.prs.map((p, i) => p.id === s.drawing && (
				<div key={p.id} className="flow-draw absolute inset-0">
					<i style={{ position: "absolute", left: 95, top: prY(i) + 6, width: 10, height: 17, borderLeft: `2.5px solid ${p.color}`, borderBottom: `2.5px solid ${p.color}`, borderBottomLeftRadius: 8 }} />
					<i style={{ position: "absolute", left: 105, top: prY(i) + 20.5, width: (p.id === "bikes" ? 121 : p.id === "pay" ? 142 : 163) - 104, height: 13, borderTop: `2.5px solid ${p.color}`, borderRight: `2.5px solid ${p.color}`, borderTopRightRadius: 8 }} />
					<i style={{ position: "absolute", left: (p.id === "bikes" ? 121 : p.id === "pay" ? 142 : 163) - 1.5, top: prY(i) + 33, bottom: 0, width: 2.5, background: p.color }} />
				</div>
			))}
		</div>

		{preview && hovered >= 0 && (
			<div key={s.hover} className="flow-in absolute left-[234px] w-[284px] rounded-xl border border-[#ececee] bg-white px-3 py-2 shadow-[0_10px_28px_rgba(0,0,0,.12)]" style={{ top: rowY(hovered) + 21 }}>
				<p className="flex items-center gap-2.5 text-[13px] font-medium"><Face who={preview.who} size={24} />{preview.who}<span className="text-[12px] font-normal" style={{ color: C.muted }}>{preview.when}</span></p>
				<p className="mt-2 text-[13px] leading-[18px] text-[#3f3f46]">{preview.text}</p>
				<p className="mt-3 flex gap-2 border-t border-[#efeff1] pt-2 text-[12px]" style={{ color: C.muted }}>{preview.files} <Diff add={preview.add} del={preview.del} /></p>
			</div>
		)}
		{review && <Review pr={review} s={s} />}
		{s.toast && <div className="absolute inset-x-0 bottom-[31px] flex justify-center"><p key={s.toast} className="flow-in flex h-9 items-center gap-7 whitespace-nowrap rounded-[10px] bg-[#1c1c1f] pl-3.5 pr-1.5 text-[13px] text-white shadow-lg">{s.toast}<span className="rounded-md bg-white/10 px-2.5 py-1 text-[12px] font-medium">Undo</span></p></div>}
	</>;
}

export function AgentFlow() {
	const ref = useRef<HTMLDivElement>(null);
	const [scale, setScale] = useState(1);
	const [frame, setFrame] = useState(0);
	const clock = useRef(0);
	const [seen, setSeen] = useState(false);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const size = new ResizeObserver(([e]) => setScale(e.contentRect.width / 720));
		size.observe(el);
		const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
		if (!matchMedia("(prefers-reduced-motion: reduce)").matches) io.observe(el);
		return () => { size.disconnect(); io.disconnect(); };
	}, []);
	useEffect(() => {
		if (!seen) return;
		let last = performance.now();
		const t = setInterval(() => {
			const now = performance.now();
			clock.current = (clock.current + (now - last) / 1000) % LOOP;
			last = now;
			const next = EVENTS.findIndex(([when]) => when > clock.current);
			setFrame(next < 0 ? EVENTS.length : next);
		}, 50);
		return () => clearInterval(t);
	}, [seen]);
	return (
		<div ref={ref} role="img" aria-label="Illustration: work on several branches is reviewed, accepted or sent back, and merged into main" className="relative w-full" style={{ aspectRatio: "720 / 630" }}>
			<div aria-hidden="true" className="absolute left-0 top-0 h-[630px] w-[720px] origin-top-left overflow-hidden rounded-[20px] bg-white text-left text-[#18181b] shadow-[0_0_0_1px_#ececee,0_18px_40px_rgba(0,0,0,.07)]" style={{ transform: `scale(${scale})` }}>
				<Scene s={FRAMES[frame]} />
			</div>
		</div>
	);
}
