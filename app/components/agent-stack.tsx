import { useEffect, useRef, useState } from "react";
import { LINES } from "./blueprint-letters";

const PURPLE = "#5b1cf0", GREEN = "#3fd06b", CYAN = "#3cc4ee", YELLOW = "#f2b522", PINK = "#ee3a78";
const PALETTE = [PURPLE, GREEN, CYAN, YELLOW, PINK];
const tint = (color: string, pct: number) => `color-mix(in srgb, ${color} ${pct}%, white)`;

type Pt = [number, number];
type Node = { x: number; y: number; g: number; square: boolean; moves: Pt[] };
type Cmd = { c: string; pts: Pt[] };
// A letter's colour, and the darker shade that outlines it.
const hue = (l: number, g: number) => PALETTE[(g + l * 2) % PALETTE.length];
const edge = (color: string) => `color-mix(in srgb, ${color} 60%, black)`;

/** Splits each letter's path into commands, and notes which points follow each anchor. */
function parse({ glyphs, corners }: (typeof LINES)[number]) {
	const square = new Set(corners.split(","));
	const nodes = new Map<string, Node & { set: Set<Pt> }>();
	const letters = glyphs.map((d, g) => {
		const cmds: Cmd[] = [...d.matchAll(/([MLQCZ])([^MLQCZ]*)/g)].map(([, c, args]) => {
			const n = args.trim() ? args.trim().split(" ").map(Number) : [];
			return { c, pts: Array.from({ length: n.length / 2 }, (_, i): Pt => [n[i * 2], n[i * 2 + 1]]) };
		});
		cmds.forEach(({ pts }, i) => {
			const end = pts.at(-1);
			if (!end) return;
			const point = end.join(" "), key = `${g} ${point}`;
			const node = nodes.get(key) ?? { x: end[0], y: end[1], g, square: square.has(point), moves: [], set: new Set<Pt>() };
			nodes.set(key, node);
			node.set.add(end);
			if (pts.length > 1) node.set.add(pts.at(-2)!);
			const next = cmds[i + 1]?.pts;
			if (next && next.length > 1) node.set.add(next[0]);
		});
		return cmds;
	});
	return { letters, nodes: [...nodes.values()].map((n) => ({ ...n, moves: [...n.set] })) };
}
const toD = (cmds: Cmd[]) => cmds.map((c) => c.c + c.pts.map((p) => p.join(" ")).join(" ")).join("");

const JUMBLE = 65; // how far a point can start from home, in font units

/** Throws every point somewhere near its home, the same way on the server and the browser, so the words can't be read. */
function jumble(line: ReturnType<typeof parse>, l: number) {
	const pull = new Map<Pt, Pt[]>(); // a control point shared by two anchors goes half way with each
	line.nodes.forEach((n, i) => {
		const r = (k: number) => { const v = Math.sin((l * 601 + i + 1) * k) * 43758.5453; return (v - Math.floor(v) - 0.5) * 2 * JUMBLE; };
		const off: Pt = [r(12.9), r(78.2)];
		n.moves.forEach((p) => pull.set(p, [...(pull.get(p) ?? []), off]));
	});
	const points = [...pull].map(([p, offs]) => ({ p, home: [...p] as Pt, off: [0, 1].map((a) => offs.reduce((sum, o) => sum + o[a], 0) / offs.length) as Pt }));
	const nodes = line.nodes.map((n) => ({ n, home: [n.x, n.y] as Pt, off: points.find((q) => q.p === n.moves.find((p) => p[0] === n.x && p[1] === n.y))!.off }));
	/** k: 0 fully jumbled, 1 in shape. */
	const settle = (k: number) => {
		points.forEach(({ p, home, off }) => { p[0] = Math.round(home[0] + off[0] * (1 - k)); p[1] = Math.round(home[1] + off[1] * (1 - k)); });
		nodes.forEach(({ n, home, off }) => { n.x = Math.round(home[0] + off[0] * (1 - k)); n.y = Math.round(home[1] + off[1] * (1 - k)); });
	};
	settle(0);
	return { ...line, settle };
}

/** The headline as a font editor would show it. Every anchor point can be dragged. */
function Letters() {
	const [version, setVersion] = useState(0); // bumping it throws away the edits
	const [edited, setEdited] = useState(false);
	return (
		<div className="relative">
			<Canvas key={version} onEdit={() => setEdited(true)} />
			<div className="mt-2 flex h-8 items-center justify-center gap-3 text-[13px] text-muted max-sm:hidden">
				{edited && <button type="button" onClick={() => { setVersion(version + 1); setEdited(false); }} className="cursor-pointer rounded-full border border-(--border) px-3 py-1 text-ink hover:bg-(--brand) hover:text-white">Reset</button>}
			</div>
		</div>
	);
}

