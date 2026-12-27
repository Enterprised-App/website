// Two looping demos of an agent doing the work: a cursor using the Assistant page in the admin, and a terminal using the
// MCP server. Both follow the real product (Ask and Build modes, the Update button, the MCP tool names); the store and
// what is in it are sample content. They play only while on screen; with reduced motion they hold the finished state.
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

/** Seconds into a loop, running only while `ref` is on screen. */
function useLoop(seconds: number, still: number) {
	const ref = useRef<HTMLDivElement>(null);
	const [t, setT] = useState(0);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setT(still);
		let timer: ReturnType<typeof setInterval> | undefined;
		const io = new IntersectionObserver(([e]) => {
			clearInterval(timer);
			if (!e.isIntersecting) return;
			let last = performance.now();
			timer = setInterval(() => { const now = performance.now(), d = (now - last) / 1000; last = now; setT((x) => (x + d) % seconds); }, 50);
		});
		io.observe(el);
		return () => { io.disconnect(); clearInterval(timer); };
	}, [seconds, still]);
	return [ref, t] as const;
}

/** The part of `text` typed by time t, starting at `from`. */
const typed = (text: string, t: number, from: number, perSecond = 22) => text.slice(0, Math.max(0, Math.floor((t - from) * perSecond)));
const Caret = () => <i className="ml-px inline-block h-[1.05em] w-[1.5px] translate-y-[2px] animate-pulse bg-current" />;

// --- the admin ---

const ASK = "Which of my products are out of stock?", ANSWER = "Only the sampler box is marked out of stock. Everything else is available.", BUILD = "Make the header green and add a sale banner";
// Where the cursor is from each moment on, and when it clicks. Positions are on the 720×440 drawing.
const PATH: [number, number, number][] = [[0, 400, 300], [1, 62, 162], [2.6, 320, 410], [5.6, 506, 410], [9.8, 468, 62], [11, 320, 410], [13.6, 506, 410], [16.8, 80, 99], [19, 300, 280]];
const CLICKS = [1.8, 3.2, 6.2, 10.6, 11.4, 14.2, 17.8];
const NAV = ["Dashboard", "Assistant", "Products", "Theme", "History"];
const box = (x: number, y: number, w: number, h: number): CSSProperties => ({ position: "absolute", left: x, top: y, width: w, height: h });

