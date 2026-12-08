// A sitting cat drawn with the site ribbon: one outline stroked four times, widest first, in the logo colours.
const CAT = "M196 118 C228 128 224 192 176 196 L84 196 C58 196 58 166 84 164 C96 163 100 156 96 142 C90 124 84 112 92 98 L92 58 L112 74 C124 71 136 71 148 74 L168 58 L168 98 C176 112 172 130 160 140 C150 150 150 164 164 168 L176 168";
const STRIPES = [["#d9b3ff", 28], ["#ad54ff", 21], ["#ff4f01", 14], ["#111111", 7]] as const;

export function RibbonCat({ className = "" }: { className?: string }) {
	return (
		<svg viewBox="30 30 210 190" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
			{STRIPES.map(([c, w]) => <path key={c} d={CAT} stroke={c} strokeWidth={w} />)}
			<circle cx="115" cy="100" r="4" fill="#111111" /><circle cx="146" cy="100" r="4" fill="#111111" />
		</svg>
	);
}