function Canvas({ onEdit }: { onEdit: () => void }) {
	const [lines] = useState(() => LINES.map((line, l) => jumble(parse(line), l)));
	const drag = useRef<{ node: Node; line: number; el: SVGGElement; from: DOMPoint; start: Pt[]; dx: number; dy: number } | null>(null);
	const paths = useRef<Record<string, SVGPathElement | null>>({});
	const tip = useRef<SVGGElement>(null);
	const svg = useRef<SVGSVGElement>(null);
	const settling = useRef(0); // the animation frame, 0 once done
	const draw = (k: number) => {
		lines.forEach((line, l) => {
			line.settle(k);
			line.letters.forEach((cmds, g) => paths.current[`${l}:${g}`]?.setAttribute("d", toD(cmds)));
		});
		svg.current?.querySelectorAll<SVGGElement>("[data-n]").forEach((el) => {
			const [l, i] = el.dataset.n!.split(":").map(Number);
			el.setAttribute("transform", `translate(${lines[l].nodes[i].x} ${lines[l].nodes[i].y})`);
		});
	};
	const finish = () => { cancelAnimationFrame(settling.current); settling.current = 0; draw(1); };
	// As soon as any of it shows, the points pull back into shape in under half a second.
	useEffect(() => {
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
		let start = 0;
		const step = (ms: number) => {
			start ||= ms;
			const k = Math.min(1, (ms - start) / 450);
			draw(k * k * (3 - 2 * k));
			settling.current = k < 1 ? requestAnimationFrame(step) : 0;
		};
		const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); settling.current = requestAnimationFrame(step); } });
		o.observe(svg.current!);
		return () => { o.disconnect(); cancelAnimationFrame(settling.current); };
	}, []);
	const moved = useRef(new Map<Element, Pt>()); // where each picked-up letter has been put
	const lift = useRef<{ el: SVGGElement; from: DOMPoint; at: Pt } | null>(null);
	const local = (e: React.PointerEvent<SVGElement>) => new DOMPoint(e.clientX, e.clientY).matrixTransform((e.currentTarget as SVGSVGElement).getScreenCTM()!.inverse());

	const down = (e: React.PointerEvent<SVGSVGElement>) => {
		if (settling.current) finish();
		const el = (e.target as Element).closest<SVGGElement>("[data-n]");
		if (!el) {
			// not a point: pick up the whole letter, above its neighbours
			const letter = (e.target as Element).closest<SVGGElement>("[data-letter]");
			if (!letter) return;
			letter.parentElement!.appendChild(letter);
			e.currentTarget.setPointerCapture(e.pointerId);
			lift.current = { el: letter, from: local(e), at: moved.current.get(letter) ?? [0, 0] };
			return;
		}
		const [line, i] = el.dataset.n!.split(":").map(Number);
		const node = lines[line].nodes[i];
		e.currentTarget.setPointerCapture(e.pointerId);
		el.dataset.on = "";
		drag.current = { node, line, el, from: local(e), start: node.moves.map((p) => [...p]), dx: node.x, dy: node.y };
	};
	// Writes straight to the DOM: no React render while dragging.
	const move = (e: React.PointerEvent<SVGSVGElement>) => {
		const l = lift.current;
		if (l) {
			const to = local(e), at: Pt = [l.at[0] + to.x - l.from.x, l.at[1] + to.y - l.from.y];
			moved.current.set(l.el, at);
			l.el.setAttribute("transform", `translate(${at})`);
			onEdit();
			return;
		}
		const g = drag.current;
		if (!g) return;
		const to = local(e), dx = Math.round(to.x - g.from.x), dy = Math.round(to.y - g.from.y);
		g.node.moves.forEach((p, i) => { p[0] = g.start[i][0] + dx; p[1] = g.start[i][1] + dy; });
		g.node.x = g.dx + dx;
		g.node.y = g.dy + dy;
		paths.current[`${g.line}:${g.node.g}`]!.setAttribute("d", toD(lines[g.line].letters[g.node.g]));
		g.el.setAttribute("transform", `translate(${g.node.x} ${g.node.y})`);
		tip.current!.setAttribute("transform", `translate(${to.x + 18} ${to.y - 18})`);
		tip.current!.querySelector("text")!.textContent = `${g.node.x}, ${-g.node.y}`;
		tip.current!.style.opacity = "1";
		if (dx || dy) onEdit();
	};
	const up = () => {
		if (drag.current) delete drag.current.el.dataset.on;
		drag.current = null;
		lift.current = null;
		tip.current!.style.opacity = "0";
	};

	return (
		<svg ref={svg} viewBox="0 0 1320 500" className="mx-auto block w-full max-w-[1100px] overflow-visible" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} aria-hidden>
			{[180, 415].map((base) => (
				<g key={base} stroke="#27272a" strokeOpacity=".2" strokeDasharray="4 8" className="max-sm:hidden">
					<path d={`M-400 ${base}H1720M-400 ${base - 109}H1720`} />
					<g fill="#71717a" stroke="none" fontSize="13"><text x="0" y={base - 8}>baseline</text><text x="0" y={base - 117}>x-height</text></g>
				</g>
			))}
			{lines.map(({ nodes }, l) => (
				<g key={l} transform={`translate(${(1320 - LINES[l].width) / 2} ${180 + l * 235})`}>
					{LINES[l].glyphs.map((d, g) => {
						return (
							<g key={g} data-letter="">
									<path ref={(el) => { paths.current[`${l}:${g}`] = el; }} d={toD(lines[l].letters[g])} data-letters="" className="cursor-grab active:cursor-grabbing" style={{ fill: hue(l, g), stroke: edge(hue(l, g)) }} strokeWidth="2" strokeLinejoin="round" />
									{nodes.map((n, i) => n.g === g && (
						<g key={i} data-n={`${l}:${i}`} transform={`translate(${n.x} ${n.y})`} className="group cursor-grab touch-none active:cursor-grabbing max-sm:hidden">
							<circle r="11" fill="transparent" />
							<g className="transition-transform duration-150 group-hover:scale-[1.8] group-data-on:scale-[1.8]" style={{ stroke: edge(hue(l, n.g)), fill: tint(hue(l, n.g), 25) }} strokeWidth="2">
								{n.square ? <rect x="-5.5" y="-5.5" width="11" height="11" rx="1.5" /> : <circle r="4.5" />}
							</g>
						</g>
					))}
							</g>
						);
					})}
				</g>
			))}
			{/* the point's coordinates, beside the pointer */}
			<g ref={tip} className="pointer-events-none opacity-0">
				<rect width="104" height="30" y="-22" rx="15" fill="#111" />
				<text x="52" y="-2" textAnchor="middle" fontSize="15" fill="#fff" />
			</g>
		</svg>
	);
}