function Admin({ t }: { t: number }) {
	const open = t >= 1.8, build = t >= 10.6, live = t >= 18.8;
	const [, cx, cy] = [...PATH].reverse().find(([at]) => t >= at) ?? PATH[0];
	const clicking = CLICKS.find((at) => t >= at - 0.08 && t < at + 0.3);
	const draft = !build ? (t < 6.2 ? typed(ASK, t, 3.4, 20) : "") : t < 14.2 ? typed(BUILD, t, 11.6, 25) : "";
	const focused = (t >= 3.2 && t < 6.2) || (t >= 11.4 && t < 14.2);
	const bubble = "flow-in max-w-[300px] rounded-2xl px-3 py-2 text-[13px] leading-[18px]";
	return <>
		<div style={box(0, 0, 720, 34)} className="flex items-center gap-1.5 border-b border-[#ececee] px-3">
			{["#e4e4e7", "#e4e4e7", "#e4e4e7"].map((c, i) => <i key={i} className="size-2.5 rounded-full" style={{ background: c }} />)}
			<span className="ml-3 rounded-full bg-[#f4f4f5] px-3 py-0.5 text-[11.5px] text-[#71717a]">app.enterprised.app</span>
		</div>
		<div style={box(0, 34, 160, 406)} className="border-r border-[#ececee] bg-[#fbfbfc]">
			<p className="absolute left-3 top-3 text-[13px] font-semibold">your-store</p>
			<span style={box(12, 50, 136, 30)} className={`grid place-items-center rounded-full text-[12px] font-semibold transition-all ${t >= 16.6 && !live ? "bg-[#111] text-white" : "bg-[#f0f0f1] text-[#a1a1aa]"} ${clicking === 17.8 ? "scale-95" : ""}`}>{t >= 17.8 && !live ? "Updating…" : "Update"}</span>
			{NAV.map((n, i) => <span key={n} style={box(8, 96 + i * 32, 144, 28)} className={`flex items-center rounded-lg px-3 text-[12.5px] font-medium ${n === (open ? "Assistant" : "Dashboard") ? "bg-[#ececee]" : ""}`}>{n}</span>)}
		</div>

		{!open ? (
			<div key="dash" className="flow-in">
				<p style={box(184, 50, 200, 30)} className="text-[22px] font-medium">Dashboard</p>
				{[0, 1, 2].map((i) => <div key={i} style={box(184 + i * 114, 96, 104, 64)} className="rounded-xl border border-[#ececee] p-3"><i className="block h-2 w-10 rounded bg-[#ececee]" /><i className="mt-3 block h-4 w-14 rounded bg-[#e4e4e7]" /></div>)}
				<div style={box(184, 174, 332, 240)} className="rounded-xl border border-[#ececee] p-4">{[88, 72, 94, 66, 80, 58].map((w, i) => <i key={i} className="mb-5 block h-2 rounded bg-[#f0f0f1]" style={{ width: `${w}%` }} />)}</div>
			</div>
		) : (
			<div key="chat" className="flow-in">
				<p style={box(184, 48, 160, 28)} className="text-[20px] font-medium">Assistant</p>
				<div style={box(384, 48, 132, 28)} className="flex rounded-full bg-[#f4f4f5] p-0.5 text-[12px] font-medium">
					{["Ask", "Build"].map((m) => <span key={m} className={`grid flex-1 place-items-center rounded-full transition-colors ${(m === "Build") === build ? "bg-white shadow-sm" : "text-[#71717a]"}`}>{m}</span>)}
				</div>
				<div style={box(184, 88, 332, 296)} className="flex flex-col justify-end gap-2 overflow-hidden">
					{t >= 6.2 && <p className={`${bubble} self-end bg-[#111] text-white`}>{ASK}</p>}
					{t >= 6.6 && t < 7.6 && <p className="flow-in animate-pulse text-[12px] text-[#71717a]">Reading store.json…</p>}
					{t >= 7.6 && <p className={`${bubble} self-start bg-[#f4f4f5]`}>{typed(ANSWER, t, 7.6, 48)}</p>}
					{t >= 14.2 && <p className={`${bubble} self-end bg-[#111] text-white`}>{BUILD}</p>}
					{t >= 14.7 && <p className="flow-in text-[12px] text-[#71717a]">{t < 15.5 ? "Editing custom.css…" : "✓ Edited custom.css"}</p>}
					{t >= 15.5 && <p className="flow-in text-[12px] text-[#71717a]">{t < 16.3 ? "Editing store.json…" : "✓ Edited store.json"}</p>}
					{t >= 16.4 && <p className={`${bubble} self-start bg-[#f4f4f5]`}>{typed("Done. Press Update to put it live.", t, 16.4, 48)}</p>}
				</div>
				<div style={box(184, 394, 340, 34)} className={`flex items-center rounded-full border px-3.5 text-[12.5px] ${focused ? "border-[#111]" : "border-[#e4e4e7]"}`}>
					<span className="min-w-0 flex-1 truncate">{draft}{focused && <Caret />}{!draft && !focused && <span className="text-[#a1a1aa]">{build ? "Describe a change…" : "Ask about your store…"}</span>}</span>
					<span className={`-mr-2 grid size-6 place-items-center rounded-full bg-[#111] text-[12px] text-white transition-transform ${clicking === 6.2 || clicking === 14.2 ? "scale-75" : ""}`}>↑</span>
				</div>
			</div>
		)}

		<div style={box(536, 34, 184, 406)} className="border-l border-[#ececee] bg-[#f7f7f8]">
			<p className="px-3 pt-3 text-[11.5px] font-medium text-[#71717a]">Your site</p>
			<div style={box(12, 34, 160, 300)} className="overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_#ececee]">
				<div className="flex h-9 items-center px-3 text-[11px] font-semibold transition-colors duration-700" style={{ background: live ? "#14603f" : "#fff", color: live ? "#fff" : "#111", borderBottom: "1px solid #ececee" }}>your-store</div>
				{live && <div className="ui-grow bg-[#ff4f01] py-1.5 text-center text-[10.5px] font-semibold text-white">Sale is on</div>}
				<div className="grid grid-cols-2 gap-2 p-2.5">{[0, 1, 2, 3].map((i) => <div key={i}><i className="block aspect-square rounded-lg bg-[#f0f0f1]" /><i className="mt-1.5 block h-1.5 w-4/5 rounded bg-[#e4e4e7]" /></div>)}</div>
			</div>
			{live && <p className="flow-in absolute inset-x-3 top-[346px] rounded-lg bg-[#111] py-1.5 text-center text-[11px] text-white">Your site is updated</p>}
		</div>

		<div className="pointer-events-none absolute left-0 top-0 transition-transform duration-700 ease-in-out motion-reduce:hidden" style={{ transform: `translate(${cx}px, ${cy}px)` }}>
			{clicking !== undefined && <i key={clicking} className="ui-ripple absolute -left-3 -top-3 size-6 rounded-full bg-[#ff4f01]" />}
			<svg width="20" height="22" viewBox="0 0 20 22" className={`relative drop-shadow transition-transform ${clicking !== undefined ? "scale-90" : ""}`}><path d="M2 1.5v16l4.5-4 3 7 3.200-1.400-3-6.800h6.300z" fill="#111" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
		</div>
	</>;
}

