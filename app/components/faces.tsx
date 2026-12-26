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