// Isometric cabinet. x runs down to the right, y (depth) down to the left, z up.
const W = 440, D = 300, H = 72, STEP = 62, C = 0.866;
const at = (x: number, y: number, z: number) => `${(x - y) * C} ${(x + y) / 2 - z}`;
const top = (z: number) => `matrix(${C} .5 ${-C} .5 ${at(0, 0, z)})`;
const front = (z: number) => `matrix(${C} .5 0 1 ${at(0, D, z)})`;
const side = (z: number) => `matrix(${C} -.5 0 1 ${at(W, D, z)})`;

/** A drawer: tinted faces, a pattern on the end and a dot on every corner. */
function Box({ z, h, label, color, pattern, lit }: { z: number; h: number; label?: string; color: string; pattern?: string; lit?: boolean }) {
	return (
		<g stroke={color} strokeWidth={lit ? 3.5 : 2} strokeLinejoin="round">
			<rect transform={top(z + h)} width={W} height={D} style={{ fill: tint(color, 14) }} />
			<rect transform={side(z + h)} width={D} height={h} style={{ fill: tint(color, 30) }} />
			{pattern && <rect transform={side(z + h)} width={D} height={h} fill={`url(#${pattern})`} />}
			<g transform={front(z + h)}>
				<rect width={W} height={h} style={{ fill: tint(color, lit ? 40 : 24) }} />
				{label && <><text x="26" y={h / 2 + 9} fill="#27272a" stroke="none" fontSize="26" fontWeight="600">{label}</text><rect x={W - 100} y={h / 2 - 6} width="72" height="12" rx="6" fill={color} stroke="none" /></>}
			</g>
			{[at(0, 0, z + h), at(W, 0, z + h), at(W, D, z + h), at(0, D, z + h), at(0, D, z), at(W, D, z), at(W, 0, z)].map((p) => <circle key={p} transform={`translate(${p})`} r="7" style={{ fill: tint(color, 35) }} />)}
		</g>
	);
}

// Bottom drawer first, so each one is painted over the drawer below. Tiles lie flat on the strip that shows.
const DRAWERS: { label: string; color: string; tiles: [x: number, w: number, r?: number][] }[] = [
	{ label: "Analytics", color: CYAN, tiles: [[30, 40], [80, 90], [180, 60], [250, 140]] },
	{ label: "Payments", color: GREEN, tiles: [[30, 36, 18], [78, 36, 18], [126, 36, 18], [250, 140]] },
	{ label: "Enquiries", color: YELLOW, tiles: [[30, 110], [155, 110], [280, 110]] },
	{ label: "Blog", color: PINK, tiles: [[30, 250], [300, 90]] },
	{ label: "Online store", color: PURPLE, tiles: [[30, 70], [120, 70], [210, 70], [300, 70]] },
];
// One drawer at a time, top to bottom: each gets 2s of the 10s loop (app.css).
const turn = (i: number) => ({ animationDelay: `${(DRAWERS.length - 1 - i) * 2}s` });

const NEW = "#ff5000", NEW_BAY = 5; // the loose drive and the bay waiting for it
// NAS drive, seen from the front-left: x runs up to the right, d goes back into the box, z up.
const NW = 616, NH = 360, ND = 300, BAY = 96;
const nas = (x: number, d: number, z: number): Pt => [(x - d) * C, -(x + d) / 2 - z];
const poly = (...p: Pt[]) => p.join(" ");
const corners = (p: Pt[], color: string) => p.map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r="7" style={{ fill: tint(color, 35) }} />);

function NasCase({ target }: { target: boolean }) {
	const front = [nas(0, 0, NH), nas(NW, 0, NH), nas(NW, 0, 0), nas(0, 0, 0)];
	return (
		<g stroke={PURPLE} strokeWidth="2" strokeLinejoin="round">
			<polygon points={poly(nas(0, 0, NH), nas(0, ND, NH), nas(NW, ND, NH), nas(NW, 0, NH))} style={{ fill: tint(PURPLE, 14) }} />
			<polygon points={poly(nas(0, 0, NH), nas(0, ND, NH), nas(0, ND, 0), nas(0, 0, 0))} style={{ fill: tint(PURPLE, 28) }} />
			{[0, 1, 2, 3, 4, 5].map((i) => <polyline key={i} points={poly(nas(0, 80 + i * 30, 90), nas(0, 80 + i * 30, 270))} strokeWidth="7" strokeLinecap="round" />)}
			<text transform={`matrix(${C} -.5 ${C} .5 ${nas(0, ND, NH)})`} x={NW / 2} y={ND / 2 + 24} textAnchor="middle" fill={PURPLE} stroke="none" fontSize="72" fontWeight="700">Backend</text>
			<polygon points={poly(...front)} style={{ fill: tint(PURPLE, 20) }} />
			{[0, 1, 2, 3, 4, NEW_BAY].map((i) => {
				const x = 20 + i * BAY, empty = i === NEW_BAY;
				// the empty bay is dashed, and turns orange while the new drive is in hand
				return <polygon key={i} points={poly(nas(x, 0, NH - 30), nas(x + BAY - 12, 0, NH - 30), nas(x + BAY - 12, 0, 30), nas(x, 0, 30))} style={{ fill: empty ? tint(target ? NEW : PURPLE, target ? 30 : 8) : tint(PURPLE, 45), stroke: empty && target ? NEW : undefined }} strokeDasharray={empty ? "10 8" : undefined} />;
			})}
			{corners([...front, nas(0, ND, NH), nas(NW, ND, NH), nas(0, ND, 0)], PURPLE)}
		</g>
	);
}