export function AdminDemo() {
	const [ref, t] = useLoop(22, 20);
	const [scale, setScale] = useState(1);
	useEffect(() => {
		const size = new ResizeObserver(([e]) => setScale(e.contentRect.width / 720));
		if (ref.current) size.observe(ref.current);
		return () => size.disconnect();
	}, [ref]);
	return (
		<div ref={ref} role="img" aria-label="Demo: a cursor asks the admin's assistant a question, then has it change the site and publishes the change" className="relative w-full" style={{ aspectRatio: "720 / 440" }}>
			<div aria-hidden="true" className="absolute left-0 top-0 h-[440px] w-[720px] origin-top-left overflow-hidden rounded-[18px] bg-white text-left text-[#18181b] shadow-[0_0_0_1px_#ececee,0_18px_40px_rgba(0,0,0,.07)]" style={{ transform: `scale(${scale})` }}>
				<Admin t={t} />
			</div>
		</div>
	);
}

// --- the terminal ---

const ADD = 'claude mcp add --transport http enterprised https://app.enterprised.app/mcp --header "Authorization: Bearer ent_…"';
const PROMPT = "Add a sale banner to my store and publish it";
const CALLS: [at: number, tool: string, what: string][] = [[9, "list_files", "your-store"], [10.1, "read_file", "store.json"], [11.2, "write_file", "custom.css"], [12.3, "write_file", "store.json"], [13.4, "deploy", "your-store"]];

export function TerminalDemo() {
	const [ref, t] = useLoop(19, 17);
	return (
		<div ref={ref} role="img" aria-label="Demo: a terminal connects Claude Code to Enterprised, which edits a store and publishes it" className="overflow-hidden rounded-[18px] bg-[#1c1c1f] text-left shadow-[0_18px_40px_rgba(0,0,0,.14)]">
			<div aria-hidden="true">
				<div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">{["#ff5f57", "#febc2e", "#28c840"].map((c) => <i key={c} className="size-2.5 rounded-full" style={{ background: c }} />)}<span className="ml-2 font-mono text-[11.5px] text-white/50">Terminal</span></div>
				<div className="h-[330px] space-y-1.5 overflow-hidden p-4 font-mono text-[12px] leading-[18px] text-white/90 sm:text-[13px]">
					<p className="break-words"><span className="text-[#28c840]">$ </span>{typed(ADD, t, 0.4, 45)}{t < 3.4 && <Caret />}</p>
					{t >= 3.6 && <p className="flow-in text-white/60">✓ Added MCP server enterprised</p>}
					{t >= 4.4 && <p><span className="text-[#28c840]">$ </span>{typed("claude", t, 4.6, 14)}{t < 5.4 && <Caret />}</p>}
					{t >= 5.6 && <p className="flow-in rounded-lg border border-white/15 px-3 py-1.5"><span className="text-[#d97757]">› </span>{typed(PROMPT, t, 5.9, 20)}{t < 8.4 && <Caret />}</p>}
					{CALLS.map(([at, tool, what]) => t >= at && (
						<p key={at} className="flow-in flex gap-2"><span className={t < at + 0.9 ? "animate-pulse text-[#febc2e]" : "text-[#28c840]"}>⏺</span><span className="min-w-0 truncate">enterprised · {tool} <span className="text-white/50">{what}</span></span></p>
					))}
					{t >= 15 && <p className="flow-in pt-1">{typed("Done. The sale banner is live on your store.", t, 15, 40)}</p>}
				</div>
			</div>
		</div>
	);
}
