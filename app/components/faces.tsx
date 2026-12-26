import { useEffect, useState } from "react";

// A band of generated faces peeking over its edge and swaying slowly, above the footer. Decoration only: they are not people and say nothing.
// Drawn by scripts/gen-faces.mjs (blobz avatar-core, MIT). Motion is in app.css and stops under prefers-reduced-motion.
const COUNT = 9;

export function Faces() {
	return (
		<div aria-hidden className="wrap -mt-8 md:-mt-12">
			<div className="faces mx-auto flex h-[88px] max-w-[1000px] items-end justify-center gap-1 overflow-hidden rounded-3xl bg-[#f3e8ff] px-4 md:h-[112px] md:gap-3">
				{Array.from({ length: COUNT }, (_, i) => (
					<img key={i} src={`/faces/${i + 1}.svg`} alt="" width="96" height="96" loading="lazy" draggable={false}
						className={`face size-14 shrink-0 translate-y-4 md:size-24 md:translate-y-8 ${i >= 5 ? "max-md:hidden" : ""}`} style={{ animationDelay: `${-i * 1.1}s` }} />
				))}
			</div>
		</div>
	);
}

const sway = (n: number, delay: number) => ({ src: `/faces/${n}.svg`, alt: "", width: 96, height: 96, loading: "lazy" as const, draggable: false, className: "face", style: { animationDelay: `${-delay}s` } });

/** Faces on both sides of the hero text. Wide screens only: below that the text takes the full width. */
export function SideFaces() {
	return (
		<div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-full xl:block">
			<img {...sway(1, 0)} className="face absolute left-6 top-4 size-20 rounded-full" />
			<img {...sway(6, 3)} className="face absolute left-16 top-44 size-16 rounded-full" />
			<img {...sway(3, 5)} className="face absolute right-8 top-10 size-16 rounded-full" />
			<img {...sway(8, 7)} className="face absolute right-14 top-52 size-20 rounded-full" />
		</div>
	);
}

/** Two faces in the top right corner of the lettering. */
export function CornerFaces() {
	return (
		<div aria-hidden className="pointer-events-none absolute -top-14 right-3 flex gap-2 md:-top-24 md:right-10">
			<img {...sway(4, 1)} className="face size-12 rounded-full md:size-20" />
			<img {...sway(9, 4)} className="face size-12 translate-y-3 rounded-full md:size-20 md:translate-y-5" />
		</div>
	);
}

// Example prompts and replies, like the ones in the showcase below. Not customer messages.
const TALK: [string, string][] = [
	["Show the latest reviews on my dashboard.", "Added. Your dashboard now lists the newest reviews."],
	["Add a page for every city we serve.", "Done. The pages are ready to look at."],
	["Make my buttons orange.", "Done. Have a look at your site."],
];

/** A face sending prompts and getting replies, top right of the drawing. A fixed box, so the page never moves. */
export function PromptFace({ x, y }: { x: number; y: number }) {
	const [i, setI] = useState(0), [typed, setTyped] = useState(TALK[0][0].length), [replied, setReplied] = useState(true);
	useEffect(() => {
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let n = 0, k = 0, t: ReturnType<typeof setTimeout>;
		const step = () => {
			const line = TALK[n][0];
			if (k < line.length) { k++; setTyped(k); t = setTimeout(step, 45); return; }
			t = setTimeout(() => { setReplied(true); t = setTimeout(() => { n = (n + 1) % TALK.length; k = 0; setI(n); setTyped(0); setReplied(false); t = setTimeout(step, 600); }, 3600); }, 700);
		};
		setI(0); setTyped(0); setReplied(false); t = setTimeout(step, 800);
		return () => clearTimeout(t);
	}, []);
	return (
		<div aria-hidden className="pointer-events-none absolute hidden size-9 -translate-x-1/2 -translate-y-1/2 md:block" style={{ left: `${x * 100}%`, top: `${y * 100}%` }}>
			<img {...sway(2, 2)} className="face size-9 rounded-full" />
			<div className="absolute left-full top-1/2 ml-3 hidden w-[190px] -translate-y-1/2 flex-col items-start gap-2 xl:flex">
				<div className="max-w-full rounded-2xl bg-brand px-3.5 py-2 text-[13px] leading-snug text-white">{TALK[i][0].slice(0, typed) || "\u00a0"}</div>
				<div className={`max-w-full rounded-2xl bg-white px-3.5 py-2 text-[13px] leading-snug text-ink ring-1 ring-black/5 transition-opacity duration-500 ${replied ? "opacity-100" : "opacity-0"}`}>{TALK[i][1]}</div>
			</div>
		</div>
	);
}