/** A bay's opening, stretched towards the viewer: whatever is still inside the case stays hidden. */
function BayClip({ bay }: { bay: number }) {
	const x = 20 + bay * BAY, w = BAY - 12;
	const clip = poly(nas(x, 0, NH - 30), nas(x + w, 0, NH - 30), nas(x + w, -900, NH - 30), nas(x + w, -900, 30), nas(x, -900, 30), nas(x, 0, 30));
	return <clipPath id={`bay-${bay}`}>{[[0, -8], [0, 8], [-10, 0], [10, 0]].map(([dx, dy]) => <polygon key={`${dx} ${dy}`} points={clip} transform={`translate(${dx} ${dy})`} />)}</clipPath>;
}

/** One drive on its sled. It is clipped to its bay, so only what has slid out shows. */
function Drive({ bay, label, color, lit }: { bay: number; label: string; color: string; lit: boolean }) {
	const x = 20 + bay * BAY, w = BAY - 12, lo = 30, hi = NH - 30;
	const face = [nas(x, 0, hi), nas(x + w, 0, hi), nas(x + w, 0, lo), nas(x, 0, lo)];
	const [ox, oy] = nas(x, 0, hi);
	return (
		<g stroke={color} strokeWidth={lit ? 3.5 : 2} strokeLinejoin="round">
			<polygon points={poly(nas(x, 0, hi), nas(x, 260, hi), nas(x + w, 260, hi), nas(x + w, 0, hi))} style={{ fill: tint(color, 14) }} />
			<polygon points={poly(nas(x, 0, hi), nas(x, 260, hi), nas(x, 260, lo), nas(x, 0, lo))} style={{ fill: tint(color, 34) }} />
			<polygon points={poly(...face)} style={{ fill: tint(color, lit ? 42 : 24) }} />
			<g transform={`matrix(${C} -.5 0 1 ${ox} ${oy})`}>
				<circle cx={w / 2} cy="26" r="8" fill={color} className="stack-led" />
				<text transform={`translate(${w / 2 + 9} ${(hi - lo) / 2 + 16}) rotate(-90)`} textAnchor="middle" fill="#27272a" stroke="none" fontSize={label.length > 12 ? 23 : 26} fontWeight="600">{label}</text>
				<rect x="16" y={hi - lo - 30} width={w - 32} height="10" rx="5" fill={color} stroke="none" />
			</g>
			{corners(face, color)}
		</g>
	);
}

/** Shared by the cabinet and the NAS: open when scrolled to, loop, pause on hover, drag along the slide. */
function useRack(dir: 1 | -1, base: (i: number) => number, max: number) {
	const rack = useRef<SVGSVGElement>(null);
	const [open, setOpen] = useState(false);
	const [active, setActive] = useState("");
	useEffect(() => {
		const o = new IntersectionObserver(([e]) => setOpen(e.isIntersecting), { threshold: 0.3 });
		o.observe(rack.current!);
		return () => o.disconnect();
	}, []);
	const pulled = useRef<number[]>(DRAWERS.map(() => 0)); // how far each part has been dragged
	const grab = useRef<{ i: number; from: number; was: number } | null>(null);
	// Distance along the direction a part slides, in drawing units.
	const along = (e: React.PointerEvent) => {
		const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(rack.current!.getScreenCTM()!.inverse());
		return p.y / 2 + dir * p.x * C;
	};
	const stop = () => { grab.current = null; };
	const handle = (i: number) => ({
		className: "cursor-grab touch-pan-y active:cursor-grabbing",
		onPointerDown: (e: React.PointerEvent<SVGGElement>) => { e.currentTarget.setPointerCapture(e.pointerId); grab.current = { i, from: along(e), was: pulled.current[i] }; },
		onPointerMove: (e: React.PointerEvent<SVGGElement>) => {
			const g = grab.current;
			if (!g || g.i !== i) return;
			pulled.current[i] = Math.min(max - base(i), Math.max(-base(i), g.was + along(e) - g.from));
			e.currentTarget.firstElementChild!.removeAttribute("class");
			e.currentTarget.setAttribute("transform", `translate(${dir * pulled.current[i] * C} ${pulled.current[i] / 2})`);
		},
		onPointerUp: stop,
		onPointerCancel: stop,
	});
	const hover = (label: string) => ({ onPointerEnter: () => setActive(label), onPointerLeave: () => setActive("") });
	// Pointing at a part or its row pauses the loop where it is.
	const paused = { animationPlayState: active ? "paused" : "running" };
	return { rack, open, active, setActive, hover, handle, paused };
}

const Hint = ({ children }: { children: string }) => <p className="mt-3 text-center text-[13px] text-muted max-md:hidden">{children}</p>;

/** A block in the NAS drive's view and style: three tinted faces and a dot on each corner. */
function Block({ x, d, z, w, deep, h, color }: { x: number; d: number; z: number; w: number; deep: number; h: number; color: string }) {
	const P = (i: number, j: number, k: number) => nas(x + i * w, d + j * deep, z + k * h);
	return (
		<g stroke={color} strokeWidth="2" strokeLinejoin="round">
			<polygon points={poly(P(0, 0, 0), P(0, 1, 0), P(0, 1, 1), P(0, 0, 1))} style={{ fill: tint(color, 28) }} />
			<polygon points={poly(P(0, 0, 0), P(1, 0, 0), P(1, 0, 1), P(0, 0, 1))} style={{ fill: tint(color, 20) }} />
			<polygon points={poly(P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1))} style={{ fill: tint(color, 14) }} />
			{corners([P(0, 0, 0), P(1, 0, 0), P(0, 1, 0), P(0, 0, 1), P(1, 0, 1), P(0, 1, 1), P(1, 1, 1)], color)}
		</g>
	);
}

// Keys on the floor around the case, each cabled into it. x, d: where the key's shell starts; w: its width.
const KD = 110, BASE = 36, CAP = 32, IN = 16;
// marks: [file, x, width, height] on the cap. A key whose marks are wordmarks shows no text of its own.
type Mark = [src: string, x: number, w: number, h: number];
type Key = { name: string; marks?: Mark[]; wordmarks?: boolean; color: string; x: number; d: number; w: number; wire: Pt[] };

/** An agent's key, left of the case: the cable leaves to the right and turns into the case's side. */
const agent = (name: string, color: string, i: number, logo?: string): Key => {
	const x = -320, w = 210, d = -200 + i * 145, mid = d + KD / 2, lane = -30 - i * 25, port = 60 + i * 90;
	return { name, color, x, d, w, marks: logo ? [[logo, 16, 40, 40]] : undefined, wire: [nas(x + w, mid, 12), nas(lane, mid, 12), nas(lane, port, 12), nas(0, port, 12), nas(0, port, 45)] };
};
/** A payment key, right of the case: the cable runs back towards the case, then into its front at x = plug. */
const pay = (name: string, i: number, plug: number, mark: Mark): Key => {
	const x = 780, w = 190, d = -560 + i * 145, mid = d + KD / 2;
	return { name, color: GREEN, x, d, w, marks: [mark], wordmarks: true, wire: [nas(x, mid, 12), nas(plug, mid, 12), nas(plug, 0, 12)] };
};

// Example domains on the floor in front, cabled into the middle of the case. Not keys: nothing to press.
const DW = 280, DD = 70, DX = 90;
const DOMAINS = ["graycup.com", "graycup.in", "graythrift.com"].map((name, i) => {
	const d = -460 - i * 95, mid = d + DD / 2;
	return { name, d, color: PINK, wire: [nas(DX, mid, 12), nas(DX - 40, mid, 12), nas(DX - 40, -340, 12), nas(230, -340, 12), nas(230, 0, 12)].reverse() };
});

/** A flat name plate for each domain. */
function Domains() {
	return (
		<>
			{DOMAINS.map(({ name, d, color }) => {
				const [ox, oy] = nas(DX, d + DD, 12);
				return (
					<g key={name}>
						<Block x={DX} d={d} z={0} w={DW} deep={DD} h={12} color={color} />
						<text transform={`matrix(${C} -.5 ${C} .5 ${ox} ${oy})`} x={DW / 2} y="46" textAnchor="middle" fill="#27272a" fontSize="31" fontWeight="600">{name}</text>
					</g>
				);
			})}
		</>
	);
}

// Farthest first, so a nearer key covers it. Any MCP client connects; these agents are the ones named.
const KEYS: Key[] = [
	agent("Grok", CYAN, 2, "/logos/grok.svg"),
	agent("Codex", PURPLE, 1, "/codex.svg"),
	agent("Claude", "#d97757", 0, "/claude.svg"),
	pay("Cashfree", 1, 590, ["/logos/cashfree.svg", 8, 142, 24]),
	pay("Stripe", 0, 520, ["/logos/stripe.svg", 31, 96, 46]),
];

/** A small key: the cap has no bottom edge because it goes down into the shell. */
function AgentKey({ k, i, onPress }: { k: Key; i: number; onPress: () => void }) {
	const { name, marks = [], wordmarks, color, w, d } = k;
	const P = (x: number, y: number, z: number) => nas(k.x + x, d + y, z);
	// cap corners: x0..x1 across, y0..y1 back
	const x0 = IN, x1 = w - IN, y0 = IN, y1 = KD - IN, top = BASE + CAP;
	const [ox, oy] = P(x0, y1, top);
	const [lx, ly] = P(x0, y1, BASE), [fx, fy] = P(x0, y0, BASE), [rx, ry] = P(x1, y0, BASE);
	return (
		<g role="button" tabIndex={0} aria-label={`Send a pulse from ${name} to the drive`} className="group cursor-pointer" onMouseDown={(e) => e.preventDefault()} onClick={onPress} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPress(); } }}>
			<Block x={k.x} d={d} z={0} w={w} deep={KD} h={BASE} color={color} />
			{/* the slot the cap sits in */}
			<polygon points={poly(P(x0 - 7, y0 - 7, BASE), P(x1 + 7, y0 - 7, BASE), P(x1 + 7, y1 + 7, BASE), P(x0 - 7, y1 + 7, BASE))} style={{ fill: tint(color, 45) }} stroke={color} strokeWidth="2" strokeLinejoin="round" />
			{/* whatever goes below the shell's top is hidden, so pressing sinks the cap into it */}
			<clipPath id={`key-${i}`}><polygon points={`${lx - 4},${ly} ${fx},${fy} ${rx + 4},${ry} ${rx + 4},${ry - 400} ${lx - 4},${ly - 400}`} /></clipPath>
			<g clipPath={`url(#key-${i})`}>
				<g className="transition-transform duration-150 group-hover:translate-y-1.5 group-active:translate-y-6 motion-reduce:transition-none">
					<polygon points={poly(P(x0, y0, BASE - 30), P(x0, y1, BASE - 30), P(x0, y1, top), P(x0, y0, top))} style={{ fill: tint(color, 30) }} />
					<polygon points={poly(P(x0, y0, BASE - 30), P(x1, y0, BASE - 30), P(x1, y0, top), P(x0, y0, top))} style={{ fill: tint(color, 22) }} />
					{/* upright edges and the top only: no line along the bottom */}
					<path d={`M${P(x0, y1, BASE - 30)}L${P(x0, y1, top)}M${P(x0, y0, BASE - 30)}L${P(x0, y0, top)}M${P(x1, y0, BASE - 30)}L${P(x1, y0, top)}`} fill="none" stroke={color} strokeWidth="2" />
					<polygon points={poly(P(x0, y0, top), P(x1, y0, top), P(x1, y1, top), P(x0, y1, top))} style={{ fill: tint(color, 10) }} stroke={color} strokeWidth="2" strokeLinejoin="round" />
					{corners([P(x0, y0, top), P(x1, y0, top), P(x1, y1, top), P(x0, y1, top)], color)}
					{/* flat on top of the cap */}
					<g transform={`matrix(${C} -.5 ${C} .5 ${ox} ${oy})`}>
						{marks.map(([src, x, mw, mh]) => <image key={src} href={src} x={x} y={39 - mh / 2} width={mw} height={mh} />)}
						{!wordmarks && <text x={marks.length ? 66 : (x1 - x0) / 2} y="51" textAnchor={marks.length ? "start" : "middle"} fill="#27272a" fontSize={name.length > 8 ? 29 : 34} fontWeight="600">{name}</text>}
					</g>
				</g>
			</g>
		</g>
	);
}

let audio: AudioContext | undefined;
/** A mechanical keyboard click. Made here so there is no sound file. Called from a press, which lets the browser play it. */
function playPress() {
	audio ??= new AudioContext();
	void audio.resume();
	const ctx = audio, now = ctx.currentTime;
	/** A volume that starts at `level` and dies away over `time`. */
	const fade = (level: number, at: number, time: number) => {
		const gain = ctx.createGain();
		gain.gain.setValueAtTime(level, at);
		gain.gain.exponentialRampToValueAtTime(0.001, at + time);
		gain.connect(ctx.destination);
		return gain;
	};
	const tone = (from: number, to: number, at: number, time: number, level: number) => {
		const osc = ctx.createOscillator();
		osc.frequency.setValueAtTime(from, at);
		osc.frequency.exponentialRampToValueAtTime(to, at + time);
		osc.connect(fade(level, at, time));
		osc.start(at);
		osc.stop(at + time);
	};
	// Noise kept to a band around `pitch`, so it rings like plastic instead of hissing.
	const noise = (at: number, time: number, level: number, pitch: number) => {
		const buffer = ctx.createBuffer(1, ctx.sampleRate * time, ctx.sampleRate), data = buffer.getChannelData(0);
		for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
		const source = ctx.createBufferSource();
		source.buffer = buffer;
		const band = ctx.createBiquadFilter();
		band.type = "bandpass";
		band.frequency.value = pitch;
		band.Q.value = 2;
		source.connect(band).connect(fade(level, at, time));
		source.start(at);
	};
	// a mechanical switch: the sharp click, the key hitting the bottom, then the lighter click as it comes back up
	noise(now, 0.012, 1.6, 4200);
	noise(now + 0.022, 0.04, 1.4, 1900);
	tone(190, 110, now + 0.022, 0.05, 0.35);
	noise(now + 0.11, 0.012, 0.7, 3400);
}

/** The cables, painted before the drives so a drive pulled out passes over them. */
function Cables({ shocks }: { shocks: number[] }) {
	return (
		<>
			{[...KEYS, ...DOMAINS].map(({ name, color, wire }, i) => {
				const points = poly(...wire), [px, py] = wire.at(-1)!;
				return (
					<g key={name} fill="none" strokeLinecap="round" strokeLinejoin="round">
						<polyline points={points} stroke={color} strokeWidth="6" />
						<polyline points={points} stroke="#fff" strokeWidth="2" strokeDasharray="6 18" className="stack-flow" />
						<circle cx={px} cy={py} r="10" style={{ fill: tint(color, 35) }} stroke={color} strokeWidth="3" />
						{shocks[i] > 0 && (
							<g key={shocks[i]} className="pointer-events-none motion-reduce:hidden">
								{/* a charge that runs up the cable, then a spark where it lands */}
								<polyline points={points} pathLength={100} stroke={color} strokeWidth="22" strokeOpacity=".35" className="stack-shock" />
								<polyline points={points} pathLength={100} stroke={color} strokeWidth="11" className="stack-shock" />
								<polyline points={points} pathLength={100} stroke="#fff" strokeWidth="4" className="stack-shock" />
								<g transform={`translate(${px} ${py})`}>
									<path d="M0-46V-20M0 20V46M-46 0H-20M20 0H46M-32-32L-15-15M15 15L32 32M-32 32L-15 15M15-15L32-32" stroke={color} strokeWidth="6" className="stack-spark" />
								</g>
							</g>
						)}
					</g>
				);
			})}
		</>
	);
}

// The new drive is one box that can stand in a bay or lie flat beside the case.
// lay: 1 flat, 0 upright. at: [x, d, z] of the corner its length and thickness are measured from.
type Pose = { lay: number; at: [number, number, number]; depth: number };
const FLAT: Pose = { lay: 1, at: [430, -350, BAY - 12], depth: 130 };
const EJECTED: Pose = { lay: 0, at: [20 + NEW_BAY * BAY, -260, 30], depth: 260 };
const SEATED: Pose = { lay: 0, at: [20 + NEW_BAY * BAY, -14, 30], depth: 260 };
const LONG = NH - 60, THICK = BAY - 12;

/** The pose at t: 0 lying flat, up to .7 it lifts and stands in front of the bay, then slides in. */
function between(t: number): Pose {
	const ease = (v: number) => v * v * (3 - 2 * v);
	const [from, to, u] = t < 0.7 ? [FLAT, EJECTED, ease(t / 0.7)] : [EJECTED, SEATED, ease((t - 0.7) / 0.3)];
	const mix = (a: number, b: number) => a + (b - a) * u;
	const [x, d, z] = from.at.map((v, i) => mix(v, to.at[i]));
	return { lay: mix(from.lay, to.lay), at: [x, d, t < 0.7 ? z + 240 * Math.sin(Math.PI * u) : z], depth: mix(from.depth, to.depth) };
}

/** The three faces in view, for any angle between lying and standing. */
function faces({ lay, at: [x, d, z], depth }: Pose) {
	const s = Math.sin((lay * Math.PI) / 2), c = Math.cos((lay * Math.PI) / 2);
	const P = (a: number, b: number, back = 0): Pt => nas(x + a * s + b * c, d + back, z + a * c - b * s);
	const O = P(0, 0), A = P(1, 0), B = P(0, 1), end = s > c ? 0 : LONG;
	return {
		side: { points: poly(P(0, 0), P(LONG, 0), P(LONG, 0, depth), P(0, 0, depth)), fill: tint(NEW, 34 - 20 * lay) },
		end: { points: poly(P(end, 0), P(end, THICK), P(end, THICK, depth), P(end, 0, depth)), fill: tint(NEW, 14 + 20 * lay) },
		front: `matrix(${A[0] - O[0]} ${A[1] - O[1]} ${B[0] - O[0]} ${B[1] - O[1]} ${O[0]} ${O[1]})`,
	};
}

// On screen, from the middle of the drive lying flat to the middle of it in the bay: dragging along this moves it.
const PULL: Pt = [369 - 749, -509 + 190];

/** Lies beside the case until it is clicked, dragged in, or a few seconds pass; then it flies into the empty bay.
    A drag only moves it along that flight, so it can never pass through the case. */
function useNewDrive(rack: React.RefObject<SVGSVGElement | null>, open: boolean, setActive: (a: string) => void) {
	const [where, setWhere] = useState<"out" | "in">("out");
	const [busy, setBusy] = useState(false); // held or flying
	const el = useRef<SVGGElement>(null);
	const behind = useRef<SVGGElement>(null); // the other drives are painted after this
	const now = useRef(0); // 0 flat, 1 in the bay
	const frame = useRef(0);
	const hand = useRef<{ from: DOMPoint; was: number; moved: boolean } | null>(null);
	const touched = useRef(false); // once handled, it no longer moves by itself

	// Writes to the DOM: no React render while it moves.
	const paint = (t: number) => {
		now.current = t;
		const g = el.current!, [side, end, front] = g.querySelector("[data-box]")!.children, f = faces(between(t));
		side.setAttribute("points", f.side.points);
		(side as SVGElement).style.fill = f.side.fill;
		end.setAttribute("points", f.end.points);
		(end as SVGElement).style.fill = f.end.fill;
		front.setAttribute("transform", f.front);
		// at the bay it is part of the case: trimmed to the opening, and behind the drives nearer to us
		if (t >= 0.7) {
			g.setAttribute("clip-path", `url(#bay-${NEW_BAY})`);
			if (g.nextSibling === null) g.parentNode!.insertBefore(g, behind.current!.nextSibling);
		} else {
			g.removeAttribute("clip-path");
			if (g.nextSibling !== null) g.parentNode!.appendChild(g);
		}
	};
	const fly = (goal: 0 | 1) => {
		cancelAnimationFrame(frame.current);
		const from = now.current, time = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1200 * Math.abs(goal - from);
		const land = () => { paint(goal); setWhere(goal ? "in" : "out"); setBusy(false); setActive(""); };
		if (!time) return land();
		setBusy(true);
		setActive("new"); // holds the other drives still
		let start = 0;
		const step = (ms: number) => {
			start ||= ms;
			const k = Math.min(1, (ms - start) / time);
			if (k === 1) return land();
			paint(from + (goal - from) * k);
			frame.current = requestAnimationFrame(step);
		};
		frame.current = requestAnimationFrame(step);
	};
	useEffect(() => () => cancelAnimationFrame(frame.current), []);
	useEffect(() => {
		if (!open || where !== "out" || busy || touched.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const t = setTimeout(() => fly(1), 4000);
		return () => clearTimeout(t);
	}, [open, where, busy]);

	const local = (e: React.PointerEvent) => new DOMPoint(e.clientX, e.clientY).matrixTransform(rack.current!.getScreenCTM()!.inverse());
	const press = () => { touched.current = true; fly(where === "in" ? 0 : 1); };
	const onPointerDown = (e: React.PointerEvent) => {
		e.preventDefault(); // no focus box from the mouse
		touched.current = true;
		cancelAnimationFrame(frame.current);
		rack.current!.setPointerCapture(e.pointerId);
		hand.current = { from: local(e), was: now.current, moved: false };
		setBusy(true);
		setActive("new");
	};
	const onPointerMove = (e: React.PointerEvent) => {
		const h = hand.current;
		if (!h) return;
		const to = local(e), dx = to.x - h.from.x, dy = to.y - h.from.y;
		if (Math.hypot(dx, dy) > 8) h.moved = true;
		if (h.moved) paint(Math.min(1, Math.max(0, h.was + (dx * PULL[0] + dy * PULL[1]) / (PULL[0] ** 2 + PULL[1] ** 2))));
	};
	// A click sends it the other way; a drag finishes towards whichever end is nearer.
	const onPointerUp = () => {
		const h = hand.current;
		if (!h) return;
		hand.current = null;
		if (h.moved) fly(now.current > 0.45 ? 1 : 0);
		else press();
	};

	const f = faces(between(now.current));
	const node = (
		<g ref={el} role="button" tabIndex={0} aria-label={where === "in" ? "Take the New B2B project drive out" : "Put the New B2B project drive into the empty bay"}
			className="cursor-grab touch-none active:cursor-grabbing" onPointerDown={onPointerDown}
			onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); press(); } }}>
			<g data-box="" stroke={NEW} strokeWidth="2" strokeLinejoin="round">
				<polygon points={f.side.points} style={{ fill: f.side.fill }} />
				<polygon points={f.end.points} style={{ fill: f.end.fill }} />
				<g transform={f.front}>
					<rect width={LONG} height={THICK} style={{ fill: tint(NEW, 24) }} />
					<circle cx={LONG - 26} cy={THICK / 2} r="8" fill={NEW} />
					<text x={LONG / 2 - 16} y={THICK / 2 + 9} textAnchor="middle" fill="#27272a" stroke="none" fontSize="23" fontWeight="600">New B2B project</text>
					<rect x="18" y="16" width="10" height={THICK - 32} rx="5" fill={NEW} stroke="none" />
					{[[0, 0], [LONG, 0], [LONG, THICK], [0, THICK]].map(([cx, cy]) => <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r="7" style={{ fill: tint(NEW, 35) }} />)}
				</g>
			</g>
		</g>
	);
	return { node, behind, target: busy, onPointerMove, onPointerUp };
}

export function AgentStack() {
	const { rack, open, active, setActive, hover, handle, paused } = useRack(1, () => 14, 240);
	const extra = useNewDrive(rack, open, setActive);
	// Presses so far, per key. A new number restarts that cable's shock.
	const [shocks, setShocks] = useState(KEYS.map(() => 0));
	return (
		<section className="relative overflow-hidden px-4 pt-4 pb-10 select-none md:pt-6 md:pb-14">
			<div className="relative">
				<h2 className="sr-only">Your website, run by agents</h2>
				<div className="mx-auto max-w-[800px]">
					<svg ref={rack} viewBox="-440 -835 1790 1125" className="block w-full overflow-visible" onPointerMove={extra.onPointerMove} onPointerUp={extra.onPointerUp} onPointerCancel={extra.onPointerUp} role="group" aria-label="A NAS drive with a bay for your online store, blog, enquiries, payments and analytics, cabled to your domain names, payment gateways and agents">
							<NasCase target={extra.target} />
							<BayClip bay={NEW_BAY} />
							{/* seated, the new drive is drawn first: every other drive is in front of it */}
							<Cables shocks={shocks} />
							<g ref={extra.behind} />
						{/* right to left, so a drive covers the one behind it; the online store sits in the first bay */}
						{DRAWERS.map(({ label, color }, i) => {
							const bay = DRAWERS.length - 1 - i, lit = active === label;
							const out = 14 + (lit ? 50 : 0);
							return (
								<g key={label} {...hover(label)}>
									<BayClip bay={bay} />
									<g clipPath={`url(#bay-${bay})`}>
										<g className="transition-transform duration-700 ease-in-out motion-reduce:transition-none" style={{ transform: `translate(${out * C}px, ${out / 2}px)` }}>
											<g {...handle(i)}>
												<g className={open ? "stack-eject" : ""} style={{ ...turn(i), ...paused }}><Drive bay={bay} label={label} color={color} lit={lit} /></g>
											</g>
										</g>
									</g>
								</g>
							);
						})}
							<Domains />
							{KEYS.map((k, i) => <AgentKey key={k.name} k={k} i={i} onPress={() => { playPress(); setShocks((n) => n.map((v, j) => (j === i ? v + 1 : v))); }} />)}
							{extra.node}
						</svg>
				</div>
				<div className="mt-6 md:mt-8"><Letters /></div>
			</div>
		</section>
	);
}

export function Cabinet() {
	const { rack, open, active, hover, handle, paused } = useRack(-1, (i) => (DRAWERS.length - i) * STEP, 340);
	return (
		<div className="mx-auto max-w-[560px] select-none">
			<svg ref={rack} viewBox="-560 -400 960 940" className="block w-full overflow-visible" role="img" aria-label="A cabinet with a drawer for your online store, blog, enquiries, payments and analytics">
						<defs stroke="none" fill="#fff" fillOpacity=".8">
							<pattern id="stack-0" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="3" /></pattern>
							<pattern id="stack-1" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 0H18V4H4V18H0Z" /></pattern>
							<pattern id="stack-2" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="16" /></pattern>
						</defs>
						{DRAWERS.map(({ label, color, tiles }, i) => {
							const lit = active === label;
							const out = (open ? (DRAWERS.length - i) * STEP : 0) + (lit ? 40 : 0);
							return (
								<g key={label} {...hover(label)} className="transition-transform duration-700 ease-in-out motion-reduce:transition-none" style={{ transform: `translate(${-out * C}px, ${out / 2}px)`, transitionDelay: active ? "0ms" : `${i * 120}ms` }}>
									<g {...handle(i)}>
									<g className={open ? "stack-pull" : ""} style={{ ...turn(i), ...paused }}>
										<Box z={i * H} h={H} label={label} color={color} pattern={`stack-${i % 3}`} lit={lit} />
										<g transform={top((i + 1) * H)} stroke={color} strokeWidth="2">
											{tiles.map(([x, w, r = 6], t) => <rect key={x} x={x} y={D - 49} width={w} height="36" rx={r} fill={color} fillOpacity={lit ? 1 : 0.45} className={open ? "stack-blink" : ""} style={{ animationDelay: `${(DRAWERS.length - 1 - i) * 2 + t * 0.18}s`, ...paused }} />)}
										</g>
									</g>
									</g>
								</g>
							);
						})}
						<Box z={DRAWERS.length * H} h={22} color={PURPLE} />
						</svg>
			<Hint>Drag a drawer to pull it out</Hint>
		</div>
	);
}
